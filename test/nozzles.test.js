import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Ray} from 'three';
import {makeWorld,vec} from '../src/world.js';
import {design,cannon,turretKinds} from '../src/hulls.js';
import {seat,sizes,sweep,height} from '../src/nozzles.js';

const dirOf=j=>vec(j.dx,j.dy,j.dz);
// How far a ray runs through one closed volume of the hull or several that
// touch, measured on the finished triangles.
function solidDepth(model,from,dir){
  const at=model.geo.attributes.position,zone=model.geo.attributes.zone,ray=new Ray(from,dir),runs=[],hit=vec();
  for(const s of model.solids){
    if(s.jet||!ray.intersectsBox(s.box))continue;
    const marks=[];
    for(let i=s.start;i<s.end;i+=3){
      if(zone.getX(i)>31)continue;
      if(ray.intersectTriangle(...[0,1,2].map(k=>vec().fromBufferAttribute(at,i+k)),false,hit))marks.push(hit.distanceTo(from));
    }
    if(marks.length)runs.push([Math.min(...marks),Math.max(...marks)]);
  }
  runs.sort((a,b)=>a[0]-b[0]);
  if(!runs.length)return {near:Infinity,depth:0};
  let end=runs[0][1];
  for(const [a,b] of runs)if(a<=end+.001)end=Math.max(end,b);
  return {near:runs[0][0],depth:end-runs[0][0]};
}
test('steering jets sit on thick plating, clear of every gun, on all three fleets',()=>{
  const seen=new Map();let hulls=0,braked=0;
  for(const seed of ['vesper','4-0001','2-0011','4-0000'])for(const f of makeWorld(seed).fleets){
    f.color=new Color(f.light);
    const longest=Math.max(...turretKinds(f).map(kind=>cannon(f,kind).barrel));
    assert.ok(longest<=sweep.barrel,'the room reserved for barrels');
    for(let rank=1;rank<5;rank++){
      const w={seed,fleets:[f]},name=[seed,f.family,rank].join(' ');
      w.seed=seed;const model=design(w,f,rank,false,false,true),jets=model.thrusters;
      seen.set(f.family,(seen.get(f.family)??0)+jets.length);
      assert.ok(jets.length>=8&&jets.length%2===0,name+' '+jets.length);
      // A slim escort may only have the thickness for it at one end.
      for(const s of [-1,1]){
        assert.ok(jets.some(j=>j.dz===s&&Math.abs(j.x)>.1),name+' yaw');
        if(rank>1)assert.ok(jets.some(j=>j.dz===s&&j.x>.1)&&jets.some(j=>j.dz===s&&j.x<-.1),name+' yaw at both ends');
        assert.ok(jets.some(j=>j.dy===s&&Math.abs(j.x)>.1),name+' pitch');
        if(rank>2)assert.ok(jets.some(j=>j.dy===s&&j.x>.1)&&jets.some(j=>j.dy===s&&j.x<-.1),name+' pitch at both ends');
      }
      // Without a clear view ahead a hull has no brakes, rather than bad ones.
      const brakes=jets.filter(j=>j.dx).length;hulls++;braked+=brakes===2;
      assert.ok(brakes===2||brakes===0,name+' brakes');
      for(const j of jets){
        const d=dirOf(j),k=j.size,p=j.seat;
        assert.ok(k<=sizes[rank]&&vec(j.x,j.y,j.z).distanceTo(p.clone().addScaledVector(d,height*k))<1e-9);
        // Its mirror image is there as well.
        assert.ok(jets.some(o=>o!==j&&Math.abs(o.x-j.x)<.021&&Math.abs(o.y-j.y)<.021&&Math.abs(o.z+j.z)<.021&&o.dx===j.dx&&o.dy===j.dy&&o.dz===-j.dz),name+' pair');
        if(!j.pod){
          // Behind the whole foot of the housing, deeper than the housing goes.
          const side=d.x?vec(0,1,0):vec(1,0,0),other=d.clone().cross(side);
          for(const [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){
            const o=p.clone().addScaledVector(d,.8).addScaledVector(side,x*k*seat.foot).addScaledVector(other,y*k*seat.foot),{near,depth}=solidDepth(model,o,d.clone().negate());
            assert.ok(Math.abs(near-.8)<k*2.7,name+' level '+near);
            assert.ok(depth>k*1.9,`${name} thin: ${depth/k}`);
          }
        }
        if(j.pod){
          // The whole length lies along plating.
          const down=d.clone().set(0,-1,0),dirs=[down,vec(0,1,0),vec(0,0,-1),vec(0,0,1)];
          const best=Math.min(...dirs.map(q=>Math.max(...[1.2,2.4,3.6].map(h=>{
            const r=solidDepth(model,p.clone().addScaledVector(d,-h*k).addScaledVector(q,-.8),q);return Math.abs(r.near-.8);}))));
          assert.ok(best<k*1.5,`${name} pod hangs out ${best/k}`);
        }else{
          // The skirt ends inside the hull, all round.
          const side=d.x?vec(0,1,0):vec(1,0,0),other=d.clone().cross(side);
          for(let i=0;i<8;i++){
            const q=i*Math.PI/4,o=p.clone().addScaledVector(d,.8).addScaledVector(side,Math.cos(q)*k*seat.foot).addScaledVector(other,Math.sin(q)*k*seat.foot);
            const {near,depth}=solidDepth(model,o,d.clone().negate());
            assert.ok(near-.8<=j.skirt*k&&near-.8+depth>=j.skirt*k-1e-6,`${name} foot in the open ${(near-.8)/k} ${j.skirt}`);
          }
        }
        // Sweep every gun through its arc and look for the nozzle and flame.
        for(const [x,y,z] of model.mounts){
          const s=y<0?-1:1;
          for(let yaw=-2.24;yaw<=2.241;yaw+=.08)for(const pitch of [-.17,-.05,.1,.4,.8,1.31])for(let r=.02;r<=longest;r+=.012){
            const q=vec(x+Math.cos(yaw)*Math.cos(pitch)*r,y+s*Math.sin(pitch)*r,z+Math.sin(yaw)*Math.cos(pitch)*r).sub(p);
            const along=q.dot(d);
            if(along<-k||along>k*9)continue;
            assert.ok(Math.sqrt(Math.max(0,q.lengthSq()-along*along))>k*1.3+.006,`${name} in the way of a gun`);
          }
        }
        // Nothing of the ship's own stands in the exhaust.
        const lip=vec(j.x,j.y,j.z).addScaledVector(d,k*.4);
        assert.equal(solidDepth(model,lip,d).depth,0,name+' exhaust');
      }
    }
  }
  assert.deepEqual([...seen.keys()].sort(),[0,1,2]);assert.ok(braked>=hulls-2,braked+' of '+hulls);
});
test('the old look keeps its old housings',()=>{
  const w=makeWorld('vesper');
  for(const f of w.fleets){f.color=new Color(f.light);const m=design(w,f,3);assert.ok(m.thrusters.every(j=>!j.seat)&&m.solids.every(s=>!s.jet));}
});

test('the barrels of a grey carrier clear its hangar wells and launch tubes at every bearing',()=>{
  const w=makeWorld('6-0047'),f=w.fleets.find(f=>f.family===0);f.color=new Color(f.light);
  const model=design(w,f,4),at=model.geo.attributes.position,p=vec();
  const guns=model.mounts.filter(m=>m[1]>0&&m[2]>=0);let seen=0;
  for(let i=0;i<at.count;i++){
    p.fromBufferAttribute(at,i);
    if(p.y<.05||p.y>.09||p.z<.02||p.z>.0965||p.x<-.21||p.x>.5)continue;
    seen++;
    for(const [x,y,z] of guns){
      const r=Math.hypot(p.x-x,p.z-z);
      if(r<.05||r>.1||Math.abs(Math.atan2(p.z-z,p.x-x))>sweep.arc+.1)continue;
      // A fitted hatch may stand a hair proud of the deck.
      const under=y-.005-r*Math.tan(sweep.dip)+.004;
      assert.ok(p.y<under,`${p.toArray().map(n=>n.toFixed(4))} reaches ${(p.y-under).toFixed(4)} into the sweep of the gun at ${x}, ${z.toFixed(3)}`);
    }
  }
  assert.ok(seen>500);
});

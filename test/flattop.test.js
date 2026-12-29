import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Quaternion} from 'three';
import {vec,course,fly,random} from '../src/world.js';
import {design} from '../src/hulls.js';
import {sweep} from '../src/nozzles.js';
import {slip,styleOf} from '../src/styles.js';
import {shields} from '../src/shields.js';
import {fight} from '../src/fleet/combat.js';
import {stage} from '../src/fleet/stage.js';

// The grey fleet as the interface and the battles build it.
const hull=(rank,medic,seed='5-dock')=>{
  const r=random(seed),f={side:0,sign:1,family:0,light:'#86c6f4',color:new Color('#86c6f4'),sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:1,ships:[],wings:[]};
  return design({seed},f,rank,false,false,'small',medic);
};
const corners=m=>{const at=m.geo.attributes.position,zone=m.geo.attributes.zone,out=[];for(let i=0;i<m.solids.at(-1).end;i++)if(zone.getX(i)<32)out.push(vec().fromBufferAttribute(at,i));return out;};
const seeds=['5-dock','5-a','5-b','5-c','5-d'];
const beam=m=>Math.max(...corners(m).map(p=>Math.abs(p.z)));

test('a carrier has a hull of its own, broad and open at the bow',()=>{
  const own=hull(3,'carrier'),flag=hull(4,false),big=hull(3,false);
  assert.ok(beam(own)>beam(flag)*1.15&&beam(own)>beam(big)*1.15,[own,flag,big].map(beam).join());
  assert.ok(beam(own)<=styleOf({f:{family:0},medic:'carrier'}).half);
  const ahead=m=>corners(m).filter(p=>p.x>.22&&Math.abs(p.z)<.07).length;
  assert.equal(ahead(own),0,'something stands in the slip');assert.ok(ahead(flag)&&ahead(big));
  // Two drives far apart, where a flagship has four in a row.
  assert.equal(own.engines.length,2);assert.equal(flag.engines.length,4);
});
test('its guns clear the decks and each other, and its jets come in pairs',()=>{
  for(const seed of seeds){
    const m=hull(3,'carrier',seed),all=corners(m),jets=m.thrusters;
    assert.equal(m.mounts.length,6);
    m.mounts.forEach(([x,y,z],i)=>{
      const s=Math.sign(y);
      for(const [a,,b] of m.mounts.filter((g,k)=>k!==i&&Math.sign(g[1])===s))assert.ok(Math.hypot(a-x,b-z)>sweep.barrel+sweep.race,'guns too close');
      for(const p of all){
        const r=Math.hypot(p.x-x,p.z-z);
        if(r<.05||r>sweep.barrel+.008||p.y*s<0||Math.abs(Math.atan2(p.z-z,p.x-x))>sweep.arc+.1)continue;
        assert.ok(p.y*s<y*s-.005-r*Math.tan(sweep.dip)+.004,`${seed}: ${p.toArray().map(n=>n.toFixed(3))} stands before gun ${i}`);
      }
    });
    assert.ok(jets.length>=8&&jets.length%2===0,'jets '+jets.length);
    for(const s of [-1,1])for(const e of [-1,1]){assert.ok(jets.some(j=>j.dz===s&&j.x*e>.1),'yaw');assert.ok(jets.some(j=>j.dy===s&&j.x*e>.1),'pitch');}
    assert.ok(!jets.some(j=>j.x>slip.x&&Math.abs(j.z)<.08),'a jet in the slip');
  }
});
const ship=(kind,...mods)=>({id:++n,kind,level:3,modules:mods.map(kind=>({kind,level:3}))});let n=0;
const battle=()=>{
  const none=[null,null,null],mine={name:'A',light:'#86c6f4',family:0,flag:ship('flagship'),front:[null,ship('cruiser'),ship('carrier'),null],back:none,wings:[ship('fighters'),ship('bombers')]};
  const theirs={name:'B',light:'#ff9b60',family:1,flag:ship('flagship'),front:[null,ship('cruiser'),ship('cruiser'),null],back:none,wings:[ship('fighters'),null]};
  return stage(fight(mine,theirs,random('flattop'),{log:true}));
};
test('its wings fly out between the hangars and touch nothing',()=>{
  const w=battle(),host=w.ships.find(u=>u.medic==='carrier'),place={...host,pos:vec(),rot:new Quaternion(),vel:vec()},p=vec();let seen=0;
  assert.equal(w.fleets[0].squadrons.length,2);
  for(const row of w.fleets[0].squadrons){
    assert.equal(row.home,host);
    for(const u of row.members){
      let out=false,last=null;
      // No sudden steps on the way out, though the slip is narrow and shared.
      for(let t=u.arrive+.2;t<Math.min(u.die,u.arrive+3);t+=.1){
        const v=fly(u,t+.1,vec()).clone().sub(fly(u,t,p)).multiplyScalar(10);
        if(last)assert.ok(v.distanceTo(last)<24,`${u.k} jerks at ${(t-u.arrive).toFixed(1)} s: ${v.distanceTo(last).toFixed(0)}`);last=v;
      }
      for(let t=u.arrive+.02;t<u.arrive+3.2&&!out;t+=.05){
        if(t>u.die)break;
        fly(u,t,p);course(place,t);p.sub(place.pos).applyQuaternion(place.rot.clone().invert()).divideScalar(place.length);
        if(p.x>.46){out=true;seen++;break;}
        assert.ok(Math.abs(p.z)<.072&&p.y>-.028&&p.y<.05||p.y>.12,`${u.k} at ${(t-u.arrive).toFixed(2)} s: ${p.toArray().map(n=>n.toFixed(3))}`);
      }
    }
  }
  assert.ok(seen>=12,'left the slip: '+seen);
});
test('its shield closes round all of it',()=>{
  const w=battle(),host=w.ships.find(u=>u.medic==='carrier');shields({...w,events:[],impacts:[]});
  const worst=Math.max(...corners(hull(3,'carrier')).map(p=>p.clone().divide(host.fieldSize).length()));
  assert.ok(worst<1.05,'reaches '+worst);
});

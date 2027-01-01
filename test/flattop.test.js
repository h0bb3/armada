import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Quaternion,Ray} from 'three';
import {vec,course,fly,random} from '../src/world.js';
import {cannon,design} from '../src/hulls.js';
import {dronePosition,droneTime,needleBorn,needlePosition,needles,packSize} from '../src/arsenal.js';
import {bindGuns} from '../src/turretDamage.js';
import {sweep} from '../src/nozzles.js';
import {slip,styleOf} from '../src/styles.js';
import {fired,missileCount,missilePosition,prepareFire,transform,strikePoint} from '../src/fireControl.js';
import {looks} from '../src/fleet/cards.js';
import {holes,opening} from '../src/wounds.js';
import {clearance} from '../src/traffic.js';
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
const battle=({hurt=0,at=2,mods=['shield'],seed=1,field=seed}={})=>{
  const none=[null,null,null],front=[null,ship('cruiser'),null,null];front[at]={...ship('carrier',...mods),hurt};
  const mine={name:'A',light:'#86c6f4',family:0,flag:ship('flagship'),front,back:none,wings:[ship('fighters'),ship('bombers')]};
  const theirs={name:'B',light:'#ff9b60',family:1,flag:ship('flagship'),front:[null,ship('cruiser'),ship('cruiser'),null],back:none,wings:[ship('fighters'),null]};
  const w=stage(fight(mine,theirs,{log:true,seed}),'5-flattop'+field);w.host=w.ships.find(u=>u.medic==='carrier');return w;
};
const still=u=>({...u,pos:vec(),rot:new Quaternion(),vel:vec()});
// The plating of the ship as it stands, with the torn plates of its holes, in lengths
// of the ship.
const plating=(m,u)=>{
  const at=m.geo.attributes.position,out=[];
  const {tear,nozzle}=m.geo.attributes,whole=m.solids.at(-1).end;
  for(let i=0;i<(u.wear?m.scarred:whole);i+=3){
    const code=i<whole?-1:nozzle.getY(i)-8;if(i>=whole&&Math.floor(code/holes)!==u.dent%looks)continue;
    out.push([0,1,2].map(k=>{const p=vec().fromBufferAttribute(at,i+k);if(i>=whole)p.addScaledVector(vec().fromBufferAttribute(tear,i+k),opening(code%holes,u.wear));return p;}));
  }
  return out;
};
const line=new Ray(),met=vec();
const through=(faces,a,b)=>{
  const d=b.clone().sub(a),l=d.length();line.origin.copy(a);line.direction.copy(d.divideScalar(l||1));
  return faces.some(([p,q,r])=>line.intersectTriangle(p,q,r,false,met)&&met.distanceTo(a)<l);
};
const inside=(place,p)=>p.sub(place.pos).applyQuaternion(place.rot.clone().invert()).divideScalar(place.length);

test('its wings fly out between the hangars and touch nothing, also when it is torn open',()=>{
  let worn=0;const ways=new Set();
  for(const [hurt,ids] of [[0,1],[.5,8]])for(let i=0;i<ids;i++){
    const w=battle({hurt,field:i+1}),m=hull(3,'carrier','5-flattop'+(i+1)),place=still(w.host);let seen=0;
    assert.equal(w.fleets[0].squadrons.length,2);place.dent=hurt?i:0;ways.add(place.dent%looks);course(place,w.fleets[0].squadrons[0].launch);worn=Math.max(worn,place.wear);
    const faces=plating(m,place);
    for(const row of w.fleets[0].squadrons){
      assert.equal(row.home,w.host);
      for(const u of row.members){
        let last=null,step=null;
        for(let t=u.arrive+.18;t<Math.min(u.die,u.arrive+3);t+=.1){
          const at=fly(u,t,vec()).clone(),v=fly(u,t+.1,vec()).clone().sub(at).multiplyScalar(10);
          if(step)assert.ok(v.distanceTo(step)<24,`${u.k} jerks at ${(t-u.arrive).toFixed(1)} s: ${v.distanceTo(step).toFixed(0)}`);step=v;
          course(place,t);const p=inside(place,at);
          if(last)assert.ok(!through(faces,last,p),`${u.k} meets the plating at ${(t-u.arrive).toFixed(2)} s, hurt ${hurt}: ${p.toArray().map(n=>n.toFixed(3))}`);
          last=p.clone();if(p.x>.5){seen++;break;}
        }
      }
      // Nobody leaves on top of the one before.
      for(let k=1;k<row.members.length;k++){
        const [a,b]=[row.members[k-1],row.members[k]],t=b.arrive+.25;
        assert.ok(fly(a,t,vec()).distanceTo(fly(b,t,vec()))>b.length*1.2,`${k} overlaps the one before`);
      }
    }
    assert.ok(seen>=12,'left the slip: '+seen);
  }
  assert.ok(worn>.4&&ways.size===looks,`worn ${worn} in ${ways.size} ways`);
});
const equip=w=>{
  for(const f of w.fleets){
    f.color=new Color(f.light);const battery=cannon(f),made={};
    for(const u of [...f.ships,...f.wings]){
      const m=made[u.rank+':'+(u.medic??'')]??=design(w,f,u.rank,false,false,'small',u.medic);
      m.pivots??=m.mounts.map(a=>vec(...a));m.barrel=battery.barrel;u.model=m;u.orders=[];u.strikes=[];
      if(u.rank)bindGuns(u,battery);
    }
  }
};
test('its own torpedoes and heavy guns clear its plating',()=>{
  const shots={missile:0,driver:0};
  for(const [at,seed,hurt] of [[0,1,0],[3,1,0],[2,2,.5]]){
    const w=battle({at,seed,hurt,mods:['torpedo','driver']}),place=still(w.host);equip(w);prepareFire(w,0);
    for(const e of w.events.filter(e=>e.gun===w.host&&e.kind in shots&&fired(e)).slice(0,12)){
      course(place,e.t);const faces=plating(w.host.model,place),end=strikePoint(e,vec()).clone();shots[e.kind]++;
      for(let j=0;j<(e.kind==='missile'?missileCount(e):1);j++){
        // The first steps matter: after that it is ahead of the ship.
        let last=null;
        for(let q=0;q<=.4;q+=.02){
          const p=e.kind==='missile'?missilePosition(e,e.hit.launch,end,q,vec(),j):vec().lerpVectors(e.hit.launch,end,q);
          p.copy(inside(place,p.clone()));if(p.length()>1)break;
          if(last)assert.ok(!through(faces,last,p),`${e.kind} ${j} from place ${at} at ${e.t.toFixed(1)} s: ${last.toArray().map(n=>n.toFixed(3))}`);last=p;
        }
      }
    }
  }
  assert.ok(shots.missile&&shots.driver,JSON.stringify(shots));
});
test('its drones and needles rise clear of its plating',()=>{
  const seen={swarm:0,shard:0};
  for(const seed of [1,2]){
    const w=battle({seed,at:seed+1,mods:['swarm','shard']}),place=still(w.host);equip(w);prepareFire(w,0);
    for(const e of w.events.filter(e=>e.gun===w.host&&e.kind in seen&&fired(e)).slice(0,4)){
      course(place,e.t);const faces=plating(w.host.model,place),end=strikePoint(e,vec()).clone();seen[e.kind]++;
      for(let k=0;k<(e.kind==='shard'?needles:packSize);k++){
        const born=e.kind==='shard'?needleBorn(e,k):droneTime(e,k)[0];let last=null;
        for(let t=born;t<Math.min(born+1.2,e.end-.1);t+=.03){
          const at=e.kind==='shard'?needlePosition(e,e.hit.launch,t,k,vec()):dronePosition(e,e.hit.launch,end,t,k,vec());
          course(place,t);const p=inside(place,at.clone());if(p.length()>1.2)break;
          if(last)assert.ok(!through(faces,last,p),`${e.kind} ${k} at ${(t-born).toFixed(2)} s: ${last.toArray().map(n=>n.toFixed(3))}`);last=p.clone();
        }
      }
    }
  }
  assert.ok(seen.swarm&&seen.shard,JSON.stringify(seen));
});
test('its shield closes round all of it, and a hit lies on the shield of a damaged ship',()=>{
  const w=battle(),{host}=w;equip(w);prepareFire(w,0);
  const far=Math.max(...corners(hull(3,'carrier')).map(p=>p.clone().divide(host.fieldSize).length()));
  assert.ok(far<=1,'reaches '+far);
  const u={...host,wear:.7,dent:2},p=vec(0,.1,.2),out=inside(u,transform(u,p,vec()));
  assert.ok(out.distanceTo(p)<1e-6);
});
test('two of them side by side keep clear of each other by their real beam',()=>{
  const {host}=battle(),x=vec(1),y=vec(0,1),b={...host,id:host.id+1};
  assert.ok(clearance(host,vec(),x,y,b,vec(0,0,host.length*.45),x,y)<0);
  assert.ok(clearance(host,vec(),x,y,b,vec(0,0,host.length*.55),x,y)>0);
});

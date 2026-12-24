import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,PerspectiveCamera} from 'three';
import {course,makeWorld,stepWorld,vec} from '../src/world.js';
import {prepareFire,fired,transform,strikePoint} from '../src/fireControl.js';
import {cannon,design} from '../src/hulls.js';
import {bindGuns} from '../src/turretDamage.js';
import {heavy,kits,chargeTime,arcHold,packSize,droneTime,dronePosition,droneLost,strafes,strafing,vortexPosition,needles,needleHit,needleBlast,needlePoint,needlePosition,prismStations,prismFocus,prismSweep} from '../src/arsenal.js';
import {plateShell} from '../src/plates.js';
import {contact,strength} from '../src/shields.js';
import {battleEvents,soundPosition} from '../src/eclipse.js';
import {effect} from '../src/audio/design.js';
import {director} from '../src/cinema.js';

function equip(seed){
  const w=makeWorld(seed);
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const battery=cannon(f);
    for(let i=0;i<5;i++){
      const m=design(w,f,i);
      m.pivots=m.mounts.map(a=>vec(...a));m.barrel=battery.barrel;
      for(const u of [...f.ships,...f.wings].filter(m=>m.rank===i)){u.model=m;u.orders=[];u.strikes=[];bindGuns(u,battery);}
    }
  }
  prepareFire(w,0);
  return w;
}
const worlds=new Map(),battle=seed=>worlds.get(seed)??worlds.set(seed,equip(seed)).get(seed);
const SEEDS=['arcturus','orion','kepler','2-0002','2-0008'];

test('shared battles preserve shield contacts for glancing fighter shots',()=>{
  for(const [seed,t,gun,target] of [['rhea',36.1473703,43,205],['3-0023',74.6892183,73,147]]){
    const w=battle(seed);
    const e=w.events.find(e=>e.kind==='bolt'&&e.gun.id===gun&&e.target.id===target&&Math.abs(e.t-t)<1e-6);
    assert.ok(e?.shield?.deflect,seed);
    assert.equal(e.shield.at,e.end);
    assert.ok(e.target.shieldLog.includes(e.shield));
    const u={...e.target,pos:vec(),rot:e.target.rot.clone(),vel:vec()};
    course(u,e.end);
    const {launch,end}=e.hit,local=vec(),normal=vec();
    assert.ok(contact(u,launch,end,local,normal));
    assert.deepEqual(local,e.shield.local);
    assert.ok(transform(u,local,vec()).sub(launch).dot(end.clone().sub(launch))<0);
    assert.equal(contact(u,launch,end,local,normal,true),false);
  }
});

test('heavy weapons follow the fleet style, repeat per seed and vary between battles',()=>{
  const mixes=new Set(),fielded=new Set();
  for(let i=0;i<9;i++){
    const w=makeWorld('arsenal-'+i),again=i<2?makeWorld('arsenal-'+i):w;
    const brief=w=>w.events.filter(e=>heavy.has(e.kind)).map(e=>[e.t,e.end,e.kind,e.gun.id,e.target.id,e.seed]);
    assert.deepEqual(brief(w),brief(again));
    for(const f of w.fleets){
      assert.ok(f.heavy.length&&f.heavy.every(k=>kits[f.family].includes(k)));
      f.heavy.forEach(k=>fielded.add(k));
    }
    assert.ok(w.heavy.length>=6&&w.heavy.length<=40,'shots '+w.heavy.length);
    for(const e of w.heavy){
      assert.ok(kits[e.gun.f.family].includes(e.kind)&&e.target.f!==e.gun.f);
      assert.ok(e.t>w.firstShot&&e.end>e.t&&e.end<e.target.die);
    }
    mixes.add(w.fleets.map(f=>f.heavy.join()).join('/'));
  }
  assert.equal(fielded.size,4);
  assert.ok(mixes.size>4);
});

test('lightning hops never strike the same ship twice and end together',()=>{
  let hops=0;
  for(const seed of SEEDS){
    const w=battle(seed);
    for(const e of w.events.filter(e=>e.kind==='arc'&&e.hop)){
      hops++;
      assert.ok(e.from.kind==='arc'&&e.from.hop===e.hop-1&&e.from.t<e.t);
      const line=[];
      for(let o=e;o;o=o.from)line.push(o.target);
      assert.equal(new Set(line).size,line.length);
      assert.equal(e.until,e.from.until);
      if(e.blocked)continue;
      assert.ok(e.hit.launch.distanceTo(e.from.hit.end)<1e-9);
    }
    for(const e of w.events.filter(e=>e.kind==='arc'&&!e.hop))assert.ok(Math.abs(e.until-e.t-arcHold)<1e-9);
  }
  assert.ok(hops>5);
});

test('drones and rings start at their mounts, reach the target and are pure functions of time',()=>{
  const p=vec(),q=vec();
  let drones=0;
  for(const seed of SEEDS)for(const e of battle(seed).events.filter(e=>fired(e)&&(e.kind==='swarm'||e.kind==='vortex'))){
    const {launch,end}=e.hit;
    stepWorld(battle(seed),e.end);
    if(e.kind==='vortex'){
      assert.ok(vortexPosition(e,launch,end,e.t,p).distanceTo(launch)<1e-6);
      assert.ok(vortexPosition(e,launch,end,e.end,p).distanceTo(end)<1e-6);
      continue;
    }
    for(let k=0;k<packSize;k++){
      const [born,done]=droneTime(e,k);
      assert.ok(dronePosition(e,launch,end,done,k,p).distanceTo(end)<1e-6);
      dronePosition(e,launch,end,e.end-1,k,p);dronePosition(e,launch,end,born,k,q);
      assert.ok(dronePosition(e,launch,end,e.end-1,k,q).equals(p));
      assert.ok(droneLost(e,k)<=1&&(droneLost(e,k)===1||droneLost(e,k)>.4));
      for(const t of strafes(e,k)){
        const beat=strafing(e,k,t);
        assert.ok(t>born&&t<done&&Math.min(beat,1-beat)<1e-6);
      }
      drones++;
    }
  }
  assert.ok(drones>20);
});

test('needles and colours meet the target at their own times and stay on it',()=>{
  const p=vec(),q=vec(),posts=[0,1,2,3].map(()=>vec());
  let count=0,held=0;
  for(const seed of SEEDS)for(const e of battle(seed).events.filter(e=>fired(e)&&(e.kind==='shard'||e.kind==='prism'))){
    const at=()=>e.shield?.deflect?transform(e.target,e.shield.local,vec()):transform(e.target,e.hit.local,vec());
    count++;
    if(e.kind==='prism'){
      assert.ok(Math.abs(e.end-e.t-prismSweep)<1e-9);
      stepWorld(battle(seed),e.end);
      prismStations(e,e.hit.launch,e.hit.end,e.end,posts);
      assert.ok(posts.every(v=>Number.isFinite(v.lengthSq())));
      for(let i=0;i<6;i++){
        assert.ok(prismFocus(e,strikePoint(e,q),e.end,i,p).distanceTo(q)<1e-3);
        // A colour that misses the ship lights empty space.
        prismFocus(e,q,e.t,i,p).sub(e.target.pos).divideScalar(e.target.length);
        assert.ok(p.length()<.7,'starts on the target');
      }
      continue;
    }
    assert.equal(e.hit.needles.length,needles-1);
    for(let k=0;k<needles;k++){
      const hit=needleHit(e,k);
      assert.ok(hit>e.t&&hit<e.end&&needleBlast(e,k)>=e.end);
      if(e.shield?.deflect)assert.ok(needleBlast(e,k)<e.end+.2,'gone before the plates');
      stepWorld(battle(seed),hit);
      needlePosition(e,e.hit.launch,hit-1e-7,k,p);needlePoint(e,k,q);
      assert.ok(p.distanceTo(q)<1e-3);
      if(!k)assert.ok(q.distanceTo(at())<1e-6);
      if(e.shield?.deflect){
        held++;q.sub(e.target.pos).applyQuaternion(e.target.rot.clone().invert()).divideScalar(e.target.length).divide(e.target.fieldSize);
        assert.ok(Math.abs(q.length()-1)<1e-5,'on the field');
      }
    }
  }
  assert.ok(count>8&&held>0,count+' '+held);
});

test('every visible strike has one sound at its own time and place',()=>{
  const p=vec();
  for(const seed of SEEDS){
    const w=battle(seed),cues=battleEvents(w);
    for(const e of w.events.filter(e=>heavy.has(e.kind)&&fired(e))){
      const mine=cues.filter(c=>c.e===e);
      const lead=!e.hop&&!e.pack;
      assert.equal(mine.filter(c=>c.kind==='shot').length,lead?1:0);
      assert.equal(mine.filter(c=>c.kind==='charge').length,lead&&chargeTime[e.kind]?1:0);
      const strikes=mine.filter(c=>c.kind==='hit');
      assert.equal(strikes.length,e.kind==='arc'&&!e.hop?0:1);
      stepWorld(w,e.end);
      // Drawn and heard on the shield skin when the field stops it.
      const at=e.shield?.deflect?transform(e.target,e.shield.local,vec()):e.hit.end;
      for(const c of strikes)assert.ok(soundPosition(c,p,e.end).distanceTo(at)<1e-6);
      if(e.kind==='vortex')assert.ok(soundPosition(mine.find(c=>c.kind==='shot'),p,e.end).distanceTo(at)<1e-6);
      for(const c of mine){
        const [name,level]=effect(c);
        assert.ok(name&&level>0);
        assert.ok(Number.isFinite(soundPosition(c,p).lengthSq()));
      }
    }
    const down=w.ships.filter(u=>u.rank>1).flatMap(u=>u.reboots);
    assert.equal(cues.filter(c=>c.kind==='reboot').length,down.length);
  }
});

test('the shield shell is closed, mostly hexagonal and coarser on escorts',()=>{
  for(const n of [170,320,620]){
    const radii=vec(.615,.24,.425),shell=plateShell(radii,n),plates=new Map();
    for(let i=0;i<shell.index.length;i+=3){
      const hub=shell.index[i],at=shell.centre.slice(hub*3,hub*3+3);
      plates.set(hub,(plates.get(hub)??0)+1);
      assert.equal(shell.edge[hub*2],0);
      assert.ok(Math.abs(vec(...at).divide(radii).length()-1)<1e-5);
    }
    assert.equal(plates.size,n);
    assert.ok([...plates.values()].every(k=>k>=4&&k<=9));
    assert.ok([...plates.values()].filter(k=>k===6).length>n*.6);
  }
});

test('the director shows heavy weapons that fire and leaves the other shots in place',()=>{
  let shown=0;
  for(const seed of SEEDS){
    const w=battle(seed),d=director(w),camera=new PerspectiveCamera(50,1.8,.16,9000);
    for(const [i,e] of d.heavy.entries()){
      if(!e)continue;
      shown++;
      assert.equal(d.shots[i],'heavy');
      assert.ok(fired(e)&&d.cuts[i]<e.end&&d.cuts[i+1]>e.end+1);
      stepWorld(w,e.end+.1);d.update(camera,e.end+.1);
      const at=vec().copy(e.kind==='swarm'?e.target.pos:e.hit.end);
      if(e.kind==='driver')continue;
      camera.updateMatrixWorld();at.project(camera);
      assert.ok(Math.abs(at.x)<1&&Math.abs(at.y)<1&&at.z<1,seed+' '+e.kind+' in frame');
    }
    assert.ok(d.cuts.every((t,i)=>!i||t-d.cuts[i-1]>2));
  }
  assert.ok(shown>=4);
});

test('every field that breaks comes back once, unless the ship or its generator is gone',()=>{
  let back=0;
  for(const seed of SEEDS){
    const w=battle(seed);
    for(const u of w.ships){
      const limit=Math.min(u.die,u.depart,u.systems?.shield.down??Infinity,172)-1;
      const due=u.shieldLog.filter(h=>h.collapse&&h.at+10.25<limit);
      assert.equal(u.reboots.length,due.length,seed+' '+u.id);
      for(const [i,t] of u.reboots.entries()){
        assert.equal(strength(u,t-.05),0);assert.ok(strength(u,t+.05)>0||u.shieldLog.some(h=>h.at>t&&h.at<=t+.05));
        assert.ok(!u.shieldLog.some(h=>h.at>due[i].at&&h.at<t));back++;
      }
    }
  }
  assert.ok(back>40);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Ray} from 'three';
import {battleInfo,makeWorld,matchupSeed,nextSeed,stylePair,stepWorld,vec} from '../src/world.js';
import {design} from '../src/hulls.js';
import {helm,demand,burn,burns,wanted} from '../src/helm.js';
import {styles} from '../src/styles.js';
import {kits} from '../src/arsenal.js';
import {removed} from '../src/breach.js';
import {plateSkin} from '../src/plates.js';
import {membraneSkin} from '../src/membrane.js';
import {harpSkin} from '../src/harp.js';

function equip(seed){
  const w=makeWorld(seed);
  for(const f of w.fleets){
    f.color=new Color(f.light);
    for(let i=1;i<5;i++){
      const m=design(w,f,i);
      for(const u of f.ships)if(u.rank===i)u.model=m;
    }
  }
  return w;
}
test('new battles draw from all three styles',()=>{
  assert.match(nextSeed(),/^5-[0-9a-f]{8}$/);
  assert.match(nextSeed(false),/^3-[0-9a-f]{8}$/);
  assert.match(nextSeed(true),/^5-[0-9a-f]{8}$/);
  assert.equal(stylePair('vesper'),null);
  const pairs=new Map(),sides=new Set();
  for(let i=0;i<300;i++){
    const {pair,light}=stylePair('2-style'+i);
    assert.notEqual(pair[0],pair[1]);
    sides.add(pair.indexOf(2));
    const key=[...pair].sort().join('');pairs.set(key,(pairs.get(key)??0)+1);
  }
  assert.deepEqual([...pairs.keys()].sort(),['01','02','12']);
  assert.ok(Math.min(...pairs.values())>35&&pairs.get('01')<90);
  assert.equal(sides.size,3);
  for(const seed of ['2-0002','2-0011']){
    const w=makeWorld(seed);
    assert.deepEqual(w.fleets.map(f=>f.family),stylePair(seed).pair);
    assert.notEqual(w.fleets[0].light,w.fleets[1].light);
    for(const f of w.fleets)assert.ok(f.heavy.length&&f.heavy.every(k=>kits[f.family].includes(k)));
  }
});
test('a matchup is encoded in the seed, in either fleet order',()=>{
  for(const pair of [null,[0,1],[0,2],[1,2]]){
    for(let i=0;i<32;i++){
      const seed=matchupSeed(pair);
      assert.match(seed,/^4-[0-9a-f]{8}$/);
      if(pair)assert.deepEqual(stylePair(seed).pair.sort(),pair);
    }
  }
});
test('featured systems show the same fleet order as the battle',()=>{
  for(const [seed,name,pair] of [
    ['arcturus','Cygnus IV',[1,0]],['vesper','Sadr Minor',[0,1]],
    ['kepler','Cetus Belt',[1,0]],['vega','Kepler Pass',[0,1]],
    ['rhea','Mizar Prime',[1,0]],['4-0005','Nysa Veil',[2,0]]
  ]){
    const info=battleInfo(seed);
    assert.equal(info.name,name);
    assert.deepEqual(info.pair,pair);
  }
});
test('every hull has six gun mounts, engines, a launcher and jets on its plating',()=>{
  for(const seed of ['vesper','2-0003','2-0011'])for(const f of equip(seed).fleets)for(const u of new Set(f.ships.map(u=>u.model))){
    assert.equal(u.mounts.length,6);
    assert.ok(u.engines.length&&u.ramp.length===3);
    assert.ok(u.thrusters.length>=8,seed+' '+f.family+' '+u.thrusters.length);
    // Both ends and both sides, so that a ship can start and stop a turn.
    for(const s of [-1,1]){
      assert.ok(u.thrusters.some(j=>j.dy===s&&j.x>.1)&&u.thrusters.some(j=>j.dy===s&&j.x<-.1),seed+' '+f.family+' pitch '+s);
      assert.ok(u.thrusters.some(j=>j.dz===s&&j.x>.1)&&u.thrusters.some(j=>j.dz===s&&j.x<-.1),seed+' '+f.family+' yaw '+s);
    }
    // Brakes come in pairs with nothing of the ship's own in front of them.
    const brakes=u.thrusters.filter(j=>j.dx),at=u.geo.attributes.position,ray=new Ray(vec(),vec(1,0,0));
    assert.equal(brakes.length,2,seed+' '+f.family);
    for(const j of brakes){
      ray.origin.copy(j).x+=j.size*.4;
      for(let i=0;i<at.count;i+=3)assert.ok(!ray.intersectTriangle(...[0,1,2].map(k=>vec().fromBufferAttribute(at,i+k)),false,vec()),seed+' '+f.family+' brake');
    }
    // The hull stays inside the beam that other systems assume.
    for(let i=0;i<at.count;i++)assert.ok(Math.abs(at.getZ(i))<=styles[f.family].half+.012,seed+' '+f.family+' '+at.getZ(i));
    for(const p of [...u.mounts.map(m=>vec(...m)),...u.thrusters.map(j=>vec(j.x,j.y,j.z))])
      assert.ok(Math.abs(p.x)<.6&&Math.abs(p.y)<.3&&Math.abs(p.z)<.36);
  }
});
test('jets push the way the ship really accelerates and repeat after a seek',()=>{
  const order=demand(),again=demand(),torque=vec(),force=vec(),arm=vec(),dir=vec();
  let turns=0,moves=0,good=0;
  for(const seed of ['vesper','2-0003']){
    const w=equip(seed);
    for(const u of w.ships.filter(u=>u.rank>1))for(let t=u.arrive+4;t<Math.min(u.die,130);t+=1.7){
      helm(u,t,order);torque.set(0,0,0);force.set(0,0,0);
      for(const j of u.model.thrusters){
        const need=wanted(j,order);if(!need)continue;
        dir.set(j.dx,j.dy,j.dz).multiplyScalar(-need);force.add(dir);
        torque.add(arm.set(j.x,j.y,j.z).cross(dir));
      }
      const work=torque.x*order.couple.x*9+(torque.y*order.couple.y+torque.z*order.couple.z)*2.8+force.dot(order.push)*.55;
      if(work){moves++;if(work>0)good++;}
      if(Math.abs(order.couple.y)>.6&&order.push.length()<.3){turns++;assert.ok(torque.y*order.couple.y>0);}
      stepWorld(w,t+20);helm(u,t,again);
      assert.deepEqual(again,order);
      const level=burn(u,u.model.thrusters[0],0,t,order);
      assert.ok(level>=0&&level<=1&&level===burn(u,u.model.thrusters[0],0,t,again));
    }
  }
  // Jets inside a gravity cut go out with the plating around them.
  let cut=0;
  for(const seed of ['vesper','2-0002','2-0011'])for(const u of equip(seed).ships.filter(u=>u.breach))
    for(const j of u.model.thrusters)if(removed(u,j,u.breach.time+4))cut++;
  assert.ok(cut>0);
  assert.equal(good,moves);assert.ok(moves>100&&turns>5,moves+' '+turns);
});
test('large ships announce real manoeuvres, spaced out and only while they can steer',()=>{
  for(const seed of ['vesper','2-0003'])for(const u of equip(seed).ships.filter(u=>u.rank>2)){
    const list=burns(u);
    assert.deepEqual(list,burns(u));
    for(const [i,{t,jet}] of list.entries()){
      assert.ok(u.model.thrusters.includes(jet));
      assert.ok(t>u.arrive&&t<Math.min(u.die,u.systems?.drive.down??Infinity));
      if(i)assert.ok(t-list[i-1].t>3);
    }
  }
});

test('every fleet wears its own field, on the ellipsoid that stops the shots',()=>{
  const radii=vec(.63,.255,.38),shaders=new Set();
  for(const skin of [(r,big,small)=>plateSkin(r,big?small?320:620:170),membraneSkin,harpSkin])for(const [big,small] of [[true,false],[true,true],[false,false]]){
    const {geometry,vertexShader,fragmentShader}=skin(radii,big,small),p=geometry.attributes.position;
    shaders.add(vertexShader+fragmentShader);
    // Seven attributes per hit and four for the instance matrix.
    assert(Object.keys(geometry.attributes).length+7+4<=16);
    for(let i=0;i<p.count;i++){
      const r=vec().fromBufferAttribute(p,i).divide(radii).length();
      assert(Math.abs(r-1)<.03,`a part of the field at ${r}`);
    }
    assert(Math.max(...geometry.index.array)<p.count);
  }
  assert.equal(shaders.size,3);
});

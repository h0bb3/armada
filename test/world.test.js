import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {makeWorld,stepWorld,finale,timeEnd,random} from '../src/world.js';
import {director} from '../src/cinema.js';
import {design} from '../src/ships.js';

function snapshot(w,t){
  const camera=new PerspectiveCamera(50,1.8,.16,9000);
  const scene=director(w);
  stepWorld(w,t);scene.update(camera,t);
  return [w.name,w.winner,w.fleets.map(f=>[f.name,f.family,f.light]),
    w.ships.map(u=>u.pos.toArray()),w.fighters.filter(u=>t<u.die).map(u=>u.pos.toArray()),
    camera.position.toArray(),camera.quaternion.toArray(),w.events.map(e=>[e.t,e.target.id])];
}
test('a shared seed replays independently of frame skips',()=>{
  const a=makeWorld('vesper'),b=makeWorld('vesper');
  for(let t=0;t<159;t+=.32)stepWorld(a,t);
  assert.deepEqual(snapshot(a,15),snapshot(b,15));
  assert.notDeepEqual(snapshot(a,47),snapshot(makeWorld('helios'),47));
});
test('both fleets have five classes, distinct designs and a single victor',()=>{
  for(const seed of ['rhea','1','sol','prelude','odin','tycho','😀']){
    const w=makeWorld(seed);
    assert.notEqual(w.fleets[0].family,w.fleets[1].family);
    assert.notEqual(w.fleets[0].light,w.fleets[1].light);
    assert.equal(w.ships.length,50);assert.equal(w.fighters.length,400);
    for(const f of w.fleets){
      assert.deepEqual(new Set([...f.ships,...f.wings].map(u=>u.rank)),new Set([0,1,2,3,4]));
      assert.equal(f.ships[0].die,f.side===w.winner?Infinity:finale);
      for(const u of [...f.ships,...f.wings])if(f.side!==w.winner)assert.ok(u.die<timeEnd);
    }
    for(const e of w.events){
      assert.ok(e.end<=e.target.die&&e.t<e.gun.die&&e.end>e.t);
      assert.notEqual(e.gun.f.side,e.target.f.side);
    }
    assert.equal(w.kills.at(-1).rank,4);
  }
});
test('camera, trajectories and model buffers remain finite through the full battle',()=>{
  const w=makeWorld('rhea'),d=director(w);
  for(const f of w.fleets)for(let rank=0;rank<=4;rank++){
    const {geo}=design(w,f,rank);
    for(const a of Object.values(geo.attributes))assert.ok(a.array.every(Number.isFinite));
    geo.dispose();
  }
  for(const aspect of [390/844,16/9]){
    const camera=new PerspectiveCamera(50,aspect,.16,9000);
    for(let i=0;i<timeEnd*4;i++){
      const t=i*.25;
      stepWorld(w,t);d.update(camera,t);
      assert.ok(camera.position.toArray().every(Number.isFinite));
      assert.ok(camera.quaternion.toArray().every(Number.isFinite));
      assert.ok(d.speed(t)>.29&&d.speed(t)<=1);
    }
  }
});

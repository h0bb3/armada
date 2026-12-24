import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Quaternion,Vector3} from 'three';
import {makeWorld,stepWorld,finale,timeEnd} from '../src/world.js';
import {director} from '../src/cinema.js';
import {design} from '../src/hulls.js';
import {Color} from 'three';
import {pack,unpack} from '../src/plan.js';

function snapshot(w,t){
  const camera=new PerspectiveCamera(50,1.8,.16,9000);
  const scene=director(w);
  stepWorld(w,t);scene.update(camera,t);
  return [w.name,w.winner,w.fleets.map(f=>[f.name,f.family,f.light]),
    w.ships.map(u=>u.pos.toArray()),w.fighters.filter(u=>t<u.die).map(u=>u.pos.toArray()),
    camera.position.toArray(),camera.quaternion.toArray(),w.events.map(e=>[e.t,e.target.id])];
}
test('scrubbing to a moment shows the same as playing to it',()=>{
  const a=makeWorld('vesper'),b=makeWorld('vesper');
  for(let t=0;t<159;t+=.32)stepWorld(a,t);
  assert.deepEqual(snapshot(a,15),snapshot(b,15));
  assert.notDeepEqual(snapshot(a,47),snapshot(makeWorld('helios'),47));
});
test('a transferred flight plan keeps ship identities, paths and seeded camera shots',()=>{
  const seed='4-0000',live=makeWorld(seed),planned=makeWorld(seed);
  const [data,transfer]=pack(planned);
  const w=unpack(structuredClone(data,{transfer}));
  assert.equal(planned.fighters[0].path.byteLength,0);
  assert.ok(w.crashes.length);
  for(const u of w.fighters){
    assert.equal(u.row.members[u.k],u);
    assert.deepEqual(u.path,live.fighters.find(v=>v.id===u.id).path);
  }
  for(const t of [0,77.4,158,22.4])assert.deepEqual(snapshot(w,t),snapshot(live,t));
});
test('both fleets have five classes, distinct designs and a single victor',()=>{
  for(const seed of ['rhea','1','sol','prelude','odin','tycho','😀']){
    const w=makeWorld(seed);
    assert.notEqual(w.fleets[0].family,w.fleets[1].family);
    assert.notEqual(w.fleets[0].light,w.fleets[1].light);
    assert.ok(w.ships.length>=28&&w.ships.length<=70);
    assert.ok(w.fighters.length>=240&&w.fighters.length<=500);
    for(const f of w.fleets){
      assert.deepEqual(new Set([...f.ships,...f.wings].map(u=>u.rank)),new Set([0,1,2,3,4]));
      assert.equal(f.ships[0].die,f.side===w.winner?Infinity:w.finale);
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
    f.color=new Color(f.light);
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

test('the next battle opens soon after the winner has jumped, however early it was won',()=>{
  const spans=[];
  for(const seed of ['arcturus','rhea','6-0014','6-0047','5-0539','5-816d','4-0617','5-2511']){
    const w=makeWorld(seed),flagship=w.fleets[w.winner].ships[0];
    spans.push(w.end);
    assert.ok(w.end<=timeEnd&&w.end-flagship.depart>3.5&&w.end-flagship.depart<=4.01,seed);
    assert.ok(w.end-w.finale>10,seed);
    for(const u of w.kills)if(u.rank)assert.ok(u.die<w.end-5,seed+' '+u.id);
    const d=director(w);
    assert.ok(d.cuts.at(-1)<flagship.depart-.5,seed+' shows the jump');
  }
  assert.ok(Math.max(...spans)-Math.min(...spans)>12);
});

test('director stays clear of hulls during approaches, passes and explosions',()=>{
  const p=new Vector3(),rot=new Quaternion();
  for(const seed of ['sol','g','i','k','l','m']){
    const w=makeWorld(seed),d=director(w);
    for(const aspect of [390/844,16/9]){
      const camera=new PerspectiveCamera(50,aspect,.16,9000);
      for(let i=0;i<timeEnd*5;i++){
        const t=i*.2;
        stepWorld(w,t);d.update(camera,t);
        for(const u of w.ships){
          if(u.die+6<t||u.depart+2<t)continue;
          p.subVectors(camera.position,u.pos).applyQuaternion(rot.copy(u.rot).invert()).divideScalar(u.length);
          if(Math.abs(p.x)<.54&&Math.abs(p.y)<.13&&Math.abs(p.z)<.18)
            assert.fail('Camera intersects hull '+u.id+' on '+seed+' at '+t+' s');
        }
      }
    }
  }
});

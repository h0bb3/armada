import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld,driftShip,timeEnd,vec} from '../src/world.js';
import {tour,stopAt,spot} from '../src/tour.js';

const seeds=['arcturus','vesper','2-0002','3-0001','3-0010','3-000005a0'];
const built=seeds.map(seed=>{const w=makeWorld(seed);return {seed,w,stops:tour(w)};});

test('the tour covers the whole battle in calm stops',()=>{
  for(const {seed,w,stops} of built){
    assert.equal(stops[0].start,0);assert.equal(stops.at(-1).end,timeEnd);
    assert.ok(stops.length>=8&&stops.length<=12,seed);
    stops.forEach((s,i)=>{
      if(i)assert.equal(s.start,stops[i-1].end);
      assert.ok(s.end-s.start>7,`${seed} ${i} is too brief`);
      assert.ok(s.t>=s.start&&s.t<s.end&&s.drift.length()<=4.5+1e-9);
      assert.equal(stopAt(stops,(s.start+s.end)/2),i);
    });
    // The loss that decides the battle is always one of them.
    assert.ok(stops.some(s=>Math.abs(s.t-w.finale)<.01),seed);
  }
});

test('no hull flies through the visitor, and the event is ahead',()=>{
  const p=vec(),d=vec(),keel=vec();
  for(const {seed,w,stops} of built)for(const [i,s] of stops.entries()){
    const ahead=d.subVectors(s.focus,s.home).setY(0).normalize();
    assert.ok(ahead.x*-Math.sin(s.yaw)+ahead.z*-Math.cos(s.yaw)>.999);
    for(let t=s.start;t<s.end;t+=.5){
      spot(s,t,p);
      for(const u of w.ships)if(t>u.arrive&&t<Math.min(u.die+6,u.depart)){
        driftShip(u,t);keel.set(1,0,0).applyQuaternion(u.rot);d.subVectors(p,u.pos);
        const x=Math.max(-.5*u.length,Math.min(.5*u.length,d.dot(keel)));
        const gap=d.addScaledVector(keel,-x).length();
        assert.ok(gap>u.length*.17+12,`${seed} stop ${i} at ${t}: ship ${u.id} ${gap.toFixed(0)}`);
      }
    }
  }
});

test('the same link gives the same tour',()=>{
  const again=tour(makeWorld('3-0010')),first=built.find(b=>b.seed==='3-0010').stops;
  assert.deepEqual(again.map(s=>[s.t,...s.home.toArray(),s.yaw]),first.map(s=>[s.t,...s.home.toArray(),s.yaw]));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {heavens,orbit,flown,turned,seeds,spots} from '../src/fleet/systems.js';
import {sectors,legs} from '../src/fleet/career.js';
import {enemyFleet} from '../src/fleet/cards.js';
import {makeMap,placed} from '../src/fleet/realm.js';
import {vec} from '../src/world.js';

const fleets=i=>[0,1,2,3].map(of=>({kind:'fight',of})).concat([0,1].map(of=>({kind:'elite',of})),{kind:'boss',of:0}).map(at=>enemyFleet(i*legs+(at.kind==='boss'?legs-1:2),1,at));
const view=wide=>(wide?vec(600,-280,0):vec(425,-645,0)).normalize();
test('every fleet waits under a sky of its own, and every sector has its own system',()=>{
  assert.deepEqual(sectors.map(s=>s.sky.seed),seeds);
  for(let i=0;i<sectors.length*2;i++){
    const skies=fleets(i).map(e=>heavens(e.sky)),looks=skies.map(h=>[h.worlds[0].i,h.where,h.extra,h.moons.filter(Boolean).length].join());
    assert.equal(new Set(looks).size,7,looks.join(' '));
    // One fight after the other brings another view and another guest.
    for(let k=1;k<4;k++)for(const key of ['where','extra'])assert.notEqual(skies[k][key],skies[k-1][key]);
    assert.equal(skies[6].worlds[0].i,0,'the boss stands before the world of the sector');
  }
  assert.notDeepEqual(fleets(0)[0].sky,fleets(6)[0].sky);
});
test('the near world can be seen from the player\'s line, upright and lying down',()=>{
  for(const seed of seeds)for(let spot=0;spot<7;spot++)for(const wide of [false,true]){
    const h=heavens({seed,spot,lap:0},wide),w=h.worlds[0],f=view(wide),side=vec(0,0,1),up=vec().crossVectors(side,f).normalize();
    // The point of its disc that is nearest to the middle of the picture.
    const p=w.at.clone().addScaledVector(f.clone().addScaledVector(w.at,-f.dot(w.at)).normalize(),w.size),z=p.dot(f),tan=Math.tan((wide?23:31)*Math.PI/180);
    assert.ok(z>0&&Math.abs(p.dot(side)/z)<tan*(wide?16/9:390/844)&&Math.abs(p.dot(up)/z)<tan,`${seed} ${spot} ${h.where} ${wide}`);
  }
  assert.equal(Object.keys(spots).length,4);
});
test('the sky moves, slowly, and stays sound for hours',()=>{
  const a=vec(),b=vec();
  for(const seed of seeds)for(let spot=0;spot<7;spot++){
    const h=heavens({seed,spot,lap:1});
    for(const w of h.worlds){
      const speed=2*Math.PI*w.size/Math.abs(w.day)*180/Math.PI;
      assert.ok(speed>.12&&speed<.6,`${seed} ${spot} turns ${speed} degrees a second`);
      for(const v of [w.at,w.axis])assert.ok(Math.abs(v.length()-1)<1e-9);
      const lean=Math.abs(w.axis.dot(w.at));assert.ok(lean>.2&&lean<.6,'the rings are never edge on');
      if(w.ring)assert.ok(w.size<.45);
    }
    for(const m of h.moons.filter(Boolean))for(let t=0;t<3600;t+=7){
      orbit(m,t,a);orbit(m,t+1,b);
      assert.ok(a.length()>.2,'it keeps away from the eye');
      assert.ok(a.distanceTo(m.of.at)>m.of.size+m.radius,'and from its world');
      assert.ok(a.normalize().angleTo(b.normalize())*180/Math.PI<1.3,'and does not race');
    }
  }
});
test('no two fleets of a map wait under the same sky, on a map from an older save either',()=>{
  for(let i=0;i<60;i++){
    const m=makeMap(i%8,i%7),fleets=m.cells.filter(c=>c.guard);
    if(i%2){for(const c of fleets)delete c.guard.place;placed(m);}
    const looks=fleets.map(c=>{const h=heavens(enemyFleet(c.guard.n,1,c.guard).sky);return [h.where,h.extra,h.worlds[0].i,h.side,...h.worlds[0].at.toArray()].join();});
    assert.equal(new Set(looks).size,fleets.length);
    assert.equal(fleets.filter(c=>c.guard.place===6).length,0);
  }
});
test('nothing jumps when something has gone all the way round',()=>{
  for(let t=0;t<1000;t+=.05){const a=flown(t),b=flown(t+.05);assert.ok(Math.abs(a.light-b.light)<.01);assert.ok(Math.abs(a.along-b.along)<.001||a.light<.01);}
  assert.equal(flown(0).light,1);
  const round=(a,b)=>Math.min(Math.abs(a-b),1-Math.abs(a-b));
  for(const w of heavens({seed:'pale3',spot:2,lap:0}).worlds)for(const pace of [1,1.28])for(let t=0;t<3000;t+=1)assert.ok(round(turned(w,t,pace),turned(w,t+1,pace))<.012);
});
test('turning the page moves the sky, and nothing else about it changes',()=>{
  for(const seed of seeds)for(let spot=0;spot<30;spot++){
    const a=heavens({seed,spot,lap:0}),b=heavens({seed,spot,lap:0},true);
    assert.deepEqual([a.where,a.extra,a.side,a.worlds.map(w=>[w.i,w.day,w.from,w.phase]),a.moons.map(Boolean)],[b.where,b.extra,b.side,b.worlds.map(w=>[w.i,w.day,w.from,w.phase]),b.moons.map(Boolean)]);
  }
});

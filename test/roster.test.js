import test from 'node:test';
import assert from 'node:assert/strict';
import {equip} from '../tools/cuts.mjs';
import {filters,fleetShips,neighborShip,wounds} from '../src/roster.js';

test('every ship is active or lost, and only active ships are damaged',()=>{
  for(const seed of ['arcturus','5-0001','kepler']){
    const w=equip(seed);
    for(const t of [0,40,62,106.2,w.end])for(const u of w.ships){
      assert.ok(filters.all(u,t));
      assert.notEqual(filters.active(u,t),filters.lost(u,t));
      if(filters.damaged(u,t))assert.ok(filters.active(u,t)&&u.rank>=3);
    }
    assert.ok(w.ships.every(u=>!filters.damaged(u,0)&&!filters.lost(u,0)),seed);
    assert.ok(w.ships.some(u=>filters.damaged(u,106.2)),seed);
  }
});

test('a ship changes filter at the exact moment of the hit and the loss',()=>{
  const w=equip('arcturus');
  const u=w.ships.find(u=>u.die<w.end&&u.systems&&Object.values(u.systems).some(z=>z.hits.some(h=>h.end<u.die)));
  const first=Math.min(...Object.values(u.systems).flatMap(z=>z.hits.map(h=>h.end)));
  assert.equal(filters.damaged(u,first-1e-6),false);
  assert.equal(filters.damaged(u,first),true);
  assert.ok(wounds(u,first).every(z=>z.hp<100));
  assert.equal(filters.damaged(u,u.die-1e-6),true);
  assert.equal(filters.damaged(u,u.die),false);
  assert.equal(filters.lost(u,u.die),true);
  assert.equal(neighborShip(u,1),fleetShips(u.f)[(fleetShips(u.f).indexOf(u)+1)%fleetShips(u.f).length]);
});

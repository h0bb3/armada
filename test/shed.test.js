import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld,vec,stepWorld} from '../src/world.js';
import {zoneAt} from '../src/fracture.js';
import {looseAt,removed} from '../src/breach.js';
import {bodyAt} from '../src/pieces.js';
import {dress,islands} from '../tools/wrecks.mjs';

test('what a gravity cut leaves without a hold drifts away, and the same after a seek',()=>{
  let ships=0;
  for(const seed of ['4-0003','4-0008']){
    const w=makeWorld(seed);
    for(const {model,welded,units} of dress(w))for(const u of units){
      if(!u.loose)continue;
      ships++;
      const {loose,breach}=u,on=i=>!loose.host[i]&&!welded.pieces[i].inner;
      const {stray}=islands(model,on);
      assert.ok(stray<.06,seed+' '+stray);
      const g=loose.list[0],p=welded.pieces[g.ids[0]].center,place=(out=vec())=>out.copy(p).applyQuaternion(g.q).add(g.offset).multiplyScalar(u.length).applyQuaternion(loose.rot).add(loose.pos);
      const hull=()=>p.clone().multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
      stepWorld(w,loose.from);
      assert.ok(place().distanceTo(hull())<.02,'leaves from where it sat');
      stepWorld(w,loose.from+5);const later=place();
      assert.ok(later.distanceTo(hull())>1);
      stepWorld(w,loose.from+30);stepWorld(w,loose.from+5);
      assert.ok(place().distanceTo(later)<1e-9);
      const sat=vec().fromArray(model.geo.attributes.position.array,3*[...model.geo.attributes.zone.array].findIndex(z=>g.ids.includes(Math.floor(z/4096)-1)));
      assert.equal(looseAt(u,p,loose.from-.01),null);
      if(p.distanceTo(breach.center)>breach.radius+.02)assert.equal(removed(u,p,loose.from+.01),true);
      assert.ok(sat.length()<1);
    }
  }
  assert.ok(ships>1);
});
test('fires, vents and turrets ride on the body that carries them',()=>{
  const w=makeWorld('4-0003');dress(w);let moved=0;
  for(const u of w.kills){
    if(!u.breakup.host)continue;
    for(const g of u.breakup.parts)assert.ok(g.fireBody===g||g.fireBody===bodyAt(u,g.fire));
    for(const [x,y,z] of u.model.mounts){
      const base=vec(x,y,z),body=bodyAt(u,base);
      if(body!==u.breakup.cells[zoneAt(u.breakup.layout,base)])moved++;
    }
  }
  assert.ok(moved>0);
});

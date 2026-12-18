import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Quaternion} from 'three';
import {makeWorld,stepWorld,vec} from '../src/world.js';
import {clearShot,layGun,prepareFire,aimAt,transform} from '../src/fireControl.js';
import {cannon,design} from '../src/hulls.js';

function equip(w){
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const battery=cannon(f);
    for(let i=0;i<5;i++){
      const m=design(w,f,i);
      m.pivots=m.mounts.map(a=>vec(...a));m.barrel=battery.barrel;
      for(const u of [...f.ships,...f.wings].filter(m=>m.rank===i)){
        u.model=m;u.orders=[];u.strikes=[];
      }
    }
  }
}
test('rotating races stay level, bores track the target and obstructed turrets hold fire',()=>{
  const mount=vec(),q=new Quaternion(),race=new Quaternion(),inv=new Quaternion();
  const bore=vec(),aim=vec(),pivot=vec();
  for(const seed of ['arcturus','vesper','orion','vega','rhea']){
    const w=makeWorld(seed);equip(w);
    let ready=0,held=0;
    for(const e of w.events){
      if(!e.gun.rank||e.kind==='gravity'||e.kind==='missile')continue;
      stepWorld(w,e.t);prepareFire(w,e.t);
      if(e.blocked){held++;assert.equal(e.hit,undefined);continue;}
      const ship=e.gun,i=e.hit.mount;
      assert.ok(i>=0&&i<6);
      inv.copy(ship.rot).invert();
      layGun(ship,i,e.t,mount,q,race);
      transform(ship,ship.model.pivots[i],pivot);
      aimAt(e,e.t,aim).sub(pivot).normalize();
      bore.set(1,0,0).applyQuaternion(q);
      assert.ok(bore.angleTo(aim)<.0001);
      assert.ok(Math.abs(vec(0,1,0).applyQuaternion(race).applyQuaternion(inv).y)>.99999);
      assert.ok(clearShot(ship.model,i,bore.applyQuaternion(inv)));
      assert.ok(!e.overlap.some(other=>other.hit?.mount===i));
      ready++;
    }
    assert.ok(ready>600&&held>0);
    const volley=w.events.filter(e=>e.featured&&e.hit);
    assert.ok(volley.length>=2);
    assert.equal(new Set(volley.map(e=>e.hit.mount)).size,volley.length);
  }
});
test('fracture waits for the pressure front and lighter sections accelerate harder',()=>{
  const w=makeWorld('arcturus'),u=w.kills.at(-1),parts=u.breakup.parts;
  const displacement=(g,t)=>{
    stepWorld(w,u.die+t);
    return g.center.clone().applyQuaternion(g.q).add(g.offset).distanceTo(g.center);
  };
  for(const g of parts)assert.ok(displacement(g,g.start-.005)<1e-5);
  const first=parts.map(g=>displacement(g,g.start+.16));
  const later=parts.map(g=>displacement(g,g.start+.32));
  assert.ok(Math.max(...first)>.12);
  assert.ok(first.some((d,i)=>d>3*(later[i]-d)));
  assert.ok(Math.max(...first)>2*Math.min(...first));
});

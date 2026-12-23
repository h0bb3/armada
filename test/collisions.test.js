import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {makeWorld,course,driftShip,timeEnd,vec} from '../src/world.js';
import {prepareFire,transform} from '../src/fireControl.js';
import {director} from '../src/cinema.js';
import {battleEvents} from '../src/eclipse.js';
import {helm,demand,burn} from '../src/helm.js';
import {cannon,design} from '../src/hulls.js';
import {bindGuns} from '../src/turretDamage.js';
import {Color} from 'three';

const seeds=['3-0004','3-0005','3-0006','3-0007','3-0009','3-0010','3-0011'];
const worlds=new Map();
const ready=seed=>{
  if(!worlds.has(seed)){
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
    worlds.set(seed,w);
  }
  return worlds.get(seed);
};
const print=w=>{
  const h=createHash('sha256');
  for(const u of w.ships){
    h.update([u.id,u.rank,u.die,u.arrive,u.depart,u.failure].join());
    for(const t of [20,55,90,130]){course(u,t);h.update(u.pos.toArray().map(x=>x.toFixed(3)).join());}
  }
  return h.digest('hex').slice(0,16);
};
test('only new links plan their traffic, and always the same way',()=>{
  for(const seed of ['vesper','2-0002']){
    const w=makeWorld(seed);
    assert.equal(w.impacts.length+w.rams.length+w.blasts.length,0);
    assert.ok(w.ships.every(u=>!u.lane&&!u.shoves&&!u.ram));
  }
  assert.equal(print(makeWorld('3-0005')),print(makeWorld('3-0005')));
});
test('ships under power keep clear of each other',()=>{
  // Centres inside the thickness of a hull means that they really cross.
  for(const seed of seeds){
    const w=ready(seed);let crossings=0;
    for(let t=20;t<w.finale;t+=1.5){
      const live=w.ships.filter(u=>t>u.arrive+1&&t<Math.min(u.die,u.depart)&&!(u.ram&&t>u.ram.from));
      for(const u of live)course(u,t);
      for(let i=1;i<live.length;i++)for(let j=0;j<i;j++)
        if(live[i].pos.distanceTo(live[j].pos)<.13*(live[i].length+live[j].length))crossings++;
    }
    assert.ok(crossings<3,`${seed}: ${crossings}`);
  }
});
test('a blow has an author, a place on the hull and a consequence',()=>{
  let rams=0,blasts=0,drained=0;const inv=vec(),bow=vec();
  for(const seed of seeds){
    const w=ready(seed);rams+=w.rams.length;
    for(const e of w.impacts){
      assert.notEqual(e.gun,e.target);
      assert.ok(e.t>=e.target.arrive&&e.t<=e.target.die,`${seed} ${e.kind} ${e.t}`);
      assert.ok(e.hit?.local.length()<1&&Math.abs(e.hit.normal.length()-1)<.01);
      if(e.kind==='blast'){blasts++;assert.ok(e.t>e.gun.die&&e.t<e.gun.die+3);}
      if(e.shield)drained++;
    }
    for(const u of w.kills.filter(u=>u.felled==='blast'))assert.ok(w.impacts.some(e=>e.breaks&&e.target===u));
    for(const {a,b,to} of w.rams){
      assert.equal(a.die,to);
      assert.ok(b.shoves.some(s=>s.t===to));
      driftShip(a,to);driftShip(b,to);
      // The bow is at the plating when it blows.
      const e=w.impacts.find(e=>e.gun===a&&e.target===b&&!e.scrape&&e.kind==='ram');
      transform(b,e.hit.local,inv);bow.set(.46,0,0).multiplyScalar(a.length).applyQuaternion(a.rot).add(a.pos);
      assert.ok(inv.distanceTo(bow)<.1*(a.length+b.length),`${seed} missed by ${inv.distanceTo(bow)}`);
      // The runaway leaves its lane without a jump, and has other worries than its guns.
      let last=null,bearing=null;
      for(let t=to-10;t<to;t+=.05){
        course(a,t);
        if(last)assert.ok(a.pos.distanceTo(last)<5&&a.rot.angleTo(bearing)<.09,`${seed} ${a.id} ${(t-to).toFixed(2)} ${a.rot.angleTo(bearing)}`);
        last=a.pos.clone();bearing=a.rot.clone();
      }
      assert.ok(!w.events.some(e=>e.gun===a&&e.t>a.ram.from));
    }
  }
  assert.ok(rams>=4&&blasts>40&&drained>20,[rams,blasts,drained].join());
});
test('a runaway ship has no jets, and a shove is not their work',()=>{
  const w=ready('3-0005'),{a,b,to}=w.rams[0],order=demand();
  for(const [i,j] of a.model.thrusters.entries())assert.equal(burn(a,j,i,to-3,helm(a,to-3,order)),0);
  helm(b,to,order);
  assert.equal(order.push.length()+order.couple.length(),0);
});
test('collisions are heard when they are seen, and have a view of their own',()=>{
  let views=0;
  for(const seed of seeds){
    const w=ready(seed);const d=director(w),cues=battleEvents(w);
    for(const e of w.impacts.filter(e=>e.kind==='ram'&&e.t<e.target.die))
      assert.ok(cues.some(c=>c.kind==='ram'&&c.e===e&&c.t===e.t));
    for(const m of w.rams){
      const i=d.cuts.findLastIndex(t=>t<=m.to);
      if(d.shots[i]!=='ram')continue;
      views++;assert.ok(m.to-d.cuts[i]>2&&(d.cuts[i+1]??timeEnd)-m.to>1.5);
    }
  }
  assert.ok(views>=3,String(views));
});

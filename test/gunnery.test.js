import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Quaternion} from 'three';
import {makeWorld,stepWorld,vec,random} from '../src/world.js';
import {bindBreaches} from '../src/fracture.js';
import {clearShot,layGun,prepareFire,aimAt,transform} from '../src/fireControl.js';
import {cannon,design} from '../src/hulls.js';
import {removed} from '../src/breach.js';
import {bindGuns,looseGun} from '../src/turretDamage.js';
import {strength} from '../src/shields.js';
import {heavy} from '../src/arsenal.js';
import {deckZone,integrity,disrupted} from '../src/tactics.js';

function equip(w){
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const battery=cannon(f);
    for(let i=0;i<5;i++){
      const m=design(w,f,i);
      m.pivots=m.mounts.map(a=>vec(...a));m.barrel=battery.barrel;
      for(const u of [...f.ships,...f.wings].filter(m=>m.rank===i)){
        u.model=m;u.orders=[];u.strikes=[];
        bindGuns(u,battery);
      }
    }
  }
}
test('a grazing bore is cut, a broken race tumbles into the well, both stay silent on seek',()=>{
  let w,u,t,damaged,detached,tube;
  for(const seed of ['arcturus','vesper','orion','vega','rhea','sol','lyra','kepler','tycho','altair','seed-1','seed-2','seed-3','seed-4','seed-5','seed-6','seed-7','seed-8','seed-9','seed-10']){
    const cand=makeWorld(seed);equip(cand);
    const well=cand.wells.find(f=>f.weapon&&!f.miss&&f.source.breach?.guns);
    if(!well)continue;
    const dmg=well.source.breach.guns.filter(Boolean);
    const det=dmg.find(g=>isFinite(g.release)),tb=dmg.find(g=>!isFinite(g.release));
    if(det&&tb){w=cand;u=well.source;t=well.t;damaged=dmg;detached=det;tube=tb;break;}
  }
  assert.ok(w&&detached&&tube);
  assert.ok(!removed(u,u.model.pivots[tube.index],t+3));
  const point=vec(),q=new Quaternion(),race=new Quaternion();
  const sample=at=>looseGun(detached,w.wells,at,point,q,race);
  assert.ok(sample(detached.release+.28));
  const before=point.clone(),rotation=q.clone();
  assert.ok(!sample(t+5));
  assert.ok(sample(detached.release+.28));
  assert.deepEqual(point,before);assert.deepEqual(q,rotation);
  for(const e of w.events.filter(e=>e.gun===u&&e.t>t).reverse()){
    stepWorld(w,e.t);prepareFire(w,e.t);
    if(e.hit)assert.ok(!damaged.some(g=>g.index===e.hit.mount));
  }
});
test('rotating races stay level, bores track the target and obstructed turrets hold fire',()=>{
  const mount=vec(),q=new Quaternion(),race=new Quaternion(),inv=new Quaternion();
  const bore=vec(),aim=vec(),pivot=vec();
  for(const seed of ['arcturus','vesper','orion','vega','rhea','2-0003','2-0011']){
    const w=makeWorld(seed);equip(w);
    let ready=0,held=0;
    for(const e of w.events){
      if(!e.gun.rank||e.kind==='gravity'||e.kind==='missile'||heavy.has(e.kind))continue;
      stepWorld(w,e.t);prepareFire(w,e.t);
      if(e.blocked){held++;assert.equal(e.hit,undefined);continue;}
      const ship=e.gun,i=e.hit.mount;
      assert.ok(i>=0&&i<6);
      assert.ok(!removed(ship,ship.model.pivots[i],e.t));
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
    assert.ok(ready>350&&held>0);
    const volley=w.events.filter(e=>e.featured&&e.hit);
    assert.ok(volley.length>=2);
    assert.equal(new Set(volley.map(e=>e.hit.mount)).size,volley.length);
  }
});
test('shields stop live rounds on the surface, exhaust, recharge and leave torpedoes alone',()=>{
  const w=makeWorld('arcturus');equip(w);
  function seek(t){stepWorld(w,t);prepareFire(w,t);}
  seek(165);
  const cover=w.events.find(e=>e.cover);
  assert.ok(cover.shield.deflect);
  assert.ok(strength(cover.target,0)>strength(w.ships.find(u=>u.rank===1),0));
  assert.ok(w.events.filter(e=>e.kind==='missile').every(e=>!e.shield?.deflect));
  assert.ok(w.events.filter(e=>e.blocked).every(e=>!e.shield));
  const gravity=w.events.find(e=>e.kind==='gravity');
  if(!gravity.missedField)assert.equal(strength(gravity.target,gravity.end),0);
  const kinds=new Set();
  for(const e of w.events.filter(e=>e.shield?.deflect)){
    const {shield:s,target:u}=e;
    kinds.add(e.kind);
    assert.ok(Math.abs(s.local.clone().divide(u.fieldSize).length()-1)<1e-6);
    assert.ok(Math.abs(s.normal.length()-1)<1e-6);
    assert.ok(s.normal.dot(s.local)>0);
  }
  for(const kind of ['lance','bolt','rail','cannon','ion','plasma'])assert.ok(kinds.has(kind));
  const down=w.events.find(e=>e.shield?.deflect&&e.shield.collapse&&e.end<90);
  const u=down.target,s=down.shield;
  assert.equal(strength(u,s.at+2),0);
  assert.ok(strength(u,s.at-.001)>0);
  const log=u.shieldLog;
  assert.ok(log.some(h=>h.at>s.at&&h.power>0));
  for(const t of [cover.end,142,cover.end]){
    seek(t);
    assert.ok(!cover.target.strikes.includes(cover)&&!cover.target.wounds.includes(cover));
    assert.equal(u.shieldLog,log);
  }
  const through=w.events.find(e=>!e.shield&&e.hit&&e.target.rank&&e.kind==='rail'&&!e.kill&&e.end<75);
  seek(through.end+.01);assert.ok(through.target.wounds.includes(through));
});
test('guided runs hit independent deck zones and disable the corresponding systems on both hull families',()=>{
  for(const seed of ['arcturus','vesper','rhea']){
    const w=makeWorld(seed);equip(w);
    stepWorld(w,161);prepareFire(w,161);
    assert.ok(w.ships.filter(u=>u.rank>=3).every(u=>Object.keys(u.systems).length===4));
    for(const e of w.raids){
      assert.ok(e.hit&&!e.blocked);
      const u=e.target;
      stepWorld(w,e.end);prepareFire(w,e.end);
      if(e.miss){
        assert.ok(!u.strikes.includes(e));
        assert.ok(u.pos.clone().sub(e.miss).distanceTo(e.hit.end)<1e-6);
        assert.ok(u.pos.distanceTo(e.hit.end)>u.length*.5);
        continue;
      }
      const point=e.hit.localB,zone=u.systems[e.system];
      assert.ok(point.y>-.14,'intersected the deck');
      assert.equal(deckZone(u,point.x,point.z),zone);
      assert.ok(!e.shield?.deflect&&u.strikes.includes(e));
      assert.ok(integrity(zone,e.end-.001)>integrity(zone,e.end));
      if(e.end<zone.down)continue;
      assert.equal(integrity(zone,e.end),0);
      if(e.system==='guns'){
        const shots=w.events.filter(a=>a.gun===u&&a.t>e.end);
        assert.ok(shots.length&&shots.every(a=>a.blocked));
      }else if(e.system==='shield'){
        assert.equal(strength(u,e.end+48),0);
        assert.ok(!w.events.some(a=>a.target===u&&a.shield?.at>e.end));
      }else if(e.system==='command'){
        assert.ok(disrupted(u,e.end));
        if(u.rank===4)assert.ok(u.f.ships.every(s=>disrupted(s,e.end)));
      }else{
        const pos=u.pos.clone(),rot=u.rot.clone(),vel=u.vel.clone();
        stepWorld(w,e.end+9);
        assert.ok(pos.addScaledVector(vel,9).distanceTo(u.pos)<1e-5);
        assert.ok(rot.angleTo(u.rot)>.4);
      }
    }
    const loser=w.fleets[1-w.winner];
    assert.ok(w.events.filter(e=>e.focus&&e.gun.f===loser&&e.hit).length>20);
    assert.ok(!w.events.some(e=>e.focus&&e.gun.f===loser&&e.t>=loser.blackout));
    assert.ok(loser.wings.some(u=>u.die>loser.ships[0].die));
  }
});
test('fracture waits for the pressure front and lighter sections accelerate harder',()=>{
  const w=makeWorld('arcturus'),u=w.kills.findLast(u=>u.rank===2&&!u.breakup.core),parts=u.breakup.parts;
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
test('only separated sections expose torn rims and seed repeatable breach sites',()=>{
  const w=makeWorld('arcturus');equip(w);
  for(const u of w.kills){
    const {open,cells,parts}=u.breakup;
    for(let i=0;i<cells.length-4;i++){
      const bit=1<<(i>>2),apart=cells[i]!==cells[i+4];
      assert.equal(!!(open[i]&bit),apart);
      assert.equal(!!(open[i+4]&bit),apart);
    }
    // The fractional component of the per-zone texture stores release time.
    // A bent wreck has it in a texture of its own.
    assert.ok(parts.every(g=>g.start>0&&g.start<(u.breakup.bent?2.6:1)));
    const locate=()=>{
      bindBreaches(u,random(w.seed+'/breaches/'+u.id));
      return parts.flatMap(g=>g.breaches);
    };
    const sites=locate();
    assert.ok(sites.length);
    assert.deepEqual(locate(),sites);
    for(const g of parts)for(const {point,n,delay} of g.breaches){
      assert.ok(delay>=g.start&&Math.abs(n.length()-1)<1e-6);
      assert.ok(u.model.edges.some(({a,b,id,bit})=>cells[id]===g&&(open[id]&bit)&&
        Math.abs(a.distanceTo(point)+b.distanceTo(point)-a.distanceTo(b))<1e-8));
    }
    const {solids,geo}=u.model;
    assert.ok(geo.attributes.tear.count>solids.at(-1).end,'curled plates outside collision mesh');
  }
});
test('the guns of a flagship that bends stay where they pointed when it died',()=>{
  const w=makeWorld('5-0011');equip(w);prepareFire(w,0);
  const u=w.kills.find(u=>u.rank===4),{aims}=u.breakup.bent,point=vec(),tube=new Quaternion(),race=new Quaternion();
  assert.equal(aims.length,u.model.pivots.length);
  stepWorld(w,u.die);prepareFire(w,u.die);
  for(const [i,aim] of aims.entries()){
    layGun(u,i,u.die,point,tube,race);
    assert.ok(u.rot.clone().multiply(aim.tube).angleTo(tube)<1e-6);
    assert.ok(u.rot.clone().multiply(aim.race).angleTo(race)<1e-6);
  }
});

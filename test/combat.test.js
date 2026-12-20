import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Quaternion} from 'three';
import {makeWorld,stepWorld,vec} from '../src/world.js';
import {cannon,design,turretKinds} from '../src/hulls.js';
import {prepareFire} from '../src/fireControl.js';

test('non-core breakup fragments fly strictly outward, tumble and inherit ship velocity',()=>{
  const w=makeWorld('arcturus');
  const ship=w.kills.find(u=>!u.breakup.core&&u.rank>=2);
  stepWorld(w,ship.die);
  const posAtDie=ship.pos.clone(),velAtDie=ship.vel.clone();
  assert.ok(velAtDie.length()>.1);
  const source=ship.breakup.source;
  stepWorld(w,ship.die+1.5);
  const pos15=ship.pos.clone();
  assert.ok(pos15.distanceTo(posAtDie.clone().addScaledVector(velAtDie,1.5))<1e-4);
  const d1=ship.breakup.parts.map(g=>{
    const p=g.center.clone().applyQuaternion(g.q).add(g.offset);
    const out=g.center.clone().sub(source);
    assert.ok(p.clone().sub(g.center).dot(out)>0,'fragment moves outward from epicenter');
    assert.ok(g.q.angleTo(new Quaternion())>.02,'fragment tumbles');
    return p.distanceTo(g.center);
  });
  stepWorld(w,ship.die+5);
  const d5=ship.breakup.parts.map(g=>g.center.clone().applyQuaternion(g.q).add(g.offset).distanceTo(g.center));
  for(let i=0;i<d1.length;i++)assert.ok(d5[i]>d1[i]*1.35,'fragment keeps moving ballistically outward');
});

test('each weapon type has a distinct turret model and bomber hulls are distinct',()=>{
  const w=makeWorld('arcturus');
  const seen=new Map();
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const kinds=turretKinds(f);
    assert.equal(kinds.length,6);
    assert.equal(new Set(kinds).size,3);
    for(const kind of new Set(kinds)){
      const m=cannon(f,kind);
      assert.ok(m.geo.attributes.position.count>100);
      assert.ok(m.base.geo.attributes.position.count>100);
      seen.set(kind,{barrel:m.barrel,verts:m.geo.attributes.position.count+m.base.geo.attributes.position.count});
    }
    const ftr=design(w,f,0,false,false),bmb=design(w,f,0,false,true);
    assert.notEqual(ftr.geo.attributes.position.count,bmb.geo.attributes.position.count);
  }
  assert.deepEqual(new Set(seen.keys()),new Set(['cannon','flak','rail','plasma','ion','lance']));
  assert.ok(seen.get('rail').barrel>seen.get('cannon').barrel&&seen.get('cannon').barrel>seen.get('flak').barrel);
  assert.ok(seen.get('lance').barrel>seen.get('plasma').barrel&&seen.get('plasma').barrel>seen.get('ion').barrel);
  assert.equal(new Set([...seen.values()].map(v=>v.verts)).size,6);
});

test('bombers launch torpedoes, fighters dogfight and escorts shoot down incoming torpedoes',()=>{
  const w=makeWorld('arcturus');
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const kinds=turretKinds(f);
    const models=kinds.map(k=>cannon(f,k));
    const maxBarrel=Math.max(...models.map(m=>m.barrel));
    for(let rank=0;rank<=4;rank++){
      const m=design(w,f,rank,false,false);
      m.pivots=m.mounts.map(a=>vec(...a));
      m.turrets=kinds;m.barrels=models.map(x=>x.barrel);m.barrel=maxBarrel;
      for(const u of [...f.ships,...f.wings].filter(x=>x.rank===rank)){u.model=m;u.orders=[];u.strikes=[];}
    }
  }
  stepWorld(w,160);prepareFire(w,160);
  const bomberTorps=w.events.filter(e=>!e.gun.rank&&e.kind==='missile'&&e.hit&&!e.blocked);
  const dogfight=w.events.filter(e=>!e.gun.rank&&!e.target.rank&&e.kind==='bolt'&&e.hit&&!e.blocked);
  const shotDown=w.events.filter(e=>e.shotDown&&e.hit&&!e.blocked);
  assert.ok(bomberTorps.length>=10,`expected bomber torpedoes, got ${bomberTorps.length}`);
  assert.ok(dogfight.length>=40,`expected fighter dogfight bursts, got ${dogfight.length}`);
  assert.ok(shotDown.length>=3,`expected shot-down torpedoes, got ${shotDown.length}`);
  for(const e of shotDown){
    stepWorld(w,e.end);
    for(const s of w.ships){
      if(s.arrive>e.end||s.die<e.end-1)continue;
      const pad=s===e.target?s.length*.72+17:s.length*.65+13;
      assert.ok(e.interceptPos.distanceTo(s.pos)>pad,'shoot-down stays clear of all live hulls');
    }
  }
});

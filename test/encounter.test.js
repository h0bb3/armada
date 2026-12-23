import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld,warpDuration,warpOffset,firstShot,vec,stepWorld,course,fly} from '../src/world.js';
import {fragmentPosition,fieldStrength,fieldDuration} from '../src/gravity.js';
import {director} from '../src/cinema.js';
import {PerspectiveCamera} from 'three';

test('warps precede combat and the two arsenals include all encounter types',()=>{
  const w=makeWorld('arcturus');
  assert.ok(w.fleets.every(f=>f.ships[0].arrive<w.firstShot));
  for(const ship of w.ships){
    assert.ok(warpOffset(ship,ship.arrive-warpDuration)<-1100);
    assert.ok(Math.abs(warpOffset(ship,ship.arrive))<1e-8);
  }
  assert.ok(w.fighters.every(u=>u.die>u.arrive));
  assert.ok(w.events[0].t>=w.firstShot);
  assert.ok(w.events.every(e=>e.gun.arrive<=e.t&&e.target.arrive<=e.t));
  assert.deepEqual(new Set(w.events.map(e=>e.kind)),new Set(['ion','cannon','rail','plasma','flak','lance','bolt','gravity','missile',...w.fleets.flatMap(f=>f.heavy)]));
  assert.ok(w.wells.some(v=>v.weapon));
  assert.ok(w.collisions.length);
  for(const collision of w.collisions){
    assert.equal(collision.u.die,collision.t);
    if(!collision.other.rank)assert.equal(collision.other.die,collision.t);
  }
  for(const victim of w.kills)assert.ok(w.events.some(e=>e.target===victim&&e.kill));
});
test('debris is captured only when in range and rewinding reproduces its orbit',()=>{
  const fields=[{t:14,p:vec(),radius:100}],out=vec();
  const flight=(t,origin)=>fragmentPosition(out,fields,t,13,vec(origin,0,0),vec(0,1,0),3,1,1);
  assert.equal(flight(14,48),true);
  assert.equal(flight(15,48),true);
  const position=out.clone();
  assert.ok(position.length()<48&&Math.abs(position.z)>1);
  assert.equal(flight(172,48),false);
  assert.equal(flight(172,140),true);
  assert.equal(flight(15,48),true);
  assert.deepEqual(out,position);
  assert.equal(fieldStrength(0),0);assert.equal(fieldStrength(2),1);assert.equal(fieldStrength(fieldDuration),0);
});
test('screen forms wedges and hunting flights pursue the opposing escorts',()=>{
  const w=makeWorld('vesper');
  for(const f of w.fleets){
    const groups=f.ships.filter(u=>u.rank===2);
    for(const lead of groups){
      const wing=f.ships.filter(u=>u.maneuver.lead===lead);
      assert.ok(wing.length>=1);
      assert.ok(wing.every(u=>u.link===lead.link));
      assert.ok(wing.every(u=>u.maneuver.flank===lead.maneuver.flank));
    }
    const hunter=f.squadrons.find(row=>row.mission==='hunt');
    assert.equal(hunter.prey.mission,'escort');
    assert.notEqual(hunter.prey.home.f,f);
    const tracking=hunter.members.filter(u=>{
      const t=u.arrive+18,foe=hunter.prey.members[u.k];
      if(t>=u.die||t>=foe.die)return false;
      return fly(u,t,vec()).distanceTo(fly(foe,t-1.05-Math.abs(u.wing)*.19,vec()))<48;
    });
    assert.ok(tracking.length>=3);
    assert.ok(w.events.some(e=>e.intercept&&e.gun.f===f&&e.gun.row.prey===e.target.row&&e.end<e.target.die));
    const ship=f.ships[0];
    course(ship,12);const original=ship.rot.clone();
    course(ship,48);assert.ok(original.angleTo(ship.rot)>.42);
  }
});
test('seeking into a gravity shot gives the same camera as playing through the cut',()=>{
  const w=makeWorld('sol'),d=director(w),camera=new PerspectiveCamera(50,1.8,.16,9000);
  const moment=w.wells.find(a=>a.weapon).t+1;
  for(let t=42;t<moment;t+=.2){stepWorld(w,t);d.update(camera,t);}
  stepWorld(w,moment);d.update(camera,moment);
  const before=camera.position.clone();
  stepWorld(w,moment);director(w).update(camera,moment);
  assert.deepEqual(camera.position,before);
});
test('fighters can dodge without snapping the chase camera between samples',()=>{
  for(const seed of ['vesper','rhea','arcturus','sol']){
    const w=makeWorld(seed),d=director(w),camera=new PerspectiveCamera(50,1.8,.16,9000);
    for(const [start,end] of w.escortWindows){
      const prev=camera.quaternion.clone();
      let active=false;
      for(let t=start;t<end;t+=1/60){
        stepWorld(w,t);
        if(d.update(camera,t)!=='escort'){active=false;continue;}
        if(active)assert.ok(camera.quaternion.angleTo(prev)<.044,seed+' turn at '+t);
        prev.copy(camera.quaternion);active=true;
      }
    }
  }
});
test('some wrecks retain their main hull while others shed several independent pieces',()=>{
  const w=makeWorld('arcturus');
  const counts=new Set(w.kills.map(u=>u.breakup.parts.length));
  assert.ok(counts.size>=3);
  assert.ok(w.kills.some(u=>u.breakup.parts.some(part=>u.breakup.cells.filter(other=>part===other).length>=12)));
  const core=w.kills.find(u=>u.breakup.core);
  stepWorld(w,core.die+4);
  assert.ok(core.breakup.parts.some(g=>g.dead)&&core.breakup.parts.some(g=>!g.dead));
  for(const g of core.breakup.parts)assert.ok(Math.abs(g.q.length()-1)<1e-6);
  stepWorld(w,core.die+.04);
  assert.ok(core.breakup.parts.every(g=>!g.dead));
});

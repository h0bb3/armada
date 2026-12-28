import test from 'node:test';
import assert from 'node:assert/strict';
import {serialize} from 'node:v8';
import {equip} from '../tools/cuts.mjs';
import {battleRecords,honours,shipLabel,shipTimeline} from '../src/stats.js';
import {timeEnd} from '../src/world.js';

for(const seed of ['arcturus','vesper'])test(seed+' ship histories agree with shields, systems and Battle stats',()=>{
  const w=equip(seed),plan=serialize(w),records=battleRecords(w),top=honours(records);
  const before=records.slice();
  for(const u of w.ships){
    const list=shipTimeline(w,u,records),of=kind=>list.filter(e=>e.kind===kind);
    const times=kind=>of(kind).map(e=>e.at);
    assert.ok(list.every((e,i)=>!i||list[i-1].at<=e.at));
    assert.equal(new Set(list.map(e=>[e.at,e.kind,e.label].join())).size,list.length);
    for(const e of list){
      assert.equal(e.time,Math.max(0,Math.min(w.end-2.2,e.at-(e.kind==='loss'?3:1))));
    }
    assert.deepEqual(times('arrival'),[u.arrive]);
    assert.deepEqual(times('collapse'),u.shieldLog.filter(h=>h.collapse).map(h=>h.at));
    assert.deepEqual(times('reboot'),u.reboots);
    assert.deepEqual(times('loss'),u.die<timeEnd?[u.die]:[]);
    assert.deepEqual(times('departure'),u.depart<w.end?[u.depart]:[]);
    assert.deepEqual(times('well'),w.gravity.target===u&&!w.gravity.miss?[w.gravity.t]:[]);
    const score=top.find(row=>row.ship===u);
    assert.equal(of('sunk').length,score?.loss??0);
    assert.equal(of('hit').length,score?.hit??0);
    for(const r of records.filter(r=>r.by===u&&r.kind==='loss')){
      assert.ok(of('sunk').some(e=>e.at===r.time&&e.label==='Sank '+r.target.f.name+' '+shipLabel(r.target)));
    }
    for(const z of Object.values(u.systems??{})){
      for(const hit of z.hits.filter(h=>h.end<u.die)){
        const row=of('system').find(e=>e.at===hit.end);
        assert.ok(row.label.endsWith(hit.end===z.down?' offline':' damaged'));
        if(records.some(r=>r.kind==='hit'&&r.event===hit))
          assert.equal(row.detail,'By '+hit.gun.f.name+' '+shipLabel(hit.gun));
      }
    }
  }
  assert.deepEqual(records,before);
  assert.ok(serialize(w).equals(plan),'Reading all ship histories changed the battle');
  if(seed==='arcturus'){
    const u=w.fleets[1].ships[0],list=shipTimeline(w,u);
    assert.deepEqual(list.filter(e=>e.kind==='system'&&e.label.startsWith('Generator')).map(e=>[e.label,e.at.toFixed(1)]),
      [['Generator damaged','61.2'],['Generator offline','66.5']]);
    assert.ok(list.some(e=>e.label==='Command offline'&&e.detail.startsWith('By Pavo ')));
    assert.equal(list.at(-1).time,u.die-3);
  }
});

test('duplicate sources, nearby misses, core collapses and the fade do not create extra jumps',()=>{
  const ship={arrive:.5,die:Infinity,depart:39,shieldLog:[{at:4,collapse:true},{at:4,collapse:true}],reboots:[14,14]};
  const w={end:40,wells:[{source:ship,t:22,weapon:true,miss:true},{source:ship,t:27}]};
  const rows=()=>shipTimeline(w,ship,[]).map(e=>[e.label,e.at,e.time]);
  assert.deepEqual(rows(),[['Shields down',4,3],['Shields reboot',14,13],['Departed',39,37.8]]);
  ship.arrive=.7;ship.die=37;
  assert.deepEqual(rows(),[['Arrived',.7,0],['Shields down',4,3],['Shields reboot',14,13],['Lost',37,34]]);
});

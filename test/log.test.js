import test from 'node:test';
import assert from 'node:assert/strict';
import {battleMarkers} from '../src/timeline.js';
import {logEntries,logFilters,matchesFilter,visibleEntries} from '../src/log.js';
import {equip} from '../tools/cuts.mjs';

test('logEntries maps every battle marker deterministically with jump time, event instant, fleet and ship',()=>{
  const fleet={name:'Nadir',light:'#ffa575',family:1,ships:[]};
  const ship=(rank,die)=>{
    const u={rank,die,f:fleet};
    fleet.ships.push(u);
    return u;
  };
  const core=ship(3,51),other=ship(3,88),carrier=ship(4,110);
  const hit={hit:{},target:carrier,system:'shield',end:42.5};
  const w={
    end:122,
    ships:[carrier,core,other],
    wells:[{t:51.6,source:core},{t:65.2,source:carrier,weapon:true}],
    highlights:[{end:20},hit]
  };
  const entries=logEntries(w,battleMarkers(w));
  assert.deepEqual(entries.map(e=>[e.kind,e.isLoss,e.time,e.at,e.shipName,e.summary]),[
    ['hit',false,41.5,42.5,'Flagship','Shield generator hit'],
    ['well',true,50.6,51.6,'Battleship 01','Core collapse · Battleship lost'],
    ['well',false,64.2,65.2,'Flagship','Gravity torpedo'],
    ['loss',true,87,88,'Battleship 02','Battleship lost'],
    ['loss',true,109,110,'Flagship','Flagship lost']
  ]);
  for(const e of entries){
    assert.equal(e.fleet,fleet);
    assert.ok(e.ship);
  }
});

test('visibleEntries waits until each event occurs, keeps a jumped-to event visible, and filters cleanly',()=>{
  const w=equip('5-0001');
  const entries=logEntries(w);
  assert.ok(entries.length>=10);
  for(let i=1;i<entries.length;i++)assert.ok(entries[i].time>=entries[i-1].time);
  assert.equal(visibleEntries(entries,0,'all').length,0);

  // Never spoil an event between its jump time (at-1) and actual occurrence (at).
  const flagshipLoss=entries.find(e=>e.kind==='loss'&&e.ship.rank===4);
  assert.ok(flagshipLoss,'5-0001 has a flagship loss');
  const before=visibleEntries(entries,flagshipLoss.at-.5,'all');
  assert.ok(!before.includes(flagshipLoss),'flagship loss must not appear before die');
  // Jumping straight to the marker keeps the selected event visible immediately.
  const jumped=visibleEntries(entries,flagshipLoss.time,'all',flagshipLoss.mark);
  assert.ok(jumped.includes(flagshipLoss),'selected jump stays visible at mark.time');
  const after=visibleEntries(entries,flagshipLoss.at+.1,'all');
  assert.ok(after.includes(flagshipLoss),'flagship loss appears once die is reached');

  const at70=visibleEntries(entries,70,'all');
  assert.ok(at70.length>0&&at70.every(e=>e.at<=70+1e-4));
  // Core collapse is both a gravity well and a capital ship loss.
  const core=entries.find(e=>e.kind==='well'&&e.isLoss);
  assert.ok(core,'5-0001 has a core collapse');
  assert.ok(matchesFilter(core,'all'));
  assert.ok(matchesFilter(core,'well'));
  assert.ok(matchesFilter(core,'loss'));
  assert.ok(!matchesFilter(core,'hit'));

  // Gravity torpedo is a well only, not a ship loss.
  const torp=entries.find(e=>e.kind==='well'&&!e.isLoss);
  assert.ok(torp,'5-0001 has a gravity torpedo');
  assert.ok(matchesFilter(torp,'well'));
  assert.ok(!matchesFilter(torp,'loss'));

  // Seeking forward and back reproduces the exact same visible list.
  const full=visibleEntries(entries,w.end,'all');
  assert.equal(full.length,entries.length);
  for(const f of logFilters){
    assert.deepEqual(visibleEntries(entries,70,f),visibleEntries(entries,70,f));
    assert.ok(visibleEntries(entries,w.end,f).length>0,`expected ${f} entries in 5-0001`);
  }
  assert.deepEqual(visibleEntries(entries,70,'all'),at70);
});

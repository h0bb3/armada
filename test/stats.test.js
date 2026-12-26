import test from 'node:test';
import assert from 'node:assert/strict';
import {equip} from '../tools/cuts.mjs';
import {activeAt,battleStats} from '../src/stats.js';

test('the curves count the same ships and squadrons as the battle itself',()=>{
  for(const seed of ['arcturus','5-0001','vesper']){
    const w=equip(seed),{fleets}=battleStats(w);
    const at=(curve,t)=>curve.findLast(p=>p[0]<=t)[1];
    for(const {f,ships,squadrons,classes} of fleets){
      for(const curve of [ships,squadrons]){
        assert.equal(curve[0][0],0);assert.equal(curve.at(-1)[0],w.end);
        for(let i=1;i<curve.length;i++)assert.ok(curve[i][0]>curve[i-1][0]&&curve[i][1]<=curve[i-1][1]);
      }
      for(let t=0;t<=w.end;t+=.25){
        assert.equal(at(ships,t),f.ships.filter(u=>u.die>t).length);
        assert.equal(at(squadrons,t),f.squadrons.filter(r=>r.members.some(u=>u.die>t)).length);
        assert.equal(classes.slice(0,4).reduce((n,c)=>n+activeAt(c,t),0),at(ships,t));
        assert.equal(classes.slice(4).reduce((n,c)=>n+activeAt(c,t),0),at(squadrons,t));
      }
      for(const c of classes)assert.equal(c.lost,c.total-activeAt(c,w.end));
    }
  }
});

test('arcturus loses the ships, systems and flagship that the viewer shows',()=>{
  const w=equip('arcturus'),{fleets:[pavo,nadir],events}=battleStats(w);
  assert.deepEqual(pavo.classes.map(c=>[c.name,c.total,c.lost]),[
    ['Flagship',1,0],['Battleships',2,1],['Cruisers',6,2],['Destroyers',9,2],['Fighter squadrons',11,1],['Bomber squadrons',9,0]]);
  assert.ok(pavo.won&&!nadir.won);
  assert.deepEqual([pavo.wells,nadir.wells],[1,1]);
  assert.deepEqual([nadir.ships[0][1],nadir.ships.at(-1)[1]],[17,0]);
  assert.equal(events.filter(e=>e.kind==='hit').length,3);
  assert.deepEqual(events.filter(e=>e.kind==='well').map(e=>e.time.toFixed(1)),['31.5','102.8']);
  const fall=events.filter(e=>e.kind==='loss');
  assert.equal(fall.length,1);
  assert.equal(fall[0].time,w.fleets[1].ships[0].die);
  assert.equal(fall[0].label,'Flagship lost');
});

test('every system the list of ships calls offline is counted',()=>{
  // Kepler marks no hit on Oryn, yet its flagship ends without gunnery.
  for(const seed of ['kepler','vesper']){
    const w=equip(seed);
    for(const {f,systems} of battleStats(w).fleets){
      let seen=new Set();
      for(let t=0;t<=w.end;t+=.05)for(const u of f.ships)if(u.die>t)
        for(const z of Object.values(u.systems??{}))if(z.down<=t)seen.add(z);
      assert.equal(systems,seen.size,seed+' '+f.name);
      assert.ok(systems>0);
    }
  }
});

test('a collapsing flagship is both a loss and a black hole with the same jump',()=>{
  const f={side:0,name:'Nadir',ships:[],squadrons:[]},g={side:1,name:'Pavo',ships:[],squadrons:[]};
  const flagship={rank:4,die:90,f};f.ships.push(flagship);
  const {events,fleets}=battleStats({end:120,winner:1,fleets:[f,g],ships:[flagship],highlights:[],
    wells:[{t:90.6,source:flagship},{t:125,source:flagship,weapon:true}]});
  assert.deepEqual(events.map(e=>[e.kind,+e.time.toFixed(3)]),[['loss',90],['well',90.6]]);
  assert.equal(events[0].mark,events[1].mark);
  assert.equal(fleets[0].wells,1);
});

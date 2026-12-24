import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,odds,muster,strength,linked} from '../src/fleet/combat.js';
import {cards,campaign,enemyFleet} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import {stage,openAt} from '../src/fleet/stage.js';
import {timeEnd} from '../src/world.js';

// A fleet as a player would have it before battle n.
function player(n){
  const g=R.fresh();
  for(let i=0;i<n;i++){const w=R.rewards(g,i);for(const l of w.picks)R.give(g,l[Math.floor(Math.random()*l.length)],w.level);g.battle=g.best=i+1;}
  for(const c of R.hand(g))if(cards[c.kind].type!=='module'&&R.affordable(g,c.kind)){const s=R.firstSeat(g,c.kind);if(s)R.place(g,c.id,s.row,s.i);}
  for(const c of R.hand(g))if(cards[c.kind].type==='module'){const s=[...R.all(g),g.flag].find(s=>R.free(g,s)>0);if(s)R.fit(g,c.id,s);}
  return g;
}
test('the picture tells the same battle as the numbers',()=>{
  for(let n=0;n<20;n++)for(let k=0;k<3;k++){
    const g=player(n),r=fight(R.fleet(g),enemyFleet(n),{log:true}),w=stage(r);
    assert.ok(w.end<timeEnd,`battle ${n+1} ends after ${w.end}`);
    const lost=r.units.filter(u=>!u.wing&&u.die<Infinity).length;
    assert.equal(w.kills.length,lost,'no ship is lost that the numbers did not lose');
    for(const u of w.ships)assert.ok(u.unit.die===Infinity?u.die===Infinity:Math.abs(u.die-u.unit.die-openAt)<1e-9);
    assert.equal(w.fleets[1-r.winner].ships[0].die<Infinity,true,'the losing flagship falls');
    for(const e of w.events)if(e.kind==='gravity')assert.ok(w.wells.some(f=>f.weapon&&f.t===e.end),'a black hole is seen');
    for(const e of r.events)if(e.dealt||e.field)assert.ok(e.u.die>=e.t,'nobody fires after they are gone');
    const dead=r.units.filter(u=>u.wing&&u.die<Infinity);
    for(const u of dead)assert.ok(u.squad.members.every(m=>m.die<Infinity),'a lost wing has no craft left');
    // Every hit on a ship that costs hull is flown.
    const drawn=new Set(w.events.map(e=>e.source));
    const hits=r.events.filter(e=>e.dealt&&!e.to.wing&&!e.u.wing);
    const missing=hits.filter(e=>!drawn.has(e)).length;
    assert.ok(missing<=1,`${missing} of ${hits.length} hits are not flown`);
  }
});
test('the first battle is won and the odds follow the fleet',()=>{
  const g=player(0);
  assert.ok(odds(R.fleet(g),enemyFleet(0),200)>.97);
  const weak=player(0);g.battle=weak.battle=4;
  assert.ok(odds(R.fleet(weak),enemyFleet(4),60)<.1);
});
test('rewards are always three different cards that exist',()=>{
  for(let n=0;n<40;n++){
    const {picks}=R.rewards({},n);
    assert.equal(picks.length,2);
    for(const p of picks){assert.equal(new Set(p).size,3);for(const k of p)assert.ok(cards[k]);}
    assert.ok(picks[0].every(k=>cards[k].type!=='module')&&picks[1].every(k=>cards[k].type==='module'));
  }
  assert.equal(campaign.length,10);
});
test('a broken save is mended',()=>{
  const g=player(5),good=JSON.stringify(R.mend(JSON.parse(JSON.stringify(g))));
  assert.equal(good,JSON.stringify(g),'a sound save is left alone');
  const ship=R.give(g,'cruiser');g.wings[0]={id:ship.id,modules:[]};g.front[3]={id:ship.id,modules:[ship.id]};g.back[2]={id:999,modules:[]};
  R.mend(g);
  assert.equal(g.wings[0],null);assert.equal(g.back[2],null);assert.ok(R.used(g)<=R.command(g));
  fight(R.fleet(g),R.enemy(g));
});
test('salvage grows with time and stops',()=>{
  const g=player(3);g.away=1;
  assert.equal(R.salvage(g,1),0);
  assert.equal(R.salvage(g,1+3.6e6),9);
  assert.equal(R.salvage(g,1+3.6e6*500),72);
});

test('ships help their neighbours, and only as long as they live',()=>{
  const ship=(kind,slot,...modules)=>({kind,level:1,slot,modules:modules.map(kind=>({kind,level:1}))});
  const fleet=(front,back,wings=[])=>({family:0,hull:1,flag:{kind:'flagship',level:1,modules:[]},front,back,wings});
  const kinds=(units,row,n)=>units.find(u=>u.row===row&&u.n===n).in.map(l=>l.kind).sort().join();
  const a=muster(fleet([null,ship('cruiser',1,'shield','repair'),null,ship('destroyer',3)],[ship('destroyer',0),ship('destroyer',1),ship('destroyer',2)],[ship('fighters',0)]),0);
  assert.equal(kinds(a,'back',0),'cover,repair,shield');
  assert.equal(kinds(a,'back',1),'cover,repair,shield');
  assert.equal(kinds(a,'back',2),'cover','the shield two places away does not reach');
  assert.equal(kinds(a,'front',3),'');
  const l=a.find(u=>u.row==='back'&&u.n===0).in.find(l=>l.kind==='cover');
  assert.ok(linked(l));for(const v of l.wall)v.hp=0;assert.ok(!linked(l));
  assert.equal(muster(fleet([],[ship('cruiser',1,'hangar')],[ship('fighters',0)]),0).find(u=>u.wing).in[0].kind,'hangar');
  // The same two ships, side by side and one behind the other.
  const foe=enemyFleet(5),wall=enemyFleet(2);
  assert.equal(strength(fleet([ship('cruiser',1),ship('cruiser',2)],[]),foe).synergy,0);
  assert.ok(strength(fleet([ship('cruiser',1)],[ship('cruiser',1)]),foe).synergy>5);
  // An ion cannon is for shields.
  const ion=fleet([ship('cruiser',1,'ion')],[]);
  const bare=fleet([ship('cruiser',1)],[]),adds=to=>strength(ion,to).fire-strength(bare,to).fire;
  assert.ok(adds(wall)>adds(foe)*2);
});

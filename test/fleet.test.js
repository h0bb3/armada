import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,odds,muster,strength,linked,near,dice,matchups} from '../src/fleet/combat.js';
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

test('damage stays on ships that went down, and is cheap to mend',()=>{
  const g=R.fresh();g.best=6;
  for(const [k,row,i] of [['cruiser','front',1],['battleship','front',2],['destroyer','back',1]])R.place(g,R.give(g,k).id,row,i);
  const units=()=>muster(R.fleet(g),0),by=(l,k)=>l.find(u=>u.kind===k),card=k=>g.cards.find(c=>c.kind===k&&R.all(g).some(s=>s.id===c.id));
  let l=units();by(l,'cruiser').hp=0;by(l,'battleship').hp*=.2;l[0].hp=0;
  const out=R.wear(g,l,40);
  assert.equal(out.wrecked.length,1);assert.equal(out.damaged.length,1);assert.equal(card('destroyer').hurt,0);
  assert.ok(R.bill(g)>=8&&R.bill(g)<=16,'a fifth to two fifths of the pay, was '+R.bill(g));
  const u=by(units(),'cruiser');
  assert.equal(u.hp,u.max/2);assert.ok(u.arms[0].dmg<18&&u.arms[0].dmg>12);
  g.scrap=100;const bill=R.bill(g);for(const c of R.broken(g))assert.ok(R.repair(g,c));
  assert.equal(g.scrap,100-bill);assert.equal(R.broken(g).length,0);
  // The whole fleet down is still no more than two fifths, and a medic that lives halves it.
  l=units();for(const u of l)u.hp=0;R.wear(g,l,40);assert.ok(R.bill(g)<=18);
  for(const c of R.broken(g)){c.hurt=0;delete c.fix;}
  R.place(g,R.give(g,'medic').id,'back',0);
  l=units();by(l,'cruiser').hp=0;R.wear(g,l,40);assert.equal(card('cruiser').hurt,.25);
});
test('a repair ship mends its neighbours, best from behind the front',()=>{
  const s=(kind,slot)=>({kind,level:2,slot,modules:[]}),f=(front,back)=>({family:0,hull:1,flag:{kind:'flagship',level:2,modules:[]},front,back,wings:[]});
  const foe=enemyFleet(4),front=[s('cruiser',1),s('cruiser',2)];
  const r=fight(f(front,[s('medic',1)]),foe,{log:true});
  assert.ok(r.welds.length&&r.team[0].medic>0);
  for(const e of r.welds)assert.ok(near(e.from,e.to));
  assert.ok(odds(f(front,[s('medic',1)]),foe,200)>odds(f([...front,s('medic',3)],[]),foe,200)+.1);
});
test('fighters beat bombers, bombers go for big ships, flak and big ships beat fighters',()=>{
  const s=(kind,...m)=>({kind,level:2,modules:m.map(kind=>({kind,level:2}))}),f=(front,wings,m=[])=>({family:0,hull:1.5,flag:{kind:'flagship',level:2,modules:m},front,back:[],wings});
  // How long wings of one kind last.
  const last=(mine,foe,kind)=>{let n=0;for(let i=0;i<60;i++){const r=fight(mine,foe,{rng:dice(i)});n+=Math.min(r.t,r.sides[1].find(u=>u.kind===kind).die);}return n/60;};
  const wall=[s('cruiser'),s('cruiser')];
  assert.ok(last(f(wall,[s('fighters')]),f(wall,[s('bombers')]),'bombers')<last(f(wall,[]),f(wall,[s('bombers')]),'bombers')-3);
  assert.ok(last(f(wall,[],[{kind:'flak',level:2}].map(x=>x)),f(wall,[s('fighters')]),'fighters')<last(f(wall,[]),f(wall,[s('fighters')]),'fighters')-3);
  assert.ok(last(f([s('battleship'),s('battleship')],[]),f(wall,[s('fighters')]),'fighters')<last(f(wall,[]),f(wall,[s('fighters')]),'fighters')-1);
  const r=fight(f(wall,[s('bombers')]),f([s('battleship'),s('destroyer')],[]),{log:true});
  assert.ok(r.events.filter(e=>e.u.kind==='bombers').every(e=>e.to.rank>=3));
});

test('a repair ship has no guns, helps another one, and halves what is left',()=>{
  const s=(kind,slot,hurt=0)=>({kind,level:1,slot,hurt,modules:[]}),f=(front,back)=>({family:0,hull:3,flag:{kind:'flagship',level:4,modules:[]},front,back,wings:[]});
  const mine=f([s('cruiser',1),s('cruiser',2)],[s('medic',0),s('medic',1,.5)]),l=muster(mine,0).filter(u=>u.kind==='medic');
  assert.ok(l.every(u=>!u.arms.length));
  assert.ok(fight(mine,enemyFleet(4),{log:true}).welds.some(e=>e.to.kind==='medic'));
  const g=R.fresh();g.best=6;
  R.place(g,R.give(g,'cruiser').id,'front',1);R.place(g,R.give(g,'medic').id,'back',1);
  const units=muster(R.fleet(g),0),c=g.cards.find(c=>c.kind==='cruiser'&&R.all(g).some(s=>s.id===c.id));
  units.find(u=>u.kind==='cruiser').hp*=.1;R.wear(g,units,40);assert.equal(c.hurt,.125);
  // Whole scrap, and still at least a fifth.
  for(const gain of [17,22,32,57])for(const won of [true,false]){c.hurt=0;delete c.fix;const l=muster(R.fleet(g),0);l.find(u=>u.kind==='cruiser').hp=0;l.find(u=>u.kind==='medic').hp=0;
    R.wear(g,l,gain,won);assert.ok(R.bill(g)>=gain*.2&&R.bill(g)<=gain*.4,`${R.bill(g)} of ${gain}`);for(const c of R.broken(g)){c.hurt=0;delete c.fix;}}
});
test('the bars know that the guns of the glass fleet burn shields',()=>{
  const s=(...m)=>({kind:'cruiser',level:2,modules:m.map(kind=>({kind,level:2}))}),f=(family,...m)=>({family,hull:1,flag:{kind:'flagship',level:2,modules:[]},front:[s(...m)],back:[],wings:[]});
  assert.ok(strength(f(2),f(0,'shield')).fire>strength(f(2),f(0)).fire*1.1);
  assert.ok(matchups(f(0,'shield'),f(2)).some(m=>!m.good&&m.pic==='ion'));
});

test('the last change to the fleet can be taken back and made again',()=>{
  const g=R.fresh();g.best=g.battle=8;
  const [a,b]=['cruiser','battleship'].map(k=>R.give(g,k)),m=R.give(g,'shield');
  R.place(g,a.id,'front',1);R.fit(g,m.id,g.front[1]);
  const before=JSON.stringify(R.layout(g)),held=R.hand(g).map(c=>c.id),power=strength(R.fleet(g),R.enemy(g)).guard;
  // A ship that takes a place sends the old one and its modules to the hand.
  R.remember(g);R.place(g,b.id,'front',1);
  const after=JSON.stringify(R.layout(g));
  assert.ok(R.hand(g).includes(a)&&R.hand(g).includes(m));
  // What was bought in between stays bought.
  a.level=2;g.flag.level=2;
  const saved=R.mend(JSON.parse(JSON.stringify(g)));
  assert.equal(JSON.stringify(saved),JSON.stringify(g),'the step back survives a reload');
  assert.ok(R.undo(g));
  assert.equal(JSON.stringify(R.layout(g)),before);assert.deepEqual(R.hand(g).map(c=>c.id),held);
  assert.equal(a.level,2);assert.equal(g.flag.level,2);assert.equal(g.redo,true);
  a.level=g.flag.level=1;assert.equal(strength(R.fleet(g),R.enemy(g)).guard,power);
  assert.ok(R.undo(g));assert.equal(JSON.stringify(R.layout(g)),after);assert.ok(!g.redo);
  R.settled(g);assert.equal(R.undo(g),false);
  // A saved step back that the rules do not allow is dropped. The fleet is not.
  for(const was of [{},7,{flag:[],front:[{id:999,modules:[]},null,null,null],back:[null,null,null],wings:[null,null]},{flag:[a.id],front:[null,null,null,null],back:[null,null,null],wings:[null,null]}]){
    const s=R.mend(JSON.parse(JSON.stringify({...g,was})));
    assert.equal(s.was,undefined);assert.equal(JSON.stringify(R.layout(s)),after);
  }
});

test('the enemy keeps up with a fleet that would walk over it, once for each battle',()=>{
  const g=R.fresh(),s=(k,l,...m)=>({id:R.give(g,k,l).id,modules:m.map(x=>R.give(g,x,l).id)});
  assert.deepEqual(R.enemy(g),enemyFleet(0)); // the first one is always won
  g.best=14;g.front=[s('battleship',4,'shield','armour'),s('battleship',4,'repair','lance'),s('cruiser',3,'shield'),null];g.back=[s('cruiser',3,'arc'),s('medic',3),null];
  for(const n of [3,10,13]){
    g.battle=n;assert.ok(odds(R.fleet(g),enemyFleet(n),100)>.95);
    const foe=R.enemy(g),chance=odds(R.fleet(g),foe,200);
    assert.ok(chance>.5&&chance<.97,`battle ${n}: ${chance}`);
    // What is bought afterwards counts: the enemy stays as it was.
    g.flag.level++;assert.deepEqual(R.enemy(g),foe);g.flag.level--;
  }
  g.foe={n:13,level:'x'};R.mend(g);assert.equal(g.foe,undefined);
});

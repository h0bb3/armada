import {rend,between} from '../src/rend.js';
import {gradeOf,looks} from '../src/fleet/cards.js';
import {strained} from '../src/strain.js';
import {Vector3} from 'three';
import {idle,most} from '../src/fleet/idle.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,odds,wins,muster,strength,linked,near,dice,matchups,doomed,catches,place} from '../src/fleet/combat.js';
import {cards,done,amount,foes,enemyFleet} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';
import {watch} from '../src/fleet/watch.js';
import {stage,openAt,firstTear} from '../src/fleet/stage.js';
import {timeEnd} from '../src/world.js';
import {demo} from '../src/fleet/demo.js';
import {catalogue,collection,facts,specimen} from '../src/fleet/codex.js';
import {slotRow} from '../src/fleet/loadouts.js';
import {kinds,merges} from '../src/fleet/workshop.js';
import {strainAt,bending} from '../src/strain.js';
import {sectors,sector,sectorOf,legs,isBoss,ranks,rankOf,sizeAt,fame,earned,log,summary} from '../src/fleet/career.js';
import {recordsSheet} from '../src/fleet/journey.js';

// A fleet as a player would have it before battle n.
function player(n){
  const g=R.fresh();
  for(let i=0;i<n;i++){const w=R.rewards(g,i);for(const l of w.picks)R.give(g,l[Math.floor(Math.random()*l.length)],w.level);g.battle=g.best=i+1;}
  for(const c of R.hand(g))if(cards[c.kind].type!=='module'&&R.affordable(g,c.kind)){const s=R.firstSeat(g,c.kind);if(s)R.place(g,c.id,s.row,s.i);}
  for(const c of R.hand(g))if(cards[c.kind].type==='module'){const s=[...R.all(g),g.flag].find(s=>R.room(g,s,c.kind));if(s)R.fit(g,c.id,s);}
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
  assert.ok(foes.every(f=>f.fights.length===4&&f.elites.length===2&&f.boss));
});
test('a broken save is mended',()=>{
  const g=player(5),good=JSON.stringify(R.mend(JSON.parse(JSON.stringify(g))));
  assert.equal(good,JSON.stringify(g),'a sound save is left alone');
  const ship=R.give(g,'cruiser');g.wings[0]={id:ship.id,modules:[]};g.front[3]={id:ship.id,modules:[ship.id]};g.back[2]={id:999,modules:[]};
  R.mend(g);
  assert.equal(g.wings[0],null);assert.equal(g.back[2],null);assert.deepEqual(g.front[3],{id:ship.id,modules:[]},'too much command is not a fault in it');
  fight(R.fleet(g),R.enemy(g));
});
test('salvage grows with time and stops',()=>{
  const g=player(3);M.realm(g);g.away=1;const pays=M.income(g);assert.ok(pays>0);
  assert.equal(R.salvage(g,1),0);
  assert.equal(R.salvage(g,1+3.6e6),pays);
  assert.equal(R.salvage(g,1+3.6e6*500),8*pays);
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
  const foe=enemyFleet(3,1.3,{kind:'fight',of:3}),wall=enemyFleet(16,1.3,{kind:'fight',of:2});
  assert.equal(strength(fleet([ship('cruiser',1),ship('cruiser',2)],[]),foe).synergy,0);
  assert.ok(strength(fleet([ship('cruiser',1)],[ship('cruiser',1)]),foe).synergy>5);
  // An ion cannon is for shields.
  const ion=fleet([ship('cruiser',1,'ion')],[]);
  const bare=fleet([ship('cruiser',1)],[]),adds=to=>strength(ion,to).fire-strength(bare,to).fire;
  assert.ok(adds(wall)>adds(foe)*2,`${adds(wall)} ${adds(foe)}`);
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

test('three loadouts keep places, not levels, damage or ownership of the cards',()=>{
  const g=R.fresh(),add=k=>R.give(g,k).id;
  const cruiser=add('cruiser'),wing=add('bombers'),ion=add('ion'),bombs=add('busters'),shield=add('shield'),cloak=add('cloak');
  g.front[2]={id:cruiser,modules:[ion,cloak]};g.wings[0]={id:wing,modules:[bombs]};g.flag.modules=[shield];
  const first=R.layout(g);R.saveLoadout(g,0);
  R.exchange(g,{row:'front',i:2},{row:'back',i:0});g.back[0].modules.pop();g.flag.modules.push(cloak);
  const big=add('battleship');R.place(g,big,'front',1);R.lift(g,'wings',0);
  const second=R.layout(g);R.saveLoadout(g,1);R.saveLoadout(g,2);R.saveLoadout(g,3);R.saveLoadout(g,-1);
  assert.deepEqual(g.loadouts,[first,second,second]);assert.equal(R.applyLoadout(g,3),null);
  Object.assign(R.card(g,cruiser),{level:6,hurt:.25,fix:5});R.card(g,ion).level=3;
  R.remember(g);R.applyLoadout(g,0);
  assert.deepEqual(R.layout(g),first);assert.deepEqual(R.hand(g).map(c=>c.id),[1,big]);
  assert.equal(R.fleet(g).front[2].level,6);assert.equal(R.fleet(g).front[2].hurt,.25);assert.equal(R.fleet(g).front[2].modules[0].level,3);
  R.saveLoadout(g,2);R.clearLoadout(g,2);
  const reloaded=R.mend(structuredClone(g));
  assert.deepEqual(reloaded,g);assert.ok(R.undo(reloaded));assert.deepEqual(R.layout(reloaded),second);
  R.undo(reloaded);assert.deepEqual(R.layout(reloaded),first);
  R.remember(g);R.applyLoadout(g,1);assert.deepEqual(R.layout(g),second);
  R.fit(g,shield,g.back[0]);g.flag.modules.shift();
  assert.deepEqual(g.loadouts,[first,second,null],'the board never edits the saved plans');
  assert.ok(R.over(g),'only Attack cares about command');
});

test('loadouts skip lost cards even after reload and do not substitute a twin',()=>{
  const g=R.fresh(),ship=R.give(g,'cruiser'),gun=R.give(g,'ion'),loose=R.give(g,'shield'),twin=R.give(g,'ion'),sold=R.give(g,'rail');
  g.front[0]={id:ship.id,modules:[loose.id]};g.back[2]={id:1,modules:[gun.id]};g.flag.modules=[sold.id];R.saveLoadout(g,0);
  R.dismantle(g,ship);R.lift(g,'back',2);g.flag.modules=[];W.sell(g,sold);assert.ok(R.merge(g,twin,gun));
  R.mend(g);assert.deepEqual(g.loadouts[0].partial,{ships:2,modules:3});
  assert.equal(g.loadouts[0].front[0],null);assert.deepEqual(g.loadouts[0].flag,[]);assert.deepEqual(g.loadouts[0].back[2].modules,[]);
  R.remember(g);assert.ok(R.applyLoadout(g,0).partial);assert.deepEqual(g.back[2],{id:1,modules:[]});
  assert.deepEqual(R.hand(g),[loose,twin]);R.undo(g);assert.deepEqual(R.all(g),[]);
});

test('a loadout leaves other fleets alone and can use their cards once they come home',()=>{
  const g=R.fresh(),add=k=>R.give(g,k).id,wing=add('fighters'),cloak=add('cloak'),ion=add('ion'),flak=add('flak'),extra=add('cruiser');
  g.front[0]={id:1,modules:[ion]};g.wings[1]={id:wing,modules:[cloak]};g.flag.modules=[flak];R.saveLoadout(g,0);
  const first=R.layout(g);
  g.posts=[null,{flag:[],front:[null,null,null,null],back:[null,null,null],wings:[null,null]}];g.post=0;
  R.lift(g,'front',0);g.flag.modules.push(ion);M.take(g,1);R.place(g,extra,'back',1);R.saveLoadout(g,1);
  const before=R.layout(g);R.mend(g);R.remember(g);
  assert.deepEqual(R.applyLoadout(g,0).partial,{ships:2,modules:3});assert.deepEqual(R.all(g),[{id:1,modules:[]}]);assert.deepEqual(g.flag.modules,[]);
  assert.deepEqual(R.layout(g).fleets[0],before.fleets[0]);assert.deepEqual(R.hand(g).map(c=>c.id),[extra]);
  M.take(g,0);R.mend(g);assert.ok(R.undo(g));assert.deepEqual(R.layout(g),before);
  R.applyLoadout(g,0);assert.deepEqual(R.layout(g).fleets[0],first);assert.deepEqual(g.loadouts[0],first);
  M.take(g,1);assert.deepEqual(R.loadout(g,1),before.fleets[1]);
});

test('every fleet has the same flagship: slots, also those from rank, hull, size and level',()=>{
  for(const {at} of ranks){
    const g=R.fresh();g.xp=at;g.post=0;g.posts=[null,R.layout(R.fresh()),R.layout(R.fresh())];g.flag.level=3;
    const [first,...rest]=[0,1,2].map(f=>{M.take(g,f);const {hull,big,flag}=R.fleet(g);return {slots:R.flagSlots(g),sockets:R.sockets(g,g.flag),hull,big,flag};});
    assert.equal(first.slots,cards.flagship.slots+ranks.filter(r=>r.slot&&r.at<=at).length);
    for(const other of rest)assert.deepEqual(other,first,`rank at ${at}`);
  }
});

test('the same cards win as often in any fleet, and the enemies keep up with each of them',()=>{
  const g=R.fresh(),s=(k,l,...m)=>({id:R.give(g,k,l).id,modules:m.map(x=>R.give(g,x,l).id)});
  g.best=15;g.xp=2900;g.front=[s('battleship',5,'shield','armour'),s('battleship',5,'repair','lance'),s('cruiser',5,'shield'),null];g.back=[s('cruiser',5,'arc'),s('medic',5),null];
  g.flag.modules=['rail','ion','flak','armour'].map(k=>R.give(g,k,5).id);g.post=0;g.posts=[null,R.layout(R.fresh())];g.battle=15;
  const m=M.realm(g),i=M.open(m)[0];m.at=[0,0];Object.assign(m.cells[i],{kind:'fight',n:15,guard:{n:15,kind:'fight',of:1}});M.aim(g,i);
  const foe=R.enemy(g),chance=odds(R.fleet(g),foe,200);
  // The other fleet takes over everything, and what stays behind is a bare flagship.
  const moved=structuredClone(g);[moved.posts[1],moved.flag.modules]=[{flag:g.flag.modules,front:g.front,back:g.back,wings:g.wings},[]];
  Object.assign(moved,{front:[null,null,null,null],back:[null,null,null],wings:[null,null]});delete moved.map.cells[i].guard.level;M.take(moved,1);
  assert.deepEqual(R.layout(R.mend(structuredClone(moved))),R.layout(moved));assert.deepEqual(R.fleet(moved),R.fleet(g));
  assert.equal(odds(R.fleet(moved),foe,200),chance);
  const base=enemyFleet(15,undefined,{n:15,kind:'fight',of:1}).flag.level;
  assert.ok(foe.flag.level>base&&R.enemy(moved).flag.level>base,'it does not matter which fleet is the strong one');
});

test('modules on every flagship are saved, and a loadout with four of them goes on any',()=>{
  const g=R.fresh(),add=k=>R.give(g,k).id,mine=['shield','armour','flak','rail'].map(add),theirs=['ion','rail','repair','engines'].map(add);
  g.xp=2900;g.post=0;g.posts=[null,R.layout(R.fresh())];g.flag.modules=[...mine];R.saveLoadout(g,0);M.take(g,1);
  for(const id of theirs){assert.ok(R.room(g,g.flag,R.card(g,id).kind));R.fit(g,id,g.flag);}
  assert.equal(R.free(g,g.flag),0);assert.deepEqual(R.fleet(g).flag.modules.map(m=>m.kind),['ion','rail','repair','engines']);R.saveLoadout(g,1);
  for(const f of [1,0]){M.take(g,f);R.mend(g);assert.deepEqual(R.layout(g).fleets.map(p=>p.flag),[mine,theirs]);assert.deepEqual(R.hand(g).map(c=>c.kind),['destroyer']);}
  // In use on the other flagship: nothing to load, and an empty board is not offered.
  assert.match(slotRow(g,1,''),/Unavailable/);assert.doesNotMatch(slotRow(g,1,''),/data-act="load"/);
  // Free again, either plan goes on either flagship, whole.
  g.flag.modules=[];M.take(g,1);g.flag.modules=[];
  R.applyLoadout(g,0);assert.deepEqual(g.flag.modules,mine);M.take(g,0);R.applyLoadout(g,1);assert.deepEqual(g.flag.modules,theirs);
  // A merge into a module on the flagship that is not on the board.
  const x=R.give(g,'armour');M.take(g,0);assert.ok(R.merge(g,R.card(g,mine[1]),x));assert.equal(R.card(g,mine[1]).level,2);assert.deepEqual(g.posts[1].flag,mine);
  assert.deepEqual(R.mend(structuredClone(g)),g);
});

test('a save from when a smaller ship led the other fleets keeps everything, and its loadouts never empty a flagship',()=>{
  const g=R.fresh(),add=k=>R.give(g,k).id,[ion,shield,rail,flak]=['ion','shield','rail','flak'].map(add),bare=()=>R.layout(R.fresh());
  g.xp=2900;g.post=0;g.flagAt=0;g.flag.modules=[ion,shield];g.posts=[null,{...bare(),flag:[rail,flak]}];
  const ship={...bare(),back:[null,{id:1,modules:[ion]},null]};
  // First written without slots, then with none in use, and with two modules on the leader.
  g.loadouts=[{...ship,flag:null},{...structuredClone(ship),led:true},{...bare(),flag:[rail,flak],led:true}];
  R.mend(g);assert.equal(g.flagAt,undefined);assert.deepEqual(R.layout(g).fleets.map(p=>p.flag),[[ion,shield],[rail,flak]]);
  assert.deepEqual(g.loadouts,[{...ship,flag:null},{...ship,flag:null},{...bare(),flag:[rail,flak]}]);assert.deepEqual(R.mend(structuredClone(g)),g);
  // The two without orders leave the flagship what the ship does not need, in either fleet.
  R.remember(g);R.applyLoadout(g,1);assert.deepEqual(g.flag.modules,[shield]);assert.deepEqual(g.back[1],{id:1,modules:[ion]});
  R.undo(g);assert.deepEqual(g.flag.modules,[ion,shield]);assert.match(slotRow(g,0,''),/Destroyer/);
  M.take(g,1);R.applyLoadout(g,0);assert.deepEqual(g.flag.modules,[rail,flak]);R.lift(g,'back',1);
  // One lost module does not turn a plan with orders into one without.
  R.dismantle(g,R.card(g,rail));assert.deepEqual(g.loadouts[2],{...bare(),flag:[flak],partial:{ships:0,modules:2}});
  // A bare flagship that is saved now is an order like any other, from every fleet.
  g.flag.modules=[];R.saveLoadout(g,0);M.take(g,0);g.flag.modules=[shield];R.applyLoadout(g,0);assert.deepEqual(g.flag.modules,[]);
});

test('two of a kind say which fleet they are in',()=>{
  const g=R.fresh(),mod=()=>R.give(g,'rail',2).id;g.scrap=0;g.flag.modules=[mod()];mod();
  assert.match(merges(g),/<small>on your flagship<\/small>/);
  g.post=0;g.posts=[null,{...R.layout(R.fresh()),flag:[mod()]}];mod();
  for(const f of [0,1]){M.take(g,f);assert.deepEqual([...merges(g).matchAll(/<small>(.*?)<\/small>/g)].map(m=>m[1]).sort(),['on flagship, fleet\u00a01','on flagship, fleet\u00a02']);}
});

test('mend bounds loadouts and checks rows, sockets, module types and unique ids within each slot',()=>{
  const g=R.fresh(),add=k=>R.give(g,k).id,f=add('fighters'),seekers=add('seekers'),shield=add('shield'),gun=add('rail'),cloak=add('cloak');
  delete g.loadouts;R.mend(g);assert.deepEqual(g.loadouts,[null,null,null]);
  const bad={flag:[shield,shield,seekers,100],front:[{id:1,modules:[shield,seekers,gun,cloak]},{id:1},null,{id:f}],back:[{id:gun},{id:999},null],wings:[{id:f,modules:[gun,cloak,seekers]},null]};
  g.loadouts=[bad,{front:3},bad,R.layout(g)];R.mend(g);
  const ok={flag:[shield],front:[{id:1,modules:[gun]},null,null,null],back:[null,null,null],wings:[{id:f,modules:[cloak]},null],partial:{ships:6,modules:11}};
  assert.deepEqual(g.loadouts,[ok,null,ok]);assert.deepEqual(R.hand(g),g.cards);
  R.applyLoadout(g,2);assert.deepEqual(R.hand(g).map(c=>c.id),[seekers]);
  assert.deepEqual(R.mend(structuredClone(g)),g);
});

test('the enemy keeps up with a fleet that would walk over it, once for each battle',()=>{
  const g=R.fresh(),s=(k,l,...m)=>({id:R.give(g,k,l).id,modules:m.map(x=>R.give(g,x,l).id)});
  assert.deepEqual(R.enemy(g),enemyFleet(0)); // the first one is always won
  g.best=14;g.front=[s('battleship',4,'shield','armour'),s('battleship',4,'repair','lance'),s('cruiser',3,'shield'),null];g.back=[s('cruiser',3,'arc'),s('medic',3),null];
  for(const n of [3,10,13]){
    g.battle=n;delete g.map;const m=M.realm(g),i=M.open(m)[0],boss=n%legs===legs-1;Object.assign(m.cells[i],{kind:'fight',n,guard:{n,kind:boss?'boss':'fight',of:boss?0:1}});M.aim(g,i);
    if(boss){for(const c of m.cells)if(c.kind==='elite'||c.kind==='fight')c.own=c!==m.cells[i];}
    const foe=R.enemy(g),chance=odds(R.fleet(g),foe,200);
    assert.ok(chance>(n%legs===legs-1?.25:.5)&&chance<.97,`battle ${n}: ${chance}`);
    // What is bought afterwards counts: the enemy stays as it was.
    g.flag.level++;assert.deepEqual(R.enemy(g),foe);g.flag.level--;
  }
  g.foe={n:13};g.way={i:1};R.mend(g);assert.equal(g.foe,undefined);assert.equal(g.way,undefined);
});

test('a battle brain makes its ship cost less command',()=>{
  const g=R.fresh();g.best=g.battle=6; // 8 command
  const [b,c,d]=['battleship','cruiser','cruiser'].map(k=>R.give(g,k)),brain=R.give(g,'brain'),sum=()=>[R.used(g),R.saved(g)];
  R.place(g,b.id,'front',1);R.place(g,c.id,'front',2);R.place(g,d.id,'back',1);assert.deepEqual(sum(),[8,0]);
  assert.ok(!R.affordable(g,'cruiser'));R.fit(g,brain.id,g.front[1]);assert.deepEqual(sum(),[6,2]);assert.ok(R.affordable(g,'cruiser'));
  brain.level=2;assert.deepEqual(sum(),[5,3]);assert.equal(R.price(g,brain),Infinity,'one step up is all');
  // Never less than nothing, and nothing on the flagship.
  g.front[1].modules=[];R.fit(g,brain.id,g.front[2]);assert.deepEqual(sum(),[6,2]);
  g.front[2].modules=[];R.fit(g,brain.id,g.flag);assert.deepEqual(sum(),[8,0]);
  g.flag.modules=[];R.fit(g,brain.id,g.front[1]);const e=R.give(g,'cruiser');R.place(g,e.id,'back',0);assert.deepEqual(sum(),[7,3]);
  // A saved fleet that only fits because of the brain is a sound one.
  const saved=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(saved))),saved);
  // Without it there is too much for a battle, but the fleet stands as it was left.
  g.front[1].modules=[];assert.equal(R.used(g),10);assert.equal(R.over(g),2);const loose=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(loose))),loose);
  // It is offered the first time there is a choice, and then like the others.
  assert.ok(R.rewards(g,4).picks[1].includes('brain'));g.seen.brain=true;
  assert.ok(Array.from({length:60},()=>R.rewards(g,5).picks[1].includes('brain')).some(x=>!x));
});
test('a scrapped ship is gone, pays a part of its upgrades and leaves its modules',()=>{
  const g=R.fresh();g.best=g.battle=8;g.scrap=5;
  const c=R.give(g,'cruiser'),m=R.give(g,'shield',2),n=g.cards.length;c.level=3; // 10 and 18 scrap
  R.place(g,c.id,'front',1);R.remember(g);R.fit(g,m.id,g.front[1]);
  assert.equal(R.dismantle(g,c),16);assert.equal(g.scrap,21);assert.equal(g.cards.length,n-1);assert.equal(g.front[1],null);
  assert.ok(R.hand(g).includes(m));assert.equal(R.undo(g),false,'no way back to a ship that is gone');
  // One in the hand goes the same way, and even a new one is worth something.
  const d=R.give(g,'destroyer'),fleet=JSON.stringify(R.layout(g));
  assert.equal(R.dismantle(g,d),5);assert.equal(g.scrap,26);assert.ok(!g.cards.includes(d));assert.equal(JSON.stringify(R.layout(g)),fleet);
  const all=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(all))),all);
});
test('what a ship is said to do is what the record says',()=>{
  const waits=new Set(),seen=new Set();
  for(let k=0;k<12;k++){
    const g=player(6+k),r=fight(R.fleet(g),enemyFleet(6+k),{log:true});
    for(const u of r.units){
      const see=watch(r,u);
      for(let t=-3;t<r.t+3;t+=.37){
        const s=see(t),{doing:d}=s;assert.ok(d.text,u.kind);seen.add(d.text);
        assert.ok(s.hp>=0&&s.hp<=1.001&&(s.shield===null||s.shield>=0&&s.shield<=1.001));
        if(t>=u.die){assert.equal(d.text,u.side?'Destroyed':'Knocked out');assert.equal(s.hp,0);assert.ok(s.boosts.every(b=>!b.on));continue;}
        assert.ok(!(d.wait<=0)&&!Number.isNaN(d.wait));if(d.part!==undefined)assert.ok(d.part>=0&&d.part<=1.001,`${d.text} ${d.part}`);
        // A countdown with a target ends with that very shot.
        if(d.wait&&d.to&&!u.weld){assert.ok(r.events.some(e=>e.u===u&&e.to===d.to&&Math.abs(e.t-t-d.wait)<1e-6));waits.add(d.text);}
        const shield=s.boosts.find(b=>b.kind==='shield'),got=u.in.filter(l=>l.kind==='shield'&&l.from.die>t).reduce((n,l)=>n+l.n,0);
        if(got)assert.equal(shield.n,got);
        assert.equal(!!s.boosts.find(b=>b.kind==='cover'&&b.on&&b.n),u.in.some(l=>l.kind==='cover'&&l.wall.some(v=>v.die>t)));
      }
    }
  }
  assert.ok(waits.size>3&&seen.has('Firing guns'),[...seen].join());
});
test('a repair ship with a weapon says so, and no one welds a wreck',()=>{
  let shots=0,cut=0;
  for(let k=0;k<40;k++){
    const g=R.fresh();g.best=g.battle=9;const put=(kind,row,i,...mods)=>{R.place(g,R.give(g,kind,2).id,row,i);for(const m of mods)R.fit(g,R.give(g,m).id,g[row][i]);};
    put('destroyer','front',1,'armour');put('medic','back',1,k%2?'lance':'rail');put('medic','back',2);
    const r=fight(R.fleet(g),enemyFleet(5+k%6),{log:true});
    for(const e of r.events)if(e.u.kind==='medic'&&e.arm.module&&!e.late&&e.t<r.t&&e.t+.01<e.u.die){const d=watch(r,e.u)(e.t+.01).doing;assert.match(d.text,/^Firing/);assert.ok(d.to);shots++;}
    for(const e of r.welds)if(e.to.die<e.until&&e.to.die>e.t&&e.from.die>e.until&&e.to.die<r.t){assert.notEqual(watch(r,e.from)(e.to.die+.01).doing.text,'Welding');cut++;}
  }
  assert.ok(shots>20&&cut>3,`${shots} ${cut}`);
});
test('one module takes the place of another',()=>{
  const g=R.fresh();g.best=g.battle=6; // 8 command
  const put=(kind,row,i)=>{R.place(g,R.give(g,kind).id,row,i);return g[row][i];},ship=put('cruiser','front',1),two=['brain','armour'].map(k=>R.give(g,k)),rail=R.give(g,'rail'),better=R.give(g,'brain',2);
  for(const c of two)R.fit(g,c.id,ship);put('battleship','front',2);put('cruiser','back',1);put('cruiser','back',0);
  assert.equal(R.used(g),8);assert.equal(R.free(g,ship),0);
  R.remember(g);const was=JSON.stringify(ship);R.swap(g,ship,two[1].id,rail.id);
  assert.deepEqual(ship.modules,[two[0].id,rail.id]);assert.ok(R.hand(g).includes(two[1])&&!R.hand(g).includes(rail));assert.equal(R.used(g),8);
  R.undo(g);assert.equal(JSON.stringify(g.front[1]),was);assert.ok(R.hand(g).includes(rail));
  R.swap(g,g.front[1],two[0].id,better.id);assert.equal(R.over(g),0);R.swap(g,g.front[1],better.id,rail.id);assert.equal(R.over(g),2,'the brain made room for it');
});
test('one ship takes the place of another, with the modules it has slots for',()=>{
  const g=R.fresh();g.best=g.battle=6; // 8 command
  const put=(kind,row,i,...mods)=>{R.place(g,R.give(g,kind).id,row,i);const m=mods.map(k=>R.give(g,k).id);g[row][i].modules=m;return m;};
  const [rail,armour,brain]=put('battleship','front',1,'rail','armour','brain'),old=g.front[1].id;put('battleship','front',2);put('cruiser','back',1);assert.equal(R.used(g),8);
  const better=R.give(g,'battleship',5),small=R.give(g,'destroyer',3);R.remember(g);
  // The same number of slots: everything stays, and so does the command.
  assert.deepEqual(R.trade(g,better.id,'front',1),[old]);assert.deepEqual(g.front[1].modules,[rail,armour,brain]);assert.equal(R.used(g),8);
  R.undo(g);assert.equal(g.front[1].id,old);assert.ok(R.hand(g).includes(better));
  // Fewer slots: the brain stays, the others come along home.
  assert.deepEqual(R.trade(g,small.id,'front',1),[old,rail,armour]);assert.deepEqual(g.front[1].modules,[brain]);assert.equal(R.used(g),6);
  const ids=[...g.flag.modules,...R.all(g).flatMap(s=>[s.id,...s.modules]),...R.hand(g).map(c=>c.id)];assert.equal(new Set(ids).size,g.cards.length);assert.equal(ids.length,g.cards.length);
  // An empty place, and one that has none.
  assert.deepEqual(R.trade(g,better.id,'back',0),[]);assert.deepEqual(g.back[0].modules,[]);assert.equal(R.over(g),2);
});
const line=(front,back=[],m=[])=>({family:0,hull:1,flag:{kind:'flagship',level:1,modules:m.map(kind=>({kind,level:1}))},
  ...Object.fromEntries([['front',front],['back',back]].map(([k,l])=>[k,l.map(([kind,...mods])=>({kind,level:1,modules:mods.map(kind=>({kind,level:1}))}))])),wings:[]});
test('a report credits each gun and repair to its ship without changing the battle used for odds',()=>{
  const mine=line([['cruiser','repair','ion'],['cruiser','torpedo']],[['medic','rail']],['driver']);
  mine.wings=[{kind:'fighters',level:1}];
  const foe=line([['battleship','shield','ion','flak'],['cruiser','rail']],[],['shield']);
  const r=fight(mine,foe,{rng:dice(0),log:true}),fast=fight(mine,foe,{rng:dice(0)});
  const outcome=b=>[b.winner,b.t,b.score,b.team,b.units.map(u=>[u.hp,u.shield,u.die])];
  assert.deepEqual(outcome(r),outcome(fast));
  assert.ok(fast.units.every(u=>!('dealt' in u)&&!('mended' in u)));
  const sum=list=>list.reduce((n,x)=>n+x,0),same=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);
  for(const [side,units] of r.sides.entries()){
    same(sum(units.map(u=>u.dealt)),sum(Object.values(r.score[side])));
    for(const u of units){
      assert.equal(u.die,r.marks.find(m=>m.u===u&&m.dead)?.t??Infinity);
      assert.ok(u.dealt>=0&&u.mended>=0);
    }
  }
  const [flag,a,b,medic,wing]=r.sides[0],score=r.score[0];
  same(flag.dealt,score.flagship+score.driver);
  same(a.dealt+b.dealt,score.cruiser+score.ion+score.torpedo);
  same(medic.dealt,score.rail);same(medic.mended,r.team[0].medic);
  same(wing.dealt,score.fighters);assert.ok(wing.die<r.t&&flag.die===Infinity);
  assert.ok(a.mended>r.team[0].repair&&r.team[0].repair>0);
  assert.equal(b.mended,0,'receiving repairs does not count as doing them');
});
test('two repair crews split even the last few points in proportion to their rates',()=>{
  const mine=line([['cruiser','repair'],['cruiser','repair']]);
  mine.front[0].hurt=.05;
  const r=fight(mine,line([],[],['cloak']),{rng:dice(1),log:true}),[,a,b]=r.sides[0];
  assert.ok(a.hp>0&&b.hp>0);
  const restored=u=>{
    let hp=u.hp0,n=0;
    for(const m of r.marks)if(m.u===u){n+=Math.max(0,m.hp-hp);hp=m.hp;}
    return n;
  };
  const x=restored(a),y=restored(b);
  assert.ok(x>=17&&Math.abs(a.mended-(2*x+y)/3)<1e-8&&Math.abs(b.mended-(x+2*y)/3)<1e-8);
});
// The cloak: who can see it, when it shows itself, and what it is good for.
test('nobody aims at a cloaked ship until it fires, and it hides again',()=>{
  const mine=line([['battleship','driver','cloak'],['cruiser','armour']]),foe=line([['cruiser'],['cruiser','rail']],[],['lance']);
  let hidden=0,found=0;
  for(let i=0;i<30;i++){
    const r=fight(mine,foe,{log:true,rng:dice(i)}),u=r.units.find(u=>u.cloak);
    assert.equal(u.cloaks[0].from,0);if(u.cloaks.length>1)hidden++;
    for(const c of u.cloaks){
      for(const e of r.events)if(e.t>c.from-1e-6&&e.t<c.until-.05&&!e.miss)assert.ok(e.to!==u&&e.u!==u,'neither aimed at nor firing');
      if(c.until<Infinity)assert.ok(c.until-c.from>=1.99);
    }
    for(let k=1;k<u.cloaks.length;k++)assert.ok(Math.abs(u.cloaks[k].from-u.cloaks[k-1].until-3)<.11,'in sight for three seconds');
    const s=fight(line([['cruiser'],['cruiser','driver','cloak']]),line([['cruiser','arc']],[],['swarm']),{log:true,rng:dice(i)});
    found+=s.units.some(u=>u.cloaks?.some(c=>c.by));
  }
  assert.ok(hidden>15&&found>10,`${hidden} hid again, ${found} were found`);
});
test('a fleet where everybody hides still fights to the end',()=>{
  const all=line([['cruiser','cloak'],['medic','cloak']],[['cruiser','rail','cloak']],['cloak']);
  const holes=line([['medic']],[],['cloak','gravity']);
  for(let i=0;i<40;i++)assert.ok(fight(holes,holes,{rng:dice(i)}).t<139);
  for(let i=0;i<40;i++){const r=fight(all,all,{log:true,rng:dice(i)}),w=stage(r);assert.ok(r.t<139,`${r.t}`);
    for(const u of w.ships)for(const v of u.veils??[])assert.ok(v.until>=v.from-1e-9||u.die<v.from);}
});
test('a cloak pays with a big weapon and says what finds it',()=>{
  const foe=enemyFleet(6,.7),with_=k=>line([['cruiser','armour'],['cruiser','armour']],[['cruiser','driver',...k]]);
  assert.ok(odds(with_(['cloak']),foe,200)>odds(with_([]),foe,200)+.05);
  const seen=matchups(line([['cruiser','arc']]),line([['cruiser','cloak']]));
  assert.ok(seen.some(m=>m.good&&m.pic==='arc'));assert.ok(!seen.some(m=>m.pic==='cloak'));
  assert.ok(matchups(line([['cruiser','cloak']]),line([['cruiser']])).some(m=>m.good&&m.pic==='cloak'));
  assert.ok(R.rewards({seen:{brain:true}},5).picks[1].includes('cloak'));
  for(let i=0;i<200;i++){const p=R.rewards({seen:{}},5,dice(i)).picks[1];assert.ok(p.includes('cloak')&&p.includes('brain')&&new Set(p).size===3);}
  // Drones look behind the front line, so they never find a ship in it.
  assert.ok(!matchups(line([['cruiser','swarm']]),line([['cruiser','cloak']],[['cruiser']])).some(m=>m.pic==='swarm'));
});
test('the panel counts down to the very shot that ends the cloak',()=>{
  const r=fight(line([['battleship','driver','cloak'],['cruiser']],[['medic','cloak']]),line([['cruiser'],['cruiser']]),{log:true,rng:dice(3)});
  const u=r.units.find(u=>u.cloak&&u.arms.some(w=>w.kind==='driver')),c=u.cloaks[0],see=watch(r,u);
  const now=see(c.until-1);assert.equal(now.veil.text,'Cloaked');assert.ok(Math.abs(now.veil.wait-1)<1e-6);
  assert.ok(r.events.some(e=>e.u===u&&Math.abs(e.t-c.until)<1e-6));assert.equal(see(c.until+.5).veil.text,'In sight');
  const m=r.units.find(u=>u.weld),v=watch(r,m)(5).veil;assert.equal(v.text,'Cloaked');assert.equal(v.wait,undefined);
});
test('the replay finds where a large ship first comes apart',()=>{
  for(const n of [0,6,13,19]){
    const w=stage(fight(enemyFleet(n+1),enemyFleet(n),{log:true})),tear=firstTear(w);
    assert.ok(tear&&tear.u.rank>=3&&tear.t<w.end);
    const age=tear.t-tear.u.die,starts=tear.u.breakup.parts.map(g=>g.start);
    assert.ok(Math.abs(age-Math.min(...starts)-.3)<1e-9,'just after the first section lets go');
    assert.ok(w.kills.every(u=>u.rank<3||u.die+Math.min(...u.breakup.parts.map(g=>g.start))>=tear.t-.31));
  }
  assert.equal(firstTear({kills:[]}),null);
});
test('no hull gives way before the hit lands, and a black hole bends it slowly',()=>{
  const hits=[{t:3.04,hp:80},{t:9.17,hp:55},{t:15.099,hp:30,pull:25},{t:24.33,hp:12},{t:27.5,hp:40}];
  const with_=n=>bending(hits.slice(0,n),100,100,40);
  for(const [i,h] of hits.entries()){
    const before=with_(i),after=with_(i+1);
    for(let t=0;t<h.t;t+=.007)assert.ok(Math.abs(strainAt(before,t)-strainAt(after,t))<1e-3,`hit ${i} shows ${h.t-t} s early`);
    assert.ok(Math.abs(strainAt(before,h.t)-strainAt(after,h.t))<1e-9,'nothing yet as it lands');
    if(i)assert.ok(Math.abs(strainAt(before,h.t+2)-strainAt(after,h.t+2))>.05,'but it does show');
  }
  const hole=t=>strainAt(with_(3),15.099+t),all=hole(4)-hole(0);
  assert.ok(hole(.35)-hole(0)<.15*all,'the hole has hardly opened yet');
  assert.ok(hole(1.2)-hole(0)>.2*all&&hole(1.2)-hole(0)<.7*all,'it goes on while the hole pulls');
  // The battle hands over its black hole, and the ship is whole when it opens.
  let holes=0;
  for(let n=0;n<8;n++){
    const g=R.fresh();g.best=g.battle=9;R.place(g,R.give(g,'battleship',2).id,'front',1);R.fit(g,R.give(g,'gravity',2).id,g.front[1]);
    const w=stage(fight(R.fleet(g),enemyFleet(4+n%8),{log:true}));
    for(const f of w.wells){const at=t=>strainAt(f.source.strains,t);if(!f.weapon||f.source.die<f.t+3)continue;
      assert.ok(at(f.t+.35)-at(f.t)<.12,'gives way before the hole is there');if(at(f.t+3)>at(f.t)+.1)holes++;}
  }
  assert.ok(holes>1,`${holes}`);
});
test('the codex includes every class once, at the best level across fleets and hand',()=>{
  const g=R.fresh(),ship=R.give(g,'cruiser',6),mod=R.give(g,'armour',4);
  g.flag.level=3;g.xp=2900;ship.hurt=.5;ship.fix=9;
  R.give(g,'cruiser',2);R.give(g,'armour',1);R.give(g,'shield',7);
  g.posts=[{flag:[],front:[{id:ship.id,modules:[mod.id]}],back:[],wings:[]},null];g.post=1;
  const was=structuredClone(g),levels=collection(g);
  assert.deepEqual(Object.fromEntries(levels),{flagship:3,destroyer:1,cruiser:6,armour:4,shield:7});
  const html=catalogue(levels,()=>''),entries=[...html.matchAll(/data-kind="(\w+)"/g)].map(m=>m[1]);
  assert.deepEqual(entries,['flagship',...kinds('ship'),...kinds('module')]);
  assert.deepEqual([...entries].sort(),Object.keys(cards).sort());
  assert.match(html,/Cruiser, Common, owned at level 6/);
  assert.match(html,/Black hole, Rare, not owned/);
  for(const kind of entries.filter(k=>cards[k].type!=='module')){
    const ship=specimen(g,kind,levels.get(kind)??1),{u,units,slots}=ship;
    assert.equal(u.kind,kind);assert.equal(u.hurt,0);assert.equal(u.shield,0);
    assert.equal(slots,kind==='flagship'?4:cards[kind].slots??0);
    if(u.wing)assert.equal(units[0].kind,'flagship');
    if(kind==='flagship')assert.equal(u.max,muster(M.fleetOf(g,0),0)[0].max);
    if(kind==='cruiser')assert.equal(u.max,850,'no armour or battle damage');
    assert.doesNotMatch(facts(ship,''),/undefined|NaN/);
  }
  assert.deepEqual(g,was);
});
test('every module has a scene that shows what it does',()=>{
  for(const [kind,c] of Object.entries(cards)){
    if(c.type!=='module')continue;
    assert.ok(c.gives&&c.tip,`${kind} says what its number is and when to bring it`);
    for(const level of [1,5,14]){
      const d=demo(kind,level),w=stage(d.record,'5-dock'),until=d.from+d.length;
      assert.ok(d.units.some(u=>!u.side&&u.spec.modules.some(m=>m.kind===kind&&m.level===level)),`${kind} is on a ship`);
      // What can no longer hit, because the last of a wing is gone, is not drawn.
      if(kind!=='flak')assert.ok(d.record.events.every(e=>w.events.some(x=>x.source===e)),`every shot of ${kind} is drawn`);
      assert.ok(d.record.events.every(e=>e.end<until),`${kind}: what is fired lands before it starts again`);
      if(c.weapon)assert.ok(d.record.marks.some(m=>m.u.side&&(m.dmg||m.soak)),`${kind} hits something`);
    }
  }
});
test('the sectors, the ranks and the records lead somewhere',()=>{
  // Every sector ends with a boss of its own, larger than any flagship.
  const names=new Set();
  for(let n=0;n<sectors.length*legs;n++){
    const e=enemyFleet(n),s=sector(sectorOf(n));
    assert.equal(!!e.boss,isBoss(n));assert.ok([...s.fights,...s.elites,s.boss].includes(e.name));[...s.fights,...s.elites,s.boss].forEach(n=>names.add(n));
    if(e.boss){assert.ok(e.big>sizeAt(ranks.length-1),'a boss is larger than the largest flagship');}
  }
  assert.equal(names.size,sectors.length*7,'no two battles share a name');
  assert.equal(enemyFleet((sectors.length+1)*legs-1).name,'The Hammer II');
  // The size reaches the battle on screen, and nothing stands inside it.
  const g=player(9);g.xp=6500;
  const w=stage(fight(R.fleet(g),enemyFleet(2*legs-1),{log:true})),flags=w.fleets.map(f=>f.ships.find(u=>u.unit.row==='flag'));
  assert.ok(flags[1].length>220&&flags[0].length>200);assert.equal(w.sky.seed,'ember1');
  for(const f of w.fleets)for(const u of f.ships)if(u.unit.row!=='flag')assert.ok(Math.abs(u.origin.x-flags[f.side].origin.x)>(u.length+flags[f.side].length)/2-25,'the flagship keeps clear');
  // Ranks rise, and two of them give a slot.
  assert.equal(rankOf(0),0);assert.equal(rankOf(1e6),ranks.length-1);
  assert.ok(ranks.every((r,i)=>!i||r.at>ranks[i-1].at));
  const h=R.fresh();assert.equal(R.sockets(h,h.flag),2);h.xp=ranks.find(r=>r.slot).at;assert.equal(R.sockets(h,h.flag),3);assert.ok(R.fleet(h).hull>1);
  assert.ok(fame(3,false,{left:1})>0&&fame(3,true)>fame(3,false,{left:0})&&fame(legs-1,true)>fame(3,true)&&fame(3,true,{elite:true})>fame(3,true));
  assert.ok([5,59,66,99].every(i=>{const s=sector(i);return ![s.title,s.boss,...s.fights,...s.elites].join().includes('undefined');}));
  // A fleet from before there were ranks gets what its battles are worth.
  const old=player(12);delete old.xp;delete old.records;delete old.steps;R.mend(old);
  assert.equal(old.xp,earned(17));assert.ok(rankOf(old.xp)>2);
  // Records: the first time sets them, then only better counts.
  const p=player(4),r={winner:0,t:30,units:[{side:0,row:'front',hp:10},{side:1,row:'flag',hp:0}],marks:[{u:{side:1},dmg:50}],score:[{cruiser:50},{}]};
  assert.deepEqual(log(p,legs-1,r),{beaten:[],whole:true});
  assert.deepEqual(log(p,legs,{...r,t:20}).beaten,[{key:'fast',v:20,was:30}]);
  assert.equal(p.tour.i,1);assert.equal(p.tour.fights,1);
  assert.equal(log(p,legs,{...r,winner:1}).beaten.length,0);assert.equal(p.records.streak,0);assert.equal(p.tour.fights,2);
});
test('the records summary and sheet read career stats without changing the save',()=>{
  const empty=R.fresh(),wasEmpty=structuredClone(empty),s0=summary(empty);
  assert.equal(s0.rank,0);assert.equal(s0.fights,0);assert.equal(s0.winRate,null);assert.equal(s0.fastest,null);assert.equal(s0.hardest,null);
  assert.equal(s0.sectorsCleared,0);assert.equal(s0.sector.title,'The Shallows');assert.deepEqual(s0.sector.scores,[]);
  const h0=recordsSheet(empty,cards);
  assert.match(h0,/Ensign/);assert.match(h0,/Captain[\s\S]*?\+1 slot/);assert.match(h0,/Vice Admiral[\s\S]*?\+1 slot/);
  assert.equal((h0.match(/\+1 slot/g)??[]).length,2);
  assert.match(h0,/No battles fought in this sector yet\./);
  assert.doesNotMatch(h0,/undefined|NaN/);
  assert.deepEqual(empty,wasEmpty);

  const g=player(10);g.xp=1450;g.maps=1;
  g.records={fights:12,wins:9,kills:31,streak:2,run:1,fast:18.4,hit:412.4};
  g.tour={i:1,from:7,fights:4,kills:1,fallen:1,score:{rail:510,cruiser:840.2,fighters:190,flagship:420,ghost:99}};
  const was=structuredClone(g),s=summary(g);
  assert.equal(s.rank,4);assert.equal(s.hullBonus,20);assert.equal(s.extraSlots,1);
  assert.equal(s.winRate,75);assert.equal(s.bestStreak,2);assert.equal(s.hardest,412);assert.equal(s.sectorsCleared,1);
  assert.equal(s.sector.title,'Ember Gate');
  assert.deepEqual(s.sector.scores.map(([k])=>k),['cruiser','rail','flagship','fighters','ghost']);
  const html=recordsSheet(g,cards);
  const shown=[...html.matchAll(/<li data-kind="(\w+)"/g)].map(m=>m[1]);
  assert.deepEqual(shown,['cruiser','rail','flagship','fighters']);
  assert.match(html,/75% win rate/);assert.match(html,/18\.4 s/);assert.match(html,/412/);assert.match(html,/Flagship slots <b>3<\/b>/);
  assert.match(html,/1<\/b>ship destroyed/);assert.match(html,/1<\/b>ship lost/);
  assert.doesNotMatch(html,/undefined|NaN/);
  assert.deepEqual(g,was);

  // Entering a new sector before fighting there resets the sector breakdown view cleanly.
  g.battle=g.best=2*legs;g.maps=2;g.xp=7200;
  const s2=summary(g),h2=recordsSheet(g,cards);
  assert.equal(s2.rank,ranks.length-1);assert.equal(s2.extraSlots,2);assert.equal(s2.sectorsCleared,2);
  assert.equal(s2.sector.title,'Jade Reach');assert.equal(s2.sector.fights,0);assert.deepEqual(s2.sector.scores,[]);
  assert.match(h2,/Grand Admiral/);assert.match(h2,/Flagship slots <b>4<\/b>/);assert.match(h2,/No battles fought in this sector yet\./);
});
test('every gamble keeps its word',()=>{
  W.events.forEach((e,event)=>e.options.forEach((o,i)=>{
    for(const rng of [()=>0,()=>.999]){
      const g=player(5);g.scrap=60;M.realm(g).stop={kind:'event',event};
      const seat=R.give(g,'cruiser',1);R.place(g,seat.id,'front',R.firstSeat(g,'cruiser')?.i??0);
      const d=W.choose(g,i,rng);assert.ok(d&&d.say&&!/undefined|NaN/.test(JSON.stringify(d)),e.title);
      assert.ok(o.odds?o.good&&o.bad:o.sure(g),e.title);R.mend(g);R.fleet(g);
    }
  }));
});
test('a save from before there were seven steps goes on in the same sector',()=>{
  for(const [was,now] of [[0,0],[3,5],[4,6],[5,7],[9,13],[12,17]]){
    const g=R.fresh();delete g.steps;g.battle=g.best=was;R.mend(g);assert.equal(g.battle,now);assert.equal(isBoss(now),was%5===4);assert.equal(M.realm(g).i,Math.floor(now/legs));assert.ok(M.open(g.map).length);
  }
});
test('a trap finds a ship also when all are taken home, and no gamble breaks the fleet',()=>{
  for(let k=0;k<60;k++){
    const g=R.fresh();g.battle=g.best=9;g.cards=[];const ship=(kind,row,i)=>{const c=R.give(g,kind);if(row)R.place(g,c.id,row,i);return c;};
    ship('battleship','front',1);ship('battleship','front',2);R.fit(g,R.give(g,'brain').id,g.front[1]);const spare=ship('cruiser');
    const at=t=>{M.realm(g).stop={kind:'event',event:W.events.findIndex(e=>e.title===t)};};
    at('Mad engineer');W.choose(g,0,k%2?()=>0:()=>.999);assert.ok(g.cards.some(c=>c.kind==='brain'&&c.level===1));assert.ok(R.used(g)<=R.command(g));
    for(const row of ['front','back'])g[row].forEach((s,i)=>s&&R.lift(g,row,i));
    const had=g.cards.filter(c=>c.hurt).length;at('Minefield');W.choose(g,0,()=>.999);assert.equal(g.cards.filter(c=>c.hurt).length,had+1);
  }
});

test('a ship at rest keeps its heading, corrects it now and then, and never keeps step with another',()=>{
  const owns=[.12,.47,.81];
  for(const own of owns)for(const hurt of [0,.5,1,2]){
    let was=idle(own,0,hurt),burns=0,moving=0,lit=false;
    for(let t=0;t<240;t+=1/30){
      const now=idle(own,t,hurt);
      assert.ok(Object.values(now).every(Number.isFinite));
      assert.ok(Math.abs(now.yaw)<=most.yaw&&Math.abs(now.lift)<=most.lift&&Math.abs(now.guns)<=most.guns);
      const rate=Math.abs(now.yaw-was.yaw)*30;assert.ok(rate<.08,'no jerk');if(rate>.002)moving++;
      const on=Math.abs(now.turn)>.05;if(on&&!lit)burns++;lit=on;was=now;
    }
    if(hurt<2){assert.ok(moving/7200<.12,'it lies still for most of the time');assert.ok(burns>=6&&burns<=28,`${burns} puffs`);}
    else assert.equal(burns,0);
  }
  const apart=[];for(let t=0;t<60;t+=.5)apart.push(Math.abs(idle(owns[0],t).lift-idle(owns[1],t).lift));
  assert.ok(Math.max(...apart)>most.lift*.6);
});

test('damage parts a hull more the worse it is, and mending puts every part back',()=>{
  assert.deepEqual([0,undefined,.125,.25,.35,.5].map(gradeOf),[0,0,1,2,2,3]);
  const nose=[.3,.02,0],p=new Vector3();
  for(const rank of [1,2,3])for(const family of [0,1,2])for(let nr=0;nr<looks;nr++){
    const [light,cracked,wreck]=[1,2,3].map(grade=>rend({rank,family,grade,nr,dent:nr}));
    const parts=k=>new Set(k.cells).size,opened=k=>[0,1,2,3].filter(i=>k.open.some((bits,z)=>z%4===0&&bits>>i&1)).length;
    assert.equal(parts(light),1);assert.ok(light.open.every(bits=>!bits));
    assert.ok(opened(cracked)>=1&&opened(cracked)<=2,'two or three sections');assert.ok(opened(wreck)>=3);
    assert.ok(wreck.longer>cracked.longer*2&&wreck.longer<.4,'in a cluster');
    // Bent a little, never like a banana, and the stern looks straight aft.
    for(const k of [light,cracked,wreck]){
      assert.ok(k.strain<.35);assert.ok(Math.abs(k.q[0].w)>.9999);
      for(const [x,y,z] of [nose,[-.48,0,.05],[0,.05,-.06]]){strained({strain:k.strain,dent:k.dent,rend:k},x,y,z,p);assert.ok(p.distanceTo(new Vector3(x,y,z))<.3);}
      // Parts on both sides of an open cut know of it.
      for(let i=0;i<16;i++)if(k.cells[i]!==k.cells[i+4])assert.ok(k.open[i]&k.open[i+4]&1<<(i>>2));
      const home=between(k,rend({rank,family,grade:0,dent:k.dent}),1);
      assert.ok(home.strain===0&&home.char===0&&home.ember===0&&home.apart===0&&home.open.every(bits=>!bits)&&home.at.every(a=>a.length()<1e-9)&&home.q.every(q=>Math.abs(q.w)>.999999));
    }
  }
});

test('the first screen comes without the 3D engine',async()=>{
  const {readFile}=await import('node:fs/promises'),seen=new Set(),heavy=[];
  async function follow(url){
    if(seen.has(url.href))return;seen.add(url.href);
    for(const [,from] of (await readFile(url,'utf8')).matchAll(/^import [^(]*?from '([^']+)'/gm)){if(from[0]!=='.')heavy.push(url.pathname+' takes '+from);else await follow(new URL(from,url));}
  }
  await follow(new URL('../src/fleet/game.js',import.meta.url));
  assert.ok(seen.size>8);assert.deepEqual(heavy,[]);
});

test('scrap always has something to buy, and nothing sells for what it cost',()=>{
  const g=player(12);g.scrap=1e9;
  // More command, dearer every time, until the largest ship fits everywhere.
  let last=0,n=0;const was=R.command(g);
  while(R.starPrice(g)<Infinity){const p=R.starPrice(g),s=g.scrap;assert.ok(p>last);assert.ok(R.buyStar(g));assert.equal(g.scrap,s-p);last=p;n++;}
  assert.equal(R.command(g),was+n);assert.equal(R.command(g),R.fullBoard(g));assert.ok(!R.buyStar(g));
  const poor=R.fresh();assert.ok(!R.buyStar(poor)&&!R.build(poor,'cruiser'));assert.equal(poor.extra,undefined);assert.equal(poor.cards.length,1);
  // Cards go up for ever, and every level gives something and costs more.
  for(const kind of Object.keys(cards)){if(kind==='flagship')continue;
    const c=R.give(g,kind);let p=0;
    for(let l=1;l<40&&R.price(g,c)<Infinity;l++){assert.ok(R.price(g,c)>p,`${kind} ${l}`);p=R.price(g,c);
      assert.ok(R.worth(c)<W.cost(kind,l)*.9||R.worth(c)<=R.hulk,`a ${kind} of level ${l} is not worth buying to scrap`);
      assert.ok(R.upgrade(g,c));}
    assert.ok(c.level===40||done(kind,c.level),`${kind} stopped at ${c.level}`);
  }
  for(let b=0;b<120;b+=7){g.best=b;for(const kind of Object.keys(cards))if(kind!=='flagship'){const p=R.buildPrice(g,kind),level=R.buildLevel(g);assert.ok(R.worth({kind,level})<p&&W.offer({kind,level})<p&&W.cost(kind,level)<p);}}
});
test('two alike become one, a level above the better',()=>{
  const g=R.fresh();g.cards=[];g.best=30;g.scrap=0;
  const a=R.give(g,'cruiser',4),b=R.give(g,'cruiser',4),c=R.give(g,'cruiser',2),d=R.give(g,'rail',3);a.hurt=.6;a.fix=9;
  g.front[0]={id:a.id,modules:[d.id]};
  assert.equal(R.mergePrice(g,a,b),0);assert.ok(R.mergePrice(g,a,c)>0&&R.mergePrice(g,a,c)<R.price(g,a));assert.equal(R.mergePrice(g,a,c),R.mergePrice(g,c,a));
  assert.equal(R.twin(g,a),b);assert.equal(R.twin(g,d),undefined);
  assert.deepEqual(R.pairs(g).map(p=>[p.c.id,p.x.id,p.price]),[[a.id,b.id,0]],'what is on board keeps its place');
  assert.ok(R.merge(g,a,b));assert.equal(a.level,5);assert.ok(!a.hurt&&!a.fix,'as whole as the better');assert.equal(g.front[0].modules[0],d.id);assert.ok(!g.cards.includes(b));
  assert.ok(!R.merge(g,a,c),'a lesser one costs');assert.ok(g.cards.includes(c));
  g.scrap=R.mergePrice(g,a,c);assert.ok(R.merge(g,a,c));assert.equal(g.scrap,0);assert.equal(a.level,6);assert.equal(R.pairs(g).length,0);
  // A hand full of cards comes to an end, and no card is ever used twice.
  for(let i=0;i<60;i++)R.give(g,['cruiser','rail','shield','medic'][i%4],1+i%3);
  for(let i=0;i<9;i++){const l=R.pairs(g),ids=l.flatMap(p=>[p.c.id,p.x.id]);assert.equal(new Set(ids).size,ids.length);for(const {c,x,price} of l)if(!price)R.merge(g,c,x);}
  assert.ok(R.pairs(g).every(p=>p.price));R.mend(g);assert.equal(R.card(g,a.id),a);
});
test('other cards can be picked from, for more each time',()=>{
  for(const n of [2,3,6,20,48])for(const kind of ['fight','boss']){
    const g=player(n);g.scrap=1e6;g.gifts=R.rewards(g,n,{kind,won:n});
    for(const step of [0,1]){let p=0;if(step)g.gifts.picks.shift();
      for(let i=0;i<4;i++){const had=[...g.gifts.picks[0]],left=g.gifts.picks.length,cost=R.redrawPrice(g),s=g.scrap;assert.ok(cost>p);p=cost;assert.ok(R.redraw(g));
        assert.equal(g.scrap,s-cost);assert.equal(g.gifts.picks.length,left);const now=g.gifts.picks[0];assert.equal(new Set(now).size,3);
        assert.ok(now.every(k=>(cards[k].type==='module')===!!step));assert.ok(now.some(k=>!had.includes(k)),`${n} ${kind}`);}
    }
    g.scrap=0;assert.ok(!R.redraw(g));
  }
  // A reward saved before this still opens.
  const g=player(9);g.gifts={level:2,picks:[['cruiser','medic','fighters'],['rail','ion','flak']]};R.mend(g);g.scrap=1e4;assert.ok(R.redraw(g));
});

// What Tobias had against Ash widow II: fighters of level 10 showed 53 % and those of level 6 showed 55 %.
const admiral=(fighters,armour=7)=>{
  const s=(slot,kind,level,...m)=>({kind,level,hurt:0,slot,modules:m.map(([kind,level])=>({kind,level}))});
  return {family:0,hull:1.3,flag:s(0,'flagship',5,['armour',5],['driver',8],['cloak',7],['driver',8]),
    front:[s(0,'battleship',7,['brain',2],['armour',armour],['cloak',7]),s(1,'battleship',10,['arc',8],['rail',8],['swarm',8]),s(2,'battleship',11,['shield',10],['prism',8],['swarm',8]),{...s(3,'battleship',9,['hangar',8],['torpedo',8],['prism',8]),hurt:.25}],
    back:[{...s(0,'battleship',8,['brain',2],['loader',8],['driver',8]),hurt:.25},s(1,'medic',11,['repair',8]),s(2,'battleship',8,['loader',8],['brain',2],['driver',8])],
    wings:[s(0,'bombers',9),s(1,'fighters',fighters)]};
};
test('a better card does not lose by chance, and the same fleet always has the same odds',()=>{
  for(const level of [12.08]){
    const foe=enemyFleet(51,level,{kind:'elite',of:1}),at=l=>wins(admiral(l),foe,0,800),list=[6,10,14].map(at);
    assert.equal(wins(admiral(6),foe,0,300)+wins(admiral(6),foe,300,800),list[0],'however the battles are shared out');
    // Eight battles are a percent.
    for(let i=1;i<list.length;i++)assert.ok(list[i]>=list[i-1]-2,`fighters won ${list} of 800`);
  }
});
test('the luck of a shot belongs to its weapon, whatever else is on board',()=>{
  const foe=enemyFleet(51,12.2,{kind:'elite',of:1}),shots=l=>fight(admiral(l),foe,{log:true,rng:dice(7)}).events.filter(e=>e.t<4&&e.arm.module).map(e=>[e.u.side,e.u.row,e.u.n,e.kind,e.t.toFixed(3)].join(' '));
  assert.deepEqual(shots(6),shots(10));assert.ok(shots(6).length>8);
  // The battles behind the odds are neither luckier nor unluckier than real ones.
  const a=enemyFleet(9,4),b=enemyFleet(10,3.7,{kind:'fight',of:2});let n=0;for(let i=0;i<1200;i++)n+=fight(a,b).winner===0;
  const p=odds(a,b,1200);assert.ok(Math.abs(n/1200-p)<.08,`${n/1200} against ${p}`);
});
test('when a better card does not help, the battles say why',()=>{
  const foe=enemyFleet(51,12.2,{kind:'elite',of:1}),them=muster(foe,1),look=(fleet,foe)=>{const fates={};wins(fleet,foe,0,300,fates);return {units:muster(fleet,0),fates};};
  const c=catches(look(admiral(6),foe),look(admiral(10),foe),them);
  assert.equal(c.kind,'flak');assert.equal(c.u.kind,'fighters');assert.ok(c.after>=10&&c.after<=15,`${c.after} s`);
  // More armour on the cruiser, and the lance turns to the battleship beside it.
  const wall=enemyFleet(24,6.4,{kind:'fight',of:3}),mine=level=>{const f={...enemyFleet(23,6,{kind:'boss',of:0}),family:0};f.front[0].modules[0].level=level;return f;};
  const was=look(mine(6),wall),now=look(mine(10),wall),d=catches(was,now,muster(wall,1));
  assert.equal(d?.kind,'lance');assert.equal(d.u.kind,'battleship');
  assert.equal(doomed({n:300,fell:300,at:300*30,flak:300}),null);assert.ok(now.fates[place(d.u)]);
});

// Tobias wanted modules for fighters and bombers, some of the usual ones and a few of their own.
const winged=(...wings)=>({family:0,hull:1,flag:{kind:'flagship',level:4,hurt:0,slot:0,modules:[]},front:[1,2].map(slot=>({kind:'cruiser',level:4,hurt:0,slot,modules:[]})),back:[],
  wings:wings.map(([kind,...m],slot)=>({kind,level:4,hurt:0,slot,modules:m.map(kind=>({kind,level:4}))}))});
const versus=(row='rail')=>({family:1,hull:1,flag:{kind:'flagship',level:4,hurt:0,slot:0,modules:[]},front:[1,2].map(slot=>({kind:'battleship',level:4,hurt:0,slot,modules:[{kind:row,level:4}]})),back:[],wings:[]});
test('a module goes where it suits, and stays there when the card is changed',()=>{
  const g=R.fresh();g.cards=[];g.xp=1e4;const add=(kind,level=1)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id;};
  g.front=[null,{id:add('cruiser'),modules:[]},null,null];g.wings=[{id:add('fighters'),modules:[]},{id:add('bombers'),modules:[]}];
  const [f,b]=g.wings,s=g.front[1],on=kind=>[f,b,s,g.flag].map(x=>+R.room(g,x,kind)).join('');
  for(const kind of ['armour','engines','loader','cloak'])assert.equal(on(kind),'1111',kind);
  for(const kind of ['rail','shield','flak','repair','torpedo','hangar','brain','gravity'])assert.equal(on(kind),'0011',kind);
  assert.deepEqual(['decoys','seekers','busters'].map(on),['1100','1000','0100']);
  assert.equal(R.sockets(g,f),1);assert.equal(R.sockets(g,b),2);
  // Bombers give their place to fighters: a module of theirs goes back to the hand.
  const busters=add('busters'),decoys=add('decoys'),next=add('fighters',3);R.fit(g,busters,b);R.fit(g,decoys,b);assert.deepEqual(b.modules,[busters,decoys]);
  R.trade?.(g,next,'wings',1);assert.deepEqual(g.wings[1].modules,[decoys]);assert.ok(R.hand(g).some(c=>c.id===busters));
  // A save with a module in the wrong place opens, and the module is in the hand.
  const rail=add('rail');g.wings[0].modules=[rail];g.front[1].modules=[busters];R.mend(g);assert.deepEqual([g.wings[0].modules,g.front[1].modules],[[],[]]);assert.ok([rail,busters].every(id=>R.hand(g).some(c=>c.id===id)));
});
test('modules made for a kind of wing are offered to those who have one',()=>{
  const seen=wings=>{const got=new Set();for(let i=0;i<300;i++){const g=R.fresh();g.cards=[...g.cards.filter(c=>cards[c.kind].type!=='wing'),...wings.map((kind,i)=>({id:900+i,kind,level:1}))];g.seen={brain:1,cloak:1,decoys:1};for(const k of R.rewards(g,12).picks[1])got.add(k);}return ['decoys','seekers','busters'].filter(k=>got.has(k));};
  assert.deepEqual(seen([]),[]);assert.deepEqual(seen(['fighters']),['decoys','seekers']);assert.deepEqual(seen(['bombers']),['decoys','busters']);
});
test('decoys take the first shots, a cloaked wing is not a target and bombs tear off more',()=>{
  const run=(a,b,f)=>{for(let i=0;i<30;i++)f(fight(a,b,{log:true,rng:dice(i)}));};
  let fooled=0;
  run(winged(['fighters','decoys']),versus('flak'),r=>{
    const u=r.units.find(u=>u.wing),on=r.events.filter(e=>e.to===u),marks=r.marks.filter(m=>m.u===u);
    const n=marks.filter(m=>m.decoy).length;fooled+=n;assert.ok(n<=u.decoys+n&&n+u.decoys===Math.round(12*1.9));
    const first=marks.filter(m=>m.dmg)[0];if(first)assert.ok(marks.filter(m=>m.decoy).every(m=>m.t<=first.t+1e-9),'hurt before the decoys were gone');
    assert.equal(on.filter(e=>e.decoy&&e.dealt).length,0);
  });
  assert.ok(fooled>200);
  let hidden=0;
  run(winged(['bombers','cloak']),versus('flak'),r=>{
    const u=r.units.find(u=>u.wing),away=t=>u.cloaks.some(c=>t>c.from+1e-6&&t<c.until-1e-6);assert.ok(u.cloaks.length);
    for(const e of r.events)if(e.to===u)assert.ok(!away(e.t),`shot at while hidden at ${e.t}`);
    for(const e of r.events)if(e.u===u)assert.ok(!away(e.t),`fires while hidden at ${e.t}`);
    hidden+=u.cloaks.length;
  });
  assert.ok(hidden>40);
  const did=(...m)=>{let n=0;run(winged(['bombers',...m]),versus(),r=>{n+=(r.score?.[0]??r.sides[0].score??{}).busters??0;for(const e of r.events)if(e.dealt)assert.ok(Number.isFinite(e.dealt));});return n;};
  assert.ok(did('busters')>0);assert.equal(did(),0);
  // Missiles from fighters go past shields, at ships.
  let away=0;run(winged(['fighters','seekers']),versus('shield'),r=>{for(const e of r.events)if(e.arm.module==='seekers'){away++;assert.ok(!e.to.wing);assert.equal(e.kind,'missile');}});assert.ok(away>60);
});
test('fighters are worth their place and their level in every sector',()=>{
  const gain=n=>{const foe=enemyFleet(n),L=foe.flag.level,base=(k,wings)=>{const f=winged(...wings);for(const u of [f.flag,...f.front,...f.wings]){u.level=k*L;for(const m of u.modules)m.level=k*L;}return f;};
    let a=.3,b=12;for(let i=0;i<9;i++){const k=Math.sqrt(a*b);if(odds(base(k,[]),foe,100)>.45)b=k;else a=k;}const k=Math.sqrt(a*b);
    return {none:odds(base(k,[]),foe,400),with:odds(base(k,[['fighters']]),foe,400)};};
  for(const n of [10,24,38]){const {none,with:w}=gain(n);assert.ok(w>none+.02,`battle ${n}: ${none} without, ${w} with`);}
});
test('the picture hides a cloaked wing and lets go of a flare for every shot that is fooled',()=>{
  for(let i=0;i<6;i++){
    const r=fight(winged(['fighters','decoys'],['bombers','cloak','busters']),versus('flak'),{log:true,rng:dice(i)}),w=stage(r);
    for(const u of w.fighters){
      if(u.unit.kind==='bombers'){assert.ok(u.veils.length||u.die<u.arrive+4);for(const v of u.veils)assert.ok(v.until<=u.die&&v.from>=u.arrive&&v.from<v.until);}else assert.ok(!u.veils);
    }
    assert.ok(w.flares.length);for(const e of w.flares){assert.ok(e.miss.length()>1);assert.equal(e.target.unit.kind,'fighters');assert.ok(e.source.decoy);}
  }
});
test('what the review of the wing modules found stays mended',()=>{
  // A level that gives no more is the last one.
  for(const kind of Object.keys(cards))if(cards[kind].type==='module')for(let l=1;l<30;l++)if(done(kind,l)){assert.ok(amount(kind,l+9)<=amount(kind,l),`${kind} ${l}`);break;}
  // Nothing that is promised is pushed out by the decoys.
  for(let k=0;k<200;k++)for(const kind of ['fight','elite','boss']){const g=R.fresh();g.cards.push({id:77,kind:'fighters',level:1});g.seen={};const m=R.rewards(g,7,{kind}).picks[1];assert.ok(['brain','cloak','decoys'].every(k=>m.includes(k)),`${kind} ${m}`);
    assert.ok(R.rewards({...g,seen:{}},3,{kind,won:4}).picks[1].includes('brain'));}
  // A fleet that is elsewhere follows the same rules.
  const g=R.fresh();const add=(kind)=>{const c={id:++g.uid,kind,level:1};g.cards.push(c);return c.id;},b=add('bombers'),s=add('seekers'),d=add('decoys'),x=add('busters');
  g.post=0;g.posts=[null,{flag:[x],front:[null,null,null,null],back:[null,null,null],wings:[{id:b,modules:[s,d]},null]}];R.mend(g);
  assert.deepEqual([g.posts[1].wings[0].modules,g.posts[1].flag],[[d],[]]);assert.ok([s,x].every(id=>R.hand(g).some(c=>c.id===id)));
  // A hangar helps the bomb and not what it tears off.
  const f=winged(['bombers','busters']);f.flag.modules=[{kind:'hangar',level:4}];
  for(let i=0;i<9;i++){const r=fight(f,versus(),{log:true,rng:dice(i)}),plus=66.5/166.5;assert.ok((r.team[0].hangar??0)<=(r.score[0].bombers??0)*plus*1.03+1,`${r.team[0].hangar} of ${r.score[0].bombers}`);}
});

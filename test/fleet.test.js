import {rend,between} from '../src/rend.js';
import {gradeOf,looks} from '../src/fleet/cards.js';
import {strained} from '../src/strain.js';
import {Vector3} from 'three';
import {idle,most} from '../src/fleet/idle.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,surely,eased,odds,wins,muster,strength,linked,near,dice,breaking,breakOf,matchups,doomed,catches,place} from '../src/fleet/combat.js';
import {cards,done,amount,fill,foes,enemyFleet,opening,upgradeCost,suits} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';
import {watch} from '../src/fleet/watch.js';
import * as D from '../src/fleet/daily.js';
import {bosses,deeds} from '../src/fleet/bosses.js';
import {dossier} from '../src/fleet/chief.js';
import {grounds,groundOf} from '../src/fleet/sites.js';
import {stage,openAt,firstTear} from '../src/fleet/stage.js';
import {timeEnd,course,onHull} from '../src/world.js';
import {charge,hindsight,lastCall,leaveAt,mendable,stand,told} from '../src/fleet/hindsight.js';
import {lessons,movesOf,turns} from '../src/fleet/lesson.js';
import {demo} from '../src/fleet/demo.js';
import {catalogue,collection,facts,specimen} from '../src/fleet/codex.js';
import {kinds} from '../src/fleet/workshop.js';
import {strainAt,bending} from '../src/strain.js';
import {sectors,sector,acts,plain,legs,isBoss,ranks,rankOf,sizeAt,fame,earned,log,summary} from '../src/fleet/career.js';
import {recordsSheet} from '../src/fleet/journey.js';

// A deck as a player would have it before battle n, with a hand on the board.
function player(n){
  const g=R.fresh();
  for(let i=0;i<n;i++){const w=R.rewards(g,i);for(const l of w.picks){const x=l[Math.floor(Math.random()*l.length)];if(x.kind)R.give(g,x.kind,x.level,x.mods);else R.give(g,x,w.level);}g.battle=g.best=i+1;}
  R.deal(g);R.auto(g);
  for(const c of R.kit(g)){const s=R.onBoard(g,c.kind).find(s=>R.pays(g,c,s));if(s)R.fit(g,c.id,s);}
  return g;
}
// Every ship is in one place, and every module in one ship or loose.
function sound(g){
  const ids=g.cards.filter(c=>c.modules&&!c.down).map(c=>c.id).sort((a,b)=>a-b);
  assert.deepEqual([...g.hand,...g.pile,...g.rest].sort((a,b)=>a-b),ids,'every ship is in the hand, the pile or at rest');
  const mods=[...g.flag.modules,...g.cards.flatMap(c=>c.modules??[]),...R.loose(g).map(c=>c.id)];
  assert.equal(new Set(mods).size,mods.length);assert.equal(mods.length,g.cards.filter(c=>!c.modules).length);
  assert.ok(R.all(g).every(s=>g.hand.includes(s.id)&&s.modules===R.card(g,s.id).modules),'what is on the board is from the hand');
  const text=JSON.stringify(g),was=JSON.parse(text),now=JSON.parse(JSON.stringify(R.mend(JSON.parse(text))));
  for(const k of new Set([...Object.keys(was),...Object.keys(now)]))assert.deepEqual(now[k],was[k],`what is saved is what comes back: ${k}`);
}
// A ship of a given kind in the hand and on the board.
const put=(g,kind,row,i,level=1,mods=[])=>{const c=R.give(g,kind,level);g.pile=g.pile.filter(id=>id!==c.id);g.hand.push(c.id);R.place(g,c.id,row,i);for(const k of mods)R.fit(g,dealt(g,k,level).id,g[row][i]);return c;};
// A module card that was dealt for this battle. What is on board already stays dealt.
const dealt=(g,kind,level=1)=>{const m=R.give(g,kind,level),kit=g.kit??[],on=kit.filter(id=>R.holder(g,id));g.kit=[...on,m.id,...kit.filter(id=>!on.includes(id))].slice(0,R.kitSize(g));return m;};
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
// The very first battle, in a new game: the ships of the hand in the places given.
const opened=(pic,admiral,l)=>{
  const g=R.fresh({admiral});g.route=[pic,2,4,5];M.realm(g);
  if(l==='auto')R.auto(g,false);
  else for(const [kind,row,i] of l){const c=g.hand.map(id=>R.card(g,id)).find(c=>c.kind===kind&&!R.all(g).some(s=>s.id===c.id));R.place(g,c.id,row,i);}
  return g;
};
test('in the first battle every ship shows in the chance, and the hand decides it',()=>{
  const at=(pic,who,l,n=300)=>{const g=opened(pic,who,l);return odds(R.fleet(g),R.enemy(g),n);},C=['cruiser','front',1],d=['destroyer','front',2];
  for(const pic of acts[0]){
    const one=at(pic,'home',[C]),two=at(pic,'home',[C,d]),wing=at(pic,'home',[C,['fighters','wings',0]]),all=at(pic,'home','auto');
    assert.ok(one>.22&&one<.5,`one ship ${one}`);assert.ok(two>one+.12&&two<.8,`two ${two}`);assert.ok(all>two+.15&&all>.93,`the hand ${all}`);
    // Their flak: a wing does less here than a ship for the same command.
    assert.ok(wing<two-.05,`a wing ${wing}`);
  }
  for(const who of ['deck','iron','shadow'])assert.ok(at(0,who,'auto',200)>.9,who);
  // Nobody wins it as good as surely with the first small thing that is put down.
  for(const [who,...x] of [['home','destroyer','front',1],['deck','bombers','wings',0],['deck','fighters','wings',0],['shadow','cruiser','front',1]])assert.ok(at(0,who,[x],120)<.55,x[0]);
});
test('the first battle is always won and costs nothing, and the next ones are as they were',()=>{
  for(const [who,...x] of [['home','fighters','wings',0],['home','destroyer','back',2],['deck','bombers','wings',1],['home','cruiser','front',1]])for(let k=0;k<6;k++){
    const g=opened(k%2?0:6,who,[x]),mine=R.fleet(g),foe=R.enemy(g),seed=i=>k*1000+i,first=fight(mine,foe,{log:true,seed:seed(0)}),r=surely(mine,foe,first,seed);
    assert.equal(r.winner,0,x[0]);if(!first.winner)assert.equal(r,first);
    const was=JSON.stringify(g.cards),worn=R.fallen(g,r.units);assert.deepEqual([worn.gone,worn.saved],[[],null]);assert.equal(JSON.stringify(g.cards),was);assert.equal(R.hurts(g).length,0);assert.equal(R.down(g).length,0);assert.ok(R.open(g));
    if(r.units.some(u=>!u.side&&u.hp<=0))assert.ok(worn.free);
    // A page that is loaded again fights the same battle, and nobody was lost in it.
    const same=fight(mine,r.ease?eased(foe):foe,{log:true,seed:r.seed});assert.equal(same.winner,0);assert.equal(same.t,r.t);
    assert.ok(r.sides.every(l=>l[0].max>0));assert.ok(log(g,0,r).whole);
  }
  // However unlucky: a lone destroyer behind an empty front never got through on these days.
  for(const daily of ['2034-09-03','2029-12-21']){
    const g=R.fresh({daily}),m=M.realm(g);R.place(g,g.hand.find(id=>R.card(g,id).kind==='destroyer'),'back',1);
    const mine=R.fleet(g),foe=R.enemy(g),seed=i=>Math.floor(D.luck(g,'battle',m.i,m.turn,m.aim.to,g.run.fights,i)()*2**32),r=surely(mine,foe,fight(mine,foe,{log:true,seed:seed(0)}),seed);
    assert.equal(r.winner,0,daily);assert.ok(r.ease);assert.ok(r.sides[1][0].max>1);
  }
  for(let k=0;k<200;k++){const g=opened(0,['home','deck'][k%2],[['fighters','wings',0]]);assert.equal(fight(R.fleet(g),eased(R.enemy(g)),{rng:dice(k)}).winner,0);}
  // What stands at step 0 later in the war, as a system the boss took back, is the light patrol it was.
  assert.equal(enemyFleet(0).front[0].kind,'destroyer');assert.equal(enemyFleet(0).hull,.3);
  const g=opened(0,'home',[['cruiser','front',1]]);assert.equal(M.target(g).opens,true);assert.equal(R.enemy(g).front[0].kind,'cruiser');
  // Also in a game that was begun before, and not once the first battle is over.
  const old=opened(0,'home',[]),f=M.target(old);delete f.opens;f.level=.03;assert.equal(R.enemy(R.mend(JSON.parse(JSON.stringify(old)))).flag.level,opening.level);
  const later=opened(0,'home',[]),i=later.map.aim.to;later.battle=1;later.map.cells[i].guard={n:0,kind:'fight',of:0,pic:0,plain:true};later.map.aim={to:i};assert.ok(!M.target(later).opens);assert.equal(R.enemy(later).front[0].kind,'destroyer');
});
test('the odds follow the fleet',()=>{
  // One hand can be a good one, so it is asked of twenty.
  let later=0;for(let i=0;i<20;i++){const weak=player(0);weak.battle=4;later+=odds(R.fleet(weak),enemyFleet(5),40)/20;}
  assert.ok(later<.92,`${later}`);
});
test('a battle offers three different ships, and now and then a module as well',()=>{
  for(let n=0;n<40;n++)for(const kind of ['fight','elite','boss']){
    const g=R.fresh(),{picks,level}=R.rewards(g,n,{kind}),[ships,mods]=picks;
    assert.equal(ships.length,3);assert.equal(new Set(ships.map(o=>o.kind)).size,3);
    for(const o of ships){assert.ok(cards[o.kind].type!=='module');assert.equal(o.level,level);assert.ok(o.mods.length<=(cards[o.kind].slots??0)&&new Set(o.mods).size===o.mods.length);for(const m of o.mods)assert.ok(cards[m].type==='module');}
    assert.equal(!!mods,kind!=='fight'||n%3===1);
    if(mods){assert.equal(new Set(mods).size,3);assert.ok(mods.every(k=>cards[k].type==='module'));}
    // Whatever is taken is whole, and the next one to be drawn.
    const o=ships[1],c=R.give(g,o.kind,o.level,o.mods);assert.deepEqual(c.modules,[]);assert.deepEqual(R.loose(g).slice(-o.mods.length||99).map(c=>c.kind),o.mods,'its modules are cards of their own');sound(g);R.deal(g);assert.ok(g.hand.includes(c.id));
  }
  const g=player(5);g.gifts=R.rewards(g,4);const had=g.scrap,n=g.cards.length;assert.ok(R.pass(g)>0);assert.ok(g.scrap>had);assert.equal(g.cards.length,n,'to take none is a choice');
  assert.ok(foes.length===sectors.length&&foes.every(f=>f.fights.length===6&&f.elites.length===3&&f.boss));
});
test('the wait for the next module pick is what the rewards say',()=>{
  // As game.js counts: the wins include the one that is just being paid for.
  for(let wins=1;wins<12;wins++){const g=R.fresh();g.run.wins=wins;const k=R.moduleIn(g);
    for(let i=1;i<=k;i++)assert.equal(R.rewards(g,9,{kind:'fight',won:wins+i-1}).picks.length,i===k?2:1,`${wins} wins, ${i} of ${k}`);
    for(const kind of ['elite','boss'])assert.equal(R.rewards(g,9,{kind,won:wins}).picks.length,2);}
});
test('a broken save is mended',()=>{
  const g=player(5);sound(g);
  const ship=()=>g.hand.filter(id=>cards[R.card(g,id).kind].type==='ship');while(ship().length<2)R.deal(g);
  const [a,b]=ship(),away=g.pile[0]??g.rest[0];g.pin=999;
  g.wings[0]={id:away,modules:[]};g.front[3]={id:a};g.back[2]={id:a};g.front[0]={id:999};g.pile.push(b,b,998);g.flag.modules.push(a,997);delete g.rest;
  R.mend(g);sound(g);assert.equal(g.pin,undefined);assert.equal(R.all(g).filter(s=>s.id===a).length,1);assert.ok(!R.all(g).some(s=>s.id===away));
  fight(R.fleet(g),R.enemy(g));
});
test('all of the deck is shuffled for every hand, and a new ship is in the next one',()=>{
  const g=player(6);g.maps=0;const n=R.deck(g).length,seen=new Map();assert.ok(n>10);
  for(let k=0;k<400;k++){R.deal(g);assert.equal(g.hand.length,5);assert.equal(g.pile.length,n-5);assert.ok(!g.rest.length);for(const id of g.hand)seen.set(id,(seen.get(id)??0)+1);}
  // Everybody comes about as often: five in n, give or take.
  assert.equal(seen.size,n);for(const [,k] of seen)assert.ok(Math.abs(k-2000/n)<75,`${k} of ${2000/n}`);
  for(let k=0;k<20;k++){const c=R.give(g,'destroyer');R.deal(g);assert.ok(g.hand.includes(c.id));}
  g.maps=1;R.deal(g);assert.equal(g.hand.length,6,'the first boss gives room for one more');sound(g);
});
test('the deck is open from the end of a battle until it is shuffled',()=>{
  const g=player(4);R.deal(g);R.auto(g);assert.ok(!R.open(g));
  R.fallen(g,[]);assert.ok(R.open(g));R.mend(g);assert.ok(R.open(g),'also when the page is loaded again');R.deal(g);assert.ok(!R.open(g));sound(g);
});
test('a hand may be changed once, for others that were not in it',()=>{
  const g=player(6);R.deal(g);const ids=g.hand.slice(0,3),had=[...g.hand];R.auto(g);
  const got=R.redrawHand(g,ids);assert.equal(got.length,3);assert.ok(got.every(id=>!had.includes(id)));assert.equal(g.hand.length,had.length);assert.ok(ids.every(id=>g.rest.includes(id)));sound(g);
  // One that stood on the board gives its place to the one that comes, if that one can stand there.
  for(let n=0,stood=0;n<60;n++){const q=player(6);R.deal(q);R.auto(q);for(const id of R.redrawable(q)){const at=['front','back','wings'].map(r=>[r,q[r].findIndex(s=>s?.id===id)]).find(([,i])=>i>=0);if(!at)continue;const [now]=R.redrawHand(q,[id]),fits=R.rowsFor(R.card(q,now).kind).includes(at[0]);assert.equal(q[at[0]][at[1]]?.id,fits?now:undefined);stood+=fits;sound(q);}if(n===59)assert.ok(stood>20);}
  // Each comes where the other one was and stays. Those that were dealt may still go, one at a time.
  assert.ok(got.every((id,i)=>g.hand.indexOf(id)===had.indexOf(ids[i])));assert.deepEqual(R.redrawHand(g,[got[0]]),[],'once');
  {const left=R.redrawable(g);assert.deepEqual(left,had.filter(id=>!ids.includes(id)));for(const id of left)assert.equal(R.redrawHand(g,[id]).length,1);assert.deepEqual(R.redrawable(g),[]);sound(g);}
  R.deal(g);assert.equal(R.redrawable(g).length,g.hand.length,'a new hand');
  // Never more than there are others, and the one that is pinned stays.
  const h=R.fresh();assert.equal(R.deck(h).length,R.smallest(h));for(const id of h.pile.slice(0,3))R.scrapped(h,R.card(h,id));assert.equal(R.spare(h),2);assert.equal(R.redrawHand(h,h.hand.slice()).length,2);sound(h);
  g.xp=1e5;R.pin(g,R.card(g,g.hand[0]));assert.deepEqual(R.redrawHand(g,[g.pin]),[]);assert.ok(!g.redrawn);
});
test('the ship that is pinned is in every hand, once the rank allows it',()=>{
  const g=player(8);g.xp=0;const c=R.card(g,g.pile[0]??g.rest[0]);R.pin(g,c);assert.equal(g.pin,undefined);
  g.xp=ranks.find(r=>r.pin).at;R.pin(g,c);for(let i=0;i<9;i++){R.deal(g);assert.equal(g.hand[0],c.id);sound(g);}
  R.scrapped(g,c);assert.equal(g.pin,undefined);sound(g);
  const d=R.card(g,g.hand[0]);R.pin(g,d);R.pin(g,d);assert.equal(g.pin,undefined,'and can be let go');
});
test('a ship retires for a price that rises, leaves the modules, and never leaves a deck that is the same every time',()=>{
  const g=player(4);g.maps=0;R.deal(g);const c=put(g,'cruiser','front',0,2,['shield']);g.hand=g.hand.filter((id,i)=>i||id===c.id);R.mend(g);
  const p=R.retirePrice(g);g.scrap=p-1;assert.ok(!R.retire(g,c));g.scrap=p+9;const n=R.deck(g).length,all_=R.modules(g).length;
  assert.ok(R.retire(g,c));assert.equal(g.scrap,9);assert.equal(R.deck(g).length,n-1);assert.equal(R.modules(g).length,all_);assert.ok(R.retirePrice(g)>p);sound(g);
  const next=R.retirePrice(g);assert.ok(R.retire(g,R.deck(g)[0],true));assert.equal(R.retirePrice(g),next,'a shipyard does it for nothing');
  while(R.canRetire(g))assert.ok(R.retire(g,R.deck(g)[0],true));assert.equal(R.deck(g).length,R.smallest(g));assert.ok(!R.retire(g,R.deck(g)[0],true));sound(g);
});
test('what is offered after the losses is of use',()=>{
  const g=player(6);for(const c of R.deck(g).filter(c=>c.kind==='fighters'||c.kind==='bombers'))R.scrapped(g,c);R.fill(g);
  g.gifts={level:2,at:6,kind:'fight',won:6,picks:[['decoys','rail','shield']]};R.suited(g);const [a,...rest]=g.gifts.picks[0];
  assert.ok(R.useful(g,a)&&a!=='decoys'&&!rest.includes(a),a);assert.deepEqual(rest,['rail','shield']);const was=[...g.gifts.picks[0]];R.suited(g);assert.deepEqual(g.gifts.picks[0],was);
  const ship=[{kind:'cruiser',level:1,mods:[]}];g.gifts={level:2,at:6,kind:'elite',won:6,picks:[ship]};R.suited(g);assert.equal(g.gifts.picks[0],ship);
  const elite=R.passPay(g);g.gifts.kind='fight';assert.ok(elite>R.passPay(g),'more to pass on after an elite');
});
test('every happening can be left with nothing but reserves',()=>{
  const g=player(6);for(const c of R.deck(g))R.scrapped(g,c);R.deal(g);assert.equal(R.deck(g).length,0);
  for(const f of R.hands(g,4))assert.equal([...f.front,...f.back].filter(Boolean).length,R.handSize(g),'reserves count when the enemy is measured');
  for(const [i,e] of W.events.entries())for(const [k,o] of e.options.entries())for(let n=0;n<12;n++){
    const h=structuredClone(g);h.map=structuredClone(M.realm(g));h.map.stop={kind:'event',event:i};if(e.when&&!e.when(h)||o.can&&!o.can(h))continue;
    W.choose(h,k);sound(h);
  }
  assert.ok(!W.events.find(e=>e.title==='Quiet nebula').options[0].can(g));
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
  // Tobias had two cruisers in front of the ship in the middle, and only one covered it.
  const two=muster(fleet([null,ship('cruiser',1),ship('cruiser',2)],[null,ship('destroyer',1)]),0),mid=two.find(u=>u.row==='back');
  assert.deepEqual(mid.in.map(l=>[l.kind,l.from.n,l.n]),[['cover',1,25],['cover',2,25]]);
  const enemy=enemyFleet(3,1.3,{kind:'fight',of:3}),side=slot=>fleet([null,ship('cruiser',1),ship('cruiser',2)],[null,null,null].map((_,i)=>i===slot?ship('destroyer',i):null));
  assert.ok(strength(side(1),enemy).fire>strength(side(0),enemy).fire,'behind both is better than behind one');
  assert.equal(kinds(a,'front',3),'');
  const l=a.find(u=>u.row==='back'&&u.n===0).in.find(l=>l.kind==='cover');
  assert.ok(linked(l));l.from.hp=0;assert.ok(!linked(l));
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

test('a ship that falls is rebuilt there and then or gone, and the others keep their damage',()=>{
  const g=R.fresh();g.battle=g.best=6;g.hand=[];g.cards=[];g.pile=[];g.rest=[];
  const a=put(g,'cruiser','front',1,3,['rail']),b=put(g,'battleship','front',2),c=put(g,'destroyer','back',1);R.fill(g);sound(g);
  let l=muster(R.fleet(g),0);const by=k=>l.find(u=>u.kind===k);by('cruiser').hp=0;by('destroyer').hp=0;by('battleship').hp*=.1;
  const out=R.fallen(g,l);assert.deepEqual(out.gone,[a,c]);assert.equal(out.saved,null);assert.deepEqual(R.down(g),[a,c]);assert.ok(!R.deck(g).includes(a));assert.ok(!g.hand.includes(a.id));sound(g);
  const p=R.rebuildPrice(g,a);assert.ok(p<W.cost('cruiser',3)/2);g.scrap=p-1;assert.ok(!R.rebuild(g,a));g.scrap=p;assert.ok(R.rebuild(g,a));assert.equal(g.scrap,0);assert.equal(a.modules.length,0);assert.ok(R.loose(g).some(c=>c.kind==='rail'),'its module was not lost');assert.equal(a.level,3);
  assert.equal(R.salvaged(g),5);assert.ok(!g.cards.includes(c));assert.equal(R.down(g).length,0);sound(g);
  R.deal(g);assert.ok(g.hand.includes(a.id)&&g.hand.includes(b.id));for(const s of R.fleet({...g,...R.suggest(g)}).front.filter(Boolean))assert.equal(s.hurt??0,R.card(g,s.id).hurt??0);
  // It is patched up: half its hull. Who came home with a tenth has a quarter.
  assert.equal(a.hurt,R.rebuilt);assert.equal(b.hurt,R.worst);
  // Reserves fill the hand of a deck this small. They carry nothing and are not lost.
  const lent=g.hand.map(id=>R.card(g,id)).filter(c=>c.lent);assert.equal(lent.length,3);
  R.clearBoard(g);R.place(g,lent[0].id,'front',0);assert.ok(!R.room(g,g.front[0],'rail'));l=muster(R.fleet(g),0);for(const u of l)u.hp=0;
  assert.deepEqual(R.fallen(g,l).gone,[]);assert.ok(!R.canRetire(g));R.deal(g);sound(g);
});
test('a repair ship that is still there saves the dearest that fell, and a shipyard halves the price',()=>{
  const g=R.fresh();g.battle=g.best=6;const a=put(g,'cruiser','front',1),b=put(g,'battleship','front',2);put(g,'medic','back',0);
  let l=muster(R.fleet(g),0);for(const u of l)if(u.kind!=='medic')u.hp=0;
  const out=R.fallen(g,l);assert.equal(out.saved,b);assert.deepEqual(out.gone,[a]);assert.ok(g.hand.includes(b.id));sound(g);
  const p=R.rebuildPrice(g,a),m=M.realm(g);m.cells.find(c=>c.kind==='yard').own=true;assert.equal(R.rebuildPrice(g,a),p,'as it was when the ship fell');
  R.fallen(g,[]);const half=R.rebuildPrice(g,a);assert.ok(half<=p/2+1);delete g.map;assert.equal(R.rebuildPrice(g,a),half,'also when the sector is won and its map gone');M.realm(g);delete g.spent;
  delete a.down;g.hand.push(a.id);R.clearBoard(g);R.place(g,a.id,'front',1);const medic=g.cards.find(c=>c.kind==='medic');R.place(g,medic.id,'back',0);
  l=muster(R.fleet(g),0);for(const u of l)u.hp=0;assert.equal(R.fallen(g,l).saved,null);
});
test('a repair ship mends its neighbours, best from behind the front',()=>{
  const s=(kind,slot)=>({kind,level:2,slot,modules:[]}),f=(front,back)=>({family:0,hull:1,flag:{kind:'flagship',level:2,modules:[]},front,back,wings:[]});
  const foe=enemyFleet(4,2.79),front=[s('cruiser',1),s('cruiser',2)];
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

test('a repair ship has no guns, helps another one',()=>{
  const s=(kind,slot,hurt=0)=>({kind,level:1,slot,hurt,modules:[]}),f=(front,back)=>({family:0,hull:3,flag:{kind:'flagship',level:4,modules:[]},front,back,wings:[]});
  const mine=f([s('cruiser',1),s('cruiser',2)],[s('medic',0),s('medic',1,.5)]),l=muster(mine,0).filter(u=>u.kind==='medic');
  assert.ok(l.every(u=>!u.arms.length));
  assert.ok(fight(mine,enemyFleet(4),{log:true}).welds.some(e=>e.to.kind==='medic'));
});
test('the bars know that the guns of the glass fleet burn shields',()=>{
  const s=(...m)=>({kind:'cruiser',level:2,modules:m.map(kind=>({kind,level:2}))}),f=(family,...m)=>({family,hull:1,flag:{kind:'flagship',level:2,modules:[]},front:[s(...m)],back:[],wings:[]});
  assert.ok(strength(f(2),f(0,'shield')).fire>strength(f(2),f(0)).fire*1.1);
  assert.ok(matchups(f(0,'shield'),f(2)).some(m=>!m.good&&m.pic==='ion'));
});

test('the last change to the fleet can be taken back and made again',()=>{
  const g=R.fresh();g.best=g.battle=8;
  const a=put(g,'cruiser','front',1),b=put(g,'battleship','back',0),m=dealt(g,'shield');R.lift(g,'back',0);
  const before=JSON.stringify(R.layout(g));
  // A ship that takes a place sends the old one to the hand, and a module goes on board.
  R.remember(g);assert.deepEqual(R.trade(g,b.id,'front',1),[a.id]);R.fit(g,m.id,g.front[1]);
  const after=JSON.stringify(R.layout(g));assert.ok(R.hand(g).includes(a)&&!R.loose(g).includes(m));sound(g);
  a.level=2;g.flag.level=2; // What was bought in between stays bought.
  assert.ok(R.undo(g));assert.equal(JSON.stringify(R.layout(g)),before);assert.ok(R.loose(g).includes(m)&&!R.hand(g).includes(m));assert.equal(a.level,2);assert.equal(g.redo,true);sound(g);
  assert.ok(R.undo(g));assert.equal(JSON.stringify(R.layout(g)),after);assert.ok(!g.redo);sound(g);
  R.settled(g);assert.equal(R.undo(g),false);
  for(const was of [{},7])assert.equal(R.mend(JSON.parse(JSON.stringify({...g,was}))).was,undefined);
  // A ship that goes back to the hand leaves its modules, and gets them again.
  R.remember(g);R.lift(g,'front',1);assert.ok(R.loose(g).includes(m));assert.ok(R.undo(g));assert.ok(!R.loose(g).includes(m));sound(g);
});
test('the hand plays itself within its command, and better than a poor one',()=>{
  for(let k=0;k<60;k++){const g=player(k%14);R.clearBoard(g);const l=R.suggest(g);R.auto(g);assert.ok(R.all(g).length&&!R.over(g));assert.deepEqual(R.fleet(g),R.fleet({...g,...l}));sound(g);assert.equal(R.likely(g),g);}
  const g=player(5);assert.equal(R.hands(g,4).length,4);sound(g);
});

// The level at which an enemy is an even match for a fleet. Little is left to
// chance, so a battle a few levels away from it is as good as decided.
const even=(mine,n,at,want=.5)=>{let a=.02,b=60;for(let i=0;i<14;i++){const m=Math.sqrt(a*b);if(odds(mine,enemyFleet(n,m,at),60)>want)a=m;else b=m;}return Math.sqrt(a*b);};
test('who guards a system is as strong as it was told, whatever the player has',()=>{
  const g=R.fresh();g.route=[...plain];
  const {pic,...first}=R.enemy(g),{pic:_,...told}=enemyFleet(0,undefined,{kind:'fight',of:0,opens:true});assert.deepEqual(first,told);
  g.battle=g.best=3;delete g.map;const m=M.realm(g),i=M.open(m)[0];Object.assign(m.cells[i],{kind:'fight',n:3,guard:{n:3,kind:'fight',of:1,pic:0}});M.aim(g,i);
  const foe=R.enemy(g);assert.deepEqual(foe,enemyFleet(3,undefined,{kind:'fight',of:1,pic:0}));
  g.flag.level=9;put(g,'battleship','front',0,4,['shield','armour']);assert.deepEqual(R.enemy(g),foe);
});

test('a battle brain makes its ship cost less command',()=>{
  const g=R.fresh();g.best=g.battle=6;g.extra=8-R.command(g); // 8 command
  const b=put(g,'battleship','front',1),c=put(g,'cruiser','front',2);put(g,'cruiser','back',1);const e=put(g,'cruiser','back',0);R.lift(g,'back',0);
  const brain=dealt(g,'brain'),sum=()=>[R.used(g),R.saved(g)];assert.deepEqual(sum(),[8,0]);
  assert.ok(!R.affordable(g,e));R.fit(g,brain.id,g.front[1]);assert.deepEqual(sum(),[6,2]);assert.ok(R.affordable(g,e));assert.equal(R.priceOf(g,b),2,'in the hand as on the board');
  brain.level=2;assert.deepEqual(sum(),[5,3]);assert.equal(R.price(g,brain),Infinity,'one step up is all');sound(g);
  // Never less than nothing, and nothing on the flagship.
  b.modules.length=0;R.fit(g,brain.id,g.front[2]);assert.deepEqual(sum(),[6,2]);c.modules.length=0;R.fit(g,brain.id,g.flag);assert.deepEqual(sum(),[8,0]);
  R.place(g,e.id,'back',0);assert.equal(R.over(g),2);sound(g);
  // It is offered the first time there is a choice, and then like the others.
  assert.ok(R.rewards(g,4).picks[1].includes('brain'));g.seen.brain=true;
  assert.ok(Array.from({length:60},()=>R.rewards(g,7).picks[1].includes('brain')).some(x=>!x));
});
test('what fell and is let go pays a part of its upgrades',()=>{
  const g=R.fresh();g.scrap=5;const c=put(g,'cruiser','front',1,1,['shield']);c.level=3;c.down=true;R.mend(g);
  assert.equal(R.letGo(g,c),19);assert.equal(g.scrap,24);assert.ok(!g.cards.includes(c));assert.equal(R.loose(g).length,1);sound(g);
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
        if(t>=u.die){assert.equal(d.text,u.broke==='breaks'?'Broke up':u.side?'Destroyed':'Knocked out');assert.equal(s.hp,0);assert.ok(s.boosts.every(b=>!b.on));continue;}
        assert.ok(!(d.wait<=0)&&!Number.isNaN(d.wait));if(d.part!==undefined)assert.ok(d.part>=0&&d.part<=1.001,`${d.text} ${d.part}`);
        // A countdown with a target ends with that very shot.
        if(d.wait&&d.to&&!u.weld){assert.ok(r.events.some(e=>e.u===u&&e.to===d.to&&Math.abs(e.t-t-d.wait)<1e-6));waits.add(d.text);}
        const shield=s.boosts.find(b=>b.kind==='shield'),got=u.in.filter(l=>l.kind==='shield'&&l.from.die>t).reduce((n,l)=>n+l.n,0);
        if(got)assert.equal(shield.n,got);
        assert.equal(!!s.boosts.find(b=>b.kind==='cover'&&b.on&&b.n),u.in.some(l=>l.kind==='cover'&&l.from.die>t));
      }
    }
  }
  assert.ok(waits.size>3&&seen.has('Firing guns'),[...seen].join());
});
test('a repair ship with a weapon says so, and no one welds a wreck',()=>{
  let shots=0,cut=0;
  for(let k=0;k<40;k++){
    const g=R.fresh();g.best=g.battle=9;
    put(g,'destroyer','front',1,2,['armour']);put(g,'medic','back',1,2,[k%2?'lance':'rail']);put(g,'medic','back',2,2);
    const r=fight(R.fleet(g),enemyFleet(5+k%6),{log:true});
    for(const e of r.events)if(e.u.kind==='medic'&&e.arm.module&&!e.late&&e.t<r.t&&e.t+.01<e.u.die){const d=watch(r,e.u)(e.t+.01).doing;assert.match(d.text,/^Firing/);assert.ok(d.to);shots++;}
    for(const e of r.welds)if(e.to.die<e.until&&e.to.die>e.t&&e.from.die>e.until&&e.to.die<r.t){assert.notEqual(watch(r,e.from)(e.to.die+.01).doing.text,'Welding');cut++;}
  }
  assert.ok(shots>20&&cut>3,`${shots} ${cut}`);
});
test('modules move between ships, make room for each other and can be scrapped',()=>{
  const g=R.fresh();g.best=g.battle=6;const ship=put(g,'cruiser','front',1,1,['brain','armour']),[brain,armour]=ship.modules,rail=dealt(g,'rail'),n=g.cards.length;
  R.remember(g);R.swap(g,g.front[1],armour,rail.id);assert.deepEqual(ship.modules,[brain,rail.id]);assert.equal(g.cards.length,n);assert.equal(g.scrap,0);
  assert.deepEqual(R.loose(g).map(c=>c.id),[armour]);sound(g);assert.ok(R.undo(g));assert.deepEqual(ship.modules,[brain,armour]);R.settled(g);
  R.unfit(g,g.front[1],armour);R.fit(g,armour,g.flag);assert.deepEqual(ship.modules,[brain]);assert.ok(g.flag.modules.includes(armour));sound(g);
  const got=R.breakUp(g,rail);assert.ok(got>0&&g.scrap===got);assert.equal(g.cards.length,n-1);sound(g);
  // Up a level and then to the scrapyard is never a way to earn.
  for(const kind in cards)if(cards[kind].type==='module')for(let level=1;level<12;level++){const u=upgradeCost(kind,level);assert.ok(u>R.partsOf({kind,level:level+1})-R.partsOf({kind,level}),kind);}
});
test('one ship takes the place of another, and the modules stay in the place as far as there is room',()=>{
  const g=R.fresh();g.best=g.battle=6;const a=put(g,'battleship','front',1,1,['rail','armour']),b=put(g,'destroyer','back',0,3,['ion']);R.lift(g,'back',0);
  assert.deepEqual(R.trade(g,b.id,'front',1),[a.id]);assert.equal(a.modules.length,0);assert.equal(b.modules.length,1,'a destroyer has one');assert.ok(R.hand(g).includes(a));sound(g);
  assert.deepEqual(R.trade(g,a.id,'back',2),[]);sound(g);
  R.exchange(g,{row:'back',i:2},{row:'front',i:1});assert.equal(g.front[1].id,a.id);assert.equal(g.back[2].id,b.id);sound(g);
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
  assert.ok(hidden>15&&found>7,`${hidden} hid again, ${found} were found`);
});
test('a fleet where everybody hides still fights to the end',()=>{
  const all=line([['cruiser','cloak'],['medic','cloak']],[['cruiser','rail','cloak']],['cloak']);
  const holes=line([['medic']],[],['cloak','gravity']);
  for(let i=0;i<40;i++)assert.ok(fight(holes,holes,{rng:dice(i)}).t<139);
  for(let i=0;i<40;i++){const r=fight(all,all,{log:true,rng:dice(i)}),w=stage(r);assert.ok(r.t<139,`${r.t}`);
    for(const u of w.ships)for(const v of u.veils??[])assert.ok(v.until>=v.from-1e-9||u.die<v.from);}
});
test('a cloak pays with a big weapon and says what finds it',()=>{
  const at={kind:'fight',of:3},with_=k=>line([['cruiser','armour'],['cruiser','armour']],[['cruiser','driver',...k]]);
  const foe=enemyFleet(3,even(with_([]),3,at),at);assert.ok(odds(with_(['cloak']),foe,200)>odds(with_([]),foe,200)+.05);
  const seen=matchups(line([['cruiser','arc']]),line([['cruiser','cloak']]));
  assert.ok(seen.some(m=>m.good&&m.pic==='arc'));assert.ok(!seen.some(m=>m.pic==='cloak'));
  assert.ok(matchups(line([['cruiser','cloak']]),line([['cruiser']])).some(m=>m.good&&m.pic==='cloak'));
  assert.ok(R.rewards({seen:{brain:true}},7).picks[1].includes('cloak'));
  for(let i=0;i<200;i++){const p=R.rewards({seen:{}},7,{rng:dice(i)}).picks[1];assert.ok(p.includes('cloak')&&p.includes('brain')&&new Set(p).size===3);}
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
test('the codex includes every class once, at the best level in the deck',()=>{
  const g=R.fresh(),ship=R.give(g,'cruiser',6),mod=R.give(g,'armour',4);
  g.flag.level=3;g.xp=2900;
  R.give(g,'cruiser',2);R.give(g,'armour',1);R.give(g,'shield',7);
  R.fit(g,mod.id,ship);
  const was=structuredClone(g),levels=collection(g);
  assert.deepEqual(Object.fromEntries(levels),{flagship:3,destroyer:1,cruiser:6,fighters:1,armour:4,shield:7});
  const html=catalogue(levels,()=>''),entries=[...html.matchAll(/<button class="card[^>]*data-kind="(\w+)"/g)].map(m=>m[1]);
  assert.deepEqual(entries,['flagship',...kinds('ship'),...kinds('module')]);
  assert.deepEqual([...entries].sort(),Object.keys(cards).sort());
  assert.match(html,/Cruiser, Common, owned at level 6/);
  assert.match(html,/Black hole, Rare, not owned/);assert.match(html,/Needles, Beat The Devourer, not found yet/);
  for(const kind of entries.filter(k=>cards[k].type!=='module')){
    const ship=specimen(g,kind,levels.get(kind)??1),{u,units,slots}=ship;
    assert.equal(u.kind,kind);assert.equal(u.hurt,0);assert.equal(u.shield,0);
    assert.equal(slots,kind==='flagship'?4:cards[kind].slots??0);
    if(u.wing)assert.equal(units[0].kind,'flagship');
    if(kind==='flagship')assert.equal(u.max,muster(R.fleet(g),0)[0].max);
    if(kind==='cruiser')assert.equal(u.max,850,'no armour or battle damage');
    assert.doesNotMatch(facts(ship,''),/undefined|NaN/);
  }
  assert.deepEqual(g,was);
});
test('every module has a scene that shows what it does',()=>{
  for(const [kind,c] of Object.entries(cards)){
    if(c.type!=='module')continue;
    assert.ok(c.gives&&c.tip,`${kind} says what its number is and when to bring it`);
    assert.doesNotMatch(fill(c.text,kind,3)+fill(c.tag,kind,3),/[{}]/,`${kind}: every number is filled in`);
    for(const level of [1,5,14]){
      const d=demo(kind,level),w=stage(d.record,'5-dock'),until=d.from+d.length;
      assert.ok(d.units.some(u=>!u.side&&u.spec.modules.some(m=>m.kind===kind&&m.level===level)),`${kind} is on a ship`);
      // What can no longer hit, because the last of a wing is gone, is not drawn.
      if(kind!=='flak')assert.ok(d.record.events.every(e=>e.late||w.events.some(x=>x.source===e)),`every shot of ${kind} is drawn`);
      assert.ok(d.record.events.every(e=>e.end<until),`${kind}: what is fired lands before it starts again`);
      if(c.weapon)assert.ok(d.record.marks.some(m=>m.u.side&&(m.dmg||m.soak)),`${kind} hits something`);
    }
  }
});
test('the sectors, the ranks and the records lead somewhere',()=>{
  // Every sector ends with a boss of its own, larger than any flagship.
  const names=new Set();
  for(let pic=0;pic<sectors.length;pic++)for(const at of [0,1,2,3,4,5].map(of=>({kind:'fight',of})).concat([0,1,2].map(of=>({kind:'elite',of})),{kind:'boss',of:0})){
    const act=acts.findIndex(l=>l.includes(pic)),e=enemyFleet(act*legs+(at.kind==='boss'?legs-1:2),undefined,{...at,pic}),s=sector(act,pic);
    assert.equal(!!e.boss,at.kind==='boss');assert.equal(!!e.acts,!!e.boss);assert.deepEqual(structuredClone(e),e,'a worker can take it');assert.ok([...s.fights,...s.elites,s.boss].includes(e.name));[...s.fights,...s.elites,s.boss].forEach(n=>names.add(n));
    if(e.boss){assert.ok(e.big>sizeAt(ranks.length-1),'a boss is larger than the largest flagship');}
  }
  assert.equal(names.size,sectors.length*10,'no two battles share a name');
  assert.deepEqual([6,13,20,27].map(n=>enemyFleet(n).name),['The Hammer','The Warden','The Executioner','The Devourer']);
  // The size reaches the battle on screen, and nothing stands inside it.
  const g=player(9);g.xp=6500;
  const w=stage(fight(R.fleet(g),enemyFleet(2*legs-1,undefined,{kind:'boss',of:0,pic:1}),{log:true})),flags=w.fleets.map(f=>f.ships.find(u=>u.unit.row==='flag'));
  assert.ok(flags[1].length>220&&flags[0].length>200);assert.equal(w.sky.seed,'ember1');
  for(const f of w.fleets)for(const u of f.ships)if(u.unit.row!=='flag')assert.ok(Math.abs(u.origin.x-flags[f.side].origin.x)>(u.length+flags[f.side].length)/2-25,'the flagship keeps clear');
  // Ranks rise, and two of them give a slot.
  assert.equal(rankOf(0),0);assert.equal(rankOf(1e6),ranks.length-1);
  assert.ok(ranks.every((r,i)=>!i||r.at>ranks[i-1].at));
  const h=R.fresh();assert.equal(R.sockets(h,h.flag),2);h.xp=ranks.find(r=>r.slot).at;assert.equal(R.sockets(h,h.flag),3);assert.ok(R.fleet(h).hull>1);
  assert.ok(fame(3,false,{left:1})>0&&fame(3,true)>fame(3,false,{left:0})&&fame(legs-1,true)>fame(3,true)&&fame(3,true,{elite:true})>fame(3,true));
  assert.ok([5,59,66,99].every(i=>{const s=sector(i);return ![s.title,s.boss,...s.fights,...s.elites].join().includes('undefined');}));
  // A fleet from before there were ranks gets what its battles are worth.
  const old=player(12);delete old.xp;delete old.records;R.mend(old);
  assert.equal(old.xp,earned(12));assert.ok(rankOf(old.xp)>2);
  // Records: the first time sets them, then only better counts.
  const p=player(4),r={winner:0,t:30,units:[{side:0,row:'front',hp:10},{side:1,row:'flag',hp:0}],marks:[{u:{side:1},dmg:50}],score:[{cruiser:50},{}]};
  assert.deepEqual(log(p,legs-1,r),{beaten:[],whole:true});
  assert.deepEqual(log(p,legs,{...r,t:20}).beaten,[{key:'fast',v:20,was:30}]);
  assert.equal(p.tour.i,1);assert.equal(p.tour.fights,1);
  assert.equal(log(p,legs,{...r,winner:1}).beaten.length,0);assert.equal(p.records.streak,0);assert.equal(p.tour.fights,2);
});
test('the records summary and sheet read career stats without changing the save',()=>{
  const empty=Object.assign(R.fresh(),{route:[...plain]}),wasEmpty=structuredClone(empty),s0=summary(empty);
  assert.equal(s0.rank,0);assert.equal(s0.fights,0);assert.equal(s0.winRate,null);assert.equal(s0.fastest,null);assert.equal(s0.hardest,null);
  assert.equal(s0.sectorsCleared,0);assert.equal(s0.sector.title,'The Shallows');assert.deepEqual(s0.sector.scores,[]);
  const h0=recordsSheet(empty,cards);
  assert.match(h0,/Ensign/);assert.match(h0,/Captain[\s\S]*?\+1 slot/);assert.match(h0,/Vice Admiral[\s\S]*?\+1 slot/);
  assert.equal((h0.match(/\+1 slot/g)??[]).length,2);
  assert.match(h0,/No battles fought in this sector yet\./);
  assert.doesNotMatch(h0,/undefined|NaN/);
  assert.deepEqual(empty,wasEmpty);

  const g=player(10);g.route=[0,3,4,5];g.xp=1450;g.maps=1;
  g.records={fights:12,wins:9,kills:31,streak:2,run:1,fast:18.4,hit:412.4};
  g.tour={i:1,from:7,fights:4,kills:1,fallen:1,score:{rail:510,cruiser:840.2,fighters:190,flagship:420,ghost:99}};
  const was=structuredClone(g),s=summary(g);
  assert.equal(s.rank,4);assert.equal(s.hullBonus,20);assert.equal(s.extraSlots,1);
  assert.equal(s.winRate,75);assert.equal(s.bestStreak,2);assert.equal(s.hardest,412);assert.equal(s.sectorsCleared,1);
  assert.equal(s.sector.title,'Violet Deep');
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
  assert.equal(s2.sector.title,'Pale Shore');assert.equal(s2.sector.fights,0);assert.deepEqual(s2.sector.scores,[]);
  assert.match(h2,/Grand Admiral/);assert.match(h2,/Flagship slots <b>4<\/b>/);assert.match(h2,/No battles fought in this sector yet\./);
});
test('every gamble keeps its word',()=>{
  W.events.forEach((e,event)=>e.options.forEach((o,i)=>{
    for(const rng of [()=>0,()=>.999]){
      const g=player(5);g.scrap=60;g.flag.hurt=.3;if(!R.loose(g).length)R.give(g,'armour',1);M.realm(g).stop={kind:'event',event};
      const d=W.choose(g,i,rng);assert.ok(d&&d.say&&!/undefined|NaN/.test(JSON.stringify(d)),e.title);
      assert.ok(o.odds?o.good&&o.bad:o.sure(g),e.title);sound(g);R.deal(g);sound(g);
    }
  }));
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
const poor=R.fresh();assert.ok(!R.buyStar(poor));assert.equal(poor.extra,undefined);
  // Cards go up for ever, and every level gives something and costs more.
  for(const kind of Object.keys(cards)){if(kind==='flagship')continue;
    const c=R.give(g,kind);let p=0;
    for(let l=1;l<40&&R.price(g,c)<Infinity;l++){assert.ok(R.price(g,c)>p,`${kind} ${l}`);p=R.price(g,c);
      assert.ok(R.worth(c)<W.cost(kind,l)*.9||R.worth(c)<=R.hulk,`a ${kind} of level ${l} is not worth buying to scrap`);
      assert.ok(R.upgrade(g,c));}
    assert.ok(c.level===40||done(kind,c.level),`${kind} stopped at ${c.level}`);
  }
  for(let n=1;n<120;n+=7)for(const kind of Object.keys(cards))if(kind!=='flagship'){const level=R.cardLevel(n);assert.ok(R.worth({kind,level})<W.cost(kind,level)&&W.offer({kind,level})<W.cost(kind,level));}
});
test('other ships can be picked from, for more each time',()=>{
  for(const n of [2,3,6,20,48])for(const kind of ['fight','boss']){
    const g=player(n);g.scrap=1e6;g.gifts=R.rewards(g,n,{kind,won:n});let p=0;const left=g.gifts.picks.length;
    for(let i=0;i<4;i++){const had=g.gifts.picks[0].map(o=>o.kind),cost=R.redrawPrice(g),s=g.scrap;assert.ok(cost>p);p=cost;assert.ok(R.redraw(g));
      assert.equal(g.scrap,s-cost);assert.equal(g.gifts.picks.length,left);const now=g.gifts.picks[0].map(o=>o.kind);assert.equal(new Set(now).size,3);assert.ok(now.some(k=>!had.includes(k)),`${n} ${kind}`);}
    g.scrap=0;assert.ok(!R.redraw(g));
  }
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
test('the chance that is shown is how often the battle is won, and a defeat is the end',()=>{
  // The battles that are played have one long row of luck, not dice().
  const plain=s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
  const n=800,off=[];let lost=0,high=0;
  const versus=(a,n,at,want)=>[a,enemyFleet(n,even(a,n,at,want),at)];
  for(const [a,b] of [versus(enemyFleet(1,1.3,{kind:'fight',of:1}),2,{kind:'fight',of:2},.8),versus(enemyFleet(9,2.6),10,{kind:'fight',of:2},.5),
    versus(enemyFleet(22,3),17,{kind:'fight',of:2},.9),versus(admiral(8),25,{kind:'elite',of:1},.4),versus(enemyFleet(15,3),6,{kind:'boss',of:0},.6)]){
    const shown=100*odds(a,b,1200);let won=0;
    for(let i=0;i<n;i++){
      const r=fight(a,b,{log:i<100,rng:plain(i*7919+13)});if(!r.winner){won++;continue;}
      assert.ok(R.lost(r),'the flagship falls in every lost battle');assert.ok(r.luck.every(x=>x>=.94&&x<=1.06));
      lost++;
    }
    const real=100*won/n;off.push(shown-real);if(shown>75&&shown<97)high++;
    assert.ok(Math.abs(shown-real)<5,`${shown} is shown, ${real} are won`);
  }
  assert.ok(Math.abs(off.reduce((x,y)=>x+y)/off.length)<2,`${off}`);
  assert.ok(high&&lost,`${high} ${lost}`);
});
test('thrusters pull the flagship partly clear of a black hole, and change nothing else about it',()=>{
  const side=(family,flag=[],arm=[])=>({family,hull:1,name:'',light:'#fff',flag:{kind:'flagship',level:4,modules:flag},front:[{kind:'battleship',level:4,modules:arm}],back:[],wings:[]});
  const hole=[{kind:'gravity',level:1}],jets=level=>({kind:'engines',level});
  const swallowed=(flag,n)=>{const r=fight(side(0,flag),side(1,[],hole),{rng:dice(n),log:true}),e=r.events.find(e=>e.kind==='gravity'&&e.to.row==='flag'&&e.dealt);if(!e)return null;
    const before=r.marks.filter(m=>m.u===e.to&&m.t<e.end&&(m.dmg||m.mend)).at(-1)?.hp??e.to.hp0;return e.dealt/before;};
  for(const [flag,want] of [[[],.35],[[jets(1)],.35*.75],[[jets(9)],.35*.4],[[jets(9),jets(9)],.35*.3]]){
    const got=[...Array(12).keys()].map(n=>swallowed(flag,n)).filter(x=>x!==null);assert.ok(got.length>5);
    for(const x of got)assert.ok(Math.abs(x-want)<1e-9,`${x} is not ${want}`);
  }
  // It says so on both sides, and only when there is a hole and a flagship that dodges.
  const said=(a,b)=>matchups(a,b).filter(m=>m.pic==='engines').map(m=>[m.good,m.text,m.note]);
  assert.deepEqual(said(side(0,[jets(1)]),side(1,[],hole)),[[true,'Your thrusters pull your flagship clear of their black hole','takes 25% less']]);
  assert.deepEqual(said(side(0,[],hole),side(1,[jets(1)])),[[false,'Their thrusters pull their flagship clear of your black hole','takes 25% less']]);
  assert.deepEqual(said(side(0,[jets(1)]),side(1)),[]);assert.deepEqual(said(side(0),side(1,[],hole)),[]);
  assert.ok(strength(side(1,[],hole),side(0,[jets(1)])).fire<strength(side(1,[],hole),side(0)).fire,'the bars know it');
  // What a second one adds stops at the most a ship can dodge.
  const g=R.fresh(),one=R.give(g,'engines',9),two=R.give(g,'engines',9);
  assert.equal(R.gain(g,g.flag,one).text,'+60% dodge');R.fit(g,one.id,g.flag);assert.equal(R.gain(g,g.flag,two).text,'+10% dodge');
  // The hole is still seen, and it takes a smaller bite of a ship that pulls away.
  const film=flag=>{for(let n=0;n<12;n++){const r=fight(side(0,flag),side(1,[],hole),{rng:dice(n),log:true}),w=stage(r),f=w.wells.find(f=>f.weapon);if(f&&f.source.breach)return f;}},still=film([]),away=film([jets(9)]);
  // It moves away from the hole on either side of the battle and stays there, also when a second one opens.
  for(const mine of [0,1])for(const count of [1,2])for(let n=0;n<10;n++){
    const fleets=[side(0,mine?[jets(9),jets(9)]:[],mine?[]:Array(count).fill(hole[0])),side(1,mine?[]:[jets(9),jets(9)],mine?Array(count).fill(hole[0]):[])];
    const w=stage(fight(...fleets,{rng:dice(n),log:true}),'5-dock'),f=w.wells.find(f=>f.weapon&&f.source.breach?.time===f.t);if(!f)continue;const u=f.source;
    assert.equal(u.maneuver.dodges.length,1);
    course(u,f.t);const {evasion}=u.maneuver.dodges[0],to=f.p.z-u.pos.z;assert.ok(to*evasion.z<0,'away from it');
    for(const dt of [0,1,2,3,4]){if(u.die<f.t+dt)break;course(u,f.t+dt);const c=u.breach.center,d=onHull(u,c.x,c.y,c.z).distanceTo(f.p);assert.ok(d<u.breach.radius*u.length,`${d} after ${dt} s`);}
  }
  assert.ok(away.radius<still.radius*.85);assert.ok(away.source.maneuver.dodges.length>still.source.maneuver.dodges.length);assert.ok(Number.isFinite(away.p.x+away.p.y+away.p.z));
});
test('when a better card does not help, the battles say why',()=>{
  const look=(fleet,foe)=>{const fates={};wins(fleet,foe,0,300,fates);return {units:muster(fleet,0),fates};};
  const storm={kind:'fight',of:2},foe=enemyFleet(24,even(admiral(6),24,storm),storm),c=catches(look(admiral(6),foe),look(admiral(10),foe),muster(foe,1));
  assert.ok(['flak','hunted'].includes(c.kind));assert.equal(c.u.kind,'fighters');assert.ok(c.after>=5&&c.after<=15,`${c.after} s`);
  // More armour on the cruiser, and the lance turns to the battleship beside it.
  const beams={kind:'fight',of:3,pic:3},mine=level=>{const f={...enemyFleet(23,6,{kind:'boss',of:0,pic:3}),family:0};f.front[0].modules[0].level=level;return f;};
  const wall=enemyFleet(24,even(mine(6),24,beams),beams),was=look(mine(6),wall),now=look(mine(10),wall),d=catches(was,now,muster(wall,1));
  assert.equal(d?.kind,'lance');assert.equal(d.u.kind,'battleship');
  assert.equal(doomed({n:300,fell:300,at:300*30,flak:300}),null);assert.ok(now.fates[place(d.u)]);
});

// Tobias wanted modules for fighters and bombers, some of the usual ones and a few of their own.
const winged=(...wings)=>({family:0,hull:1,flag:{kind:'flagship',level:4,hurt:0,slot:0,modules:[]},front:[1,2].map(slot=>({kind:'cruiser',level:4,hurt:0,slot,modules:[]})),back:[],
  wings:wings.map(([kind,...m],slot)=>({kind,level:4,hurt:0,slot,modules:m.map(kind=>({kind,level:4}))}))});
const versus=(row='rail')=>({family:1,hull:1,flag:{kind:'flagship',level:4,hurt:0,slot:0,modules:[]},front:[1,2].map(slot=>({kind:'battleship',level:4,hurt:0,slot,modules:[{kind:row,level:4}]})),back:[],wings:[]});
test('a module goes where it suits, and stays with its ship',()=>{
  const g=R.fresh();g.xp=1e4;const f=put(g,'fighters','wings',0),b=put(g,'bombers','wings',1),s=put(g,'cruiser','front',1),on=kind=>[...g.wings,g.front[1],g.flag].map(x=>+R.room(g,x,kind)).join('');
  for(const kind of ['armour','engines','loader','cloak'])assert.equal(on(kind),'1111',kind);
  for(const kind of ['rail','shield','flak','repair','torpedo','hangar','brain','gravity'])assert.equal(on(kind),'0011',kind);
  assert.deepEqual(['decoys','seekers','busters'].map(on),['1100','1000','0100']);
  assert.equal(R.sockets(g,g.wings[0]),1);assert.equal(R.sockets(g,g.wings[1]),2);
  // A save with a module in the wrong place opens, and the module is loose.
  const rail=R.give(g,'rail'),busters=R.give(g,'busters');f.modules=[rail.id];s.modules=[busters.id];b.modules=[];R.mend(g);assert.deepEqual([f.modules,s.modules],[[],[]]);assert.ok([rail,busters].every(c=>R.loose(g).includes(c)));sound(g);
});
test('modules made for a kind of wing are offered to those who have one',()=>{
  const seen=wings=>{const got=new Set();for(let i=0;i<300;i++){const g=R.fresh();g.cards=[...g.cards.filter(c=>cards[c.kind].type!=='wing'),...wings.map((kind,i)=>({id:900+i,kind,level:1,modules:[]}))];g.seen={brain:1,cloak:1,decoys:1};for(const k of R.rewards(g,16).picks[1])got.add(k);}return ['decoys','seekers','busters'].filter(k=>got.has(k));};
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
  const gain=n=>{const foe=enemyFleet(n),L=Math.max(1,foe.flag.level),base=(k,wings)=>{const f=winged(...wings);for(const u of [f.flag,...f.front,...f.wings]){u.level=k*L;for(const m of u.modules)m.level=k*L;}return f;};
    let a=.3,b=40;for(let i=0;i<11;i++){const k=Math.sqrt(a*b);if(odds(base(k,[]),foe,100)>.45)b=k;else a=k;}const k=Math.sqrt(a*b);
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
  // A hangar helps the bomb and not what it tears off.
  const f=winged(['bombers','busters']);f.flag.modules=[{kind:'hangar',level:4}];
  for(let i=0;i<9;i++){const r=fight(f,versus(),{log:true,rng:dice(i)}),plus=66.5/166.5;assert.ok((r.team[0].hangar??0)<=(r.score[0].bombers??0)*plus*1.03+1,`${r.team[0].hangar} of ${r.score[0].bombers}`);}
});

test('Recent wars records the end once, including the last battle but never an abandoned game',()=>{
  const g=R.fresh({admiral:'deck',danger:3,blueprint:'pack'});
  Object.assign(g,{battle:21,best:21,maps:4,xp:3000,run:{fights:25,wins:21,kills:63,score:{flagship:900}}});
  R.end(g,27,'The Devourer',0,true);
  const win=g.records.history[0];
  assert.ok(Number.isSafeInteger(win.at));
  assert.deepEqual(win,{at:win.at,won:true,admiral:'deck',danger:3,reached:27,wins:21,fights:25,kills:63,bosses:4,rank:6,style:{kind:'blueprint',key:'pack'}});
  const loaded=R.mend(JSON.parse(JSON.stringify(g)));
  R.end(loaded,27,'The Devourer',0,true);
  assert.equal(loaded.records.games,1);
  const again=R.anew(loaded,{admiral:'home'});again.battle=4;
  const next=R.anew(again);assert.equal(next.records.games,2);
  assert.deepEqual(next.records.history,[win]);
  next.maps=1;next.battle=next.best=9;next.run={fights:10,wins:8,kills:32,score:{rail:300,cruiser:100,flagship:900},styles:{crew:1}};
  R.end(next,8,'Hornets',45);
  const saved=R.mend(JSON.parse(JSON.stringify(next))),[loss]=saved.records.history;
  assert.deepEqual(loss,{at:loss.at,won:false,admiral:'home',danger:0,reached:9,wins:8,fights:10,kills:32,bosses:1,rank:0,style:{kind:'card',key:'rail'}});
  assert.deepEqual(R.anew(saved).records.history,[loss,win]);
});
test('Recent wars uses the most frequent active synergy, even if its ships are gone',()=>{
  const g=R.fresh(),battle=(kind,n)=>{
    const fleet={...R.fleet(g),front:Array.from({length:n},()=>({kind}))};
    log(g,3,{winner:1,units:[],marks:[],fleets:[fleet],score:[{rail:100}]});
  };
  battle('destroyer',3);battle('destroyer',3);battle('medic',3);battle('medic',2);
  R.end(g,4,'Pirates',20);
  assert.deepEqual(g.records.history[0].style,{kind:'synergy',key:'pack'});
});
test('Recent wars keeps twelve newest finishes, repairs individual entries and reads Daily separately',()=>{
  let g=R.fresh();assert.match(recordsSheet(g,cards),/No finished wars yet/);
  for(let i=1;i<=15;i++){
    g.run.kills=i;R.end(g,3,'Pirates',20);g.records.history[0].at=i;
    g=R.anew(g);
  }
  const rows=structuredClone(g.records.history),row=rows[0];
  assert.deepEqual(rows.map(w=>w.kills),[15,14,13,12,11,10,9,8,7,6,5,4]);
  for(const history of [undefined,null,5,{},'bad']){
    const old=R.mend({...g,records:{...g.records,history}});
    assert.deepEqual(old.records.history??[],[]);assert.equal(old.records.games,15);
  }
  const bad=[{won:0},{at:1e16},{danger:11},{admiral:'__proto__'},{admiral:{toString:0}},{rank:18},{bosses:-1},{reached:28},{wins:1.5},{kills:'4'},{daily:'2026-02-31'}];
  g.records.history=structuredClone([row,null,42,[],...bad.map(x=>({...row,...x})),...rows.slice(1),{...row,at:0}]);
  g.records.history[0].style={kind:'card',key:'<img>'};g.records.history.at(-2).style={kind:'synergy',key:'constructor'};
  R.mend(g);assert.deepEqual(g.records.history,rows);assert.equal(g.records.games,15);
  const day=R.fresh({daily:'2026-12-29'});R.end(day,4,'Raiders',23);
  const book={game:R.mend(JSON.parse(JSON.stringify(day))),days:{}};
  const page=recordsSheet(g,cards,book);
  assert.match(page,/Daily[\s\S]*29 Dec 2026/);assert.equal((page.match(/class="war-loss"/g)??[]).length,12);
  assert.deepEqual(g.records.history,rows);assert.equal(book.game.records.history.length,1);
});

test('a lost flagship ends the game, and only the records go on',()=>{
  const g=player(5);g.battle=g.best=9;g.maps=1;g.xp=700;g.sound=false;g.seen={shop:true,cloak:true};
  const foe=enemyFleet(9,60),r=fight(R.fleet(g),foe,{log:true});assert.equal(r.winner,1);assert.ok(R.lost(r));assert.ok(!R.lost(fight({...R.fleet(g),flag:{kind:'flagship',level:60,modules:[]}},enemyFleet(0),{log:true})));
  g.run={fights:9,wins:8,kills:21};const o=R.end(g,9,'Hornets',40);
  assert.deepEqual([o.best,o.maps,o.wins,o.kills,o.record],[9,1,8,21,false],'the first game has nothing to beat');
  // It is still over when the page is opened again.
  const again=R.mend(JSON.parse(JSON.stringify(g)));assert.equal(again.over.by,'Hornets');
  const n=R.anew(again);sound(n);assert.ok(!n.over);assert.equal(n.battle,0);assert.equal(n.xp,0);assert.equal(R.deck(n).length,R.starter.length);
  assert.equal(n.records.far,9);assert.equal(n.records.games,1);assert.equal(n.sound,false);assert.ok(n.seen.shop&&!n.seen.cloak,'what a prize shows for certain it shows again');
  n.best=n.battle=4;const b=R.anew(n);assert.equal(b.records.games,2,'one that is given up counts');assert.equal(b.records.far,9);
  b.best=12;assert.ok(R.end(b,12,'x',1).record);assert.equal(b.records.far,12);
  assert.equal(R.anew(R.fresh()).records.games,undefined,'one that never began does not');
});
test('Auto puts the ships out and leaves the modules to you, but takes none off',()=>{
  for(let k=0;k<20;k++){
    const g=R.fresh();g.best=g.battle=12;for(const x of ['shield','lance','armour','cloak','engines'])R.give(g,x);R.give(g,'battleship',2);R.deal(g);
    R.auto(g,false);assert.ok(R.all(g).length&&!R.over(g));assert.equal(g.flag.modules.length+R.all(g).flatMap(s=>s.modules).length,0);
    const m=R.kit(g).find(c=>R.room(g,g.flag,c.kind)&&R.pays(g,c,g.flag));if(!m)continue;R.fit(g,m.id,g.flag);
    R.auto(g,false);assert.deepEqual(g.flag.modules,[m.id]);assert.ok(!R.over(g));sound(g);
  }
});
test('the crew counts on no brain that is not on board, and the map says what Auto gives',()=>{
  const g=R.fresh();g.best=g.battle=4;g.cards=[];g.hand=[];g.pile=[];g.rest=[];g.flag.modules=[];R.clearBoard(g);
  for(const k of ['battleship','battleship','cruiser','destroyer','destroyer'])g.hand.push(R.give(g,k).id);g.pile=[];const b=R.give(g,'brain'),a=R.give(g,'armour');g.kit=[b.id,a.id];
  const flat=x=>JSON.stringify(R.fleet(x)),was=JSON.stringify(g),said=flat(R.lined(g));assert.equal(JSON.stringify(g),was,'looking changes nothing');
  R.auto(g,false);assert.equal(R.over(g),0);assert.equal(flat(g),said);
});
test('one ship for another keeps every module that fits, whatever order they were put on in',()=>{
  const g=R.fresh();g.best=g.battle=4;g.cards=[];g.hand=[];g.pile=[];g.rest=[];g.flag.modules=[];R.clearBoard(g);
  const [x,y,...l]=['cruiser','cruiser','battleship','battleship','destroyer'].map(k=>R.give(g,k));g.hand=[x,y,...l].map(c=>c.id);g.pile=[];const m=['armour','brain'].map(k=>R.give(g,k));g.kit=m.map(c=>c.id);
  R.place(g,x.id,'front',0);l.forEach((c,i)=>R.place(g,c.id,'front',i+1));for(const c of [m[1],m[0]])R.fit(g,c.id,g.front[0]);x.modules.reverse();
  g.extra=R.used(g)-R.command(g);assert.equal(R.over(g),0);R.trade(g,y.id,'front',0);assert.deepEqual([...y.modules].sort(),g.kit.toSorted());assert.equal(R.over(g),0);sound(g);
});
test('a game from before the module cards goes on: the battle as it stood, the rest from the pile',()=>{
  const old=fight=>{
    const g=R.fresh();g.best=g.battle=4;R.clearBoard(g);const c=put(g,'battleship','front',1),l=['armour','rail','loader'].map(k=>R.give(g,k).id);c.modules.push(...l);g.flag.modules=[R.give(g,'engines').id];
    R.remember(g);delete g.kit;if(fight)g.fight={seed:7};return JSON.parse(JSON.stringify(g));};
  const mid=old(true),stood=JSON.stringify(R.fleet(mid)),again=R.mend(JSON.parse(JSON.stringify(mid)));assert.equal(JSON.stringify(R.fleet(again)),stood);assert.ok(again.fight.old);
  assert.equal(JSON.stringify(R.fleet(R.mend(JSON.parse(JSON.stringify(again))))),stood,'and once more');
  const on=R.mend(old(false));assert.equal(R.all(on).flatMap(s=>s.modules).length+on.flag.modules.length,0);assert.equal(on.kit.length,Math.min(R.kitSize(on),R.modules(on).length));assert.ok(!on.was);sound(on);
  // A step back never brings a card that was not dealt.
  const g=on,c=R.card(g,g.front[1].id),out=R.modules(g).find(m=>!g.kit.includes(m.id))??R.give(g,'shield');g.kit=g.kit.filter(id=>id!==out.id);R.remember(g);g.was.fits[c.id]=[out.id];R.undo(g);assert.deepEqual(c.modules,[]);
});
test('what is read back about a lost battle has each module once',()=>{
  const g=R.fresh();g.best=g.battle=4;R.clearBoard(g);const c=put(g,'cruiser','front',1),m=dealt(g,'rail');R.fit(g,m.id,R.seatFor(g,c.id));
  const was=structuredClone(g);R.end(g,4,'x',50);g.over.then={was,seed:3};const h=R.mend(JSON.parse(JSON.stringify(g))).over.then.was,s=h.front[1];
  assert.equal(s.modules,R.card(h,c.id).modules);R.unfit(h,R.holder(h,m.id),m.id);assert.equal(R.fleet(h).front[1].modules.length,0);
});
test('what a weapon, a brain and thrusters are said to give is what they give',()=>{
  const g=R.fresh();g.best=g.battle=8;R.clearBoard(g);const c=put(g,'cruiser','front',1),d=put(g,'destroyer','front',0),s=R.seatFor(g,c.id),t=R.seatFor(g,d.id);
  const l=R.give(g,'loader'),r=R.give(g,'rail'),e=R.give(g,'engines',5),b=R.give(g,'brain');R.fit(g,l.id,s);
  const of=c=>muster(R.fleet(g),0).find(u=>u.spec.id===c.id);const told=R.gain(g,s,r).n;R.fit(g,r.id,s);const u=of(c),w=u.arms.find(w=>w.module==='rail');assert.equal(told,Math.round(w.dmg/w.every*u.quick));assert.equal(R.gain(g,s,r).n,told);
  g.doctrines=['wolves'];const n=R.gain(g,t,e).n,was=of(d).dodge;R.fit(g,e.id,t);assert.ok(Math.abs(of(d).dodge-was-n/100)<1e-9);assert.ok(n<amount('engines',5));R.unfit(g,t,e.id);
  g.doctrines=[];assert.equal(R.gain(g,t,b).n,1);R.fit(g,b.id,t);assert.equal(R.gain(g,t,b).n,1);
});
test('and that is so in either row, with every doctrine and with what the ships do together',()=>{
  const of=(g,c)=>muster(R.fleet(g),0).find(u=>u.spec.id===c.id),hits=u=>u.arms.reduce((n,w)=>n+(w.light||!w.every?0:w.dmg/w.every),0)*u.quick;
  for(const laws of [[],['ranks'],['wolves'],['ranks','wolves']]){
    const g=R.fresh();g.best=g.battle=8;R.clearBoard(g);g.doctrines=laws;const l=[put(g,'cruiser','front',1),put(g,'cruiser','back',1),...[0,2,3].map(i=>put(g,'destroyer','front',i))];l[1].hurt=.3;
    for(const c of l)for(const k of ['rail','armour','engines']){const s=R.seatFor(g,c.id),m=R.give(g,k),n=R.gain(g,s,m).n,was=of(g,c);if(R.free(g,s)<=0)continue;R.fit(g,m.id,s);const is=of(g,c);
      assert.equal(n,k==='rail'?Math.round(hits(is)-hits(was)):k==='armour'?is.hp-was.hp:Math.round(100*(is.dodge-was.dodge)),[laws,c.kind,k].join());R.unfit(g,s,m.id);}
  }
});
test('a module that comes from another ship, and a ship in the hand, are counted where they will be',()=>{
  const hits=(g,c)=>{const u=muster(R.fleet(g),0).find(u=>u.spec.id===c.id);return u.arms.reduce((n,w)=>n+(w.light||!w.every?0:w.dmg/w.every),0)*u.quick;};
  const g=R.fresh();g.best=g.battle=8;R.clearBoard(g);const [a,b,,x]=[put(g,'fighters','wings',0),put(g,'fighters','wings',1),put(g,'destroyer','front',0),put(g,'destroyer','front',1)],m=dealt(g,'seekers');
  const s=R.seatFor(g,a.id),t=R.seatFor(g,b.id);R.fit(g,m.id,s);const there=R.gain(g,t,m).n;R.unfit(g,s,m.id);assert.equal(there,R.gain(g,t,m).n);assert.ok(there>0);
  const r=dealt(g,'rail');R.lift(g,'front',1);const hand=R.gain(g,R.seatFor(g,x.id),r).n;R.place(g,x.id,'front',1);assert.equal(hand,R.gain(g,R.seatFor(g,x.id),r).n);const was=hits(g,x);R.fit(g,r.id,R.seatFor(g,x.id));assert.equal(hand,Math.round(hits(g,x)-was));
});
test('Auto puts the brain back first, so that what it pays for stays',()=>{
  const g=R.fresh();g.best=g.battle=4;g.cards=[];g.hand=[];g.pile=[];g.rest=[];g.flag.modules=[];R.clearBoard(g);
  for(const k of ['battleship','battleship','cruiser','destroyer','destroyer'])g.hand.push(R.give(g,k).id);g.pile=[];const h=R.give(g,'gravity'),b=R.give(g,'brain');g.kit=[h.id,b.id];
  R.place(g,g.hand[0],'front',0);R.fit(g,b.id,g.front[0]);R.fit(g,h.id,g.flag);R.auto(g,false);
  const on=R.holder(g,b.id);if(on)assert.ok(g.flag.modules.includes(h.id)||!R.pays(g,h,g.flag),'what there is command for stays');assert.equal(R.over(g),0);sound(g);
});
test('a game from before the module cards that is over can be watched again as it was',()=>{
  const g=R.fresh();g.best=g.battle=4;R.clearBoard(g);const c=put(g,'battleship','front',1);c.modules.push(...['armour','rail','loader'].map(k=>R.give(g,k).id));R.end(g,4,'x',50);delete g.kit;
  let h=JSON.parse(JSON.stringify(g));const was=JSON.stringify(R.fleet(g));for(let i=0;i<3;i++){h=R.mend(JSON.parse(JSON.stringify(h)));assert.equal(JSON.stringify(R.fleet(h)),was);}
});
test('a module goes on a ship of the board, when it was dealt and there is command for it',()=>{
  const g=R.fresh();g.best=g.battle=8;R.clearBoard(g);const a=put(g,'battleship','front',1),b=put(g,'fighters','wings',0),m=dealt(g,'armour');
  assert.ok(R.kit(g).includes(m));assert.deepEqual(R.onBoard(g,'decoys').map(s=>s.id),[b.id],'only a wing carries those');
  assert.ok(!R.onBoard(g,'armour').some(s=>g.hand.includes(s.id)&&!R.all(g).includes(s)),'a ship in the hand carries nothing');
  const was=R.used(g);R.fit(g,m.id,R.seatFor(g,a.id));assert.equal(R.used(g),was+R.modCost('armour'));assert.ok(!R.kit(g).includes(m));sound(g);
  // Off the board it lets go of them, and after a battle they are all in the pile again.
  R.lift(g,'front',1);assert.deepEqual(a.modules,[]);assert.ok(R.kit(g).includes(m));sound(g);
  R.place(g,a.id,'front',1);R.fit(g,m.id,g.front[1]);R.fallen(g,[]);assert.deepEqual(a.modules,[]);assert.equal(R.modules(g).length,g.cards.filter(c=>!c.modules).length);
  // Every battle deals so many, and never one twice.
  for(let i=0;i<12;i++)R.give(g,kinds('module')[i]);for(let i=0;i<20;i++){R.deal(g);assert.equal(g.kit.length,Math.min(R.kitSize(g),R.modules(g).length));assert.equal(new Set(g.kit).size,g.kit.length);sound(g);}
  // What was just won is dealt first, also when the page was loaded again meanwhile.
  R.fallen(g,[]);const won=R.give(g,'lance');const h=R.mend(JSON.parse(JSON.stringify(g)));R.deal(h);assert.ok(h.kit.includes(won.id));
});

test('a module goes from the store to a ship, to another and back, and none is ever lost',()=>{
  const g=R.fresh();for(const k of ['shield','rail','hangar','armour','cloak','flak'])R.give(g,k,1);
  const a=R.give(g,'cruiser'),b=R.give(g,'battleship'),w=R.give(g,'fighters');for(const [c,...l] of [[a,'ion','repair'],[b,'lance'],[w,'seekers']])for(const k of l)c.modules.push(R.give(g,k).id);
  const seat=c=>R.seatFor(g,c.id),kind=c=>c.modules.map(id=>R.card(g,id).kind).join(),of=k=>g.cards.find(c=>c.kind===k),all=()=>g.cards.map(c=>c.id).sort().join();const had=all();
  assert(R.move(g,of('shield'),seat(b)));assert.equal(kind(b),'lance,shield');assert.equal(R.holder(g,of('shield').id).id,b.id);
  // What makes room lies in the row again, and never on a ship nobody asked for.
  assert(R.move(g,of('ion'),seat(b),of('lance')));assert.equal(kind(a),'repair');assert(R.loose(g).includes(of('lance')));assert.equal(kind(b),'ion,shield');
  assert(R.move(g,of('armour'),seat(w),of('seekers')));assert(R.loose(g).includes(of('seekers')));
  assert(R.move(g,of('armour'),seat(a),of('repair')));assert.equal(kind(w),'','a repair crew is too big for a wing');assert(R.loose(g).includes(of('repair')));
  assert(R.move(g,of('armour'),null));assert(R.loose(g).includes(of('armour')));
  // Not where it cannot be, not where it is, and not on a full ship when nothing makes room.
  const now=JSON.stringify(g);assert(!R.move(g,of('rail'),seat(w)));assert(!R.move(g,of('ion'),seat(b)));for(const k of ['lance','rail'])R.move(g,of(k),seat(a));const full=JSON.stringify(g);assert(!R.move(g,of('flak'),seat(a)));assert.equal(JSON.stringify(g),full);assert.notEqual(now,full);
  // Any number of random moves later every module is in one place only.
  const places=[g.flag,...R.deck(g).map(seat)];
  for(let n=0;n<4000;n++){
    const mods=g.cards.filter(c=>cards[c.kind].type==='module'),c=mods[Math.floor(Math.random()*mods.length)],s=Math.random()<.25?null:places[Math.floor(Math.random()*places.length)],on=s?.modules??[];
    R.move(g,c,s,s&&R.free(g,s)<=0?R.card(g,on[Math.floor(Math.random()*on.length)]):null);
    const on2=places.flatMap(s=>s.modules);assert.equal(new Set(on2).size,on2.length);for(const s of places)assert(R.free(g,s)>=0&&s.modules.every(id=>R.carries(g,s,R.card(g,id).kind)));
  }
  assert.equal(all(),had);
});
test('a module is said to do nothing exactly where it does nothing',()=>{
  const enemy=enemyFleet(12,2.4,{kind:'elite',of:1}),told=[];
  // The same battles, with it and without it: behind a front that holds and behind
  // one that falls, in a deck with wings and in one without.
  for(const wings of [false,true])for(const host of ['flagship','destroyer','cruiser','battleship','medic','fighters','bombers'])for(const kind of kinds('module')){
    const row=cards[host].type==='wing'?'wings':'back';if(row==='wings'&&!wings||!(host==='flagship'?suits(kind,'flagship'):suits(kind,host)))continue;
    let does=false,no;
    for(const strong of [true,false]){
      const g=R.fresh();g.cards=[];g.hand=[];g.pile=[];g.rest=[];g.flag.modules=[];g.flag.level=5;for(const r of ['front','back','wings'])g[r].fill(null);
      const put=(k,row,i,level=2)=>{const c=R.give(g,k,level);g[row][i]=R.seatFor(g,c.id);return g[row][i];};
      if(strong)for(const i of [0,1,2])put('battleship','front',i,6);else put('destroyer','front',3,1);
      if(wings)put('bombers','wings',1);
      const seat=host==='flagship'?g.flag:put(host,row,0),play=n=>{const r=fight(R.fleet(g),enemy,{rng:dice(n)});return [r.winner,r.t,...r.units.map(u=>u.hp),kind==='brain'&&R.saved(g),JSON.stringify([r.score[0],r.team[0]])].join();},seeds=[...Array(30).keys()];
      const m=R.give(g,kind,2),before=R.idle(g,seat,m,true),was=seeds.map(play);R.fit(g,m.id,seat);does||=seeds.some(n=>play(n)!==was[n]);
      no=R.idle(g,seat,m,true);assert.equal(no,before,'the same is said before and after');assert.equal(R.idle(g,seat,m),no&&(kind==='hangar'?'No wings in your deck':no));
      if(does)break;
    }
    assert.equal(!no,does,`${kind} on ${host}, ${wings?'with':'without'} wings`);if(no)told.push(kind+' on '+host);
  }
  assert.deepEqual([...new Set(told)].sort(),['brain on flagship','gundeck on medic','hangar on battleship','hangar on cruiser','hangar on destroyer','hangar on flagship','hangar on medic','loader on medic','scope on medic'],told.join(', '));
  // What is promised is what the ship has afterwards, also on a flagship that has grown and in the place of another.
  {
    const g=R.fresh();g.xp=2600;g.flag.level=3;const c=R.give(g,'battleship',2),s=R.seatFor(g,c.id);for(const k of ['shield','armour','rail'])R.fit(g,R.give(g,k,2).id,s);g.front[1]=s;const hp=on=>muster(R.fleet(g),0).find(u=>on?u.row==='front':u.row==='flag').hp;
    for(const [seat,on] of [[g.flag,0],[s,1]])for(const out of on?s.modules.map(id=>R.card(g,id)):[null]){const m=R.give(g,'armour',4),was=hp(on),less=out?.kind==='armour'?R.gain(g,seat,out).n:0,n=R.gain(g,seat,m,out).n;R.move(g,m,seat,out);assert.equal(hp(on),was-less+n,out?.kind);if(out)R.move(g,out,seat,m);}
    const w=R.give(g,'medic'),q=R.seatFor(g,w.id);R.fit(g,R.give(g,'rail').id,q);const l=R.give(g,'loader',1),rail=R.card(g,w.modules[0]);assert.equal(R.idle(g,q,l),'');assert.match(R.idle(g,q,l,false,rail),/nothing to fire/);
  }
  // A second one can be too much where the first was not.
  const g=R.fresh(),c=R.give(g,'cruiser',1),s=R.seatFor(g,c.id),a=R.give(g,'brain',1),b=R.give(g,'brain',1);R.fit(g,a.id,s);
  assert.equal(R.gain(g,s,a).text,'−2 command');assert.match(R.idle(g,s,b),/costs no command/);assert.equal(R.gain(g,R.seatFor(g,R.give(g,'destroyer',1).id),b).n,1);
});

test('the deck lies as the player likes',()=>{
  const g=player(6),ids=[...R.deck(g).map(c=>c.id)].reverse();R.lay(g,[ids[0],0,...ids.slice(1),99999,ids[0]]);assert.deepEqual(g.order,[ids[0],0,...ids.slice(1)]);
  const at=R.lies(g);assert.equal(at(0),1);assert.equal(at(R.give(g,'cruiser',1).id),g.order.length,'a new ship comes last');R.deal(g);R.mend(g);assert.equal(g.order.length,ids.length+1);
  g.order='x';g.view='heap';R.mend(g);assert.ok(!('order' in g)&&!('view' in g));assert.equal(R.lies(g)(0),-1);g.view='list';assert.equal(R.anew(g).view,'list');
});

test('the modules have an order of their own',()=>{
  const g=player(6);for(const kind of ['rail','brain','loader','rail'])R.give(g,kind,1);
  // The rarest first, until the player has moved one.
  const rare=R.racked(g).map(c=>cards[c.kind].rarity);assert.deepEqual(rare,[...rare].sort((a,b)=>b-a));assert.ok(!('racks' in g));
  const ids=R.racked(g).map(c=>c.id).reverse(),ship=R.deck(g)[0].id;R.lay(g,[ship,0]);R.rack(g,[ids[0],ship,...ids,99999]);assert.deepEqual(g.racks,ids,'only modules, and each once');
  const won=R.give(g,'brain',1).id;assert.deepEqual(R.racked(g).map(c=>c.id),[...ids,won],'a new one comes last');assert.deepEqual(g.order,[ship,0],'the ships lie as they did');
  // It is only how they lie: what is dealt, and a save from before or a broken one, are as they were.
  R.deal(g);assert.equal(g.kit.length,R.kitSize(g));R.mend(g);assert.deepEqual(R.racked(g).map(c=>c.id),[...ids,won]);
  for(const bad of ['x',{},[null,'a',ship]]){g.racks=bad;R.mend(g);assert.ok(!('racks' in g));assert.equal(R.racked(g).length,ids.length+1);}
});

test('a boss does what it says, no more often and no later than it says',()=>{
  const S=(kind,slot,...m)=>({kind,slot,level:4,hurt:0,modules:m.map(kind=>({kind,level:4}))});
  const mine={family:0,hull:1.15,flag:S('flagship',0,'shield','rail'),front:[S('battleship',0,'armour','driver'),S('cruiser',1,'armour','rail')],back:[S('cruiser',0,'prism','arc'),S('medic',1,'repair')],wings:[S('fighters',0,'seekers')]};
  const each=(n,pic,level,see)=>{for(let i=0;i<150;i++){const r=fight(mine,enemyFleet(n,level,{kind:'boss',pic,of:0}),{log:true,rng:dice(i)});see(r,i);}};
  let late=0;
  each(13,3,1.13,(r,i)=>{for(const e of r.events)assert.ok(r.units.includes(e.to)&&r.units.includes(e.u),`battle ${i}: somebody aims at a wing that is not there`);const young=r.units.filter(u=>u.from>0),told=r.deeds.filter(d=>d.key==='brood').length;assert.equal(young.length,2*told,`battle ${i}: what is told is launched`);late+=r.units.some(u=>u.from>r.t-1);if(i%30===3)stage(r);});
  assert.ok(late,'a wing came at the very end');
  let killed=0;
  each(20,4,1.32,(r,i)=>{const at=r.deeds.filter(d=>d.key==='axe').map(d=>d.t);killed+=at.length;at.forEach((t,k)=>assert.ok(!k||t-at[k-1]>6-.11,`battle ${i}: ${at}`));});
  assert.ok(killed);
  each(13,2,.83,(r,i)=>{const nurse=r.sides[1].find(u=>u.kind==='medic');assert.ok(r.deeds.every(d=>d.key!=='relay'||d.t<=nurse.die+.11),`battle ${i}`);});
  each(27,5,1.67,(r,i)=>{
    const fell=r.sides[0].filter(u=>!u.wing&&u.hp<=0).map(u=>u.die),fed=r.marks.filter(m=>m.deed==='frenzy');
    assert.ok(fed.every(m=>fell.some(t=>Math.abs(t-m.t)<.11)),`battle ${i}: it eats its own`);
    const turns=r.deeds.filter(d=>d.phase).map(d=>d.key);assert.equal(new Set(turns).size,turns.length,'no phase comes back');
    const wild=r.deeds.find(d=>d.phase&&d.key==='frenzy')?.t??Infinity;assert.ok(r.deeds.every(d=>d.key!=='core'||d.t<=wild+.11));
  });
});
test('what a boss page says is true, and it never says what to do',()=>{
  // Right for most hands is wrong for one: a player followed an order from 86 to 76 %.
  const order=/(^|[.:,] (but |and |or )?)(always|never|bring|put|keep|leave|move|swap|repair|mend|stay|stand|station|place|break|come|win|hit|hold|use|take|go|save|spend|equip|fit|upgrade|make sure)\b/i;
  for(const [k,d] of Object.entries(deeds))assert.ok(d.tip&&!order.test(d.tip)&&!d.tip.endsWith('.'),`${k}: ${d.tip}`);
  const S=(kind,slot,hurt,...m)=>({kind,slot,level:4,hurt,modules:m.map(kind=>({kind,level:4}))});
  const mine=(more={})=>({family:0,hull:1.15,flag:S('flagship',0,0,'shield','rail'),front:[S('cruiser',0,.3,'armour','rail'),S('destroyer',1,.5)],back:[S('battleship',0,.2,'armour','flak'),S('medic',1,0,'repair')],wings:[S('fighters',0,0),S('bombers',1,0)],...more});
  const boss=(n,pic,level,more={})=>enemyFleet(n,level,{kind:'boss',pic,of:0,...more}),each=(f,e,see)=>{for(let i=0;i<100;i++)see(fight(f,e,{log:true,rng:dice(i)}),i);};
  // The least hull it had in the step a boss aimed: hits and repairs land in that step too, before and after.
  const hull=(r,u,t)=>{const l=r.marks.filter(m=>m.u===u&&m.hp!==undefined&&m.t<=t+1e-6),now=l.filter(m=>m.t>=t-1e-6).map(m=>m.hp);return Math.min(l.findLast(m=>m.t<t-1e-6)?.hp??u.hp0,...now)/u.max;},strikes=(r,key)=>r.events.filter(e=>e.deed===key);
  const seen={},saw=(k,pic)=>{const at=`${k} of ${bosses[pic].key}`;seen[at]=(seen[at]??0)+1;};let late=0;
  assert.ok(deeds.axe.tip.includes(`below ${Math.round(deeds.axe.under*100)}%`));
  for(const [n,pic,level] of [[6,0,1.2],[13,7,1.2],[20,4,1.2],[27,9,-.5]])each(mine(),boss(n,pic,level),(r,i)=>{
    const front=t=>r.sides[0].filter(u=>u.row==='front'&&u.die>t),at=`${bosses[pic].key}, battle ${i}`;
    for(const e of strikes(r,'hammer')){assert.ok(!e.to.wing,at);if(front(e.t).length){assert.equal(e.to.row,'front',at);saw('hammer',pic);}else late++;}
    for(const e of strikes(r,'flash')){assert.equal(e.to.row,'front',at);saw('flash',pic);}
    for(const e of strikes(r,'axe')){assert.ok(!e.to.wing&&e.to.row!=='flag'&&hull(r,e.to,e.t)<deeds.axe.under+1e-6,`${at}: ${hull(r,e.to,e.t)}`);saw('axe',pic);}
  });
  for(const k of ['hammer of hammer','flash of mirage','axe of executioner','hammer of sovereign','flash of sovereign','axe of sovereign'])assert.ok(seen[k]>5,`${k} was seen ${seen[k]} times`);assert.ok(late>5);
  // The relay works while the repair ship lives, and not a moment longer.
  let filled=0,fell=0;each(mine(),boss(13,2,0),(r,i)=>{const m=r.sides[1].find(u=>u.kind==='medic');for(const x of r.marks)if(x.deed==='relay'){filled++;assert.ok(x.t<=m.die+1e-6,`battle ${i}`);}fell+=m.die<r.t-6;});assert.ok(filled>20&&fell>2,`${filled} ${fell}`);
  // Thrusters make a black hole take less, but not in heavy gravity.
  const bite=(kind,ground)=>{let sum=0,n=0;each(mine({flag:S('flagship',0,0,kind)}),boss(13,1,1.1,{ground}),r=>{const m=r.marks.find(m=>m.u===r.sides[0][0]&&m.kind==='gravity'&&m.dmg);if(m){sum+=m.dmg;n++;}});assert.ok(n>50);return sum/n;};
  assert.ok(bite('engines')<bite('rail')*.95);assert.ok(Math.abs(bite('engines','well')-bite('rail','well'))<bite('rail','well')*.03);
  // Flak and fighters aim at the brood. The relay is the ship in the back row, and the king has two guards.
  const at={flak:0,fighters:0};each(mine(),boss(13,3,1.1),r=>{for(const e of r.events)if(e.to.side&&e.to.wing&&e.to.from>0){if(e.kind==='flak')at.flak++;if(e.u.kind==='fighters')at.fighters++;}});assert.ok(at.flak>20&&at.fighters>20,JSON.stringify(at));
  assert.deepEqual(boss(13,2,1).back.filter(s=>s.kind==='medic').length,1);assert.ok(![...boss(13,2,1).front].some(s=>s.kind==='medic'));
  assert.equal([...boss(20,8,1).front,...boss(20,8,1).back].filter(s=>s.kind==='battleship').length,2);
  // The page of each of them, on every ground: whole, and with nothing that is worth less there.
  const g=player(6);g.records.all=true;
  for(const [pic,b] of bosses.entries())for(const ground of [undefined,...Object.keys(grounds)]){
    const act=acts.findIndex(l=>l.includes(pic));g.route=[0,2,4,5];g.route[act]=pic;const html=dossier(g,act,3,false,true,'It waits.',{kind:'boss',of:0,pic,n:act*7+6,level:1,ground});
    assert.ok(!/undefined|NaN/.test(html),`${b.key}: ${html.match(/.{60}(undefined|NaN)/)?.[0]}`);assert.match(html,/The win chance on the board counts all of this in/);
    for(const k of groundOf({ground}).avoid)assert.ok(!html.includes(`<b>${cards[k].name}</b></i>`),`${b.key} asks for ${k} where it is worth less`);
  }
});
test('a war that is won counts four bosses, also in the next game',()=>{
  const g=R.fresh();g.records={fights:22,wins:21,far:27,won:{home:0},beat:{home:0}};assert.equal(summary(g).sectorsCleared,4);
});

test('a fleet that jumps out has what it had then, and the same battle up to there',()=>{
  let left=0;
  for(let i=0;i<30;i++){
    const g=player(12);M.aim(g,M.open(M.realm(g)).find(i=>g.map.cells[i].guard));const r=fight(R.fleet(g),R.enemy(g),{log:true,seed:i*7919});
    assert.deepEqual(fight(...r.fleets,{log:true,seed:r.seed}).marks.map(m=>[m.t,m.hp]),r.marks.map(m=>[m.t,m.hp]),'the same number is the same battle');
    const until=r.t*.6,cut=leaveAt(r,until);assert.ok(cut.fled&&cut.winner===1&&Math.abs(cut.t-until)<1e-6&&!('fled' in r));
    for(const u of cut.units){const same=r.units.find(x=>x.side===u.side&&place(x)===place(u)),m=r.marks.findLast(m=>m.u===same&&m.t<=cut.t);assert.ok(Math.abs(u.hp-(m?m.hp:same.hp0))<=1,`${u.kind} ${u.hp} ${m?.hp}`);}
    assert.ok(cut.marks.every(m=>m.t<=cut.t+1e-6));
    // Too late is too late, and a battle that is won first is won.
    const all=leaveAt(r,r.t+3);assert.ok(!all.fled&&all.winner===r.winner&&all.t===r.t);
    if(R.lost(r)){const x=lastCall(r,g),end=r.sides[0][0].die;if(x){left++;const out=leaveAt(r,x.t+charge);assert.ok(out.fled&&!R.lost(out)&&x.t+charge<=end);const h=structuredClone(g);R.fallen(h,out.units);assert.equal(x.home,1-(h.flag.hurt??0),'as the result says it');}
      // A twentieth of a second is enough.
      assert.ok(!R.lost(leaveAt(r,end-.05)),'nothing after the jump counts');}
    const m=M.realm(g),was=M.guardOf(g,m.aim.to).level,before=m.chief.rest;R.fallen(g,cut.units);const said=M.left(g);
    assert.ok(said.length&&!m.aim&&!m.cells[M.boss(m)].own);assert.equal(m.chief.rest,before-1,'it costs the turn');assert.ok(Number.isFinite(was));sound(g);
  }
});
test('leaving a raid gives the system away',()=>{
  // On a few maps nobody guards two systems side by side within reach: another map then.
  let g,m,to;do{g=player(12);m=M.realm(g);to=M.open(m).find(i=>m.cells[i].guard&&M.near(m,i).some(k=>m.cells[k].guard));}while(to===undefined);
  const from=M.near(m,to).find(i=>m.cells[i].guard);M.aim(g,null);const c=m.cells[to];c.own=true;delete c.guard;m.at=to;
  m.raids=[{from,to,foe:{n:12,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];M.wait(g);assert.ok(M.pressed(m));
  assert.deepEqual(M.left(g),[[false,`${c.name} is lost`]]);assert.ok(!c.own&&c.guard&&!m.raids.length);
});
test('when it is over the game says which choice it was',t=>{
  // The same enemies and the same shots every time.
  let n=7;t.mock.method(Math,'random',()=>{n=n+0x6D2B79F5|0;let x=Math.imul(n^n>>>15,1|n);x=x+Math.imul(x^x>>>7,61|x)^x;return ((x^x>>>14)>>>0)/4294967296;});
  const run=(g,r)=>{const it=hindsight(g,r,{from:7,rng:()=>.4});for(;;){const x=it.next();if(x.done)return x.value;}};
  const g=R.fresh();g.battle=g.best=9;g.extra=9;g.flag.level=5;for(const k of ['battleship','battleship','cruiser'])R.give(g,k,4,['armour','rail']);g.cards=g.cards.filter(c=>c.level===4);g.hand=[];g.rest=[];g.pile=g.cards.filter(c=>c.modules).map(c=>c.id);
  g.flag.hurt=.96;for(const c of R.deck(g))c.hurt=.93;g.scrap=5000;R.deal(g);R.auto(g);const m=M.realm(g);M.aim(g,M.open(m).find(i=>m.cells[i].guard));
  for(const i of M.open(m))if(m.cells[i].guard&&m.cells[i].kind!=='boss'){M.guardOf(g,i);m.cells[i].guard.level=1.3;delete m.cells[i].guard.task;delete m.cells[i].guard.ground;delete m.cells[i].ground;}
  const text=JSON.stringify(g);
  let r,i=0;do r=fight(R.fleet(g),R.enemy(g),{log:true,seed:i++});while(!R.lost(r)&&i<200);
  const {had,out}=run(g,r);assert.equal(JSON.stringify(g),text,'looking back changes nothing');assert.ok(out.length<=3);
  const mend=out.find(x=>x.key==='mend');assert.ok(had<30&&mend&&mend.p>had+30&&mend.cost===mendable(g).cost,JSON.stringify([had,out]));
  const with_=could=>run({...g,could},r).out.some(x=>x.key==='mend');assert.ok(with_(g.could)&&!with_({...g.could,scrap:3})&&!with_({...g.could,hurt:{}})&&!with_(undefined),'only what could be paid for, and only what was broken while the deck was open');
  // Hit once more when the deck was closed: mending before that does not take it away.
  const hit=structuredClone(g);R.batter(hit,.2);assert.equal(mendable(hit).fleet.flag.hurt,.2);assert.equal(mendable(g).fleet.flag.hurt,0);
  const seen=hindsight(g,r);let x;do x=seen.next();while(!x.done);assert.ok(!x.value.out.some(x=>x.key==='leave'),'a battle nobody saw can not be left');
  for(const x of out){const [name,said]=told(x);assert.ok(name&&said&&!/undefined|NaN/.test(name+said),said);}
  M.realm(g).aim={to:M.boss(g.map),last:true};{const c=M.realm(g).cells.find(c=>!c.own&&c.kind!=='boss');c.own=true;delete c.guard;const out=run(g,r).out,x=out.find(x=>x.key==='away');assert.ok(x&&!out.some(x=>x.key==='target'||x.key==='leave')&&/retreat/i.test(told(x)[0])&&x.ship&&/cost you one ship\. The game/.test(lessons(g,{by:'Wolf pack',why:{v:2,had:1,out:[x]}},{tried:{},loss:{ship:true}})),'the boss could be left as well');g.scrap=60;g.could={...g.could,scrap:60};assert.ok(!run(g,r).out.some(x=>/undefined|NaN/.test(told(x).join(''))));}
});
test('every line about a lost battle is explained, and explaining changes nothing',()=>{
  const g=R.fresh();g.battle=g.best=8;g.extra=9;g.cards=[];g.hand=[];g.pile=[];g.rest=[];for(const [k,l,m] of [['battleship',2,['armour']],['medic',2,[]],['cruiser',3,['shield']],['destroyer',2,[]],['cruiser',2,[]],['bombers',2,[]]])R.give(g,k,l,m);R.deal(g);R.clearBoard(g);
  const id=(k,n=0)=>g.cards.filter(c=>c.kind===k)[n].id,seat=x=>R.seatFor(g,x);
  g.front=[seat(id('medic')),seat(id('destroyer')),null,seat(id('cruiser'))];g.back=[seat(id('battleship')),null,seat(id('cruiser',1))];g.wings=[seat(id('bombers')),null];
  R.give(g,'rail',2,[]);const spare=R.unfitted?.(g)[0]??g.cards.find(c=>c.kind==='rail');
  let m,open;do{delete g.map;m=M.realm(g);open=M.open(m).filter(i=>m.cells[i].guard&&m.cells[i].kind!=='boss');}while(open.length<2);M.aim(g,open[0]);for(const i of open)M.guardOf(g,i);const b=id('battleship'),d=id('medic'),c0=id('cruiser'),c1=id('cruiser',1),x=id('destroyer');
  const put={front:[b,x,null,c0],back:[null,c1,d]},f=R.fleet(g),better=stand(f,put);
  assert.deepEqual([...better.front,...better.back].map(s=>s?.id??null),[b,x,null,c0,null,c1,d]);assert.deepEqual(better.flag,f.flag);assert.deepEqual(better.wings,f.wings);
  assert.deepEqual(movesOf(f,better).map(m=>m.id??m[0]).sort((a,b)=>a-b),[b,c1,d].sort((a,b)=>a-b),'only those that move get an arrow');
  const falls=[b,d,c0,c1,x].map((i,n)=>[i,95-n,40+n*10]);
  const out=[{key:'places',p:87,put,falls},{key:'target',p:91,name:m.cells[open[1]].name,to:open[1]},{key:'scrap',p:77,n:86,on:'flag',bought:[[0,1,3,44]]},{key:'scrap',p:77,n:86,on:'hand',bought:[[c0,3,4,30],[b,2,3,20]]},{key:'mend',p:70,cost:25,ids:[0,b]},{key:'store',p:66,put:[[spare.id,x]]},{key:'away',p:0},{key:'leave',t:41,hull:55,home:25}];
  const text=JSON.stringify(g);
  for(const a of out)for(const tried of [{},{places:'That one was won.'}]){const html=lessons(g,{by:'Wolf pack',why:{v:2,seed:1,had:13,out:[a]}},{tried,loss:{name:'Quill',came:true,ship:true}});
    assert.ok(!/undefined|NaN|null|\[object/.test(html),a.key+': '+html.match(/.{40}(undefined|NaN|null|\[object).{20}/)?.[0]);assert.ok(/<details[^>]*data-key="/.test(html)&&/class="how"/.test(html),a.key);assert.ok(!/stands behind ,|hits 0%/.test(html));}
  const page=a=>lessons(g,{by:'Wolf pack',why:{v:2,seed:1,had:13,out:[a]}},{tried:{},loss:{}});
  assert.equal(page(out[0]).match(/class="head"/g).length,3);assert.match(page(out[0]),/class="tryout"/);assert.match(page(out[1]),/is a system on the map/);assert.match(page(out[2]),/42 scrap would still be left/);
  // Repaired is as well as it could have been: a storm after the deck was closed is still there.
  g.flag.hurt=.65;g.could={...g.could,hurt:{0:[.5,7]},more:{0:.15}};const mend=page({key:'mend',p:70,cost:7,ids:[0]});assert.match(mend,/35% hull → 85%/);assert.ok(!/break up/.test(mend),'a flagship never breaks up');
  delete g.flag.hurt;assert.equal(JSON.stringify({...g,could:0}),JSON.stringify({...JSON.parse(text),could:0}));
});
test('what looks certain is not, and a module that does nothing is not advised',()=>{
  const g=player(6);g.flag.level=30;for(const c of g.cards)if(c.level)c.level=1;g.flag.modules=[];for(const s of [...g.front,...g.back].filter(Boolean))s.modules=[];g.wings=[null,null];
  const brain=R.give(g,'brain',1);g.could={scrap:0,loose:[brain.id],hurt:{},levels:{}};const m=M.realm(g);M.aim(g,M.open(m).find(i=>m.cells[i].guard));
  const run=()=>{const it=hindsight(g,fight(R.fleet(g),R.enemy(g),{log:true,seed:1}),{from:7,rng:()=>.4});for(;;){const x=it.next();if(x.done)return x.value;}};
  const {had,out}=run();assert.ok(had>=1&&had<=99,had);for(const x of out){assert.ok(!(x.p>99),x.p);for(const [id] of x.put?.map?.(p=>[p[1]])??[])assert.notEqual(id,0,'a brain does nothing on the flagship');}
  assert.ok(!out.some(x=>x.key==='store'),'a brain changes no battle that is fought already');
});
test('a turn before a boss says what it did, and guesses no cause',()=>{
  const html=turns({to:80,least:1,turns:[{kind:'fight',name:'Tarn',how:'won',up:8},{kind:'fight',name:'Quill',how:'waited',up:-4},{kind:'yard',name:'Ash',how:'came',up:null},{kind:'event',name:'Fenn',how:'came',up:0}]});
  assert.equal(html.match(/<details/g).length,4);assert.match(html,/8 higher/);assert.match(html,/4 lower/);assert.ok(!/undefined|NaN|because|gave/.test(html));
});
test('a game that is over still knows which battle it lost',()=>{
  const g=player(12),m=M.realm(g),i=M.open(m).find(i=>m.cells[i].guard&&m.cells[i].kind!=='boss');M.aim(g,i);
  // From before the boss moved as it does now, where an aim that was only chosen is chosen again.
  delete m.chief.free;m.left=5;const old=structuredClone(g);g.over={n:12,by:R.enemy(g).name,left:9};
  assert.ok(!R.mend(old).map.aim,'chosen again');assert.equal(R.mend(g).map.aim.to,i);
});
test('a black hole does less to a boss that is anchored, and it says so',()=>{
  const hole={...R.me,hull:1,flag:{kind:'flagship',level:4,modules:[{kind:'gravity',level:4}]},front:[{kind:'battleship',level:4,modules:[]}],back:[],wings:[]};
  const took=pic=>{for(let i=0;i<40;i++){const r=fight(hole,enemyFleet(20,1,{kind:'boss',pic,of:0}),{log:true,seed:i}),e=r.events.find(e=>e.kind==='gravity'&&!e.u.side&&e.dealt);if(e)return e.dealt/(r.marks.filter(m=>m.u===e.to&&m.t<e.end&&(m.dmg||m.mend)).at(-1)?.hp??e.to.hp0);}};
  assert.ok(Math.abs(took(1)/took(0)-.5)<.01&&Math.abs(took(5)/took(0)-.5)<.01,`${took(0)} ${took(1)} ${took(5)}`);
});
test('at half hull a ship breaks up, rallies or fights on, once, and a flagship never breaks',()=>{
  const n={breaks:0,rallies:0,holds:0};
  for(let k=0;k<150;k++){
    const r=fight(R.fleet(player(4+k%8)),enemyFleet(4+k%10),{log:true,seed:k});
    for(const u of r.units){
      const mine=r.marks.filter(m=>m.u===u),broke=mine.filter(m=>m.breaks),rallied=mine.filter(m=>m.rallies);
      if(u.wing||u.row==='flag'){assert.equal(u.broke,undefined);continue;}
      if(u.broke)n[u.broke]++;
      assert.equal(broke.length,+(u.broke==='breaks'));assert.equal(rallied.length,+(u.broke==='rallies'));
      if(broke.length)assert.ok(broke[0].dead&&broke[0]===mine.at(-1)&&u.die===broke[0].t);
      if(rallied.length)assert.ok(Math.abs(rallied[0].hp-u.hp0)<1e-9&&rallied[0].mend>=Math.floor(u.hp0*(1-breaking.at)),'it has the hull it came with again');
      // Who lies under half without a throw was killed outright.
      if(!u.broke)assert.ok(u.hp<=0||mine.every(m=>m.hp>=u.hp0*breaking.at-1e-9));
    }
  }
  const all=n.breaks+n.rallies+n.holds;assert.ok(all>400,`${all}`);
  for(const k in n)assert.ok(Math.abs(n[k]/all-1/3)<.08,`${k} ${n[k]} of ${all}`);
  assert.ok(breakOf(.5).breaks>breakOf(0).breaks&&breakOf(.5).rallies<breakOf(0).rallies);
});
test('a slightly better enemy moves the chance a little, not from sure to hopeless',()=>{
  // Where a fleet wins half of its battles, a tenth more or less in all it has.
  let sum=0;const seen=[];
  for(let k=0;k<4;k++){
    const f=R.fleet(player(3+k*2)),at=(p,runs=200)=>odds(f,enemyFleet(4+k*2,p),runs);
    let a=.3,b=40;for(let i=0;i<9;i++){const m=Math.sqrt(a*b);if(at(m,60)>.5)a=m;else b=m;}
    const mid=Math.sqrt(a*b),power=l=>1+.3*(l-1),level=p=>1+(p-1)/.3,moved=at(level(power(mid)*.9))-at(level(power(mid)*1.1));
    seen.push(moved.toFixed(2));sum+=moved;
  }
  assert.ok(sum/4<.75&&sum/4>.25,seen.join());
});
test('a mirror hull can break the ship that fired, and a rally of the moment turns no phase',()=>{
  const s=(kind,slot,...m)=>({kind,level:5,slot,modules:m.map(kind=>({kind,level:5}))}),foe=enemyFleet(27,3,{kind:'boss',pic:5,of:0});
  const mine={family:0,hull:1.3,flag:{kind:'flagship',level:6,modules:[{kind:'rail',level:6},{kind:'ion',level:6}]},front:[s('battleship',1,'armour','armour','shield'),s('cruiser',2,'armour','shield')],back:[s('destroyer',1,'driver'),s('cruiser',2,'driver','driver')],wings:[]};
  let thrown=0;
  for(let seed=0;seed<250;seed++){
    const r=fight(mine,foe,{log:true,seed}),hp=new Map(r.units.map(u=>[u,u.hp0]));
    for(const m of r.marks){
      const {u}=m,was=hp.get(u);hp.set(u,m.hp);
      if(m.deed==='mirror'&&m.breaks){thrown++;assert.ok(m.dead&&u.die===m.t&&!m.hp);}
      // Whatever takes the hull, half of it is where the die falls.
      if(!u.wing&&u.row!=='flag'&&was>=u.hp0/2&&m.hp<u.hp0/2)assert.ok(u.broke||m.dead,`${u.kind} ${was} to ${m.hp}`);
    }
    // The boss moves on when its fleet has lost that much, counted after each blow.
    const left=new Map(r.sides[1].filter(u=>!u.wing).map(u=>[u,u.max])),whole=[...left.values()].reduce((a,b)=>a+b,0);let least=1;const at=r.deeds?.find(d=>d.phase&&d.key==='core');
    r.marks.forEach((m,i)=>{if(at&&m.t>at.t)return;if(left.has(m.u))left.set(m.u,m.hp);if(r.marks[i+1]?.t!==m.t||r.marks[i+1]?.u!==m.u)least=Math.min(least,[...left.values()].reduce((a,b)=>a+Math.max(0,b),0)/whole);});
    if(at)assert.ok(least<=.66+1e-6,`seed ${seed}: ${least}`);
  }
  assert.ok(thrown>3,`${thrown}`);
});
test('a battle that was saved before there were breaking points ends as it did',()=>{
  const cruiser={kind:'cruiser',level:1,slot:1,modules:[]},f={family:0,hull:1,flag:{kind:'flagship',level:1,modules:[]},front:[cruiser],back:[],wings:[]},e=enemyFleet(1,.42,{kind:'fight',pic:0,of:3});
  let other=0;
  for(let seed=0;seed<40;seed++){
    const old=fight(f,e,{log:true,seed,brittle:false}),now=fight(f,e,{log:true,seed});
    assert.ok(old.units.every(u=>!u.broke));other+=old.winner!==now.winner;
    const cut=leaveAt(old,old.t*.7);assert.deepEqual(cut.marks.map(m=>[m.t,m.hp]),old.marks.filter(m=>m.t<=cut.t+1e-9).map(m=>[m.t,m.hp]));
  }
  assert.ok(other>0);
});
test('nothing on the panel tells before the blow that a ship will rally',()=>{
  const cruiser={kind:'cruiser',level:1,slot:1,modules:[]},f={family:0,hull:1,flag:{kind:'flagship',level:1,modules:[]},front:[cruiser],back:[],wings:[]},e=enemyFleet(1,.42,{kind:'fight',pic:0,of:3});
  let rallied=0;
  for(let seed=0;seed<30;seed++){
    const r=fight(f,e,{log:true,seed}),u=r.sides[0].find(u=>u.kind==='cruiser'),see=watch(r,u),at=r.marks.find(m=>m.u===u&&m.rallies)?.t;
    assert.equal(see(0).care??null,null);
    for(let t=0;t<(at??r.t);t+=.5)assert.notEqual(see(t).doing.text,'The crew rallied');
    if(at!==undefined){rallied++;assert.equal(see(at+.1).doing.text,'The crew rallied');}
  }
  assert.ok(rallied>3);
});
test('a Game over from before the boss hunted, and before breaking points, is worked out as it was fought',()=>{
  const cruiser={kind:'cruiser',level:1,slot:1,modules:[]},f={family:0,hull:1,flag:{kind:'flagship',level:1,modules:[]},front:[cruiser],back:[],wings:[]},e=enemyFleet(1,.42,{kind:'fight',pic:0,of:1});
  const old=wins(f,e,0,300,undefined,false);let plain=0;for(let i=0;i<300;i++)plain+=!fight(f,e,{rng:dice(i),brittle:false}).winner;
  assert.equal(old,plain);assert.ok(Math.abs(old-wins(f,e,0,300))>15,'the rule matters here');
  const g=R.fresh();M.realm(g);const was=structuredClone(g),m=was.map,lair=m.cells.findIndex(c=>c.kind==='boss');
  m.cells[lair].guard=m.chief.guard;delete m.chief;m.left=4;g.over={by:'x',left:50,then:{was,seed:2}};R.mend(g);
  assert.ok(g.over.then.was.map.chief);assert.ok(R.enemy(g.over.then.was));
});
test('a flagship that falls too soon could have left while the fleets closed in, and that is said',()=>{
  const g=player(12);M.aim(g,M.open(M.realm(g)).find(i=>g.map.cells[i].guard));g.flag.hurt=.75;const flag={...R.fleet(g).flag};let early=0;
  for(let seed=0;seed<40;seed++){
    const f={...R.fleet(g),flag,front:[null,{kind:'destroyer',level:1,slot:1,modules:[]},null,null],back:[],wings:[]},r=fight(f,enemyFleet(12,4),{log:true,seed});if(!R.lost(r)||r.sides[0][0].die>=charge)continue;
    early++;assert.equal(lastCall(r,g),null);const x=lastCall(r,g,7.5);assert.ok(x&&x.t<0&&x.t>=-7.5&&x.hull>0&&x.hull<=.251,JSON.stringify(x));
    // The second it names is a whole one on the clock of the replay.
    assert.ok(Number.isInteger(7.5+x.t));const h=structuredClone(g);R.fallen(h,leaveAt(r,Math.max(0,x.t+charge)).units);assert.equal(x.home,1-(h.flag.hurt??0));
  }
  assert.ok(early>3,`${early}`);
});

test('of two ships alike the advice says which one',async()=>{
  const {whichOf}=await import('../src/fleet/lesson.js'),g=R.fresh();g.battle=g.best=9;
  const ids=['battleship','battleship','cruiser','destroyer','destroyer','destroyer'].map(k=>R.give(g,k,1).id);
  const at=id=>({id,modules:[]});g.front=[at(ids[0]),at(ids[3]),at(ids[4]),at(ids[5])];g.back=[at(ids[1]),at(ids[2]),null];g.wings=[null,null];
  assert.deepEqual([0,...ids].map(id=>whichOf(g,id)),['flagship','front battleship','back battleship','cruiser','front destroyer, left','front destroyer, middle','front destroyer, right']);
  g.back[0]=null;assert.equal(whichOf(g,ids[0]),'battleship');
  g.front[1]=g.front[2]=g.front[3]=null;g.front[3]=at(ids[1]);assert.deepEqual([ids[0],ids[1]].map(id=>whichOf(g,id)),['front battleship, left','front battleship, right']);
});

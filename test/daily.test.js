import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../src/fleet/daily.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import {admirals,dangers,faces} from '../src/fleet/admirals.js';
import {cards} from '../src/fleet/cards.js';
import {fight} from '../src/fleet/combat.js';
import {log,acts} from '../src/fleet/career.js';

const day='2026-12-29',days=n=>Array.from({length:n},(_,i)=>D.today(Date.parse(day)+i*864e5));
// A player who always does the same, from the first battle to the end of the war:
// the first system, the first card, the first answer. No battle is lost, so that
// everything on the way is seen. noise is what a player looks at in between, which
// may not change anything.
function play(of,noise=()=>{},turns=60){
  const g=R.fresh({daily:of}),told=[],tell=(...x)=>told.push(JSON.stringify(x));R.deal(g);
  const refit=()=>{for(const c of R.down(g))R.letGo(g,c);R.deal(g);};
  function battle(){
    noise(g);R.auto(g);const m=M.realm(g),at=M.target(g),r=fight(R.fleet(g),R.enemy(g),{log:true,seed:Math.floor(D.luck(g,'battle',m.i,m.turn,m.aim?.to,g.run.fights,0)()*2**32)});
    tell(m.cells.map(c=>[c.name,c.kind]),m.raids,g.hand,R.enemy(g),r.winner,r.t);
    r.winner=0;log(g,at.n,r);g.scrap+=R.earns(g,at.n,true,at.kind);R.fallen(g,r.units);
    if(!at.plain){
      const w=g.gifts=R.rewards(g,at.n,{kind:at.kind,won:g.run.wins-1});R.suited(g);noise(g);
      if(w.doctrines){tell(w.doctrines);R.adopt(g,w.doctrines[0]);}
      if(told.length%3===0){g.scrap+=500;R.redraw(g);}
      tell(w.picks);
      for(const [x] of w.picks)typeof x==='object'?R.give(g,x.kind,x.level,x.mods):R.give(g,x,w.level);g.gifts=null;
    }
    M.fought(g,true);refit();
  }
  battle();
  for(let i=0;i<turns&&!g.won;i++){
    const m=M.realm(g);noise(g);
    if(M.pressed(m)){battle();continue;}
    const to=M.open(m)[0];if(to===undefined){M.wait(g);R.regroup(g);refit();continue;}
    if(M.guardAt(m,to)){M.aim(g,to);battle();continue;}
    if(M.land(g,to)){
      const s=W.arrive(g);noise(g);tell(s);
      if(s.kind==='trade')W.buy(g,0);if(s.kind==='wreck')tell(W.search(g),W.search(g));if(s.kind==='event')tell(W.choose(g,0)||W.choose(g,1),s.done);
      delete g.map.stop;
    }
    R.regroup(g);refit();
  }
  return {g,told};
}

test('a date gives the same war to everybody',()=>{
  for(const d of days(6)){
    const a=play(d),b=play(d,g=>{R.hands(g,3);R.samples(g);R.next?.(structuredClone(g));});
    assert.ok(a.g.won&&a.told.length>30,`${d} got to ${a.g.battle}, ${a.told.length}`);
    assert.deepEqual(a.told,b.told,d);assert.deepEqual(a.g,b.g,d);
  }
});
test('a game that was closed in between goes on as if it had not been',()=>{
  const a=R.fresh({daily:day}),b=R.fresh({daily:day});R.deal(a);R.deal(b);
  const c=R.mend(JSON.parse(JSON.stringify(b)));a.battle=c.battle=a.best=c.best=3;for(const g of [a,c]){g.gifts=R.rewards(g,3);R.deal(g);M.realm(g);}
  assert.deepEqual(c.gifts,a.gifts);assert.deepEqual(c.hand,a.hand);assert.deepEqual(c.map.cells.map(x=>x.name),a.map.cells.map(x=>x.name));
  assert.equal(c.daily,day);assert.equal(c.admiral??'home',D.plan(day).admiral);assert.deepEqual(c.twists,D.plan(day).twists);
});
test('the days differ, and in time everybody leads',()=>{
  const list=days(60).map(D.plan);
  assert.equal(new Set(list.map(p=>p.admiral)).size,Object.keys(admirals).length);
  assert.equal(new Set(list.flatMap(p=>p.twists)).size,dangers.length);assert.ok(list.every(p=>new Set(p.twists).size===2));
  const g=days(12).map(d=>R.fresh({daily:d}));assert.ok(new Set(g.map(g=>g.route.join())).size>1);
  for(const x of g){assert.ok(x.route.every((p,i)=>acts[i].includes(p)));assert.deepEqual(dangers.filter(d=>faces(x,d.key)).map(d=>d.key),x.twists);assert.ok(!x.danger);}
  assert.notDeepEqual(R.deal(g[0])??g[0].hand,R.deal(g[1])??g[1].hand);
});
test('it is the date in UTC',()=>{
  assert.equal(D.today(Date.parse('2026-12-29T23:59:59Z')),'2026-12-29');assert.equal(D.today(Date.parse('2026-12-30T00:00:00Z')),'2026-12-30');
  assert.equal(D.today(Date.parse('2026-12-30T01:00:00+02:00')),'2026-12-29');
  assert.equal(D.hoursLeft(Date.parse('2026-12-29T21:00:00Z')),3);assert.ok(!D.isDay('2026-13-45')&&!D.isDay('x')&&!D.isDay(null)&&D.isDay(day));
});
test('what a player has unlocked makes no difference, and nothing of it is opened or touched',()=>{
  const own=R.fresh();own.battle=own.best=4;own.records.felled={hammer:1};const was=JSON.stringify(own);
  play(day);assert.equal(JSON.stringify(own),was);
  // An ordinary game never has anything of a daily run in it.
  const odd=R.mend({...R.fresh(),twists:['dear'],records:{all:true}});assert.ok(!odd.twists&&!odd.records.all&&!odd.daily);
  // Nobody is paid for the time in between.
  const g=R.fresh({daily:day});g.best=g.battle=5;M.realm(g);g.away=1;assert.equal(R.salvage(g,1e13),0);
});
test('the best run of the day is kept',()=>{
  const book=D.empty(),run=(best,wins,won)=>({daily:day,best,maps:Math.floor(best/7),run:{wins,kills:wins*3,score:{ion:50,cruiser:20,flagship:90}},...(won?{over:{won}}:{}),try:1});
  assert.ok(D.score(book,run(4,4),cards).best);assert.ok(!D.score(book,run(3,9),cards).best);assert.equal(book.days[day].best.best,4);
  assert.ok(D.score(book,run(4,5),cards).best);assert.ok(D.score(book,run(4,1,true),cards).best);assert.ok(!D.score(book,run(20,20),cards).best);
});
test('days in a row',()=>{
  const b={best:{won:false}},of=(...l)=>Object.fromEntries(l.map(d=>[d,b]));
  assert.deepEqual(D.tally(of('2026-12-27','2026-12-28'),day),{played:2,won:0,row:2,longest:2});
  assert.equal(D.tally(of('2026-12-27','2026-12-28',day),day).row,3);assert.equal(D.tally(of('2026-12-27'),day).row,0);
  assert.deepEqual(D.tally(of('2026-12-30','2026-12-31','2027-01-01','2027-01-05'),'2027-01-05'),{played:4,won:0,row:1,longest:3});
  assert.equal(D.tally({[day]:{tries:1}},day).played,0,'one that is not finished');
});
test('the words to share give nothing away of what waits',()=>{
  const r={won:false,best:9,maps:1,wins:8,kills:30,ship:'cruiser',module:'ion',try:2,admiral:'iron',twists:['dear','holes']},s=D.share(day,r,cards);
  assert.equal(s,`Armada Fleet Daily ${day}\n🟩🟥⬛⬛ Act 2, step 3 of 7\n${admirals.iron.name} · Dear repairs + Black holes\n8 battles won, 1 boss beaten\nKey cards: Cruiser and Ion cannon\nTry 2\n${D.address}`);
  const w=D.share(day,{...r,won:true,maps:4,wins:1,module:null,try:1},cards);assert.match(w,/🟩🟩🟩🟩 The war is won/);assert.match(w,/1 battle won, 4 bosses beaten\nKey cards: Cruiser\nhttps/);
});
test('a broken diary does not stop the game',()=>{
  const mend=R.mend,read=x=>D.read(JSON.stringify(x),mend),g=R.fresh({daily:day});
  assert.deepEqual(read(null),D.empty());assert.deepEqual(read({v:1,on:true,game:{daily:'x'},days:{x:1,[day]:{tries:'a',best:{won:1}}}}),{v:1,on:false,game:null,days:{[day]:{tries:1}}});
  const b=read({v:1,on:true,game:g,days:{}});assert.ok(b.on);assert.equal(b.game.daily,day);
  assert.equal(read({v:1,on:true,game:R.fresh(),days:{}}).game,null,'an ordinary game does not belong there');
  // One that is half broken is put right, or is left out. It never keeps the player from the war of their own.
  const {twists,...bare}=g,fixed=read({v:1,on:true,game:{...bare,news:{}},days:{}});assert.deepEqual(fixed.game.twists,twists);assert.deepEqual(fixed.game.news,[]);
  assert.deepEqual(read({v:1,on:true,game:{...g,twists:[twists[0],'x']},days:{}}).game.twists,twists);
  for(const k of ['flag','seen','records','scrap','battle','best','cards'])assert.ok(!read({v:1,on:true,game:{...g,[k]:null},days:{}}).on,k);
});

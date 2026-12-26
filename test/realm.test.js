import test from 'node:test';
import assert from 'node:assert/strict';
import {cards} from '../src/fleet/cards.js';
import {legs} from '../src/fleet/career.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';

// A fleet that has come to sector i, on a map of the size of tier.
function player(i,tier,extra=[]){
  const g=R.fresh();g.battle=g.best=i*legs+(i?0:1);g.maps=tier;g.scrap=500;
  const s=(k,...m)=>({id:R.give(g,k,2).id,modules:m.map(x=>R.give(g,x,2).id)});
  g.front=[null,s('cruiser','armour'),s('cruiser','rail'),null];for(const k of ['cruiser','destroyer','fighters','shield','rail',...extra])R.give(g,k,2);
  return g;
}
const saved=g=>{const text=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(text))),text,'what is saved is what comes back');};
// A system and everything on the way to it are the player's.
const hold=(m,...list)=>{for(const i of list){const c=m.cells[i];c.own=true;delete c.guard;c.used=c.taken=true;}};

test('every map hangs together, grows with the sectors and leaves ways to choose between',()=>{
  let was=0;
  M.layouts.forEach((plan,tier)=>{for(let k=0;k<30;k++){
    const m=M.makeMap(tier,tier),home=M.home(m),boss=M.boss(m),far=M.steps(m,[home]);
    if(!k){assert.ok(m.cells.length>was,'larger than the one before');was=m.cells.length;}
    assert.equal(m.cells.filter(c=>c.kind==='home').length,1);assert.equal(m.cells.filter(c=>c.kind==='boss').length,1);
    assert.ok(far.every(Number.isFinite),'everything can be reached');assert.ok(far[boss]>=4);
    assert.ok(m.cells.every((c,i)=>M.near(m,i).every(j=>M.near(m,j).includes(i))),'both ways');
    assert.ok(new Set(m.cells.map(c=>c.r+' '+c.c)).size===m.cells.length&&new Set(m.cells.map(c=>c.name)).size===m.cells.length);
    assert.equal(m.cells.filter(c=>c.guard?.n===tier*legs).length,1,'one weak system to begin with');
    assert.ok(m.cells.every(c=>c.kind==='boss'?c.n===tier*legs+legs-1:c.n>=tier*legs&&c.n<tier*legs+legs-1));
    // No single system between the two ends, but for what lies next to them.
    for(const [i,c] of m.cells.entries())if(!['home','boss'].includes(c.kind)&&far[i]>1&&far[i]<far[boss]-1)
      assert.ok(Number.isFinite(M.steps(m,[home],j=>j!==i)[boss]),`map ${tier}: everything goes through ${i}`);
    assert.ok(['yard','event'].every(k=>m.cells.some(c=>c.kind===k)));
  }});
});
test('every system that is held weakens the boss, and one that is lost makes it stronger',()=>{
  const g=player(1,1),m=M.realm(g),boss=M.boss(m);
  assert.equal(M.might(m),1);
  const full=M.guardOf(g,boss).level,i=M.open(m).find(i=>m.cells[i].kind!=='elite');
  const said=M.might(m,[i]);hold(m,i);assert.equal(M.might(m),said,'what the panel says is what happens');assert.ok(M.guardOf(g,boss).level<full);
  assert.equal(M.might(m,[],[i]),1);
  const e=m.cells.findIndex(c=>c.kind==='elite');assert.ok(1-M.might(m,[e],[i])>2.9*(1-M.might(m)),'an elite counts for three');
  hold(m,...m.cells.keys());assert.ok(Math.abs(M.might(m)-.6)<1e-9);
});
test('a raid strikes what its arrow points at, unless somebody is there or its home is taken',()=>{
  const setup=()=>{const g=player(1,1),m=M.realm(g),[a]=M.open(m).filter(i=>m.cells[i].guard);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.raids=[{from,to:a,foe:{n:8,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];return {g,m,a,from};};
  { // Nobody there: it is lost, and can be taken back without new cards.
    const {g,m,a}=setup();M.wait(g);assert.equal(M.enemyTurn(g),false);assert.equal(m.cells[a].own,false);assert.ok(m.cells[a].guard.plain);assert.deepEqual(m.fell,[a]);assert.ok(M.open(m).includes(a));saved(g);
    const n=g.battle;M.aim(g,a);M.fought(g,true);assert.ok(m.cells[a].own);assert.equal(g.battle,n,'taken twice counts once');
  }
  { // Somebody there: a battle, and then it is safe.
    const {g,m,a,from}=setup();M.settle(g,from);const was=m.cells[from].guard.level;M.move(g,a);assert.ok(!m.due,'to fly there is free');M.wait(g);assert.equal(M.enemyTurn(g),true);assert.equal(R.enemy(g).name,'Raiders');saved(g);
    const out=M.fought(g,true);assert.ok(out.some(([ok,t])=>ok&&/safe/.test(t)));assert.ok(m.cells[a].own&&m.cells[from].guard.level<was);assert.equal(M.enemyTurn(g),false);assert.equal(m.raids.length,0);
  }
  { // Beaten there: the system is lost and the fleet is somewhere that is held.
    const {g,m,a}=setup();M.move(g,a);M.wait(g);M.enemyTurn(g);M.fought(g,false);assert.ok(!m.cells[a].own&&m.cells[m.at[0]].own);M.enemyTurn(g);saved(g);
  }
  { // The system it comes from is taken first.
    const {g,m,a,from}=setup();M.aim(g,from);const out=M.fought(g,true);assert.ok(out.some(([,t])=>/No raid on/.test(t)));assert.equal(M.enemyTurn(g),false);assert.ok(m.cells[a].own);assert.equal(m.raids.length,0);
  }
});
test('home is never raided, and raids come only from next door',()=>{
  for(let k=0;k<60;k++){
    const g=player(4,4),m=M.realm(g);for(let n=0;n<6;n++)hold(m,M.open(m).filter(i=>m.cells[i].kind!=='boss')[0]);
    m.calm=0;m.due=true;M.enemyTurn(g);assert.ok(m.raids.length>0&&m.raids.length<3);
    for(const r of m.raids){assert.notEqual(r.to,M.home(m));assert.ok(m.cells[r.to].own&&!m.cells[r.from].own&&M.near(m,r.to).includes(r.from));}
    assert.equal(new Set(m.raids.map(r=>r.to)).size,m.raids.length);
  }
});
test('a second fleet comes with the third map, and no card is in two of them',()=>{
  const g=player(2,2),before=R.command(g),m=M.realm(g);
  assert.equal(M.fleets(g),2);assert.equal(m.joined,2);assert.equal(R.command(g),before+R.perFleet);assert.equal(M.now(g),0);
  assert.ok(M.crew(g,1).length,'with ships from the hand');assert.ok(R.used(g)<=R.command(g));
  const all=()=>{const out=[];for(let f=0;f<2;f++){M.take(g,f);out.push(...g.flag.modules,...R.all(g).flatMap(s=>[s.id,...s.modules]));}M.take(g,0);return [...out,...R.hand(g).map(c=>c.id)].sort((a,b)=>a-b);};
  assert.deepEqual(all(),g.cards.map(c=>c.id).sort((a,b)=>a-b));saved(g);
  assert.equal(M.fleetOf(g,1).hull,R.fleet(g).hull,'the second has a flagship too');
  // Something lost for good leaves the fleet that is not looked at as well.
  const c=M.crew(g,1)[0];R.scrapped(g,c);assert.ok(!M.crew(g,1).includes(c));assert.deepEqual(all(),g.cards.map(c=>c.id).sort((a,b)=>a-b));saved(g);
});
test('a fleet of only its flagship guards a system, whichever fleet it is',()=>{
  for(const f of [0,1]){
    const g=player(2,2),m=M.realm(g);for(let k=0;k<2;k++){M.take(g,k);for(const r of ['front','back','wings'])g[r].fill(null);}M.take(g,1-f);
    const a=M.open(m).find(i=>m.cells[i].guard);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.at[f]=a;
    m.raids=[{from,to:a,foe:{n:15,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];
    M.wait(g);assert.equal(M.enemyTurn(g),true);assert.equal(M.now(g),f);assert.ok(m.cells[a].own);saved(g);
  }
});
test('a place nobody guards is taken by flying there, and what is there happens once',()=>{
  for(const kind of ['yard','trade','event']){
    const g=player(1,1),m=M.realm(g),i=M.open(m)[0];Object.assign(m.cells[i],{kind});delete m.cells[i].guard;
    const n=g.battle;assert.ok(M.land(g,i));assert.equal(g.battle,n+1);assert.equal(m.at[0],i);
    const s=W.arrive(g);assert.equal(W.arrive(g),s,'what is there stays');saved(g);
    if(kind==='trade'){const x=s.stock.findIndex(x=>W.cost(x.kind,x.level)<=g.scrap),had=g.scrap;assert.ok(W.buy(g,x));assert.ok(g.scrap<had);assert.equal(W.buy(g,x),null,'only once');const c=R.hand(g)[0];W.sell(g,c);assert.ok(!g.cards.includes(c));}
    delete m.stop;assert.equal(M.trades(m.cells[i]),kind==='trade');
    if(kind==='trade'){M.trade(g,i);delete m.stop;assert.ok(!M.trades(m.cells[i]));m.due=false;for(let k=0;k<M.restock;k++){M.aim(g,M.open(m).find(i=>m.cells[i].guard));M.fought(g,false);}assert.ok(M.trades(m.cells[i]),'new goods after some battles');}
    if(kind==='yard')assert.equal(M.holds(g,'yard'),1);
  }
});
test('whoever takes the boss goes on to the next sector, and what is held pays',()=>{
  const g=player(0,0),m=M.realm(g);hold(m,...m.cells.keys().filter(i=>i!==M.boss(m)));
  assert.equal(M.income(g),M.mine(m).reduce((n,i)=>n+M.pay(m.cells[i]),0));assert.equal(R.rate(g),M.income(g));
  g.away=1;assert.equal(R.salvage(g,1+3.6e6*20),R.rate(g)*R.limit);
  M.aim(g,M.boss(m));M.fought(g,true);assert.equal(g.battle,legs);assert.equal(g.maps,1);
  const next=M.realm(g);assert.equal(next.i,1);assert.equal(M.mine(next).length,1);assert.ok(M.undecided(g));saved(g);
});
test('a save from the old map goes on with everything it had, on a small map first',()=>{
  const g=player(6,0,['battleship','lance']);delete g.maps;g.battle+=3;g.best=g.battle;g.way={i:6,rows:[],links:[],taken:[1,1,1],at:1,go:true};g.foe={n:g.battle,at:{1:4}};
  const had=g.cards.map(c=>c.id);R.mend(g);const m=M.realm(g);
  assert.equal(m.i,6);assert.equal(m.plan,0);assert.deepEqual(g.cards.map(c=>c.id),had);assert.equal(g.scrap,500);assert.equal(g.battle,45);
  assert.ok(cards[R.enemy(g).front.find(Boolean).kind]);saved(g);
});
test('who beat you is weaker the next time, the boss as well',()=>{
  const g=player(1,1),m=M.realm(g),i=M.open(m).find(i=>m.cells[i].guard),was=M.settle(g,i).level;
  M.aim(g,i);let out=M.fought(g,false);assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&m.cells[i].guard.level<was);
  const boss=M.boss(m),full=M.might(m),level=M.guardOf(g,boss).level;M.aim(g,boss);out=M.fought(g,false);
  assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&M.might(m)<full&&M.guardOf(g,boss).level<level);saved(g);
});
test('a ship changes fleets with all it carries, by itself or for another one',()=>{
  const g=player(2,2,['brain']);M.realm(g);const ids=()=>g.cards.map(c=>c.id).sort((a,b)=>a-b);
  const placed=()=>[0,1].flatMap(f=>{const v=M.view(g,f);return [...v.flag.modules,...R.all(v).flatMap(s=>[s.id,...s.modules])];});
  const from={f:0,row:'front',i:1},ship=R.seatOf(g,from),brain=R.hand(g).find(c=>c.kind==='brain')??R.give(g,'brain',2);
  ship.modules=[brain.id];const used=R.used(g),n=placed().length,v=M.view(g,1),to={f:1,...R.firstSeat(v,'cruiser','front')};
  assert.equal(M.view(g,0),g);assert.equal(R.seatOf(g,to),null);
  R.remember(g);R.exchange(g,from,to);
  assert.equal(R.seatOf(g,from),null);assert.equal(R.seatOf(g,to),ship);assert.deepEqual(ship.modules,[brain.id]);
  assert.equal(R.used(g),used,'the command is shared, also what the brain saves');assert.equal(placed().length,n);assert.ok(M.crew(g,1).some(c=>c.id===ship.id));saved(g);
  // Undo reaches the fleet that is not looked at, and redo as well, from either page.
  M.take(g,1);assert.ok(g.was,'a look at the other fleet keeps it');assert.equal(g.front[to.row==='front'?to.i:0]?.id,ship.id);saved(g);
  R.undo(g);assert.equal(M.now(g),1);assert.equal(R.seatOf(g,to),null);assert.equal(R.seatOf(g,from).id,ship.id);assert.deepEqual(R.seatOf(g,from).modules,[brain.id]);saved(g);
  R.undo(g);assert.equal(R.seatOf(g,to).id,ship.id);assert.equal(R.seatOf(g,from),null);saved(g);R.undo(g);
  // Two ships change places, both with what they have.
  const other=R.seatOf(g,{f:1,row:'front',i:g.front.findIndex(Boolean)}),there={f:1,row:'front',i:g.front.findIndex(Boolean)};
  R.exchange(g,from,there);assert.equal(R.seatOf(g,from).id,other.id);assert.equal(R.seatOf(g,there).id,ship.id);assert.equal(R.used(g),used);
  assert.equal(new Set(placed()).size,placed().length,'nothing is in two places');assert.ok(placed().every(id=>ids().includes(id)));saved(g);
  // Taken off from the page beside it.
  R.lift(g,'front',from.i,0);assert.equal(R.seatOf(g,from),null);assert.ok(R.hand(g).some(c=>c.id===other.id));saved(g);
});

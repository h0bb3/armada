import test from 'node:test';
import assert from 'node:assert/strict';
import {cards} from '../src/fleet/cards.js';
import {legs,acts,actOf,last} from '../src/fleet/career.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';

// A fleet that has come to act i.
function player(i,extra=[]){
  const g=R.fresh();g.battle=g.best=i*legs+(i?0:1);g.maps=i;g.route=[0,2,4,5];g.scrap=500;
  for(const k of ['cruiser','destroyer','fighters','shield','rail',...extra])R.give(g,k,2);
  R.give(g,'cruiser',2,['armour']);R.give(g,'cruiser',2,['rail']);R.deal(g);R.auto(g);
  return g;
}
const saved=g=>{const text=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(text))),text,'what is saved is what comes back');};
// A system and everything on the way to it are the player's.
const hold=(m,...list)=>{for(const i of list){const c=m.cells[i];c.own=true;delete c.guard;c.used=c.taken=true;}};

test('every map hangs together, and there is never time for all of it',()=>{
  assert.equal(M.layouts.length,acts.length);
  M.layouts.forEach((plan,act)=>{for(let k=0;k<30;k++){
    const m=M.makeMap(act),home=M.home(m),boss=M.boss(m);assert.equal(boss,M.lair(m),'the boss begins at home');const far=M.steps(m,[home]);
    assert.equal(m.cells.filter(c=>c.kind==='home').length,1);assert.equal(m.cells.filter(c=>c.kind==='boss').length,1);
    assert.ok(far.every(Number.isFinite),'everything can be reached');
    assert.ok(m.cells.every((c,i)=>M.near(m,i).every(j=>M.near(m,j).includes(i))),'both ways');
    assert.ok(new Set(m.cells.map(c=>c.r+' '+c.c)).size===m.cells.length&&new Set(m.cells.map(c=>c.name)).size===m.cells.length);
    assert.ok(m.cells.every(c=>c.kind==='boss'?c.n===act*legs+legs-1:c.n>=act*legs&&c.n<act*legs+legs-1));
    assert.equal(M.toGo(m),plan.rest+far[boss],'how far it is can be seen from the first turn');assert.ok(m.cells.length-2>=plan.turns,'and there is more than enough to take');
    if(act<last){
      if(!act)assert.equal(m.cells.filter(c=>c.guard?.n===0).length,1,'one weak system to begin with');
      // No single system between the two ends, but for what lies next to them.
      for(const [i,c] of m.cells.entries())if(!['home','boss'].includes(c.kind)&&far[i]>1&&far[i]<far[boss]-1)
        assert.ok(Number.isFinite(M.steps(m,[home],j=>j!==i)[boss]),`map ${act}: everything goes through ${i}`);
    }
    assert.ok(m.cells.some(c=>c.kind==='yard'));
  }});
});
test('the boss waits for some turns, and then it comes one system closer every turn',()=>{
  const g=player(1),m=M.realm(g);m.calm=99;const lair=M.boss(m),rest=m.chief.rest,far=M.route(m).length;
  for(let n=M.toGo(m)-1;n>0;n--){
    const said=M.march(m);M.wait(g);assert.equal(M.toGo(m),n,'the refit knows');const seen=M.ahead(m),was=M.boss(m);assert.equal(M.enemyTurn(g),false);
    assert.equal(M.toGo(m),n);assert.deepEqual([M.boss(m),m.chief.rest,M.toGo(m)],[said.at,said.rest,said.away],'what the panel says is what happens');assert.equal(M.boss(seen),M.boss(m));
    if(m.chief.hunted===0)assert.equal(M.boss(m),lair);else assert.equal(M.steps(m,[was])[M.boss(m)],Math.min(1+Math.floor((m.chief.hunted-1)/4),far),'as fast as it says');assert.ok(!M.pressed(m));saved(g);
  }
  assert.ok(m.turn>=rest+2&&m.turn<rest+far,'faster than one system a turn in the end, or as fast');
  M.wait(g);assert.equal(M.enemyTurn(g),true);assert.ok(M.cornered(m)&&M.pressed(m));assert.equal(M.boss(m),m.at);assert.equal(M.target(g).kind,'boss');assert.equal(m.raids.length,0);assert.equal(M.toGo(m),0);saved(g);
  // A battle nobody won: it is worn, and comes again at once.
  const was=M.might(m);M.fought(g,false);assert.ok(M.might(m)<was);assert.equal(M.enemyTurn(g),true);assert.ok(M.cornered(m));
  const had=g.scrap;M.fought(g,true);assert.equal(g.scrap,had,'nobody struck first');assert.equal(g.battle,2*legs);assert.ok(!g.won);
});
test('it follows the fleet, burns what it passes and can be led away and outrun',()=>{
  for(let k=0;k<40;k++){
    const g=player(1+k%2),m=M.realm(g);m.calm=99;m.chief.rest=0;hold(m,...m.cells.keys().filter(i=>i!==M.boss(m)));
    for(let n=0;n<30;n++){
      const all=M.mine(m).filter(i=>M.march(m,i).away);if(!all.length)break;
      const to=all[Math.floor(Math.random()*all.length)],said=M.march(m,to),held=M.mine(m).length,d=M.steps(m,[to])[M.boss(m)],v=M.pace(m);
      M.wait(g,to);assert.equal(M.enemyTurn(g),false,'it was told that it would not get there');
      assert.equal(m.at,to);assert.equal(M.steps(m,[to])[M.boss(m)],d-v,'closer to where the fleet is');assert.equal(M.mine(m).length,held-said.burns.length);assert.ok(said.burns.length<=v);
      for(const i of said.burns){assert.ok(m.cells[i].gone&&m.fell.includes(i)&&m.news.some(x=>x.includes('burned')&&x.includes(m.cells[i].name)));assert.notEqual(m.cells[i].kind,'home');}
      assert.ok(m.cells[M.home(m)].own,'home never falls');saved(g);
    }
  }
  // Of two ways that are as short it takes the one that is not yours.
  const g=player(1),m=M.realm(g),b=M.boss(m),d=M.steps(m,[m.at]),ways=M.near(m,b).filter(i=>d[i]===d[b]-1);
  if(ways.length>1){hold(m,ways[0]);assert.equal(M.route(m)[0],ways[1]);}
});
test('nobody runs for ever, and what is burned still weakens the boss',()=>{
  for(let act=0;act<4;act++)for(let k=0;k<30;k++){
    const g=player(act),m=M.realm(g),wide=Math.max(...m.cells.map((_,i)=>Math.max(...M.steps(m,[i]))));m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.7));
    let n=0;for(;;){
      // As far away from it as the map allows, or anywhere.
      const all=M.mine(m).map(i=>[M.march(m,i).away,Math.random(),i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]),was=M.might(m);
      M.wait(g,k%3?all[0][2]:all[Math.floor(Math.random()*all.length)][2]);if(M.enemyTurn(g))break;assert.equal(M.might(m),was,'it burns them, and is worn by it');n++;
      assert.ok(n<=M.layouts[act].rest+4*wide,'it has to end');
    }
    assert.ok(M.cornered(m));saved(g);
  }
});
test('the refit knows what a turn does to the reward, and a turn that was waited is told',()=>{
  const g=player(1),m=M.realm(g);m.calm=99;M.wait(g);assert.equal(m.trail.at(-1).how,'waited');const seen=M.ahead(m);assert.ok(M.early(seen)<M.early(m));M.enemyTurn(g);assert.equal(M.early(seen),M.early(m));assert.equal(seen.chief.rest,m.chief.rest);
});
test('an old map with a battle under way goes on with the same battle',()=>{
  for(let act=0;act<3;act++)for(const left of [0,1,2,4])for(const how of ['boss','last',0,1,2]){
    const g=player(act),m=M.realm(g),lair=M.lair(m);hold(m,...m.cells.keys().filter(i=>i!==lair&&Math.random()<.6));m.at=M.mine(m).at(-1);
    const open=M.open(m).filter(i=>i!==lair&&m.cells[i].guard),to=how==='boss'||how==='last'?lair:open[how];if(to===undefined)continue;
    const guard=structuredClone(to===lair?m.chief.guard:M.settle(g,to)),held=M.mine(m);m.cells[lair].guard=m.chief.guard;delete m.chief;delete m.turn;m.left=left;m.aim={to,...(how==='last'?{last:true}:{})};
    if(how!=='last'){const only=structuredClone(g);delete only.fight;R.mend(only);assert.equal(only.map.aim,null,'it was only chosen');assert.equal(M.toGo(only.map),Math.max(1,left));}
    g.fight={seed:1};R.mend(g);assert.equal(M.target(g).kind,guard.kind);assert.equal(M.target(g).n,guard.n);assert.equal(!!m.aim.last,how==='last');
    const gone=held.filter(i=>!m.cells[i].own);assert.ok(gone.length<2&&gone.every(i=>i===M.boss(m)));if(how==='last'||how==='boss')assert.equal(gone.length,0,'nothing burns for it');saved(g);
  }
});
test('an old game before its first battle still has it to fight',()=>{
  const g=R.fresh(),m=M.realm(g),to=m.aim.to;m.cells[M.lair(m)].guard=m.chief.guard;delete m.chief;delete m.turn;m.left=6;R.mend(g);assert.equal(m.aim.to,to);assert.equal(M.target(g).kind,'fight');assert.equal(M.toGo(m),6);saved(g);
});
test('the refit counts without what raiders are about to take',()=>{
  let met=0;for(let k=0;k<60;k++){
    const g=player(2),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));m.at=M.home(m);
    const w=M.mine(m).filter(i=>i!==m.at).flatMap(to=>M.near(m,to).filter(f=>m.cells[f].guard&&!m.cells[f].own).map(from=>({from,to})))[0];if(!w)continue;
    m.raids=[{...w,foe:{n:9,kind:'fight',of:1,level:1,hull:.8,plain:true,raid:true}}];M.wait(g);const seen=M.ahead(m),told=[M.might(seen),M.income({...g,map:seen}),M.open(seen).filter(i=>i!==w.to)];M.enemyTurn(g);assert.deepEqual(told,[M.might(m),M.income(g),M.open(m).filter(i=>i!==w.to)],'and what can be reached');met++;
  }
  assert.ok(met>20);
});
test('a retreat goes to the nearest one, also when the way there is cut',()=>{
  const g=player(2),m=M.realm(g),d=M.steps(m,[M.home(m)]),far=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)).sort((a,b)=>d[b]-d[a])[0],by=M.steps(m,[far]),two=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)&&i!==M.home(m)&&by[i]===2)[0],three=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)&&i!==M.home(m)&&by[i]===3)[0];
  hold(m,far,two,three);m.at=m.chief.at=far;m.chief.rest=0;m.aim={to:far,last:true};M.left(g);assert.equal(m.at,two);
});
test('a raid does not change what the boss was going to do, and it burns before raiders come',()=>{
  let met=0;
  for(let k=0;k<200;k++){
    const g=player(1+k%2),m=M.realm(g);m.chief.rest=0;m.chief.hunted=k%6;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));
    const ways=M.mine(m).filter(i=>i!==M.home(m)).flatMap(to=>M.near(m,to).filter(f=>m.cells[f].guard&&!m.cells[f].own).map(from=>({from,to})));if(!ways.length)continue;
    const to=M.home(m),on=M.march(m,to).burns,r=ways.find(w=>on.includes(w.to))??ways[Math.floor(Math.random()*ways.length)];m.raids=[{...r,foe:{n:9,kind:'fight',of:1,level:1,hull:.8,plain:true,raid:true}}];
    const said=M.march(m,to);M.wait(g,to);const caught=M.enemyTurn(g);assert.equal(caught,!said.away);assert.equal(M.boss(m),said.at);for(const i of said.burns)assert.ok(m.cells[i].gone);
    if(said.burns.includes(r.to)){met++;assert.ok(!m.cells[r.to].guard,'nobody else has it');}else if(!caught)assert.ok(!m.cells[r.to].own&&!m.cells[r.to].gone,'it can be taken back');
  }
  assert.ok(met>3);
});
test('the boss is met where it is, and its lair is empty then',()=>{
  const g=player(1),m=M.realm(g),lair=M.lair(m);m.calm=99;m.chief.rest=0;
  while(!M.open(m).includes(M.boss(m))){const to=M.open(m)[0],c=m.cells[to];hold(m,to);if(M.march(m).away<1)break;M.wait(g);if(M.enemyTurn(g))break;}
  assert.ok(M.open(m).includes(M.boss(m)));const at=M.boss(m),was=m.cells[at].guard;assert.notEqual(at,lair);
  assert.equal(M.guardOf(g,at).kind,'boss');hold(m,...M.near(m,lair));assert.ok(!M.open(m).includes(lair),'there is nothing to take in the lair');
  M.aim(g,at);assert.equal(R.enemy(g).boss,true);assert.equal(m.cells[at].guard,was,'whoever held the system is still there');saved(g);
  const n=g.battle;M.fought(g,true);assert.equal(g.battle,2*legs);assert.ok(n<g.battle);
});
test('whoever goes to the boss early is paid for it, and behind the last one there is nothing',()=>{
  const g=player(1),m=M.realm(g),pay=M.early(m),had=g.scrap;assert.ok(pay>0);M.aim(g,M.boss(m));M.fought(g,true);assert.equal(g.scrap,had+pay);
  const e=player(last);M.aim(e,M.boss(M.realm(e)));M.fought(e,true);assert.equal(e.won,true);assert.equal(e.battle,last*legs);
  // The page can be opened again after it.
  R.end(e,last*legs+6,'x',0,true);saved(e);assert.ok(R.enemy(e).name);assert.equal(e.over.won,true);
});
test('every system that is held weakens the boss, and one that is lost makes it stronger',()=>{
  const g=player(1),m=M.realm(g),boss=M.boss(m);
  assert.equal(M.might(m),1);
  const full=M.guardOf(g,boss).level,i=M.open(m).find(i=>m.cells[i].kind!=='elite');
  const said=M.might(m,[i]);hold(m,i);assert.equal(M.might(m),said,'what the panel says is what happens');assert.ok(M.guardOf(g,boss).level<full);
  assert.equal(M.might(m,[],[i]),1);
  const e=m.cells.findIndex(c=>c.kind==='elite');assert.ok(1-M.might(m,[e],[i])>2.9*(1-M.might(m)),'an elite counts for three');
  hold(m,...m.cells.keys());assert.ok(Math.abs(M.might(m)-.6)<1e-9);
});
test('a raid strikes what its arrow points at, unless somebody is there or its home is taken',()=>{
  const setup=()=>{const g=player(1),m=M.realm(g),[a]=M.open(m).filter(i=>m.cells[i].guard);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.raids=[{from,to:a,foe:{n:8,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];return {g,m,a,from};};
  { // Nobody there: it is lost, and can be taken back without new cards.
    const {g,m,a}=setup();M.wait(g);assert.equal(M.enemyTurn(g),false);assert.equal(m.cells[a].own,false);assert.ok(m.cells[a].guard.plain);assert.deepEqual(m.fell,[a]);assert.ok(M.open(m).includes(a));saved(g);
    const n=g.battle;M.aim(g,a);M.fought(g,true);assert.ok(m.cells[a].own);assert.equal(g.battle,n,'taken twice counts once');
  }
  { // Somebody there: a battle, and then it is safe.
    const {g,m,a,from}=setup();M.settle(g,from);const was=m.cells[from].guard.level;M.move(g,a);assert.ok(!m.due,'to fly there is free');M.wait(g);assert.equal(M.enemyTurn(g),true);assert.equal(R.enemy(g).name,'Raiders');saved(g);
    const out=M.fought(g,true);assert.ok(out.some(([ok,t])=>ok&&/safe/.test(t)));assert.ok(m.cells[a].own&&m.cells[from].guard.level<was);assert.equal(M.enemyTurn(g),false);assert.equal(m.raids.length,0);
  }
  { // Beaten there: the system is lost and the fleet is somewhere that is held.
    const {g,m,a}=setup();M.move(g,a);M.wait(g);M.enemyTurn(g);M.fought(g,false);assert.ok(!m.cells[a].own&&m.cells[m.at].own);M.enemyTurn(g);saved(g);
  }
  { // The system it comes from is taken first.
    const {g,m,a,from}=setup();M.aim(g,from);const out=M.fought(g,true);assert.ok(out.some(([,t])=>/No raid on/.test(t)));assert.equal(M.enemyTurn(g),false);assert.ok(m.cells[a].own);assert.equal(m.raids.length,0);
  }
});
test('home is never raided, and raids come only from next door',()=>{
  for(let k=0;k<60;k++){
    const g=player(2),m=M.realm(g);for(let n=0;n<4;n++)hold(m,M.open(m).filter(i=>m.cells[i].kind!=='boss')[0]);
    m.calm=0;m.due=true;m.chief.rest=5;M.enemyTurn(g);assert.equal(m.raids.length,1);
    for(const r of m.raids){assert.notEqual(r.to,M.home(m));assert.ok(m.cells[r.to].own&&!m.cells[r.from].own&&M.near(m,r.to).includes(r.from));}
    assert.equal(new Set(m.raids.map(r=>r.to)).size,m.raids.length);
  }
});
test('the flagship alone guards a system',()=>{
  const g=player(2),m=M.realm(g),a=m.cells.findIndex((c,i)=>c.guard&&c.kind!=='boss'&&M.near(m,i).some(k=>m.cells[k].guard));R.clearBoard(g);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.at=a;
  m.raids=[{from,to:a,foe:{n:15,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];
  M.wait(g);assert.equal(M.enemyTurn(g),true);assert.ok(m.cells[a].own);assert.ok(M.guarded(g,a));saved(g);
});
test('a place nobody guards is taken by flying there, and what is there happens once',()=>{
  for(const kind of ['yard','trade','event']){
    const g=player(1),m=M.realm(g),i=M.open(m)[0];Object.assign(m.cells[i],{kind});delete m.cells[i].guard;
    const n=g.battle;assert.ok(M.land(g,i));assert.equal(g.battle,n+1);assert.equal(m.at,i);
    const s=W.arrive(g);assert.equal(W.arrive(g),s,'what is there stays');saved(g);
    if(kind==='trade'){const x=s.stock.findIndex(x=>W.priced(x)<=g.scrap),had=g.scrap;assert.ok(W.buy(g,x));assert.ok(g.scrap<had);assert.equal(W.buy(g,x),null,'only once');const c=R.loose(g)[0];W.sell(g,c);assert.ok(!g.cards.includes(c));}
    delete m.stop;assert.equal(M.trades(m.cells[i]),kind==='trade');
    if(kind==='trade'){M.trade(g,i);delete m.stop;assert.ok(!M.trades(m.cells[i]));m.due=false;for(let k=0;k<M.restock;k++){M.aim(g,M.open(m).find(i=>m.cells[i].guard));M.fought(g,false);}assert.ok(M.trades(m.cells[i]),'new goods after some battles');}
    if(kind==='yard')assert.equal(M.holds(g,'yard'),1);
  }
});
test('whoever takes the boss goes on to the next sector, and what is held pays',()=>{
  const g=player(0),m=M.realm(g);hold(m,...m.cells.keys().filter(i=>i!==M.boss(m)));
  assert.equal(M.income(g),M.mine(m).reduce((n,i)=>n+M.pay(m.cells[i]),0));assert.equal(R.rate(g),M.income(g));
  g.away=1;assert.equal(R.salvage(g,1+3.6e6*20),R.rate(g)*R.limit);
  M.aim(g,M.boss(m));M.fought(g,true);assert.equal(g.battle,legs);assert.equal(g.maps,1);
  const next=M.realm(g);assert.equal(next.i,1);assert.equal(M.mine(next).length,1);assert.ok(M.undecided(g));saved(g);
});
test('a game from before the war had an end goes on in the act it had come to',()=>{
  for(const [old,battle,act] of [[0,3,0],[1,10,1],[2,16,2],[4,30,2],[6,45,2],[13,96,2]]){
    const g=player(0,['battleship','lance']);delete g.route;delete g.records.beat;g.battle=g.best=battle;g.maps=old;g.records.far=battle;g.map={i:old,plan:3,cells:[]};
    const had=g.cards.map(c=>c.id);R.mend(g);const m=M.realm(g);
    assert.equal(m.i,act,`battle ${battle}`);assert.equal(actOf(g.battle),act);assert.ok(g.route.every((p,i)=>acts[i].includes(p)));assert.equal(m.chief.rest,M.layouts[act].rest);
    assert.deepEqual(g.cards.map(c=>c.id),had);assert.equal(g.scrap,500);assert.ok(cards[R.enemy(g).front.find(Boolean)?.kind??'cruiser']);saved(g);
    assert.equal(g.records.open,old?1:undefined,`${JSON.stringify([old,g.records])} `+'what a boss had opened stays open');
  }
});
test('a game from the old second sector is in the second act, with what it had opened',()=>{
  for(const [n,act] of [[7,1],[10,1],[14,2],[23,2],[70,2]]){
    const g=R.fresh();delete g.route;delete g.records.beat;g.battle=g.best=n;g.spent=true;g.gifts={level:2,at:n-1,kind:'boss',won:n,picks:[['rail','ion']]};
    R.mend(g);saved(g);assert.equal(g.battle,act*legs,`from ${n}`);assert.equal(g.best,g.battle);assert.equal(g.records.open,1);assert.equal(g.records.beat.home,0);assert.ok(g.spent&&g.gifts,'the prize and the refit are still there');
    assert.ok(!('won' in g.records));
  }
});
test('who beat you is weaker the next time, the boss as well',()=>{
  const g=player(1),m=M.realm(g),i=M.open(m).find(i=>m.cells[i].guard),was=M.settle(g,i).level;
  M.aim(g,i);let out=M.fought(g,false);assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&m.cells[i].guard.level<was);
  const boss=M.boss(m),full=M.might(m),level=M.guardOf(g,boss).level;M.aim(g,boss);out=M.fought(g,false);
  assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&M.might(m)<full&&M.guardOf(g,boss).level<level);saved(g);
});
test('a retreat costs the ground and one ship, also from a boss that has come',()=>{
  const g=R.fresh();g.battle=g.best=5;g.xp=300;for(const k of ['cruiser','bombers','medic'])R.give(g,k,2,['shield']);const m=M.realm(g),b=M.boss(m);
  const mine=m.cells.map((c,i)=>i).filter(i=>!['home','boss','elite'].includes(m.cells[i].kind)).slice(0,3);for(const i of mine){m.cells[i].own=true;delete m.cells[i].guard;}
  m.at=mine[1];m.calm=99;m.chief.rest=0;m.chief.at=M.near(m,m.at).find(i=>!m.cells[i].own)??M.near(m,m.at)[0];m.due=true;R.deal(g);assert.equal(M.toGo(m),0,'the refit before it says so');assert.ok(M.enemyTurn(g));
  for(let n=0;M.escape(g);n++){
    assert.ok(n<40,'it ends');const i=M.ground(g),told=M.refuge(g),ships=R.deck(g).length,mods=g.cards.filter(c=>!c.modules).length;assert.ok(m.cells[i].own&&m.cells[i].kind!=='home');
    R.regroup(g);const gone=R.rearguard(g,()=>.5),said=M.left(g);
    assert.equal(R.deck(g).length,ships-1);assert.equal(g.cards.filter(c=>!c.modules).length,mods,'its modules stay');assert.ok(gone.kind&&R.open(g));
    assert.ok(m.cells[i].gone&&!m.cells[i].own&&M.boss(m)===i,'the boss stands where it burned');assert.ok(said.some(([,x])=>/is burned/.test(x))&&said.some(([,x])=>/behind you/.test(x)));
    assert.deepEqual([m.at,M.toGo(m)],[told.to,told.away],'as it was told');assert.ok(!m.aim&&M.toGo(m)>0&&m.cells[m.at].own,'there is always another turn');
    assert.equal(M.enemyTurn(g),false,'and it does not come before it is used');
    while(!M.cornered(m)){M.wait(g);M.enemyTurn(g);}
    if(R.deck(g).length<3)break;
  }
  const home=R.fresh();home.battle=5;const h=M.realm(home);h.chief.at=h.at;h.aim={to:h.at,last:true};assert.ok(!M.escape(home),'home is the last stand');
});
test('a map from before the boss could move goes on with as many turns',()=>{
  for(const [left,last] of [[6],[3],[1],[0,true]]){
    const g=player(1),m=M.realm(g),lair=M.lair(m);hold(m,M.open(m)[0]);m.at=M.mine(m).at(-1);m.cells[lair].guard={...m.chief.guard,level:9};delete m.chief;delete m.turn;m.left=left;if(last)m.aim={to:lair,last:true};
    R.mend(g);assert.equal(m.left,undefined);assert.equal(m.cells[lair].guard,undefined);assert.equal(m.chief.guard.level,9);assert.equal(m.turn,M.layouts[1].turns-left);
    if(last){assert.equal(M.boss(m),m.at);assert.equal(m.aim.to,m.at);assert.ok(M.cornered(m)&&M.target(g).kind==='boss');}
    else assert.equal(M.toGo(m),left,'as many as it had');
    saved(g);
  }
  for(const bad of [null,'x',{},{at:99,rest:'x'},{at:-1,guard:{kind:'fight'}}]){const g=player(0),m=M.realm(g);m.chief=bad;R.mend(g);assert.ok(m.cells[M.boss(m)]&&M.guardOf(g,M.boss(m)).kind==='boss'&&Number.isFinite(M.toGo(m)));saved(g);}
});
test('the deck is more ready the stronger it is',async()=>{
  const {readiness,scale}=await import('../src/fleet/ready.js'),{course}=await import('../src/fleet/hindsight.js');
  const g=R.fresh();g.battle=g.best=5;M.realm(g);const ask=()=>readiness(R.samples(g),M.trials(g,scale)),weak=ask();
  for(const c of [g.flag,...R.deck(g)])c.level+=5;const strong=ask();assert.ok(weak>0&&strong>weak+.2,`${weak} ${strong}`);assert.equal(ask(),strong,'the same deck, the same number');
  const t=(kind,name,r)=>({kind,name,how:'won',r}),p=course({from:.4,trail:[t('fight','A',.5),t('yard','B',.51),t('fight','C',.7)]});
  assert.equal(p.to,70);assert.equal(p.turns[p.least].name,'B');assert.equal(course({trail:[]}),null);assert.equal(course({from:.4,trail:[t('fight','A',.5),t('fight','B',.6)]}).least,undefined,'nothing is blamed when all did the same');
  // A turn nobody counted is not blamed, and the one after it is not praised.
  const q=course({from:.4,trail:[t('fight','A',.5),t('fight','B'),t('yard','C',.6),t('fight','D',.8)]});assert.deepEqual(q.turns.map(x=>x.up),[10,null,null,20]);assert.equal(q.least,undefined);assert.equal(course({from:.42,trail:[t('fight','A',.41),t('fight','B',.4),t('fight','C',.39)]}).least,undefined,'the same every time');assert.equal(course({trail:[t('fight','A',.5),t('fight','B',.6)]}).turns[0].up,null);
});
test('what fell in the battle can be the one that is lost, and what is held after it sets the prices',()=>{
  const g=R.fresh();g.battle=5;for(const c of R.deck(g).slice(1))R.scrapped(g,c);const c=R.deck(g)[0];c.down=true;assert.equal(R.rearguard(g).id,c.id);assert.equal(R.crew(g).length,0);assert.equal(R.rearguard(g),null,'nobody is left to ask');
  const m=M.realm(g);assert.ok(R.samples(g).every(f=>[...f.front,...f.back].filter(Boolean).length),'the reserves fight as well');
  // At home the system next to the enemy is no shelter for the others.
  const far=m.cells.findIndex(c=>!['home','boss'].includes(c.kind));m.cells[far].own=true;m.at=M.home(m);m.aim={to:M.open(m).find(i=>i!==far&&i!==M.boss(m))};assert.equal(M.ground(g),far);
  // A save that was written by hand.
  for(const bad of [{},[null],[{kind:1}],'x',[{kind:'fight',name:'A',how:'won',r:'x'}]]){m.trail=bad;m.from='x';M.placed(m);assert.ok(Array.isArray(m.trail)&&m.from===undefined&&m.trail.every(x=>x.r===undefined));}
});
test('scrap that was spent on the way was not there for something else',()=>{
  const g=R.fresh();g.scrap=16;R.deal(g);g.scrap=30;R.spent(g);assert.equal(g.could.scrap,16);g.scrap=19;R.spent(g);g.scrap=40;R.spent(g);assert.equal(g.could.scrap,0,'also when more came in than went out');for(const bad of [true,'x',3,null])R.spent({scrap:1,could:bad});
  const m=M.realm(g);m.trail=[{kind:'fight',name:'A',how:'won'}];M.asks(m,1,'one');M.readied(m,1,.5);M.asks(m,1,'one');assert.equal(m.trail[0].r,.5,'the same deck keeps its number');M.asks(m,1,'two');assert.equal(m.trail[0].r,undefined);
});

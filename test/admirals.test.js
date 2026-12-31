import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import {admirals,dangers,levels,hard,openTo,free,bossFell,wonAt,faces} from '../src/fleet/admirals.js';
import {doctrines,silence,hullBy,gunsBy} from '../src/fleet/combos.js';
import {cards,enemyFleet} from '../src/fleet/cards.js';
import {fight} from '../src/fleet/combat.js';
import {threatOf} from '../src/fleet/threat.js';

const who=Object.keys(admirals),near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} is not ${b}`);
// A deck of one kind, and all of it on the board.
const own=(g,kind)=>R.deck(g).find(c=>c.kind===kind);

test('each admiral begins with a deck of their own and one rule',()=>{
  for(const k of who){
    const a=admirals[k],g=R.fresh({admiral:k});
    assert.equal(R.deck(g).length,10,k);assert.deepEqual(R.deck(g).map(c=>c.kind).sort(),a.deck.map(x=>x.split('+')[0]).sort(),k);
    assert.deepEqual(g.doctrines,a.rule?[a.rule]:[],k);
    // Nothing is loose, and everything sits where it does something.
    for(const c of [...R.deck(g),g.flag])for(const id of c.modules??[])assert.ok(R.card(g,id),k);
    R.auto(g);assert.ok(R.used(g)<=R.command(g)&&R.all(g).length>1,`${k} can fight at once`);
    g.records.beat={home:1};g.records.won={home:1};const copy=JSON.parse(JSON.stringify(g));R.mend(copy);assert.deepEqual(copy.doctrines,g.doctrines);assert.equal(copy.admiral,k==='home'?undefined:k);
  }
  assert.ok(who.filter(k=>k!=='home').length>=3);
  assert.equal(new Set(who.map(k=>admirals[k].name)).size,who.length);
});

test('the rule of an admiral is never offered as a doctrine',()=>{
  const theirs=who.map(k=>admirals[k].rule).filter(Boolean);
  for(const k of theirs)assert.ok(doctrines[k].own,k);
  for(let i=0;i<60;i++){
    const g=R.fresh();g.battle=g.best=7;g.maps=1;g.run.wins=7;const at=R.rewards(g,6,{kind:'boss',won:6});
    for(const k of at.doctrines??[])assert.ok(!doctrines[k].own,k);
  }
});

test('what the three rules do',()=>{
  const iron=R.fresh({admiral:'iron'}),deck=R.fresh({admiral:'deck'}),home=R.fresh();
  assert.equal(R.costIn(iron,'battleship'),cards.battleship.cost-1);assert.equal(R.costIn(iron,'fighters'),cards.fighters.cost+1);
  assert.equal(R.costIn(deck,'battleship'),cards.battleship.cost+1);assert.equal(R.costIn(home,'battleship'),cards.battleship.cost);
  near(gunsBy(['deck'],'bombers'),1.15);near(gunsBy(['deck'],'cruiser'),1);near(hullBy(['shadow'],'cruiser'),.9);near(hullBy(['shadow'],'fighters'),1);
  // Wings of a carrier admiral come back, ships do not.
  deck.battle=1;const w=own(deck,'fighters'),d=own(deck,'destroyer'),fell=[w,d].map(c=>({side:0,hp:0,max:1,kind:c.kind,spec:{id:c.id}}));
  const out=R.fallen(deck,[{side:0,row:'flag',hp:1,max:1,spec:{}},...fell]);
  assert.ok(!w.down&&!w.hurt);assert.ok(d.down);assert.deepEqual(out.gone.map(c=>c.id),[d.id]);
  // Nobody shoots at a stealth admiral for the first seconds.
  const g=R.fresh({admiral:'shadow'});R.auto(g);
  for(let i=0;i<20;i++){
    const r=fight(R.fleet(g),enemyFleet(4,1),{log:true}),theirs=r.events.filter(e=>e.u.side===1),mine=r.events.filter(e=>!e.u.side);
    assert.ok(theirs.every(e=>e.t>=silence),`${Math.min(...theirs.map(e=>e.t))}`);assert.ok(mine.some(e=>e.t<silence));
  }
});

test('a boss brings an admiral, and only a war that is won opens the next danger',()=>{
  const g=R.fresh();assert.equal(openTo(g.records),0);assert.ok(free(g.records,'deck')&&!free(g.records,'iron')&&!free(g.records,'shadow'));
  assert.deepEqual(bossFell(g),{level:null,admirals:['iron'],finds:[]});assert.equal(openTo(g.records),0);
  assert.deepEqual(bossFell(g),{level:null,admirals:[],finds:[]},'the same one again opens nothing');
  assert.deepEqual(bossFell(g,true),{level:1,admirals:['shadow'],finds:[]});assert.equal(openTo(g.records),1);
  const n=R.anew(g,{admiral:'iron',danger:1});assert.equal(n.admiral,'iron');assert.equal(n.danger,1);
  assert.deepEqual(bossFell(n),{level:null,admirals:[],finds:[]});assert.deepEqual(bossFell(n,true),{level:2,admirals:[],finds:['raider']});assert.equal(wonAt(n.records,'iron'),1);assert.equal(wonAt(n.records,'home'),0);
  // The next game is as the last one, and what was won stays.
  const m=R.anew(n);assert.equal(m.admiral,'iron');assert.equal(m.danger,1);assert.equal(openTo(m.records),2);
  m.records.won.home=levels-1;const top=R.anew(m,{admiral:'home',danger:levels});assert.equal(bossFell(top,true).level,null);assert.equal(openTo(top.records),levels);
});

test('an old save has what it has won, and a broken one is mended',()=>{
  const g=R.fresh();delete g.route;delete g.records.beat;g.records.far=9;R.mend(g);assert.equal(openTo(g.records),1);assert.equal(g.records.far,undefined);
  // Whoever had come further keeps that too, once and for all.
  const far=R.fresh();delete far.route;far.records.beat={iron:3};R.mend(far);R.mend(far);assert.equal(openTo(far.records),4);assert.ok(free(far.records,'shadow')&&free(far.records,'iron'));
  for(const bad of [0,-1,19,1.5,'2',null]){far.records.open=bad;R.mend(far);assert.equal(openTo(far.records),0,String(bad));}
  const n=R.fresh();R.mend(n);assert.equal(openTo(n.records),0);
  for(const bad of ['oops',[],7,null]){n.records=bad;R.mend(n);assert.deepEqual(n.records,{},'a broken record');n.records={beat:{}};}
  // Nothing that is locked can be had by a broken save, and none of them stops the game.
  for(const bad of ['nobody','iron',{toString:0},7,null]){n.admiral=bad;n.danger=0;R.mend(n);assert.equal(n.admiral,undefined);assert.deepEqual(n.doctrines,[]);}
  for(const bad of [99,-1,1.5,'x',{toString:0},null,NaN]){n.danger=bad;R.mend(n);assert.equal(n.danger,undefined);}
  n.records={beat:{home:1},won:{home:1}};Object.assign(n,{admiral:'shadow',danger:99});R.mend(n);assert.equal(n.admiral,'shadow');assert.equal(n.danger,2);assert.deepEqual(n.doctrines,['shadow']);n.admiral='iron';R.mend(n);assert.deepEqual(n.doctrines,['iron']);
  for(const beat of ['x',null,[],{home:'9',nobody:4},{home:NaN},{home:77},{home:-1}]){n.records={beat,won:beat};R.mend(n);assert.equal(openTo(n.records),0,JSON.stringify(beat));}
});

test('each danger does what it says, and holds on all levels above',()=>{
  const at=(danger,more={})=>Object.assign(R.fresh({danger}),{battle:3,best:3},more);
  dangers.forEach((d,i)=>{for(let n=0;n<=levels;n++)assert.equal(faces({danger:n},d.key),n>i,`${d.key} at ${n}`);});
  // The same fleet meets the same guards by the same dice: only the danger differs.
  const guards=danger=>{
    let s=7;const was=Math.random;Math.random=()=>(s=s*16807%2147483647)/2147483647;
    try{const g=at(danger),m=M.realm(g);return m.cells.flatMap((c,i)=>c.guard?[[c.kind,M.guardOf(g,i).level,!!M.guardOf(g,i).hole]]:[]);}finally{Math.random=was;}
  };
  const power=l=>1+.3*(l-1),[calm,fierce,holed]=[0,1,levels].map(guards);assert.ok(calm.some(([k])=>k==='elite'));
  calm.forEach(([k,l,h],i)=>{assert.equal(fierce[i][0],k);assert.ok(Math.abs(power(fierce[i][1])/power(l)-(k==='elite'?hard.elite:1))<.02,`${k} ${l} ${fierce[i][1]}`);assert.ok(!h&&!fierce[i][2]);assert.equal(holed[i][2],k!=='fight');});
  // Wear
  for(const danger of [1,2]){
    const g=at(danger),[a,b]=R.deck(g).filter(c=>c.kind==='cruiser');b.hurt=.5;
    R.fallen(g,[{side:0,row:'flag',hp:1,max:1,spec:{}},{side:0,hp:.8,max:1,kind:a.kind,spec:{id:a.id}}]);
    near(Math.round(100*a.hurt)/100,danger>1?.2+hard.wear:.2);near(Math.round(100*b.hurt)/100,danger>1?.5-R.rests/2:.5-R.rests);
  }
  // Repairs
  const [cheap,dear]=[2,3].map(d=>{const g=at(d),c=own(g,'cruiser');c.hurt=.5;return [R.repairPrice(g,c),R.rebuildPrice(g,c)];});
  for(const i of [0,1])assert.ok(Math.abs(dear[i]-hard.dear*cheap[i])<=1,`${dear} ${cheap}`);
  // Fewer cards, and the first black hole and repair ship are still among them.
  for(let i=0;i<40;i++)for(const kind of ['fight','elite','boss']){
    const [a,b]=[3,4].map(d=>R.rewards(at(d,{best:kind==='boss'?7:5}),kind==='boss'?6:5,{kind,won:kind==='fight'?4:6}).picks);
    assert.equal(a.length,b.length);assert.deepEqual(b.map(l=>l.length),a.map(l=>l.length-1));
  }
  for(let i=0;i<40;i++)assert.ok(R.rewards(at(4),1,{kind:'fight',won:1}).picks[0].some(o=>o.kind==='medic'),'the repair ship is certain');
  for(let i=0;i<300;i++)assert.ok(R.rewards(at(4),4,{kind:'fight',won:4}).picks[1].includes('brain'),'and so is the first battle brain');
  for(let i=0;i<300;i++){const g=at(4);g.seen=i%2?{brain:true}:{};assert.ok(R.rewards(g,5,{kind:'fight',won:4}).picks[1].includes('cloak'),'and the first cloak');}
  // Raids in the first act, half the pay, an older hull, a turn less and stronger bosses.
  const map=danger=>{const g=at(danger,{maps:0,route:[0,2,4,5]});M.realm(g);return g;};
  const raids=danger=>{let n=0;for(let i=0;i<30;i++){const g=map(danger),m=g.map;for(const c of m.cells)if(c.kind!=='boss'&&c.kind!=='elite'){c.own=true;}m.cells.filter(c=>c.kind==='fight').forEach((c,k)=>{if(k%2)c.own=false;});m.calm=0;m.chief.rest=3;M.wait(g);n+=m.raids.length;}return n;};
  assert.equal(raids(5),0);assert.ok(raids(6)>10);
  // The same map for both: no two of them pay the same.
  const held=map(6);for(const c of held.map.cells)if(c.kind==='fight')c.own=true;
  const paid=danger=>M.income({...held,danger});assert.ok(paid(7)<paid(6)*.75&&paid(7)>0,`${paid(6)} and ${paid(7)}`);
  near(R.grown(at(8)).hull/R.grown(at(7)).hull,hard.hull);
  for(const act of [0,1,2,3]){const m=M.realm(at(9,{battle:act*7,best:act*7}));assert.equal(m.chief.rest,M.planOf(m).rest-(act<3));}
  const chief=danger=>{const g=map(danger);return power(M.guardOf(g,M.boss(g.map)).level);};assert.ok(Math.abs(chief(10)/chief(9)-hard.boss)<.02);
  // Black holes
  for(let n=1;n<42;n++)for(const [kind,of] of [['elite',0],['elite',1],['boss',0]]){
    if(kind==='boss'&&n%7!==6)continue;
    const f={n,kind,of},plain=enemyFleet(n,1,f),holes=enemyFleet(n,1,{...f,hole:true}),count=e=>[e.flag,...e.front,...e.back,...e.wings].flatMap(u=>u.modules).filter(m=>m.kind==='gravity').length;
    assert.equal(count(holes),Math.max(1,count(plain)),`${n} ${kind}`);assert.deepEqual(holes.front,plain.front);
    assert.deepEqual(threatOf({...f,hole:true}),threatOf(f),'the map still tells them apart');
  }
});

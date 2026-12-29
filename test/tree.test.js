import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as T from '../src/fleet/tree.js';
import {found,needOf} from '../src/fleet/finds.js';
import {cards,enemyFleet,shipStats} from '../src/fleet/cards.js';
import {combos,names,doctrines,combosOf,tier,ownBy} from '../src/fleet/combos.js';
import {counted} from '../src/fleet/treeview.js';
import {lesson} from '../src/fleet/lesson.js';
import {choose} from '../src/fleet/commission.js';
import {empty} from '../src/fleet/daily.js';
import {fight,muster,dice} from '../src/fleet/combat.js';

const ship=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const fleet=(more={})=>({...R.me,hull:1,flag:ship('flagship'),front:[ship('cruiser'),ship('cruiser')],back:[],wings:[],...more});
const full=()=>({tree:{cores:0,at:Object.fromEntries(names.map(k=>[k,3]))}});

test('every way to play has a branch whose parts are its own, and an example that works',()=>{
  assert.deepEqual(Object.keys(T.branches).sort(),[...names].sort());
  for(const k of names){
    const b=T.branches[k];assert.ok(combosOf(b.module).includes(k),b.module);assert.ok(doctrines[b.doctrine]);
    assert.equal(b.build.length,3);assert.ok(tier(k,counted(k))>0,`${k}: ${counted(k)} cards`);
    for(const x of [...b.example.front,...b.example.back,...b.example.wings??[],...b.example.flag].flatMap(x=>x.split('+')))assert.ok(cards[x]&&found({},x),`${k} shows ${x}, which a new player can not get`);
    assert.ok(!found({},b.module)&&!found({},b.doctrine)&&found(full(),b.module)&&found(full(),b.doctrine));assert.equal(needOf(b.module),'Tech tree');
  }
});
test('steps are forged in order and only with cores enough',()=>{
  const rec={};assert.equal(T.forge(rec,'pack'),0);let spent=0;
  for(let i=0;i<40;i++)T.earn(rec,'fight',0);assert.equal(T.cores(rec),40);
  assert.equal(T.forge(rec,'pack'),1);assert.equal(T.forge(rec,'pack'),2);assert.equal(T.cores(rec),15);assert.equal(T.forge(rec,'pack'),0);assert.equal(T.cores(rec),15);
  T.earn(rec,'boss',9);assert.equal(T.cores(rec),15+T.pays.boss+4);assert.equal(T.forge(rec,'pack'),3);assert.equal(T.next(rec,'pack'),null);assert.equal(T.forge(rec,'pack'),0);
  for(const p of T.prices)spent+=p;assert.equal(spent,50);T.wipe(rec);assert.deepEqual(rec.tree,{cores:0,at:{}});
});
test('a synergy that worked in a won battle finds its module once',()=>{
  const rec={},n=Object.fromEntries(names.map(k=>[k,0]));assert.deepEqual(T.discover(rec,n),[]);assert.ok(!rec.tree);
  n.pack=combos.pack.at[0];assert.deepEqual(T.discover(rec,n),['pack']);assert.deepEqual(T.discover(rec,n),[]);assert.equal(T.stepAt(rec,'pack'),1);
  const later={tree:{cores:0,at:{pack:3}}};T.discover(later,n);assert.equal(later.tree.at.pack,3);
});
test('a broken tree never stops a saved game, and the daily run has none of it',()=>{
  for(const tree of [null,7,'x',[],{},{cores:-4},{cores:'9',at:null},{cores:NaN,at:{pack:99,toaster:2,ion:-1,wall:1.5}},{cores:1e99,at:{pack:'2'}}]){
    const g=R.fresh();g.records.tree=tree;g.blueprint='toaster';const m=R.mend(JSON.parse(JSON.stringify(g)));
    assert.ok(Number.isInteger(T.cores(m.records))&&T.cores(m.records)>=0,JSON.stringify(tree));for(const k of names)assert.ok([0,1,2,3].includes(T.stepAt(m.records,k)));assert.ok(!m.blueprint);
  }
  const rec={...full(),all:true};for(const k of names)assert.ok(!found(rec,T.branches[k].module)&&!found(rec,T.branches[k].doctrine));assert.deepEqual(T.blueprints(rec),[]);
  const before=structuredClone(rec),n=Object.fromEntries(names.map(k=>[k,9])),bare={all:true};
  assert.equal(T.earn(rec,'boss',4),0);assert.equal(T.forge({...rec,tree:{cores:99,at:{}}},'pack'),0);assert.deepEqual(T.discover(bare,n),[]);assert.deepEqual(rec,before);assert.deepEqual(bare,{all:true});
  for(const cores of ['9',-1,{toString:0},NaN,null]){const g=R.fresh();g.run.cores=cores;g.run.found=[1,'pack','toaster'];const m=R.mend(g);assert.equal(m.run.cores,undefined);assert.deepEqual(m.run.found,['pack']);}
});
test('a blueprint is a trade: the first prize brings no module, and the page shows the fleet it begins with',()=>{
  const mods=g=>R.rewards(g,0,{won:0}).picks[0].flatMap(o=>o.mods);
  assert.equal(mods(R.fresh()).length,2);for(const k of names)assert.equal(mods(R.fresh({blueprint:k})).length,0);
  // Whatever is taken first, it can not be turned into more scrap than without.
  const worth=(k,pick)=>{const g=R.fresh({blueprint:k});g.scrap=0;const list=R.rewards(g,0,{won:0}).picks[0];if(pick<0){g.gifts={at:0,kind:'fight',picks:[list]};R.pass(g);}else R.give(g,list[pick].kind,1,list[pick].mods);const h=structuredClone(g);for(const s of [h.flag,...h.cards])if(s.modules)s.modules=[];const at=h.scrap;for(const c of W.wanted(h))h.scrap+=W.offer(c);return [g.scrap+g.cards.filter(c=>cards[c.kind].type==='module').reduce((n,c)=>n+R.partsOf(c),0),h.scrap];};
  for(const k of names)for(const pick of [-1,0,1,2])worth(k,pick).forEach((n,i)=>assert.ok(n<=worth(undefined,pick)[i],`${k} ${pick} ${n}`));
  {const g=R.fresh({blueprint:'wall'}),c=g.cards.find(c=>c.made),n=g.scrap;W.sell(g,c);assert.ok(g.cards.includes(c)&&g.scrap===n);}
  const day=R.fresh({daily:'2026-12-29',blueprint:'pack'});assert.ok(!day.blueprint&&!day.cards.some(c=>c.kind==='packlink'));day.records.felled={hammer:1};day.blueprint='pack';const m=R.mend(day);assert.ok(!m.records.tree&&!m.blueprint);
  const page=choose(full(),{admiral:'home',danger:0,blueprint:'carrier'},false,empty()),deck=R.deck(R.fresh({blueprint:'carrier'})),shown=page.slice(page.indexOf('starters'),page.indexOf('</div>',page.indexOf('starters')));
  assert.ok(shown.includes('<small>Bombers</small>'),shown.slice(0,300));assert.equal([...shown.matchAll(/<b>(\d+)<\/b>/g)].reduce((n,m)=>n+ +m[1],0),deck.length);
});
test('Pathfinders count for Carriers without bombers, and the loader sees what a doctrine does to a weapon',()=>{
  const g=R.fresh();g.records=full();const wing=g.cards.find(c=>c.kind==='fighters'),m=R.give(g,'pathfinder');g.flag.modules=[R.give(g,'hangar').id];wing.modules.push(m.id);g.wings[0]=R.seatFor(g,wing.id);
  assert.equal(R.fielded(g).carrier,3);assert.equal(R.idle(g,g.wings[0],m,true),'');g.flag.modules=[];assert.equal(R.idle(g,g.wings[0],m,true),'No bombers on the board');
  const c=g.cards.find(c=>c.kind==='cruiser');c.modules.push(R.give(g,'arc').id);const l=R.give(g,'loader',5),n=()=>R.gain(g,R.seatFor(g,c.id),l).n,was=n();g.doctrines=['static'];assert.notEqual(n(),was);
});
test('what is in the tree is kept by a new game, a blueprint begins with its module, and nobody gets one they do not have',()=>{
  for(const k of names){
    const g=R.fresh();g.records.tree={cores:5,at:{[k]:2}};const n=R.anew(g,{admiral:'home',danger:0,blueprint:k}),{module}=T.branches[k];
    assert.deepEqual(n.records.tree,{cores:5,at:{[k]:2}});assert.equal(n.blueprint,k);assert.equal(n.cards.filter(c=>c.kind===module).length,1);
    const plain=R.anew(g,{admiral:'home',danger:0});assert.ok(!plain.blueprint);assert.equal(n.cards.filter(c=>cards[c.kind].type!=='module').length,plain.cards.filter(c=>cards[c.kind].type!=='module').length);
    const m=R.mend(structuredClone(n));assert.equal(m.cards.filter(c=>c.kind===module).length,1);
    g.records.tree.at[k]=1;assert.ok(!R.anew(g,{admiral:'home',danger:0,blueprint:k}).blueprint);
  }
});
test('nothing of the tree turns up before it is found',()=>{
  const seen=rec=>{const out=new Set();for(let i=0;i<300;i++){const g=R.fresh();g.records={...g.records,...structuredClone(rec)};g.battle=g.best=9;R.give(g,'bombers',2);R.give(g,'fighters',2);
    for(const kind of ['fight','elite','boss']){const r=R.rewards(g,9,{kind,won:7});for(const x of r.picks.flat()){out.add(x.kind??x);(x.mods??[]).forEach(m=>out.add(m));}(r.doctrines??[]).forEach(k=>out.add(k));}}return out;};
  const none=seen({}),all=seen(full());for(const k of names)for(const x of [T.branches[k].module,T.branches[k].doctrine]){assert.ok(!none.has(x),x);assert.ok(all.has(x),x);}
});
test('the new modules do what they say',()=>{
  const foe=enemyFleet(9,1),run=(f,e,go)=>{for(let i=0;i<30;i++){const r=fight(f,e,{log:true,rng:dice(i)}),x=go(r);if(x!==undefined)return x;}assert.fail('it never happened');};
  // A long torpedo goes past the front while there is something big behind it.
  run(fleet({flag:ship('flagship',['longshot'])}),{...foe,front:[ship('cruiser'),ship('destroyer')],back:[],wings:[]},r=>{const l=r.events.filter(e=>e.arm?.module==='longshot'&&!e.u.side);assert.ok(l.length&&l.every(e=>e.to.rank>=3));return true;});
  // The target of a stasis beam is quiet for two seconds.
  run(fleet({flag:ship('flagship',['stasis'])}),{...foe,front:[ship('cruiser')],back:[],wings:[]},r=>{
    const hit=r.events.find(e=>e.arm?.module==='stasis'&&!e.miss&&!e.to.wing);if(!hit)return;const {to,end}=hit;assert.ok(!r.events.some(e=>e.u===to&&e.t>end+.1&&e.t<end+1.8),'it fired');return true;});
  // A mirror shield fires back, and the rescue crew lets a ship go on.
  run(fleet({front:[ship('cruiser',['reflector'])]}),foe,r=>r.events.some(e=>e.arm?.module==='reflector'&&!e.u.side)||undefined);
  run(fleet({front:[ship('battleship',['control'])]}),foe,r=>r.units.some(u=>u.broke==='saved')||undefined);
  const link=n=>muster(fleet({front:[ship('destroyer',['packlink']),...Array(n).fill(ship('destroyer'))]}),0)[1].arms[0].dmg;assert.ok(link(2)>link(1)&&link(1)>link(0));
});
test('what the pages say a ship does is what it does in the battle',()=>{
  for(const law of ['static','bombard','haul','wave'])for(const kind of ['cruiser','bombers','fighters','destroyer']){
    const wing=cards[kind].type==='wing',u=muster(fleet({doctrines:[law],front:wing?[]:[ship(kind,[],1)],wings:wing?[ship(kind,[],1)]:[]}),0).find(u=>u.kind===kind),w=u.arms.find(w=>w.kind==='gun'||w.wing);
    assert.ok(Math.abs(w.dmg/w.every-shipStats(kind,1).dmg/cards[kind].every*ownBy([law],kind))<1e-6,`${law} ${kind}`);
  }
});
test('advice about a module that lay in the store leads to its way to play',()=>{
  const g=R.fresh(),m=R.give(g,'engines');const html=lesson(g,{key:'store',put:[[m.id,0]],p:60},40);
  assert.ok(html.includes('data-style="pack"'));assert.ok(!lesson(g,{key:'store',put:[[R.give(g,'decoys').id,g.cards.find(c=>c.kind==='fighters').id]],p:60},40).includes('data-style="pack"'));
});

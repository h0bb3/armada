import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as T from '../src/fleet/tree.js';
import {found,needOf} from '../src/fleet/finds.js';
import {cards,enemyFleet,shipStats} from '../src/fleet/cards.js';
import {combos,names,doctrines,tier,ownBy,study} from '../src/fleet/combos.js';
import {counted} from '../src/fleet/treeview.js';
import {lesson} from '../src/fleet/lesson.js';
import {choose} from '../src/fleet/commission.js';
import {empty} from '../src/fleet/daily.js';
import {fight,muster,dice} from '../src/fleet/combat.js';
import * as builds from '../src/fleet/builds.js';
import * as chart from '../src/fleet/starmap.js';

const ship=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const fleet=(more={})=>({...R.me,hull:1,flag:ship('flagship'),front:[ship('cruiser'),ship('cruiser')],back:[],wings:[],...more});
const full=()=>{const rec={tree:{v:2,cores:0,own:Object.fromEntries(T.stars.filter(s=>s.id!=='home').map(s=>[s.id,1])),lit:{}}};T.tidy(rec);return rec;};
const some=(...ids)=>{const rec={tree:{v:2,cores:0,own:Object.fromEntries(ids.map(id=>[id,1])),lit:{}}};T.tidy(rec);return rec;};

test('every way to play has a constellation whose parts are its own, and an example that works',()=>{
  assert.deepEqual([...T.order].sort(),[...names].sort());assert.deepEqual(Object.keys(T.branches).sort(),[...names].sort());
  for(const k of names){
    const b=T.branches[k];assert.ok(combos[k].of.includes(b.module),b.module);assert.ok(doctrines[b.doctrine]);
    assert.equal(b.build.length,3);assert.ok(counted(k)>=combos[k].at[0],`${k}: ${counted(k)} cards`);
    for(const x of [...b.example.front,...b.example.back,...b.example.wings??[],...b.example.flag].flatMap(x=>x.split('+')))assert.ok(cards[x]&&found({},x),`${k} shows ${x}, which a new player can not have`);
    assert.ok(!found({},b.module)&&!found({},b.doctrine)&&found(full(),b.module)&&found(full(),b.doctrine));assert.equal(needOf(b.module),'Tech tree');
    assert.equal(T.nodeOf(b.module).id,`${k}.G`);assert.equal(T.nodeOf(b.doctrine).id,`${k}.D`);assert.equal(!!combos[k].sealed,T.sealed.includes(k));
  }
});
test('the chart is one graph: every star is reached from Home, and what a star does has a name the game knows',()=>{
  assert.equal(T.stars.length,105);assert.equal(T.whole,104);assert.equal(new Set(T.stars.map(s=>s.id)).size,105);assert.equal(new Set(T.stars.map(s=>s.name)).size,105);
  // Ids are plain words: a backup refuses anything else (backup.js).
  for(const s of T.stars)assert.match(s.id,/^[a-z]+(\.[A-Z]{1,2}|\d)?$/);
  const seen=new Set(['home']);for(let grew=true;grew;){grew=false;for(const s of T.stars)if(!seen.has(s.id)&&(s.needs??[]).every(x=>seen.has(x))&&(!s.any||s.any.some(x=>seen.has(x)))){seen.add(s.id);grew=true;}}
  assert.equal(seen.size,105);for(const s of T.stars)for(const x of [...s.needs??[],...s.any??[]])assert.ok(T.star(x),`${s.id} needs ${x}`);
  // The first tree's three steps cost what they did, so nothing that was forged is worth less.
  assert.deepEqual([T.prices.G,T.prices.B,T.prices.D],[10,15,25]);
  const known=[/^(hull|dmg|dodge|cull|firm|gun|guard)\.(destroyer|cruiser|battleship|fighters|bombers|front|lance)$/,/^(arm|rate|first|mod|plus|share)\.[a-z]+$/,/^(start\.destroyer|scrap\.(start|win)|cores\.elite|free\.wing|siege\.(rank|flag)|ion\.(burn|most|snap|proof)|arc\.jumps)$/,
    /^(open|third)\.[a-z]+$/,/^also\.[a-z]+\.[a-z]+$/,/^(howl|scramble|decoys|screen|crack|dusk|bare|hush|thaw|front|back|nets|restart|aegis|repair|weld|bulk|per|last|volley|trade|upgrade|rebuild|xp|command)$/];
  for(const s of T.stars)for(const [k,n] of Object.entries(s.fx??{})){assert.ok(known.some(r=>r.test(k)),`${s.id}: ${k}`);assert.ok(n>0,k);const [a,b,c]=k.split('.');
    if(['arm','rate','first','mod','plus','share'].includes(a)&&b!=='gun')assert.ok(cards[b],k);if(a==='also')assert.ok(combos[b]&&cards[c],k);if(a==='open'||a==='third')assert.ok(combos[b],k);}
});
test('stars are forged along the lanes and only with cores enough',()=>{
  const rec={};assert.equal(T.forge(rec,'pack.G'),false);
  for(let i=0;i<40;i++)T.earn(rec,'fight',0);assert.equal(T.cores(rec),40);
  assert.equal(T.stateOf(rec,'pack.B'),'far');assert.equal(T.forge(rec,'pack.B'),false);assert.equal(T.stateOf(rec,'pack.G'),'able');
  assert.equal(T.forge(rec,'pack.G'),true);assert.equal(T.forge(rec,'pack.B'),true);assert.equal(T.cores(rec),15);assert.equal(T.stateOf(rec,'pack.D'),'near');assert.equal(T.forge(rec,'pack.D'),false);assert.equal(T.cores(rec),15);
  T.earn(rec,'boss',9);assert.equal(T.cores(rec),15+T.pays.boss+4);assert.equal(T.forge(rec,'pack.D'),true);assert.equal(T.forge(rec,'pack.D'),false);assert.equal(T.taken(rec),3);assert.deepEqual(T.blueprints(rec),['pack']);
  // The third step needs the doctrine and one of the two sides.
  rec.tree.cores=500;assert.equal(T.stateOf(rec,'pack.M'),'far');assert.deepEqual(T.lacks(rec,'pack.M'),['Kill order or Scatter']);
  // One of two: both can be forged, the first is in use, and the other only when it is lit.
  assert.ok(T.forge(rec,'pack.FA'));assert.equal(T.stateOf(rec,'pack.FA'),'own');assert.ok(T.forge(rec,'pack.FB'));assert.equal(T.stateOf(rec,'pack.FB'),'dark');
  const fa=T.star('pack.FA').fx['dmg.destroyer'],fb=T.star('pack.FB').fx['dodge.destroyer'];assert.ok(fa>0&&fb>0);assert.equal(T.tech(rec)['dmg.destroyer'],fa);assert.equal(T.tech(rec)['dodge.destroyer'],undefined);
  assert.equal(T.light(rec,'pack.FB'),true);assert.equal(T.tech(rec)['dmg.destroyer'],undefined);assert.equal(T.tech(rec)['dodge.destroyer'],fb);assert.equal(T.stateOf(rec,'pack.FA'),'dark');
  assert.equal(T.light(rec,'ion.FA'),false);assert.equal(T.light(rec,'pack.G'),false);
  // Either side leads on, also the one that is not in use. What follows a side works while that side is the one in use.
  assert.equal(T.star('pack.LA').with,'pack.FA');assert.equal(T.star('pack.RB').with,'pack.FB');
  assert.ok(T.forge(rec,'pack.LA'));assert.equal(T.stateOf(rec,'pack.LA'),'dark');assert.equal(T.tech(rec)['cull.destroyer'],undefined);
  T.light(rec,'pack.FA');assert.equal(T.stateOf(rec,'pack.LA'),'own');assert.equal(T.tech(rec)['cull.destroyer'],T.star('pack.LA').fx['cull.destroyer']);
  assert.ok(T.forge(rec,'pack.RB'));assert.equal(T.stateOf(rec,'pack.RB'),'dark');assert.equal(T.tech(rec)['firm.destroyer'],undefined);
  T.light(rec,'pack.FB');assert.equal(T.tech(rec)['firm.destroyer'],1);assert.equal(T.tech(rec)['cull.destroyer'],undefined);
  assert.ok(T.forge(rec,'pack.M'));assert.deepEqual(T.tech(rec).third,['pack']);
  // One crown is worn.
  assert.ok(T.forge(rec,'pack.C'));for(const s of ['G','B','D','FA','LA','M','C'])assert.ok(T.forge(rec,`ion.${s}`),s);assert.equal(T.stateOf(rec,'ion.C'),'dark');assert.ok(T.tech(rec).howl&&!T.tech(rec).front);
  T.light(rec,'ion.C');assert.ok(!T.tech(rec).howl&&T.tech(rec).front);
  // A bridge needs a star of each side.
  assert.equal(T.stateOf(rec,'x0'),'far');assert.ok(T.forge(rec,'pack.R'));assert.equal(T.stateOf(rec,'x0'),'far');assert.ok(T.forge(rec,'carrier.G'));assert.ok(T.forge(rec,'carrier.L'));assert.ok(T.forge(rec,'x0'));assert.equal(T.tech(rec)['scrap.start'],T.star('x0').fx['scrap.start']);
  T.wipe(rec);assert.deepEqual(rec.tree,{v:2,cores:0,own:{},lit:{}});assert.deepEqual(T.tech(rec),{});
  // All of it costs what a long row of wars brings home.
  const all=T.stars.reduce((n,s)=>n+s.price,0);assert.ok(all>1500&&all<2100,String(all));
});
test('a synergy that worked in a won battle finds its module once',()=>{
  const rec={},n=Object.fromEntries(names.map(k=>[k,0]));assert.deepEqual(T.discover(rec,n),[]);assert.ok(!rec.tree);
  n.pack=combos.pack.at[0];assert.deepEqual(T.discover(rec,n),['pack']);assert.deepEqual(T.discover(rec,n),[]);assert.ok(T.has(rec,'pack.G'));assert.equal(T.cores(rec),0);
  const later=some('pack.G','pack.B','pack.D');T.discover(later,n);assert.equal(T.taken(later),3);
  // The two ways to play that the tree opens are never found in a battle: their cards count for nothing before.
  n.ghost=n.line=9;assert.deepEqual(T.discover({},n),['pack']);
});
test('a broken tree never stops a saved game, the first tree is carried over, and the daily run has none of it',()=>{
  for(const tree of [null,7,'x',[],{},{cores:-4},{cores:'9',at:null},{cores:NaN,at:{pack:99,toaster:2,ion:-1,wall:1.5}},{cores:1e99,at:{pack:'2'}},{v:2,cores:3,own:null,lit:7},{v:2,cores:3,own:{toaster:1,'pack.G':1,__proto__:1,'pack.FB':'yes'},lit:{'pack.fork':'pack.FA',crown:'home',toaster:'x'}}]){
    const g=R.fresh();g.records.tree=tree;g.blueprint='toaster';const m=R.mend(JSON.parse(JSON.stringify(g))),t=m.records.tree;
    assert.ok(Number.isInteger(T.cores(m.records))&&T.cores(m.records)>=0&&T.cores(m.records)<1e6,JSON.stringify(tree));assert.ok(!m.blueprint);assert.equal(t.v,2);
    for(const id of Object.keys(t.own))assert.ok(T.star(id)&&id!=='home',id);for(const [group,id] of Object.entries(t.lit))assert.ok(T.star(id)?.group===group&&t.own[id],group);
    assert.deepEqual(R.mend(structuredClone(m)).records.tree,t);
  }
  // What was forged in the first tree is the spine of the constellations, and the cores are as they were.
  {const g=R.fresh();g.records.tree={cores:37,at:{pack:3,wall:2,ion:1,crew:99,toaster:2,siege:0}};const t=R.mend(JSON.parse(JSON.stringify(g))).records.tree;
    assert.deepEqual(t,{v:2,cores:37,own:{'pack.G':1,'pack.B':1,'pack.D':1,'wall.G':1,'wall.B':1,'ion.G':1,'crew.G':1,'crew.B':1,'crew.D':1},lit:{}});}
  // One of each group is lit, also in a tree that says nothing or something wrong.
  {const rec={tree:{v:2,cores:0,own:{'pack.FA':1,'pack.FB':1,'ion.C':1,'wall.C':1},lit:{'pack.fork':'pack.FB',crown:'crew.C'}}};T.tidy(rec);assert.deepEqual(rec.tree.lit,{'pack.fork':'pack.FB',crown:'ion.C'});}
  const rec={...full(),all:true};for(const k of names)assert.ok(!found(rec,T.branches[k].module)&&!found(rec,T.branches[k].doctrine));assert.deepEqual(T.blueprints(rec),[]);assert.deepEqual(T.tech(rec),{});
  const before=structuredClone(rec),n=Object.fromEntries(names.map(k=>[k,9])),bare={all:true};
  assert.equal(T.earn(rec,'boss',4),0);assert.equal(T.forge({all:true,tree:{v:2,cores:99,own:{},lit:{}}},'pack.G'),false);assert.deepEqual(T.discover(bare,n),[]);assert.deepEqual(rec,before);assert.deepEqual(bare,{all:true});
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
  const page=choose(full(),{admiral:'home',danger:0,blueprint:'carrier'},false,empty()),deck=R.deck(R.fresh({blueprint:'carrier',stars:T.tech(full())})),shown=page.slice(page.indexOf('starters'),page.indexOf('</div>',page.indexOf('starters')));
  assert.ok(shown.includes('<small>Bombers</small>'),shown.slice(0,300));assert.equal([...shown.matchAll(/<b>(\d+)<\/b>/g)].reduce((n,m)=>n+ +m[1],0),deck.length);
});
test('Pathfinders count for Carriers without bombers, and the loader sees what a doctrine does to a weapon',()=>{
  const g=R.fresh();g.records=full();const wing=g.cards.find(c=>c.kind==='fighters'),m=R.give(g,'pathfinder');g.flag.modules=[R.give(g,'hangar').id];wing.modules.push(m.id);g.wings[0]=R.seatFor(g,wing.id);
  assert.equal(R.fielded(g).carrier,3);assert.equal(R.idle(g,g.wings[0],m,true),'');g.flag.modules=[];assert.equal(R.idle(g,g.wings[0],m,true),'No bombers on the board');
  const c=g.cards.find(c=>c.kind==='cruiser');c.modules.push(R.give(g,'arc').id);const l=R.give(g,'loader',5),n=()=>R.gain(g,R.seatFor(g,c.id),l).n,was=n();g.doctrines=['static'];assert.notEqual(n(),was);
});
test('a module is said to help only where it does: the card that makes room is gone, and Carriers need a wing',()=>{
  const g=R.fresh();g.records.tree={v:2,cores:0,own:{'line.G':1},lit:{}};T.tidy(g.records);
  for(const r of ['front','back','wings'])g[r]=g[r].map(()=>null);
  const put=(row,i,kind,...mods)=>{const c=R.give(g,kind);for(const m of mods)c.modules.push(R.give(g,m).id);return g[row][i]=R.seatFor(g,c.id);};
  put('front',0,'battleship','rail','plating');const medic=put('back',0,'medic','loader'),loader=R.card(g,medic.modules[0]),deck=R.give(g,'gundeck');
  // Four cards are Broadside. The Gun deck takes the place of the Autoloader, so there are still four, and three without it.
  assert.equal(R.fielded(g).line,4);assert.equal(R.lifted(g,medic,deck,true,loader),'line');assert.equal(R.idle(g,medic,deck,true,loader),'');
  assert.match(R.idle(g,medic,deck,true,loader,true),/no guns of its own/);
  // Beside the Autoloader it would be the fifth, which is no step.
  assert.equal(R.lifted(g,medic,deck,true),'');
  // Two carriers and a hangar are Carriers, and without a wing that does nothing.
  const h=R.fresh();for(const r of ['front','back','wings'])h[r]=h[r].map(()=>null);
  const set=(row,i,kind)=>{const c=R.give(h,kind);return h[row][i]=R.seatFor(h,c.id);};set('back',0,'carrier');set('back',1,'carrier');const cruiser=set('front',0,'cruiser'),hangar=R.give(h,'hangar');
  assert.equal(R.lifted(h,cruiser,hangar,true),'');assert.equal(R.idle(h,cruiser,hangar,true),'No wings on the board');
  // With the bridge to Siege line the hangar is its third card, and that helps the torpedoes whether a wing flies or not.
  h.records.tree={v:2,cores:0,own:{'carrier.G':1,'siege.G':1,y1:1},lit:{}};T.tidy(h.records);for(const r of ['front','back'])h[r]=h[r].map(()=>null);
  const arm=(i)=>{const c=R.give(h,'cruiser');c.modules.push(R.give(h,'torpedo').id);h.front[i]=R.seatFor(h,c.id);};arm(0);arm(1);const ship=set('back',0,'medic');
  assert.equal(R.fielded(h).siege,2);assert.equal(R.lifted(h,ship,hangar,true),'siege');assert.equal(R.idle(h,ship,hangar,true),'');
  // Three hangars are a third card for Siege line too, and no siege: nothing aboard hits harder for it.
  for(const r of ['front','back'])h[r]=h[r].map(()=>null);
  const bay=i=>{const c=R.give(h,'cruiser');c.modules.push(R.give(h,'hangar').id);h.front[i]=R.seatFor(h,c.id);};bay(0);bay(1);const mender=set('back',0,'medic');
  assert.equal(R.fielded(h).siege,2);assert.equal(R.fielded(h).carrier,2);assert.equal(R.lifted(h,mender,hangar,true),'');assert.equal(R.idle(h,mender,hangar,true),'No wings on the board');
  assert.equal(R.served(h,'siege'),false);assert.equal(R.served(h,'carrier'),false);assert.equal(R.served(h,'crew'),true);assert.equal(R.served(h,'wall'),false);
  // The strip under the win chance and the page of what decides it say only what is at work.
  R.card(h,mender.id).modules=[hangar.id];mender.modules=[hangar.id];assert.equal(R.fielded(h).siege,3);assert.doesNotMatch(builds.strip(h),/Siege line/);assert.match(builds.now(h),/Siege line<\/b> 3 of 5[^]*no bombers or torpedoes on the board/);assert.doesNotMatch(builds.held(h),/Siege|Carriers/);
  R.card(h,mender.id).modules=[];mender.modules=[];
  // A module that already sits on a ship of the board is one card wherever it moves: three before, three after.
  const m=R.fresh();m.records.tree={v:2,cores:0,own:{'line.G':1},lit:{}};T.tidy(m.records);for(const r of ['front','back','wings'])m[r]=m[r].map(()=>null);
  const lay=(row,i,kind,...mods)=>{const c=R.give(m,kind);for(const k of mods)c.modules.push(R.give(m,k).id);return m[row][i]=R.seatFor(m,c.id);};
  const big=lay('front',0,'battleship','rail','loader'),empty=lay('back',0,'medic'),moved=R.card(m,big.modules[1]);
  assert.equal(R.fielded(m).line,3);assert.equal(R.lifted(m,empty,moved,true),'');assert.match(R.idle(m,empty,moved,true),/nothing to fire/);
  // As the fourth card it is still Broadside on its new ship.
  R.card(m,big.id).modules.push(R.give(m,'plating').id);assert.equal(R.fielded(m).line,4);assert.equal(R.lifted(m,empty,moved,true),'line');assert.equal(R.idle(m,empty,moved,true),'');
});
test('a star says what it does with the stars that are forged: a third step, and ion on shields',()=>{
  const g=R.fresh(),text=id=>T.star(id).text;study(()=>R.lab(g));
  try{
    assert.match(text('ion.M'),/50% for 5 seconds|50%/);const was=text('ion.M'),night=text('ghost.M');
    g.records.tree={v:2,cores:0,own:{'ion.G':1,'ion.B':1,'ion.FA':1,'ion.LA':1,'ghost.G':1,'ghost.B':1,'ghost.FA':1},lit:{}};T.tidy(g.records);
    assert.notEqual(text('ion.M'),was);assert.notEqual(text('ghost.M'),night);assert.match(text('ion.G'),/four times that/);
    g.records.tree={v:2,cores:0,own:{'ion.G':1,'ion.B':1,'ion.FB':1,'siege.G':1,'siege.B':1,'siege.FA':1},lit:{}};T.tidy(g.records);
    assert.match(text('ion.G'),/five times that/);assert.match(text('siege.M'),/cruisers, battleships and flagships/);
  }finally{study(()=>({}));}
});
test('what is in the tree is kept by a new game, a blueprint begins with its module, and nobody gets one they do not have',()=>{
  for(const k of names){
    const g=R.fresh(),tree={v:2,cores:5,own:{[`${k}.G`]:1,[`${k}.B`]:1},lit:{}};g.records.tree=structuredClone(tree);const n=R.anew(g,{admiral:'home',danger:0,blueprint:k}),{module}=T.branches[k];
    assert.deepEqual(n.records.tree,tree);assert.equal(n.blueprint,k);assert.equal(n.cards.filter(c=>c.kind===module).length,1);
    const plain=R.anew(g,{admiral:'home',danger:0});assert.ok(!plain.blueprint);assert.equal(n.cards.filter(c=>cards[c.kind].type!=='module').length,plain.cards.filter(c=>cards[c.kind].type!=='module').length);
    const m=R.mend(structuredClone(n));assert.equal(m.cards.filter(c=>c.kind===module).length,1);
    delete g.records.tree.own[`${k}.B`];assert.ok(!R.anew(g,{admiral:'home',danger:0,blueprint:k}).blueprint);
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

// ---- what the stars do -------------------------------------------------------
const war=(...ids)=>{const g=R.fresh();g.records.tree=some(...ids).tree;return g;};
test('a tree that says nonsense about what is lit is mended, and never throws',()=>{
  const own={'pack.G':1,'pack.B':1,'pack.FA':1,'pack.FB':1,'pack.C':1,'wall.C':1};
  for(const lit of [{crown:{toString:0}},{'pack.fork':'pack.G'},{'pack.fork':'wall.FA',crown:'pack.FA'},null,7,'x',{crown:null,'pack.fork':['pack.FB']}]){
    const rec={tree:{v:2,cores:3,own:{...own},lit}};T.tidy(rec);
    assert.deepEqual(rec.tree.lit,{'pack.fork':'pack.FA',crown:'pack.C'});assert.equal(rec.tree.cores,3);assert.ok(T.tech(rec).howl>0);
    for(const s of T.stars)assert.ok(T.stateOf(rec,s.id));
  }
  {const rec={tree:{v:2,cores:0,own:{...own},lit:{'pack.fork':'pack.FB',crown:'wall.C'}}};T.tidy(rec);assert.deepEqual(rec.tree.lit,{'pack.fork':'pack.FB',crown:'wall.C'});}
});
test('what a star says about the war around the battles is what happens',()=>{
  const plain=R.fresh(),ship=g=>g.cards.find(c=>c.kind==='cruiser');
  // What a war begins with comes with the next one.
  const n=R.anew(war('pack.G','pack.R','carrier.G','carrier.L','x0'));assert.equal(n.scrap,plain.scrap+T.star('x0').fx['scrap.start']);assert.equal(n.cards.filter(c=>c.kind==='destroyer').length,plain.cards.filter(c=>c.kind==='destroyer').length+1);
  assert.equal(R.command(war('x7')),R.command(plain)+1);
  {const g=war('x4'),c=ship(g),d=ship(plain);c.level=d.level=5;assert.ok(R.price(g,c)<R.price(plain,d));assert.equal(R.price(g,c),Math.round(R.price(plain,d)*(1-T.star('x4').fx.upgrade)));}
  {const g=war('crew.L'),c=ship(g),d=ship(plain);c.hurt=d.hurt=.5;c.fix=d.fix=1;assert.ok(R.repairPrice(g,c)<R.repairPrice(plain,d));}
  {const g=war('x5'),c=ship(g),d=ship(plain);c.down=d.down=true;c.level=d.level=6;assert.ok(R.rebuildPrice(g,c)<R.rebuildPrice(plain,d));
    const h=war('carrier.FB','carrier.RB'),w=h.cards.find(c=>cards[c.kind].type==='wing');w.down=true;assert.equal(R.rebuildPrice(h,w),0);h.scrap=0;assert.ok(R.rebuild(h,w));assert.ok(!w.down);assert.ok(R.rebuildPrice(h,Object.assign(ship(h),{down:true}))>0);}
  assert.ok(R.earns(war('x1'),6,true,'fight')>R.earns(plain,6,true,'fight'));
  assert.equal(T.worth('elite',0,some('x2')),T.pays.elite+1);{const rec=some('x2');assert.equal(T.earn(rec,'elite',0),4);assert.equal(T.cores(rec),4);}
  // A trader's prices are written down when the stock is laid out.
  assert.equal(W.priced({kind:'cruiser',level:3,off:.15}),Math.round(W.priced({kind:'cruiser',level:3})*.85));
  // None of it in a daily war.
  const day=R.fresh({daily:'2026-12-29'});day.records.tree=full().tree;assert.deepEqual(R.lab(day),{});assert.equal(R.command(day),R.command(R.fresh({daily:'2026-12-29'})));
});
test('a synergy grows with its stars: a third step, cards that count for a neighbour, and two that the tree opens',()=>{
  const g=war(),put=(g,kind,row,i,mods=[])=>{const c=R.give(g,kind,2);g[row][i]=R.seatFor(g,c.id);for(const m of mods)R.fit(g,R.give(g,m,2).id,g[row][i]);};
  const board=(...ids)=>{const g=war(...ids);for(const r of ['front','back','wings'])g[r].fill(null);g.extra=40;['destroyer','destroyer','destroyer','destroyer'].forEach((k,i)=>put(g,k,'front',i,['engines']));put(g,'destroyer','back',0);put(g,'fighters','wings',0);put(g,'cruiser','back',1,['lance','cloak']);return g;};
  // Seven cards are five without the star and seven with it.
  {const a=board(),b=board('pack.M'),x=R.lab(b);assert.equal(R.fielded(a).pack,9);assert.equal(tier('pack',9,R.lab(a)),2);assert.equal(tier('pack',9,x),3);assert.equal(tier('pack',6,x),2);
    const quick=g=>muster(R.fleet(g),0).find(u=>u.kind==='destroyer'),fire=g=>{const f=R.fleet(g),r=fight(f,enemyFleet(3,1),{rng:dice(1)});return r.units.find(u=>u.kind==='destroyer'&&!u.side).quick;};
    assert.ok(fire(b)>fire(a));assert.ok(Math.abs(fire(b)-(1+combos.pack.more[1]))<1e-9);assert.equal(quick(a).hp,quick(b).hp);}
  // Fighters count for the Wolf pack with Escort wings.
  assert.equal(R.fielded(board('y0')).pack,10);
  // Ghost fleet counts nothing until its first star is forged.
  assert.equal(R.fielded(board()).ghost,0);assert.equal(R.fielded(board('ghost.G')).ghost,2);assert.equal(R.built(board('ghost.G')).ghost>=2,true);
  {const a=board(),b=board('ghost.G'),hit=g=>{const r=fight(R.fleet(g),enemyFleet(3,1),{rng:dice(2),log:true});return r.units.filter(u=>!u.side).some(u=>u.dusk>0);};assert.ok(!hit(a)&&hit(b));}
  // What is said of the modules that come with them.
  const deck=u=>muster({...fleet(),front:[u]},0).find(x=>x.row==='front');
  {const a=deck(ship('battleship')),b=deck(ship('battleship',['gundeck']));const own=u=>u.arms.filter(w=>w.kind==='gun').map(w=>w.dmg);assert.ok(own(a).length);own(b).forEach((d,i)=>assert.ok(Math.abs(d/own(a)[i]-(1+cards.gundeck.n*1.6/100))<.02,String(d/own(a)[i])));}
  assert.ok(deck(ship('cruiser',['scope'])).cull>0);
});
test('a sample of the stars in a battle: hull, guns, an opening the enemy sleeps through, and a flagship that will not sink',()=>{
  const foe=enemyFleet(9,1.2),me=(tech,more={})=>({...fleet({front:[ship('destroyer'),ship('destroyer'),ship('cruiser',['shield'])],...more}),combos:true,tech});
  const unit=(tech,kind)=>muster(me(tech),0).find(u=>u.kind===kind);
  assert.equal(unit({'hull.destroyer':.08},'destroyer').hp,Math.round(unit({},'destroyer').hp*1.08));assert.equal(unit({'hull.destroyer':.08},'cruiser').hp,unit({},'cruiser').hp);
  assert.ok(Math.abs(unit({'dmg.destroyer':.12},'destroyer').arms[0].dmg/unit({},'destroyer').arms[0].dmg-1.12)<1e-9);
  assert.ok(Math.abs(unit({'dodge.destroyer':.1},'destroyer').dodge-unit({},'destroyer').dodge-.1)<1e-9);
  assert.ok(unit({'mod.shield':.08},'cruiser').shield>unit({},'cruiser').shield);
  assert.ok(unit({'rate.gun':.12},'cruiser').arms.find(w=>w.kind==='gun').every<unit({},'cruiser').arms.find(w=>w.kind==='gun').every);
  // The enemy holds its fire for two seconds more, and only the enemy.
  const first=(tech,side)=>{let t=Infinity;for(let i=0;i<12;i++){const r=fight(me(tech),foe,{rng:dice(i),log:true});t=Math.min(t,...r.events.filter(e=>e.u.side===side&&!e.u.wing).map(e=>e.t));}return t;};
  assert.ok(first({hush:2},1)>=first({},1)+1.9);assert.ok(Math.abs(first({hush:2},0)-first({},0))<1e-9);
  // Unsinkable: the flagship that falls without it stands once with it, and the war remembers.
  const weak=tech=>({...me(tech),front:[ship('destroyer',[],1)]}),strong=enemyFleet(14,2.2,{kind:'elite',of:1});
  let saved=0,lost=0;for(let i=0;i<20;i++){const a=fight(weak({}),strong,{rng:dice(i)}),b=fight(weak({last:.2}),strong,{rng:dice(i)});assert.equal(a.winner,1);assert.ok(!a.spared);if(b.spared)saved++;if(b.winner===1)lost++;assert.ok(b.t>=a.t);}
  assert.equal(saved,20);assert.ok(lost>0,'it works once, not for ever');
  {const g=war('crew.G','crew.B','crew.D','crew.FA','crew.LA','crew.M','crew.C');assert.equal(R.fleet(g).tech.last,.2);g.run.spared=true;assert.equal(R.fleet(g).tech.last,0);assert.ok(R.fleet(g).tech.bulk);}
  // The tree is more choices and some strength: all of it lit is stronger, but no more than a few levels of the enemy.
  const all=T.tech(full()),wins=(tech,e)=>{let n=0;for(let i=0;i<80;i++)n+=fight(me(tech,{flag:ship('flagship',['armour']),back:[ship('cruiser',['rail'])]}),e,{rng:dice(i)}).winner===0;return n;};
  const even=enemyFleet(9,1.05);assert.ok(wins(all,even)>=wins({},even));
});

test('the chart is in levels: a star stands above what it needs, in its own lane, and no line is aslant or runs through a star',()=>{
  // Tobias chose levels from the top down (30 December 2026): Home at the foot, the crowns at the top.
  const at=id=>chart.place(T.star(id)),home=at('home');
  const lanes=T.order.map(k=>at(`${k}.G`)[0]),wide=lanes[1]-lanes[0];
  assert.ok(lanes.every((x,i)=>!i||Math.abs(x-lanes[i-1]-wide)<1e-6)&&wide>150,'eight lanes side by side, equally wide');
  assert.ok(Math.abs(home[0]-(lanes[0]+lanes[7])/2)<1e-6&&T.stars.every(s=>s.id==='home'||at(s.id)[1]<home[1]-60),'Home is at the foot, in the middle');
  for(const s of T.stars){
    if(s.id==='home')continue;const [x,y]=at(s.id);
    for(const id of [...s.needs??[],...s.any??[]])assert.ok(at(id)[1]>y+20,`${s.id} stands above ${id}`);
    assert.ok(Math.abs(x-lanes[s.arm])<=wide/2+1e-6,`${s.id} is in its lane`);
    if(s.slot==='C')assert.ok(T.stars.every(o=>at(o.id)[1]>=y),'the crowns are at the top');
    if(['G','B','D','M','C'].includes(s.slot))assert.equal(x,lanes[s.arm],`${s.id} is on the trunk of its lane`);
  }
  // What stands on one level in one lane stands on that level in every lane.
  for(const slot of ['G','L','R','X','B','FA','FB','D','Y','LA','RB','M','C'])assert.equal(new Set(T.stars.filter(s=>s.slot===slot).map(s=>at(s.id)[1])).size,1,slot);
  // No two stars so near that their names or bodies meet close up (lay out the names as the chart writes them).
  const boxes=[];for(const d of T.stars.flatMap(s=>[...s.needs??[]].map(id=>chart.way(T.star(id),s))).filter(d=>d.split('M').length>2)){
    // The gates stand at the ends of the two lines that leave the chart, and meet no star or name.
    const [,a,b]=d.split('M'),[x,y]=[+a.match(/H(-?[\d.]+)$/)[1],+a.split(/[ HV]/)[1]],[u,v]=b.split(/[ HV]/).map(Number);
    boxes.push(['gate',x-11,y-11,x+11,y+11],['gate',u-11,v-11,u+11,v+11]);}
  assert.equal(boxes.length,4);
  for(const s of T.stars){const [x,y]=at(s.id),r=chart.radius(s);boxes.push([s.id,x-r-2,y-r-2,x+r+2,y+r+2]);if(s.id!=='home'){const w=s.name.length*7.6+10;boxes.push([s.id,x-w/2,y-r-21,x+w/2,y-r-4]);}if(s.price)boxes.push([s.id,x-20,y+r+4,x+20,y+r+24]);}
  for(const a of boxes)for(const b of boxes)if(a[0]<b[0]||b[0]==='gate'&&a[0]!=='gate')assert.ok(!(a[1]<b[3]&&a[3]>b[1]&&a[2]<b[4]&&a[4]>b[2]),`${a[0]} and ${b[0]} lie over each other`);
  // Every line goes along the lanes or across them, and through no star but the two it joins.
  let gates=0;
  for(const s of T.stars)for(const id of [...s.needs??[],...s.any??[]]){
    const d=chart.way(T.star(id),s);assert.match(d,/^M-?[\d.]+ -?[\d.]+([HV]-?[\d.]+|M-?[\d.]+ -?[\d.]+)+$/,`${id} to ${s.id}: ${d}`);
    const parts=d.split('M').filter(Boolean);if(parts.length>1)gates++;
    const ends=[];
    for(const part of parts){
      let [x,y]=part.match(/^-?[\d.]+ -?[\d.]+/)[0].split(' ').map(Number);ends.push([x,y]);
      for(const m of part.matchAll(/([HV])(-?[\d.]+)/g)){
        const to=m[1]==='H'?[+m[2],y]:[x,+m[2]];
        for(const o of T.stars){if(o.id===id||o.id===s.id)continue;const [u,v]=at(o.id),r=chart.radius(o)+3;
          const near=Math.hypot(u-Math.max(Math.min(x,to[0]),Math.min(Math.max(x,to[0]),u)),v-Math.max(Math.min(y,to[1]),Math.min(Math.max(y,to[1]),v)));
          assert.ok(near>r,`the line from ${id} to ${s.id} runs through ${o.id}`);}
        [x,y]=to;
      }
      ends.push([x,y]);
    }
    // It begins at the one and ends at the other.
    assert.deepEqual(ends[0],at(id).map(n=>+n.toFixed(1)));assert.deepEqual(ends.at(-1),at(s.id).map(n=>+n.toFixed(1)));
  }
  // The lanes are a ring: the two bridges beyond the last lane go on to the first, through a gate at each edge.
  assert.equal(gates,2);
  // The whole chart lies inside its box.
  const [bx,by,bw,bh]=chart.box;for(const s of T.stars){const [x,y]=at(s.id);assert.ok(x>bx+60&&x<bx+bw-60&&y>by+60&&y<by+bh-60,s.id);}
});

test('a star that is brought to the middle of the room lies free: not at the edge, and under no button or name of a lane',()=>{
  // The rooms of the four screens the browser check uses, and the buttons as fleet.css places them: the small
  // chart in the lower left corner, the three round buttons in the lower right, «to forge» by the names of the lanes.
  for(const [w,h] of [[390,537],[360,355],[544,349],[1110,851]])for(const k of [.7,1,1.4]){
    const lost=[];
    for(const s of T.stars){
      const [x,y]=chart.place(s),[cx,cy]=chart.held(x,y,k,w,h),sx=w/2+(x-cx)*k,sy=h/2+(y-cy)*k;
      const n=chart.rows(k),head=chart.headAt(k,h/2-cy*k),top=Math.max(5,head),pill=head>=58?10:top+n*17+9;
      const inside=(l,t,r,b)=>sx>l&&sx<r&&sy>t&&sy<b;
      if(sx<24||sx>w-24||sy<24||sy>h-24)lost.push(`${s.id} at the edge`);
      if(inside(10,h-68,78,h-10))lost.push(`${s.id} under the small chart`);
      if(inside(w-54,h-158,w-10,h-10))lost.push(`${s.id} under the zoom buttons`);
      if(inside(10,pill,170,pill+44))lost.push(`${s.id} under «to forge»`);
      if(sy>top-2&&sy<top+n*17+2)lost.push(`${s.id} under the names of the lanes`);
    }
    assert.deepEqual(lost,[],`${w} x ${h} at ${k}`);
  }
  // However the chart is dragged, at least two stars are in the room (a crown and its mastery, in a corner of the smallest phone), and never none when it is as near as it goes: a lane is then nearly as wide as a phone.
  for(const [w,h] of [[390,537],[360,355],[544,349]])for(const k of [.7,1,1.7])for(const far of [[-1e5,-1e5],[1e5,-1e5],[-1e5,1e5],[1e5,1e5],[900,-1e5],[-1e5,-600]]){
    const [cx,cy]=chart.held(...far,k,w,h),seen=T.stars.filter(s=>{const [x,y]=chart.place(s),sx=w/2+(x-cx)*k,sy=h/2+(y-cy)*k,r=chart.radius(s)*k-4;return sx>-r&&sx<w+r&&sy>-r&&sy<h+r;});
    assert.ok(seen.length>=(k>1?1:2),`${w} x ${h} at ${k}, dragged to ${far}: ${seen.length} in sight`);
  }
  // And wherever it is dragged, at any zoom, the middle of a star is in the room and under no name of a lane:
  // there is always a star to press. Close up in the corner by the last lane, on a phone that lies down, the
  // two modules were behind the names and Home was out at the side (Codex).
  // «to forge» counts too: it lay over the only star in the room (Codex). Close up in a small room it steps aside (shy in starmap.js).
  for(const [w,h] of [[390,537],[360,355],[544,349],[1110,851]])for(const k of [.5,.7,1,1.25,1.4,1.7])for(let x=-600;x<=2000;x+=65)for(let y=-1500;y<=400;y+=47){
    const [cx,cy]=chart.held(x,y,k,w,h),n=chart.rows(k),head=chart.headAt(k,h/2-cy*k),top=head<5?5+n*17+8:0,pill=head>=58?10:Math.max(5,head)+n*17+9,shown=Math.min(w,h)>=520||k<=1.25;
    const seen=T.stars.filter(s=>{const [a,b]=chart.place(s),sx=w/2+(a-cx)*k,sy=h/2+(b-cy)*k;return sx>12&&sx<w-12&&sy>top+6&&sy<h-12&&!(shown&&sx>6&&sx<174&&sy>pill-4&&sy<pill+48);});
    assert.ok(seen.length,`${w} x ${h} at ${k}, dragged to ${x},${y}: no star to press`);
  }
});
test('with the arrow keys every star is reached from Home, a way leads back, and a star close by is not passed',()=>{
  const ways=[[-1,0],[1,0],[0,-1],[0,1]],next=id=>ways.map(w=>chart.toward(id,...w)).filter(Boolean);
  const from=start=>{const seen=new Set([start]),todo=[start];while(todo.length)for(const id of next(todo.pop()))if(!seen.has(id)){seen.add(id);todo.push(id);}return seen;};
  assert.equal(from('home').size,T.stars.length);
  for(const s of T.stars)assert.ok(from(s.id).has('home'),`no way back from ${s.id}`);
  // Up from Home is a module, and down from a module is Home or a module beside it: never a jump over a level.
  assert.equal(T.star(chart.toward('home',0,-1)).slot,'G');
  for(const k of T.order)assert.equal(chart.toward(`${k}.G`,0,1),'home');
  // From a bridge, right is the doctrine just beside it, not the next bridge along the row (Codex).
  assert.equal(chart.toward('y0',1,0),'carrier.D');
  // Up a trunk no level is skipped: each step is at most a level and a half.
  for(const s of T.stars)for(const w of ways){const to=chart.toward(s.id,...w);if(!to||!w[1])continue;const d=Math.abs(chart.place(T.star(to))[1]-chart.place(s)[1]);assert.ok(d<=190,`${s.id} to ${to}: ${d}`);}
});

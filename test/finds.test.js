import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import {finds,found,needs,nameOf,tally,lightOf,plainLight,hues,givenBy,givenAt} from '../src/fleet/finds.js';
import {bossFell,levels} from '../src/fleet/admirals.js';
import {bosses} from '../src/fleet/bosses.js';
import {cards,enemyFleet} from '../src/fleet/cards.js';
import {doctrines} from '../src/fleet/combos.js';
import {nodeOf} from '../src/fleet/tree.js';
import {fight,muster,dice} from '../src/fleet/combat.js';

const ship=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const fleet=(more={})=>({...R.me,hull:1,flag:ship('flagship'),front:[ship('cruiser'),ship('cruiser'),ship('battleship')],back:[],wings:[],...more});
const all=()=>({beat:{home:9},won:{home:levels},felled:Object.fromEntries(bosses.map(b=>[b.key,1]))});

test('every boss and every danger opens one thing, once, and nothing else is locked',()=>{
  assert.deepEqual(finds.filter(f=>f.boss).map(f=>f.boss).sort(),bosses.map(b=>b.key).sort());
  assert.deepEqual(finds.filter(f=>f.danger).map(f=>f.danger),Array.from({length:levels},(_,i)=>i+1));
  for(const f of finds){assert.ok(nameOf(f)&&needs(f)&&!found({},f.key)&&found(all(),f.key),f.key);}
  for(const k of [...Object.keys(cards),...Object.keys(doctrines)])assert.equal(found({},k),!nodeOf(k)&&!finds.some(f=>f.key===k),k);
  const g=R.fresh();for(const b of bosses){assert.deepEqual(bossFell(g,false,b.key).finds,[givenBy(b.key).key]);assert.deepEqual(bossFell(g,false,b.key).finds,[]);assert.equal(g.records.felled[b.key],2);}
  // Whoever wins higher up has what the levels below give as well.
  g.danger=3;assert.deepEqual(bossFell(g,true,'devourer').finds,[1,2,3].map(n=>givenAt(n).key));assert.deepEqual(tally(all()),[finds.length,finds.length]);
});
test('what has not been found is never offered, sold or given, and then it is',()=>{
  const seen=rec=>{const out=new Set(),add=x=>{if(typeof x==='string')out.add(x);else{out.add(x.kind);(x.mods??[]).forEach(m=>out.add(m));}};
    for(let i=0;i<500;i++){
      const g=R.fresh();g.records={...g.records,...structuredClone(rec)};g.battle=g.best=9;R.give(g,'bombers',2);if(i%2)g.doctrines=['hunters'];
      for(const kind of ['fight','elite','boss']){const r=R.rewards(g,9,{kind,won:7});r.picks.flat().forEach(add);(r.doctrines??[]).forEach(k=>out.add(k));}
      M.realm(g).stop={cell:0,kind:'trade'};W.arrive(g).stock.forEach(add);
    }return out;};
  const before=seen({}),after=seen(all());
  for(const f of finds)if(f.type!=='hue'){assert.ok(!before.has(f.key),`${f.key} before`);assert.ok(after.has(f.key),`${f.key} after`);}
});
test('what a boss gives lies among its prizes at once',()=>{
  for(const k of ['plating','vortex','carrier','shard'])for(let i=0;i<20;i++){
    const g=R.fresh();g.battle=g.best=6;g.records.felled={[finds.find(f=>f.key===k).boss]:1};g.gifts=R.rewards(g,6,{kind:'boss',won:4});const was=g.gifts.picks.map(l=>l.length);
    R.feature(g,[k]);assert.deepEqual(g.gifts.picks.map(l=>l.length),was);assert.equal(g.gifts.picks.flat().filter(x=>(x.kind??x)===k).length,1);
  }
  const g=R.fresh();R.feature(g,['plating']);assert.ok(!g.gifts);
});
test('the new cards do what they say',()=>{
  const foe=enemyFleet(9,1),sum=(f,e=foe)=>{let n=0;for(let i=0;i<40;i++){const r=fight(f,e,{log:true,rng:dice(i)});n+=r.winner===0;}return n;};
  // Plating takes the same off every hit on the hull, but never more than two thirds.
  const blow=(mods,weapon)=>{for(let i=0;i<30;i++){const r=fight(fleet({front:[ship('cruiser',mods)]}),{...enemyFleet(3,1),acts:[],flag:ship('flagship',[weapon],1),front:[],back:[],wings:[]},{log:true,rng:dice(i)});const m=r.marks.find(m=>!m.u.side&&m.u.kind==='cruiser'&&m.kind===(weapon==='driver'?'driver':undefined)||!m.u.side&&m.u.kind==='cruiser'&&m.dmg&&m.kind===weapon);if(m)return m.dmg;}};
  const plain=blow([],'rail'),plated=blow(['plating'],'rail');assert.ok(plated<plain,`${plated} ${plain}`);
  assert.equal(muster(fleet({front:[ship('cruiser',['plating'])]}),0)[1].plate,Math.round(11*1.6));
  // The ring reaches whoever stands beside the target, and only once is it drawn.
  const ring=fight(fleet({flag:ship('flagship',['vortex'])}),{...foe,front:[ship('cruiser'),ship('cruiser'),ship('cruiser')]},{log:true,rng:dice(3)}),drawn=ring.events.filter(e=>e.kind==='vortex');
  assert.ok(drawn.length&&drawn.every(e=>!e.quiet));assert.ok(new Set(ring.marks.filter(m=>m.u.side&&m.kind==='vortex').map(m=>m.u)).size>=2);
  // Needles do more to a ship that is open already.
  const dug=hurt=>{const r=fight(fleet({flag:ship('flagship',['shard'])}),{...foe,front:[{...ship('battleship',[],9),hurt}],back:[],wings:[]},{log:true,rng:dice(5)}),e=r.events.find(e=>e.kind==='shard'&&e.dealt);return e.dealt;};
  assert.ok(dug(.6)>dug(0)*1.3);
  // A carrier is a hangar as well.
  const wing=muster(fleet({front:[ship('carrier')],wings:[ship('fighters')]}),0).find(u=>u.wing);assert.ok(wing.in.some(l=>l.kind==='hangar'));
  assert.ok(sum(fleet({flag:ship('flagship',['shard'])}))>=0);
});
test('Auto plays a carrier, and with wings beside it',()=>{
  const g=R.fresh();g.battle=g.best=12;g.xp=1200;g.records.felled={leviathan:1};g.cards=[];g.hand=[];
  for(const k of ['carrier','cruiser','destroyer','fighters','bombers'])g.hand.push(R.give(g,k,3).id);
  R.auto(g);assert.ok(R.all(g).some(s=>R.card(g,s.id).kind==='carrier'));assert.ok(g.wings.filter(Boolean).length===2);
});
test('a ring whose target is gone is seen to hit the one beside it',()=>{
  // Every ship that loses hull to a ring has one that is drawn landing at that moment.
  let late=0;
  for(let i=0;i<150;i++){
    const r=fight(fleet({flag:ship('flagship',['vortex'],2),front:[null,ship('cruiser',[],2),ship('cruiser',[],2)]}),enemyFleet(3,undefined,{kind:'fight',of:1}),{log:true,rng:dice(i)});
    for(const m of r.marks)if(m.u.side&&m.kind==='vortex'){if(m.miss)continue;const e=r.events.find(e=>e.kind==='vortex'&&Math.abs(e.end-m.t)<.02&&!e.late&&!(e.miss&&m.dead));assert.ok(e,`${i} at ${m.t}`);late+=e.to===m.u&&e.dealt<60;}
  }
  assert.ok(late);
});
test('the doctrines hold against black holes as well, and plating says that it does not',()=>{
  const bite=(laws,mods=[])=>{for(let i=0;i<60;i++){const r=fight(fleet({doctrines:laws,flag:ship('flagship',mods),front:[],hull:4}),{...enemyFleet(3,1),flag:ship('flagship',['gravity'],1),front:[],back:[],wings:[]},{log:true,rng:dice(i)}),e=r.events.find(e=>e.kind==='gravity'&&e.dealt),at=r.marks.filter(m=>m.u===e?.to&&m.t<e.end-1e-6).at(-1)?.hp??e?.to.max;if(e)return e.dealt/at;}};
  assert.ok(Math.abs(bite(['hold'])/bite([])-.75)<.03);assert.ok(Math.abs(bite([],['plating'])/bite([])-1)<.03);assert.match(cards.plating.text,/Black holes and boss attacks ignore it/);
});
test('the new doctrines do what they say',()=>{
  const g=R.fresh();g.battle=g.best=9;const hand=R.handSize(g),stars=R.command(g);R.adopt(g,'heavy');assert.equal(R.handSize(g),hand-1);assert.equal(R.command(g),stars+4);
  g.flag.hurt=.5;const price=R.repairPrice(g,g.flag),pay=R.earns(g,9,true,'fight');R.adopt(g,'raider');assert.ok(Math.abs(R.repairPrice(g,g.flag)-1.5*price)<=1);assert.ok(Math.abs(R.earns(g,9,true,'fight')-1.5*pay)<=1);
  assert.equal(muster(fleet({doctrines:['hold']}),0)[0].guard,.75);
  // Against an enemy the plain fleet beats about half of the time.
  const wins=(l,level)=>{let n=0;for(let i=0;i<200;i++)n+=fight(fleet({doctrines:l}),enemyFleet(5,level),{rng:dice(i)}).winner===0;return n;};
  let low=.5,high=30;for(let i=0;i<9;i++){const m=Math.sqrt(low*high);if(wins([],m)>100)low=m;else high=m;}
  const at=Math.sqrt(low*high),base=wins([],at);assert.ok(base>40&&base<160,`${base}`);for(const k of ['hold','quarter'])assert.ok(wins([k],at)>base,`${k} ${wins([k],at)} ${base}`);
});
test('a prize or a stock that is broken loses what is wrong with it, never the game',()=>{
  const ok=R.fresh();ok.battle=ok.best=9;ok.records.fights=33;
  for(const picks of [[[null,'rail']],[['nope','rail']],[[{kind:'x'},{kind:'cruiser',level:2,mods:[null,'rail']}]],[],null,'x',[null],[['vortex','shard']],[[{}]],[['rail',{kind:'cruiser',level:1}]],[[{kind:'cruiser',level:2,mods:['destroyer','hangar','busters','rail','rail','rail','rail']}]]])for(const doctrines of [undefined,['ranks'],['hunters']]){
    const g=structuredClone(ok);g.gifts={level:3,at:9,won:5,kind:'elite',picks,...(doctrines?{doctrines}:{})};const stock=Array.isArray(picks)&&Array.isArray(picks[0])?picks[0]:picks;M.realm(g).stop={cell:0,kind:'trade',stock};
    R.mend(g);assert.equal(g.records.fights,33);
    for(const gifts of ['broken',7,[],true])assert.equal(R.mend({...structuredClone(ok),gifts}).gifts??null,null);
    if(g.gifts?.doctrines)R.adopt(g,g.gifts.doctrines[0]);
    if(g.gifts){R.suited(g);assert.ok(g.gifts.picks.length&&g.gifts.picks.every(l=>l.length&&l.every(o=>cards[o.kind??o])));}
    assert.ok(g.map.stop.stock.every(o=>cards[o.kind]&&(o.mods??[]).every(k=>cards[k].type==='module')));for(const l of g.gifts?.picks??[])assert.equal(new Set(l.map(o=>typeof o)).size,1);
  }
});
test('the lights are a choice among those that were won, and a broken save has none',()=>{
  const rec=all();assert.equal(lightOf(rec),plainLight);rec.light='gold';assert.equal(lightOf(rec),hues.at(-1).light);
  const g=R.fresh();for(const light of ['gold','x',7,null,{}]){g.records.light=light;R.mend(g);assert.ok(!('light' in g.records));}
  for(const felled of ['x',false,0,'',[1],{hammer:-1,nobody:4},{hammer:'2'},null]){g.records.felled=felled;R.mend(g);assert.equal(tally(g.records)[0],0);assert.equal(R.rewards(g,6,{kind:'boss',won:4}).picks.length,2);}
});

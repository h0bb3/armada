import test from 'node:test';
import assert from 'node:assert/strict';
import {muster} from '../src/fleet/combat.js';
import {cards} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';
import {threatOf,threats,nameOf} from '../src/fleet/threat.js';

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
test('damage stays after a battle, is mended for scrap or by a rest, and never costs more than a new ship',()=>{
  const g=R.fresh();g.battle=g.best=6;const a=put(g,'cruiser','front',1,3),b=put(g,'cruiser','front',2),rest=g.cards.find(c=>c.kind==='destroyer');rest.hurt=.5;
  const fly=put(g,'fighters','wings',0),l=muster(R.fleet(g),0),of=c=>l.find(u=>u.spec.id===c.id);
  of(a).hp*=.6;of(b).hp*=.97;of(fly).hp*=.4;l.find(u=>u.kind==='flagship').hp*=.7;R.fallen(g,l);
  assert.ok(Math.abs(a.hurt-.4)<.01);assert.ok(!b.hurt,'a scratch is nothing');assert.ok(!fly.hurt,'a wing takes new craft');assert.ok(Math.abs(g.flag.hurt-.3)<.01);assert.ok(Math.abs(rest.hurt-(.5-R.rests))<.01,'it sat out');
  assert.deepEqual(R.hurts(g).slice(0,2),[g.flag,a]);
  // It fights as it is: less hull and weaker guns.
  const now=muster(R.fleet(g),0).find(u=>u.spec.id===a.id);assert.ok(Math.abs(now.hp/now.max-.6)<.01);
  const p=R.repairPrice(g,a);assert.ok(p>0&&p<R.rebuildPrice(g,a)+W.cost('cruiser',3));g.scrap=p-1;assert.ok(!R.repair(g,a));assert.ok(a.hurt);
  const m=M.realm(g);m.cells.find(c=>c.kind==='yard').kind='dock';m.cells.find(c=>c.kind==='dock').own=true;assert.ok(R.repairPrice(g,a)<=p/2+1,'a dock halves it');
  g.scrap=99;const sum=R.repairSum(g);R.mendAll(g);assert.equal(R.hurts(g).length,0);assert.equal(g.scrap,99);assert.ok(sum>0);sound(g);
  // Saved and loaded, a strange number does no harm.
  a.hurt=7;b.hurt='x';R.mend(g);assert.ok(a.hurt<=R.worst);assert.ok(!b.hurt);
});
test('a dock mends or pays, and a wreck goes deeper until it goes off',()=>{
  const at=kind=>{const g=player(5);g.scrap=10;const m=M.realm(g);m.stop={kind,cell:0};W.arrive(g);for(const c of g.cards)if(cards[c.kind].type==='ship')c.hurt=.2;g.flag.hurt=.4;return g;};
  let g=at('dock');W.dock(g,true);assert.equal(R.hurts(g).length,0);assert.equal(g.scrap,10);
  g=at('dock');const pay=W.queuePay(g);W.dock(g,false);assert.equal(g.scrap,10+pay);assert.ok(g.flag.hurt);
  g=at('wreck');const s=g.map.stop,n=g.cards.length;for(let i=0;i<W.rooms.length;i++)assert.ok(W.search(g,()=>.01));
  assert.equal(s.found.length,W.rooms.length);assert.ok(g.scrap>10);assert.equal(g.cards.length,n+2);assert.ok(!W.search(g,()=>.01),'there is no fourth room');sound(g);
  g=at('wreck');W.search(g,()=>.01);const kept=g.scrap,was=g.flag.hurt;W.search(g,()=>.999);assert.ok(g.map.stop.trap);assert.equal(g.scrap,kept,'what was found stays');assert.ok(Math.abs(g.flag.hurt-was-W.trapped)<.001);assert.ok(!W.search(g,()=>.01));sound(g);
});
test('every enemy fleet has a type, and the systems next to each other differ',()=>{
  let same=0,n=0;
  for(let i=0;i<8;i++){
    const of=[1,2,3].map(of=>threatOf({n:i*7+3,kind:'fight',of}));for(const t of of)assert.ok(t.name&&t.icon&&t.line({n:i*7+3,kind:'fight',of:1,level:2})&&!/undefined|NaN/.test(t.line({n:i*7+3,kind:'fight',of:1,level:2})));
    n++;if(new Set(of.map(t=>t.key)).size<2)same++;
  }
  assert.equal(same,0,`${same} of ${n} sectors have one type only`);
  for(const t of Object.values(threats))for(const k of t.weak)assert.ok(nameOf(k),k);
});
test('a deal that costs hull is never free, and what came before or is only lent keeps its rules',()=>{
  const deal=(title,hurt)=>{const g=player(5);g.flag.hurt=hurt;M.realm(g);g.map.stop={kind:'event',cell:0,event:W.events.findIndex(e=>e.title===title)};return g;};
  for(const title of ['Pirate bargain','Solar storm','Last stand']){
    let g=deal(title,R.worst);const n=g.cards.length,s=g.scrap;W.choose(g,0);assert.ok(!g.map.stop.done,title);assert.equal(g.cards.length,n);assert.equal(g.scrap,s);assert.match(W.events[g.map.stop.event].options[0].sure(g),/too damaged/);
    assert.ok(W.choose(g,1),`${title}: there is always a way on`);g=deal(title,.4);W.choose(g,0);assert.ok(g.flag.hurt>.5,title);
  }
  const g=deal('Test pilots',0);for(const c of g.cards)if(cards[c.kind].type==='ship')c.hurt=.6;const d=W.choose(g,0);assert.equal(R.card(g,d.card.id).hurt,.5);assert.equal(d.card.hurt,.5);
  // A ship that fell before damage was kept comes back as the others do.
  const h=R.fresh();h.battle=1;const a=put(h,'cruiser','front',1),lent=put(h,'destroyer','front',2);lent.lent=true;
  const l=muster(R.fleet(h),0);l.find(u=>u.spec.id===a.id).hp*=1-16/340;l.find(u=>u.spec.id===lent.id).hp*=.5;R.fallen(h,l);assert.ok(!a.hurt,'less than 5% is nothing');assert.ok(!lent.hurt,'a reserve goes back');
  a.down=true;for(const k of ['hand','pile','rest'])h[k]=h[k].filter(id=>id!==a.id);h.scrap=99;assert.ok(R.rebuild(h,a));assert.equal(a.hurt,R.rebuilt);
  // A rest mends all of the last fifth and no more, and a module gives a damaged ship its share.
  a.hurt=.25;h.spent=false;h.front=h.front.map(s=>s?.id===a.id?null:s);h.hand=h.hand.filter(id=>id!==a.id);if(![...h.pile,...h.rest].includes(a.id))h.rest.push(a.id);R.fallen(h,muster(R.fleet(h),0));assert.equal(a.hurt,.05);
  const m=R.give(h,'armour',1),whole=R.give(h,'cruiser',1),gain=c=>R.gain(h,c,m).n;a.hurt=.5;assert.ok(Math.abs(gain(a)*2-gain(whole))<=1);assert.equal(R.gain(h,a,m).text,`+${gain(a)} hull`);
});

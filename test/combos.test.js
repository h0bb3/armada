import test from 'node:test';
import assert from 'node:assert/strict';
import {combos,doctrines,names,combosOf,tier,goal,power,count,aboard} from '../src/fleet/combos.js';
import {cards} from '../src/fleet/cards.js';
import {muster,fight,strength,dice,odds} from '../src/fleet/combat.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as builds from '../src/fleet/builds.js';

const ship=(kind,...mods)=>({kind,level:2,modules:mods.map(kind=>({kind,level:2}))});
const fleet=(o={})=>({family:0,combos:true,doctrines:[],flag:ship('flagship',...o.flag??[]),front:o.front??[ship('cruiser')],back:o.back??[],wings:o.wings??[],...o.more});
const foe=(level=2)=>({family:1,flag:{kind:'flagship',level,modules:[]},front:[{kind:'battleship',level,modules:[]},{kind:'cruiser',level,modules:[]}],back:[],wings:[]});
const of=(units,kind)=>units.find(u=>u.kind===kind);

test('every synergy is made of real cards, and can be reached with what a hand holds',()=>{
  for(const k of names){const c=combos[k];
    assert.ok(c.of.every(x=>cards[x]),k);assert.equal(c.at.length,c.gives.length);assert.ok(c.at.every((a,i)=>!i||a>c.at[i-1]&&c.gives[i]>c.gives[i-1]));
    assert.equal(tier(k,c.at[0]-1),0);assert.equal(power(k,c.at[0]-1),0);assert.equal(power(k,c.at[0]),c.gives[0]);assert.equal(power(k,99),c.gives.at(-1));
    assert.equal(goal(k,0),c.at[0]);assert.equal(goal(k,c.at[0]),c.at[1]);assert.equal(goal(k,99),c.at.at(-1));
    for(const n of c.gives)assert.ok(c.say(n).length<90&&!/NaN|undefined/.test(c.say(n)+c.brief(n)));}
  assert.equal(count(aboard(fleet({flag:['ion'],front:[ship('cruiser','ion','shield')]}))).ion,2);
});
test('wings, destroyers, crews and siege weapons get what their synergy says, and only then',()=>{
  const wings=[ship('fighters','seekers'),ship('bombers')],plain=muster(fleet({wings}),0),with3=muster(fleet({wings,more:{combos:false}}),0),
    a=of(plain,'fighters'),b=of(with3,'fighters'),k=1+combos.carrier.gives[0];
  assert.equal(a.max,Math.round(b.max*k));assert.equal(a.hp,a.max);a.arms.forEach((w,i)=>assert.ok(Math.abs(w.dmg-b.arms[i].dmg*k)<1e-9));assert.ok(Math.abs(a.each*a.craft-a.max)<1e-9);
  const pack=n=>of(muster(fleet({front:Array.from({length:n},()=>ship('destroyer'))}),0),'destroyer').quick;
  assert.equal(pack(2),1);assert.equal(pack(3),1+combos.pack.gives[0]);
  const crew=muster(fleet({front:[ship('cruiser','armour')],back:[ship('medic','repair')]}),0);assert.ok(of(crew,'cruiser').mend>0&&of(crew,'flagship').mend>0);
  const siege=muster(fleet({flag:['torpedo','driver'],wings:[ship('bombers')]}),0);
  assert.ok(of(siege,'bombers').arms[0].siege&&of(siege,'flagship').arms.filter(w=>w.module).every(w=>w.siege)&&!of(siege,'flagship').arms.find(w=>w.kind==='gun').siege);
});
test('ion slows whoever it hits, and a wall of shields recharges while it holds',()=>{
  // Shots their ships fire, with and without the synergy, in the same battles.
  const shots=on=>{let n=0,t=0;for(let i=0;i<60;i++){const r=fight(fleet({flag:['ion','ion'],front:[ship('cruiser','ion'),ship('cruiser')],more:{combos:on}}),foe(3),{log:true,rng:dice(i)});n+=r.events.filter(e=>e.u.side).length;t+=r.t;}return n/t;};
  assert.ok(shots(true)<shots(false)*.9);
  const f=on=>fleet({flag:['shield'],front:[ship('cruiser','shield'),ship('cruiser','shield')],back:[ship('cruiser','shield')],more:{combos:on}});
  assert.ok(odds(f(true),foe(5),200)>odds(f(false),foe(5),200)+.03);
  for(let i=0;i<20;i++)for(const u of fight(f(true),foe(3),{rng:dice(i)}).units)assert.ok(u.shield>=0&&u.shield<=u.shieldMax+1e-9);
});
test('the enemy has no synergies, and strength shows what mine are worth',()=>{
  for(const u of muster({...foe(),front:Array.from({length:5},()=>ship('destroyer'))},1))assert.equal(u.quick,1);
  const f=fleet({front:Array.from({length:4},()=>ship('destroyer')),back:[ship('destroyer')]});
  assert.ok(strength(f,foe()).synergy>strength({...f,combos:false},foe()).synergy);
});
test('a doctrine changes the ships it speaks of and no other',()=>{
  const all={flag:['gravity'],front:[ship('destroyer'),ship('battleship')],back:[ship('cruiser')],wings:[ship('fighters'),null]},with_=(...l)=>muster(fleet({...all,more:{doctrines:l,combos:false}}),0),plain=with_();
  const gun=u=>u.arms[0].dmg,ratio=(l,kind,f)=>f(of(with_(l),kind))/f(of(plain,kind)),near=(a,b)=>assert.ok(Math.abs(a-b)<.01,`${a} ${b}`);
  near(ratio('wings','fighters',u=>u.max),.7);near(ratio('wings','cruiser',u=>u.max),1);
  near(ratio('ranks','cruiser',gun),.8);near(ratio('ranks','battleship',gun),1);assert.equal(of(with_('ranks'),'battleship').guard,.8);assert.equal(of(with_('ranks'),'cruiser').guard,1);
  near(ratio('guns','cruiser',gun),1.2);near(ratio('guns','flagship',u=>u.max),.85);
  assert.equal(of(with_('guns'),'flagship').arms.find(w=>w.kind==='gravity').dmg,of(plain,'flagship').arms.find(w=>w.kind==='gravity').dmg,'a black hole takes the same share');
  near(ratio('light','destroyer',gun),1.3);near(ratio('light','destroyer',u=>u.max),1.3);near(ratio('light','cruiser',gun),1);
  for(const k in doctrines)for(const x of [doctrines[k].good,doctrines[k].bad])assert.ok(x.length<60,x);
  const early=l=>{let n=0;for(let i=0;i<30;i++)n+=fight(fleet({more:{doctrines:l}}),foe(),{log:true,rng:dice(i)}).events.filter(e=>!e.u.side&&e.t<14).length;return n;};
  assert.ok(early(['strike'])>early([])*1.25);
});
test('what a doctrine does to the deck: command, hand, scrap and the ships that fall',()=>{
  const g=R.fresh();g.battle=g.best=9;const wing=R.give(g,'bombers',2),big=R.give(g,'battleship',2);R.deal(g);
  const price=c=>R.priceOf(g,c),hand=R.handSize(g),up=R.price(g,big);assert.equal(price(wing),2);assert.equal(price(big),4);assert.ok(R.redrawable(g).length);
  R.adopt(g,'wings');R.adopt(g,'light');assert.equal(price(wing),0);assert.equal(price(big),5);
  R.adopt(g,'full');assert.equal(R.handSize(g),hand+2);assert.deepEqual(R.redrawable(g),[]);R.deal(g);assert.equal(g.hand.length,hand+2);
  R.adopt(g,'yards');assert.equal(R.price(g,big),Math.round(up*1.15));
  R.auto(g);const l=muster(R.fleet(g),0);for(const u of l)if(u.row!=='flag')u.hp=0;const n=R.deck(g).length,out=R.fallen(g,l);
  assert.deepEqual(out.gone,[]);assert.ok(out.all.length);assert.equal(R.deck(g).length,n);assert.deepEqual(R.down(g),[]);assert.ok(R.open(g));
});
test('a doctrine is offered after the first elite and every boss, one of three, and none twice',()=>{
  const g=R.fresh();g.battle=g.best=6;assert.ok(!('doctrines' in R.rewards(g,6,{kind:'fight',won:4})));
  g.gifts=R.rewards(g,6,{kind:'elite',won:4});assert.equal(new Set(g.gifts.doctrines).size,3);
  const [k]=g.gifts.doctrines;R.adopt(g,k);assert.deepEqual(g.doctrines,[k]);assert.ok(!g.gifts.doctrines);
  assert.ok(!('doctrines' in R.rewards(g,6,{kind:'elite',won:4})));
  while(R.rewards(g,6,{kind:'boss',won:4}).doctrines){const l=R.rewards(g,6,{kind:'boss',won:4}).doctrines;assert.ok(l.length&&l.every(k=>!g.doctrines.includes(k)));R.adopt(g,l[0]);}
  assert.deepEqual([...g.doctrines].sort(),Object.keys(doctrines).sort());
  // What is saved is mended.
  const s=JSON.parse(JSON.stringify(g));s.doctrines=['wings','wings','nonsense','constructor'];s.gifts={...R.rewards(R.fresh(),6,{kind:'boss',won:4}),doctrines:['wings','guns',7]};R.mend(s);
  assert.deepEqual(s.doctrines,['wings']);assert.deepEqual(s.gifts.doctrines,['guns']);delete s.doctrines;R.mend(s);assert.deepEqual(s.doctrines,[]);
  assert.deepEqual(R.anew(g).doctrines,[],'a new game begins without any');
});
test('head hunters: every third battle is an elite, and an elite gives two ships',()=>{
  for(let t=0;t<30;t++){
    const g=R.fresh();g.battle=g.best=8;g.maps=1+t%5;const m=M.realm(g),fights=m.cells.filter(c=>c.kind==='fight'),was=m.cells.filter(c=>c.kind==='elite').length,places=m.cells.map(c=>c.guard?.place);
    const to=m.cells.findIndex(c=>c.kind==='fight');M.aim(g,to);R.adopt(g,'hunters');
    assert.equal(m.cells.filter(c=>c.kind==='elite').length-was,Math.floor((fights.length-1+1)/3));assert.equal(m.cells[to].kind,'fight','not the one the fleet is on its way to');
    assert.deepEqual(m.cells.map(c=>c.guard?.place),places);for(const c of m.cells)if(c.kind==='elite')assert.ok(R.met({...c.guard,level:2}).kind==='elite');
  }
  const g=R.fresh();g.battle=g.best=8;R.adopt(g,'hunters');assert.ok(M.realm(g).cells.filter(c=>c.kind==='elite').length>1,'on the next map as well');
  const {picks}=R.rewards(g,8,{kind:'elite',won:5});assert.equal(picks.length,3);assert.ok(picks[0].every(o=>o.mods)&&picks[1].every(o=>o.mods)&&typeof picks[2][0]==='string');
  assert.equal(R.rewards(g,8,{kind:'boss',won:5}).picks.length,2);
});
test('the screens count the same cards as the battle',()=>{
  const g=R.fresh();g.battle=g.best=9;for(const [k,m] of [['cruiser',['ion','ion']],['cruiser',['shield']]])R.give(g,k,2,m);g.flag.modules.push(R.give(g,'ion',2).id);R.deal(g);R.auto(g);
  assert.deepEqual(R.fielded(g),count(aboard(R.fleet(g))));assert.equal(R.built(g).ion,3);
  assert.match(builds.chips(g),/Ion storm/);assert.match(builds.gains(g,['cruiser','ion']),/3→4/);assert.match(builds.sheet(g),/3 in your deck/);
  for(const kind in cards)assert.ok(!/undefined|NaN/.test(builds.marks(g,[kind])+builds.lines(g,[kind]).join('')));
});

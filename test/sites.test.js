import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,odds,drawn,dice} from '../src/fleet/combat.js';
import {cards,enemyFleet,foes} from '../src/fleet/cards.js';
import {grounds,tasks,groundOf,taskOf,sited,evenAt,spares,useless} from '../src/fleet/sites.js';
import {answers} from '../src/fleet/threat.js';
import {bosses,deeds} from '../src/fleet/bosses.js';
import {sectors,acts as drafted,legs} from '../src/fleet/career.js';
import {icon} from '../src/fleet/icons.js';
import {shapes,chart,acts} from '../src/fleet/charts.js';
import {stage,openAt} from '../src/fleet/stage.js';
import {PerspectiveCamera} from 'three';
import {stepWorld} from '../src/world.js';
import {director} from '../src/cinema.js';
import * as M from '../src/fleet/realm.js';
import * as R from '../src/fleet/rules.js';

// Where a battle is fought and what it is about (sites.js), and the maps they lie on.
const s=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const fleet=(front,back=[],wings=[],flag=[])=>({name:'You',light:'#fff',family:0,flag:s('flagship',flag,5),front:[0,1,2,3].map(i=>front[i]??null),back:[0,1,2].map(i=>back[i]??null),wings:[wings[0]??null,wings[1]??null]});
const wall=()=>fleet([s('cruiser',['armour']),s('battleship',['armour']),s('battleship',['lance']),s('cruiser',['rail'])],[s('destroyer'),s('medic'),s('destroyer',['torpedo'])],[s('fighters')],['shield']);
const tough=fleet([1,2,3,4].map(()=>s('battleship',['armour','repair'],9)),[s('medic',[],9),s('medic',[],9)],[],['armour','shield']);
const foe=(ground,task,n=9,level=2)=>enemyFleet(n,level,{n,kind:'fight',of:1,pic:1,...(ground?{ground}:{}),...(task?{task}:{})});
const all=(a,b,n=30)=>Array.from({length:n},(_,i)=>fight(a,b,{rng:dice(i),log:true}));
const over=r=>r.sides[0][0].hp<=0;

test('every ground and task is told in full, with a sign and with cards that exist',()=>{
  for(const list of [grounds,tasks])for(const [key,x] of Object.entries(list)){
    assert.ok(x.name.length<=15,`${x.name} fits on a phone`);assert.ok(!icon(x.icon).endsWith('></svg>')||icon(x.icon).length>icon('nothing').length,`${key} has a picture`);
    for(const text of [x.brief(x),x.say(x),x.tip]){assert.ok(text&&!/undefined|NaN/.test(text),`${key}: ${text}`);assert.ok(!text.endsWith('.'));}
    assert.ok(x.brief(x).length<=29,`${key}: ${x.brief(x)}`);
    for(const k of [...x.weak,...x.avoid])assert.ok(cards[k]&&!cards[k].guest,`${key} asks for ${k}`);
    assert.ok(!x.weak.some(k=>x.avoid.includes(k)));assert.ok(x.even>.6&&x.even<1.8);
    assert.deepEqual(JSON.parse(JSON.stringify(sited({[list===grounds?'ground':'task']:key}))),sited({[list===grounds?'ground':'task']:key}),'plain numbers, for the workers');
  }
  for(const key of ['constructor','toString','nothing',null,7])assert.equal(groundOf({ground:key}).key,'');
  // Nothing is asked for that is worth less there, and nothing that is still locked.
  for(const ground of Object.keys(grounds))for(const task of Object.keys(tasks)){const {bring,leave}=answers({n:9,kind:'fight',of:1,pic:1,ground,task},{});assert.ok(bring.length&&bring.length<=4&&!bring.some(k=>leave.includes(k)),`${ground} ${task}`);}
});
test('a ground does to both fleets what it says',()=>{
  const near=(a,b,by,what)=>assert.ok(Math.abs(a-b)<by,`${what}: ${a} for ${b}`),shielded=()=>fleet([s('cruiser',['shield']),s('battleship',['engines'])],[s('destroyer',['shield'])],[s('fighters')],['engines']);
  const enemy=(g,task)=>({...shielded(),name:'Them',...sited({ground:g,task})});
  assert.ok(drawn(shielded(),enemy('nebula')).every(u=>!u.shieldMax&&!u.shield&&!u.in.some(l=>l.kind==='shield')));
  assert.ok(drawn(shielded(),enemy('well')).every(u=>!u.dodge));
  // Half the shells hit a rock, and nothing else does.
  const share=(g,kinds)=>{const l=all(wall(),{...wall(),...sited({ground:g})}).flatMap(r=>r.events.filter(e=>kinds.includes(e.kind)&&!e.to.wing));return l.filter(e=>e.miss).length/l.length;};
  near(share('belt',['cannon'])-share('',['cannon']),grounds.belt.stops,.12,'rocks');near(share('belt',['lance','missile']),share('',['lance','missile']),.1,'beams and torpedoes');
  assert.ok(share('dust',['cannon'])>share('',['cannon'])+.2);
  for(const r of all(wall(),{...wall(),...sited({ground:'heat'})},12)){assert.ok(r.marks.some(m=>m.burnt));assert.ok(!r.units.some(u=>u.by==='heat'),'fire finishes nobody off');}
  // A mine for each ship in front, and a wing clears two of them.
  for(const wings of [0,1,2]){
    const me=fleet([1,2,3,4].map(()=>s('battleship',['armour'],9)),[],Array.from({length:wings},()=>s('bombers',[],9)),['armour']);
    for(const r of all(me,{...fleet([s('destroyer',[],1)]),name:'Them',...sited({ground:'mines'})},6))assert.equal((r.struck??[]).filter(h=>!h.u.side).length,4-2*wings);
  }
  const lit=all(fleet([s('cruiser')],[s('destroyer')]),{...wall(),...sited({ground:'storm'})},10);assert.ok(lit.some(r=>r.struck?.length));
  for(const r of lit)for(const h of r.struck??[]){assert.notEqual(h.u.row,'flag');assert.ok(!h.u.wing);}
  // Those at the ends come later, and nobody aims at them before.
  for(const r of all(wall(),{...wall(),...sited({ground:'narrow'})},8)){
    const late=r.units.filter(u=>u.row==='front'&&(u.n===0||u.n===3));assert.equal(late.length,4);
    for(const u of late){assert.equal(u.from,grounds.narrow.late);assert.ok(r.events.every(e=>e.to!==u&&e.u!==u||e.t>=u.from-1e-6));}
  }
});
test('a task ends the battle when it says, and not every defeat ends the game',()=>{
  for(const r of all(tough,foe('','hold',9,16))){if(!r.why)continue;assert.equal(r.why,'time');assert.equal(r.winner,0);assert.ok(Math.abs(r.t-tasks.hold.until)<.11);}
  const end={safe:0,lost:0},slow=fleet([s('medic',['armour'],6),s('medic',['armour'],6)],[s('medic',[],6)],[],['armour']);
  for(const key of ['chase','hunt'])for(const r of all(slow,foe('',key,9,1),16)){if(over(r)||!r.winner)continue;end[key]=1;assert.equal(r.why,'time');assert.ok(Math.abs(r.t-tasks[key].until)<.11);}
  assert.ok(end.chase&&end.hunt,'some of them are too slow');
  for(const r of [...all(tough,foe('','escort',9,20)),...all(fleet([s('destroyer')]),foe('','escort',9,3))]){
    const [ship]=r.units.filter(u=>u.guest);assert.ok(ship&&!ship.side&&ship.kind==='freighter');
    if(r.why==='guest'){assert.ok(ship.hp<=0&&r.winner===1);end.lost++;}if(r.why==='time'){assert.ok(ship.hp>0&&r.winner===0);end.safe++;}
  }
  assert.ok(end.safe&&end.lost);
  for(const r of all(wall(),foe('','hunt',9,1),16)){const l=r.units.filter(u=>u.guest);assert.equal(l.length,tasks.hunt.marks);if(r.why==='guest')assert.ok(l.every(u=>u.side&&u.hp<=0)&&r.winner===0);}
  for(const r of all(wall(),foe('','waves',9,3),10)){const late=r.sides[1].filter(u=>u.from>0&&!u.wing);if(r.t>tasks.waves.at)assert.ok(late.length>0);assert.ok(r.events.every(e=>e.t>=e.u.from-1e-6));}
  assert.ok(drawn(wall(),foe('','fort')).find(u=>u.side&&u.row==='flag').max>2.4*drawn(wall(),foe('','')).find(u=>u.side&&u.row==='flag').max);
  // A lost battle is a lost game only when the flagship fell.
  const g=R.fresh();g.battle=5;for(const [task,ends] of [['chase',false],['escort',false],['hunt',false],['hold',true],['fort',true],['',true]]){
    assert.equal(spares({task}),!ends);
    for(const r of all(fleet([s('destroyer')]),foe('',task,9,3),6))if(r.winner)assert.equal(R.lost(r),over(r),task);
  }
});
test('the picture shows every ground and every task to its end',()=>{
  const V=new Set();
  for(const ground of ['',...Object.keys(grounds)])for(const task of ['',...Object.keys(tasks)]){
    // Of a few battles one that lasts until the time is up, if there is any.
    const l=[0,1,2,3].flatMap(k=>all(['chase','hunt'].includes(task)?fleet([s('cruiser'),s('medic')]):['hold','escort'].includes(task)?tough:wall(),foe(ground,task,9,task==='hold'?16:task==='escort'?20:1.5+k*.6),3)),r=l.find(r=>r.why==='time')??l[0],w=stage(r);
    assert.equal(w.ground?.key??'',ground);assert.equal(w.struck.length,r.struck?.length??0);
    for(const u of w.ships){assert.equal(u.unit.die===Infinity,u.die===Infinity);if(u.unit.from>0)assert.ok(Math.abs(u.arrive-u.unit.from-openAt)<1,'it is seen when it comes');}
    for(const e of w.events)assert.ok(e.t>=e.gun.arrive-.01||e.gun.f.side,`${ground} ${task}`);
    // Whoever gets away is seen to leave, and nobody else does.
    assert.equal(!!w.leaves,r.why==='time');if(w.leaves){assert.ok(w.leaves.depart>w.finale&&w.leaves.depart<w.finale+3);V.add(task);}
    const d=director(w);
    for(const aspect of [.46,1.8]){const eye=new PerspectiveCamera(50,aspect,.16,9000);for(const at of [2,openAt+3,w.finale-.5,w.finale+.5,w.finale+2.2,w.finale+4.4,w.finale+9]){stepWorld(w,at);d.update(eye,at);assert.ok([...eye.position,...eye.quaternion,eye.fov].every(Number.isFinite),`${ground} ${task} at ${at}`);}}
  }
  assert.ok(V.size>=3,[...V].join());
});
test('fifty wars bring other maps every time, and two battles in a row are seldom alike',()=>{
  const seen=[],pairs={same:0,all:0};let last=[];
  for(let war=0;war<50;war++)for(let i=0;i<4;i++){
    const m=M.makeMap(i,undefined,Math.random,last),{plan,cells}=m;last=[...last,plan.shape].slice(-7);
    assert.ok(cells.length>=acts[i].size[0]-1&&cells.length<=acts[i].size[1]+3,`${cells.length} systems in act ${i+1}`);
    assert.ok(new Set(cells.map(c=>c.r+','+c.c)).size===cells.length,'nobody lies on another');const x=cells.map(c=>c.c+c.r%2/2);assert.ok(Math.max(...x)-Math.min(...x)<=4.5,'five to a row at most');
    // The outline, whichever way it is turned.
    const key=f=>{const l=cells.map(c=>[c.r,f?-c.c*2-c.r%2:c.c*2+c.r%2]),low=Math.min(...l.map(x=>x[1]));return l.map(([r,c])=>r+':'+(c-low)).sort().join();};seen.push([key(0),key(1)].sort()[0]);
    for(const [k,c] of cells.entries())if(c.guard&&c.guard.kind!=='boss')for(const j of M.near(m,k)){const d=cells[j];if(j>k&&d.guard&&d.guard.kind!=='boss'){pairs.all++;if((c.guard.ground??'')===(d.guard.ground??'')&&(c.guard.task??'')===(d.guard.task??''))pairs.same++;}}
    for(const c of cells){if(c.gate!==undefined){assert.ok(cells[c.gate].gate!==undefined);assert.ok(M.near(m,cells.indexOf(c)).includes(c.gate));}if(c.perk)assert.ok(M.perks[c.perk]&&c.kind==='fight');}
  }
  assert.ok(new Set(seen).size>165,`${new Set(seen).size} outlines of 200`);assert.ok(pairs.same/pairs.all<.05,`${pairs.same} of ${pairs.all}`);
});
test('what a held system gives lasts for as long as it is held',()=>{
  const g=R.fresh();g.battle=legs;const m=M.realm(g),i=m.cells.findIndex(c=>c.kind==='fight'),was=[R.handSize(g),R.kitSize(g),R.command(g),M.income(g)];for(const c of m.cells)delete c.perk;
  const c=m.cells[i];c.own=true;delete c.guard;const plain=M.income(g);
  for(const [perk,n] of [['camp',0],['arsenal',1],['post',2]]){c.perk=perk;assert.ok([R.handSize(g),R.kitSize(g),R.command(g)][n]>was[n]||m.cells.some(c=>c.perk),perk);}
  const base=()=>[R.handSize(g),R.kitSize(g),R.command(g),M.income(g)];delete c.perk;const none=base();
  for(const [perk,n] of [['camp',0],['arsenal',1],['post',2],['colony',3]]){c.perk=perk;assert.ok(base()[n]>none[n],perk);c.own=false;assert.ok(base()[n]<=none[n],`${perk} is gone with the system`);c.own=true;}
  c.perk='depot';const held=M.might(m);delete c.perk;assert.ok(held<M.might(m),'a depot weakens the boss');assert.ok(plain>0);
});
test('each boss has a sector, a deed and something that was measured to answer it',()=>{
  assert.deepEqual([...new Set(drafted.flat())].sort((a,b)=>a-b),sectors.map((_,i)=>i));assert.ok(drafted.every(l=>l.length>1));
  for(const [i,s] of sectors.entries()){const b=foes[i].boss,l=enemyFleet(legs-1,undefined,{n:legs-1,kind:'boss',of:0,pic:i,level:2}).acts;assert.ok(l?.length,s.boss);for(const d of l)assert.ok(deeds[d.key],d.key);assert.ok(b.power>0);}
});
test('old and broken saves still open',()=>{
  const g=R.fresh();M.realm(g);g.battle=3;g.cards.push({id:++g.uid,kind:'freighter',level:1,modules:[]});g.flown=['ring',7,'nowhere','constructor','coil'];g.records.shapes='ring';
  R.mend(g);assert.ok(!g.cards.some(c=>c.kind==='freighter'));assert.deepEqual(g.flown,['ring','coil']);assert.equal(g.records.shapes,undefined);
  assert.ok(Object.keys(shapes).length>=12);assert.ok(useless.nebula.includes('shield'));assert.equal(evenAt({}),1);
});
test('a map asks for its luck in the same order everywhere',()=>{
  // Browsers compare a list a different number of times while they sort it. So nobody may
  // ask for luck in there: a daily run would be another war on another phone.
  const real=Array.prototype.sort,drawn=turned=>{
    Array.prototype.sort=function(f){if(!f)return real.call(this);if(turned)for(let i=1;i<this.length;i++)f(this[i],this[i-1]);return real.call(this,f);};
    try{return ['2026-12-30','2027-01-04','2027-02-11'].map(day=>{const g=R.fresh({daily:day});return JSON.stringify([0,1,2,3].map(act=>{g.battle=g.best=act*7;g.maps=act;delete g.map;R.deal(g);const m=M.realm(g);return [m.cells,m.plan,m.raids,g.hand];}));});}finally{Array.prototype.sort=real;}
  };
  assert.deepEqual(drawn(true),drawn(false));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {fight,odds,wins,drawn,dice} from '../src/fleet/combat.js';
import {cards,enemyFleet,foes} from '../src/fleet/cards.js';
import {grounds,tasks,groundOf,taskOf,sited,evenAt,spares,useless} from '../src/fleet/sites.js';
import {answers} from '../src/fleet/threat.js';
import {bosses,deeds} from '../src/fleet/bosses.js';
import {sectors,acts as drafted,legs} from '../src/fleet/career.js';
import {icon} from '../src/fleet/icons.js';
import {shapes,chart,acts,strew} from '../src/fleet/charts.js';
import {stage,openAt} from '../src/fleet/stage.js';
import {PerspectiveCamera,Scene} from 'three';
import {onHull,stepWorld,vec} from '../src/world.js';
import {terrain} from '../src/fleet/terrain.js';
import {viewBounds} from '../src/instances.js';
import {director} from '../src/cinema.js';
import * as M from '../src/fleet/realm.js';
import * as R from '../src/fleet/rules.js';
import {price} from '../src/fleet/atlas.js';
import * as W from '../src/fleet/way.js';
import {log} from '../src/fleet/career.js';
import {watch} from '../src/fleet/watch.js';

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
test('a mine rises to a recorded hit and is gone at the blast, even when seeking backwards',()=>{
  const r=fight(wall(),{...wall(),...sited({ground:'mines'})},{rng:dice(7),log:true}),w=stage(r,'5-mines');
  const scene=new Scene(),bounds=viewBounds(),eye=new PerspectiveCamera(60,.46,.16,9000),dir=director(w);
  const field=terrain(scene,w,true,null,dir,{bounds,eye}),[mesh]=scene.children;
  assert.equal(scene.children.length,1);assert.ok(mesh.isInstancedMesh);
  const draw=t=>{
    stepWorld(w,t);dir.update(eye,t);eye.updateMatrixWorld();bounds.update(eye,1266);
    const lights=[],flashes=[];
    field.update(t,{onHull,dot:p=>lights.push(p.clone()),line(){},flash:p=>flashes.push(p.clone())});
    return {lights,flashes,count:mesh.count,positions:[...mesh.instanceMatrix.array.slice(0,mesh.count*16)]};
  };
  const h=w.struck[0],before=draw(h.t-.001),hit=draw(h.t);
  assert.ok(before.lights[0].distanceTo(hit.flashes[0])<.1);
  assert.equal(before.count-hit.count,w.struck.filter(k=>k.t===h.t).length);
  assert.ok(draw(h.t+4).count>=12,'mines remain below the fleets');
  assert.deepEqual(draw(h.t-.001),before);
  field.dispose();assert.equal(scene.children.length,0);
});
test('lightning in the clouds stays visible between hits and leaves space around hulls in the overview',()=>{
  const r=fight(wall(),{...wall(),...sited({ground:'storm'})},{rng:dice(7),log:true}),w=stage(r,'5-storm');
  const scene=new Scene(),dir=director(w),eye=new PerspectiveCamera(60,.46,.16,9000);
  // Only baking the cloud texture needs a renderer.
  const renderer={xr:{},getRenderTarget(){},setRenderTarget(){},render(){}};
  const bounds=viewBounds(),field=terrain(scene,w,true,null,dir,{renderer,bounds,eye});
  stepWorld(w,8);dir.update(eye,8);eye.updateMatrixWorld();bounds.update(eye,1266);
  // Hold the overview, but let the ships move through it. Compare in screen
  // space, since a bolt can be well behind a hull and still look like a hit.
  const p=vec(),scale=eye.projectionMatrix.elements[5];
  let last=0;
  for(let t=0;t<45;t+=.25){
    stepWorld(w,t);
    const hulls=w.ships.filter(u=>t>=u.arrive&&t<Math.min(u.die,u.depart)).flatMap(u=>
      [-.33,0,.33].map(x=>{
        const centre=onHull(u,x,0,0),radius=scale*u.length*.18/(-p.copy(centre).applyMatrix4(eye.matrixWorldInverse).z);
        return {centre:centre.project(eye),radius};
      }));
    let lit=0,hits=0;
    field.update(t,{onHull,dot(){},flash(){hits++;},line(a,b,width,c,light){
      assert.ok(Number.isFinite(light)&&light>=0);
      if(light<=.1||a.y>=-120)return;
      p.lerpVectors(a,b,.5).project(eye);
      if(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))>=1)return;
      lit++;
      for(const {centre,radius} of hulls)
        assert.ok(((p.x-centre.x)*eye.aspect)**2+(p.y-centre.y)**2>radius**2,`cloud bolt on a ship at ${t}`);
    }});
    if(hits||lit>5)last=t;
    assert.ok(t-last<1,`lightning in the phone overview at ${t}`);
    assert.equal(hits,w.struck.filter(h=>t-h.t>-.1&&t-h.t<.5).length);
  }
  // Follow a real discharge right up to its source. Its glow used to
  // cover the whole frame when a close camera passed it at 12.55 s.
  const t=w.struck[0].t;
  stepWorld(w,t);
  const sources=[];
  field.update(t,{onHull,flash(){},line(){},dot(p,r,c,light){if(light>.5)sources.push(p.clone());}});
  assert.ok(sources.length>=2);
  eye.position.copy(sources[0]);eye.position.y+=15;eye.lookAt(sources[0]);eye.updateMatrixWorld();bounds.update(eye,1266);
  let close=false;
  field.update(t,{onHull,flash(){},dot(p,r,c,light){
    if(light<=.5)return;
    if(p.distanceTo(sources[0])<.01)close=true;
    assert.ok(r<=.23*bounds.depth(p));
  },line(a,b,width,c,light){
    if(light>1&&a.y>-120)assert.ok(width<=.008*Math.min(bounds.depth(a),bounds.depth(b)));
  }});
  assert.ok(close);
  field.dispose();assert.equal(scene.children.length,0);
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
  for(const r of all(wall(),foe('','hunt',9,1),16)){const l=r.units.filter(u=>u.guest);assert.equal(l.length,r.t<tasks.hunt.later?1:tasks.hunt.marks);for(const u of l)assert.ok(r.events.every(e=>e.to!==u||e.t>=u.from-1e-6));if(r.why==='guest')assert.ok(l.every(u=>u.side&&u.hp<=0)&&r.winner===0);}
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
// Codex, 30 December 2026.
test('whoever comes later lends nothing before that, and comes with what the others lend',()=>{
  let come=0,lent=0,early=0,mended=0;
  const strong=()=>fleet([s('battleship',['armour'],6),s('battleship',['shield'],6),s('cruiser',['shield'],6),s('cruiser',['shield'],6)],[s('medic',['shield'],6),s('destroyer',['shield'],6)],[],['armour']);
  for(let i=0;i<36;i++){
    const f={kind:'fight',task:'waves',pic:i%10,of:i%4,...(i%2?{ground:'narrow'}:{})},r=fight([wall,strong][i%4>>1](),enemyFleet(14,2,{n:14,...f}),{rng:dice(i),log:true}),loans=(u,t,from=0)=>u.in.filter(l=>l.kind==='shield'&&(l.from.from??0)<=t+.01&&(l.from.from??0)>=from&&l.from.die>t).reduce((n,l)=>n+l.n,0);
    for(const u of r.units){
      if(!u.shieldMax)continue;const marks=r.marks.filter(m=>m.u===u),at=t=>marks.findLast(m=>m.t<=t)?.shield??u.shieldMax;
      if(u.from){if(r.t<u.from+.1||u.die<u.from+.1||marks.some(m=>m.soak&&Math.abs(m.t-u.from)<.02))continue;come++;assert.equal(at(u.from+.01),u.own+loans(u,u.from),`${i} ${u.kind} comes at ${u.from}`);continue;}
      for(const T of new Set(u.in.filter(l=>l.kind==='shield'&&l.from.from).map(l=>l.from.from))){
        const had=at(T-.02);if(r.t<T+.1||u.die<T+.1||marks.some(m=>m.soak&&Math.abs(m.t-T)<.03))continue;
        assert.ok(had<=u.own+loans(u,T-.02)+1,`${i} ${u.kind} has ${had} before ${T}`);early++;
        if(had>1||!marks.some(m=>m.broke)){lent++;assert.ok(Math.abs(at(T+.01)-Math.min(u.own+loans(u,T),had+loans(u,T,T-.01)))<1,`${i} ${u.kind} at ${T}: ${had} and then ${at(T+.01)}`);}
      }
    }
    const n=fight(fleet([s('cruiser',['repair']),s('battleship'),s('battleship'),s('cruiser',['repair'])]),enemyFleet(9,2,{n:9,kind:'fight',of:1,pic:1,ground:'narrow'}),{rng:dice(i),log:true});
    for(const u of n.units)for(const l of u.in)if(l.kind==='repair'&&l.from.from&&u.die>l.from.from-1){mended++;assert.ok(!watch(n,u)(l.from.from-1).boosts.some(b=>b.kind==='repair'&&b.on&&b.n>=u.in.filter(l=>l.kind==='repair').reduce((n,l)=>n+l.n,0)));}
  }
  assert.ok(come>9&&lent>9&&early>9&&mended,[come,lent,early,mended].join());
});
test('a mine is no shot of yours, and a freighter is no ship of yours',()=>{
  const g=R.fresh();g.battle=g.best=9;let fell=0,blown=0;
  for(let i=0;i<40;i++){
    const h=structuredClone(g),r=fight(i%2?wall():fleet([s('destroyer',[],2)]),foe('mines','escort'),{rng:dice(i),log:true}),shots=Math.max(0,...r.marks.filter(m=>m.u.side&&m.dmg&&!m.site).map(m=>m.dmg));log(h,9,r);
    assert.equal(h.records.hit??0,shots);assert.equal(h.tour.fallen,r.sides[0].filter(u=>u.hp<=0&&u.row!=='flag'&&!u.guest).length);
    fell+=r.sides[0].some(u=>u.guest&&u.hp<=0);blown+=r.marks.some(m=>m.u.side&&m.site&&m.dmg>shots);
  }
  assert.ok(fell&&blown,`${fell} freighters and ${blown} mines`);
});
test('a restart that was studied counts for mines as well',()=>{
  const back=tech=>{const a={...fleet([s('battleship',['shield'],1)],[],[],['armour']),tech};for(let i=0;i<40;i++){const r=fight(a,foe('mines','',9,3),{rng:dice(i),log:true}),broke=r.marks.find(m=>!m.u.side&&m.site==='mines'&&m.broke),up=broke&&r.marks.find(m=>m.u===broke.u&&m.up&&m.t>broke.t);if(up)return up.t-broke.t;}};
  const slow=back({}),quick=back({back:2});assert.ok(slow-quick>1.5&&slow-quick<2.6,`${slow} ${quick}`);
});
test('a map that was seen and taken back changes nothing, and a system keeps its own ground',()=>{
  for(const day of ['2026-12-30','2027-01-02','2027-01-09']){
    const at=look=>{const g=R.fresh({daily:day});R.deal(g);M.realm(g);g.battle=g.best=7;g.gifts={at:6,kind:'boss',picks:[],doctrines:['strike']};if(look)R.enemy(g);R.adopt(g,'strike');const m=M.realm(g);return [m.plan,m.cells.map(c=>[c.r,c.c,c.kind,c.ground]),g.flown];};
    assert.deepEqual(at(true),at(false));
  }
  // In a war of your own: a history that is full, and a page that was loaded again in between.
  for(let k=0;k<40;k++){
    const g=R.fresh(),asked=[];g.records.shapes=['open','ring','waist','roads','coil','siege','crescent'];g.battle=g.best=7;g.gifts={at:6,kind:'boss',picks:[],doctrines:['strike']};
    const first=JSON.parse(JSON.stringify(g)).records.shapes;R.enemy(g);R.mend(g);R.enemy(g);R.adopt(g,'strike');assert.ok(!g.map);assert.deepEqual(g.records.shapes.slice(-7),first);assert.ok(!g.flown?.length);
    asked.push(M.realm(g).plan.shape);assert.ok(!first.includes(asked[0]),asked[0]);
  }
  // Another ground where the battle was than where the fleet stood.
  let n=0;for(let k=0;k<60;k++){
    const g=R.fresh();g.battle=g.best=8;R.deal(g);const m=M.realm(g),h=M.home(m),a=M.near(m,h).find(i=>m.cells[i].guard);if(a===undefined)continue;
    const b=M.near(m,a).find(i=>i!==h&&m.cells[i].guard&&m.cells[i].kind!=='boss'&&(m.cells[i].ground??'')!==(m.cells[a].ground??''));if(b===undefined)continue;
    m.calm=99;m.chief.rest=9;Object.assign(m.cells[a],{own:true});delete m.cells[a].guard;m.at=a;M.aim(g,b);M.left(g);const c=m.cells[a];if(c.own||!c.guard)continue;n++;assert.equal(c.guard.ground??'',c.ground??'');
  }
  assert.ok(n>5,'given up '+n);
});
test('a guest is in no save, and what a system gives is known',()=>{
  const g=R.fresh();g.battle=g.best=8;g.maps=1;R.deal(g);const m=M.realm(g);g.gifts={at:7,kind:'fight',picks:[[{kind:'freighter',level:2}]]};m.stop={kind:'trade',cell:1,stock:[{kind:'freighter',level:1},{kind:'cruiser',level:2}]};
  const h=M.home(m);m.cells[h].perk='unknown';m.cells[h].gate=999;m.cells[2].perk='constructor';const x=JSON.parse(JSON.stringify(g));R.mend(x);
  assert.equal(x.gifts,null);assert.deepEqual((x.map.stop?.stock??[]).map(o=>o.kind).filter(k=>k==='freighter'),[]);for(const c of x.map.cells)assert.ok((c.perk===undefined||M.perks[c.perk])&&(c.gate===undefined||x.map.cells[c.gate].gate!==undefined));
  assert.ok(!('gate' in x.map.cells[h])&&!('perk' in x.map.cells[h]));
});
test('what an event says is what comes of it, however the deck lies',()=>{
  const on=title=>W.events.find(e=>e.title===title),at=()=>{const g=R.fresh({daily:'2027-01-05'});g.battle=g.best=16;g.maps=2;R.deal(g);const m=M.realm(g);m.stop={kind:'event',cell:3};return g;};
  for(let k=0;k<25;k++){const g=at();g.map.stop.cell=k%g.map.cells.length;const {card}=on('A thousand dead ships').options[0].win(g);assert.ok(cards[card.kind].type==='ship'&&card.hurt>=.4,card.kind);}
  const duel=turned=>{const g=at();for(const k of ['bombers','fighters','bombers'])R.give(g,k,3);if(turned)g.cards.reverse();return on('The duel').options[0].win(g).card.id;};assert.equal(duel(true),duel(false));
});
test('two battles beside each other are never the same, and winning a raid weakens whoever sent it',()=>{
  for(let k=0;k<240;k++){
    const m=M.makeMap(k%4,k%10,dice(k)),say=c=>c.guard&&c.guard.kind!=='boss'?`${c.guard.ground??''}|${c.guard.task??''}`:null;
    m.cells.forEach((c,i)=>{for(const j of M.near(m,i))if(say(c)!==null&&say(m.cells[j])!==null)assert.notEqual(say(c),say(m.cells[j]),`${m.plan.shape} ${k}: ${i} and ${j}`);});
  }
  // With no luck at all there is still another one to find.
  for(let k=0;k<40;k++){const m=M.makeMap(k%4,k%10,dice(k)),far=M.steps(m,[M.home(m)]);for(const c of m.cells){delete c.ground;delete c.task;delete c.perk;}strew(m,{near:i=>M.near(m,i),far,sector:sectors[m.pic],perks:Object.keys(M.perks)},()=>0);m.cells.forEach((c,i)=>{for(const j of M.near(m,i)){const d=m.cells[j];if([c,d].every(x=>x.kind==='fight'||x.kind==='elite'))assert.ok((c.ground??'')!==(d.ground??'')||(c.task??'')!==(d.task??''),`${k}: ${i} and ${j}`);}});}
  let own=0,under=0;
  for(let k=0;k<30;k++){
    const g=R.fresh();g.battle=g.best=8;R.deal(g);g.map=M.makeMap(1,k%10,dice(k));const m=M.realm(g),to=M.open(m).find(i=>m.cells[i].guard&&M.near(m,i).some(j=>m.cells[j].guard&&m.cells[j].kind!=='boss'));if(to===undefined)continue;const from=M.near(m,to).find(i=>m.cells[i].guard&&m.cells[i].kind!=='boss');
    m.cells[to].own=true;delete m.cells[to].guard;m.at=to;m.raids=[{from,to,foe:{n:8,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];m.aim={to,raid:true};assert.equal(m.cells[from].guard.level,undefined);
    // The boss may have come to stand over whoever sent it. It is not the one that lost.
    if(k%2){m.chief.at=from;M.settle(g,from);}const boss=m.chief.guard.level,full=M.settle({...g,map:structuredClone(m)},from,structuredClone(m.cells[from].guard)).level;
    const out=M.fought(g,true);assert.ok(out.some(([ok,t])=>ok&&/weaker now/.test(t)));assert.equal(m.chief.guard.level,boss);assert.ok(m.cells[from].guard.level<full);k%2?under++:own++;
  }
  assert.ok(own>9&&under>9);
});
test('thrusters that make a Wolf pack are worth a card where nobody can dodge',()=>{
  const g=R.fresh();g.battle=g.best=9;g.maps=1;g.extra=30;R.deal(g);const m=M.realm(g),to=M.open(m).find(i=>m.cells[i].guard&&m.cells[i].kind!=='boss');M.aim(g,to);m.cells[to].guard.ground='well';
  const field=kinds=>{g.cards=g.cards.filter(c=>!c.modules);g.front=g.front.map(()=>null);g.back=g.back.map(()=>null);g.wings=g.wings.map(()=>null);g.flag.modules=[];g.hand=kinds.map(k=>R.give(g,k,3).id);kinds.forEach((_,i)=>{g.front[i]=R.seatFor(g,g.hand[i]);});return R.give(g,'engines',3);};
  const engines=field(['destroyer','destroyer']);assert.equal(R.lifted(g,g.flag,engines,true),'pack');assert.equal(R.idle(g,g.flag,engines,true),'');assert.match(R.idle(g,g.flag,engines,true,null,true),/dodge/);
  assert.match(R.idle(g,g.flag,field(['cruiser','battleship']),true),/dodge/);
});
test('whoever stands in front of the freighter takes the hits for it',()=>{
  const wide=fleet([s('cruiser'),s('destroyer'),s('battleship',['armour']),s('battleship',['armour'])],[s('medic'),null,null]);
  const away={...wide,front:[wide.front[2],wide.front[3],null,null],back:[s('medic'),wide.front[0],wide.front[1]]},e=foe('','escort',9,4);
  const hits=a=>{const l=all(a,e,40).flatMap(r=>r.events.filter(x=>x.u.side&&x.to&&!x.to.side));assert.ok(l.length>400);return l.filter(x=>x.to.guest).length/l.length;};
  const kept=a=>all(a,e,60).filter(r=>r.units.find(u=>u.guest).hp>0).length;
  assert.ok(kept(wide)>kept(away)+6,`${kept(wide)} and ${kept(away)} of 60 freighters are brought home`);
  assert.ok(hits(wide)<hits(away)*.7,`${hits(wide)} and ${hits(away)} of the shots are for it`);
  // Without a convoy the same two places are like all others.
  const plain=foe('','',9,4);assert.ok(Math.abs(odds(wide,plain,200)-odds({...wide,front:[...wide.front].reverse()},plain,200))<.2);
});
test('the crew lines up for a convoy, on the map as on the board',()=>{
  for(let k=0;k<30;k++){
    const g=R.fresh();g.battle=g.best=9;g.maps=1;for(const kind of ['battleship','cruiser','cruiser','destroyer'])R.give(g,kind,3,[]);R.deal(g);const m=M.realm(g),i=M.open(m).find(i=>m.cells[i].guard);if(i===undefined)continue;
    const c=m.cells[i];delete c.ground;c.guard={...c.guard,task:'escort'};delete c.guard.ground;M.aim(g,i);const said=R.lined(g,true);R.auto(g,false);
    assert.deepEqual(R.fleet(said).front.map(x=>x?.kind),R.fleet(g).front.map(x=>x?.kind));
    const at=g.front.map(s=>s&&cards[R.card(g,s.id).kind]);if(R.all(g).some(s=>cards[R.card(g,s.id).kind].type!=='wing'))assert.ok(at[2],'somebody guards it');
    delete c.guard.task;R.clearBoard(g);R.auto(g,false);if(R.all(g).some(s=>cards[R.card(g,s.id).kind].type!=='wing'))assert.ok(g.front[1],'and in any other battle the middle comes first');
  }
});
test('what a victory costs is what the ones who win it pay',()=>{
  // Counted once more as the game does it, battle by battle with the same luck.
  const real=(g,e,n)=>{let won=0,ships=0,scrap=0;
    for(let i=0;i<n;i++){
      const r=fight(R.fleet(g),e,{rng:dice(i)});if(r.winner)continue;won++;const h=structuredClone(g),whole=new Map([h.flag,...R.deck(h)].map(c=>[c.id??0,R.repairPrice(h,c)]));
      const {gone,saved,all}=R.fallen(h,r.units);ships+=gone.filter(c=>cards[c.kind].type==='ship').length;for(const c of gone)scrap+=R.rebuildPrice(h,c);
      const back=[...gone,...(saved?[saved]:[]),...(all??[])],out=new Set([h.flag,...r.units.filter(u=>!u.side&&!u.wing&&u.spec.id).map(u=>R.card(h,u.spec.id)),...back]);
      for(const c of out)if(c&&!c.lent&&(c===h.flag||cards[c.kind].type==='ship'))scrap+=Math.max(0,R.repairPrice(h,{...c,down:false})-(back.includes(c)?0:whole.get(c.id??0)));
    }
    return won?{ships:ships/won,scrap:scrap/won}:null;};
  let lost=0,seen=0;
  for(const [law,danger] of [[[],0],[['yards'],0],[['deck'],0],[[],3],[[],5]])for(const level of [1.4,2.6]){
    const g=R.fresh();Object.assign(g,{battle:9,best:9,maps:1,danger,doctrines:law,extra:6});for(const kind of ['battleship','cruiser','medic','bombers'])R.give(g,kind,3,[]);
    g.hand=g.cards.filter(c=>c.modules).slice(-6).map(c=>c.id);g.pile=[];g.rest=[];R.auto(g);M.realm(g);
    const e=foe('','',9,level),fates={},a=R.fleet(g);wins(a,e,0,150,fates);const said=R.toll(g,fates,a),is=real(g,e,150);
    if(!is){assert.equal(said,null);continue;}
    seen++;lost+=is.ships;assert.ok(Math.abs(said.ships-is.ships)<1e-9,`${law} ${danger}: ${said.ships} ships and ${is.ships}`);
    assert.ok(Math.abs(said.scrap-is.scrap)<=3+.15*is.scrap,`${law} ${danger} ${level}: ${said.scrap} scrap and ${is.scrap}`);
    if(law[0]==='yards')assert.equal(said.ships,0);
    // The spread and the average count the same ships, also the one that the repair ship saves.
    assert.ok(Math.abs(said.fell.reduce((a,b)=>a+b,0)-1)<1e-9&&Math.abs(said.fell.reduce((a,x,i)=>a+x*i,0)-said.ships)<1e-9);
  }
  assert.ok(seen>5&&lost>.5,`${seen} fleets won, and lost ${lost}`);
  const g=R.fresh(),fates={};R.deal(g);R.auto(g);assert.equal(R.toll(g,{},R.fleet(g)),null,'nothing to say before anything is counted');
  wins(R.fleet(g),foe('','',9,60),0,50,fates);assert.equal(R.toll(g,fates,R.fleet(g)),null,'nor when nobody wins');
});
test('both places before the freighter are taken, by the toughest as they are fitted',()=>{
  for(let k=0;k<60;k++){
    const g=R.fresh();Object.assign(g,{battle:9,best:9,maps:1,extra:9});for(const kind of ['cruiser','battleship','destroyer','medic','bombers'])R.give(g,kind,1+k%4,k%2?['armour']:[]);R.deal(g);
    R.auto(g,k%3===0,true);if(k%2)for(const id of [...g.kit])for(const s of R.all(g))if(R.room(g,s,R.card(g,id)?.kind)&&g.kit.includes(id)&&!R.over(g)){R.move(g,R.card(g,id),s);if(R.over(g))R.move(g,R.card(g,id),null);}
    R.auto(g,false,true);const kinds=l=>l.filter(Boolean).map(s=>R.card(g,s.id).kind),ships=[...kinds(g.front),...kinds(g.back)].filter(x=>x!=='medic').length;
    assert.equal([2,3].filter(i=>g.front[i]).length,Math.min(2,Math.max(1,ships)),`${kinds(g.front)} / ${kinds(g.back)}`);
    if(kinds(g.back).includes('medic'))assert.equal(R.card(g,g.back[2]?.id)?.kind,'medic','the repair ship beside the freighter');
  }
});
test('a second Auto changes nothing that the first one put there',()=>{
  // Codex, 30 December 2026: ships still in the hand were weighed with modules nobody had fitted.
  const kinds=['battleship','cruiser','cruiser','destroyer','medic','fighters','bombers','flak'],mods=['cloak','shield','armour','rail','repair'];let n=0;
  for(let k=0;k<60;k++){
    const g=R.fresh();g.battle=g.best=9;g.maps=1;for(let i=0;i<5;i++)R.give(g,kinds[(k*(i+1)+i)%8],1+(k+i)%3,[mods[(k+i)%5]]);R.deal(g);const ward=k%3>0;
    const at=()=>JSON.stringify(['front','back','wings'].map(r=>g[r].map(s=>s&&[s.id,s.modules])));
    R.auto(g,false,ward);const was=at();R.auto(g,false,ward);assert.equal(at(),was);n++;
    if(!ward)continue;
    const hull=id=>R.fleet(g).front.concat(R.fleet(g).back).find(c=>c?.id===id),line=[2,3].map(i=>g.front[i]).filter(Boolean).map(s=>cards[hull(s.id).kind].hp??0),rest=g.back.filter(Boolean).map(s=>hull(s.id)).filter(c=>c.kind!=='medic').map(c=>cards[c.kind].hp??0);
    if(line.length===2&&rest.length)assert.ok(Math.min(...line)*2>Math.max(...rest),`the weak ones stand in front: ${line} before ${rest}`);
  }
  assert.ok(n===60);
  // One that had to come off for lack of command had been counted all the same.
  const g=R.fresh();g.battle=g.best=5;g.cards=[];for(const k of ['battleship','cruiser','cruiser','fighters','medic'])R.give(g,k,1,[]);const cloak=R.give(g,'cloak',1);g.hand=g.cards.filter(c=>c.modules).map(c=>c.id);g.pile=[];g.rest=[];g.kit=[cloak.id];
  R.place(g,g.hand[0],'front',0);R.fit(g,cloak.id,g.front[0]);const at=()=>JSON.stringify(['front','back','wings'].map(r=>g[r].map(s=>s&&[s.id,s.modules])));R.auto(g,false,true);const was=at();R.auto(g,false,true);assert.equal(at(),was);
});
test('a reserve that falls costs nothing, in a sample of the deck as in the battle',()=>{
  const g=R.fresh();g.battle=g.best=9;g.cards=g.cards.filter(c=>!c.modules).concat(g.cards.filter(c=>c.modules).slice(0,2));g.flag.level=4;R.deal(g);
  const own=new Set(R.deck(g).map(c=>c.id));let some=0;
  for(const a of R.samples(g)){
    const fates={};wins(a,foe('','',9,.9),0,120,fates);const said=R.toll(g,fates,a);if(!said)continue;
    const mine=[...a.front.map((c,i)=>['front'+i,c]),...a.back.map((c,i)=>['back'+i,c])].filter(([,c])=>c&&own.has(c.id)).map(([p])=>p),lost=Object.entries(fates.gone).reduce((n,[k,m])=>n+m*k.split(' ').filter(p=>mine.includes(p)).length,0),won=Object.values(fates.gone).reduce((n,m)=>n+m,0);
    assert.ok(said.ships<=lost/won+1e-9,`${said.ships} of ${lost/won}`);some+=a.front.concat(a.back).filter(c=>c&&!own.has(c.id)).length;
  }
  assert.ok(some,'there were reserves in it');
});
test('the cost is told as what most victories take, not as an average',()=>{
  const says=(...fell)=>price({ships:0,scrap:7,fell});
  assert.equal(price(null),'');assert.equal(says(1),'7 scrap to mend');assert.equal(price({ships:0,scrap:0,fell:[1]}),'hardly a scratch');
  assert.equal(says(.95,.05),'7 scrap to mend');assert.equal(says(.6,.4),'may lose a ship');assert.equal(says(.02,.96,.02),'lose a ship');assert.equal(says(0,0,1),'lose 2 ships');
  // One on average, and four in one battle of seven.
  assert.equal(says(.33,.4,.13,0,.14),'lose up to 4 ships');assert.equal(says(.05,.4,.2,.1,.25),'lose 1–4 ships');
});

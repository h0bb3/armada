import {cards,enemyFleet,foes,lowest} from './cards.js';
import {legs,sector,sectors,actOf,picAt,last} from './career.js';
import {chart,strew} from './charts.js';
import * as R from './rules.js';
import {faces,hard} from './admirals.js';
import {luck,mixed as shuffled} from './daily.js';

// The map of an act: systems that touch each other, a home and a boss. The war goes
// in rounds. You give one order: attack, fly or wait. Then the enemy does what its
// arrow has said since before you chose, and never anything else. After that every
// system pays, there is a refit and a new hand, and the next arrow is on the map.
// What is seen at the end of a round is what the next one begins with. Every system
// that is held weakens the boss. No pictures here, so that whole campaigns can be
// played in Node.
// Every second row is moved half a system to the right. Nothing crosses, and what
// touches is next to each other, or has a jump gate to it. charts.js draws a map of
// its own for every act of every war, with its plan (m.plan): these numbers and shape.
// The boss is a ship on the map. It moves one system a round, so that how far away
// it looks is how many rounds it takes (Tobias, 29 December 2026).
//   rest   how many rounds it gathers its fleet at home.
//   back   how many systems it takes back, that can be won again, before it hunts
//          your fleet and burns every system it takes.
// Its next move is told a round ahead (goal). Whoever stays there meets it, and
// whoever flies on loses the system but not the fleet. A burned one is gone, so
// there is less to go to every round, and in the end nothing.
//   raids  how many arrows there are at once while it gathers.
// A map from before there were charts has no plan. There was one kind for each act.
export const layouts=[{raids:0,rest:3,back:3},{raids:1,rest:3,back:3},{raids:1,rest:3,back:3},{raids:0,rest:1,back:1}];
export const planOf=m=>m.plan??layouts[m.i];
// What some systems give for as long as they are held (c.perk). rules.js asks for
// them with held(), and depots are weighed in might().
export const perks={
  arsenal:{name:'Arsenal',icon:'loader',text:'One more module card for every battle',brief:'+1 module card'},
  post:{name:'Command post',icon:'command',text:'2 more command',brief:'+2 command'},
  camp:{name:'Reserve camp',icon:'loadouts',text:'One more ship in every hand',brief:'+1 ship a hand'},
  colony:{name:'Colony',icon:'gem',text:'Pays three times as much',brief:'a colony'},
  depot:{name:'War depot',icon:'boss',text:'The boss needs it. It counts as three systems',brief:'a war depot'}
};
export const isStop=c=>['yard','dock','trade','wreck','event'].includes(c.kind);
const names=['Mira','Tarn','Rook','Halo','Orin','Vesta','Kolm','Nadir','Pell','Dune','Ivo','Skarn','Lumen','Oxide','Brim','Cass','Fenn','Garnet','Hollow','Juno','Kestrel','Lodestar','Marrow','Quill','Ridge','Sable','Thorn','Umber','Wick','Yarrow',
  'Aster','Bryn','Cinder','Drift','Ember','Farrow','Gale','Haven','Iris','Jasper','Kite','Larch','Moss','Nettle','Opal','Perch','Quartz','Rune','Slate','Tansy','Ursa','Vale','Wren','Xanthe','Yew','Zephyr','Alder','Basalt','Copper','Dusk','Elm','Flint'];
// Where things are never changes on a map, so it is worked out once.
const joined=new WeakMap();
const link=cells=>cells.map((a,i)=>cells.flatMap((b,k)=>b.r===a.r&&Math.abs(b.c-a.c)===1||Math.abs(b.r-a.r)===1&&(b.c===a.c||b.c===a.c+(a.r%2?1:-1))||k!==i&&a.gate===k&&b.gate===i?[k]:[]));
export const near=(m,i)=>{let l=joined.get(m.cells);if(!l||l.length!==m.cells.length)joined.set(m.cells,l=link(m.cells));return l[i];};
// How many systems away everything is from the ones in from.
export function steps(m,from,through=()=>true){
  const d=m.cells.map(()=>Infinity),q=[...from];for(const i of q)d[i]=0;
  for(let k=0;k<q.length;k++)for(const j of near(m,q[k]))if(d[j]===Infinity){d[j]=d[q[k]]+1;if(through(j))q.push(j);}
  return d;
}
// Every fleet of a map waits at a place of its own under the sky (systems.js),
// counted from the first one of the sector.
// 6 is where the boss is.
// begun: a battle was under way when the game was closed. Says whether the enemy
// still had a turn to take in it (owed).
export function placed(m,begun=false){
  // The turns that are told when it is over, as they can be read.
  if(m.trail!==undefined)m.trail=(Array.isArray(m.trail)?m.trail:[]).filter(x=>x&&typeof x==='object'&&['kind','name','how'].every(k=>typeof x[k]==='string'));
  for(const x of m.trail??[])if(!Number.isFinite(x.r))delete x.r;if(!Number.isFinite(m.from))delete m.from;
  const whole=n=>Number.isInteger(n)&&n>=0&&n<20;if(m.plan!==undefined&&!(m.plan&&['rest','back','raids'].every(k=>whole(m.plan[k]))&&m.plan.back))delete m.plan;
  const due=m.due===true;delete m.due;for(const c of m.cells)delete c.falls;
  // What a system gives, and gates that lead to each other.
  m.cells.forEach((c,i)=>{if(c.perk!==undefined&&!(typeof c.perk==='string'&&Object.hasOwn(perks,c.perk)))delete c.perk;if(c.gate!==undefined&&!(Number.isInteger(c.gate)&&c.gate!==i&&m.cells[c.gate]?.gate===i))c.gate=null;});for(const c of m.cells)if(c.gate===null)delete c.gate;
  hunter(m,begun);
  // Whoever is with a trader again has not given an order for it.
  if(m.stop?.kind==='trade'&&m.cells[m.stop.cell]?.again)m.stop.free=true;
  let p=0;for(const c of m.cells.filter(c=>c.guard&&c.kind!=='boss').sort((a,b)=>a.n-b.n||a.guard.of-b.guard.of)){c.guard.place??=p;if(++p===6)p++;}
  return due;
}
// The boss on a map from before it could move, or before it moved as you do, or from
// a save that is broken: there are as many turns left before it can reach you.
function hunter(m,begun){
  const lair=m.cells.findIndex(c=>c.kind==='boss'),is=n=>Number.isInteger(n)&&n>=0&&n<100;if(lair<0)return;
  const h=m.chief&&typeof m.chief==='object'?m.chief:m.chief={},{rest,back}=planOf(m);
  const n=m.i*legs+legs-1,sound=f=>f?.kind==='boss'&&f.n===n&&(f.level===undefined||f.level>=lowest&&f.level<100)&&(f.pic===undefined||f.pic===m.pic);
  if(!sound(h.guard))h.guard=sound(m.cells[lair].guard)?m.cells[lair].guard:{n,kind:'boss',of:0,pic:m.pic};
  delete m.cells[lair].guard;
  if(!is(h.at)||!m.cells[h.at])h.at=lair;
  if(!is(m.turn))m.turn=is(m.left)?Math.max(0,rest+back-1-m.left):0;
  if(!is(h.rest)||!is(h.hunted)||!h.free){
    // It used to fly faster the longer it was out.
    const near_=m.cells[m.at]?steps(m,[m.at])[h.at]:1;let far=near_,n=0;while(far>0&&n<20)far-=1+Math.floor(((is(h.hunted)?h.hunted:0)+n++)/4);
    n=is(m.left)?m.left:is(h.rest)?h.rest+n:rest+back+1;const wait=Math.max(1,n-1);
    h.rest=Math.max(near_<2?1:0,n-near_);h.hunted=Math.max(0,back-wait);h.free=true;
    // A battle that has begun is still against the same enemy in the same place.
    // A target that was only chosen is chosen again, but nobody chose the first.
    if(is(m.left)&&m.aim&&!begun&&!m.aim.last&&!m.aim.raid&&(m.i||m.cells.some(c=>c.own&&c.kind!=='home'||c.gone)))m.aim=null;
  }
  if(h.path!==undefined)h.path=(Array.isArray(h.path)?h.path:[]).filter(i=>is(i)&&m.cells[i]).slice(-tail);
  if(h.did!==undefined&&!(h.did&&['took','burned','idle','none','moved'].includes(h.did.what)&&is(h.did.i)&&m.cells[h.did.i]))delete h.did;
  delete m.left;if(!is(h.from)||!m.cells[h.from]||m.cells[h.from].own)delete h.from;
  if(m.aim?.last){
    h.at=m.aim.to=m.at;h.rest=0;
    // It fell back to its lair once, wherever it had come from.
    if(h.from===undefined){const d=steps(m,[lair]),l=near(m,h.at).filter(i=>!m.cells[i].own).sort((a,b)=>d[a]-d[b]);if(l.length)h.from=l[0];}
  }
  // It could fly over your home once. It is never in a system of yours but to fight,
  // so whoever only chose it there chooses again, and a battle is still fought there.
  else if(m.cells[h.at].own&&!(begun&&m.aim?.to===h.at)){if(m.aim&&!m.aim.raid&&m.aim.to===h.at)m.aim=null;h.at=lair;}
}
// not: the shapes that were flown lately, so that this one is another.
export function makeMap(i,pic=picAt(null,i),rng=Math.random,not=[]){
  const {plan,cells}=chart(i,rng,{not,rather:sectors[pic].shapes}),call=shuffled(names,rng);
  const m={i,pic,plan,turn:0,cells,calm:1,raids:[],aim:null,news:[]},home=cells.findIndex(c=>c.kind==='home'),boss=cells.findIndex(c=>c.kind==='boss'),far=steps(m,[home]);
  const count=(l,from=0)=>shuffled(Array.from({length:l.length-from},(_,k)=>k+from),rng),fights=count(foes[pic].fights,1),elites=count(foes[pic].elites),next=l=>{l.push(l.shift());return l.at(-1);};
  cells.forEach((c,k)=>{
    c.name=c.kind==='home'?'Home':call[k];c.own=c.kind==='home';
    // The further from home, the later in the sector the enemy is taken from.
    const step=k===boss?legs-1:c.first||c.own?0:Math.min(legs-2,Math.max(1,Math.round(1+(legs-3)*(far[k]-1)/Math.max(1,far[boss]-2))));
    c.n=i*legs+step;
    if(c.kind==='fight')c.guard={n:c.n,kind:'fight',of:c.first?0:next(fights),pic};
    if(c.kind==='elite')c.guard={n:c.n,kind:'elite',of:next(elites),pic};
  });
  strew(m,{near:k=>near(m,k),far,sector:sectors[pic],perks:Object.keys(perks)},rng);
  for(const c of cells){if(c.guard&&!c.first)Object.assign(c.guard,c.ground?{ground:c.ground}:{},c.task?{task:c.task}:{});delete c.first;delete c.task;}
  m.chief={at:boss,rest:plan.rest,hunted:0,free:true,guard:{n:cells[boss].n,kind:'boss',of:0,pic}};
  placed(m);
  m.at=home;
  return m;
}
// The doctrine Head hunters: one in three of the battles that are left becomes an
// elite. Not the one the fleet is on its way to, nor the first battle of all, nor
// a system that was lost: it has paid what it had.
export function hunt(m){
  let of=0;
  m.cells.filter((c,i)=>c.kind==='fight'&&c.guard&&!c.guard.plain&&c.guard.n&&!c.own&&m.aim?.to!==i).forEach((c,k)=>{
    if(k%3!==2)return;
    const {place,pic,ground,task}=c.guard;c.kind='elite';c.guard={n:c.n,kind:'elite',of:of++%foes[pic??m.pic].elites.length,place,pic,...(ground?{ground}:{}),...(task?{task}:{})};
  });
}
// A map that nobody has flown on is taken back, and does not count as flown. The next one is then the
// same whether this one was seen or not: in a daily run it has to be.
export function undraw(g){const k=g.map?.plan?.shape;if(k)for(const l of [g.flown,g.daily?null:g.records?.shapes])if(l?.at(-1)===k)l.pop();delete g.map;}
// One more of each is kept than is asked about, for the day the last one is taken back.
const flown=g=>[...new Set([...(g.flown??[]).slice(-4),...(g.daily?[]:g.records?.shapes??[]).slice(-7)])];
// ---- the map of a game ----------------------------------------------------
export function realm(g){
  const i=actOf(g.battle);
  if(g.map?.i!==i){
    g.map=makeMap(i,picAt(g,i),luck(g,'map',i),flown(g));
    // Not the same again in this war, nor in the ones right before it.
    if(g.map.plan){g.flown=[...g.flown??[],g.map.plan.shape].slice(-5);if(!g.daily)g.records.shapes=[...g.records.shapes??[],g.map.plan.shape].slice(-8);}
    if(R.holds(g,'hunters'))hunt(g.map);
    // The first battle of all needs no map.
    if(faces(g,'clock')&&i<last){g.map.chief.rest--;g.map.turn++;}
    if(!g.battle)g.map.aim={to:g.map.cells.findIndex(c=>c.guard?.n===0)};
  }
  return g.map;
}
export const mine=m=>m.cells.flatMap((c,i)=>c.own?[i]:[]);
// What can be reached from one of yours. The boss is wherever it has got to, and
// its lair is of no use to anybody else.
export const open=m=>m.cells.flatMap((c,i)=>(i===boss(m)?c.own||near(m,i).some(k=>m.cells[k].own):!c.own&&!c.gone&&c.kind!=='boss'&&near(m,i).some(k=>m.cells[k].own))?[i]:[]);
export const home=m=>m.cells.findIndex(c=>c.kind==='home');
export const boss=m=>m.chief.at;
export const lair=m=>m.cells.findIndex(c=>c.kind==='boss');
// Who is met in a system: the boss, when it is there, before whoever holds it.
export const guardAt=(m,i)=>i===boss(m)?m.chief.guard:m.cells[i].guard;
export const holds=(g,kind)=>g.map?.cells.filter(c=>c.own&&c.kind===kind).length??0;
export const held=(g,perk)=>g.map?.cells?.filter(c=>c.own&&c.perk===perk).length??0;
// What a system pays every round, and every hour the game is closed.
// The later maps are twice as large, so each system on them pays less for its size.
export const yields=[.07,.054,.048,.048];
export const pay=(c,g)=>{const n=c.kind==='home'?2:Math.max(1,Math.round(R.spoils(c.n,true)*yields[Math.min(3,Math.floor(c.n/legs))]))*(c.perk==='colony'?3:1);return (g&&faces(g,'poor')?Math.max(1,Math.round(n/2)):n)+(g&&R.holds(g,'frontier')?1:0);};
export const income=g=>g.map?mine(g.map).reduce((n,i)=>n+pay(g.map.cells[i],g),0):0;
// How strong the boss is: all of it with nothing held, and less for every system
// that is, but not for one it has burned. An elite counts for three. A lost battle
// against it wears it down too.
const weight=c=>c.kind==='home'||c.kind==='boss'?0:c.kind==='elite'||c.perk==='depot'?3:1;
// On a large map nobody gets around to all of it: this much of it does for the rest.
const enough=m=>m.plan?.55:1;
export const might=(m,more=[],less=[])=>{
  const all=m.cells.reduce((n,c)=>n+weight(c),0),held=m.cells.reduce((n,c,i)=>n+((c.own||c.ash||more.includes(i))&&!less.includes(i)?weight(c):0),0);
  return (1-.4*Math.min(1,held/all/enough(m)))*.92**(m.worn??0);
};
export const whole=[1.65,1.49,1.38,1.68]; // the boss of each act with nothing lost, against the one in cards.js
// A map from before t1544 is flown to its end as strong as it was when it was drawn: the
// others in the same daily run, and whoever has looked at half of it, meet the same.
const earlier={lowest:-.9,climb:[.71,.63,.68,.74,.79,.83,.95,.55,.6,.65,.69,.74,.77,.65,.85,.89,.94,.98,1.04,1.09,.94,.89,.92,.95,.99,1.02,1.05,1.02],whole:[1.45,1.68,1.68,1.71]};
const level=(f,k)=>Math.max(lowest,Math.round(100*(1+((1+.3*(f-1))*k-1)/.3))/100);
// Who guards a system, and how strong they are. That is the same whatever the
// player has: it is told ahead, and a better fleet has it easier.
export function settle(g,i,f=guardAt(g.map,i)){
  // The very first battle has a fleet of its own, also in a game that was begun before it had.
  if(f&&!g.battle&&!f.n&&f.kind==='fight'&&!f.opens){f.opens=true;delete f.level;}
  if(!f||f.level!==undefined)return f;
  if(f.kind!=='fight'&&faces(g,'holes'))f.hole=true;
  f.level=g.map.plan?enemyFleet(f.n,undefined,f).flag.level:Math.max(earlier.lowest,enemyFleet(f.n,undefined,f,earlier.climb).flag.level);
  if(f.kind==='elite'&&faces(g,'elites'))f.level=level(f.level,hard.elite);
  return f;
}
// The boss of the act at every strength in ready.js, for what readiness() asks.
export function trials(g,scale){const f=guardOf(g,boss(realm(g)));return scale.map(k=>R.met({...f,level:1+(k*(1+.3*(f.level-1))-1)/.3}));}
export function guardOf(g,i){
  const f=settle(g,i);
  // The boss fights on the ground of wherever it has got to, or is met.
  const {ground}=g.map.cells[i];
  return f?.kind==='boss'?{...f,...(ground?{ground}:{}),level:level(f.level,(g.map.plan?whole:earlier.whole)[g.map.i]*might(g.map)*(faces(g,'crown')?hard.boss:1))}:f;
}
// ---- the boss on its way --------------------------------------------------
// It gathers its fleet, takes back what was its, and then hunts yours.
export const stage=m=>m.chief.rest?'gather':m.chief.hunted<planOf(m).back?'retake':'hunt';
// How many systems it still takes back before it does.
export const spared=m=>Math.max(0,planOf(m).back-m.chief.hunted);
// Which system of yours it is on its way to, with these yours and your fleet in one
// of them, and the way there, one step a round. It goes for the closest one, and of
// two as close for the one closest to your fleet. While it takes back it leaves your
// fleet alone, as long as there is something else that it need not turn round for: a
// fleet that takes the system in front of it stands in its way. Later your fleet goes before all
// when it is next to it. Home can not be taken, so it only goes there for the fleet.
// While it takes back it goes on to the one it set out for (prey), also when your
// fleet has flown there: two of yours to fly between would keep it in the middle for
// ever. Later whatever is closer than what it went for is new, or yours for the last
// time. So it always arrives somewhere, and in the end there is nothing left.
const roads=(m,own)=>i=>!own.has(i)&&i!==home(m);
// The way to one of yours, step by step.
function lead(m,own,to,at,prey){
  const free=roads(m,own),from=steps(m,[to]),d=steps(m,[prey],free),way=[];
  for(let i=at;d[i]>0&&d[i]<Infinity;way.push(i))i=near(m,i).filter(k=>d[k]===d[i]-1&&(k===prey||free(k))).sort((a,b)=>from[a]-from[b]||a-b)[0];
  return way;
}
function pick(m,own,to,{at,hunted,prey,was}){
  const by=steps(m,[at],roads(m,own)),from=steps(m,[to]),calm=hunted<planOf(m).back,there=i=>own.has(i)&&i!==home(m)&&by[i]<Infinity;
  const turns=i=>was!==undefined&&i!==to&&there(to)&&lead(m,own,to,at,i)[0]===was&&lead(m,own,to,at,to)[0]!==was;
  // What it set out for may have become a way round.
  if(calm&&there(prey))return turns(prey)?to:prey;
  if(!calm&&near(m,at).includes(to))return to;
  const next=[...own].filter(i=>there(i)&&!(calm&&i===to)).sort((a,b)=>by[a]-by[b]||from[a]-from[b]||weight(m.cells[b])-weight(m.cells[a])||a-b)[0]??to;
  return calm&&turns(next)?to:next;
}
function course(m,own,to,x){
  if(x.rest)return [];
  const {at}=x,prey=pick(m,own,to,x),way=lead(m,own,to,at,prey);
  // On a map that is broken it gets there all the same.
  return way.length||at===prey?way:[prey];
}
// The systems it goes through and the one it comes to, as the map shows them. It is
// the same before and after a refit.
export const route=m=>m.aim?.last?[]:course(m,new Set(mine(m)),m.at,m.chief);
// Its next move: the arrow. The rest of the way may change with what you do.
export const goal=m=>route(m)[0]??null;
// What it is about before you give an order: the move it makes, and what that is for.
const intent=m=>({to:goal(m),prey:m.aim?.last||m.chief.rest?null:pick(m,new Set(mine(m)),m.at,m.chief)});
// Whether the arrow would point at a fleet that stood there now.
const eyed=(m,i)=>course(m,new Set(mine(m)),i,m.chief)[0]===i;
// It makes the move that was told. took: what it takes. met: it is upon your fleet.
// idle: there is nobody to meet at Home.
// was: where it stood before this move.
function stride(m,own,to,{at,rest,hunted},{to:goal,prey}){
  const next={at,rest,hunted,prey,was:at,took:null,met:false,idle:false};
  if(rest)return {...next,rest:rest-1};
  // In a save that is broken it can stand where your fleet does.
  if(goal===null)return {...next,met:at===to};
  if(goal===to&&own.has(to))return {...next,at:to,met:true};
  if(goal===home(m))return {...next,idle:true};
  return own.has(goal)?{...next,at:goal,took:goal,hunted:hunted+1}:{...next,at:goal};
}
// What it does when your fleet ends the round in a system, which is yours by then.
// next: where it goes after that. away: how many rounds your fleet could stay there.
export function march(m,to=m.at){
  const own=new Set(mine(m)),raids=m.raids.filter(r=>r.to!==to&&r.from!==to&&!own.has(r.from)),told=intent(m);own.add(to);for(const r of raids)own.delete(r.to);
  const first=stride(m,own,to,m.chief,told),then=x=>({to:course(m,own,to,x)[0]??null,prey:x.rest?null:pick(m,own,to,x)});let away=0,next=null;
  for(let x=first;!x.met&&away<99;x=stride(m,own,to,x,then(x))){own.delete(x.took);if(!away++)next=then(x).to;}
  return {...first,next,away};
}
// A place to go to: it is not there the round after this one either.
export const safe=(m,i)=>m.cells[i].own&&march(m,i).away>1;
// In how many rounds it is upon a fleet that stays where it is. 0: it is there now.
export const toGo=m=>m.aim?.last?0:march(m).away+1;
// Where it has been lately, for the trail behind it, and what it did there last.
const tail=4;
function trod(m,what,i){const h=m.chief;if(h.at!==i)h.path=[...h.path??[],h.at].slice(-tail);h.did={what,i};}
// What it burns can not be taken back.
function burn(m,i){const c=m.cells[i];Object.assign(c,{own:false,gone:true});delete c.guard;m.raids=m.raids.filter(r=>r.to!==i&&r.from!==i);(m.fell??=[]).push(i);}
// ---- raids ----------------------------------------------------------------
// An arrow from a system of theirs to one of yours. It strikes after the next
// order. Whoever stands there by then defends it, and an empty system is lost. There are none
// in a round in which the boss takes something itself, none against the system it has set out
// for (it would never arrive), and none any more once it hunts your fleet.
export const raidOn=(m,i)=>m.raids.find(r=>r.to===i);
export const raidFrom=(m,i)=>m.raids.find(r=>r.from===i);
export const guarded=(g,i)=>g.map.at===i;
const raider=(c,pic,rng=Math.random,ground=c.ground)=>{const f={pic,...(ground?{ground}:{}),n:c.n%legs===legs-1?c.n-1:Math.max(1,c.n),kind:'fight',of:1+Math.floor(rng()*(foes[pic].fights.length-1)),place:24+Math.floor(rng()*12)};return {...f,level:level(enemyFleet(f.n,undefined,f).flag.level,.8),hull:.8,plain:true,raid:true};};
function plan(g){
  const m=g.map,bold=faces(g,'raids'),most=bold&&m.i<last?1:planOf(m).raids;
  const out=!m.chief.rest,to=goal(m);if(!most||m.raids.length||out&&(stage(m)==='hunt'||to===null||m.cells[to].own))return;
  if(m.calm-->0||mine(m).length<3)return;
  const rng=luck(g,'raids',m.i,m.turn),ways=shuffled(mine(m).filter(i=>i!==home(m)).flatMap(to=>near(m,to).filter(k=>m.cells[k].guard&&!m.cells[k].own&&(!out||k!==m.chief.at&&to!==m.chief.prey)).map(from=>({from,to}))),rng);
  // Rather where nobody stands, or where the player would miss it.
  const worth=w=>(guarded(g,w.to)?0:2)+(m.cells[w.to].kind!=='fight'?1:0)+rng()*2;
  // How often a list is compared while it is sorted differs between browsers, so in
  // a daily run each way is weighed once.
  const order=g.daily?ways.map(w=>[worth(w),w]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]):ways.sort((a,b)=>worth(b)-worth(a));
  for(const w of order)if(m.raids.length<most&&!m.raids.some(r=>r.to===w.to||r.from===w.from))m.raids.push({...w,foe:raider(m.cells[w.from],m.pic,rng,m.cells[w.to].ground??'')});
  m.calm=bold?0:2;
}
// ---- orders ---------------------------------------------------------------
// Nothing is chosen for the round that has begun.
export const undecided=g=>!!g.battle&&!realm(g).aim;
export const target=g=>{const a=realm(g).aim;return a?a.raid?raidOn(g.map,a.to)?.foe:guardOf(g,a.to):null;};
export function aim(g,to){g.map.aim=to===null?null:{to};}
// To one of yours, or no further than here. It takes the round like any other order:
// raiders are met, and the boss makes its move.
export function wait(g,to=g.map.at){const m=g.map,told=intent(m);m.at=to;m.aim=null;if(!raidOn(m,to))trail(m,to,'waited');turn(g,told);}
// To a place nobody guards. It is yours, and what is there happens (way.js).
export function land(g,to){
  const m=g.map,told=intent(m),c=m.cells[to],first=!c.used;m.at=to;m.aim=null;trail(m,to,'took');m.won=[to];gain(g,c);turn(g,told);
  if(first){c.used=true;m.stop={cell:to,kind:c.kind};}
  return first;
}
// A trader who is held has new goods after some rounds. That costs no order.
export const restock=3;
export const trades=c=>c.own&&c.kind==='trade'&&c.used&&!(c.wait>0);
export function trade(g,i){const c=g.map.cells[i];g.map.stop={cell:i,kind:'trade',free:true};c.wait=restock;c.again=(c.again??0)+1;}
// How far the war is once this system is yours.
export const reached=(g,c)=>c.taken?g.battle:Math.min(g.battle+1,(g.map.i+1)*legs-1);
function gain(g,c){
  c.own=true;
  if(!c.taken){g.battle=reached(g,c);c.taken=true;g.best=Math.max(g.best,g.battle);}
}
// The price of getting away is the same everywhere: the system the fleet stands
// in, and one ship of the deck, whichever it is (rearguard in rules.js). Home
// never falls. With the boss at the door the system closest to it goes instead.
export function ground(g){
  const m=g.map;if(!m?.aim)return null;
  if(m.aim.raid)return m.aim.to;
  if(m.at!==home(m)&&m.cells[m.at]?.own)return m.at;
  const d=steps(m,[m.aim.to]),l=mine(m).filter(i=>i!==home(m));
  return l.sort((a,b)=>d[a]-d[b])[0]??null;
}
// A battle can always be left, but for the first one of all, by a fleet that has
// sworn to hold, and at home when there is nothing else left to give the boss.
export const escape=g=>!!g.battle&&!!g.map?.aim&&!R.holds(g,'hold')&&(!cornered(g.map)||ground(g)!==null);
// Where the fleet would be after a retreat, and how far behind it the boss.
export function refuge(g){
  const h={...g,map:structuredClone(g.map)};left(h);return {to:h.map.at,away:toGo(h.map),safe:goal(h.map)!==h.map.at};
}
// Your fleet got away, before the battle or out of it. Nobody is weaker for it.
// The boss that had come takes the system and burns it, and that was its move.
export function left(g){
  const m=g.map,told=intent(m),{to,raid,last:came}=m.aim,c=m.cells[to],name=called(m,to),lost=ground(g),out=[];
  m.aim=null;trail(m,to,'left');
  if(raid){const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);fall(g,r);m.news=[`${c.name} was raided and lost`];out.push([false,`${c.name} is lost`]);plan(g);wage(g);return out;}
  if(came){
    // Home is not taken. It falls back from there, and burns the one closest to it.
    if(to===home(m)){astray(m);m.chief.did={what:'burned',i:lost};}else{trod(m,'burned',lost);m.chief.at=lost;}
    if(stage(m)==='retake')m.chief.hunted++;
    burn(m,lost);m.raids=[];m.at=retreat(m,lost);m.news=[`${name} burned ${m.cells[lost].name}`];
    out.push([false,`${m.cells[lost].name} is burned`],goal(m)===m.at?[null,`${name} comes for you at ${m.cells[m.at].name} next`]:[null,`${name} can not reach you yet`]);wage(g);return out;
  }
  astray(m);
  // Once the boss is out, what is given up counts as taken by it. Whoever fled and came
  // back could keep it on its way for ever.
  const burned=stage(m)==='hunt',given=lost!==null&&stage(m)==='retake'?1:0;
  if(lost!==null){
    m.raids=m.raids.filter(r=>r.to!==lost);
    if(burned){burn(m,lost);if(m.at===lost)m.at=retreat(m,lost,told.to);}
    else{fall(g,{to:lost,foe:raider(c,m.pic,luck(g,'taken',m.i,lost),m.cells[lost].ground??'')},told.to);}
  }
  out.push(lost===null?[null,`${name} still stands`]:[false,`${m.cells[lost].name} is ${burned?'burned':'lost'}`]);
  const more=turn(g,told,true,given);if(lost!==null)m.news.unshift(out.at(-1)[1]);
  return out.concat(more);
}
// A boss that came and was not beaten falls back to where it came from. In an old
// save it could be met over a system that is yours.
function astray(m){const h=m.chief;if(m.cells[h.at].own){h.at=h.from!==undefined&&!m.cells[h.from].own?h.from:lair(m);h.path=h.path?.slice(0,-1);delete h.did;}delete h.from;}
const called=(m,i)=>i===boss(m)?sector(m.i,m.pic).boss:m.cells[i].name;
// What each turn of the act went to, for the page that says what felled you. r
// is how ready the deck was after it (ready.js), once somebody has counted.
const trail=(m,i,how)=>(m.trail??=[]).push({kind:i===boss(m)?'boss':m.cells[i].kind,name:called(m,i),how});
// The number of another deck than the one that is counted now goes.
export function asks(m,n,k){
  const x=n?m.trail?.[n-1]:m;if(!x)return;let h=n;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;
  if(x.of!==h){delete x[n?'r':'from'];x.of=h;}
}
export function readied(m,n,p){const t=m.trail??[];if(n>t.length)return;if(n)t[n-1].r=p;else m.from=p;}
// What came of a battle. Gives what to say about it: [good, text].
export function fought(g,won){
  const m=g.map,told=intent(m),{to,raid,last:came}=m.aim,c=m.cells[to],chief=!raid&&to===boss(m),name=called(m,to),out=[];g.tries=won?0:g.tries+1;m.aim=null;trail(m,to,won?raid?'held':'won':'lost');
  if(raid){
    const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);
    if(won){out.push([true,`${c.name} is safe`]);const its=m.cells[r.from].guard,f=its&&settle(g,r.from,its);if(f){f.level=level(f.level,.9);out.push([true,`${m.cells[r.from].name} is weaker now`]);}}
    else{fall(g,r);m.news=[`${c.name} was raided and lost`];out.push([false,`${c.name} is lost`]);}
    // The enemy has had its turn: this was it.
    plan(g);wage(g);return out;
  }
  if(!won){
    // Whoever beat you is damaged too. That way nobody is stuck.
    if(chief){m.worn=(m.worn??0)+1;astray(m);}else if(c.guard?.level!==undefined)c.guard.level=level(c.guard.level,.88);
    out.push([null,`${name} still stands`],[true,`${name} is weaker now`]);
    if(came){wage(g);return out;}
    return out.concat(turn(g,told));
  }
  if(chief){
    const spare=came||m.i===last?0:early(m);if(spare){g.scrap+=spare;out.push([true,`+${spare} scrap for striking first`]);}
    wage(g);g.maps=(g.maps??0)+1;
    // Behind the last one there is nothing more to take.
    if(m.i===last){g.won=true;delete g.map;return out;}
    g.battle=(m.i+1)*legs;g.best=Math.max(g.best,g.battle);delete g.map;return out;
  }
  const stops=raidFrom(m,to);delete c.guard;m.at=to;m.won=[to];gain(g,c);
  out.push([true,`${c.name} is yours`]);
  if(stops)out.push([true,`No raid on ${m.cells[stops.to].name}`]);
  return out.concat(turn(g,told));
}
// To the nearest of yours, and rather to one the boss can not reach, or is not on
// its way to.
function retreat(m,from,told=null){const d=steps(m,[from]);return mine(m).filter(i=>i!==from).sort((a,b)=>(a===told)-(b===told)||eyed(m,a)-eyed(m,b)||d[a]-d[b])[0]??home(m);}
function fall(g,r,told){const m=g.map,c=m.cells[r.to];c.own=false;const {raid,hull,...f}=r.foe;c.guard={...f,level:level(f.level,.9)};(m.fell??=[]).push(r.to);if(m.at===r.to)m.at=retreat(m,r.to,told);}
// What the systems pay for a round. Every hand is dealt with a little more scrap.
function wage(g){for(const c of g.map.cells)if(c.wait)c.wait--;g.paid=income(g);g.scrap+=g.paid;}
// The enemy's half of the round, right after your order, and what to say about it.
// told is the move the boss had shown before the order was given. Whoever is met by
// it, or by a raid, fights in the next round, with a new hand. given: a system was
// given up to it as well. It counts from the next move on, for this one was told.
function turn(g,told,paid=true,given=0){
  const m=g.map,was=stage(m),who=sector(m.i,m.pic).boss,out=[],say=(ok,t)=>{out.push([ok,t]);m.news.push(t);};m.news=[];
  m.raids=m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own);
  const here=m.raids.find(r=>guarded(g,r.to));
  for(const r of m.raids)if(r!==here){fall(g,r);say(false,`${m.cells[r.to].name} was raided and lost`);}
  m.raids=here?[here]:[];
  const {at,rest,hunted,prey,was:left,took,met,idle}=stride(m,new Set(mine(m)),m.at,m.chief,told),hunt=was==='hunt';
  if(met)m.chief.from=m.chief.at;
  // What it takes back is guarded again. Later it burns all it takes.
  if(took!==null){if(hunt)burn(m,took);else fall(g,{to:took,foe:raider(m.cells[took],m.pic,luck(g,'taken',m.i,took))});say(false,hunt?`${who} burned ${m.cells[took].name}`:`${who} took ${m.cells[took].name} back`);}
  if(idle)say(null,`${who} found nobody at Home`);
  if(!met&&took===null&&at!==m.chief.at)say(null,`${who} moved to ${m.cells[at].name}`);
  if(was!=='gather')trod(m,took!==null?hunt?'burned':'took':idle?'idle':at===m.chief.at?'none':'moved',took??at);
  if(left!==at)m.chief.was=left;
  Object.assign(m.chief,{at,rest,hunted:hunted+given,prey});m.chief.prey=intent(m).prey;m.turn++;
  if(met){m.aim={to:m.at,last:true};say(false,`${who} has caught you`);}
  else if(here)m.aim={to:here.to,raid:true};
  else{
    if(stage(m)!==was)say(false,stage(m)==='hunt'?`${who} hunts you now`:`${who} sets out`);
    plan(g);
  }
  if(paid)wage(g);return out;
}
// The turn the enemy had left in a save from when it came after the refit.
// With raiders at the door the rest of it has been seen, and only the boss had not.
export const owed=g=>{const m=g.map;if(!m.aim)turn(g,intent(m),false);else if(m.aim.raid&&m.chief.rest){m.chief.rest--;m.turn++;}};
// The boss has caught up with your fleet.
export const cornered=m=>!!m?.aim?.last;
// Somebody attacks, and the battle can not be left for the map.
export const pressed=m=>!!(m?.aim?.raid||m?.aim?.last);
// Every order there is to give now. Never none: whoever has nothing left to take
// can still wait, and that brings the boss a step closer.
export function orders(g){
  const m=realm(g);
  if(pressed(m))return [{what:'defend',to:m.aim.to},...escape(g)?[{what:'retreat',to:ground(g)}]:[]];
  return [...open(m).map(to=>({what:guardAt(m,to)?'attack':'land',to})),...mine(m).map(to=>({what:to===m.at?'wait':'fly',to}))];
}
// To wait is all that is left, as at Home with every system next to it burned.
export const stranded=g=>orders(g).every(o=>o.what==='wait');
// Whether there is still a way to a system. Nobody flies over a burned one, or past the boss.
export const within=(m,i)=>steps(m,mine(m),k=>!m.cells[k].gone&&m.cells[k].kind!=='boss'&&k!==boss(m))[i]<Infinity;
// Whoever goes to the boss before it comes for them is paid for it.
export const early=m=>Math.max(0,planOf(m).rest+planOf(m).back-1-m.turn)*Math.round(R.spoils(m.i*legs+legs-1,true)*.07)*2;

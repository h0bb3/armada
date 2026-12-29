import {cards,enemyFleet,lowest} from './cards.js';
import {legs,sector,actOf,picAt,last} from './career.js';
import * as R from './rules.js';
import {faces,hard} from './admirals.js';
import {luck,mixed as shuffled} from './daily.js';

// The map of an act: systems that touch each other, a home and a boss. An attack
// ends the turn, and then the enemy does what its arrow says. Moving between
// systems that are held is free. Every one of them weakens the boss. No pictures
// here, so that whole campaigns can be played in Node.
//   H home, never lost     B the boss: take it and the act is won
//   f a battle: a ship and a module      e an elite: better cards, and it counts
//   for three                            y shipyard, d repair dock, t trader, w wreck,
//   ? unknown: nobody
//   guards them until the enemy takes them back
//   s the battle that waits first        . nothing, so the way goes around
// Every second row is moved half a system to the right. Nothing crosses, and
// what touches is next to each other. There is one kind of map for each act.
// The boss is a ship on the map like yours, and it moves as you do: anywhere among
// the systems that are not yours, and into any of yours that touches one of them.
//   rest   how many turns it gathers its fleet at home.
//   back   how many turns it then takes its systems back, one a turn. It stays
//          clear of your fleet. After that it comes for you.
// It can not reach a system when everything around it is yours. There you are safe,
// but every turn it takes the one that is closest to you, so that never lasts.
export const layouts=[
  {raids:0,rest:4,back:3,rows:['.B.','fe','?fd','sfy','wH.']},
  {raids:1,rest:4,back:3,rows:['.eB.','fwf','tf.d','ef.','?fyf','fH.']},
  {raids:1,rest:4,back:3,rows:['.eB.','fef','tfd.','.ff','?fy','fHw.']},
  {raids:0,rest:2,back:1,rows:['.B.','dey','tH.']}
];
export const kinds={H:'home',B:'boss',f:'fight',s:'fight',e:'elite',y:'yard',d:'dock',t:'trade',w:'wreck','?':'event'};
export const isStop=c=>['yard','dock','trade','wreck','event'].includes(c.kind);
const names=['Mira','Tarn','Rook','Halo','Orin','Vesta','Kolm','Nadir','Pell','Dune','Ivo','Skarn','Lumen','Oxide','Brim','Cass','Fenn','Garnet','Hollow','Juno','Kestrel','Lodestar','Marrow','Quill','Ridge','Sable','Thorn','Umber','Wick','Yarrow'];
export const near=(m,i)=>{
  const a=m.cells[i],odd=a.r%2;
  return m.cells.flatMap((b,k)=>b.r===a.r&&Math.abs(b.c-a.c)===1||Math.abs(b.r-a.r)===1&&(b.c===a.c||b.c===a.c+(odd?1:-1))?[k]:[]);
};
// How many systems away everything is from the ones in from.
export function steps(m,from,through=()=>true){
  const d=m.cells.map(()=>Infinity),q=[...from];for(const i of q)d[i]=0;
  for(let k=0;k<q.length;k++)for(const j of near(m,q[k]))if(d[j]===Infinity){d[j]=d[q[k]]+1;if(through(j))q.push(j);}
  return d;
}
// Every fleet of a map waits at a place of its own under the sky (systems.js),
// counted from the first one of the sector.
// 6 is where the boss is.
// begun: a battle was under way when the game was closed.
export function placed(m,begun=false){
  // The turns that are told when it is over, as they can be read.
  if(m.trail!==undefined)m.trail=(Array.isArray(m.trail)?m.trail:[]).filter(x=>x&&typeof x==='object'&&['kind','name','how'].every(k=>typeof x[k]==='string'));
  for(const x of m.trail??[])if(!Number.isFinite(x.r))delete x.r;if(!Number.isFinite(m.from))delete m.from;
  hunter(m,begun);
  let p=0;for(const c of m.cells.filter(c=>c.guard&&c.kind!=='boss').sort((a,b)=>a.n-b.n||a.guard.of-b.guard.of)){c.guard.place??=p;if(++p===6)p++;}
}
// The boss on a map from before it could move, or before it moved as you do, or from
// a save that is broken: there are as many turns left before it can reach you.
function hunter(m,begun){
  const lair=m.cells.findIndex(c=>c.kind==='boss'),is=n=>Number.isInteger(n)&&n>=0&&n<100;if(lair<0)return;
  const h=m.chief&&typeof m.chief==='object'?m.chief:m.chief={},{rest,back}=layouts[m.i];
  const n=m.i*legs+legs-1,sound=f=>f?.kind==='boss'&&f.n===n&&(f.level===undefined||f.level>=lowest&&f.level<100)&&(f.pic===undefined||f.pic===m.pic);
  if(!sound(h.guard))h.guard=sound(m.cells[lair].guard)?m.cells[lair].guard:{n,kind:'boss',of:0,pic:m.pic};
  delete m.cells[lair].guard;
  if(!is(h.at)||!m.cells[h.at])h.at=lair;
  if(!is(m.turn))m.turn=is(m.left)?Math.max(0,rest+back-1-m.left):0;
  if(!is(h.rest)||!is(h.hunted)||!h.free){
    // It used to fly faster the longer it was out.
    let far=m.cells[m.at]?steps(m,[m.at])[h.at]:1,n=0;while(far>0&&n<20)far-=1+Math.floor(((is(h.hunted)?h.hunted:0)+n++)/4);
    n=is(m.left)?m.left:is(h.rest)?h.rest+n:rest+back+1;const wait=Math.max(1,n-1);
    h.rest=Math.max(0,wait-back);h.hunted=Math.max(0,back-wait);h.free=true;
    // A battle that has begun is still against the same enemy in the same place.
    // A target that was only chosen is chosen again, but nobody chose the first.
    if(is(m.left)&&m.aim&&!begun&&!m.aim.last&&!m.aim.raid&&(m.i||m.cells.some(c=>c.own&&c.kind!=='home'||c.gone)))m.aim=null;
  }
  delete m.left;
  if(m.aim?.last){h.at=m.aim.to=m.at;h.rest=0;h.hunted=Math.max(h.hunted,back);}
  // It could fly over your home once. It is never in a system of yours but to fight,
  // so whoever only chose it there chooses again, and a battle is still fought there.
  else if(m.cells[h.at].own&&!(begun&&m.aim?.to===h.at)){if(m.aim&&!m.aim.raid&&m.aim.to===h.at)m.aim=null;h.at=lair;}
}
export function makeMap(i,pic=picAt(null,i),rng=Math.random){
  const plan=layouts[i],flip=i>0&&rng()<.5;
  const call=shuffled(names,rng),cells=[];
  // Mirrored for real: every second row lies half a system to the right, so to turn
  // the words around would change what touches what.
  const wide=Math.max(...plan.rows.map((row,r)=>row.length-1+r%2));
  plan.rows.forEach((row,r)=>[...row].forEach((k,x)=>{if(k!=='.')cells.push({r,c:flip?wide-r%2-x:x,kind:kinds[k],first:k==='s'});}));
  cells.sort((a,b)=>a.r-b.r||a.c-b.c);
  const m={i,pic,turn:0,cells,calm:1,raids:[],aim:null,news:[]},home=cells.findIndex(c=>c.kind==='home'),boss=cells.findIndex(c=>c.kind==='boss'),far=steps(m,[home]);
  const fights=shuffled([1,2,3],rng),elites=shuffled([0,1],rng),next=l=>{l.push(l.shift());return l.at(-1);};
  cells.forEach((c,k)=>{
    c.name=c.kind==='home'?'Home':call[k];c.own=c.kind==='home';
    // The further from home, the later in the sector the enemy is taken from.
    const step=k===boss?legs-1:c.first||c.own?0:Math.min(legs-2,Math.max(1,Math.round(1+(legs-3)*(far[k]-1)/Math.max(1,far[boss]-2))));
    c.n=i*legs+step;
    if(c.kind==='fight')c.guard={n:c.n,kind:'fight',of:c.first?0:next(fights),pic};
    if(c.kind==='elite')c.guard={n:c.n,kind:'elite',of:next(elites),pic};
    delete c.first;
  });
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
    c.kind='elite';const {place,pic}=c.guard;c.guard={n:c.n,kind:'elite',of:of++%2,place,pic};
  });
}
// ---- the map of a game ----------------------------------------------------
export function realm(g){
  const i=actOf(g.battle);
  if(g.map?.i!==i){
    g.map=makeMap(i,picAt(g,i),luck(g,'map',i));if(R.holds(g,'hunters'))hunt(g.map);
    // The first battle of all needs no map.
    if(faces(g,'clock')&&i<last){g.map.chief.rest--;g.map.turn++;}
    if(!g.battle)g.map.aim={to:g.map.cells.findIndex(c=>c.guard?.n===0)};
  }
  return g.map;
}
export const mine=m=>m.cells.flatMap((c,i)=>c.own?[i]:[]);
// What can be reached from one of yours. The boss is wherever it has got to, and
// its lair is of no use to anybody else.
export const open=m=>m.cells.flatMap((c,i)=>(i===boss(m)?c.own&&!c.falls||near(m,i).some(k=>m.cells[k].own&&!m.cells[k].falls):!c.own&&!c.gone&&c.kind!=='boss'&&near(m,i).some(k=>m.cells[k].own&&!m.cells[k].falls))?[i]:[]);
export const home=m=>m.cells.findIndex(c=>c.kind==='home');
export const boss=m=>m.chief.at;
export const lair=m=>m.cells.findIndex(c=>c.kind==='boss');
// Who is met in a system: the boss, when it is there, before whoever holds it.
export const guardAt=(m,i)=>i===boss(m)?m.chief.guard:m.cells[i].guard;
export const holds=(g,kind)=>g.map?.cells.filter(c=>c.own&&c.kind===kind).length??0;
// What a system pays after every battle, and every hour the game is closed.
export const pay=(c,g)=>{const n=c.kind==='home'?2:Math.max(1,Math.round(R.spoils(c.n,true)*.07));return g&&faces(g,'poor')?Math.max(1,Math.round(n/2)):n;};
export const income=g=>g.map?mine(g.map).reduce((n,i)=>n+(g.map.cells[i].falls?0:pay(g.map.cells[i],g)),0):0;
// How strong the boss is: all of it with nothing held, and less for every system
// that is, also when it had to burn it. An elite counts for three. A lost battle
// against it wears it down too.
const weight=c=>c.kind==='home'||c.kind==='boss'?0:c.kind==='elite'?3:1;
export const might=(m,more=[],less=[])=>{
  const all=m.cells.reduce((n,c)=>n+weight(c),0),held=m.cells.reduce((n,c,i)=>n+((c.own&&!c.falls||c.ash||more.includes(i))&&!less.includes(i)?weight(c):0),0);
  return (1-.4*held/all)*.92**(m.worn??0);
};
const whole=1.5; // the boss with nothing lost, against the one in cards.js
const level=(f,k)=>Math.max(lowest,Math.round(100*(1+((1+.3*(f-1))*k-1)/.3))/100);
// Who guards a system, and how strong they are. That is the same whatever the
// player has: it is told ahead, and a better fleet has it easier.
export function settle(g,i){
  const f=guardAt(g.map,i);if(!f||f.level!==undefined)return f;
  if(f.kind!=='fight'&&faces(g,'holes'))f.hole=true;
  f.level=enemyFleet(f.n,undefined,f).flag.level;
  if(f.kind==='elite'&&faces(g,'elites'))f.level=level(f.level,hard.elite);
  return f;
}
// The boss of the act at every strength in ready.js, for what readiness() asks.
export function trials(g,scale){const f=guardOf(g,boss(realm(g)));return scale.map(k=>R.met({...f,level:1+(k*(1+.3*(f.level-1))-1)/.3}));}
export function guardOf(g,i){
  const f=settle(g,i);
  return f?.kind==='boss'?{...f,level:level(f.level,whole*might(g.map)*(faces(g,'crown')?hard.boss:1))}:f;
}
// ---- the boss on its way --------------------------------------------------
// It gathers its fleet, takes back what was its, and then hunts yours.
export const stage=m=>m.chief.rest?'gather':m.chief.hunted<layouts[m.i].back?'retake':'hunt';
// How many turns it leaves your fleet alone, wherever that is.
export const peace=m=>m.chief.rest+Math.max(0,layouts[m.i].back-m.chief.hunted);
// What lies around a system and is not yours, or falls before the next hand.
const held=(m,i)=>m.cells[i].own&&!m.cells[i].falls;
export const gaps=(m,i)=>near(m,i).filter(k=>!held(m,k));
// Safe: the boss can not get at a fleet there, whenever it hunts. Something of yours
// has to be in the way: Home is never taken, so it alone does not stop anybody.
export const safe=(m,i)=>held(m,i)&&!stride(m,new Set(mine(m).filter(k=>held(m,k))),i,{at:boss(m),rest:0,hunted:layouts[m.i].back}).met;
// One turn of it, with these systems yours and your fleet in one of them. took: what
// it takes back. met: it is upon your fleet.
function stride(m,own,to,{at,rest,hunted}){
  if(rest)return {at,rest:rest-1,hunted,took:null,met:false};
  const hunt=hunted>=layouts[m.i].back,open=i=>near(m,i).some(k=>!own.has(k)),by=steps(m,[at]),to_=hunt?steps(m,[to]):by;
  // Taking back it begins with what is closest to it, hunting with what is closest to you.
  const took=hunt&&open(to)?null:[...own].filter(i=>i!==to&&m.cells[i].kind!=='home'&&open(i)).sort((a,b)=>to_[a]-to_[b]||by[a]-by[b]||weight(m.cells[b])-weight(m.cells[a])||a-b)[0]??null;
  // With nothing left to take on the way there is nothing left to hide behind.
  const met=hunt&&took===null;
  return {at:met?to:took??at,rest:0,hunted:hunted+1,took,met};
}
// What it does when your fleet ends the turn in a system, which is yours by then,
// and how many turns after that one your fleet could stay there. None: it is met.
export function march(m,to=m.at){
  const own=new Set(mine(m)),raids=m.raids.filter(r=>r.to!==to&&r.from!==to&&!own.has(r.from));own.add(to);for(const r of raids)own.delete(r.to);
  const first=stride(m,own,to,m.chief);let away=0;
  for(let x=first;!x.met;x=stride(m,own,to,x)){own.delete(x.took);away++;}
  return {...first,away};
}
// How many turns away it is, for a fleet that stays where it is. Seen from the
// refit the turn is already used.
export const toGo=m=>m.aim?.last||boss(m)===m.at?0:march(m).away+(m.due?0:1);
// The way it takes to a system: through what is not yours, as you go through yours.
export function route(m,to,from=boss(m)){
  let d=steps(m,[to],i=>!m.cells[i].own);if(d[from]===Infinity)d=steps(m,[to]);
  const out=[];for(let at=from;d[at]>0;out.push(at))at=near(m,at).filter(k=>d[k]===d[at]-1)[0];
  return out;
}
// What it burns can not be taken back.
function burn(m,i){const c=m.cells[i];Object.assign(c,{own:false,gone:true});delete c.guard;m.raids=m.raids.filter(r=>r.to!==i&&r.from!==i);(m.fell??=[]).push(i);}
// The map as it is after its next move, for whoever plans ahead. Raiders strike
// then: what nobody guards still stands there, but it counts for nothing any more.
export function ahead(m){
  const falls=i=>m.due&&i!==m.at&&m.raids.some(r=>r.to===i&&!m.cells[r.from].own);
  const n=m.due?march(m):{...m.chief,took:null};
  return {...m,due:false,aim:null,turn:m.turn+(m.due?1:0),chief:{...m.chief,at:n.at,rest:n.rest,hunted:n.hunted},cells:m.cells.map((c,i)=>n.took===i?{...c,own:false}:c.own&&falls(i)?{...c,falls:true}:c),
    raids:m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own)};
}
// ---- raids ----------------------------------------------------------------
// An arrow from a system of theirs to one of yours. It strikes after the next
// order. Whoever stands there defends it, and an empty system is lost. Once the boss
// has set out it takes systems itself, and nobody else does.
export const raidOn=(m,i)=>m.raids.find(r=>r.to===i);
export const raidFrom=(m,i)=>m.raids.find(r=>r.from===i);
export const guarded=(g,i)=>g.map.at===i;
const raider=(c,pic,rng=Math.random)=>{const f={pic,n:c.n%legs===legs-1?c.n-1:Math.max(1,c.n),kind:'fight',of:1+Math.floor(rng()*3),place:24+Math.floor(rng()*12)};return {...f,level:level(enemyFleet(f.n,undefined,f).flag.level,.8),hull:.8,plain:true,raid:true};};
function plan(g){
  const m=g.map,bold=faces(g,'raids'),most=bold&&m.i<last?1:layouts[m.i].raids;
  if(!most||m.raids.length||!m.chief.rest)return;
  if(m.calm-->0||mine(m).length<3)return;
  const rng=luck(g,'raids',m.i,m.turn),ways=shuffled(mine(m).filter(i=>i!==home(m)).flatMap(to=>near(m,to).filter(k=>m.cells[k].guard&&!m.cells[k].own).map(from=>({from,to}))),rng);
  // Rather where nobody stands, or where the player would miss it.
  const worth=w=>(guarded(g,w.to)?0:2)+(m.cells[w.to].kind!=='fight'?1:0)+rng()*2;
  // How often a list is compared while it is sorted differs between browsers, so in
  // a daily run each way is weighed once.
  const order=g.daily?ways.map(w=>[worth(w),w]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]):ways.sort((a,b)=>worth(b)-worth(a));
  for(const w of order)if(m.raids.length<most&&!m.raids.some(r=>r.to===w.to||r.from===w.from))m.raids.push({...w,foe:raider(m.cells[w.from],m.pic,rng)});
  m.calm=bold?0:2;
}
// ---- orders ---------------------------------------------------------------
export const undecided=g=>!!g.battle&&!realm(g).aim;
export const target=g=>{const a=realm(g).aim;return a?a.raid?raidOn(g.map,a.to)?.foe:guardOf(g,a.to):null;};
export function aim(g,to){g.map.aim=to===null?null:{to};}
// To one of yours. That costs nothing. To wait there is to end the turn: raiders
// are met, and the boss comes closer.
export function move(g,to){g.map.at=to;g.map.aim=null;}
export function wait(g,to=g.map.at){const m=g.map;move(g,to);m.due=true;if(!raidOn(m,to))trail(m,to,'waited');}
// To a place nobody guards. It is yours, and what is there happens (way.js).
export function land(g,to){const m=g.map;move(g,to);m.due=true;const c=m.cells[to];trail(m,to,'took');m.won=[to];gain(g,c);if(c.used)return false;c.used=true;m.stop={cell:to,kind:c.kind};return true;}
// A trader who is held has new goods after some battles. That costs no order.
export const restock=3;
export const trades=c=>c.own&&c.kind==='trade'&&c.used&&!(c.wait>0);
export function trade(g,i){const c=g.map.cells[i];g.map.stop={cell:i,kind:'trade'};c.wait=restock;c.again=(c.again??0)+1;}
function gain(g,c){
  c.own=true;
  if(!c.taken){c.taken=true;g.battle=Math.min(g.battle+1,(g.map.i+1)*legs-1);g.best=Math.max(g.best,g.battle);}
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
  const h={...g,map:structuredClone(g.map)};left(h);return {to:h.map.at,away:h.map.due?march(h.map).away:toGo(h.map),safe:safe(h.map,h.map.at)};
}
// Your fleet got away, before the battle or out of it. Nobody is weaker for it.
// The boss that had come takes the system and burns it, and is right behind you.
export function left(g){
  const m=g.map,{to,raid,last:came}=m.aim,c=m.cells[to],name=called(m,to),lost=ground(g),out=[];for(const x of m.cells)if(x.wait)x.wait--;
  m.aim=null;trail(m,to,'left');
  if(raid){const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);fall(g,r);out.push([false,`${c.name} is lost`]);return out;}
  if(came){
    burn(m,lost);m.chief.at=lost;m.raids=[];m.due=false;if(m.at===lost||!safe(m,m.at)&&mine(m).some(i=>safe(m,i)))m.at=retreat(m,lost);
    const n=toGo(m);out.push([false,`${m.cells[lost].name} is burned`],[null,`${name} is ${n} ${n===1?'turn':'turns'} behind you`]);return out;
  }
  astray(m);
  if(lost!==null){m.raids=m.raids.filter(r=>r.to!==lost);fall(g,{to:lost,foe:raider(c,m.pic,luck(g,'taken',m.i,lost))});}
  out.push(lost===null?[null,`${name} still stands`]:[false,`${m.cells[lost].name} is lost`]);m.due=true;
  return out;
}
// In an old save the boss could be met over a system that is yours. It does not stay.
function astray(m){if(m.cells[m.chief.at].own)m.chief.at=lair(m);}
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
  const m=g.map,{to,raid,last:came}=m.aim,c=m.cells[to],chief=!raid&&to===boss(m),name=called(m,to),out=[];g.tries=won?0:g.tries+1;m.aim=null;trail(m,to,won?raid?'held':'won':'lost');
  for(const x of m.cells)if(x.wait)x.wait--;
  if(raid){
    const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);
    if(won){out.push([true,`${c.name} is safe`]);const f=m.cells[r.from].guard;if(f?.level!==undefined){f.level=level(f.level,.9);out.push([true,`${m.cells[r.from].name} is weaker now`]);}}
    else{fall(g,r);out.push([false,`${c.name} is lost`]);}
    return out;
  }
  m.due=true;
  if(!won){
    // Whoever beat you is damaged too. That way nobody is stuck.
    if(chief){m.worn=(m.worn??0)+1;astray(m);}else if(c.guard?.level!==undefined)c.guard.level=level(c.guard.level,.88);
    out.push([null,`${name} still stands`],[true,`${name} is weaker now`]);return out;
  }
  if(chief){
    const spare=came||m.i===last?0:early(m);if(spare){g.scrap+=spare;out.push([true,`+${spare} scrap for striking first`]);}
    g.maps=(g.maps??0)+1;
    // Behind the last one there is nothing more to take.
    if(m.i===last){g.won=true;delete g.map;return out;}
    g.battle=(m.i+1)*legs;g.best=Math.max(g.best,g.battle);delete g.map;return out;
  }
  delete c.guard;m.at=to;m.won=[to];gain(g,c);
  out.push([true,`${c.name} is yours`]);
  if(raidFrom(m,to))out.push([true,`No raid on ${m.cells[raidFrom(m,to).to].name}`]);
  return out;
}
// To the nearest of yours, and rather to one the boss can not reach.
function retreat(m,from){const d=steps(m,[from]);return mine(m).filter(i=>i!==from).sort((a,b)=>safe(m,b)-safe(m,a)||d[a]-d[b])[0]??home(m);}
function fall(g,r){const m=g.map,c=m.cells[r.to];c.own=false;const {raid,hull,...f}=r.foe;c.guard={...f,level:level(f.level,.9)};(m.fell??=[]).push(r.to);if(m.at===r.to)m.at=retreat(m,r.to);}
// The enemy's turn, once the order is carried out. True when a raid meets
// your fleet and has to be fought. Called again after it.
export function enemyTurn(g){
  const m=realm(g);if(!m.due)return false;
  m.raids=m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own);
  // Your own battle first. Then the boss is settled before anything falls, so that
  // what was told of it is what happens.
  const here=m.raids.find(r=>guarded(g,r.to));if(here){m.aim={to:here.to,raid:true};return true;}
  const n=march(m),was=stage(m),who=sector(m.i,m.pic).boss;
  for(const r of m.raids){fall(g,r);m.news.push(`${m.cells[r.to].name} was raided and lost`);}
  m.raids=[];m.due=false;m.turn++;Object.assign(m.chief,{at:n.at,rest:n.rest,hunted:n.hunted});
  if(n.met){m.aim={to:m.at,last:true};return true;}
  if(n.took!==null){fall(g,{to:n.took,foe:raider(m.cells[n.took],m.pic,luck(g,'taken',m.i,n.took))});m.news.push(`${who} took ${m.cells[n.took].name} back${stage(m)!==was?' and hunts you now':''}`);}
  else if(stage(m)!==was)m.news.push(stage(m)==='hunt'?`${who} hunts you now`:`${who} sets out`);
  plan(g);
  return false;
}
// The boss has caught up with your fleet.
export const cornered=m=>!!m?.aim?.last;
// Somebody attacks, and the battle can not be left for the map.
export const pressed=m=>!!(m?.aim?.raid||m?.aim?.last);
// Whoever goes to the boss before it comes for them is paid for it.
export const early=m=>Math.max(0,layouts[m.i].rest+layouts[m.i].back-1-m.turn)*pay({kind:'fight',n:m.i*legs+legs-1})*2;

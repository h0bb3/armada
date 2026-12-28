import {cards,enemyFleet} from './cards.js';
import {legs,sector,actOf,picAt,last} from './career.js';
import * as R from './rules.js';
import {faces,hard} from './admirals.js';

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
//   turns  after so many of them the boss does not wait any longer. There is
//          never time for all of the map: what to take is the choice.
export const layouts=[
  {raids:0,turns:6,rows:['.B.','fe','?fd','sfy','wH.']},
  {raids:1,turns:7,rows:['.eB.','fwf','tf.d','ef.','?fyf','fH.']},
  {raids:1,turns:7,rows:['.eB.','fef','tfd.','.ff','?fy','fHw.']},
  {raids:0,turns:3,rows:['.B.','dey','tH.']}
];
export const kinds={H:'home',B:'boss',f:'fight',s:'fight',e:'elite',y:'yard',d:'dock',t:'trade',w:'wreck','?':'event'};
export const isStop=c=>['yard','dock','trade','wreck','event'].includes(c.kind);
const names=['Mira','Tarn','Rook','Halo','Orin','Vesta','Kolm','Nadir','Pell','Dune','Ivo','Skarn','Lumen','Oxide','Brim','Cass','Fenn','Garnet','Hollow','Juno','Kestrel','Lodestar','Marrow','Quill','Ridge','Sable','Thorn','Umber','Wick','Yarrow'];
const rand=l=>l[Math.floor(Math.random()*l.length)],shuffled=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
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
export function placed(m){
  // The turns that are told when it is over, as they can be read.
  if(m.trail!==undefined)m.trail=(Array.isArray(m.trail)?m.trail:[]).filter(x=>x&&typeof x==='object'&&['kind','name','how'].every(k=>typeof x[k]==='string'));
  for(const x of m.trail??[])if(!Number.isFinite(x.r))delete x.r;if(!Number.isFinite(m.from))delete m.from;
  let p=0;for(const c of m.cells.filter(c=>c.guard&&c.kind!=='boss').sort((a,b)=>a.n-b.n||a.guard.of-b.guard.of)){c.guard.place??=p;if(++p===6)p++;}
}
export function makeMap(i,pic=picAt(null,i)){
  const plan=layouts[i],flip=i>0&&Math.random()<.5;
  const call=shuffled(names),cells=[];
  plan.rows.forEach((row,r)=>[...(flip?[...row].reverse().join(''):row)].forEach((k,c)=>{if(k!=='.')cells.push({r,c,kind:kinds[k],first:k==='s'});}));
  const m={i,pic,left:plan.turns,cells,calm:2,raids:[],aim:null,news:[]},home=cells.findIndex(c=>c.kind==='home'),boss=cells.findIndex(c=>c.kind==='boss'),far=steps(m,[home]);
  const fights=shuffled([1,2,3]),elites=shuffled([0,1]),next=l=>{l.push(l.shift());return l.at(-1);};
  cells.forEach((c,k)=>{
    c.name=c.kind==='home'?'Home':call[k];c.own=c.kind==='home';
    // The further from home, the later in the sector the enemy is taken from.
    const step=k===boss?legs-1:c.first||c.own?0:Math.min(legs-2,Math.max(1,Math.round(1+(legs-3)*(far[k]-1)/Math.max(1,far[boss]-2))));
    c.n=i*legs+step;
    if(c.kind==='boss')c.guard={n:c.n,kind:'boss',of:0,pic};
    if(c.kind==='fight')c.guard={n:c.n,kind:'fight',of:c.first?0:next(fights),pic};
    if(c.kind==='elite')c.guard={n:c.n,kind:'elite',of:next(elites),pic};
    delete c.first;
  });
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
    g.map=makeMap(i,picAt(g,i));if(R.holds(g,'hunters'))hunt(g.map);
    // The first battle of all needs no map.
    if(faces(g,'clock')&&i<last)g.map.left--;
    if(!g.battle)g.map.aim={to:g.map.cells.findIndex(c=>c.guard?.n===0)};
  }
  return g.map;
}
export const mine=m=>m.cells.flatMap((c,i)=>c.own?[i]:[]);
export const open=m=>m.cells.flatMap((c,i)=>!c.own&&!c.gone&&near(m,i).some(k=>m.cells[k].own)?[i]:[]);
export const home=m=>m.cells.findIndex(c=>c.kind==='home');
export const boss=m=>m.cells.findIndex(c=>c.kind==='boss');
export const holds=(g,kind)=>g.map?.cells.filter(c=>c.own&&c.kind===kind).length??0;
// What a system pays after every battle, and every hour the game is closed.
export const pay=(c,g)=>{const n=c.kind==='home'?2:Math.max(1,Math.round(R.spoils(c.n,true)*.07));return g&&faces(g,'poor')?Math.max(1,Math.round(n/2)):n;};
export const income=g=>g.map?mine(g.map).reduce((n,i)=>n+pay(g.map.cells[i],g),0):0;
// How strong the boss is: all of it with nothing held, and less for every system
// that is. An elite counts for three. A lost battle against it wears it down too.
const weight=c=>c.kind==='home'||c.kind==='boss'?0:c.kind==='elite'?3:1;
export const might=(m,more=[],less=[])=>{
  const all=m.cells.reduce((n,c)=>n+weight(c),0),held=m.cells.reduce((n,c,i)=>n+((c.own||more.includes(i))&&!less.includes(i)?weight(c):0),0);
  return (1-.4*held/all)*.92**(m.worn??0);
};
const whole=1.5; // the boss with nothing lost, against the one in cards.js
const level=(f,k)=>Math.max(.05,Math.round(100*(1+((1+.3*(f-1))*k-1)/.3))/100);
// Who guards a system, and how strong they are. That is the same whatever the
// player has: it is told ahead, and a better fleet has it easier.
export function settle(g,i){
  const f=g.map.cells[i].guard;if(!f||f.level)return f;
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
// ---- raids ----------------------------------------------------------------
// An arrow from a system of theirs to one of yours. It strikes after the next
// order. Whoever stands there defends it, and an empty system is lost.
export const raidOn=(m,i)=>m.raids.find(r=>r.to===i);
export const raidFrom=(m,i)=>m.raids.find(r=>r.from===i);
export const guarded=(g,i)=>g.map.at===i;
const raider=(c,pic)=>{const f={pic,n:c.n%legs===legs-1?c.n-1:Math.max(1,c.n),kind:'fight',of:1+Math.floor(Math.random()*3),place:24+Math.floor(Math.random()*12)};return {...f,level:level(enemyFleet(f.n,undefined,f).flag.level,.8),hull:.8,plain:true,raid:true};};
function plan(g){
  const m=g.map,bold=faces(g,'raids'),most=bold&&m.i<last?1:layouts[m.i].raids;
  if(!most||m.raids.length||m.left<2)return;
  if(m.calm-->0||mine(m).length<4)return;
  const ways=shuffled(mine(m).filter(i=>i!==home(m)).flatMap(to=>near(m,to).filter(k=>m.cells[k].guard&&!m.cells[k].own).map(from=>({from,to}))));
  // Rather where nobody stands, or where the player would miss it.
  const worth=w=>(guarded(g,w.to)?0:2)+(m.cells[w.to].kind!=='fight'?1:0)+Math.random()*2;
  for(const w of ways.sort((a,b)=>worth(b)-worth(a)))if(m.raids.length<most&&!m.raids.some(r=>r.to===w.to||r.from===w.from))m.raids.push({...w,foe:raider(m.cells[w.from],m.pic)});
  m.calm=bold?1:2;
}
// ---- orders ---------------------------------------------------------------
export const undecided=g=>!!g.battle&&!realm(g).aim;
export const target=g=>{const a=realm(g).aim;return a?a.raid?raidOn(g.map,a.to)?.foe:guardOf(g,a.to):null;};
export function aim(g,to){g.map.aim=to===null?null:{to};}
// To one of yours. That costs nothing. To wait for the enemy is to end the turn.
export function move(g,to){g.map.at=to;g.map.aim=null;}
export function wait(g){g.map.aim=null;g.map.due=true;}
// To a place nobody guards. It is yours, and what is there happens (way.js).
export function land(g,to){const m=g.map;move(g,to);m.due=true;const c=m.cells[to];trail(m,c,'took');m.won=[to];gain(g,c);if(c.used)return false;c.used=true;m.stop={cell:to,kind:c.kind};return true;}
// A trader who is held has new goods after some battles. That costs no order.
export const restock=3;
export const trades=c=>c.own&&c.kind==='trade'&&c.used&&!(c.wait>0);
export function trade(g,i){g.map.stop={cell:i,kind:'trade'};g.map.cells[i].wait=restock;}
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
// Whether a turn is left once that system has burned. It may have been the only
// way to what was open.
export function respite(g){
  const m=g.map,i=ground(g);if(!cornered(m)||i===null)return false;
  const c=m.cells.map((c,k)=>k===i?{...c,own:false,gone:true}:c);return open({...m,cells:c}).some(k=>k!==boss(m));
}
// Your fleet got away, before the battle or out of it. Nobody is weaker for it.
// The boss that had come takes the system, and is back after one more turn.
export function left(g){
  const m=g.map,{to,raid,last:came}=m.aim,c=m.cells[to],lost=ground(g),out=[];for(const x of m.cells)if(x.wait)x.wait--;
  m.aim=null;
  if(raid){const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);fall(g,r);}
  else if(lost!==null){m.raids=m.raids.filter(r=>r.to!==lost);fall(g,{to:lost,foe:raider(c,m.pic)});}
  out.push(lost===null?[null,`${c.name} still stands`]:[false,`${m.cells[lost].name} is lost`]);trail(m,c,'left');
  // What the boss burns can not be taken back, so that nobody runs for ever.
  if(came){
    const s=sector(m.i,m.pic).boss;Object.assign(m.cells[lost],{gone:true});delete m.cells[lost].guard;m.due=false;m.left=1;m.raids=[];
    if(open(m).some(i=>i!==boss(m)))out.push([true,`One more turn before ${s} is back`]);
    else{m.left=0;m.aim={to:boss(m),last:true};out.push([null,`${s} follows you`]);}
  }
  else if(!raid)m.due=true;
  return out;
}
// What each turn of the act went to, for the page that says what felled you. r
// is how ready the deck was after it (ready.js), once somebody has counted.
const trail=(m,c,how)=>(m.trail??=[]).push({kind:c.kind,name:c.kind==='boss'?sector(m.i,m.pic).boss:c.name,how});
// The number of another deck than the one that is counted now goes.
export function asks(m,n,k){
  const x=n?m.trail?.[n-1]:m;if(!x)return;let h=n;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;
  if(x.of!==h){delete x[n?'r':'from'];x.of=h;}
}
export function readied(m,n,p){const t=m.trail??[];if(n>t.length)return;if(n)t[n-1].r=p;else m.from=p;}
// How many turns are left before the boss comes, seen from the refit as well.
export const toGo=m=>m.aim?.last?0:Math.max(0,m.left-(m.due?1:0));
// What came of a battle. Gives what to say about it: [good, text].
export function fought(g,won){
  const m=g.map,{to,raid,last:came}=m.aim,c=m.cells[to],out=[];g.tries=won?0:g.tries+1;m.aim=null;trail(m,c,won?raid?'held':'won':'lost');
  for(const x of m.cells)if(x.wait)x.wait--;
  if(raid){
    const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);
    if(won){out.push([true,`${c.name} is safe`]);const f=m.cells[r.from].guard;if(f?.level){f.level=level(f.level,.9);out.push([true,`${m.cells[r.from].name} is weaker now`]);}}
    else{fall(g,r);out.push([false,`${c.name} is lost`]);}
    return out;
  }
  m.due=true;
  if(!won){
    // Whoever beat you is damaged too. That way nobody is stuck.
    if(c.kind==='boss')m.worn=(m.worn??0)+1;else if(c.guard?.level)c.guard.level=level(c.guard.level,.88);
    out.push([null,`${c.name} still stands`],[true,`${c.kind==='boss'?sector(m.i,m.pic).boss:c.name} is weaker now`]);return out;
  }
  const f=c.guard;delete c.guard;m.at=to;m.won=[to];
  if(c.kind==='boss'){
    const spare=came||m.i===last?0:early(m);if(spare){g.scrap+=spare;out.push([true,`+${spare} scrap for the turns you did not need`]);}
    g.maps=(g.maps??0)+1;
    // Behind the last one there is nothing more to take.
    if(m.i===last){g.won=true;delete g.map;return out;}
    g.battle=(m.i+1)*legs;g.best=Math.max(g.best,g.battle);delete g.map;return out;
  }
  gain(g,c);
  out.push([true,`${c.name} is yours`]);
  if(raidFrom(m,to))out.push([true,`No raid on ${m.cells[raidFrom(m,to).to].name}`]);
  return out;
}
function retreat(m,from){const d=steps(m,[from],i=>m.cells[i].own);return mine(m).filter(i=>i!==from).sort((a,b)=>d[a]-d[b])[0]??home(m);}
function fall(g,r){const m=g.map,c=m.cells[r.to];c.own=false;const {raid,hull,...f}=r.foe;c.guard={...f,level:level(f.level,.9)};(m.fell??=[]).push(r.to);if(m.at===r.to)m.at=retreat(m,r.to);}
// The enemy's turn, once the order is carried out. True when a raid meets
// your fleet and has to be fought. Called again after it.
export function enemyTurn(g){
  const m=realm(g);if(!m.due)return false;
  m.raids=m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own);
  for(const r of [...m.raids]){
    if(guarded(g,r.to)){m.aim={to:r.to,raid:true};return true;}
    m.raids=m.raids.filter(x=>x!==r);fall(g,r);m.news.push(`${m.cells[r.to].name} was raided and lost`);
  }
  m.due=false;m.left=Math.max(0,m.left-1);
  if(!m.left){m.raids=[];m.aim={to:boss(m),last:true};return true;}
  plan(g);
  return false;
}
// The boss has come. There is nowhere else to go.
export const cornered=m=>!!m?.aim?.last;
// Somebody attacks, and the battle can not be left for the map.
export const pressed=m=>!!(m?.aim?.raid||m?.aim?.last);
// Whoever goes to the boss before its time is paid for every turn that was left.
export const early=m=>Math.max(0,m.left-1)*pay({kind:'fight',n:m.i*legs+legs-1})*2;

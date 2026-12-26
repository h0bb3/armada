import {cards,enemyFleet} from './cards.js';
import {odds} from './combat.js';
import {legs,sector,sectorOf} from './career.js';
import * as R from './rules.js';

// The map of a sector: systems that touch each other, a home and a boss. An
// attack ends the turn, and then the enemy does what its arrow says. Moving
// between systems that are held is free. Every one of them weakens the boss. No
// pictures here, so that whole campaigns can be played in Node.
//   H home, never lost     B the boss: take it and the sector is won
//   f a battle: a ship and a module      e an elite: better cards, and it counts
//   for three                            y shipyard, t trader, ? unknown: nobody
//   guards them until the enemy takes them back
//   s the battle that waits first        . nothing, so the way goes around
// Every second row is moved half a system to the right. Nothing crosses, and
// what touches is next to each other. The maps grow with the sectors won here.
export const layouts=[
  {raids:0,rows:['.B.','fe','?fy','sf','.H.']},
  {raids:1,rows:['.B.','ef','t.f','ff','?fy','Hs']},
  {raids:1,fleets:2,rows:['.eB.','f.f','tf.?','.ff','?fy.','sH.']},
  {raids:1,fleets:2,rows:['.fB.','e.f','ft.f','f.?','f.fy','fs.','.H?.']},
  {raids:2,fleets:2,rows:['fBf.','e.f','f.tf','f?f','yf.f','.ff','?sH.']},
  {raids:2,fleets:3,rows:['.eB.','f.f','ft.f','.fe','?f.f','f.f','fyf?','.sf','.H..']}
];
export const kinds={H:'home',B:'boss',f:'fight',s:'fight',e:'elite',y:'yard',t:'trade','?':'event'};
export const isStop=c=>c.kind==='yard'||c.kind==='trade'||c.kind==='event';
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
  let p=0;for(const c of m.cells.filter(c=>c.guard&&c.kind!=='boss').sort((a,b)=>a.n-b.n||a.guard.of-b.guard.of)){c.guard.place??=p;if(++p===6)p++;}
}
export function makeMap(i,tier=0){
  // After the last one the large ones come again, in any order.
  const t=tier<layouts.length?tier:2+Math.floor(Math.random()*(layouts.length-2)),plan=layouts[t],flip=tier>0&&Math.random()<.5;
  const call=shuffled(names),cells=[];
  plan.rows.forEach((row,r)=>[...(flip?[...row].reverse().join(''):row)].forEach((k,c)=>{if(k!=='.')cells.push({r,c,kind:kinds[k],first:k==='s'});}));
  const m={i,plan:t,cells,calm:2,raids:[],aim:null,news:[]},home=cells.findIndex(c=>c.kind==='home'),boss=cells.findIndex(c=>c.kind==='boss'),far=steps(m,[home]);
  const fights=shuffled([1,2,3]),elites=shuffled([0,1]),next=l=>{l.push(l.shift());return l.at(-1);};
  cells.forEach((c,k)=>{
    c.name=c.kind==='home'?'Home':call[k];c.own=c.kind==='home';
    // The further from home, the later in the sector the enemy is taken from.
    const step=k===boss?legs-1:c.first||c.own?0:Math.min(legs-2,Math.max(1,Math.round(1+(legs-3)*(far[k]-1)/Math.max(1,far[boss]-2))));
    c.n=i*legs+step;
    if(c.kind==='boss')c.guard={n:c.n,kind:'boss',of:0};
    if(c.kind==='fight')c.guard={n:c.n,kind:'fight',of:c.first?0:next(fights)};
    if(c.kind==='elite')c.guard={n:c.n,kind:'elite',of:next(elites)};
    delete c.first;
  });
  placed(m);
  m.at=[home];
  return m;
}
// ---- the fleets -----------------------------------------------------------
// The board of the game is one of them, g.post. The first has the flagship.
const empty=()=>({flag:[],front:Array(R.seats.front).fill(null),back:Array(R.seats.back).fill(null),wings:Array(R.seats.wings).fill(null)});
const packed=g=>({flag:[...g.flag.modules],front:g.front,back:g.back,wings:g.wings});
export const fleets=g=>g.posts?.length??1;
export const now=g=>g.post??0;
export function take(g,f){
  if(!g.posts||f===g.post)return;
  g.posts[g.post]=packed(g);const p=g.posts[f];g.post=f;
  g.flag.modules=[...p.flag];Object.assign(g,{front:p.front,back:p.back,wings:p.wings});
}
const board=(g,f)=>f===now(g)?packed(g):g.posts[f];
// The game as it is with that fleet on the board.
export function view(g,f){const p=board(g,f);return f===now(g)?g:{...g,front:p.front,back:p.back,wings:p.wings,post:f,posts:g.posts.map((q,i)=>i===g.post?packed(g):q),flag:{...g.flag,modules:p.flag}};}
export const fleetOf=(g,f)=>R.fleet(view(g,f));
export const crew=(g,f)=>{const p=board(g,f);return [...p.front,...p.back,...p.wings].filter(Boolean).map(s=>R.card(g,s.id));};
// The ones that have something to fight with. The first always has its flagship.
export const manned=g=>[...Array(fleets(g)).keys()].filter(f=>!f||crew(g,f).length);
const typeOf=c=>cards[c.kind].type;
// One more fleet, with what lies in the hand and there is command for.
function another(g){
  g.posts??=[null];g.post??=0;g.flagAt=0;g.posts.push(empty());
  const was=g.post,f=g.posts.length-1;take(g,f);
  for(const c of R.hand(g).sort((a,b)=>b.level-a.level)){
    const seat=typeOf(c)!=='module'&&R.affordable(g,c.kind)&&R.firstSeat(g,c.kind);
    if(seat)R.place(g,c.id,seat.row,seat.i);
  }
  for(const c of R.hand(g))if(typeOf(c)==='module'){const s=R.all(g).find(s=>R.room(g,s,c.kind));if(s)R.fit(g,c.id,s);}
  take(g,was);R.settled(g);
}
// ---- the map of a game ----------------------------------------------------
export function realm(g){
  const i=sectorOf(g.battle);
  if(g.map?.i!==i){
    g.map=makeMap(i,g.maps??0);
    while(fleets(g)<(layouts[g.map.plan].fleets??1)){another(g);g.map.joined=fleets(g);}
    g.map.at=Array(fleets(g)).fill(g.map.at[0]);
    // The first battle of all needs no map.
    if(!g.battle)g.map.aim={to:g.map.cells.findIndex(c=>c.guard?.n===0)};
  }
  return g.map;
}
export const mine=m=>m.cells.flatMap((c,i)=>c.own?[i]:[]);
export const open=m=>m.cells.flatMap((c,i)=>!c.own&&near(m,i).some(k=>m.cells[k].own)?[i]:[]);
export const home=m=>m.cells.findIndex(c=>c.kind==='home');
export const boss=m=>m.cells.findIndex(c=>c.kind==='boss');
export const holds=(g,kind)=>g.map?.cells.filter(c=>c.own&&c.kind===kind).length??0;
// What a system pays after every battle, and every hour the game is closed.
export const pay=c=>c.kind==='home'?2:Math.max(1,Math.round(R.spoils(c.n,true)*.07));
export const income=g=>g.map?mine(g.map).reduce((n,i)=>n+pay(g.map.cells[i]),0):0;
// How strong the boss is: all of it with nothing held, and less for every system
// that is. An elite counts for three. A lost battle against it wears it down too.
const weight=c=>c.kind==='home'||c.kind==='boss'?0:c.kind==='elite'?3:1;
export const might=(m,more=[],less=[])=>{
  const all=m.cells.reduce((n,c)=>n+weight(c),0),held=m.cells.reduce((n,c,i)=>n+((c.own||more.includes(i))&&!less.includes(i)?weight(c):0),0);
  return (1-.4*held/all)*.92**(m.worn??0);
};
const whole=1.5; // the boss with nothing lost, against the one in cards.js
const level=(f,k)=>Math.max(.05,Math.round(100*(1+((1+.3*(f-1))*k-1)/.3))/100);
// Who guards a system. How strong they are is settled when it comes in reach,
// so what is done after that counts. Against a fleet that would walk over them
// they are stronger.
export function settle(g,i){
  const f=g.map.cells[i].guard;if(!f||f.level)return f;
  const base=enemyFleet(f.n,undefined,f).flag.level,them=fleetOf(g,0),whole=u=>u&&{...u,hurt:0};
  for(const row of ['front','back','wings'])them[row]=them[row].map(whole);
  const easy=l=>odds(them,enemyFleet(f.n,l,f),40)>R.reachAt(f.kind,f.n);
  let a=base,b=base;
  if(f.n>1&&easy(base)){
    while(b<200&&easy(b=b*1.3+.2))a=b;
    for(let k=0;k<4;k++){const m=(a+b)/2;if(easy(m))a=m;else b=m;}
  }
  f.level=Math.round(b*100)/100;
  return f;
}
export function guardOf(g,i){
  const f=settle(g,i);
  return f?.kind==='boss'?{...f,level:level(f.level,whole*might(g.map))}:f;
}
// ---- raids ----------------------------------------------------------------
// An arrow from a system of theirs to one of yours. It strikes after the next
// order. Whoever stands there defends it, and an empty system is lost.
export const raidOn=(m,i)=>m.raids.find(r=>r.to===i);
export const raidFrom=(m,i)=>m.raids.find(r=>r.from===i);
export const guards=(g,i)=>manned(g).filter(f=>g.map.at[f]===i);
const raider=(c)=>{const f={n:c.n%legs===legs-1?c.n-1:Math.max(1,c.n),kind:'fight',of:1+Math.floor(Math.random()*3),place:24+Math.floor(Math.random()*12)};return {...f,level:level(enemyFleet(f.n,undefined,f).flag.level,.8),hull:.8,plain:true,raid:true};};
function plan(g){
  const m=g.map,most=layouts[m.plan].raids||1;
  if(m.raids.length)return;
  if(m.calm-->0||mine(m).length<4)return;
  const ways=shuffled(mine(m).filter(i=>i!==home(m)).flatMap(to=>near(m,to).filter(k=>m.cells[k].guard&&!m.cells[k].own).map(from=>({from,to}))));
  // Rather where nobody stands, or where the player would miss it.
  const worth=w=>(guards(g,w.to).length?0:2)+(m.cells[w.to].kind!=='fight'?1:0)+Math.random()*2;
  for(const w of ways.sort((a,b)=>worth(b)-worth(a)))if(m.raids.length<most&&!m.raids.some(r=>r.to===w.to||r.from===w.from))m.raids.push({...w,foe:raider(m.cells[w.from])});
  m.calm=layouts[m.plan].raids>1?1:2;
}
// ---- orders ---------------------------------------------------------------
export const undecided=g=>!!g.battle&&!realm(g).aim;
export const target=g=>{const a=realm(g).aim;return a?a.raid?raidOn(g.map,a.to)?.foe:guardOf(g,a.to):null;};
export function aim(g,to){g.map.aim=to===null?null:{to};}
// To one of yours. That costs nothing. To wait for the enemy is to end the turn.
export function move(g,to){g.map.at[now(g)]=to;g.map.aim=null;}
export function wait(g){g.map.aim=null;g.map.due=true;}
// To a place nobody guards. It is yours, and what is there happens (way.js).
export function land(g,to){const m=g.map;move(g,to);m.due=true;const c=m.cells[to];m.won=[to];gain(g,c);if(c.used)return false;c.used=true;m.stop={cell:to,kind:c.kind};return true;}
// A trader who is held has new goods after some battles. That costs no order.
export const restock=3;
export const trades=c=>c.own&&c.kind==='trade'&&c.used&&!(c.wait>0);
export function trade(g,i){g.map.stop={cell:i,kind:'trade'};g.map.cells[i].wait=restock;}
function gain(g,c){
  c.own=true;
  if(!c.taken){c.taken=true;g.battle=Math.min(g.battle+1,(g.map.i+1)*legs-1);g.best=Math.max(g.best,g.battle);}
}
// What came of a battle. Gives what to say about it: [good, text].
export function fought(g,won){
  const m=g.map,{to,raid}=m.aim,c=m.cells[to],out=[];g.tries=won?0:g.tries+1;m.aim=null;
  for(const x of m.cells)if(x.wait)x.wait--;
  if(raid){
    const r=raidOn(m,to);m.raids=m.raids.filter(x=>x!==r);
    if(won){out.push([true,`${c.name} is safe`]);const f=m.cells[r.from].guard;if(f?.level){f.level=level(f.level,.9);out.push([true,`${m.cells[r.from].name} is weaker now`]);}}
    else{for(const f of guards(g,to))m.at[f]=retreat(m,to);fall(g,r);out.push([false,`${c.name} is lost`]);}
    return out;
  }
  m.due=true;
  if(!won){
    // Whoever beat you is damaged too. That way nobody is stuck.
    if(c.kind==='boss')m.worn=(m.worn??0)+1;else if(c.guard?.level)c.guard.level=level(c.guard.level,.88);
    out.push([null,`${c.name} still stands`],[true,`${c.kind==='boss'?sector(m.i).boss:c.name} is weaker now`]);return out;
  }
  const f=c.guard;delete c.guard;m.at[now(g)]=to;m.won=[to];
  if(c.kind==='boss'){g.battle=(m.i+1)*legs;g.best=Math.max(g.best,g.battle);g.maps=(g.maps??0)+1;delete g.map;return out;}
  gain(g,c);
  out.push([true,`${c.name} is yours`]);
  if(raidFrom(m,to))out.push([true,`No raid on ${m.cells[raidFrom(m,to).to].name}`]);
  return out;
}
function retreat(m,from){const d=steps(m,[from],i=>m.cells[i].own);return mine(m).filter(i=>i!==from).sort((a,b)=>d[a]-d[b])[0]??home(m);}
function fall(g,r){const m=g.map,c=m.cells[r.to];c.own=false;const {raid,hull,...f}=r.foe;c.guard={...f,level:level(f.level,.9)};(m.fell??=[]).push(r.to);for(const f of m.at.keys())if(m.at[f]===r.to)m.at[f]=retreat(m,r.to);}
// The enemy's turn, once the order is carried out. True when a raid meets one of
// your fleets and has to be fought. Called again after it.
export function enemyTurn(g){
  const m=realm(g);if(!m.due)return false;
  m.raids=m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own);
  for(const r of [...m.raids]){
    const here=guards(g,r.to);
    if(here.length){if(!here.includes(now(g)))take(g,here[0]);m.aim={to:r.to,raid:true};return true;}
    m.raids=m.raids.filter(x=>x!==r);fall(g,r);m.news.push(`${m.cells[r.to].name} was raided and lost`);
  }
  m.due=false;plan(g);
  return false;
}

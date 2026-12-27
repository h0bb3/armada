// What answers each type of enemy fleet (threats in src/fleet/threat.js): how
// much one more card of a kind raises the win chance against it, and in brackets
// how much more than against all the others. The weak lists are made from this.
//   node tools/threats.mjs [battles a place]
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {threatOf,threats} from '../src/fleet/threat.js';
import {enemyFleet,cards,suits} from '../src/fleet/cards.js';
import {odds} from '../src/fleet/combat.js';
const mod=kind=>({kind,level:5}),ship=(kind,slot,...m)=>({kind,level:5,slot,modules:m.map(mod)});
const base=()=>({family:0,hull:1,flag:{kind:'flagship',level:5,modules:[mod('rail')]},front:[ship('cruiser',1,'armour'),ship('cruiser',2,'shield'),ship('destroyer',0)],back:[ship('cruiser',0,'rail'),ship('destroyer',1)],wings:[ship('fighters',0)]});
const more={bombers:f=>f.wings.push(ship('bombers',1)),fighters:f=>f.wings.push(ship('fighters',1)),battleship:f=>f.back.push(ship('battleship',2)),medic:f=>f.back.push(ship('medic',2))};
for(const k in cards)if(cards[k].type==='module'&&k!=='brain')more[k]=f=>{
  if(suits(k,'cruiser'))for(const s of [f.front[0],f.back[0]])s.modules.push(mod(k));else (suits(k,'fighters')?f.wings[0]:f.wings[1]).modules.push(mod(k));
  if(suits(k,'flagship'))f.flag.modules.push(mod(k));
};
const foes=[];for(let i=0;i<6;i++)for(const [kind,l] of [['fight',[1,2,3]],['elite',[0,1]],['boss',[0]]])for(const of of l)foes.push({n:i*7+(kind==='boss'?6:3),kind,of});
if(isMainThread){
  const threads=+(process.env.THREADS??12),all=(await Promise.all(Array.from({length:threads},(_,t)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{t,threads,n:+(process.argv[2]??160)}}).on('message',ok).on('error',no))))).flat();
  const mean=l=>l.reduce((a,b)=>a+b,0)/l.length,pc=x=>Math.round(100*x);
  for(const t in threats){
    const mine=all.filter(x=>x.t===t),rest=all.filter(x=>x.t!==t);if(!mine.length){console.log(t.padEnd(9),'does not appear');continue;}
    const l=Object.keys(more).map(k=>{const a=mean(mine.map(x=>x.gain[k]));return [k,a,a-mean(rest.map(x=>x.gain[k]))];}).sort((a,b)=>b[2]-a[2]),say=([k,a,d])=>`${k} ${pc(a)} (${d<0?'':'+'}${pc(d)})`;
    console.log(t.padEnd(9),`${mine.length} fleets `,l.slice(0,7).map(say).join(' '),' | said:',l.filter(x=>threats[t].weak.includes(x[0])).map(say).join(' '));
  }
}else{
  const {t,threads,n}=workerData;
  parentPort.postMessage(foes.filter((_,i)=>i%threads===t).map(f=>{
    let a=.2,b=40;for(let k=0;k<11;k++){const m=Math.sqrt(a*b);odds(base(),enemyFleet(f.n,m,f),n/2)>.4?a=m:b=m;}
    const foe=enemyFleet(f.n,a,f),with_=(...l)=>{const x=base();for(const k of l)more[k](x);return odds(x,foe,n);},own=with_(),bombs=with_('bombers');
    return {t:threatOf(f).key,gain:Object.fromEntries(Object.keys(more).map(k=>[k,k==='busters'?with_('bombers',k)-bombs:with_(k)-own]))};
  }));
}

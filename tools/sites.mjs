// What every ground and every task of src/fleet/sites.js does to a battle.
//   node tools/sites.mjs [fleets]        THREADS=8 ONLY=belt,hold  WRITE=1 for even
// even  how much stronger (or weaker) the enemy has to be there for an even fight,
//       against the same two fleets in open space. Written into sites.js.
// gain  what one more of a kind is worth there: how much stronger an enemy the same
//       fleet then beats, in percent, and in brackets how much more that is than in
//       open space. The words Bring are the ones with the most in brackets, of those
//       that are worth something at all.
// A convoy is fought with the toughest ships in front of the freighter. PLAIN=1 leaves
// them where they stand in any other battle, which shows what the places are worth.
import {readFileSync,writeFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {cards,enemyFleet,suits,foes} from '../src/fleet/cards.js';
import {grounds,tasks} from '../src/fleet/sites.js';
import {odds} from '../src/fleet/combat.js';
const threads=+(process.env.THREADS??8),fleets=+(process.argv[2]??24),only=process.env.ONLY?.split(','),sites=[{},...[...Object.keys(grounds).map(ground=>({ground})),...Object.keys(tasks).map(task=>({task}))].filter(s=>!only||only.includes(s.ground??s.task))];
const dice=s=>()=>(s=s*16807%2147483647)/2147483647;
const mods=Object.keys(cards).filter(k=>cards[k].type==='module'&&!['brain','hangar','packlink','pathfinder'].includes(k)),level=4;
const ship=(kind,...m)=>({kind,level,hurt:0,modules:m.map(kind=>({kind,level}))});
// A fleet somebody could have in the second act, no two alike.
function mine(rng){
  const pick=l=>l[Math.floor(rng()*l.length)],load=k=>ship(k,...Array.from({length:rng()<.7?1:0},()=>pick(mods.filter(m=>suits(m,k)&&suits(m,'cruiser')))));
  const front=[load(pick(['battleship','cruiser'])),load('cruiser'),load(pick(['cruiser','destroyer']))].slice(0,2+(rng()<.6)),back=[load('cruiser'),ship(pick(['medic','destroyer']))];
  return {family:0,hull:1.15,flag:ship('flagship',pick(['shield','armour','rail','torpedo'])),front:front.map((x,i)=>({...x,slot:[1,2,0][i]})),back:back.map((x,i)=>({...x,slot:i})),wings:rng()<.6?[{...ship(rng()<.5?'fighters':'bombers'),slot:0}]:[]};
}
const at=x=>1+(Math.exp(x)-1)/.3;
const even=(m,f)=>{let a=-1.4,b=2.6;for(let i=0;i<8;i++){const x=(a+b)/2;if(odds(m,f(at(x)),i<4?16:60)>.5)a=x;else b=x;}return (a+b)/2;};
// What one more is worth, read off the chance in the even fight and how fast it falls
// with a stronger enemy. The luck is the same in all of them.
const slope=(m,f,x)=>Math.max(.8,(odds(m,f(at(x-.12)),60)-odds(m,f(at(x+.12)),60))/.24);
const more=[...mods,'fighters','bombers','medic','cruiser','destroyer'];
const add=(m,k)=>{const n=structuredClone(m);
  if(cards[k].type==='wing')n.wings.push({...ship(k),slot:n.wings.length});
  else if(cards[k].type==='ship'){if(n.back.some(b=>b.slot===2))for(const b of n.back)b.slot--;n.back.push({...ship(k),slot:2});}
  else if(!suits(k,'cruiser')){const w=n.wings.find(w=>suits(k,w.kind));if(!w)return null;w.modules.push({kind:k,level});}
  else (k==='longshot'||!suits(k,'flagship')?n.back[0]:k==='engines'||k==='armour'||k==='repair'||k==='shield'?n.front[0]:n.back[0]).modules.push({kind:k,level});
  return n;};
if(isMainThread){
  const got=(await Promise.all(Array.from({length:threads},(_,k)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{argv:[String(fleets)],workerData:{k}}).on('message',ok).on('error',no))))).flat();
  const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;let text=readFileSync('src/fleet/sites.js','utf8');
  sites.forEach((s,i)=>{
    const l=got.map(x=>x[i]),open=got.map(x=>x[0]),key=s.ground??s.task??'open',d=l.map((x,j)=>x.even-open[j].even),k=Math.exp(mean(d));
    const list=more.flatMap(m=>{const p=l.map((x,j)=>[x.gain[m],open[j].gain[m]]).filter(([a,b])=>a!==undefined&&b!==undefined);return p.length>3?[[m,100*mean(p.map(x=>x[0])),100*mean(p.map(x=>x[0]-x[1]))]]:[];}),say=l=>l.map(([m,a,b])=>`${m} ${a.toFixed(0)} (${b>0?'+':''}${b.toFixed(0)})`).join('  ');
    console.log(`${key.padEnd(7)} even ${k.toFixed(2)}  ±${(100*Math.sqrt(mean(d.map(x=>(x-mean(d))**2))/d.length)).toFixed(0)}%  spread ${(100*Math.sqrt(mean(d.map(x=>(x-mean(d))**2)))).toFixed(0)}%\n  most ${say([...list].sort((a,b)=>b[1]-a[1]).slice(0,8))}\n  more ${say([...list].sort((a,b)=>b[2]-a[2]).slice(0,9))}\n  less ${say([...list].sort((a,b)=>a[2]-b[2]).slice(0,5))}`);
    if(i&&process.env.WRITE)text=text.replace(new RegExp(`(  ${key}:\\{[\\s\\S]*?even:)[\\d.]+`),(_,a)=>a+k.toFixed(2));
  });
  if(process.env.WRITE)writeFileSync('src/fleet/sites.js',text);
}else{
  const out=[];
  for(let i=workerData.k;i<fleets;i+=threads){
    const rng=dice(1000+i*7919);for(let k=0;k<5;k++)rng();
    const field=mine(rng),guard={...field,front:field.front.map((x,i)=>({...x,slot:[2,3,1][i]})),back:field.back.map((x,i)=>({...x,slot:[2,1][i]}))},pic=2+Math.floor(rng()*(foes.length-2)),of=1+Math.floor(rng()*(foes[pic].fights.length-1)),n=14;
    out.push(sites.map(s=>{const m=s.task==='escort'&&!process.env.PLAIN?guard:field,f=l=>enemyFleet(n,l,{kind:'fight',of,pic,...s}),is=even(m,f),e=f(at(is)),p=odds(m,e,60),by=slope(m,f,is);
      return {even:is,gain:Object.fromEntries(more.flatMap(k=>{const x=add(m,k);return x?[[k,(odds(x,e,60)-p)/by]]:[];}))};}));
  }
  parentPort.postMessage(out);
}

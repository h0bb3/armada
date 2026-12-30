// Measures how good the ships of every enemy fleet must be for an even fight
// against a plain fleet of the same time in the game, and writes it into
// src/fleet/cards.js as the power of that fleet.
//   node tools/foes.mjs          every fleet
//   NEW=1 node tools/foes.mjs    only those that have no power yet (0)
import {readFileSync,writeFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {odds} from '../src/fleet/combat.js';
import {foes} from '../src/fleet/cards.js';
import {deeds} from '../src/fleet/bosses.js';
const ship=t=>{const [kind,...m]=t.split('+');return {kind,level:1,modules:m.map(kind=>({kind,level:1}))};};
const line=(text,family=0,late='')=>{const [f,b,w,m]=text.split('/').map(t=>t.trim().split(' ').filter(Boolean).map(ship));
  let i=0;late.split('/').forEach((t,k)=>{for(const u of t.trim().split(' ').filter(Boolean).map(ship))[f,b][k].push({...u,from:deeds.tide.from+deeds.tide.every*i++});});
  return {family,hull:1,name:'',light:'#fff',front:f,back:b??[],wings:w??[],flag:{kind:'flagship',level:1,modules:(m??[]).map(({kind})=>({kind,level:1}))}};};
// Two of each time: guns and armour, or shields and wings.
const plain=[
  ['cruiser+rail destroyer+armour / destroyer / / shield','cruiser+shield / destroyer+torpedo / fighters / ion'],
  ['cruiser+armour+rail battleship+shield+rail / cruiser+torpedo destroyer / / shield armour','battleship+armour+shield / cruiser+ion+loader medic / fighters bombers / shield'],
  ['cruiser+armour battleship+shield+rail+loader cruiser+armour / cruiser+torpedo+rail medic / / shield armour','battleship+armour+shield+ion cruiser+shield+rail / cruiser+ion+hangar medic / fighters bombers / shield repair'],
  ['cruiser+armour+rail battleship+shield+rail+loader battleship+armour+repair / cruiser+torpedo+rail medic+shield / / shield armour','battleship+armour+shield+ion battleship+shield+arc+rail / cruiser+ion+hangar medic+shield / fighters bombers / shield repair']
].map(l=>l.map(t=>line(t)));
// Which act each sector is in (career.js), and the last two share a time.
const time=[0,0,2,3,3,3,0,2,3,3];
// Every fleet but the first of the two, which is always beaten. A minute or two.
const list=foes.flatMap((s,i)=>[...s.fights,...s.elites,s.boss].filter(f=>(time[i]||f!==s.fights[0])&&(!process.env.NEW||!f.power)).map(f=>({i,line:f.line,family:f.family,late:f.late})));
if(isMainThread){
  const threads=Math.min(list.length,+(process.env.THREADS??12));
  const got=await Promise.all(Array.from({length:threads},(_,k)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{k,threads}}).on('message',ok).on('error',no))));
  let text=readFileSync('src/fleet/cards.js','utf8');
  for(const {n,p} of got.flat().sort((a,b)=>a.n-b.n)){
    const {i,line}=list[n],from=`'${line}',`,k=text.indexOf(from)+from.length,was=parseFloat(text.slice(k));
    text=text.slice(0,k)+text.slice(k).replace(/^[\d.]+/,p);console.log(i+1,was,'->',p,line);
  }
  writeFileSync('src/fleet/cards.js',text);
}else{
  const {k,threads}=workerData;
  parentPort.postMessage(list.map((f,n)=>({f,n})).filter(({n})=>n%threads===k).map(({f,n})=>{
    const against=plain[time[f.i]],at=(p,runs)=>{const level=1+(p-1)/.3,e=line(f.line,f.family,f.late);for(const u of [e.flag,...e.front,...e.back,...e.wings]){u.level=level;for(const m of u.modules)m.level=level;}
      return against.reduce((n,a)=>n+odds(a,e,runs),0)/against.length;};
    // Few battles tell where to look, many where it is.
    let a=.3,b=4;for(let k=0;k<4;k++){const m=(a+b)/2;if(at(m,100)>.5)a=m;else b=m;}
    a-=.08;b+=.08;for(let k=0;k<6;k++){const m=(a+b)/2;if(at(m,400)>.5)a=m;else b=m;}
    return {n,p:Math.round(50*(a+b))/100};
  }));
}

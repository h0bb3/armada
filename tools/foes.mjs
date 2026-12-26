// Measures how good the ships of every enemy fleet must be for an even fight
// against a plain fleet of the same time in the game, and writes it into
// src/fleet/cards.js as the power of that fleet.
//   node tools/foes.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {odds} from '../src/fleet/combat.js';
import {foes} from '../src/fleet/cards.js';
const ship=t=>{const [kind,...m]=t.split('+');return {kind,level:1,modules:m.map(kind=>({kind,level:1}))};};
const line=(text,family=0)=>{const [f,b,w,m]=text.split('/').map(t=>t.trim().split(' ').filter(Boolean).map(ship));
  return {family,hull:1,name:'',light:'#fff',front:f,back:b??[],wings:w??[],flag:{kind:'flagship',level:1,modules:(m??[]).map(({kind})=>({kind,level:1}))}};};
// Two of each time: guns and armour, or shields and wings.
const plain=[
  ['cruiser+rail destroyer+armour / destroyer / / shield','cruiser+shield / destroyer+torpedo / fighters / ion'],
  ['cruiser+armour+rail battleship+shield+rail / cruiser+torpedo destroyer / / shield armour','battleship+armour+shield / cruiser+ion+loader medic / fighters bombers / shield'],
  ['cruiser+armour battleship+shield+rail+loader cruiser+armour / cruiser+torpedo+rail medic / / shield armour','battleship+armour+shield+ion cruiser+shield+rail / cruiser+ion+hangar medic / fighters bombers / shield repair'],
  ['cruiser+armour+rail battleship+shield+rail+loader battleship+armour+repair / cruiser+torpedo+rail medic+shield / / shield armour','battleship+armour+shield+ion battleship+shield+arc+rail / cruiser+ion+hangar medic+shield / fighters bombers / shield repair']
].map(l=>l.map(t=>line(t)));
// Every sector in a thread of its own.
if(isMainThread){
  const got=await Promise.all(foes.map((_,i)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:i}).on('message',ok).on('error',no))));
  let text=readFileSync('src/fleet/cards.js','utf8');
  for(const {i,p,line} of got.flat()){
    const from=`'${line}',`,k=text.indexOf(from)+from.length,was=parseFloat(text.slice(k));
    text=text.slice(0,k)+text.slice(k).replace(/^[\d.]+/,p);console.log(i+1,was,'->',p,line);
  }
  writeFileSync('src/fleet/cards.js',text);
}else{
  const i=workerData,s=foes[i],against=plain[Math.min(i,plain.length-1)],out=[];
  for(const f of [...s.fights,...s.elites,s.boss]){
    if(!i&&f===s.fights[0])continue; // the first battle is always won
    const at=p=>{const level=1+(p-1)/.3,e=line(f.line,f.family);for(const u of [e.flag,...e.front,...e.back,...e.wings]){u.level=level;for(const m of u.modules)m.level=level;}
      return against.reduce((n,a)=>n+odds(a,e,150),0)/against.length;};
    let a=.3,b=4;for(let k=0;k<13;k++){const m=(a+b)/2;if(at(m)>.5)a=m;else b=m;}
    out.push({i,p:Math.round(50*(a+b))/100,line:f.line});
  }
  parentPort.postMessage(out);
}

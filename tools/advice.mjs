// What an order in a boss's advice does to one hand after another. "Keep your big ships
// behind something cheap" took a new player from 86 to 76 %, so the advice was turned
// into facts. This follows the old orders with hands of games that were kept, set up by
// Auto with its modules, in open space, against the boss at a level where they win about
// two of three. The battles that choose the level are not those that are counted.
//   DUMP=/tmp/a.json node tools/campaign.mjs 48 smart 4
//   node tools/advice.mjs /tmp/a.json [hands per boss] [battles]     about a minute
//   worse   hands where the first swap one would try loses at least two points
//   all     hands where every such swap does
//   better  hands where the best of them gains at least two points
//   mean    what the first swap does, in points
// These are counts of some hands of a simulated player, no odds for a real one. A
// hand that wins less than 30 % or more than 90 % at the level found for it is left out
// and told. A swap is judged by the hull and the guns alone, not by who covers whom.
import {readFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {cards,enemyFleet,lowest} from '../src/fleet/cards.js';
import {bosses} from '../src/fleet/bosses.js';
import {muster,wins} from '../src/fleet/combat.js';
import * as R from '../src/fleet/rules.js';
import {actOf} from '../src/fleet/career.js';
const acts=[0,0,1,1,2,3,0,1,2,3],asks={hammer:'big ships behind smaller ones',flash:'best guns in the back row',axe:'damaged ships at home'};
if(isMainThread){
  const l=JSON.parse(readFileSync(process.argv[2])),many=+(process.argv[3]??42),runs=+(process.argv[4]??400),threads=+(process.env.THREADS??10),jobs=[];
  for(const [pic,b] of bosses.entries())for(const key of b.acts.map(d=>d.key).filter(k=>asks[k])){
    const of=l.filter(s=>actOf(s.g.battle)===acts[pic]&&s.g.battle%7>2);for(let i=0;i<many;i++)jobs.push({pic,key,i,g:of[Math.floor((i+.5)*of.length/many)].g});}
  const got=(await Promise.all(Array.from({length:threads},(_,k)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{runs,jobs:jobs.filter((_,i)=>i%threads===k)}}).on('message',ok).on('error',no))))).flat();
  const least=runs*.02;
  for(const [pic,b] of bosses.entries())for(const {key} of b.acts.filter(d=>asks[d.key])){
    const all=got.filter(x=>x.pic===pic&&x.key===key),open=all.filter(x=>x.had>=.3*runs&&x.had<=.9*runs),t=open.filter(x=>x.won.length),n=f=>`${t.filter(f).length} (${Math.round(100*t.filter(f).length/t.length)}%)`.padStart(9);
    console.log(`${b.key.padEnd(12)} ${asks[key].padEnd(30)} ${String(t.length).padStart(3)} hands  worse ${n(x=>x.won[0]-x.had<=-least)}  all ${n(x=>Math.max(...x.won)-x.had<=-least)}  better ${n(x=>Math.max(...x.won)-x.had>=least)}  mean ${(100*t.reduce((s,x)=>s+(x.won[0]-x.had)/runs,0)/t.length).toFixed(1)}   left out: ${all.length-open.length} not open, ${open.length-t.length} with nothing to swap`);
  }
}else{
  const {runs,jobs}=workerData,out=[];
  for(const {pic,key,i,g:kept} of jobs){
    const g=structuredClone(kept);R.mend(g);
    // For the axe two ships of the hand come hurt, as after a battle that nobody mended.
    const hurt=key==='axe'?g.hand.map(id=>R.card(g,id)).filter(c=>cards[c.kind].type==='ship').slice(i%2,i%2+2):[];hurt.forEach((c,k)=>{c.hurt=[.35,.55][k];});
    R.auto(g,true,false);const f=R.fleet(g),at=level=>enemyFleet(acts[pic]*7+6,level,{kind:'boss',of:0,pic});
    let a=lowest,b=25;for(let k=0;k<10;k++){const x=(a+b)/2;if(wins(f,at(x),5000,5060)>39)a=x;else b=x;}
    const e=at((a+b)/2),count=x=>wins(x,e,0,runs),fleets=[];
    const swaps=of=>f.front.flatMap((s,i)=>f.back.map((t,k)=>s&&t&&of(s,'front')>of(t,'back')?[of(s,'front')/Math.max(.01,of(t,'back')),i,k]:null)).filter(Boolean).sort((a,b)=>b[0]-a[0])
      .map(([,i,k])=>{const x={...f,front:[...f.front],back:[...f.back]};[x.front[i],x.back[k]]=[{...f.back[k],slot:i},{...f.front[i],slot:k}];return x;});
    // As they stand in the battle, with what they carry: the hull they have, and all their guns.
    const units=muster(f,0),of=(s,row)=>units.find(u=>u.row===row&&u.n===s.slot);
    if(key==='hammer')fleets.push(...swaps((s,row)=>of(s,row).hp));
    if(key==='flash')fleets.push(...swaps((s,row)=>of(s,row).arms.reduce((n,w)=>n+(w.dmg??0)/(w.every||1),0)));
    // Auto sets up the hand again without them.
    if(key==='axe'&&hurt.some(c=>R.all(g).some(s=>s.id===c.id))){const h=structuredClone(g);R.clearBoard(h);h.hand=h.hand.filter(id=>!hurt.some(c=>c.id===id));R.auto(h,true,false);fleets.push(R.fleet(h));}
    out.push({pic,key,had:count(f),won:fleets.map(count)});
  }
  parentPort.postMessage(out);
}

// What a boss's advice is worth to one hand. A rule can be right on the whole and wrong
// for the fleet on the board: "Keep your big ships behind something cheap" took a new
// player from 86 to 76 %. This does what a sentence asks for with many real hands,
// against each boss at a level where the battle is open, with the same luck.
//   DUMP=/tmp/a.json node tools/campaign.mjs 24 smart 4
//   node tools/advice.mjs /tmp/a.json [hands per boss] [bosses, as 0,7,9] [what, as places]
// Ten hands for every boss take a minute, and 40 for the places of three of them.
//   lower  so often the first thing one would try makes the chance at least 2 points worse
//   none   so often every way to do it does
//   mean   what the first thing one would try does to the chance, in points
import {readFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {cards,enemyFleet,suits} from '../src/fleet/cards.js';
import {bosses} from '../src/fleet/bosses.js';
import {odds,muster} from '../src/fleet/combat.js';
import * as R from '../src/fleet/rules.js';
import {actOf} from '../src/fleet/career.js';
const acts=[0,0,1,1,2,3,0,1,2,3],runs=100;
if(isMainThread){
  const l=JSON.parse(readFileSync(process.argv[2])),many=+(process.argv[3]??30),threads=+(process.env.THREADS??10),only=process.argv[4]?.split(',').map(Number),jobs=[];
  for(let pic=0;pic<bosses.length;pic++){if(only&&!only.includes(pic))continue;const of=l.filter(s=>actOf(s.g.battle)===acts[pic]&&s.g.battle%7>2);for(let i=0;i<many;i++)jobs.push({pic,g:of[Math.floor((i+.5)*of.length/many)].g});}
  const got=(await Promise.all(Array.from({length:threads},(_,k)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{jobs:jobs.filter((_,i)=>i%threads===k),what:process.argv[5]}}).on('message',ok).on('error',no))))).flat();
  const pc=x=>`${Math.round(100*x)}%`.padStart(4);
  for(let pic=0;pic<bosses.length;pic++){
    const mine=got.filter(x=>x.pic===pic);if(!mine.length)continue;console.log(`${bosses[pic].key}, ${mine.length} hands`);
    for(const say of new Set(mine.flatMap(x=>x.tried.map(t=>t.say)))){
      const t=mine.flatMap(x=>x.tried.filter(t=>t.say===say)),share=f=>t.filter(f).length/t.length;
      console.log(`  ${say.padEnd(34)} ${String(t.length).padStart(3)} hands  lower ${pc(share(x=>x.d[0]<=-.02))}  none ${pc(share(x=>Math.max(...x.d)<=-.02))}  mean ${(100*t.reduce((n,x)=>n+x.d[0],0)/t.length).toFixed(1)}`);
    }
  }
}else{
  const out=[];
  const {jobs,what}=workerData;
  for(const [k,{pic,g}] of jobs.entries()){
    R.mend(g);R.auto(g,true);
    // For the axe two of the ships come hurt, as after a battle that nobody mended.
    if(bosses[pic].acts.some(d=>d.key==='axe'))R.all(g).filter(s=>cards[R.card(g,s.id).kind].type==='ship').slice(k%2,k%2+2).forEach((s,i)=>{R.card(g,s.id).hurt=[.35,.55][i];});
    const f=R.fleet(g),n=acts[pic]*7+6,at=x=>enemyFleet(n,Math.max(.05,1+(Math.exp(x)-1)/.3),{kind:'boss',of:0,pic});
    // A little on the good side, as when a player attacks.
    let a=-1.5,b=5;for(let i=0;i<9;i++){const x=(a+b)/2;if(odds(f,at(x),40)>.65)a=x;else b=x;}
    const e=at((a+b)/2),had=odds(f,e,runs),tried=[],hull=s=>muster({...f,front:[s],back:[],wings:[]},0).find(u=>u.row==='front').max,guns=s=>(cards[s.kind].dmg??0)*(1+s.modules.filter(m=>cards[m.kind].weapon).length)*(1+.3*(s.level-1));
    const test=(say,l)=>{if(l.length)tried.push({say,d:l.map(x=>odds(x,e,runs)-had)});};
    const cross=(i,k)=>{const x={...f,front:[...f.front],back:[...f.back]};[x.front[i],x.back[k]]=[{...f.back[k],slot:i},{...f.front[i],slot:k}];return x;};
    // Every ship of the front row for one of the back row that has less of it, the most for the least first.
    const pairs=of=>f.front.flatMap((s,i)=>f.back.map((t,k)=>s&&t&&of(s)>of(t)*1.05?[of(s)/Math.max(.01,of(t)),i,k]:null)).filter(Boolean).sort((a,b)=>b[0]-a[0]).map(([,i,k])=>cross(i,k));
    const keys=bosses[pic].acts.map(d=>d.key);
    if(keys.includes('hammer'))test('big ships behind something cheap',pairs(hull));
    if(keys.includes('flash'))test('best guns in the back row',pairs(guns));
    if(keys.includes('axe')){const whole=s=>s&&(s.hurt??0)<.25?s:null,x={...f,front:f.front.map(whole),back:f.back.map(whole)};if([...f.front,...f.back].some(s=>s&&!whole(s))){test('damaged ships at home',[x]);const well=s=>s&&{...s,hurt:0};test('damaged ships mended first',[{...f,front:f.front.map(well),back:f.back.map(well)}]);}}
    if(what==='places'){out.push({pic,had,tried});continue;}
    // A module more: on the flagship, or on every ship in turn. On a full one the last makes room.
    const wear=(s,kind)=>({...s,modules:[...s.modules.slice(0,Math.max(0,(s.kind==='flagship'?R.flagSlots(g):cards[s.kind].slots??0)-1)),{kind,level:Math.max(1,Math.round(g.flag.level*.7))}]});
    const flag=kind=>[{...f,flag:wear(f.flag,kind)}],ships=kind=>['front','back','wings'].flatMap(row=>f[row].map((s,i)=>s&&suits(kind,s.kind)&&(cards[s.kind].slots??0)?{...f,[row]:f[row].map((x,k)=>k===i?wear(x,kind):x)}:null)).filter(Boolean);
    if(keys.includes('core'))test('thrusters on the flagship',flag('engines'));
    for(const k of new Set([...bosses[pic].weak,...(keys.includes('brood')?['flak','fighters']:[])])){
      if(cards[k].type==='module')test(`${k} on a ship`,[...(suits(k,'flagship')?flag(k):[]),...ships(k)]);
      // A card of that kind in the hand for each of the others, and Auto sets them up.
      else test(`${k} in the hand`,g.hand.map(id=>{const h=structuredClone(g),c=R.card(h,id);if(c.kind===k)return null;R.clearBoard(h);const l=c.level;Object.assign(c,{kind:k,level:l,hurt:0,modules:[]});R.auto(h,true);return R.fleet(h);}).filter(Boolean));
    }
    out.push({pic,had,tried});
  }
  parentPort.postMessage(out);
}

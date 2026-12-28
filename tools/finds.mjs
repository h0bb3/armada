// How much stronger an enemy the same fleet beats with one thing more: a module,
// a doctrine, or a ship in the place of another that costs as much. In percent,
// against several enemies.
//   node tools/finds.mjs [level]
import * as R from '../src/fleet/rules.js';
import {fight,dice} from '../src/fleet/combat.js';
import {cards,enemyFleet,suits} from '../src/fleet/cards.js';
import {doctrines} from '../src/fleet/combos.js';
const level=+(process.argv[2]??4),mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
const s=(kind,modules=[])=>({kind,level,modules:modules.map(kind=>({kind,level}))}),foes=[4,8,9,11,16,18,22,24].map(n=>[n]);
const base=(o={})=>({...R.me,combos:true,hull:1.1,doctrines:o.laws??[],flag:s('flagship',['armour',...(o.flag??[])]),
  front:[s('cruiser',['rail']),s(o.mid??'cruiser',o.front??['armour']),s(o.big??'battleship',['rail',...(o.on??[])])],back:[s('destroyer',['ion']),s('cruiser',['torpedo',...(o.back??[])])],wings:[s('bombers'),s(o.wing??'fighters')]});
const even=(f,n)=>{let a=.2,b=40;for(let i=0;i<11;i++){const m=Math.sqrt(a*b);let w=0;for(let k=0;k<40;k++)w+=fight(f,enemyFleet(n,m),{rng:dice(k)}).winner===0;if(w>20)a=m;else b=m;}return 1+.3*(Math.sqrt(a*b)-1);};
const plain=foes.map(([n])=>even(base(),n)),gain=o=>{const l=foes.map(([n],i)=>100*(even(base(o),n)/plain[i]-1));return [mean(l),l];};
const line=(k,o)=>{const [m,l]=gain(o);console.log(k.padEnd(22),m.toFixed(1).padStart(6),'  ',l.map(x=>x.toFixed(0).padStart(4)).join(''));};
console.log('against',foes.join(' '));
for(const k of Object.keys(doctrines))line(`doctrine ${k}`,{laws:[k]});
for(const k of Object.keys(cards))if(cards[k].type==='module'&&suits(k,'flagship')&&!['brain'].includes(k))line(k,{flag:[k]});
line("carrier for cruiser",{mid:"carrier"});
for(const k of ['plating','armour','shield','repair'])line(`${k} on the front`,{front:['armour',k]});
line('carrier for battleship',{big:'carrier'});line('cruiser for battleship',{big:'cruiser'});

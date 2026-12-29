// How much stronger an enemy the same fleet beats with one thing more: a module,
// a doctrine, or a ship in the place of another that costs as much. In percent,
// against several enemies.
//   node tools/finds.mjs [level] [names]   names: only these, with commas between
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
const only=process.argv[3]?.split(',');
const line=(k,o)=>{if(only&&!only.some(x=>k.split(' ').includes(x)))return;const [m,l]=gain(o);console.log(k.padEnd(22),m.toFixed(1).padStart(6),'  ',l.map(x=>x.toFixed(0).padStart(4)).join(''));};
console.log('against',foes.join(' '));
for(const k of Object.keys(doctrines))line(`doctrine ${k}`,{laws:[k]});
for(const k of Object.keys(cards))if(cards[k].type==='module'&&suits(k,'flagship')&&!['brain'].includes(k))line(k,{flag:[k]});
line("carrier for cruiser",{mid:"carrier"});
for(const k of ['plating','armour','shield','repair','reflector','control'])line(`${k} on the front`,{front:['armour',k]});
// What only goes on some ships, beside the others that go there, in a deck made for it.
const pack=(...on)=>({...R.me,combos:true,hull:1.1,doctrines:[],flag:s('flagship',['armour']),front:[s('destroyer',on),s('destroyer',['rail']),s('cruiser',['armour'])],back:[s('destroyer',['ion']),s('destroyer')],wings:[]});
const winged=(...on)=>({...R.me,combos:true,hull:1.1,doctrines:[],flag:s('flagship',['armour']),front:[s('cruiser',['rail']),s('battleship',['armour'])],back:[s('cruiser',['hangar'])],wings:[s('fighters',on),s('bombers')]});
for(const [what,f,on] of [['on a destroyer of four',pack,['packlink','engines','rail','loader','armour','torpedo']],['on fighters with bombers',winged,['pathfinder','seekers','decoys','engines','loader']]]){
  if(only&&!only.includes('hosts'))continue;const none=foes.map(([n])=>even(f(),n));for(const k of on){const l=foes.map(([n],i)=>100*(even(f(k),n)/none[i]-1));console.log(`${k} ${what}`.padEnd(38),mean(l).toFixed(1).padStart(6));}}
// The doctrines of the tech tree, each in a deck built for it, beside others there.
const own={wolves:pack('packlink'),wave:winged('pathfinder'),
  static:base({flag:['ion'],front:['ion'],back:['arc']}),bulwark:base({flag:['shield'],front:['shield'],on:['shield'],back:['shield']}),
  bombard:base({flag:['torpedo'],on:['driver'],wing:'bombers'}),haul:{...base({flag:['repair'],front:['armour']}),back:[s('medic',['armour']),s('cruiser',['repair'])]}};
for(const [k,f] of Object.entries(own))if(!only||only.includes('in:'+k))for(const law of only?[k]:[k,'guns','strike']){
  const none=foes.map(([n])=>even(f,n)),l=foes.map(([n],i)=>100*(even({...f,doctrines:[law]},n)/none[i]-1));console.log(`${law} in a deck for ${k}`.padEnd(34),mean(l).toFixed(1).padStart(6));}
line('carrier for battleship',{big:'carrier'});line('cruiser for battleship',{big:'cruiser'});

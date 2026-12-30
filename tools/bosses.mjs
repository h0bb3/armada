// What answers each boss: one module or ship more, and how much stronger a boss the
// fleet can then beat, in percent. In brackets how much more that is than against
// the same boss without its deeds. The win chance itself says little: it is either
// near none or near all. The words Bring in src/fleet/bosses.js come from here.
//   node tools/bosses.mjs [boss 0-9] [fleets]
import {cards,enemyFleet,suits} from '../src/fleet/cards.js';
import {odds} from '../src/fleet/combat.js';
const only=process.argv[2],fleets=+(process.argv[3]??6),acts=[0,0,1,1,2,3,0,1,2,3];
let s=7;const rng=()=>(s=s*16807%2147483647)/2147483647,pick=l=>l[Math.floor(rng()*l.length)];
const mods=Object.keys(cards).filter(k=>cards[k].type==='module'&&!['brain','hangar'].includes(k)),level=4;
const ship=(kind,...m)=>({kind,level,hurt:0,modules:m.map(kind=>({kind,level}))});
function mine(){
  const load=k=>ship(k,...Array.from({length:1+(k==='battleship')},()=>pick(mods.filter(m=>suits(m,k)&&suits(m,'cruiser')))));
  return {family:0,hull:1.15,flag:ship('flagship',pick(['shield','armour','rail'])),front:[load('battleship'),load('cruiser'),load(pick(['cruiser','destroyer']))].map((x,slot)=>({...x,slot})),back:[load('cruiser'),ship('medic')].map((x,slot)=>({...x,slot})),wings:[{...ship(rng()<.5?'fighters':'bombers'),slot:0}]};
}
const even=(m,f)=>{let a=-.3,b=4;for(let i=0;i<7;i++){const x=(a+b)/2;if(odds(m,f(1+(Math.exp(x)-1)/.3),12)>.5)a=x;else b=x;}return (a+b)/2;};
const add=(m,k)=>{const n=structuredClone(m);
  if(cards[k].type==='wing')n.wings.push({...ship(k),slot:n.wings.length});
  else if(cards[k].type==='ship')n.back.push({...ship(k),slot:2});
  // What is made for a wing goes on the wing, and what does not fit is not tried.
  else if(!suits(k,'cruiser')){if(!suits(k,n.wings[0].kind))return null;n.wings[0].modules.push({kind:k,level});}
  else (suits(k,'flagship')&&['engines','shield','armour','repair'].includes(k)?n.flag:n.front[0]).modules.push({kind:k,level});
  return n;};
for(let pic=0;pic<acts.length;pic++){
  if(only!==undefined&&+only!==pic)continue;
  const n=acts[pic]*7+6,f=l=>enemyFleet(n,l,{kind:'boss',of:0,pic}),bare=l=>{const {acts,...e}=f(l);return e;},sum={};let cost=0;
  for(let i=0;i<fleets;i++){const m=mine(),foe=even(m,f),was=even(m,bare);cost+=foe-was;
    for(const k of [...mods,'fighters','bombers','medic','cruiser']){const x=add(m,k),o=sum[k]??=[0,0,0];if(!x)continue;o[2]++;o[0]+=even(x,f)-foe;o[1]+=even(x,bare)-was;}}
  const list=Object.entries(sum).filter(([,o])=>o[2]).map(([k,[a,b,n]])=>[k,100*a/n,100*(a-b)/n]),say=l=>l.map(([k,a,b])=>`${k} ${a.toFixed(0)} (${b>0?'+':''}${b.toFixed(0)})`).join('  ');
  console.log(`${f(1).name}: its deeds are worth ${(-100*cost/fleets).toFixed(0)}%\n  most   ${say([...list].sort((a,b)=>b[1]-a[1]).slice(0,9))}\n  more   ${say([...list].sort((a,b)=>b[2]-a[2]).slice(0,9))}\n  named  ${say(list.filter(([k])=>['engines','repair','medic','flak','fighters','swarm','torpedo','decoys','armour','shield'].includes(k)))}`);
}

import {fight,odds} from './combat.js';
import * as R from './rules.js';
import * as M from './realm.js';

// Which choice felled you. When a game ends, the same battle is counted again
// with what you could have done instead: mend first, stand differently, use what
// lay in the store, go somewhere else, or leave in time. No pictures here.
//   g       the game as it was when the battle began
//   record  the battle that was lost
// Each step counts a little and gives nothing, so that the page keeps moving.
export const charge=5; // seconds from the order to retreat until the jump
const runs=60,clear=.06;
const places=f=>[...f.front.map((s,i)=>['front',i,s]),...f.back.map((s,i)=>['back',i,s])];
// The same ships in other places.
function mixed(f,rng){
  const all=places(f),list=all.map(x=>x[2]).map(s=>[rng(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),out={...f,front:[],back:[]};
  all.forEach(([row,i],k)=>{out[row][i]=list[k]&&{...list[k],slot:i};});return out;
}
export const mendCost=(g,f=R.fleet(g))=>[g.flag,...[...f.front,...f.back].filter(Boolean).map(s=>R.card(g,s.id))].reduce((n,c)=>n+R.repairPrice(g,c),0);
// How late you could have ordered the retreat, and with how much hull left.
export function lastCall(record){
  const flag=record.sides[0][0],t=(flag.die<Infinity?flag.die:record.t)-charge;if(t<0)return null;
  const m=record.marks.findLast(m=>m.u===flag&&m.t<=t+charge-.1);
  return {t:Math.max(0,t-.2),left:Math.max(.01,(m?m.hp:flag.hp0)/flag.max)};
}
export function* hindsight(g,record,rng=Math.random){
  const e=R.enemy(g),f=R.fleet(g),had=odds(f,e,runs),out=[];yield;
  const offer=(key,p,more={})=>{if(p>had+clear)out.push({key,p:Math.round(100*p),gain:p-had,...more});};
  const cost=mendCost(g,f);
  if(cost&&g.scrap>=cost){const well=s=>s&&{...s,hurt:0};offer('mend',odds({...f,flag:well(f.flag),front:f.front.map(well),back:f.back.map(well)},e,runs),{cost});yield;}
  if(places(f).filter(x=>x[2]).length>1){
    let best=null,top=had;
    for(let i=0;i<30;i++){const x=mixed(f,rng),p=odds(x,e,12);if(p>top){top=p;best=x;}yield;}
    if(best){offer('places',odds(best,e,runs));yield;}
  }
  if(R.unfitted(g).length){
    const h=structuredClone(g);for(const c of R.unfitted(h)){const s=[h.flag,...R.all(h)].find(s=>R.room(h,s,c.kind));if(s)R.fit(h,c.id,s);}
    offer('store',odds(R.fleet(h),e,runs));yield;
  }
  if(g.battle&&!M.pressed(g.map)){
    let best=null;
    for(const i of M.open(g.map)){if(i===g.map.aim?.to||!g.map.cells[i].guard||g.map.cells[i].kind==='boss')continue;const p=odds(f,R.enemy({...g,map:{...g.map,aim:{to:i}}}),runs/2);if(!best||p>best.p)best={p,i};yield;}
    if(best)offer('target',best.p,{name:g.map.cells[best.i].name});
  }
  out.sort((a,b)=>b.gain-a.gain);
  if(g.battle&&!M.cornered(g.map)){const x=lastCall(record);if(x)out.push({key:'leave',t:x.t,hull:Math.round(100*x.left)});}
  return {had:Math.round(100*had),out:out.slice(0,3).map(({gain,...x})=>x)};
}
const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
const says={
  mend:x=>['Repairs first',`would have given ${x.p}%. You had the ${x.cost} scrap`],
  places:x=>['The same ships in other places',`would have given ${x.p}%`],
  store:x=>['Modules lay in your store',`On a ship they would have given ${x.p}%`],
  target:x=>[`${x.name} instead`,`would have given ${x.p}%`],
  leave:x=>['A retreat',`was possible until ${clock(x.t)}, with ${x.hull}% of your flagship left`]
};
export const told=x=>says[x.key](x);
// The battle again up to the moment the fleet jumps out.
export const leaveAt=(record,until)=>fight(...record.fleets,{log:true,seed:record.seed,until});

import {fight,wins} from './combat.js';
import * as R from './rules.js';
import * as M from './realm.js';

// Which choice felled you. When a game ends, the same battle is counted again
// with what you could have done instead: mend first, stand differently, use what
// lay in the store, go somewhere else, or leave in time. No pictures here.
//   g       the game as it was when the battle began
//   record  the battle that was lost
// Each step counts a little and gives nothing, so that the page keeps moving.
export const charge=5; // seconds from the order to retreat until the jump
const runs=200,part=4,tries=12,clear=.06;
// A chance, counted a few battles at a time.
function* tally(f,e,n=runs,brittle){let won=0;for(let i=0;i<n;i+=part){won+=wins(f,e,i,i+part,undefined,brittle);yield;}return won/n;}
// The escorts are as good as gone, and theirs are not. ours and theirs are what
// is left of the hull of each ship. Then, too, it is time to leave.
export const deserted=(ours,theirs)=>{const left=l=>l.length?l.reduce((n,x)=>n+x,0)/l.length:1;return left(ours)<.15&&left(theirs)>.3;};
const places=f=>[...f.front.map((s,i)=>['front',i,s]),...f.back.map((s,i)=>['back',i,s])];
// The same ships in other places.
function mixed(f,rng){
  const all=places(f),list=all.map(x=>x[2]).map(s=>[rng(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),out={...f,front:[],back:[]};
  all.forEach(([row,i],k)=>{out[row][i]=list[k]&&{...list[k],slot:i};});return out;
}
// The repairs that were there to buy when the deck was open, for the ships that fought.
export function mendable(g){
  const f=R.fleet(g),ids=[0,...[...f.front,...f.back].filter(Boolean).map(s=>s.id)].filter(id=>g.could?.hurt?.[id]&&((id?R.card(g,id):g.flag).hurt??0)>0),cost=ids.reduce((n,id)=>n+g.could.hurt[id][1],0);
  if(!ids.length||cost>g.could.scrap)return null;
  const well=(s,id)=>s&&(ids.includes(id)?{...s,hurt:Math.min(s.hurt,g.could.more?.[id]??0)}:s);
  return {cost,fleet:{...f,flag:well(f.flag,0),front:f.front.map(s=>well(s,s?.id)),back:f.back.map(s=>well(s,s?.id))}};
}
// How late you could have ordered the retreat: the hull then, and what would
// have come home. from is how long the fleets close in before the first shot: an
// order given then counts as well.
export function lastCall(record,g,from=0){
  const flag=record.sides[0][0],end=flag.die<Infinity?flag.die:record.t;
  // In whole seconds of the clock it is told by, so that what is said is true then.
  for(let k=Math.floor(from+end-charge-.1);k>=0;k--){
    const t=k-from;
    const out=leaveAt(record,Math.max(0,t+charge)),u=out.sides[0][0];if(!out.fled||u.hp<=0)continue;
    return {t,hull:Math.max(.01,(record.marks.findLast(m=>m.u===flag&&m.t<=t)?.hp??flag.hp0)/flag.max),home:1-R.brings(g,u)};
  }
  return null;
}
// from: when the first shot fell on the clock of the replay. Without it the
// battle was never seen, and there was no moment to leave it.
export function* hindsight(g,record,{from,rng=Math.random}={}){
  // A battle from before there were breaking points is counted without them.
  const count=(f,e,n)=>tally(f,e,n,record.brittle);
  const e=R.enemy(g),f=R.fleet(g),had=yield* count(f,e),out=[];
  const offer=(key,p,more={})=>{if(p>had+clear)out.push({key,p:Math.round(100*p),gain:p-had,...more});};
  const mend=mendable(g);if(mend){offer('mend',yield* count(mend.fleet,e),{cost:mend.cost});}
  if(places(f).filter(x=>x[2]).length>1){
    let best=null,top=had;
    for(let i=0;i<30;i++){const x=mixed(f,rng),p=yield* count(x,e,tries);if(p>top){top=p;best=x;}}
    if(best)offer('places',yield* count(best,e));
  }
  const store=R.unfitted(g).filter(c=>g.could?.loose.includes(c.id)).map(c=>c.id);
  if(store.length){
    const h=structuredClone(g);for(const c of R.unfitted(h).filter(c=>store.includes(c.id))){const s=[h.flag,...R.all(h)].find(s=>R.room(h,s,c.kind));if(s)R.fit(h,c.id,s);}
    offer('store',yield* count(R.fleet(h),e));
  }
  // Scrap that was not spent while the deck was open: all on the flagship, or on
  // what stood on the board.
  const purse=Math.min(g.scrap,g.could?.scrap??0),then=g.could?.levels,had_=c=>then?.[c.id??0]===c.level;
  if(purse>0&&then){
    let best=0,on;
    for(const flag of [true,false]){
      const h=structuredClone(g),spent=new Set();h.scrap=purse;
      for(let i=0;i<40;i++){
        const l=(flag?[h.flag]:R.all(h).map(s=>R.card(h,s.id))).filter(c=>spent.has(c)||had_(c)).filter(c=>R.price(h,c)<=h.scrap).sort((a,b)=>R.price(h,a)-R.price(h,b));
        if(!l.length)break;h.scrap-=R.price(h,l[0]);l[0].level++;spent.add(l[0]);
      }
      // Which ships would come was not known, so the flagship goes first when it is enough.
      if(h.scrap<purse){const p=yield* count(R.fleet(h),e);if(!on||best<had+.1&&p>best){best=p;on=flag?'flag':'hand';}}
    }
    offer('scrap',best,{n:purse,on});
  }
  if(g.battle&&!M.pressed(g.map)){
    let best=null;
    for(const i of M.open(g.map)){if(i===g.map.aim?.to||i===M.boss(g.map)||!g.map.cells[i].guard)continue;const p=yield* count(f,R.enemy({...g,map:{...g.map,aim:{to:i}}}));if(!best||p>best.p)best={p,i};}
    if(best)offer('target',best.p,{name:g.map.cells[best.i].name});
  }
  out.sort((a,b)=>b.gain-a.gain);
  // Nobody has to meet a boss that is too strong. That was a choice as well.
  const away=M.cornered(g.map)&&had<.5&&M.escape(g);
  if(away)out.splice(2,9,{key:'away',name:g.map.cells[M.ground(g)].name,ship:R.crew(g).length>0});
  if(!away&&from!==undefined&&M.escape(g)){const x=lastCall(record,g,from);if(x)out.push({key:'leave',t:from+x.t,hull:Math.round(100*x.hull),home:Math.round(100*x.home)});}
  return {had:Math.round(100*had),out:out.slice(0,3).map(({gain,...x})=>x)};
}
const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
const says={
  mend:x=>['Repairs first',`would have given ${x.p}%. You had the ${x.cost} scrap`],
  places:x=>['The same ships in other places',`would have given ${x.p}%`],
  store:x=>['Modules lay in your store',`On a ship they would have given ${x.p}%`],
  scrap:x=>[`${x.n} scrap was not spent`,x.on==='flag'?`On your flagship it would have given ${x.p}%`:`Upgrades to the ships in this hand would have given ${x.p}%`],
  away:x=>['A retreat before the battle',`would have cost ${x.name}${x.ship===false?'':' and one ship'}, for a refit, a new hand and another turn`],
  target:x=>[`${x.name} instead`,`would have given ${x.p}%`],
  leave:x=>['A retreat',`was possible until ${clock(x.t)}. Your flagship had ${x.hull}% hull, and would have come home with ${x.home}%`]
};
export const told=x=>says[x.key](x);
// The turns of an act that ended with its boss: how ready the deck was when it
// came, and which turns did the least for it. Null when that was not counted.
export function course(m){
  const t=(m?.trail??[]).filter(x=>!(x.kind==='boss'&&x.how==='lost')),end=t.at(-1)?.r;if(t.length<2||end===undefined)return null;
  // A turn that nobody counted has no number, and neither has the one after it:
  // what came between them can not be told apart.
  let was=m.from;const turns=t.map(x=>{const up=x.r===undefined||was===undefined?null:Math.round(100*(x.r-was));was=x.r;return {...x,up};});
  const known=turns.filter(x=>x.up!==null);if(!known.length)return null;
  const least=[...known].sort((a,b)=>a.up-b.up)[0],most=Math.max(...known.map(x=>x.up));
  return {to:Math.round(100*end),turns,...(known.length>1&&least.up<most/2&&most-least.up>1?{least:turns.indexOf(least)}:{})};
}
// The battle again up to the moment the fleet jumps out.
export const leaveAt=(record,until)=>fight(...record.fleets,{log:true,seed:record.seed,until,brittle:record.brittle});

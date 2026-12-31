import {fight,wins} from './combat.js';
import * as R from './rules.js';
import * as M from './realm.js';

// Which choice cost you the battle. When a game ends, the same battle is counted again
// with what you could have done instead: mend first, stand differently, fit other
// modules, go somewhere else, or leave in time. No pictures here.
//   g       the game as it was when the battle began
//   record  the battle that was lost
// Each step counts a little and gives nothing, so that the page keeps moving.
export const charge=5; // seconds from the order to retreat until the jump
// Two hundred battles never prove that the next one is won, or lost.
const sure=p=>Math.max(1,Math.min(99,Math.round(100*p)));
const runs=200,part=4,tries=12,few=40,clear=.06;
// A chance, counted a few battles at a time.
function* tally(f,e,n=runs,brittle,fates){let won=0;for(let i=0;i<n;i+=part){won+=wins(f,e,i,i+part,fates,brittle);yield;}return won/n;}
// The escorts are as good as gone, and theirs are not. ours and theirs are what
// is left of the hull of each ship. Then, too, it is time to leave.
export const deserted=(ours,theirs)=>{const left=l=>l.length?l.reduce((n,x)=>n+x,0)/l.length:1;return left(ours)<.15&&left(theirs)>.3;};
const places=f=>[...f.front.map((s,i)=>['front',i,s]),...f.back.map((s,i)=>['back',i,s])];
// The same ships in other places.
function mixed(f,rng){
  const all=places(f),list=all.map(x=>x[2]).map(s=>[rng(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),out={...f,front:[],back:[]};
  all.forEach(([row,i],k)=>{out[row][i]=list[k]&&{...list[k],slot:i};});return out;
}
// Where everybody stood, by the number of the card, and a fleet that stands so.
const standing=f=>({front:f.front.map(s=>s?.id??null),back:f.back.map(s=>s?.id??null)});
export function stand(f,put){
  const of=new Map(places(f).filter(x=>x[2]).map(x=>[x[2].id,x[2]])),row=k=>f[k].map((_,i)=>{const s=of.get(put[k]?.[i]);return s?{...s,slot:i}:null;});
  return {...f,front:row('front'),back:row('back')};
}
// Drawn by lot nearly everybody has moved, and most of it for nothing. What does
// not matter goes back to where it was, so that what is left is the advice.
function* trimmed(f,x,p,count){
  const alike=(a,b)=>JSON.stringify([a.kind,a.level,a.hurt,a.modules])===JSON.stringify([b.kind,b.level,b.hurt,b.modules]);
  const home=(x,row,i,id)=>{const put=standing(x),[r,k]=places(x).find(s=>s[2]?.id===id);[put[row][i],put[r][k]]=[id,put[row][i]];return stand(x,put);};
  // Two of the same that change places have not moved.
  for(const [row,i,s] of places(f)){const t=s&&x[row][i];if(t&&t.id!==s.id&&alike(s,t))x=home(x,row,i,s.id);}
  for(let on=true;on;){
    on=false;
    for(const [row,i,s] of places(f)){
      if(!s||x[row][i]?.id===s.id)continue;
      const y=home(x,row,i,s.id);if((yield* count(y))>=p-.03){x=y;on=true;}
    }
  }
  return x;
}
// The repairs that were there to buy when the deck was open, for the ships that fought.
export function mendable(g){
  const f=R.fleet(g),ids=[0,...[...f.front,...f.back].filter(Boolean).map(s=>s.id)].filter(id=>g.could?.hurt?.[id]&&((id?R.card(g,id):g.flag).hurt??0)>0),cost=ids.reduce((n,id)=>n+g.could.hurt[id][1],0);
  if(!ids.length||cost>g.could.scrap)return null;
  const well=(s,id)=>s&&(ids.includes(id)?{...s,hurt:Math.min(s.hurt,g.could.more?.[id]??0)}:s);
  return {cost,ids,fleet:{...f,flag:well(f.flag,0),front:f.front.map(s=>well(s,s?.id)),back:f.back.map(s=>well(s,s?.id))}};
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
  const count=(f,e,n,fates)=>tally(f,e,n,record.brittle,fates);
  const e=R.enemy(g),f=R.fleet(g),fates={},had=yield* count(f,e,runs,fates),out=[];
  const offer=(key,p,more={})=>{if(p>had+clear)out.push({key,p:sure(p),gain:p-had,...more});};
  const mend=mendable(g);if(mend){offer('mend',yield* count(mend.fleet,e),{cost:mend.cost,ids:mend.ids});}
  if(places(f).filter(x=>x[2]).length>1){
    let best=null,top=had;
    for(let i=0;i<30;i++){const x=mixed(f,rng),p=yield* count(x,e,tries);if(p>top){top=p;best=x;}}
    if(best){
      // Fewer battles are enough to see what does not matter, since each of them has
      // the same luck again. What is said is counted in full.
      let now={},x=yield* trimmed(f,best,yield* count(best,e,few),x=>count(x,e,few)),p=yield* count(x,e,runs,now);
      if(p<=had+clear)p=yield* count(x=best,e,runs,now={});
      const fell=(fates,row,i)=>{const n=fates[row+i];return n?sure(n.fell/n.n):0;},to=new Map(places(x).filter(s=>s[2]).map(([row,i,s])=>[s.id,[row,i]]));
      offer('places',p,{put:standing(x),falls:places(f).filter(s=>s[2]).map(([row,i,s])=>[s.id,fell(fates,row,i),fell(now,...to.get(s.id))])});
    }
  }
  // The module cards that were dealt, on other ships or others of them. A brain only
  // makes room for the others, so it is placed first and alone it changes nothing.
  const dealt=(g.kit??[]).map(id=>R.card(g,id)).filter(Boolean),brain=c=>c.kind==='brain';
  if(!dealt.every(brain)){
    let best=null,top=had;
    for(let k=0;k<tries*2;k++){
      const h=structuredClone(g);for(const c of dealt){const s=R.holder(h,c.id);if(s)R.unfit(h,s,c.id);}
      for(const c of dealt.map(c=>[rng(),R.card(h,c.id)]).sort((a,b)=>brain(b[1])-brain(a[1])||a[0]-b[0]).map(x=>x[1])){
        const l=R.onBoard(h,c.kind).filter(s=>R.pays(h,c,s)&&!R.idle(h,s,c,true));if(l.length)R.fit(h,c.id,l[Math.floor(rng()*l.length)]);
      }
      const p=yield* count(R.fleet(h),e,tries);if(p>top){top=p;best=h;}
    }
    const on=h=>new Map(dealt.map(c=>[c.id,R.holder(h,c.id)]).filter(x=>x[1]).map(([id,s])=>[id,s.id??0]));
    if(best){
      const was=on(g),now=on(best),p=yield* count(R.fleet(best),e);
      if(p>had+clear){
        // What each of yours was good for: the same battle without it.
        const worth=[];for(const [id] of was){if(brain(R.card(g,id)))continue;const h=structuredClone(g);R.unfit(h,R.holder(h,id),id);worth.push([id,sure(yield* count(R.fleet(h),e))]);}
        offer('store',p,{put:[...now].filter(([id,s])=>was.get(id)!==s),off:[...was].filter(([id])=>!now.has(id)).map(([id])=>id),worth});
      }
    }
  }
  // Scrap that was not spent while the deck was open: all on the flagship, or on
  // what stood on the board.
  const purse=Math.min(g.scrap,g.could?.scrap??0),then=g.could?.levels,had_=c=>then?.[c.id??0]===c.level;
  if(purse>0&&then){
    let best=0,on,bought;
    for(const flag of [true,false]){
      const h=structuredClone(g),spent=new Set(),list=new Map();h.scrap=purse;
      for(let i=0;i<40;i++){
        const l=(flag?[h.flag]:R.all(h).map(s=>R.card(h,s.id))).filter(c=>spent.has(c)||had_(c)).filter(c=>R.price(h,c)<=h.scrap).sort((a,b)=>R.price(h,a)-R.price(h,b));
        if(!l.length)break;const c=l[0],cost=R.price(h,c),was=list.get(c.id??0)??[c.id??0,c.level,0,0];h.scrap-=cost;c.level++;spent.add(c);list.set(was[0],[was[0],was[1],c.level,was[3]+cost]);
      }
      // Which ships would come was not known, so the flagship goes first when it is enough.
      if(h.scrap<purse){const p=yield* count(R.fleet(h),e);if(!on||best<had+.1&&p>best){best=p;on=flag?'flag':'hand';bought=[...list.values()];}}
    }
    offer('scrap',best,{n:purse,on,bought});
  }
  if(g.battle&&!M.pressed(g.map)){
    let best=null;
    for(const i of M.open(g.map)){if(i===g.map.aim?.to||i===M.boss(g.map)||!g.map.cells[i].guard)continue;const p=yield* count(f,R.enemy({...g,map:{...g.map,aim:{to:i}}}));if(!best||p>best.p)best={p,i};}
    if(best)offer('target',best.p,{name:g.map.cells[best.i].name,to:best.i});
  }
  out.sort((a,b)=>b.gain-a.gain);
  // Nobody has to meet a boss that is too strong. That was a choice as well.
  const away=M.cornered(g.map)&&had<.5&&M.escape(g);
  if(away)out.splice(2,9,{key:'away',name:g.map.cells[M.ground(g)].name,ship:R.crew(g).length>0});
  if(!away&&from!==undefined&&M.escape(g)){const x=lastCall(record,g,from);if(x)out.push({key:'leave',t:from+x.t,hull:Math.round(100*x.hull),home:Math.round(100*x.home)});}
  return {v:2,seed:record.seed,...(record.brittle?{}:{solid:1}),had:sure(had),out:out.slice(0,3).map(({gain,...x})=>x)};
}
export const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
// What each of them is called, and what it would have done for the chance. had is
// the chance as it was. The rest is told by lesson.js.
const chance=(x,had)=>`${x.p}% to win${had===undefined?'':`, not ${had}%`}`;
const says={
  mend:(x,had)=>['Repairs before the battle',chance(x,had)],
  places:(x,had)=>['The same ships in other places',chance(x,had)],
  store:(x,had)=>['Other modules on your ships',chance(x,had)],
  scrap:(x,had)=>[`${x.n} scrap you did not spend`,`${x.on==='flag'?'On your flagship':'On the ships of this hand'}: ${chance(x,had)}`],
  away:()=>['You could have retreated','Before the battle, and the game would have gone on'],
  target:(x,had)=>[`An attack on ${x.name} instead`,chance(x,had)],
  leave:x=>['You could have retreated',`Until ${clock(x.t)}, and the game would have gone on`]
};
export const told=(x,had)=>says[x.key](x,had);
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

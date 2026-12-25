// Plays the three prototypes of a strategic layer many times, to see that they
// can be won, that they can be lost and that the choices make a difference.
//   node tools/strat.mjs [a|b|c] [games]
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {availableParallelism} from 'node:os';
import {fight,odds} from '../src/fleet/combat.js';
import {cards} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import {fame} from '../src/fleet/career.js';
import * as A from '../src/fleet/strat/front.js';
import * as B from '../src/fleet/strat/chase.js';
import * as C from '../src/fleet/strat/hold.js';
const pick=l=>l[Math.floor(Math.random()*l.length)],mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:0;
// Cards go where there is room, better ones first, and scrap into upgrades.
function dress(g){
  for(const c of R.hand(g).sort((a,b)=>(cards[b.kind].cost??0)-(cards[a.kind].cost??0)))if(cards[c.kind].type!=='module'&&R.affordable(g,c.kind)){const s=R.firstSeat(g,c.kind);if(s)R.place(g,c.id,s.row,s.i);}
  for(const c of R.hand(g))if(cards[c.kind].type==='module'){const s=[g.flag,...R.all(g)].filter(s=>R.free(g,s)>0);if(s.length&&!(c.kind==='brain'))R.fit(g,c.id,pick(s));}
}
function spend(g){
  for(const c of R.broken(g))R.repair(g,c);
  for(let k=0;k<20;k++){const l=[{...g.flag,kind:'flagship',flag:true},...R.all(g).flatMap(s=>[s.id,...s.modules]).map(id=>R.card(g,id))].filter(c=>R.price(g,c)<=g.scrap);if(!l.length)break;const c=pick(l);if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);}
}
const chance=(g,f,fleet=R.fleet(g))=>odds(fleet,R.met(f),16);
// What book() in game.js does.
function battle(S,g){
  const f=g.strat.foe,r=fight(R.fleet(g),R.enemy(g)),won=r.winner===0,gain=R.spoils(f.n,won,f.kind);
  g.xp+=fame(f.n,won,{left:.5,elite:f.kind==='elite'});g.scrap+=gain;R.wear(g,r.units,gain,won);
  if(won&&!f.plain){const w=R.rewards(g,f.n,{kind:f.kind,won:g.battle});for(const l of w.picks)R.give(g,pick(l),w.level);W.onward(g);}
  S.fought(g,won,r);return won;
}
const plays={
  a(style){
    const g=A.begin(),t=g.strat;let k=0,p=[];
    while(!t.over&&k++<60){
      dress(g);spend(g);
      const open=A.reachable(t).map(i=>({i,p:chance(g,t.sys[i].foe)})),due=A.falling(t)[0],raid=t.raids[0];
      const best=open.sort((a,b)=>b.p-a.p)[0],cap=open.find(o=>o.i===A.capital);
      let i;
      if(cap&&cap.p>.5)i=cap.i;
      else if(style==='attack')i=best.i;
      else if(style==='defend')i=raid?.to??best.i;
      else{
        const soon=raid&&open.find(o=>o.i===raid.from&&o.p>.55&&raid.in>1);
        i=due&&!t.sys[due.to].guard&&(due.to===A.home||best.p<.65&&chance(g,due.foe)>best.p-.1)?due.to:soon?soon.i:best.p<.45?raid?.to??0:best.i;
      }
      const c=A.choices(g,i);if(c.foe){p.push(chance(g,c.foe));A.choose(g,c);battle(A,g);}else A.rest(g,i);
    }
    return {won:t.over==='won',n:t.turn,held:t.sys.filter(s=>s.own).length,p:mean(p)};
  },
  b(style){
    const g=B.begin(),t=g.strat;let k=0,side=0,p=[],caught=0,end=null;
    while(!t.over&&k++<60){
      dress(g);spend(g);
      if(t.caught){caught++;p.push(chance(g,t.caught));if(style==='smart'&&chance(g,t.caught)<.5&&B.rearguard(g)){B.leave(g);continue;}t.foe=t.caught;t.go=true;battle(B,g);continue;}
      const l=B.ahead(t).map(x=>x.to),now=B.lead(t);
      let to='trunk';
      if(l.includes('side')&&(style==='greedy'||style==='smart'&&(now>2||now>1&&B.placeOf(t,'side').kind==='jam'&&chance(g,B.placeOf(t,'side').foe)>.55)))to='side';
      if(to==='side')side++;
      const c=B.choices(g,to);if(c.foe){if(c.kind==='boss')end=now;p.push(chance(g,c.foe));B.choose(g,c);battle(B,g);}
      else{const v=B.jump(g,to);if(v){W.arrive(g);if(v==='yard')W.repairAll(g);if(v==='event')W.choose(g,pick([0,1]));if(v==='trade')g.way.stop.stock.forEach((x,i)=>W.buy(g,i));delete g.way.stop;B.visited(g);}}
    }
    return {won:t.over==='won',n:t.jumps,side,caught,end,p:mean(p)};
  },
  c(style){
    const g=C.begin(),t=g.strat;let k=0,held=[],hit=[],fights=0;
    const all=()=>C.mine(t);
    const share=()=>{ // put the ships where they are needed tonight
      const l=all(),want=l.map(i=>({i,w:style==='gather'?+(i===l.sort((a,b)=>C.threat(t,b)-C.threat(t,a))[0]):C.threat(t,i)})).filter(x=>x.w).sort((a,b)=>b.w-a.w);
      for(const i of l){C.take(g,i);g.front.fill(null);g.back.fill(null);g.wings.fill(null);g.flag.modules=[];}
      if(!want.length)want.push({i:l[0],w:1});
      C.lead(g,want[0].i);
      const ships=R.hand(g).filter(c=>cards[c.kind].type!=='module').sort((a,b)=>cards[b.kind].cost*(1-(b.hurt??0))-cards[a.kind].cost*(1-(a.hurt??0)));let q=0;const n=Math.min(2,want.length);
      const got=want.slice(0,n).map(()=>0);if(n>1)got[1]=0,got[0]=style==='spread'?0:2;
      for(const c of ships){const j=n<2?0:got[0]<=got[1]?0:1;C.take(g,want[j].i);if(R.affordable(g,c.kind)){const s=R.firstSeat(g,c.kind);if(s){R.place(g,c.id,s.row,s.i);got[j]+=cards[c.kind].cost;}}}
      for(const c of R.hand(g))if(cards[c.kind].type==='module'){C.take(g,want[Math.floor(Math.random()*n)].i);const s=[g.flag,...R.all(g)].filter(s=>R.free(g,s)>0);if(s.length)R.fit(g,c.id,pick(s));}
      for(const x of want.slice(0,n)){C.take(g,x.i);spend(g);}
    };
    while(!t.over&&k++<25){
      share();
      const goals=C.reachable(t).map(i=>C.choices(g,i)).filter(c=>c.foe).map(c=>{const [p,from]=c.near.map(f=>[chance(g,c.foe,C.fleetOf(g,f)),f]).sort((a,b)=>b[0]-a[0])[0];return {c,p,from};}).sort((a,b)=>b.p-a.p),x=goals[0];
      for(const r of t.raids)hit.push(mean(r.at.map(([i])=>C.crew(g,i).length?chance(g,r.foe,C.fleetOf(g,i)):0)));
      if(x&&x.p>.55){const c=C.choices(g,x.c.i,x.from);C.choose(g,c);battle(C,g);fights++;delete t.dusk;C.dusk(g);}
      else C.dusk(g);
      let m=0;while(t.night&&m++<5){C.meet(g);battle(C,g);}
      held.push(all().length);
    }
    return {won:t.over==='won',n:t.day,held:mean(held),p:mean(hit),fights,beaten:t.beaten};
  }
};
const styles={a:['attack','defend','mix'],b:['straight','greedy','smart'],c:['gather','spread','mix']};
if(!isMainThread)parentPort.postMessage(Array.from({length:workerData.games},()=>plays[workerData.k](workerData.style)));
else{
  const which=process.argv[2]??'abc',games=+(process.argv[3]??60),parts=Math.max(1,Math.min(4,Math.floor((availableParallelism()-4)/(3*which.length))));
  const run=(k,style)=>Promise.all(Array.from({length:parts},()=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{k,style,games:Math.ceil(games/parts)}}).on('message',ok).on('error',no)))).then(x=>x.flat());
  await Promise.all([...which].flatMap(k=>styles[k].map(async style=>{
    const l=await run(k,style),keys=Object.keys(l[0]).filter(x=>x!=='won');
    console.log(k,style.padEnd(9),`won ${Math.round(100*mean(l.map(x=>+x.won)))}%`,keys.map(x=>`${x} ${mean(l.map(o=>o[x]??0)).toFixed(2)}`).join('  '));
  })));
}

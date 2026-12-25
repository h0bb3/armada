// Plays the campaign many times and prints how hard each step is.
//   node tools/campaign.mjs [players] [casual|smart] [steps]
//   node tools/campaign.mjs [players] tune [steps]   what climb in cards.js should be
// The casual player goes anywhere and puts the cards anywhere. The smart one
// tries some fleets before each battle, mends before a boss and takes an elite
// only with a good chance. Several threads play at the same time.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {fight,odds} from '../src/fleet/combat.js';
import {cards,climb,foes,levelOf,enemyFleet} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import {fame,legs,sector,sectorOf} from '../src/fleet/career.js';
const pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length,q=(l,p)=>[...l].sort((a,b)=>a-b)[Math.floor(p*(l.length-1))];
if(isMainThread){
  const players=+(process.argv[2]??80),style=process.argv[3]??'casual',last=+(process.argv[4]??14),threads=+(process.env.THREADS??8),old=!!process.env.OLD;
  const jobs=Array.from({length:threads},()=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{players:Math.ceil(players/threads),style,last,old}}).on('message',ok).on('error',no)));
  const got=await Promise.all(jobs);
  if(style==='tune'){
    const avg=k=>got[0][k].map((_,n)=>mean(got.map(x=>x[k][n]).filter(x=>x)));
    console.log('climb',JSON.stringify(avg('climb').map(x=>Math.round(x*100)/100)));console.log('elite',JSON.stringify(avg('elite').map(x=>Math.round(x*100)/100)));process.exit();
  }
  const all=got.flat();
  for(let n=0;n<last;n++){
    const at=all.filter(x=>x.n===n);if(!at.length)break;
    const show=kind=>{const l=at.filter(x=>x.kind===kind);return l.length?`${kind} ${(100*mean(l.map(x=>x.first))).toFixed(0).padStart(3)}% won ${(100*mean(l.map(x=>x.tries===1?1:0))).toFixed(0).padStart(3)}% L${mean(l.map(x=>x.level)).toFixed(1)}`:'';};
    const fought=at.filter(x=>x.first!==undefined);
    console.log(String(n+1).padStart(2),`${sectorOf(n)+1}.${n%legs+1}`,[show('fight'),show('elite'),show('boss')].filter(Boolean).join('   ').padEnd(62),
      ['yard','trade','event'].map(k=>{const c=at.filter(x=>x.kind===k).length;return c?`${k} ${Math.round(100*c/at.length)}%`:'';}).join(' '),
      fought.length?` tries ${mean(fought.map(x=>x.tries)).toFixed(1)} max ${Math.max(...fought.map(x=>x.tries))} hurt ${mean(fought.map(x=>x.hurt)).toFixed(1)} ${q(fought.map(x=>x.t),.1).toFixed(0)}–${q(fought.map(x=>x.t),.5).toFixed(0)}–${q(fought.map(x=>x.t),.9).toFixed(0)} s command ${mean(fought.map(x=>x.used)).toFixed(0)}/${fought[0].command} scrap ${mean(fought.map(x=>x.scrap)).toFixed(0)}`:'');
  }
}else{
  const {players,style,last,old}=workerData,smart=style==='smart',out=[];
  const clear=g=>{g.front.fill(null);g.back.fill(null);g.wings.fill(null);g.flag.modules=[];};
  const fill=(g,again)=>{
    for(const c of shuffle(R.hand(g))){
      if(cards[c.kind].type==='module'||!R.affordable(g,c.kind))continue;
      const spots=R.rowsFor(c.kind).flatMap(row=>g[row].map((s,i)=>s?null:{row,i})).filter(Boolean);
      if(spots.length){const s=smart?pick(spots):R.firstSeat(g,c.kind);R.place(g,c.id,s.row,s.i);}
    }
    for(const c of shuffle(R.hand(g))){
      if(cards[c.kind].type!=='module')continue;
      const seats=[g.flag,...R.all(g)].filter(s=>R.free(g,s)>0);
      if(seats.length)R.fit(g,c.id,pick(seats));
    }
    // A battle brain makes room for one more.
    if(!again&&R.saved(g))fill(g,true);
  };
  const snap=g=>JSON.stringify([g.flag,g.front,g.back,g.wings]),back=(g,s)=>{[g.flag,g.front,g.back,g.wings]=JSON.parse(s);};
  const build=g=>{
    if(!smart){fill(g);return;}
    let best=snap(g),top=R.all(g).length?odds(R.fleet(g),R.enemy(g),14):-1;
    for(let i=0;i<14&&top<.95;i++){clear(g);fill(g);const o=odds(R.fleet(g),R.enemy(g),14);if(o>top){top=o;best=snap(g);}}
    back(g,best);
  };
  // What is left after the repairs goes to the workshop: pairs that cost nothing
  // (not of ships there is still command for),
  // sometimes one more command, and upgrades of what is in the fleet.
  const spend=g=>{
    for(const c of R.broken(g))R.repair(g,c);
    if(!old)for(const {c,x,price} of R.pairs(g))if(!price&&(cards[x.kind].type==='module'||!R.affordable(g,x.kind)))R.merge(g,c,x);
    for(let k=0;k<20;k++){
      if(!old&&g.battle>3&&Math.random()<.3&&R.starPrice(g)<=g.scrap&&R.hand(g).some(c=>cards[c.kind].type!=='module')){R.buyStar(g);continue;}
      const mine=[{...g.flag,kind:'flagship',flag:true},...R.all(g).flatMap(s=>[s.id,...s.modules]).map(id=>R.card(g,id)),...g.flag.modules.map(id=>R.card(g,id))].filter(c=>R.price(g,c)<=g.scrap);
      if(!mine.length)break;
      const c=pick(mine);
      if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);
    }
  };
  const go=g=>{
    const l=W.open(g),of=c=>W.placeAt(g,c).kind,has=k=>l.find(c=>of(c)===k);
    if(!smart)return pick(l);
    const poor=R.broken(g).length;
    if(has('yard')!==undefined&&(poor||g.battle%legs===legs-2))return has('yard');
    if(has('elite')!==undefined&&odds(R.fleet(g),R.enemyAt(g,has('elite')),20)>.6)return has('elite');
    return has('fight')??pick(l);
  };
  // One step: to a place, and on when it is done. False when it cannot be won.
  function step(g){
    const n=g.battle;W.head(g,go(g));const {kind}=W.node(g);
    if(!W.isFight(W.node(g))){
      const s=W.arrive(g);
      if(kind==='yard'){if(R.broken(g).length)W.repairAll(g);else{const c=pick(W.better(g));if(c)c.level++;}}
      if(kind==='trade')s.stock.forEach((x,i)=>Math.random()<.6&&W.buy(g,i));
      if(kind==='event')W.choose(g,pick([0,1]));
      out.push({n,kind});W.onward(g);spend(g);return true;
    }
    let tries=0,first,rest;const level=R.enemy(g).flag.level;
    for(;;){
      build(g);tries++;
      const mine=R.fleet(g),scrap=g.scrap;first??=mean(Array.from({length:20},()=>fight(mine,R.enemy(g)).winner?0:1));
      const r=fight(mine,R.enemy(g)),won=n===0||r.winner===0,gain=R.spoils(n,won,kind);
      g.scrap+=gain;R.wear(g,r.units,gain,won);rest??={t:r.t,hurt:R.broken(g).length,used:R.used(g),command:R.command(g),scrap};
      g.xp+=fame(n,won,{left:.5,elite:kind==='elite'});
      if(won){
        g.wins=(g.wins??-1)+1;const w=R.rewards(g,n,{kind,won:g.wins});for(const k of ['brain','cloak'])if(w.picks[1].includes(k))g.seen[k]=true;
        for(const list of w.picks)R.give(g,pick(list),w.level);
        W.onward(g);
      }
      spend(g);
      if(won||tries>=25)break;
    }
    out.push({n,kind,level,first,tries,...rest});
    return tries<25;
  }
  if(style==='tune'){
    // All the players go at the same pace. At each step the enemy becomes as
    // strong as the wanted chance on the first try says.
    const wanted=n=>{const s=sectorOf(n),x=n%legs;return x===legs-1?[.5,.36,.33][Math.min(s,2)]:s?(s>1?.52:.6)-.022*x:n?.9-.045*n:1;};
    const all=Array.from({length:players},()=>R.fresh()),elite=[];climb.length=last;climb.fill(1);
    const solve=(at,want)=>{
      let a=.3,b=6;
      for(let k=0;k<7;k++){const m=Math.sqrt(a*b),level=c=>levelOf(c.power*m);
        const o=mean(at.map(([fleet,n,place,foe])=>odds(fleet,enemyFleet(n,level(foe),place),12)));if(o>want)a=m;else b=m;}
      return Math.sqrt(a*b);
    };
    for(let n=0;n<last;n++){
      if(n){
        const tries=all.map(g=>{const copy=structuredClone(g);clear(copy);fill(copy);return R.fleet(copy);}),them=foes[sectorOf(n)%foes.length];
        const against=(kind,list)=>tries.map((f,i)=>[f,n,{kind,of:list.length>1&&kind==='fight'?1+i%3:i%list.length},list.length>1&&kind==='fight'?list[1+i%3]:list[i%list.length]]);
        const boss=n%legs===legs-1;
        climb[n]=solve(against(boss?'boss':'fight',boss?[them.boss]:them.fights),wanted(n));
        elite.push(boss?0:solve(against('elite',them.elites),wanted(n)-.24)/climb[n]);
      }
      for(let i=all.length-1;i>=0;i--)if(!step(all[i]))all.splice(i,1);
    }
    parentPort.postMessage({climb:[...climb],elite});
  }else{
    for(let p=0;p<players;p++){const g=R.fresh();while(g.battle<last&&step(g));}
    parentPort.postMessage(out);
  }
}

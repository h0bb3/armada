// Plays the campaign many times and prints how hard each sector is.
//   node tools/campaign.mjs [players] [casual|taps|smart] [sectors] [tier]
//   node tools/campaign.mjs [players] tune [steps]   what climb in cards.js should be
// The casual player attacks anything next to them, puts the cards anywhere and
// never looks at the arrows. The one who taps does the same with the cards but
// goes where the number on the map is highest. The smart one tries some fleets, takes what the
// chances say, stops or meets a raid when that is worth it and goes for the boss
// when it can be beaten. tier is the size of the first map. Several threads play
// at the same time.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {fight,odds} from '../src/fleet/combat.js';
import {cards,climb,foes,levelOf,enemyFleet} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import {fame,legs,sectorOf} from '../src/fleet/career.js';
const pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:NaN;
if(isMainThread){
  const players=+(process.argv[2]??80),style=process.argv[3]??'casual',last=+(process.argv[4]??(style==='tune'?42:4)),tier=+(process.argv[5]??0),threads=+(process.env.THREADS??8),old=!!process.env.OLD;
  const jobs=Array.from({length:threads},()=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{players:Math.ceil(players/threads),style,last,old,tier}}).on('message',ok).on('error',no)));
  const got=await Promise.all(jobs);
  if(style==='tune'){
    const avg=k=>got[0][k].map((_,n)=>mean(got.map(x=>x[k][n]).filter(x=>x)));
    console.log('climb',JSON.stringify(avg('climb').map(x=>Math.round(x*100)/100)));console.log('elite',JSON.stringify(avg('elite').map(x=>Math.round(x*100)/100)));process.exit();
  }
  const all=got.flat(),pc=l=>`${(100*mean(l)).toFixed(0).padStart(3)}%`;
  for(let i=0;i<last;i++){
    const at=all.filter(x=>x.i===i);if(!at.length)break;
    const of=k=>at.flatMap(x=>x.first[k]??[]),m=k=>mean(at.map(x=>x[k])).toFixed(1);
    console.log(`${i+1} plan ${m('plan')} done ${pc(at.map(x=>+x.done))}  first try: early ${pc(of('early'))} late ${pc(of('late'))} elite ${pc(of('elite'))} raid ${pc(of('raid'))} boss ${pc(of('boss'))}  boss tries ${m('tries')} (max ${Math.max(...at.map(x=>x.tries))})  turns ${m('turns')} battles ${m('fights')} lost ${m('lost')} raids ${m('raids')} fell ${m('fell')} held ${m('held')}/${m('size')}  scrap ${m('scrap')} income ${m('income')} hand ${m('hand')} might ${m('might')} command ${m('used')}/${m('command')}`);
  }
}else{
  const {players,style,last,old,tier}=workerData,smart=style==='smart',out=[];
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
  const build=(g,e=R.enemy(g))=>{
    if(!smart){fill(g);return;}
    let best=snap(g),top=R.all(g).length?odds(R.fleet(g),e,14):-1;
    for(let i=0;i<14&&top<.95;i++){clear(g);fill(g);const o=odds(R.fleet(g),e,14);if(o>top){top=o;best=snap(g);}}
    back(g,best);
  };
  // What is left after the repairs goes to the workshop: pairs that cost nothing
  // (not of ships there is still command for),
  // sometimes one more command, and upgrades of what is in the fleet.
  const spend=g=>{
    for(const c of [...g.cards].filter(c=>c.hurt&&!R.hand(g).includes(c)))R.repair(g,c);
    if(!old)for(const {c,x,price} of R.pairs(g))if(!price&&(cards[x.kind].type==='module'||!R.affordable(g,x.kind)))R.merge(g,c,x);
    for(let k=0;k<20;k++){
      if(!old&&g.battle>3&&Math.random()<.3&&R.starPrice(g)<=g.scrap&&R.hand(g).some(c=>cards[c.kind].type!=='module')){R.buyStar(g);continue;}
      const mine=[{...g.flag,kind:'flagship',flag:true},...R.all(g).flatMap(s=>[s.id,...s.modules]).map(id=>R.card(g,id)),...g.flag.modules.map(id=>R.card(g,id))].filter(c=>R.price(g,c)<=g.scrap);
      if(!mine.length)break;
      const c=pick(mine);
      if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);
    }
  };
  const chance=(g,f,e,n=20)=>odds(M.fleetOf(g,f),e,n);
  function battle(g,log,kind){
    const e=R.enemy(g),f=M.target(g);build(g,e);
    if(kind){const p=mean(Array.from({length:20},()=>fight(R.fleet(g),e).winner?0:1));(log.first[kind]??=[]).push(p);}
    const r=fight(R.fleet(g),e),won=!g.battle||r.winner===0,gain=R.spoils(f.n,won,f.kind);
    g.scrap+=gain+M.income(g);R.wear(g,r.units,gain,won);g.xp+=fame(f.n,won,{left:.5,elite:f.kind==='elite'});log.fights++;
    if(!won)log.lost++;
    if(won&&!f.plain){
      g.wins=(g.wins??-1)+1;const w=R.rewards(g,f.n,{kind:f.kind,won:g.wins});for(const k of ['brain','cloak'])if(w.picks[1].includes(k))g.seen[k]=true;
      for(const list of w.picks)R.give(g,pick(list),w.level);
    }
    M.fought(g,won);spend(g);
    if(M.fleets(g)>1&&g.map){for(let f=1;f<M.fleets(g);f++){M.take(g,f);fill(g);}M.take(g,0);}
    return won;
  }
  // One sector, until its boss is gone. False when that takes too long.
  function sector(g){
    const m=M.realm(g),i=m.i,seen=new Set(),log={i,plan:m.plan,size:m.cells.length,first:{},turns:0,fights:0,lost:0,raids:0,fell:0,tries:0,done:false};
    while(log.turns<90){
      if(M.enemyTurn(g)){log.raids++;battle(g,log,'raid');continue;}
      log.fell+=(m.fell??[]).length;m.fell=[];
      log.turns++;Object.assign(log,{might:100*M.might(m),held:M.mine(m).length,scrap:g.scrap,income:M.income(g),hand:R.hand(g).length,used:R.used(g),command:R.command(g)});
      let to=m.aim?.to;
      if(to===undefined){
        const l=M.open(m),boss=M.boss(m);
        if(!smart){to=pick(l);if(style==='taps'){fill(g);const at=l.map(k=>[m.cells[k].guard?chance(g,0,R.met(M.guardOf(g,k)),40):.8,k]);to=at.sort((a,b)=>b[0]-a[0])[0][1];}if(M.fleets(g)>1&&m.raids[0]&&Math.random()<.5){M.take(g,1);M.move(g,m.raids[0].to);M.take(g,0);}}
        else{
          M.take(g,0);spend(g);build(g,R.met(M.guardOf(g,l.find(k=>m.cells[k].guard)??boss)));
          const of=l.map(k=>({k,c:m.cells[k],p:m.cells[k].guard?chance(g,0,R.met(M.guardOf(g,k))):1}));
          const worth=x=>x.p*(x.k===boss?x.p>.55?1.6:.2:x.c.kind==='elite'?1.25:!x.c.guard?.85:x.c.guard.plain?.7:1)*(M.raidFrom(m,x.k)?1.35:1);
          const best=of.sort((a,b)=>worth(b)-worth(a))[0];to=best.k;
          // Home to defend when that is likelier to work than going on.
          const r=m.raids[0];
          for(const [k,x] of m.raids.entries()){const f=k+1;if(f<M.fleets(g)&&M.crew(g,f).length&&best.k!==x.from&&chance(g,f,R.met(x.foe))>.3){M.take(g,f);M.move(g,x.to);}}
          M.take(g,0);
          if(r&&best.k!==r.from&&best.p<.6&&!M.guards(g,r.to).length&&chance(g,0,R.met(r.foe))>best.p){M.move(g,r.to);M.wait(g);continue;}
        }
        if(m.cells[to].guard)M.aim(g,to);
        else{
          if(M.land(g,to)){const s=W.arrive(g);
            if(s.kind==='yard'){if(g.cards.some(c=>c.hurt))W.repairAll(g);else{const c=pick(W.better(g));if(c)c.level++;}}
            if(s.kind==='trade')s.stock.forEach((x,k)=>Math.random()<.6&&W.buy(g,k));
            if(s.kind==='event')W.choose(g,pick([0,1]));
            delete m.stop;}
          spend(g);continue;
        }
      }
      const c=m.cells[to],kind=seen.has(to)||c.guard.plain?null:c.kind==='fight'?c.n%legs<3?'early':'late':c.kind;seen.add(to);
      if(c.kind==='boss')log.tries++;
      battle(g,log,kind);
      if(g.map!==m){log.done=true;break;}
    }
    out.push(log);return log.done;
  }
  // For the tuning there is no map: one battle after the other, all won.
  function step(g,n){
    const place=n%legs===legs-1?{kind:'boss',of:0}:{kind:'fight',of:n%legs?1+Math.floor(Math.random()*3):0};
    build(g,enemyFleet(n,undefined,place));const r=fight(R.fleet(g),enemyFleet(n,undefined,place)),gain=R.spoils(n,true,place.kind);
    g.scrap+=gain;R.wear(g,r.units,gain,true);g.xp+=fame(n,true,{left:.5});
    const w=R.rewards(g,n,{kind:place.kind,won:n});for(const k of ['brain','cloak'])if(w.picks[1].includes(k))g.seen[k]=true;
    for(const list of w.picks)R.give(g,pick(list),w.level);
    g.battle=g.best=n+1;spend(g);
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
      for(const g of all)step(g,n);
    }
    parentPort.postMessage({climb:[...climb],elite});
  }else{
    for(let p=0;p<players;p++){const g=R.fresh();g.maps=tier;while(sectorOf(g.battle)<last&&sector(g));}
    parentPort.postMessage(out);
  }
}

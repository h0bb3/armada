// Plays the campaign many times and prints how hard each sector is.
//   node tools/campaign.mjs [players] [style] [sectors] [tier]
//   node tools/campaign.mjs [players] tune [steps]   what climb in cards.js should be
// casual attacks anything, plays the hand as it lies, takes any ship. taps does
// the same but goes where the number on the map is highest. smart tries some
// places, sends a poor hand back, passes on weak ships and takes what the chances
// say. fat never says no to a ship, thin pays to keep the deck small, flag puts
// every bit of scrap into the flagship, nopin never pins. Several threads play
// at the same time. PREFER=ion takes what belongs to that synergy (combos.js)
// when it can, DOCTRINE=wings begins with that doctrine and takes no other
// (none: never one). ADMIRAL=iron and DANGER=3 are chosen as when a game begins (admirals.js). RULES='{"rebuild":false}' plays without rebuilding.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {fight,odds} from '../src/fleet/combat.js';
import {cards,climb,foes,levelOf,enemyFleet,mercy} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import {combosOf} from '../src/fleet/combos.js';
import {fame,legs,sectorOf} from '../src/fleet/career.js';
const pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:NaN;
if(isMainThread){
  const players=+(process.argv[2]??80),style=process.argv[3]??'casual',last=+(process.argv[4]??(style==='tune'?42:4)),tier=+(process.argv[5]??0),threads=+(process.env.THREADS??8),rules=JSON.parse(process.env.RULES??'{}');
  const jobs=Array.from({length:threads},()=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{players:Math.ceil(players/threads),style,last,rules,tier}}).on('message',ok).on('error',no)));
  const got=await Promise.all(jobs);
  if(style==='tune'){
    const avg=k=>got[0][k].map((_,n)=>mean(got.map(x=>x[k][n]).filter(x=>x)));
    console.log('climb',JSON.stringify(avg('climb').map(x=>Math.round(x*100)/100)));console.log('elite',JSON.stringify(avg('elite').map(x=>Math.round(x*100)/100)));process.exit();
  }
  const all=got.flat(),pc=l=>`${(100*mean(l)).toFixed(0).padStart(3)}%`;
  // Every battle that was won, of all the games. It tells two ways to play apart sooner than how many cleared a sector.
  {const w=[];for(const x of all){if(!x.i)w.push(0);w[w.length-1]+=x.fights-x.lost;}const m=mean(w),d=Math.sqrt(mean(w.map(x=>(x-m)**2))/w.length);console.log(`wins a game ${m.toFixed(2)} ±${d.toFixed(2)}`);}
  for(let i=0;i<last;i++){
    const at=all.filter(x=>x.i===i);if(!at.length)break;
    const of=k=>at.flatMap(x=>x.first[k]??[]),m=k=>mean(at.map(x=>x[k])).toFixed(1);
    const sum=k=>at.reduce((n,x)=>n+x[k],0),won=sum('fights')-sum('lost');
    console.log(`${i+1} runs left ${at.length}/${all.filter(x=>!x.i).length} withdrew ${at.reduce((n,x)=>n+(x.fled??0),0)} done ${pc(at.map(x=>+x.done))}  first try: early ${pc(of('early'))} late ${pc(of('late'))} elite ${pc(of('elite'))} raid ${pc(of('raid'))} boss ${pc(of('boss'))}  boss tries ${m('tries')} (max ${Math.max(...at.map(x=>x.tries))})  battles ${m('fights')} lost ${m('lost')} fell ${m('fell')} held ${m('held')}/${m('size')}`);
    console.log(`    played ${(sum('played')/sum('fights')).toFixed(1)}  fallen a win ${(sum('fellWon')/won).toFixed(2)} a loss ${(sum('fellLost')/Math.max(1,sum('lost'))).toFixed(2)}  rebuilt ${m('rebuilt')} mended ${m('mended')} for ${m('mendCost')}, hurt after a battle ${(100*sum('hurt')/sum('fights')).toFixed(0)}% flag ${(100*sum('flagHurt')/sum('fights')).toFixed(0)}% passed ${m('passed')} retired ${m('retired')} reserves ${m('lent')}  deck ${m('deck')} (thinnest ${Math.min(...at.map(x=>x.thin))}, mean ${m('thin')})  level ${m('level')} flag ${m('flag')} modules ${m('mods')}  scrap ${m('scrap')} income ${m('income')} command ${m('command')} might ${m('might')}`);
  }
}else{
  const isWing=k=>k==='fighters'||k==='bombers';
  const {players,style,last,rules,tier}=workerData,_=Object.assign(R.reach,rules.reach??{}),___=Object.assign(R.mending,rules.mending??{}),__=rules.mercy&&(mercy.of=rules.mercy),prefer=process.env.PREFER,doctrine=process.env.DOCTRINE,suits=(o,g)=>isWing(o.kind)&&g.cards.filter(c=>isWing(c.kind)&&!c.down).length>=4?0:[o.kind??o,...(o.mods??[])].filter(k=>combosOf(k).includes(prefer)).length,smart=style!=='casual'&&style!=='taps'&&style!=='tune',out=[];
  const spots={front:[1,2,0,3],back:[1,0,2],wings:[0,1]};
  // The cards of the hand in some order, on places nobody thought about.
  const fill=(g,wild)=>{
    R.clearBoard(g);
    for(const id of shuffle(g.hand)){const c=R.card(g,id);if(!R.affordable(g,c))continue;
      const free=R.rowsFor(c.kind).flatMap(row=>g[row].map((s,i)=>s?null:{row,i})).filter(Boolean);
      if(free.length){const s=wild?pick(free):R.firstSeat(g,c.kind);R.place(g,id,s.row,s.i);}}
  };
  // Loose modules go on what is there to stay: the flagship first, then the best.
  // Modules move freely in a refit, and who plays well puts them on the best ships.
  const equip=g=>{if(smart)for(const c of R.deck(g))c.modules=[];for(const c of R.loose(g).sort((a,b)=>b.level-a.level)){
    const seats=[...(R.room(g,g.flag,c.kind)?[g.flag]:[]),...R.deck(g).map(x=>R.seatFor(g,x.id)).filter(s=>R.room(g,s,c.kind)).sort((a,b)=>worthOf(g,R.card(g,b.id))-worthOf(g,R.card(g,a.id)))];
    if(seats.length)R.fit(g,c.id,smart?seats[0]:pick(seats));}};
  const worthOf=(g,c)=>cards[c.kind].cost*(1+.3*(c.level-1))+.6*c.modules.length+(c.kind==='medic'?.5:0);
  const snap=g=>Object.fromEntries(['front','back','wings'].map(r=>[r,g[r].map(s=>s&&s.id)])),put=(g,x)=>{for(const r in x)g[r]=x[r].map(id=>id&&R.seatFor(g,id));};
  const build=(g,e)=>{
    if(!smart){fill(g);return 0;}
    R.auto(g);let best=snap(g),top=odds(R.fleet(g),e,24);
    for(let i=0;i<14&&top<.96;i++){fill(g,true);const o=odds(R.fleet(g),e,24);if(o>top){top=o;best=snap(g);}}
    put(g,best);return top;
  };
  // What a thinner, a hoarder and a player in between do with a ship they are shown.
  const wants=(g,o)=>{const c={kind:o.kind,level:o.level,modules:o.mods},mine=R.deck(g).map(c=>worthOf(g,c)),n=mine.length,size=R.handSize(g);
    if(!smart||style==='fat')return true;const at=worthOf(g,c),avg=mean(mine);return n<size+2||at>=avg*(style==='thin'?1.25:.8)||n<size+4&&at>=avg*.6;};
  // Who plays well mends the flagship and what is badly hurt before anything else.
  // The others mend whatever they come to.
  const mend=(g,log)=>{if(rules.wear===false)return R.mendAll(g);if(rules.mend===false)return;
    for(const c of R.hurts(g).sort((a,b)=>smart?(b===g.flag)-(a===g.flag)||worthOf(g,b.kind?b:{...b,kind:'cruiser',modules:[]})*b.hurt-worthOf(g,a.kind?a:{...a,kind:'cruiser',modules:[]})*a.hurt:Math.random()-.5)){
      if(smart&&c!==g.flag&&c.hurt<.25)continue;const p=R.repairPrice(g,c);if(R.repair(g,c)){log.mended++;log.mendCost+=p;}}};
  const spend=(g,log)=>{
    if(log){log.hurt+=mean([g.flag,...R.deck(g).filter(c=>cards[c.kind].type==='ship')].map(c=>c.hurt??0));log.flagHurt+=g.flag.hurt??0;}
    mend(g,log??{mended:0,mendCost:0});equip(g);
    if(style==='thin')for(let k=0;k<2&&R.canRetire(g)&&R.deck(g).length>R.handSize(g)+1&&R.retirePrice(g)<=g.scrap;k++)R.retire(g,R.deck(g).sort((a,b)=>worthOf(g,a)-worthOf(g,b))[0]);
    if(style==='smart'&&R.deck(g).length>R.handSize(g)+4&&R.retirePrice(g)<=g.scrap*.6)R.retire(g,R.deck(g).sort((a,b)=>worthOf(g,a)-worthOf(g,b))[0]);
    if(R.canPin(g)&&smart&&!g.pin){const c=R.deck(g).sort((a,b)=>worthOf(g,b)-worthOf(g,a))[0];if(c&&style!=='nopin')g.pin=c.id;}
    for(let k=0;k<20;k++){
      if(g.battle>2&&Math.random()<.3&&R.starPrice(g)<=g.scrap){R.buyStar(g);continue;}
      const f={...g.flag,kind:'flagship',flag:true},ships=R.deck(g),all=[f,...ships,...ships.flatMap(c=>c.modules).map(id=>R.card(g,id)),...g.flag.modules.map(id=>R.card(g,id))].filter(c=>R.price(g,c)<=g.scrap);
      const mine=style==='flag'?all.filter(c=>c.flag||g.flag.modules.includes(c.id)):all;
      if(!mine.length)break;
      const c=pick(mine);
      if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);
    }
  };
  const chance=(g,e,n=24)=>odds(R.fleet(R.likely(g)),e,n);
  function battle(g,log,kind){
    const e=R.enemy(g),f=M.target(g);
    let p=build(g,e);
    // A poor hand goes back once: the weakest of it.
    if(smart&&!g.redrawn&&p<.75&&R.spare(g)){R.redrawHand(g,[...g.hand].sort((a,b)=>worthOf(g,R.card(g,a))-worthOf(g,R.card(g,b))).slice(0,2));p=build(g,e);}
    if(kind)(log.first[kind]??=[]).push(odds(R.fleet(g),e,60));
    const r=fight(R.fleet(g),e),won=!g.battle||r.winner===0,gain=R.spoils(f.n,won,f.kind),size=R.all(g).length;
    g.scrap+=gain+M.income(g);g.xp+=fame(f.n,won,{left:.5,elite:f.kind==='elite'});log.fights++;log.played+=size;
    if(g.battle&&r.sides[0][0].hp<=0)log.over=true;if(!won&&!log.over)log.fled=(log.fled??0)+1;
    const {gone}=R.fallen(g,r.units);log[won?'fellWon':'fellLost']+=gone.length;if(!won)log.lost++;
    // Rebuild what is worth it, the best first.
    if(rules.rebuild!==false)for(const c of [...gone].sort((a,b)=>worthOf(g,b)-worthOf(g,a))){const thin=worthOf(g,c)<mean(R.deck(g).map(c=>worthOf(g,c)))*(style==='thin'?1:.75)&&R.deck(g).length>R.handSize(g);if((!smart||!thin)&&R.rebuildPrice(g,c)<=g.scrap*(smart?.8:1)&&R.rebuild(g,c))log.rebuilt++;}
    R.salvaged(g);
    if(won&&!f.plain){
      g.wins=(g.wins??-1)+1;const w=g.gifts=R.rewards(g,f.n,{kind:f.kind,won:g.wins});for(const k of R.firsts)if(w.picks.at(-1)?.includes(k))g.seen[k]=true;
      if(w.doctrines&&!doctrine){R.adopt(g,pick(w.doctrines));if(w.kind==='elite')g.taught=true;}
      if(w.picks.length>2){const o=pick(w.picks.splice(0,1)[0]);R.give(g,o.kind,o.level,o.mods);}
      const liked=prefer&&[...w.picks[0]].sort((a,b)=>suits(b,g)-suits(a,g))[0],o=liked&&suits(liked,g)?liked:smart?[...w.picks[0]].sort((a,b)=>worthOf(g,{...b,modules:b.mods})-worthOf(g,{...a,modules:a.mods}))[0]:pick(w.picks[0]);
      if(liked&&suits(liked,g)||wants(g,o))R.give(g,o.kind,o.level,o.mods);else{R.pass(g);log.passed++;}
      if(w.picks[1]){const l=prefer?w.picks[1].filter(o=>suits(o,g)):[];R.give(g,pick(l.length?l:w.picks[1]),w.level);}
      g.gifts=null;
    }
    M.fought(g,won);spend(g,log);R.deal(g);log.lent+=g.hand.filter(id=>R.card(g,id).lent).length;
    return won;
  }
  function sector(g){
    const m=M.realm(g),i=m.i,seen=new Set(),log={i,plan:m.plan,size:m.cells.length,first:{},turns:0,fights:0,lost:0,raids:0,fell:0,tries:0,done:false,played:0,fellWon:0,fellLost:0,rebuilt:0,mended:0,mendCost:0,hurt:0,flagHurt:0,passed:0,lent:0,thin:99};
    while(log.turns<90){
      if(M.enemyTurn(g)){log.raids++;battle(g,log,'raid');if(log.over&&rules.over!==false)break;continue;}
      log.fell+=(m.fell??[]).length;m.fell=[];
      const d=R.deck(g);log.thin=Math.min(log.thin,d.length);
      log.turns++;Object.assign(log,{might:100*M.might(m),held:M.mine(m).length,scrap:g.scrap,income:M.income(g),deck:d.length,level:mean(d.map(c=>c.level)),flag:g.flag.level,mods:mean(d.map(c=>c.modules.length)),command:R.command(g),retired:g.retired??0});
      let to=m.aim?.to;
      if(to===undefined){
        const l=M.open(m),boss=M.boss(m);
        if(!smart){to=pick(l);if(style==='taps'){const at=l.map(k=>[m.cells[k].guard?chance(g,R.met(M.guardOf(g,k)),40):.8,k]);to=at.sort((a,b)=>b[0]-a[0])[0][1];}}
        else{
          const of=l.map(k=>({k,c:m.cells[k],p:m.cells[k].guard?chance(g,R.met(M.guardOf(g,k)),40):1}));
          const safe=rules.over===false?1:6,worth=x=>x.p**safe*(x.k===boss?x.p>(safe>1?.93:.55)?1.6:safe>1?.7:.2:x.c.kind==='elite'?1.25:!x.c.guard?.85:x.c.guard.plain?.7:1)*(M.raidFrom(m,x.k)?1.35:1);
          to=of.sort((a,b)=>worth(b)-worth(a))[0].k;
        }
        if(m.cells[to].guard)M.aim(g,to);
        else{
          if(M.land(g,to)){const s=W.arrive(g);
            if(s.kind==='yard'){if(style==='thin'&&R.canRetire(g))R.retire(g,R.deck(g).sort((a,b)=>worthOf(g,a)-worthOf(g,b))[0],true);else{const c=pick(W.better(g));if(c)c.level++;}}
            if(s.kind==='dock')W.dock(g,rules.mend!==false&&R.repairSum(g)>W.queuePay(g)*.7);
            if(s.kind==='wreck')while(W.rooms[s.room]&&!s.trap&&(smart?s.room<2||(g.flag.hurt??0)<.2:Math.random()<.7))W.search(g);
            if(s.kind==='trade')s.stock.forEach((x,k)=>Math.random()<.5&&(!x.mods||wants(g,x))&&W.buy(g,k));
            if(s.kind==='event'){
              // Whoever never mends gets no help from others with it either.
              const had=new Map([g.flag,...g.cards].map(c=>[c,c.hurt??0]));
              W.choose(g,pick([0,1].filter(k=>!(W.events[s.event].options[k].can?.(g)===false)&&!(rules.mend===false&&k===0&&W.events[s.event].title==='Floating workshop'))));
              if(rules.mend===false)for(const c of [g.flag,...g.cards])if((had.get(c)??0)>(c.hurt??0))c.hurt=had.get(c);}
            if(rules.wear===false)R.mendAll(g);
            delete m.stop;}
          continue;
        }
      }
      const c=m.cells[to],kind=seen.has(to)||c.guard.plain?null:c.kind==='fight'?c.n%legs<3?'early':'late':c.kind;seen.add(to);
      if(c.kind==='boss')log.tries++;
      battle(g,log,kind);if(log.over&&rules.over!==false){log.at=kind;break;}
      if(g.map!==m){log.done=true;break;}
    }
    out.push(log);return log.done;
  }
  // For the tuning there is no map: one battle after the other, all won.
  function step(g,n){
    const place=n%legs===legs-1?{kind:'boss',of:0}:{kind:'fight',of:n%legs?1+Math.floor(Math.random()*3):0},e=enemyFleet(n,undefined,place);
    fill(g);const r=fight(R.fleet(g),e);g.scrap+=R.spoils(n,true,place.kind)+Math.round(R.spoils(n,true)*.25);g.xp+=fame(n,true,{left:.5});
    const {gone}=R.fallen(g,r.units);for(const c of gone)R.rebuild(g,c);R.salvaged(g);
    const w=R.rewards(g,n,{kind:place.kind,won:n});for(const k of R.firsts)if(w.picks[1]?.includes(k))g.seen[k]=true;
    const o=pick(w.picks[0]);R.give(g,o.kind,o.level,o.mods);if(w.picks[1])R.give(g,pick(w.picks[1]),w.level);
    g.battle=g.best=n+1;g.maps=sectorOf(n+1);spend(g);R.deal(g);
  }
  if(style==='tune'){
    // All the players go at the same pace. At each step the enemy becomes as
    // strong as the wanted chance on the first try says.
    const wanted=n=>{const s=sectorOf(n),x=n%legs;return (rules.want??0)+(x===legs-1?[.55,.5,.47][Math.min(s,2)]:s?(s>1?.68:.72)-.022*x:n?.92-.035*n:1);};
    const all=Array.from({length:players},()=>R.fresh()),elite=[];climb.length=last;climb.fill(1);
    const solve=(at,want)=>{
      let a=.2,b=8;
      for(let k=0;k<8;k++){const m=Math.sqrt(a*b),level=c=>levelOf(c.power*m);
        const o=mean(at.map(([fleet,n,place,foe])=>odds(fleet,enemyFleet(n,level(foe),place),12)));if(o>want)a=m;else b=m;}
      return Math.sqrt(a*b);
    };
    for(let n=0;n<last;n++){
      if(n){
        const tries=all.map(g=>R.fleet({...g,...R.suggest(g)})),them=foes[sectorOf(n)%foes.length];
        const against=(kind,list)=>tries.map((f,i)=>[f,n,{kind,of:list.length>1&&kind==='fight'?1+i%3:i%list.length},list.length>1&&kind==='fight'?list[1+i%3]:list[i%list.length]]);
        const boss=n%legs===legs-1;
        climb[n]=solve(against(boss?'boss':'fight',boss?[them.boss]:them.fights),Math.min(.97,wanted(n)));
        elite.push(boss?0:solve(against('elite',them.elites),wanted(n)-.22)/climb[n]);
      }
      for(const g of all)step(g,n);
    }
    parentPort.postMessage({climb:[...climb],elite});
  }else{
    for(let p=0;p<players;p++){const g=R.fresh({admiral:process.env.ADMIRAL||'home',danger:+(process.env.DANGER??0)});g.maps=tier;if(doctrine&&doctrine!=='none')R.adopt(g,doctrine);while(sectorOf(g.battle)<last&&sector(g));}
    parentPort.postMessage(out);
  }
}

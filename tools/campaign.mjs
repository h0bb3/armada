// Plays the campaign many times and prints how hard each sector is.
//   node tools/campaign.mjs [players] [style] [sectors] [tier]
// casual attacks anything, plays the hand as it lies, takes any ship. taps does
// the same but goes where the number on the map is highest. smart tries some
// places, sends a poor hand back, passes on weak ships and takes what the chances
// say. fat never says no to a ship, thin pays to keep the deck small, flag puts
// every bit of scrap into the flagship, nopin never pins. Several threads play
// at the same time. PREFER=ion takes what belongs to that synergy (combos.js)
// when it can, DOCTRINE=wings begins with that doctrine and takes no other
// (none: never one). AWAY=.4 is the chance below which the boss that came is fled from. ADMIRAL=iron and DANGER=3 are chosen as when a game begins (admirals.js). RULES='{"rebuild":false}' plays without rebuilding.
// TREE=full plays with every star of the tech tree (tree.js; spine, inner, or the
// names of constellations: see treeOf), and BLUEPRINT=pack begins with that blueprint.
// DRESS=none lets Auto place the ships and leaves the modules in the hand.
// DUMP=file keeps the games as they were before each battle, for tools/spread.mjs.
import {writeFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {fight,odds,dice} from '../src/fleet/combat.js';
import {cards,climb,foes,enemyFleet} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import {charge,deserted,leaveAt} from '../src/fleet/hindsight.js';
import {readiness,scale} from '../src/fleet/ready.js';
import {combosOf} from '../src/fleet/combos.js';
import * as T from '../src/fleet/tree.js';
const coresFor=T.worth;
// The stars a player begins with. full: all of them. spine: the module, the
// blueprint and the doctrine of every constellation, which is what the first
// tree had. inner: what lies nearest Home, and the bridges there. A name of a
// constellation (pack, ion ...): all of its own stars. Several with commas.
// LIT=pack.FB,ion.C says which of two, and which crown, is in use.
function treeOf(spec){
  const rec={},own={};if(!spec||spec==='none')return rec;
  for(const part of spec.split(',')){
    const l=part==='full'?T.stars:part==='spine'?T.stars.filter(s=>['G','B','D'].includes(s.slot)):part==='inner'?T.stars.filter(s=>['G','L','R'].includes(s.slot)||/^x/.test(s.id)):T.stars.filter(s=>s.style===part||s.id===part);
    if(!l.length)throw new Error(`TREE=${part}: no such stars`);for(const s of l)if(s.id!=='home')own[s.id]=1;
  }
  rec.tree={v:2,cores:0,own,lit:Object.fromEntries((process.env.LIT??'').split(',').filter(Boolean).map(id=>[T.star(id).group,id]))};T.tidy(rec);return rec;
}
import {bosses} from '../src/fleet/bosses.js';
import {fame,legs,actOf} from '../src/fleet/career.js';
import {acts} from '../src/fleet/charts.js';
// REST=2-3,3,3-4,1 and BACK=2,2,2-3,1: how long each boss gathers its fleet and takes
// systems back, to try other paces. BOSS=1.4,1.6,1.6,1.7: how strong they are (whole in realm.js).
for(const k of ['rest','back'])process.env[k.toUpperCase()]?.split(',').forEach((n,i)=>acts[i][k]=[+n.split('-')[0],+n.split('-').at(-1)]);
process.env.BOSS?.split(',').forEach((n,i)=>M.whole[i]=+n);
// PAY=.07,.05,.045,.045: the share of a battle's spoils that a system pays every round (yields in realm.js).
process.env.PAY?.split(',').forEach((n,i)=>M.yields[i]=+n);
const pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:NaN;
if(isMainThread){
  const players=+(process.argv[2]??80),style=process.argv[3]??'casual',last=+(process.argv[4]??4),tier=0,threads=+(process.env.THREADS??8),rules=JSON.parse(process.env.RULES??'{}');
  const jobs=Array.from({length:threads},()=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{players:Math.ceil(players/threads),style,last,rules,tier}}).on('message',ok).on('error',no)));
  const got=await Promise.all(jobs);
  if(process.env.DUMP){writeFileSync(process.env.DUMP,JSON.stringify(got.flat().flatMap(x=>x.states??[])));for(const x of got.flat())delete x.states;}
  const all=got.flat(),pc=l=>`${(100*mean(l)).toFixed(0).padStart(3)}%`;
  // Every battle that was won, of all the games. It tells two ways to play apart sooner than how many cleared a sector.
  {const w=[];for(const x of all){if(!x.i)w.push(0);w[w.length-1]+=x.fights-x.lost;}const m=mean(w),d=Math.sqrt(mean(w.map(x=>(x-m)**2))/w.length);const c=[];for(const x of all){if(!x.i)c.push(0);c[c.length-1]+=x.cores??0;}c.sort((a,b)=>a-b);console.log(`wins a game ${m.toFixed(2)} ±${d.toFixed(2)}  cores a game ${mean(c).toFixed(0)}, half of them under ${c[c.length>>1]}`);}
  {const n=all.filter(x=>!x.i).length,won=all.filter(x=>x.i===3&&x.done),runs=[];for(const x of all){if(!x.i)runs.push([]);runs.at(-1).push(x);}
    const full=runs.filter(r=>r.at(-1).i===3&&r.at(-1).done).map(r=>r.reduce((k,x)=>k+x.fights,0));
    console.log(`WAR won ${(100*won.length/n).toFixed(0)}%  got through act ${[0,1,2,3].map(i=>(100*all.filter(x=>x.i===i&&x.done).length/Math.max(1,all.filter(x=>x.i===i).length)).toFixed(0)).join(' ')}  battles in a won war ${mean(full).toFixed(1)}, an act ${[0,1,2,3].map(i=>mean(all.filter(x=>x.i===i&&x.done).map(x=>x.fights)).toFixed(1)).join(' ')}  lost to ${Object.entries(all.reduce((o,x)=>{if(x.over)o[x.i+1+(x.at??'')]=(o[x.i+1+(x.at??'')]??0)+1;return o;},{})).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+':'+v).join(' ')}`);}
  if(process.env.LOOK)for(let i=0;i<4;i++)for(const [what,l] of [['won',all.filter(x=>x.i===i&&x.done)],['lost to the boss',all.filter(x=>x.i===i&&x.at==='boss')]]){const by={};for(const x of l)for(const y of x.look??[])(by[y[0]]??=[]).push(y);
    console.log(`act ${i+1} ${what} ${l.length}: `+Object.keys(by).sort((a,b)=>b-a).map(k=>`${k} left ${(100*mean(by[k].map(y=>y[1]))).toFixed(0)}% ready ${mean(by[k].map(y=>y[2])).toFixed(2)} scrap ${mean(by[k].map(y=>y[3])).toFixed(0)}`).join(' | '));}
  if(process.env.EVEN){const by={};for(const x of all)for(const [n,kind,even,is] of x.even??[])(by[n+kind[0]]??=[]).push([even,is]);
    console.log(Object.entries(by).sort((a,b)=>parseInt(a[0])-parseInt(b[0])).map(([k,l])=>{const v=l.map(x=>x[0]).sort((a,b)=>a-b),q=p=>v[Math.floor(p*(v.length-1))].toFixed(2);return `${k} n${l.length} even ${q(.2)} ${q(.5)} ${q(.8)}  is ${mean(l.map(x=>x[1])).toFixed(2)}`;}).join('\n'));}
  for(let i=0;i<last;i++){
    const at=all.filter(x=>x.i===i);if(!at.length)break;
    const of=k=>at.flatMap(x=>x.first[k]??[]),m=k=>mean(at.map(x=>x[k])).toFixed(1);
    const sum=k=>at.reduce((n,x)=>n+(x[k==='away0'?'away':k]??0),0),won=sum('fights')-sum('lost');
    console.log(`${i+1} runs left ${at.length}/${all.filter(x=>!x.i).length} away ${(sum('away0')/at.length).toFixed(1)} withdrew ${at.reduce((n,x)=>n+(x.fled??0),0)} done ${pc(at.map(x=>+x.done))}  first try: early ${pc(of('early'))} late ${pc(of('late'))} elite ${pc(of('elite'))} raid ${pc(of('raid'))} boss ${pc(of('boss'))}  boss tries ${m('tries')} (max ${Math.max(...at.map(x=>x.tries))})  turns ${m('turns')} (max ${Math.max(...at.map(x=>x.turns))}) struck ${pc(at.map(x=>+(x.struck>0)))} came ${(sum('came')/at.length).toFixed(2)} (${(100*sum('chose')/Math.max(1,sum('came'))).toFixed(0)}% by choice) waited ${(sum('waited')/at.length).toFixed(1)}  battles ${m('fights')} lost ${m('lost')} fell ${m('fell')} held ${m('held')}/${m('size')}`);
    console.log(`    played ${(sum('played')/sum('fights')).toFixed(1)}  fallen a win ${(sum('fellWon')/won).toFixed(2)} a loss ${(sum('fellLost')/Math.max(1,sum('lost'))).toFixed(2)}  rebuilt ${m('rebuilt')} mended ${m('mended')} for ${m('mendCost')}, hurt after a battle ${(100*sum('hurt')/sum('fights')).toFixed(0)}% flag ${(100*sum('flagHurt')/sum('fights')).toFixed(0)}% passed ${m('passed')} retired ${m('retired')} reserves ${m('lent')}  deck ${m('deck')} (thinnest ${Math.min(...at.map(x=>x.thin))}, mean ${m('thin')})  level ${m('level')} flag ${m('flag')} modules ${m('mods')}  scrap ${m('scrap')} income ${m('income')} command ${m('command')} might ${m('might')}`);
  }
}else{
  const isWing=k=>k==='fighters'||k==='bombers';
  const {players,style,last,rules,tier}=workerData,___=Object.assign(R.mending,rules.mending??{}),__=rules.climb&&climb.splice(0,climb.length,...rules.climb.length?rules.climb:climb.map(x=>x*rules.climb)),prefer=process.env.PREFER,doctrine=process.env.DOCTRINE,suits=(o,g)=>isWing(o.kind)&&g.cards.filter(c=>isWing(c.kind)&&!c.down).length>=4?0:[o.kind??o,...(o.mods??[])].filter(k=>combosOf(k).includes(prefer)).length,smart=style!=='casual'&&style!=='taps'&&style!=='tune',out=[];
  const spots={front:[1,2,0,3],back:[1,0,2],wings:[0,1]};
  // The cards of the hand in some order, on places nobody thought about.
  const fill=(g,wild)=>{
    R.clearBoard(g);
    for(const id of shuffle(g.hand)){const c=R.card(g,id);if(!R.affordable(g,c))continue;
      const free=R.rowsFor(c.kind).flatMap(row=>g[row].map((s,i)=>s?null:{row,i})).filter(Boolean);
      if(free.length){const s=wild?pick(free):R.firstSeat(g,c.kind);R.place(g,id,s.row,s.i);}}
    if(process.env.MODULES!=='none')equip(g,wild);
  };
  // The module cards of this battle go on ships of the board, in some order.
  const equip=(g,wild)=>{for(const c of shuffle(R.kit(g))){const seats=R.onBoard(g,c.kind).filter(s=>R.pays(g,c,s)&&!R.idle(g,s,c,true));if(seats.length&&!(wild&&Math.random()<.15))R.fit(g,c.id,pick(seats));}};
  // A carrier is worth its price to whoever has the wings for it.
  const costOf=(g,c)=>c.kind==='carrier'&&R.deck(g).filter(x=>cards[x.kind].type==='wing').length<3?1.8:cards[c.kind].cost;
  const worthOf=(g,c)=>costOf(g,c)*(1+.3*(c.level-1))+.6*c.modules.length+(c.kind==='medic'?.5:0);
  const snap=R.layout,put=R.arrange;
  // How well a fleet does: that it wins, and then what is left of it.
  const looks=8,value=(f,e)=>{let n=0;for(let i=0;i<looks;i++){const r=fight(f,e,{rng:dice(i)}),l=r.sides[0].filter(u=>!u.wing);
    n+=(r.winner===0)+.35*l[0].hp/l[0].max+.25*mean(l.slice(1).map(u=>u.hp/u.max).concat(l.length>1?[]:0));}return n/looks;};
  const build=(g,e)=>{
    // auto thinks of everything but where the ships stand.
    if(style==='auto'||style==='taps'){R.auto(g,process.env.DRESS!=='none');return odds(R.fleet(g),e,24);}
    if(!smart){fill(g);return odds(R.fleet(g),e,24);}
    R.auto(g);let best=snap(g),top=value(R.fleet(g),e);
    for(let i=0;i<20;i++){fill(g,true);const o=value(R.fleet(g),e);if(o>top){top=o;best=snap(g);}}
    put(g,best);return odds(R.fleet(g),e,24);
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
    mend(g,log??{mended:0,mendCost:0});
    if(style==='thin')for(let k=0;k<2&&R.canRetire(g)&&R.deck(g).length>R.handSize(g)+1&&R.retirePrice(g)<=g.scrap;k++)R.retire(g,R.deck(g).sort((a,b)=>worthOf(g,a)-worthOf(g,b))[0]);
    if(style==='smart'&&R.deck(g).length>R.handSize(g)+4&&R.retirePrice(g)<=g.scrap*.6)R.retire(g,R.deck(g).sort((a,b)=>worthOf(g,a)-worthOf(g,b))[0]);
    if(R.canPin(g)&&smart&&!g.pin){const c=R.deck(g).sort((a,b)=>worthOf(g,b)-worthOf(g,a))[0];if(c&&style!=='nopin')g.pin=c.id;}
    for(let k=0;k<20;k++){
      if(g.battle>2&&Math.random()<.3&&R.starPrice(g)<=g.scrap){R.buyStar(g);continue;}
      const f={...g.flag,kind:'flagship',flag:true},ships=R.deck(g),all=[f,...ships,...R.modules(g)].flat().filter(c=>R.price(g,c)<=g.scrap);
      const mine=style==='flag'?all.filter(c=>c.flag):all;
      if(!mine.length)break;
      const c=pick(mine);
      if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);
    }
  };
  // What is new is in the first hand. The deal forgets it.
  let fresh=[];const deal=g=>{fresh=[...(g.fresh??[])];R.deal(g);};
  // As the button that lights up in charging (game.js).
  const calls=r=>{const [us,them]=r.sides.map(l=>l[0]),hp=new Map(r.units.filter(u=>!u.wing).map(u=>[u,u.hp0])),of=u=>hp.get(u)/u.max,rest=l=>l.filter(u=>!u.wing&&u.row!=='flag').map(of);
    const lit=()=>of(us)<.6&&of(us)<of(them)||deserted(...r.sides.map(rest));
    // It can be lit from the start, 7.5 seconds before the first shot (openAt in stage.js).
    if(lit())return .8-7.5;
    // Nobody sees what a rally takes back at once.
    for(const [i,m] of r.marks.entries()){if(hp.has(m.u))hp.set(m.u,m.hp);if(r.marks[i+1]?.t!==m.t&&lit())return m.t+.8;}return null;};
  const power=f=>(f.kind==='boss'?foes[f.pic].boss:foes[f.pic][f.kind+'s'][f.of]).power;
  const chance=(g,e,n=24)=>odds(R.fleet(R.likely(g)),e,n);
  function battle(g,log,kind){
    const e=R.enemy(g),f=M.target(g);
    if(process.env.DUMP&&g.battle)(log.states??=[]).push({style,fresh,g:structuredClone(g)});
    let p=build(g,e);
    // A poor hand goes back once: the weakest of it.
    if(smart&&!g.redrawn&&p<.75&&R.spare(g)){R.redrawHand(g,[...g.hand].sort((a,b)=>worthOf(g,R.card(g,a))-worthOf(g,R.card(g,b))).slice(0,2));p=build(g,e);}
    // The boss has come too soon: away from it, for a system and a ship.
    if(M.cornered(g.map)&&rules.away!==false&&p<+(process.env.AWAY??(smart?.4:.2))&&M.escape(g)){log.away=(log.away??0)+1;R.rearguard(g);M.left(g);R.regroup(g);spend(g,log);deal(g);return false;}
    if(kind)(log.first[kind]??=[]).push(odds(R.fleet(g),e,60));
    // EVEN=1: how strong the same enemy could be for an even fight (climb in cards.js).
    if(process.env.EVEN&&!f.plain){let a=.05,b=30;const at=l=>odds(R.fleet(g),{...enemyFleet(f.n,l,f),hull:e.hull},8);for(let i=0;i<8;i++){const m=Math.sqrt(a*b);if(at(m)>.5)a=m;else b=m;}
      (log.even??=[]).push([process.env.EVEN==='2'?String(Math.floor(f.n/7))+'.'+f.pic+'.'+f.of:f.n,f.kind,(1+.3*(Math.sqrt(a*b)-1))/power(f),(1+.3*(f.level-1))/power(f)]);}
    let r=fight(R.fleet(g),e,{log:true,seed:Math.floor(Math.random()*2**32)});
    // Who plays well leaves a battle that goes badly, a moment after seeing it (hindsight.js).
    if((smart&&style!=='taps'||process.env.LEAVES)&&g.battle&&rules.flee!==false&&rules.away!==false&&M.escape(g)){const x=calls(r);if(x!==null&&x+charge<r.t)r=leaveAt(r,Math.max(0,x+charge));}
    if(r.fled){log.fights++;log.lost++;log.fled=(log.fled??0)+1;log.played+=R.all(g).length;const {gone}=R.fallen(g,r.units);log.fellLost+=gone.length;const cover=R.rearguard(g);M.left(g);R.based(g);for(const c of gone)if(c.id!==cover?.id&&R.rebuildPrice(g,c)<=g.scrap*.8&&R.rebuild(g,c))log.rebuilt++;R.salvaged(g);spend(g,log);deal(g);return false;}
    const won=!g.battle||r.winner===0,gain=R.earns(g,f.n,won,f.kind),size=R.all(g).length;if(r.spared)(g.run??={}).spared=true;
    g.scrap+=gain;g.xp+=Math.round(fame(f.n,won,{left:.5,elite:f.kind==='elite'})*(1+(R.lab(g).xp??0)));log.fights++;log.played+=size;
    if(g.battle&&r.sides[0][0].hp<=0)log.over=true;
    const {gone}=R.fallen(g,r.units);log[won?'fellWon':'fellLost']+=gone.length;if(!won)log.lost++;
    // Rebuild what is worth it, the best first.
    if(rules.rebuild!==false)for(const c of [...gone].sort((a,b)=>worthOf(g,b)-worthOf(g,a))){const thin=worthOf(g,c)<mean(R.deck(g).map(c=>worthOf(g,c)))*(style==='thin'?1:.75)&&R.deck(g).length>R.handSize(g);if((!smart||!thin)&&R.rebuildPrice(g,c)<=g.scrap*(smart?.8:1)&&R.rebuild(g,c))log.rebuilt++;}
    R.salvaged(g);
    if(won)log.cores=(log.cores??0)+coresFor(f.plain?'fight':f.kind,g.danger,g.records);
    if(won&&!f.plain){
      g.wins=(g.wins??-1)+1;const w=g.gifts=R.rewards(g,f.n,{kind:f.kind,won:g.wins});for(const k of R.firsts)if(w.picks.at(-1)?.includes(k))g.seen[k]=true;
      if(w.doctrines&&!doctrine){R.adopt(g,pick(w.doctrines));if(w.kind==='elite')g.taught=true;}
      if(w.picks.length>2){const o=pick(w.picks.splice(0,1)[0]);R.give(g,o.kind,o.level,o.mods);}
      const liked=prefer&&[...w.picks[0]].sort((a,b)=>suits(b,g)-suits(a,g))[0],o=liked&&suits(liked,g)?liked:smart?[...w.picks[0]].sort((a,b)=>worthOf(g,{...b,modules:b.mods})-worthOf(g,{...a,modules:a.mods}))[0]:pick(w.picks[0]);
      if(liked&&suits(liked,g)||wants(g,o))R.give(g,o.kind,o.level,o.mods);else{R.pass(g);log.passed++;}
      if(w.picks[1]){const l=prefer?w.picks[1].filter(o=>suits(o,g)):[];R.give(g,pick(l.length?l:w.picks[1]),w.level);}
      g.gifts=null;
    }
    M.fought(g,won);spend(g,log);deal(g);log.lent+=g.hand.filter(id=>R.card(g,id).lent).length;
    return won;
  }
  function sector(g){
    const m=M.realm(g),i=m.i,seen=new Set(),log={i,plan:m.plan,size:m.cells.length,first:{},turns:0,fights:0,lost:0,raids:0,fell:0,tries:0,came:0,chose:0,waited:0,done:false,played:0,fellWon:0,fellLost:0,rebuilt:0,mended:0,mendCost:0,hurt:0,flagHurt:0,passed:0,lent:0,thin:99};
    let could=0;while(log.turns<90&&log.fights<40){
      if(M.pressed(m)){const boss=M.cornered(m);if(boss){log.tries++;log.came++;log.chose+=could;}else log.raids++;battle(g,log,boss?'boss':'raid');if(log.over&&rules.over!==false){log.at=boss?'boss':'raid';break;}if(g.map!==m||g.won){log.done=true;break;}continue;}
      log.fell+=(m.fell??[]).length;m.fell=[];
      const d=R.deck(g);log.thin=Math.min(log.thin,d.length);
      log.turns++;Object.assign(log,{might:100*M.might(m),held:M.mine(m).length,scrap:g.scrap,income:M.income(g),deck:d.length,level:mean(d.map(c=>c.level)),flag:g.flag.level,mods:R.modules(g).length,command:R.command(g),retired:g.retired??0});
      // LOOK=1: turn by turn, the chance against the boss and how strong a boss would be even.
      if(process.env.LOOK){(log.look??=[]).push([M.toGo(m),chance(g,R.met(M.guardOf(g,M.boss(m))),24),readiness(R.samples(g),M.trials(g,scale)),g.scrap]);}
      let to=m.aim?.to;
      // Whether the fleet could have been somewhere else than where the boss gets it, or gone to it first.
      could=+[...M.mine(m),...M.open(m)].some(k=>k===M.boss(m)||!M.march(m,k).met);
      if(to===undefined){
        const l=M.open(m),boss=M.boss(m);
        if(!smart){to=pick(l);if(l.length&&style==='taps'){const at=l.map(k=>[M.guardAt(m,k)?chance(g,R.met(M.guardOf(g,k)),40):.8,k]);to=at.sort((a,b)=>b[0]-a[0])[0][1];}}
        else{
          const of=l.map(k=>({k,c:m.cells[k],p:M.guardAt(m,k)?chance(g,R.met(M.guardOf(g,k)),40):1}));
          // Its arrow is known, so whoever takes something new is not where it goes. What
          // counts is what is left to stand on after it, and when to go for it.
          const keen=+(process.env.KEEN??.15),run=k=>k===boss?1:1+keen*Math.min(3,M.march(m,k).away-1)/3;
          const safe=rules.over===false?1:4,worth=x=>x.p**safe*run(x.k)*(x.k===boss?x.p>+(process.env.STRIKE??.8)&&M.toGo(m)<4?1.3:.3:x.c.kind==='elite'?1.25:!x.c.guard?.85:x.c.guard.plain?.7:1)*(M.raidFrom(m,x.k)?1.35:1);
          to=of.sort((a,b)=>worth(b)-worth(a))[0]?.k;
          // When it has set out and the hand is poor: away from its arrow, to where it can be waited longest.
          if(!m.chief.rest){const hide=M.mine(m).filter(k=>!M.march(m,k).met).map(k=>[M.march(m,k).away,k]).sort((a,b)=>b[0]-a[0])[0];if(hide&&(to===undefined||worth(of[0])<+(process.env.HIDE??.5))){log.waited++;M.wait(g,hide[1]);R.regroup(g);spend(g,log);deal(g);continue;}}
        }
        if(to===undefined){M.wait(g);R.regroup(g);spend(g,log);deal(g);continue;}
        if(M.guardAt(m,to))M.aim(g,to);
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
          R.regroup(g);spend(g,log);deal(g);continue;
        }
      }
      const c=m.cells[to],chief=to===M.boss(m),kind=chief?'boss':seen.has(to)||c.guard.plain?null:c.kind==='fight'?c.n%legs<3?'early':'late':c.kind;if(!chief)seen.add(to);
      if(chief){log.tries++;log.struck=(log.struck??0)+1;}
      battle(g,log,kind);if(log.over&&rules.over!==false){log.at=kind??c.kind;break;}
      if(g.map!==m||g.won){log.done=true;break;}
    }
    out.push(log);return log.done;
  }
  {
    for(let p=0;p<players;p++){const rec=treeOf(process.env.TREE),g=R.fresh({admiral:process.env.ADMIRAL||'home',danger:+(process.env.DANGER??0),blueprint:process.env.BLUEPRINT,stars:T.tech(rec)});if(rec.tree)g.records.tree=structuredClone(rec.tree);if(process.env.FOUND!=='none'){g.records.felled=Object.fromEntries(bosses.map(b=>[b.key,1]));g.records.won={home:+(process.env.DANGER??0)-1};}g.maps=tier;if(doctrine&&doctrine!=='none')R.adopt(g,doctrine);while(!g.won&&actOf(g.battle)<last&&sector(g));}
    parentPort.postMessage(out);
  }
}

// Plays the whole campaign many times and prints how hard each battle is.
//   node tools/campaign.mjs [players] [smart|casual]
import {fight,odds} from '../src/fleet/combat.js';
import {cards,campaign as ten} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';
import {fame,sector,sectorOf} from '../src/fleet/career.js';
const campaign=Array.from({length:3},()=>ten).flat(); // the second and third time around too
const players=+(process.argv[2]??40),smart=process.argv[3]!=='casual',last=+(process.argv[4]??10);
// Levels to try, as JSON: used to tune the campaign.
if(process.argv[5])JSON.parse(process.argv[5]).forEach((v,i)=>ten[i].level=v);
const pick=l=>l[Math.floor(Math.random()*l.length)],shuffle=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function clear(g){g.front.fill(null);g.back.fill(null);g.wings.fill(null);g.flag.modules=[];}
function fill(g,again){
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
}
const snap=g=>JSON.stringify([g.flag,g.front,g.back,g.wings]),back=(g,s)=>{[g.flag,g.front,g.back,g.wings]=JSON.parse(s);};
function build(g){
  if(!smart){fill(g);return;}
  let best=snap(g),top=R.all(g).length?odds(R.fleet(g),R.enemy(g),14):-1;
  for(let i=0;i<14&&top<.95;i++){clear(g);fill(g);const o=odds(R.fleet(g),R.enemy(g),14);if(o>top){top=o;best=snap(g);}}
  back(g,best);
}
const tries=campaign.map(()=>[]),first=campaign.map(()=>[]),length=campaign.map(()=>[]),fielded=campaign.map(()=>[]),bills=campaign.map(()=>[]),hurts=campaign.map(()=>[]),levels=campaign.map(()=>[]);
for(let p=0;p<players;p++){
  const g=R.fresh();
  for(let n=0;n<last;n++){
    let tried=0;R.enemy(g);levels[n].push(g.foe.level);
    for(;;){
      build(g);tried++;
      const mine=R.fleet(g);
      if(tried===1)first[n].push(odds(mine,R.enemy(g),20));
      const r=fight(mine,R.enemy(g));length[n].push(r.t);
      const won=r.winner===0,gain=R.spoils(n,won);
      g.scrap+=gain;R.wear(g,r.units,gain,won);
      bills[n].push(R.bill(g)/gain);hurts[n].push(R.broken(g).length);
      if(!process.env.NOFIX)for(const c of R.broken(g))R.repair(g,c);
      if(!won)g.xp+=fame(n,false,{left:.5});
      if(won){
        const w=R.rewards(g,n);for(const k of ['brain','cloak'])if(w.picks[1].includes(k))g.seen[k]=true;
        for(const list of w.picks)R.give(g,pick(list),w.level);
        g.battle++;g.best=g.battle;g.xp+=fame(n,true);
      }
      // Spend on what is in the fleet.
      for(let k=0;k<20;k++){
        const mine=[g.flag&&{...g.flag,kind:'flagship',flag:true},...R.all(g).flatMap(s=>[s.id,...s.modules]).map(id=>R.card(g,id)),...g.flag.modules.map(id=>R.card(g,id))].filter(c=>R.price(g,c)<=g.scrap);
        if(!mine.length)break;
        const c=pick(mine);
        if(c.flag){g.scrap-=R.price(g,c);g.flag.level++;}else R.upgrade(g,c);
      }
      if(won||tried>=25)break;
    }
    fielded[n].push(R.used(g));tries[n].push(tried);
    if(tried>=25){break;}
  }
}
if(process.argv[5]){console.log(JSON.stringify(first.map(l=>l.reduce((a,b)=>a+b,0)/l.length)));process.exit();}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length,q=(l,p)=>[...l].sort((a,b)=>a-b)[Math.floor(p*(l.length-1))];
campaign.slice(0,last).forEach((c,n)=>tries[n].length&&console.log(String(n+1).padStart(2),sector(sectorOf(n)).battles[n%5].padEnd(15),'first try',(100*mean(first[n])).toFixed(0).padStart(3)+'%',
  ' tries',mean(tries[n]).toFixed(1).padStart(4),'max',Math.max(...tries[n]),' level',levels[n].length?mean(levels[n]).toFixed(1):'',' seconds',q(length[n],.1).toFixed(0)+'–'+q(length[n],.5).toFixed(0)+'–'+q(length[n],.9).toFixed(0),' reached',tries[n].length,' hurt',mean(hurts[n]).toFixed(1),'bill',(100*mean(bills[n])).toFixed(0)+'%',' spread',[0,.1,.35,.65,.9].map((a,i)=>first[n].filter(x=>x>=a&&x<([.1,.35,.65,.9,2][i])).length).join('/')));

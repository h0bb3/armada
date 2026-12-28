// How the win chances lie: whether there is anything between hopeless and safe.
// It takes the games that tools/campaign.mjs has kept, deals many hands of each
// deck and plays them, set up by Auto, against everybody the map offers there.
//   DUMP=/tmp/a.json node tools/campaign.mjs 24 smart 4
//   node tools/spread.mjs /tmp/a.json [more files]     about a minute
//   middle   chances from 30 to 70 %, where an attack is a risk that can be taken
//   sure     below 5 or above 95 %
//   flips    the same deck against the same enemy: one hand below 10 %, another above 90 %
//   a card   what one card of the hand for another of the deck does to the chance
//   places   the same hand, stood in other places
//   slope    what an enemy that is 10 % stronger or weaker does to an even fight
// JSON=1 prints the numbers for a chart, with every deck and enemy. STATES=200 looks at more of them.
import {readFileSync} from 'node:fs';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {odds,fight,dice} from '../src/fleet/combat.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import {actOf} from '../src/fleet/career.js';
const mean=l=>l.length?l.reduce((a,b)=>a+b,0)/l.length:NaN,at=(l,q)=>[...l].sort((a,b)=>a-b)[Math.floor(q*(l.length-1))]??NaN;
if(isMainThread){
  const per=+(process.env.STATES??40),threads=+(process.env.THREADS??12),states=[];
  // The same states every time, spread over the acts.
  for(const file of process.argv.slice(2)){const l=JSON.parse(readFileSync(file)),by=[[],[],[],[]];for(const s of l)by[actOf(s.g.battle)].push(s);
    for(const b of by.slice(0,3)){const step=Math.max(1,b.length/(per/3));for(let i=0;i<b.length&&i<step*per/3;i+=step)states.push(b[Math.floor(i)]);}}
  const jobs=Array.from({length:threads},(_,k)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:states.filter((_,i)=>i%threads===k)}).on('message',ok).on('error',no)));
  const all=(await Promise.all(jobs)).flat(),out=[];
  for(const [name,l] of [['all',all],...[0,1,2].map(i=>[`act ${i+1}`,all.filter(x=>x.act===i)]),...['smart','taps'].map(s=>[s,all.filter(x=>x.style===s)]),...['fight','elite','boss'].map(k=>[k,all.filter(x=>x.kind===k)])]){
    if(!l.length)continue;
    const p=l.flatMap(x=>x.hands),share=(l,f)=>Math.round(1000*l.filter(f).length/l.length)/10,card=l.flatMap(x=>x.card),place=l.flatMap(x=>x.place),slope=l.flatMap(x=>x.slope);
    // Only where something can change: a card in a battle that is won or lost anyway tells nothing.
    const live=card.filter(([a,b])=>Math.max(a,b)>.1&&Math.min(a,b)<.9);
    const o={name,pairs:l.length,n:p.length,hist:Array.from({length:10},(_,i)=>share(p,x=>Math.min(9,Math.floor(x*10+1e-9))===i)),middle:share(p,x=>x>=.3&&x<=.7),wide:share(p,x=>x>=.1&&x<=.9),sure:share(p,x=>x<.05||x>.95),flips:share(l,x=>Math.min(...x.hands)<.1&&Math.max(...x.hands)>.9),
      some:share(l,x=>x.hands.some(p=>p>=.3&&p<=.7)),card:Math.round(100*at(live.map(([a,b])=>Math.abs(a-b)),.5)),leap:share(live,([a,b])=>Math.abs(a-b)>.4),place:Math.round(100*mean(place)),slope:Math.round(100*mean(slope)),t:Math.round(mean(l.flatMap(x=>x.t))),left:Math.round(100*mean(l.flatMap(x=>x.left)))};
    out.push(o);
    if(!process.env.JSON)console.log(`${name.padEnd(6)} ${String(o.pairs).padStart(4)} pairs  middle ${o.middle}%  10-90 ${o.wide}%  sure ${o.sure}%  flips ${o.flips}%  a hand in the middle ${o.some}%  a card ±${o.card} (over 40: ${o.leap}%)  places ${o.place}  slope ${o.slope}  ${o.t} s, winner's flagship ${o.left}%\n       ${o.hist.map(x=>x.toFixed(0).padStart(3)).join(' ')}`);
  }
  if(process.env.JSON)console.log(JSON.stringify({out,pairs:all.map(({who,battle,style,act,kind,hands})=>({who,battle,style,act,kind,hands}))}));
}else{
  const out=[],hands=12,runs=40,seeded=s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
  const {random}=Math;
  workerData.forEach(({style,g,fresh},k)=>{
    Math.random=seeded(1+k);
    R.mend(g);const m=M.realm(g),cells=M.cornered(m)?[M.boss(m)]:M.pressed(m)?[]:M.open(m).filter(i=>M.guardAt(m,i)&&(i!==M.boss(m)||M.toGo(m)<4)).slice(0,4);
    // The deck as it was, hand by hand, and one card of each for another.
    const ids=R.deck(g).map(c=>c.id),size=Math.min(R.handSize(g),ids.length),blank=()=>{const h={...g,cards:g.cards.filter(c=>!c.lent)};R.clearBoard(h);return h;};
    const put=hand=>{const h=blank();h.hand=[...hand];h.pile=[];h.rest=[];R.fill(h);return R.fleet({...h,...R.suggest(h,h.hand)});};
    // The pinned ship is in every hand, and so are new ones.
    const deals=Array.from({length:hands},()=>{const l=ids.map(id=>[id===g.pin?-2:fresh?.includes(id)?-1:Math.random(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);return {hand:l.slice(0,size),other:l[size]};});
    const fleets=deals.map(d=>put(d.hand)),swapped=deals.map(d=>d.other===undefined?null:put([...d.hand.slice(0,-1),d.other]));
    for(const i of cells){
      const guard=M.guardOf(g,i),e=R.met(guard),x={who:e.name,battle:g.battle,style,act:m.i,kind:i===M.boss(m)?'boss':m.cells[i].kind,hands:fleets.map(f=>odds(f,e,runs)),card:[],place:[],slope:[],t:[],left:[]};
      swapped.forEach((f,j)=>{if(f&&j<6)x.card.push([x.hands[j],odds(f,e,runs)]);});
      const j=x.hands.findIndex(p=>p>=.25&&p<=.75);
      if(j>=0){
        const f=fleets[j],k=n=>odds(f,R.met({...guard,level:1+((1+.3*(e.flag.level-1))*n-1)/.3}),runs);x.slope.push((k(.9)-k(1.1))/2);
        const got=[];for(let n=0;n<8;n++){const all=[...f.front.map((s,i)=>['front',i,s]),...f.back.map((s,i)=>['back',i,s])],l=all.map(x=>x[2]).map(s=>[Math.random(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),y={...f,front:[],back:[]};all.forEach(([row,i],q)=>{y[row][i]=l[q]&&{...l[q],slot:i};});got.push(odds(y,e,runs));}
        x.place.push(Math.max(...got)-Math.min(...got));
      }
      for(let n=0;n<4;n++){const r=fight(fleets[n],e,{rng:dice(n)}),w=r.sides[r.winner][0];x.t.push(r.t);x.left.push(Math.max(0,w.hp)/w.max);}
      out.push(x);
    }
  });
  Math.random=random;parentPort.postMessage(out);
}

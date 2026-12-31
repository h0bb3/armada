// The first battle of a war, for every admiral and every sector it can be fought in:
// the chance the page shows after each ship, with Auto, and with the hand laid out at
// its best and at its worst.
//   WHO=home node tools/first.mjs [battles] [line] [level] [hull]
// Every ship should show in the number: a third with the first one alone, about 95 % with
// a good hand, and less with a poor one. The battle itself is always won (surely in combat.js).
// line, level and hull try another enemy than the one in cards.js (opening).
import {odds} from '../src/fleet/combat.js';
import {admirals} from '../src/fleet/admirals.js';
import * as K from '../src/fleet/cards.js';
import {acts,sectors} from '../src/fleet/career.js';
import * as R from '../src/fleet/rules.js';
const [battles=200,line,level,hull]=process.argv.slice(2),pct=x=>`${Math.round(100*x)}`.padStart(4);
const {opening}=K;if(line)Object.assign(opening,{line,level:+(level??opening.level),hull:+(hull??opening.hull)});
const sample=150,start=(admiral,pic)=>{const g=R.fresh({admiral});g.route=[pic,2,4,5];R.enemy(g);return g;};
const chance=(g,n=+battles)=>odds(R.fleet(g),R.enemy(g),n);
const seat=(g,c,row,i)=>{g[row][i]={id:c.id,modules:c.modules};},hand=g=>g.hand.map(id=>R.card(g,id)).filter(c=>K.cards[c.kind].type!=='module');
const drawn=g=>['front','back','wings'].map(r=>g[r].map(s=>s?({destroyer:'d',cruiser:'C',battleship:'B',fighters:'f',bombers:'b'})[R.card(g,s.id).kind]:'-').join('')).join('/');
// Every way to lay out this hand until nothing more can be paid for.
function boards(g){
  const l=hand(g),out=new Map();
  (function put(i){
    if(i===l.length){if(R.all(g).length&&!l.some(c=>!R.all(g).some(s=>s.id===c.id)&&R.affordable(g,c)&&R.rowsFor(c.kind).some(r=>g[r].includes(null)))){const k=drawn(g);if(!out.has(k))out.set(k,structuredClone(g));}return;}
    put(i+1);
    if(R.affordable(g,l[i]))for(const row of R.rowsFor(l[i].kind))for(let k=0;k<g[row].length;k++)if(!g[row][k]){seat(g,l[i],row,k);put(i+1);g[row][k]=null;}
  })(0);
  return out;
}
// What the hints lead to: the first ship of the hand in the front, and then the next one that can be paid for.
function led(g){
  const steps=[];for(const c of hand(g)){if(!R.affordable(g,c))continue;const s=R.firstSeat(g,c.kind);if(!s)continue;seat(g,c,s.row,s.i);steps.push(chance(g));}
  return steps;
}
console.log('percent; one: each ship alone in its first place');
for(const who of process.env.WHO?.split(',')??Object.keys(admirals))for(const pic of acts[0]){
  const g=start(who,pic),one=[...new Map(hand(g).filter(c=>R.affordable(g,c)).map(c=>[c.kind,c])).values()].map(c=>{const x=start(who,pic),s=R.firstSeat(x,c.kind);seat(x,R.card(x,c.id),s.row,s.i);return `${c.kind} ${pct(chance(x)).trim()}`;});
  const x=start(who,pic);R.auto(x,false);const ways=[...boards(start(who,pic)).entries()],skip=Math.max(1,ways.length/sample),all=Array.from({length:Math.min(sample,ways.length)},(_,i)=>ways[Math.floor(i*skip)]).map(([k,b])=>[k,chance(b,40),b]).sort((a,b)=>b[1]-a[1]),n=all.length;
  const best=all.slice(0,6).map(([k,,b])=>[k,chance(b)]).sort((a,b)=>b[1]-a[1])[0],worst=all.slice(-4).map(([k,,b])=>[k,chance(b)]).sort((a,b)=>a[1]-b[1])[0];
  console.log(who.padEnd(7),sectors[pic].name.padEnd(13),'one:',one.join(', ').padEnd(44),'hints',led(g).map(pct).join(''),' Auto',pct(chance(x)),drawn(x),' best',pct(best[1]),best[0],' worst',pct(worst[1]),worst[0],' middle',pct(all[n>>1][1]),`of ${ways.length}`);
}

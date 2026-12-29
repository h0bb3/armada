import {dice} from './combat.js';
import {admirals,dangers} from './admirals.js';
import {farthest,acts} from './career.js';

// The daily run: one war for each date (UTC), the same for everybody. The date
// decides who leads the fleet, two dangers, the acts, the maps, the hands, the
// prizes and the shots. It has a saved game of its own beside the player's own war,
// and it opens nothing and counts nowhere in the records of that. No pictures here.
const hash=text=>{let h=2166136261;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return h|0;};
// Where the rules get their luck. In a daily run every question has an answer of its
// own (what), so that nothing depends on what else was done or asked before it: two
// players who do the same get the same, and what they do differently changes only that.
export const luck=(g,...what)=>g?.daily?dice(hash([g.daily,...what].join(' '))):Math.random;
export const mixed=(list,rng=Math.random)=>list.map(x=>[rng(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
export const today=(now=Date.now())=>new Date(now).toISOString().slice(0,10);
const at=day=>Date.parse(day+'T00:00:00Z'),step=864e5;
export const isDay=day=>typeof day==='string'&&/^\d{4}-\d\d-\d\d$/.test(day)&&Number.isFinite(at(day));
const spell=how=>day=>new Intl.DateTimeFormat('en-GB',{...how,timeZone:'UTC'}).format(at(day));
export const short=spell({day:'numeric',month:'short'}),long=spell({weekday:'long',day:'numeric',month:'long'});
// How many hours until there is another one.
export const hoursLeft=(now=Date.now())=>Math.max(1,Math.round((at(today(now))+step-now)/36e5));
// Who leads it, and what makes this day different.
export function plan(day){
  const rng=luck({daily:day},'plan'),who=Object.keys(admirals),admiral=who[Math.floor(rng()*who.length)],two=mixed(dangers,rng).slice(0,2);
  return {day,admiral,twists:dangers.filter(d=>two.includes(d)).map(d=>d.key)};
}
// ---- what came of it ------------------------------------------------------
const most=(score,test)=>Object.entries(score??{}).filter(([k,n])=>n>0&&test(k)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0]?.[0]??null;
export function resultOf(g,cards){
  const run=g.run??{},is=type=>k=>k!=='flagship'&&!!cards[k]&&(cards[k].type==='module')===type;
  return {won:!!g.over?.won,best:g.best,maps:g.maps??0,wins:run.wins??0,kills:run.kills??0,ship:most(run.score,is(false)),module:most(run.score,is(true)),
    try:g.try??1,admiral:g.admiral??'home',twists:g.twists??[]};
}
const order=r=>[+r.won,r.best,r.wins,r.kills];
export const beats=(a,b)=>{if(!b)return true;const x=order(a),y=order(b),i=x.findIndex((n,i)=>n!==y[i]);return i>=0&&x[i]>y[i];};
// A run is over, or was given up for another. The best one of the day is kept.
export function score(book,g,cards){
  const day=book.days[g.daily]??={tries:g.try??1},r=resultOf(g,cards),was=day.best;
  if(beats(r,was))day.best=r;
  return {result:r,was:was??null,best:day.best===r};
}
export const tally=(days,now)=>{
  const done=day=>!!days[day]?.best,back=(day,n=1)=>today(at(day)-n*step);
  // Today is not lost before it is over.
  let row=0,longest=0,run=0,last=null;for(let d=done(now)?now:back(now);done(d);d=back(d))row++;
  for(const d of Object.keys(days).filter(done).sort()){run=last&&back(d)===last?run+1:1;last=d;longest=Math.max(longest,run);}
  const all=Object.values(days).filter(d=>d.best);
  return {played:all.length,won:all.filter(d=>d.best.won).length,row,longest};
};
export const reachedIn=r=>r.won?'The war is won':farthest(r.best);
export const address='https://h0bb3.github.io/armada/fleet/';
// What is copied. It tells how far it went and with what, but nothing of what waits.
export function share(day,r,cards){
  const n=(k,one,many)=>`${k} ${k===1?one:many}`,keys=[r.ship,r.module].filter(k=>cards[k]).map(k=>cards[k].name);
  return [`Armada Fleet Daily ${day}`,`${acts.map((_,i)=>i<r.maps?'🟩':i===r.maps&&!r.won?'🟥':'⬛').join('')} ${reachedIn(r)}`,
    `${admirals[r.admiral].name} · ${r.twists.map(k=>dangers.find(d=>d.key===k).name).join(' + ')}`,
    `${n(r.wins,'battle','battles')} won, ${n(r.maps,'boss','bosses')} beaten`,...(keys.length?[`Key cards: ${keys.join(' and ')}`]:[]),...(r.try>1?[`Try ${r.try}`]:[]),address].join('\n');
}
// ---- its own saved game ---------------------------------------------------
//   on    it is the game that is played now    game  the run, also when it is over
//   days  {date: {tries, best}}
export const empty=()=>({v:1,on:false,game:null,days:{}});
const count=n=>Number.isInteger(n)&&n>=0,sound=r=>!!r&&typeof r==='object'&&['best','maps','wins','kills','try'].every(k=>count(r[k]))&&Object.hasOwn(admirals,r.admiral)&&Array.isArray(r.twists)&&r.twists.every(k=>dangers.some(d=>d.key===k));
// What the screens can not do without.
const whole=g=>['battle','best','scrap','xp'].every(k=>Number.isFinite(g[k])&&g[k]>=0)&&['flag','seen','records'].every(k=>g[k]&&typeof g[k]==='object')&&(!g.over||typeof g.over==='object')&&Object.hasOwn(admirals,g.admiral??'home');
// mend puts a game right (rules.js). A game that can not be saved costs only itself.
export function read(text,mend){
  const b=empty(),x=JSON.parse(text);if(x?.v!==1)return b;
  for(const [day,d] of Object.entries(x.days??{}))if(isDay(day)&&d&&typeof d==='object')b.days[day]={tries:count(d.tries)?d.tries:1,...(sound(d.best)?{best:d.best}:{})};
  try{if(isDay(x.game?.daily)&&x.game.v===1&&whole(x.game))b.game=mend(x.game);}catch{}
  b.on=!!x.on&&!!b.game;return b;
}

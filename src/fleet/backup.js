import {summary,ranks,farthest} from './career.js';
import {tally as codex} from './finds.js';
import * as T from './tree.js';
import {tally as days,today,isDay} from './daily.js';
import * as R from './rules.js';
import * as M from './realm.js';
import {fight} from './combat.js';

// A backup of everything the player has: the own war with its records, finds and
// tech tree, and the diary of the daily runs. It is the two saved games as they
// are, in an envelope that says what it is, so whatever a later version puts in
// them comes along. No pictures and no page here: game.js asks, journey.js shows.
//   {format, v, exportedAt, campaign, daily}
// The saved game of the first version (armada-fleet-1) is another game's. It is
// neither read nor written here.
export const format='armada-fleet-backup',version=1;
export const keys={campaign:'armada-fleet-deck-1',daily:'armada-fleet-daily-1'};
// A saved game with a battle to explain is some hundred thousand characters.
export const limit=2e6;
const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x),copy=x=>JSON.parse(JSON.stringify(x));
const count=n=>Number.isFinite(n)&&n>=0;

export const pack=(campaign,diary,now=Date.now())=>({format,v:version,exportedAt:new Date(now).toISOString(),campaign:copy(campaign),daily:copy(diary)});
export const write=backup=>JSON.stringify(backup);
// The day it was made, as the player's own calendar has it.
export function fileName(now=Date.now()){
  const d=new Date(now),two=n=>String(n).padStart(2,'0');
  return `${format}-${d.getFullYear()}-${two(d.getMonth()+1)}-${two(d.getDate())}.json`;
}

// What a backup holds, in the numbers a player knows it by.
export function describe(g,diary,now=Date.now()){
  const s=summary(g),rec=g.records??{},[found,finds]=codex(rec),d=days(diary?.days??{},today(now));
  // A war that is over is counted already (end of rules.js), one that is fought is one more.
  // run: a daily run that is not over yet, which is in no day's result.
  return {games:s.games+(!g.over&&g.battle?1:0),fights:s.fights,wins:s.wins,rank:ranks[s.rank].name,rankAt:s.rank,xp:s.xp,
    war:g.over?(g.over.won?'War won':'War lost'):g.battle?farthest(g.battle):'A new war',
    found,finds,steps:T.taken(rec),whole:T.whole,cores:T.cores(rec),days:d.played,dailyWon:d.won,run:!!diary?.game&&!diary.game.over};
}

// The names of the game are plain words. A sign that could become a part of the
// page, or a key that means something to the language, was put there by hand.
const names=new Set(['__proto__','constructor','prototype']),sign=/[<>]/;
function clean(x,depth=0){
  if(typeof x==='string')return !sign.test(x);
  if(!x||typeof x!=='object')return true;
  if(depth>40)return false;
  if(Array.isArray(x))return x.every(v=>clean(v,depth+1));
  return Object.entries(x).every(([k,v])=>!names.has(k)&&!sign.test(k)&&clean(v,depth+1));
}
// What a saved game can not do without, before the rules look at it.
// Every card has a number of its own, and the next one is counted on from uid.
const game=g=>plain(g)&&g.v===1&&['battle','best','scrap'].every(k=>count(g[k]))&&plain(g.flag)&&plain(g.seen)&&plain(g.records)&&
  Array.isArray(g.cards)&&g.cards.every(c=>plain(c)&&Number.isSafeInteger(c.id)&&c.id>0&&typeof c.kind==='string')&&
  new Set(g.cards.map(c=>c.id)).size===g.cards.length&&Number.isSafeInteger(g.uid)&&g.cards.every(c=>c.id<=g.uid);
// What the first screen asks of a saved game: who is met, on which map, and a battle
// between the two for the odds. One that can not answer would never open again, and
// the game it replaced would be gone. then is the battle a lost war is explained by.
// On a copy: asking who is met settles how strong they are (settle of realm.js).
export function plays(g){
  g=copy(g);const round=x=>{fight(R.fleet(x),R.enemy(x));};
  round(g);if(g.over?.then)round(g.over.then.was);
  if(g.map){const m=g.map;for(const i of new Set([...M.mine(m),...M.open(m),M.home(m),M.boss(m),M.lair(m)]))if(!plain(m.cells[i]))throw new Error('map');M.income(g);if(g.battle)M.target(g);}
  return true;
}
const diaryOf=d=>plain(d)&&d.v===1&&plain(d.days)&&Object.entries(d.days).every(([day,x])=>isDay(day)&&plain(x))&&
  (d.on===undefined||typeof d.on==='boolean')&&(d.game==null||plain(d.game));
const no=error=>({ok:false,error});
export const errors={
  empty:'There is nothing to read. Choose a backup file, or paste its text.',
  large:'This is too large to be a backup of this game.',
  text:'This can not be read. The backup may be cut off or changed.',
  other:'This is not an Armada Fleet backup.',
  newer:'This backup is from a newer version of the game. Update the game, then try again.',
  unsafe:'This backup has been changed by hand and can not be used.',
  game:'The saved game in this backup is damaged.',
  daily:'The daily runs in this backup are damaged.',
  store:'This browser can not save here, so the backup was not restored.'
};
// Reads a backup and puts it right as the game would when it loads it (mend of
// rules.js, read of daily.js). Nothing is kept anywhere: what comes back is what
// restore writes, or why it can not be used.
export function unpack(text,{mend,read,now=Date.now()}){
  if(typeof text!=='string'||!text.trim())return no(errors.empty);
  if(text.length>limit)return no(errors.large);
  let x;try{x=JSON.parse(text);}catch{return no(errors.text);}
  if(!plain(x)||x.format!==format||!Number.isInteger(x.v)||x.v<1)return no(errors.other);
  if(x.v>version)return no(errors.newer);
  if(typeof x.exportedAt!=='string'||!Number.isFinite(Date.parse(x.exportedAt)))return no(errors.other);
  if(!clean(x))return no(errors.unsafe);
  if(!game(x.campaign)||x.campaign.daily!==undefined)return no(errors.game);
  if(!diaryOf(x.daily))return no(errors.daily);
  let campaign,daily,sum;
  try{campaign=mend(copy(x.campaign));if(!game(campaign)||!plays(campaign))return no(errors.game);}catch{return no(errors.game);}
  try{
    daily=read(JSON.stringify(x.daily),mend);
    // A run, a day or a result that the diary can not keep would be lost without a word.
    if(!plain(daily)||!!x.daily.game!==!!daily.game||!!x.daily.on!==daily.on||Object.keys(daily.days).length!==Object.keys(x.daily.days).length)return no(errors.daily);
    for(const [day,d] of Object.entries(x.daily.days)){const kept=daily.days[day];if(!kept||d.best!==undefined&&!kept.best||d.tries!==undefined&&d.tries!==kept.tries)return no(errors.daily);}
    if(daily.game&&(!game(daily.game)||!plays(daily.game)))return no(errors.daily);
  }catch{return no(errors.daily);}
  // As it will lie in the saved game: nothing shared, nothing that is not kept.
  try{campaign=copy(campaign);daily=copy(daily);sum=describe(campaign,daily,now);}catch{return no(errors.game);}
  return {ok:true,campaign,daily,at:Date.parse(x.exportedAt),summary:sum};
}
// Both saved games, or neither. store is localStorage, or anything like it. was is
// what lay there before, for the one who has to take it back (put). torn: the store
// stopped taking anything half-way, so one of the two is new and the other old. The
// page still has the game as it was, and writes both again when it next saves.
const put=(store,k,text)=>{if(text===null)store.removeItem(k);else store.setItem(k,text);};
export function restore(store,{campaign,daily}){
  let was;
  try{was=[store.getItem(keys.campaign),store.getItem(keys.daily)];}catch{return no(errors.store);}
  try{store.setItem(keys.campaign,JSON.stringify(campaign));store.setItem(keys.daily,JSON.stringify(daily));return {ok:true,was};}
  catch{return {...no(errors.store),...(back(store,was)?{}:{torn:true})};}
}
// The two saved games as they were (was of restore). True when both lie there again.
// What is there is never taken away to make room: one that does not fit beside the
// other's new text is tried again when that one is back.
export function back(store,was){
  const all=[keys.campaign,keys.daily],left=new Set([0,1]);
  for(let turn=0;turn<2;turn++)for(const i of [...left])try{put(store,all[i],was[i]);left.delete(i);}catch{}
  try{return all.every((k,i)=>store.getItem(k)===was[i]);}catch{return false;}
}

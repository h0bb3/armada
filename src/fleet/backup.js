import {summary,ranks,farthest,log} from './career.js';
import {tally as codex} from './finds.js';
import * as T from './tree.js';
import {tally as days,today,isDay,empty} from './daily.js';
import * as R from './rules.js';
import * as M from './realm.js';
import * as W from './way.js';
import {fight} from './combat.js';

// A backup of everything the player has: the own war with its records, finds and
// tech tree, and the diary of the daily runs. It is the two saved games as they
// are, in an envelope that says what it is, so whatever a later version puts in
// them comes along. No pictures and no page here: game.js asks, journey.js shows.
//   {format, v, exportedAt, campaign, daily}
// The saved game of the first version (armada-fleet-1) is another game's. It is
// neither read nor written here.
//   before  what the last restore replaced: {v, at, fresh, to, campaign, daily},
//           the two as the texts they were. It is in no backup. to: the mark of the
//           two texts that took their place, to tell whether anything was saved since.
//           failed: that restore could not be shown, and what was here is back.
//           older: a restore is under way, and this is the text that lay in this
//           place before it began.
export const format='armada-fleet-backup',version=1;
export const keys={campaign:'armada-fleet-deck-1',daily:'armada-fleet-daily-1',before:'armada-fleet-before-1'};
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
  // Games as the records count them (recordsSheet of journey.js): the one that is next is one of them.
  // run: a daily run that is not over yet, which is in no day's result.
  return {games:s.fights||s.games?s.games+1:0,fights:s.fights,wins:s.wins,rank:ranks[s.rank].name,rankAt:s.rank,xp:s.xp,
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
  new Set(g.cards.map(c=>c.id)).size===g.cards.length&&Number.isSafeInteger(g.uid)&&g.uid<1e12&&g.cards.every(c=>c.id<=g.uid);
// What the game asks of a saved game on its first screen and after its next battle:
// who is met, on which map, a battle between the two, and what follows a win and a
// loss. One that can not answer would never open again, or stop in the middle of a
// war, and the game it replaced would be gone. then is the battle a lost war is
// explained by, stop the place the fleet has just come to.
// On a copy: asking who is met settles how strong they are (settle of realm.js).
function settles(g,won){
  const x=copy(g);M.realm(x);
  // Nothing chosen yet: the first system that can be attacked, as the player would.
  if(!M.target(x)){const to=M.open(x.map).find(i=>M.guardAt(x.map,i));if(to!==undefined)M.aim(x,to);}
  const at=M.target(x);if(!at)return;
  const r=fight(R.fleet(x),R.enemy(x),{log:true});r.winner=won?0:1;
  x.scrap+=R.earns(x,at.n,won,at.kind);log(x,at.n,r);R.settled(x);R.fallen(x,r.units);
  if(won&&!at.plain)x.gifts=R.rewards(x,at.n,{kind:at.kind,won:x.run.wins-1});
  M.fought(x,won);if(!won&&x.battle)R.end(x,at.n,r.fleets[1].name,50);
}
export function plays(g){
  g=copy(g);const round=x=>{fight(R.fleet(x),R.enemy(x));};
  round(g);if(g.over?.then)round(g.over.then.was);
  const m=g.map;
  if(m){
    for(const i of new Set([...M.mine(m),...M.open(m),M.home(m),M.boss(m),M.lair(m)]))if(!plain(m.cells[i]))throw new Error('map');
    M.income(g);
    if(m.stop){if(!M.isStop(m.stop)||m.stop.cell!==undefined&&!plain(m.cells[m.stop.cell])||m.stop.event!==undefined&&!W.events[m.stop.event])throw new Error('stop');W.arrive(copy(g));}
  }
  // The battle that is next, or the one that was broken off, both ways. And the enemy's move, when the fleet waits for it.
  if(!g.over&&!g.gifts&&!m?.stop){
    settles(g,true);settles(g,false);
    const x=copy(g);M.realm(x);if(x.battle&&!M.target(x)&&M.orders(x).some(o=>o.what==='wait')){M.wait(x);R.regroup(x);}
  }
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
  store:'This browser can not save here, so the backup was not restored.',
  torn:'This browser stopped saving half-way. Export your game before you close this page.'
};
// A backup is not read in the middle of a war (Tobias, 30 December 2026): it would take the war back to where the
// backup was made. The war is ended first, as the game ends one: New game, or the daily run begun again. A war is
// under way from its first battle until it is over, which is what a new game counts as a game given up (anew in
// rules.js). What the last restore replaced is not held by this: taking a restore back is not reading a backup.
const fought=g=>!!g&&!g.over&&g.battle>0;
export const held=(campaign,daily)=>fought(campaign)?'war':fought(daily?.game)?'daily':null;
// away: the player's own war is under way, and the daily run is the game on the page.
// The page picks the words (warOn in game.js).
export const holds={
  war:'Your war is under way. End it first: New game, in the menu.',
  away:'Your own war is under way. Go back to it and end it first: New game, in the menu.',
  daily:'A daily run is under way. Finish it or start it over first: Daily run, in the menu.',
  // The run of an earlier day has no Start over: today's run ends it (Codex).
  old:'A daily run of an earlier day is under way. Finish it, or start today\u2019s, first: Daily run, in the menu.'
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
// All the game ever kept in this browser, for whoever wants it as if it had just been
// installed. By name: the first version (v1/, armada-fleet-1) is a game of its own, and
// so is everything else at this address. before goes first, as an unfinished restore
// in it would bring back what goes after. False when the browser kept any of it.
export const all=[keys.before,keys.campaign,keys.daily,`${keys.campaign}-broken`,`${keys.daily}-broken`];
export function erase(store){
  try{for(const k of all)store.removeItem(k);return all.every(k=>store.getItem(k)===null);}catch{return false;}
}

// Both saved games, or neither. store is localStorage, or anything like it. What lay
// there goes to a third place first (before), so that a restore can be taken back:
// by the page, when the restored game can not be shown (undo), or by the player.
// That place is also the note of a restore under way: what it held before rides
// along in it (older) until both games and the note itself are written, so there is
// no moment when what was here, or what an earlier restore replaced, lies nowhere.
// A restore that stopped half-way is taken back from the note (settle), at once or
// when the page next begins.
// torn: the store stopped taking anything half-way, so one is new and another old.
// The page still has the game as it was, and writes it again when it next saves.
const two=[keys.campaign,keys.daily];
const put=(store,k,text)=>{if(text===null)store.removeItem(k);else store.setItem(k,text);};
// The two saved games as they were (was). True only when both are read back so. One
// that lies there already is not written again, and what is there is never taken away
// to make room: one that does not fit beside the other's new text is tried again when
// that one is back.
function lay(store,was){
  const left=new Set(two.keys());
  for(let turn=0;turn<two.length;turn++)for(const i of [...left])try{if(store.getItem(two[i])!==was[i])put(store,two[i],was[i]);left.delete(i);}catch{}
  try{return two.every((k,i)=>store.getItem(k)===was[i]);}catch{return false;}
}
const text=x=>typeof x==='string'||x===null;
// A text told apart from any other that the game would save in its place.
const mark=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),0x01000193);return `${t.length}:${h>>>0}`;};
const note=t=>{try{const x=JSON.parse(t);return plain(x)&&x.v===1?x:null;}catch{return null;}};
export function restore(store,{campaign,daily},now=Date.now()){
  if(!settle(store))return no(errors.store);
  let was;
  try{was=[...two,keys.before].map(k=>store.getItem(k));}catch{return no(errors.store);}
  const next=[JSON.stringify(campaign),JSON.stringify(daily)],slot={v:1,at:now,fresh:true,to:next.map(mark),campaign:was[0],daily:was[1]};
  // Refused here, nothing has changed.
  try{store.setItem(keys.before,JSON.stringify({...slot,older:was[2]}));}catch{return no(errors.store);}
  try{
    store.setItem(keys.campaign,next[0]);store.setItem(keys.daily,next[1]);
    store.setItem(keys.before,JSON.stringify(slot));return {ok:true};
  }catch{return settle(store)?no(errors.store):{...no(errors.torn),torn:true};}
}
// A restore that was begun and not finished is taken back: the two games as the note
// has them, and then the place as it was before. True when no restore is under way
// any more, or the two games at least lie there as they were. False: ask again.
export function settle(store){
  let x;
  try{x=note(store.getItem(keys.before));}catch{return false;}
  if(!x||!('older' in x))return true;
  if(!text(x.campaign??null)||!text(x.daily??null)||!lay(store,[x.campaign??null,x.daily??null]))return false;
  try{put(store,keys.before,text(x.older)?x.older:null);}catch{}
  return true;
}
// A restore is under way, or was left so: its note is read, and says so. Only the page that has the game settles
// it (game.js): another page that begins in the same moment would take half of it back under the one that is
// writing. A browser that keeps nothing, or can not be read just now, has no note: the game is played there
// without being saved, as it always was (Codex: with storage switched off it would not start).
export function pending(store){
  try{const x=note(store.getItem(keys.before));return !!x&&'older' in x;}catch{return false;}
}
// Nothing has been saved since the last restore: the two lie there letter for letter as it wrote them. Then nothing
// can have been played either, and the page may take the restore back unasked when it can not be shown.
export function untouched(store){
  try{
    const x=note(store.getItem(keys.before));
    return !!x&&!('older' in x)&&!x.failed&&'campaign' in x&&Array.isArray(x.to)&&two.every((k,i)=>{const t=store.getItem(k);return typeof t==='string'&&mark(t)===x.to[i];});
  }catch{return false;}
}
// What the last restore replaced, or null. While a restore is under way: what the one before it replaced.
export function kept(store){
  const of=t=>{const x=note(t);return x&&'older' in x?of(x.older):x;};
  try{return of(store.getItem(keys.before));}catch{return null;}
}
// The restored game has been shown once: the page has said so.
export function shown(store){
  if(pending(store))return;
  const x=kept(store);if(x?.fresh){delete x.fresh;try{store.setItem(keys.before,JSON.stringify(x));}catch{}}
}
// The restore is taken back as it is, unread: what was here lies here again, and the
// next page says why. The kept copy stays until both are seen to be back, so that a
// store that fails in the middle can be asked again.
export function undo(store){
  if(!settle(store))return false;
  const x=kept(store);if(!x||x.failed||!('campaign' in x))return false;
  if(!lay(store,[x.campaign??null,x.daily??null]))return false;
  try{store.setItem(keys.before,JSON.stringify({v:1,failed:true}));}catch{forget(store);}
  return true;
}
export function forget(store){try{store.removeItem(keys.before);}catch{}}
// What a restore replaced as a backup of its own, for the player who wants it back,
// put right as the game would on reading it. null: there was no game, or not one
// that can be read.
export function former(store,{mend,read}={}){
  const x=kept(store);if(!x||x.failed||typeof x.campaign!=='string')return null;
  try{
    const campaign=mend?mend(JSON.parse(x.campaign)):JSON.parse(x.campaign);
    const daily=x.daily?read?read(x.daily,mend):JSON.parse(x.daily):empty();
    return {at:x.at,text:write({format,v:version,exportedAt:new Date(x.at).toISOString(),campaign,daily})};
  }catch{return null;}
}

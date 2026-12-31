import {admirals,dangers,levels,free,openTo,wonAt,admiralOf,dangerOf} from './admirals.js';
import {cards} from './cards.js';
import {icon} from './icons.js';
import {vessel} from './vessels.js';
import {creed} from './builds.js';
import {finds,found,givenAt,nameOf} from './finds.js';
import {doctrines} from './combos.js';
import {short,long,plan,today,hoursLeft,tally,reachedIn,empty} from './daily.js';
import {plans} from './treeview.js';
import * as R from './rules.js';
import {tech} from './tree.js';

// Where a game begins: who leads the fleet, and at which danger. And what was
// chosen, for as long as the game lasts. Only pictures here; admirals.js has the
// rules and game.js the buttons.
const skull=icon('hit');
export const levelName=n=>`Danger ${n}`;
export const chip=g=>g.daily?`<button class="peril today" aria-label="Daily run of ${long(g.daily)}. What is different">${icon('day')}Daily</button>`:dangerOf(g)?`<button class="peril" aria-label="${levelName(dangerOf(g))}. What it means">${skull}${levelName(dangerOf(g))}</button>`:'';
// What opens somebody or something that is still locked.
const needs=what=>typeof what==='number'?`Win the war on Danger ${what}`:what==='war'?'Win the war':'Beat a boss';
// All five, so that it is seen what the next level brings. n is the level.
export const perils=n=>`<ul class="perils">${dangers.map((d,i)=>`<li class="${i<n?'on':''}"><b>${i+1}</b>${icon(d.icon)}<span><b>${d.name}</b><small>${d.text}</small></span>${i<n?'':'<em class="sr">Not on this level</em>'}</li>`).join('')}</ul>`;
// The two of a daily run, which has no level.
const twists=l=>`<ul class="perils">${dangers.filter(d=>l.includes(d.key)).map(d=>`<li class="on">${icon(d.icon)}<span><b>${d.name}</b><small>${d.text}</small></span></li>`).join('')}</ul>`;
// The ships to begin with, one picture for each kind and how many there are. A
// blueprint changes them, so it is asked of the rules what such a game begins with.
// rec: the player's own war, where the stars that are forged add to it. A daily run has none.
const first=(k,blueprint,rec)=>{
  const g=R.fresh({admiral:k,blueprint,stars:rec&&tech(rec)}),kinds=new Map();for(const {kind} of R.deck(g))kinds.set(kind,(kinds.get(kind)??0)+1);
  const mods=g.cards.filter(c=>cards[c.kind].type==='module').map(c=>c.kind);
  return `<div class="starters" aria-label="Ships to begin with">${[...kinds].sort((a,b)=>cards[b[0]].cost-cards[a[0]].cost).map(([kind,n])=>`<span>${vessel(kind)}<b>${n}</b><small>${cards[kind].name.replace(' wing','s')}</small></span>`).join('')}</div>
    ${mods.length?`<p class="cargo">${[...new Set(mods)].map(m=>`<span>${icon(m)}${cards[m].name}${mods.filter(x=>x===m).length>1?` ×${mods.filter(x=>x===m).length}`:''}</span>`).join('')}</p>`:''}`;
};
const rule=k=>admirals[k].rule?creed(admirals[k].rule):`<div class="law-card plainly"><s>${icon('home')}</s><span><b>No special rule</b><span>Nothing is dearer and nothing is cheaper</span></span></div>`;
// All of them lie in one place, so that nothing below moves when another is chosen.
// aside: a daily run is what is played now, and it is not what is given up.
export function choose(rec,{admiral,danger,blueprint},losing,book,aside){
  const top=openTo(rec),ok=free(rec,admiral),open=danger<=top;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="setup-title"><div class="top"><h2 id="setup-title">New game</h2><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0">${dailyLine(book)}
    <div><div class="captains" role="group" aria-label="Admiral">${Object.entries(admirals).map(([k,x])=>{const can=free(rec,k),best=wonAt(rec,k);
      return `<button data-who="${k}" aria-pressed="${k===admiral}" class="${can?'':'locked'}" aria-label="${x.name}, ${x.title}${can?best>=0?`. Has won the war on ${levelName(best)}`:'':'. Locked'}">${vessel(x.ship,{view:'card'})}<b>${x.name}</b>${can?best>=0?`<small>${icon('boss')}${best}</small>`:'<small>New</small>':`<small>${icon('lock')}</small>`}</button>`;}).join('')}</div>
    <div class="stack">${Object.entries(admirals).map(([k,a])=>`<div class="briefing" ${k===admiral?'':'inert'}><p class="motto"><b>${a.title}</b> ${a.text}</p>${free(rec,k)?'':`<p class="unlocks">${icon('lock')}${needs(a.after)} to unlock</p>`}${rule(k)}${first(k,blueprint,rec)}</div>`).join('')}</div>${plans(rec,blueprint)}</div>
    <div><div class="steps" role="group" aria-label="Danger"><span>Danger</span>${Array.from({length:levels+1},(_,n)=>`<button data-level="${n}" aria-pressed="${n===danger}" class="${n<=top?'':'locked'}" aria-label="${levelName(n)}${n<=top?'':', locked'}">${n<=top?n:icon('lock')}</button>`).join('')}</div>
    ${open?`<p class="unlocks free">${danger===top&&top<levels?`Win the war here to open ${levelName(top+1)}${givenAt(danger)&&!found(rec,givenAt(danger).key)?` and ${nameOf(givenAt(danger))}`:''}`:danger?danger>1?`With the first ${danger} dangers`:'With the first danger':'Without any of the dangers'}</p>`:`<p class="unlocks">${icon('lock')}${needs(danger-1)} to unlock</p>`}
    ${perils(danger)}</div></div>
    <div class="go">${losing?`<p>${aside?'The fleet of your own war is lost, not your daily run.':'The fleet you have now is lost.'} Your records stay.</p>`:''}<div class="acts"><button class="keep">${losing?'Keep my fleet':'Back'}</button><button class="next over" ${ok&&open?'':'disabled'}>Start</button></div></div></div>`;
}
// The one who leads this fleet, and what the level means.
export function orders(g){
  const k=admiralOf(g),a=admirals[k],n=dangerOf(g),of=g.daily;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="orders-title"><div class="top"><h2 id="orders-title">${a.name}</h2><span>${a.title}</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0">${a.rule?rule(k):`<p>${a.text}</p>`}${of?`<h3>Daily run, ${long(of)}</h3><p>What is different today. Everybody plays this same war</p>${twists(g.twists)}`:`<h3>${levelName(n)}</h3><p>${n?'What makes this war harder':'No dangers. Win the war to open Danger 1'}</p>${perils(n)}`}</div></div>`;
}
// ---- the daily run ---------------------------------------------------------
const flies=(book,day)=>book.game?.daily===day&&!book.game.over;
export const statusOf=(book,day=today())=>{const b=book.days[day]?.best;return flies(book,day)?'Under way':b?b.won?'Won':`Best: ${reachedIn(b)}`:'New';};
// It stands in the menu and above the admirals of a new game.
export const dailyLine=(book,day=today())=>`<button class="line daily">${icon('day')}<span><b>Daily run</b><small>${short(day)} · ${admirals[plan(day).admiral].name}</small></span><em>${statusOf(book,day)}</em></button>`;
// The page it begins on. here: the daily run is what is played now. sure: it was
// asked to begin again while it is still under way.
export function daily(book,{here,sure},day=today()){
  const {admiral,twists:two}=plan(day),a=admirals[admiral],best=book.days[day]?.best,going=flies(book,day),old=!going&&book.game&&!book.game.over&&book.game.daily!==day?book.game.daily:null,t=tally(book.days,day);
  const left=sure?['keep','Keep my run']:here?['own','Your own war']:old?['resume',`Finish ${short(old)}`]:['keep','Back'],right=sure?['start','Start over']:going?['resume','Continue']:['start',best?'Play again':'Start'];
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="daily-title"><div class="top"><h2 id="daily-title">Daily run</h2><span>${long(day)}</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0"><div><div class="leads">${vessel(a.ship,{view:'card'})}<p class="motto"><b>${a.name}</b> ${a.title}</p></div>${rule(admiral)}${first(admiral)}</div>
    <div><h3>Today only</h3>${twists(two)}
    <p class="same">The same war for everybody. It opens nothing, and your own war waits. Next one in ${hoursLeft()} h.</p>
    ${best?`<div class="besttoday"><span><small>Your best today</small><b>${reachedIn(best)}</b></span><button class="copy">${icon('copy')}<span>Copy result</span></button></div>`:''}
    ${t.row>1?`<p class="row-days">${icon('trophy')}${t.row} days in a row</p>`:''}
    ${going&&!sure?'<button class="restart">Start over</button>':''}</div></div>
    <div class="go">${sure?`<p>The run you have now ends here.${book.game.battle?' Its result counts.':''}</p>`:old&&right[0]==='start'?`<p>Your run of ${short(old)} ends here if you start this one.</p>`:''}<div class="acts"><button class="${left[0]}">${left[1]}</button><button class="next ${right[0]}">${right[1]}</button></div></div></div>`;
}
// On the last page of a run: how it went against the other tries, and the button.
export const verdict=(book,day)=>{const d=book.days[day];return `<div class="daily-end"><p>${icon('day')}<b>Daily run, ${short(day)}</b></p><button class="copy">${icon('copy')}<span>Copy result</span></button></div>${d?.tries>1&&d.best?`<p class="so-far">Best of ${d.tries} tries: ${reachedIn(d.best)}</p>`:''}`;};
// In Records, beside the numbers of the player's own wars.
export const dailies=(book=empty())=>{const t=tally(book.days,today());return t.played?`<section class="rec-block" data-daily><h3>Daily runs</h3><dl class="stat-grid four">${[['Days played',t.played],['Wars won',t.won],['Days in a row',t.row],['Longest row',t.longest]].map(([k,v])=>`<div><dt>${k}</dt><dd><b>${v}</b></dd></div>`).join('')}</dl></section>`:'';};
// What the boss that just fell has opened.
const gift=k=>{const f=finds.find(f=>f.key===k),name=nameOf(f);return `<p>${f.type==='hue'?icon('gem'):f.type==='doctrine'?icon(doctrines[k].icon):cards[k].type==='module'?icon(k):icon('fly')}<span><b>${name} found</b><small>${f.type==='card'?f.boss==='devourer'?'It can turn up in your next game':'It lies among your prizes now':f.type==='doctrine'?`Doctrine<i>: ${doctrines[k].good}</i>`:'Choose it in the Codex'}</small></span></p>`;};
export const opened=o=>!o||o.level===null&&!o.admirals.length&&!o.finds?.length?'':`<div class="unlocked">${(o.finds??[]).map(gift).join('')}${o.level===null?'':`<p>${icon('hit')}<span><b>${levelName(o.level)} is open</b><small>${dangers[o.level-1].name}<i>: ${dangers[o.level-1].text}</i></small></span></p>`}${o.admirals.map(k=>`<p>${icon('trophy')}<span><b>${admirals[k].name} joins you</b><small>${admirals[k].title}</small></span></p>`).join('')}${o.level===null&&!o.admirals.length?'':'<small class="nextup">For your next new game</small>'}</div>`;
// In Records: how far each of them has come.
export const honours=rec=>`<ol class="honours">${Object.entries(admirals).map(([k,a])=>{const n=wonAt(rec,k);return `<li class="${free(rec,k)?'':'locked'}">${vessel(a.ship)}<span><b>${a.name}</b><small>${free(rec,k)?a.title:needs(a.after)}</small></span><em>${n>=0?levelName(n):free(rec,k)?'—':`${icon('lock')}<span class="sr">Locked. ${needs(a.after)}</span>`}</em></li>`;}).join('')}</ol>`;

import {bosses,deeds,tell,phaseText} from './bosses.js';
import {sector,picAt,last} from './career.js';
import {icon} from './icons.js';
import {vessel} from './vessels.js';
import {nameOf,answers} from './threat.js';
import {foes} from './cards.js';

// Who waits at the end of an act, and what they do that no other fleet does. Only
// pictures here; bosses.js has the rules and game.js opens the page.
export const sign=k=>icon(({fighters:'craft',bombers:'bomber',medic:'wrench'})[k]??k);
export const portrait=pic=>vessel('flagship',{side:1,family:foes[pic].boss.family,light:foes[pic].boss.light});
export const deedList=pic=>`<ul class="deeds">${bosses[pic].acts.map(d=>`<li>${icon(d.icon)}<span><b>${d.name}</b><em>${phaseText(d)||(d.from===undefined?'Always on':`${d.under?'Ready':'First'} after ${d.from} s`)}</em><small>${tell(d)}.</small><small class="answer">${d.tip}.</small></span></li>`).join('')}${bosses[pic].anchor?`<li>${icon('gravity')}<span><b>Anchored</b><small>A black hole takes only half as much of its flagship.</small></span></li>`:''}</ul>`;
// f is the boss as it waits now: what is worth less on that ground is not named.
export function dossier(g,act,left,here,off,going='',f=null){
  const pic=picAt(g,act),s=sector(act,pic),b=bosses[pic],bring=f?answers(f,g.records).bring:b.weak;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="chief-title"><div class="top"><h2 id="chief-title">${s.boss}</h2><span>${s.act}</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0"><div class="face">${portrait(pic)}<p class="motto">${b.line}</p></div>${deedList(pic)}
    <p class="mostly">Fleets differ. The win chance on the board counts all of this in: undo what lowers it.</p>
    ${bring.length?`<p class="weakto"><span>Can help</span>${bring.map(k=>`<i>${sign(k)}<b>${nameOf(k)}</b></i>`).join('')}</p>`:''}
    ${left===undefined?'':`<p class="clock">${here?`It has caught you. Beat it to go on${off?', or retreat':''}.`:`${going} The arrow on the map shows its next move before you make yours. Every system you hold makes it weaker.`} At power 100 it is an even fight.</p>`}
    <h3>The war</h3>${war(g,act)}</div></div>`;
}
// The whole war in a line: what is won, where you are and who is still to come.
export const war=(g,act,won=false)=>`<ol class="war">${Array.from({length:last+1},(_,i)=>{const s=sector(i,picAt(g,i)),done=won||i<act;return `<li class="${done?'done':i===act?'now':''}" ${!done&&i===act?'aria-current="step"':''}>${icon(done?'check':'boss')}<b>${s.boss.replace(/^The /,'')}</b><small>${i<last?`Act ${i+1}`:'Last'}${done?'<span class="sr">, beaten</span>':''}</small></li>`;}).join('')}</ol>`;
export const deedName=key=>deeds[key].name;

import {combos,doctrines,names,combosOf,tier,goal,power,known,stepsOf,givesOf,lab} from './combos.js';
import {cards} from './cards.js';
import {icon} from './icons.js';
import * as R from './rules.js';
import {found,needOf} from './finds.js';
import {how} from './treeview.js';

// Synergies and doctrines on the screen. Only pictures here: combos.js says what
// they do and rules.js counts the cards.
// On the board it is about this battle ("2/3"), elsewhere about the whole deck,
// where a number says how many of the cards there are.
const chip=(k,n,text,on)=>`<span class="combo ${on?'on':''}" style="--c:${combos[k].hue}">${icon(combos[k].icon)}${text}</span>`;
const sorted=n=>names.filter(k=>n[k]).sort((a,b)=>tier(b,n[b])-tier(a,n[a])||n[b]/goal(b,n[b])-n[a]/goal(a,n[a]));
// One card alone is on its way to nothing yet.
const begun=n=>sorted(n).filter(k=>n[k]>1);
const law=(k,name=false)=>`<span class="law"><s>${icon(doctrines[k].icon)}</s>${name===true?doctrines[k].name:''}</span>`;
const laws=g=>g.doctrines.length>3?`<span class="law"><s>${icon('book')}</s>${g.doctrines.length}</span>`:g.doctrines.map(k=>law(k)).join('');
// Under the win chance.
// What works in this battle, by name, and the one that is closest to it.
// One that has its cards and nobody to give to is not at work: three hangars over a bridge are no siege.
const works=(g,n,k)=>tier(k,n[k])&&R.served(g,k);
export const strip=g=>{const n=R.fielded(g),l=begun(n),on=l.filter(k=>works(g,n,k)),next=l.find(k=>!tier(k,n[k]));
  return laws(g)+on.slice(0,2).map(k=>chip(k,n[k],combos[k].name,true)).join('')+(on.length>2?`<span class="combo on">+${on.length-2}</span>`:'')+(next&&on.length<2?chip(next,n[next],`${goal(next,n[next])-n[next]} more for ${combos[next].name}`,false):'');};
// In the battle there is only room for what holds.
export const held=g=>{const n=R.fielded(g);return [...g.doctrines.map(k=>doctrines[k].name),...names.filter(k=>works(g,n,k)).map(k=>combos[k].name)].join(', ');};
export const badges=g=>{const n=R.fielded(g);return g.doctrines.map(k=>law(k)).join('')+names.filter(k=>works(g,n,k)).map(k=>chip(k,n[k],'',true)).join('');};
export const spoken=g=>{const n=R.fielded(g);return [...begun(n).map(k=>`${combos[k].name} ${n[k]} of ${goal(k,n[k])}`),...g.doctrines.map(k=>`Doctrine ${doctrines[k].name}`)].map(t=>`. ${t}`).join('');};
// What Carriers adds to a wing on the board.
export const lift=g=>power('carrier',R.fielded(g).carrier);
// And Wolf pack to a destroyer.
export const rush=g=>power('pack',R.fielded(g).pack);
// Above the deck, and one tap from what it all means.
export function chips(g){
  if(!g.battle)return '';
  const n=R.built(g),list=begun(n);if(!list.length&&!g.doctrines.length)return '';
  // Always one line high: it may not push the cards below it while a module is dragged.
  const shown=4,laws=g.doctrines.length>2?`<span class="law"><s>${icon('book')}</s>${g.doctrines.length}</span>`:g.doctrines.map(k=>law(k)).join('');
  return `<button class="builds" aria-label="Synergies in your deck: ${list.map(k=>`${combos[k].name}, ${n[k]} cards`).join('. ')||'none yet'}${g.doctrines.map(k=>`. Doctrine ${doctrines[k].name}`).join('')}. What they do"><span class="all"><span class="title">Synergies in the deck</span>${laws}${list.slice(0,shown).map(k=>chip(k,n[k],`<em>${combos[k].name}</em><b>${n[k]}</b>`,n[k]>=combos[k].at[0])).join('')}${list.length>shown?`<span class="combo">+${list.length-shown}</span>`:''}</span>${icon('more')}</button>`;
}
// On a card: what it is a part of, once the deck has more of it.
// In the hand they light up for what holds on the board.
export function marks(g,kinds,hand=false){
  const n=R.built(g),here=hand?R.fielded(g):n,l=names.filter(k=>Math.max(n[k],here[k])>1&&kinds.some(x=>combosOf(x).includes(k)));
  return l.length?`<span class="marks">${l.map(k=>chip(k,n[k],'',here[k]>=combos[k].at[0])).join('')}</span>`:'';
}
// On a card to choose: the signs of what it is a part of. What they stand for is
// said once below the cards, never on top of the picture.
const parts=(g,kinds)=>{const n=R.built(g);return names.filter(k=>{const m=kinds.filter(x=>combosOf(x).includes(k)).length;return m&&n[k]+m>1;});};
export const gains=(g,kinds)=>{const l=parts(g,kinds);return l.length?`<span class="gains${kinds.length>1?' above':''}" role="img" aria-label="Part of ${l.map(k=>combos[k].name).join(', ')}">${l.map(k=>chip(k,0,'',true)).join('')}</span>`:'';};
// cards is what each of them would bring.
export function legend(g,cards){
  const n=R.built(g),l=names.filter(k=>cards.some(x=>parts(g,x).includes(k))).sort((a,b)=>n[b]-n[a]).slice(0,3);if(!l.length)return '';
  return `<button class="sums" aria-label="Synergies. What each one takes and gives"><span class="top">Synergies: play enough of the cards together${icon('more')}</span>${l.map(k=>{const c=combos[k];return `<span class="syn" style="--c:${c.hue}">${icon(c.icon)}<span><b><u>${c.at[0]} </u>${c.name}</b><s> cards: ${c.brief(c.gives[0])}</s></span><em>${n[k]} in deck</em></span>`;}).join('')}</button>`;
}
// What a ship and its modules are a part of, for the page about them.
export const lines=(g,kinds,deck)=>names.filter(k=>kinds.some(x=>combosOf(x).includes(k))).map(k=>{const n=(deck?R.built(g):R.fielded(g))[k];return `<button class="boost combo ${n>=combos[k].at[0]?'on':''}" data-style="${k}" style="--c:${combos[k].hue}">${icon(combos[k].icon)}<span>Part of <b>${combos[k].name}</b><small>${goal(k,n)} on the board: ${combos[k].brief(givesOf(k)[stepsOf(k).indexOf(goal(k,n))])}</small></span><em>${deck?`${n} in your deck`:`${n} of ${goal(k,n)} there now`}</em>${icon('more')}</button>`;});
// In this battle.
export function now(g){
  const n=R.fielded(g),l=begun(n);
  return `${g.doctrines.length?`<h3>Your doctrines</h3>${g.doctrines.map(k=>creed(k)).join('')}`:''}${l.length?`<h3>Your synergies</h3>${l.map(k=>`<p class="boost combo ${works(g,n,k)?'on':''}" style="--c:${combos[k].hue}">${icon(combos[k].icon)}<span><b>${combos[k].name}</b> ${n[k]} of ${goal(k,n[k])} on the board${tier(k,n[k])===stepsOf(k).length?'':`<small>${goal(k,n[k])-n[k]} more: ${combos[k].brief(givesOf(k)[tier(k,n[k])])}</small>`}</span><em>${works(g,n,k)?combos[k].brief(power(k,n[k])):tier(k,n[k])?R.lacks[k]:'not yet'}</em></p>`).join('')}`:''}`;
}
export const creed=(k,pick=false)=>{const d=doctrines[k];return `<${pick?`button data-k="${k}"`:'div'} class="law-card"><s>${icon(d.icon)}</s><span><b>${d.name}</b><span class="good">${d.good}</span><span class="bad">${d.bad}</span></span></${pick?'button':'div'}>`;};
export function sheet(g){
  const deck=R.built(g),here=R.open(g)?null:R.fielded(g);
  const one=k=>{const c=combos[k],n=deck[k];return `<section class="${n>=c.at[0]?'on':''}" style="--c:${c.hue}"><h3>${icon(c.icon)}${c.name}<b>${n} in your deck${here?`, ${here[k]} on the board`:''}</b></h3>
    ${stepsOf(k).map((a,i)=>`<p class="${here&&tier(k,here[k])===i+1?'now':''}"><b>${a}</b><span>${c.say(givesOf(k)[i])}</span></p>`).join('')}
    <small>${[...c.of,...lab().also?.[k]??[]].map(x=>`<i>${cards[x].type==='module'?icon(x):icon(x==='bombers'?'bomber':x==='fighters'?'craft':x==='medic'?'wrench':'fly')}${cards[x].name}${found(g.records,x)?'':` (${g.daily?'not in a daily run':needOf(x)})`}</i>`).join('')}</small>${how(k)}</section>`;};
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="combos-title"><div class="top"><h2 id="combos-title">Synergies</h2><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0">${g.doctrines.length?`<h3>Your doctrines</h3>${g.doctrines.map(k=>creed(k)).join('')}`:''}<p>Cards that help each other. A synergy works in a battle when enough of its cards are on the board: ships, the modules they carry and what is on your flagship. Cards that wait in the deck do not count.</p>
    <div class="sets">${known().sort((a,b)=>deck[b]/combos[b].at[0]-deck[a]/combos[a].at[0]).map(one).join('')}</div></div></div>`;
}

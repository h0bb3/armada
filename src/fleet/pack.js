import {cards} from './cards.js';
import {icon,scrap} from './icons.js';
import {vessel} from './vessels.js';
import {chips} from './builds.js';
import * as R from './rules.js';

// The deck on the screen: all of it, and the ships that
// fell. Only pictures here; rules.js has the rules and game.js
// the buttons. face(c) draws a ship of the deck as a card.
const close=`<button class="x round" aria-label="Close">${icon('close')}</button>`;
const shape=c=>`card r${cards[c.kind].rarity} t-${cards[c.kind].type}`;
const best=(a,b)=>cards[b.kind].cost*b.level-cards[a.kind].cost*a.level||a.kind.localeCompare(b.kind)||a.id-b.id;
const tile=(g,c,face,on)=>`<button class="${shape(c)} ${on?'on':''}" data-id="${c.id}" aria-label="${cards[c.kind].name}, level ${c.level}${c.id===g.pin?', pinned':''}${on?', on the board':''}">${face(c)}${on?`<span class="tick">${icon('check')}</span>`:''}</button>`;
// What the colour of a frame means. It is how rare the card is and nothing else.
export const legend=()=>`<p class="legend"><b>Frames</b>${['Common','Uncommon','Rare'].map((t,i)=>`<span class="r${i+1}"><i></i>${t}</span>`).join('')}</p>`;

// The other pile: all the module cards, those of this battle first.
function mods(g,face){
  const dealt=c=>!g.gifts&&!!g.kit?.includes(c.id),l=R.modules(g).sort((a,b)=>dealt(b)-dealt(a)||cards[b.kind].rarity-cards[a.kind].rarity||a.id-b.id),n=R.kitSize(g);
  return l.length?`<h3>Module cards<b>${l.length}</b></h3><p>${l.length>n?`You are dealt ${n} of them for each battle.`:'You are dealt all of them for each battle.'}</p><div class="tiles">${l.map(c=>`<button class="${shape(c)} ${dealt(c)?'on':''}" data-mod="${c.id}" aria-label="${cards[c.kind].name}, level ${c.level}${dealt(c)?', dealt for this battle':''}">${face(c)}${dealt(c)?`<span class="tick">${icon('check')}</span>`:''}</button>`).join('')}</div>`:'';
}
export function overview(g,face){
  const own=R.lies(g),out=new Set(R.all(g).map(s=>s.id)),at=ids=>ids.map(id=>R.card(g,id)).filter(c=>!c.lent).sort((a,b)=>own(a.id)-own(b.id)||best(a,b));
  const part=(title,note,list)=>list.length?`${title?`<h3>${title}<b>${list.length}</b></h3>`:''}${note?`<p>${note}</p>`:''}<div class="tiles">${list.map(c=>tile(g,c,face,!g.gifts&&out.has(c.id))).join('')}</div>`:'';
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="deck-title"><div class="top"><h2 id="deck-title">Your deck</h2><span>${R.deck(g).length} ships${R.modules(g).length?`, ${R.modules(g).length} modules`:''}</span>${close}</div>
    <div class="pages">${chips(g)}${legend()}${g.gifts?part('','',at(R.deck(g).map(c=>c.id))):part('In your hand','',at(g.hand))+part('Not in this hand','All of them are shuffled again after the battle.',at([...g.pile,...g.rest]))}${mods(g,face)}</div></div>`;
}
// How many there are of each, while a new one is picked.
export function census(g){
  const list=R.deck(g),n=new Map();for(const c of list)n.set(c.kind,(n.get(c.kind)??0)+1);
  const all=[...n].sort(([a],[b])=>cards[b].cost-cards[a].cost||a.localeCompare(b));
  return `<button class="census" aria-label="Your deck, ${list.length} ships: ${all.map(([k,m])=>`${m} ${cards[k].name}`).join(', ')}. Look at all of them"><b>Your deck<em>${list.length} ships, ${R.handSize(g)} in a hand</em></b>${all.map(([k,m])=>`<span class="${k}">${vessel(k)}<i>${m}</i></span>`).join('')}${icon('more')}</button>`;
}
// A ship that fell is rebuilt there and then, or gone.
export function losses(g,face){
  const list=R.down(g),sum=list.reduce((n,c)=>n+R.rebuildPrice(g,c),0),deck=R.deck(g).length;
  return `<div class="panel"><h1>${list.length===1?'A ship fell':`${list.length} ships fell`}</h1><p>${list.every(c=>cards[c.kind].type==='ship')?'Rebuild a ship now, with half its hull, or it leaves your deck for good.':list.some(c=>cards[c.kind].type==='ship')?'Rebuild them now or they leave your deck for good. Ships come back with half their hull, wings whole.':'Rebuild a wing now or it leaves your deck for good.'}${list.some(c=>c.modules.length)?' Its modules stay with you.':''}</p>
    <p class="gain">${scrap}<b>${g.scrap}</b> scrap</p>
    <div class="fallen">${list.map(c=>{const p=R.rebuildPrice(g,c);return `<div data-id="${c.id}"><span class="${shape(c)}">${face(c)}</span><button class="rebuild ${p>g.scrap?'poor':''}" aria-label="Rebuild ${cards[c.kind].name} for ${p} scrap">${icon('wrench')}Rebuild<b>${scrap}${p}</b></button><button class="leave" aria-label="Let ${cards[c.kind].name} go for ${R.worth(c)} scrap">Let go<b>+${R.worth(c)}</b></button></div>`;}).join('')}</div>
    ${deck<R.handSize(g)?`<p class="short">Only ${deck} left in your deck. Reserves fill your hand until you have ${R.handSize(g)}.</p>`:''}
    ${list.length>1?`<div class="ends"><button class="none">Let all go<b>+${list.reduce((n,c)=>n+R.worth(c),0)}</b></button><button class="next all ${sum>g.scrap?'poor':''}">Rebuild all ${scrap}${sum}</button></div>`:''}</div>`;
}

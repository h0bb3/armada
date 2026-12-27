import {cards} from './cards.js';
import {icon,scrap} from './icons.js';
import {vessel} from './vessels.js';
import * as R from './rules.js';

// The deck on the screen: all of it, the hand that goes back for another, and
// the ships that fell. Only pictures here; rules.js has the rules and game.js
// the buttons. face(c) draws a ship of the deck as a card.
const close=`<button class="x round" aria-label="Close">${icon('close')}</button>`;
const shape=c=>`card r${cards[c.kind].rarity} t-${cards[c.kind].type}`;
const best=(a,b)=>cards[b.kind].cost*b.level-cards[a.kind].cost*a.level||a.kind.localeCompare(b.kind)||a.id-b.id;
const tile=(g,c,face)=>`<button class="${shape(c)}" data-id="${c.id}" aria-label="${cards[c.kind].name}, level ${c.level}${c.id===g.pin?', pinned':''}">${face(c)}</button>`;

export function overview(g,face){
  const at=ids=>ids.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(best);
  const part=(title,note,list)=>list.length?`${title?`<h3>${title}<b>${list.length}</b></h3>`:''}${note?`<p>${note}</p>`:''}<div class="tiles">${list.map(c=>tile(g,c,face)).join('')}</div>`:'';
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="deck-title"><div class="top"><h2 id="deck-title">Your deck</h2><span>${R.deck(g).length} ships</span>${close}</div>
    <div class="pages">${g.gifts?part('','',at(R.deck(g).map(c=>c.id))):part('In your hand','',at(g.hand))+part('Not in this hand','All of them are shuffled again after the battle.',at([...g.pile,...g.rest]))}</div></div>`;
}
// How many there are of each, while a new one is picked.
export function census(g){
  const list=R.deck(g),n=new Map();for(const c of list)n.set(c.kind,(n.get(c.kind)??0)+1);
  const all=[...n].sort(([a],[b])=>cards[b].cost-cards[a].cost||a.localeCompare(b));
  return `<button class="census" aria-label="Your deck, ${list.length} ships: ${all.map(([k,m])=>`${m} ${cards[k].name}`).join(', ')}. Look at all of them"><b>Your deck<em>${list.length} ships</em></b>${all.map(([k,m])=>`<span class="${k}">${vessel(k)}<i>${m}</i></span>`).join('')}${icon('more')}</button>`;
}
export function swapping(g,face,out){
  const n=out.size,most=R.spare(g);
  return `<div class="panel" role="dialog" aria-modal="true" aria-label="Redraw">${close}<h2>Redraw</h2><p>Send ships back and draw others. Once for each hand.</p>
    <div class="tiles">${g.hand.map(id=>R.card(g,id)).map(c=>{const no=c.lent||c.id===g.pin;return `<button class="${shape(c)} ${out.has(c.id)?'out':''}" data-id="${c.id}" aria-pressed="${out.has(c.id)}" ${no||!out.has(c.id)&&n>=most?'disabled':''} aria-label="${cards[c.kind].name}${c.id===g.pin?', pinned':''}">${face(c)}${out.has(c.id)?`<span class="back">${icon('loader')}</span>`:''}</button>`;}).join('')}</div>
    <div class="ends"><button class="next" ${n?'':'disabled'}>${n?`Redraw ${n}`:'Tap the ones to send back'}</button></div></div>`;
}
// A ship that fell is rebuilt there and then, or gone.
export function losses(g,face){
  const list=R.down(g),sum=list.reduce((n,c)=>n+R.rebuildPrice(g,c),0),deck=R.deck(g).length;
  return `<div class="panel"><h1>${list.length===1?'A ship fell':`${list.length} ships fell`}</h1><p>Rebuild a ship now, or it leaves your deck for good.${list.some(c=>c.modules.length)?' Its modules stay with you.':''}</p>
    <p class="gain">${scrap}<b>${g.scrap}</b> scrap</p>
    <div class="fallen">${list.map(c=>{const p=R.rebuildPrice(g,c);return `<div data-id="${c.id}"><span class="${shape(c)}">${face(c)}</span><button class="rebuild ${p>g.scrap?'poor':''}" aria-label="Rebuild ${cards[c.kind].name} for ${p} scrap">${icon('wrench')}Rebuild<b>${scrap}${p}</b></button><button class="leave" aria-label="Let ${cards[c.kind].name} go for ${R.worth(c)} scrap">Let go<b>+${R.worth(c)}</b></button></div>`;}).join('')}</div>
    ${deck<R.handSize(g)?`<p class="short">Only ${deck} left in your deck. Reserves fill your hand until you have ${R.handSize(g)}.</p>`:''}
    ${list.length>1?`<div class="ends"><button class="next all ${sum>g.scrap?'poor':''}">Rebuild all ${scrap}${sum}</button></div>`:''}</div>`;
}

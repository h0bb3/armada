import {cards} from './cards.js';
import {icon,scrap,star} from './icons.js';
import * as R from './rules.js';

// The page where the deck is built, beside the map and the battle: every ship
// there is and what it carries, what an upgrade costs, and the modules that sit
// nowhere yet. Only pictures here; rules.js has the prices and game.js the
// buttons. face(c,slots) draws a card with its places for modules.
const shape=c=>`r${cards[c.kind].rarity??2} t-${cards[c.kind].type}`;
const best=(a,b)=>cards[b.kind].cost*b.level-cards[a.kind].cost*a.level||a.kind.localeCompare(b.kind)||a.id-b.id;

// Everything there is, the flagship first and each ship before what it carries:
// those of this hand, then the others of the deck. Loose modules come last.
export function owned(g){
  const at=id=>R.card(g,id),flag={kind:'flagship',level:g.flag.level,flag:true};
  return {fleet:[flag,...g.flag.modules.map(at),...[...g.hand,...g.pile,...g.rest].map(at).filter(c=>!c.lent).flatMap(c=>[c,...c.modules.map(at)])],hand:R.loose(g)};
}
// held is the module that is on its way to a ship. raided: they are already here.
// lie is the order the ships lie in already.
export function page(g,face,{held=null,undo=false,raided=false,lie=[]}={}){
  const at=c=>{const i=lie.indexOf(c.id);return i<0?lie.length:i;},order=(a,b)=>at(a)-at(b)||best(a,b);
  const loose=R.loose(g),hand=g.hand.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(order),others=R.deck(g).filter(c=>!g.hand.includes(c.id)).sort(order);
  const flag={id:0,kind:'flagship',level:g.flag.level,modules:g.flag.modules};
  const tile=c=>{
    const p=R.price(g,c.id?c:g.flag),seat=c.id?R.seatFor(g,c.id):g.flag,name=cards[c.kind].name;
    const can=held&&R.carries(g,seat,held.kind),full=can&&R.free(g,seat)<=0;
    return `<div class="tile ${held?can?'can':'not':''}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}${c.id&&c.id===g.pin?', pinned':''}${can?full?'. Swap a module here':'. Fit it here':''}">${face(c,R.sockets(g,seat))}${full?'<span class="full">Swap</span>':''}</button>
      <button class="raise ${p>g.scrap?'poor':''}" data-id="${c.id}" ${p===Infinity||held?'disabled':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button></div>`;
  };
  const p=R.starPrice(g),n=R.command(g),fits=R.unfitted(g).length;
  const tray=loose.length?`<section class="tray"><h3>${held?`Tap a ship for the ${cards[held.kind].name.toLowerCase()}`:fits?'Fit your modules':'Modules without a ship'}</h3><div class="lying">${loose.map(c=>`<button class="card ${shape(c)} ${c===held?'held':''} ${fits&&!held?'lead':''}" data-loose="${c.id}" aria-pressed="${c===held}">${face(c)}</button>`).join('')}</div></section>`:'';
  return `<header class="plan"><div><h2>Your deck</h2><p class="state"><b class="purse">${scrap}<span>${g.scrap}</span></b><b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b><b class="most">${star}${n} command</b></p></div>
      ${undo?`<button class="undo round" aria-label="Undo the last module" title="Undo the last module">${icon('undo')}</button>`:''}<button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="scroll" tabindex="-1">${tray}
      <h3>Flagship and this hand</h3><div class="tiles">${[flag,...hand].map(tile).join('')}</div>
      ${others.length?`<h3>The rest of your deck<b>${others.length}</b></h3><div class="tiles">${others.map(tile).join('')}</div>`:''}
      ${p<Infinity?`<div class="deals"><button class="star">${star}<span><b>One more command</b><small>${n} → ${n+1}. Play more of each hand, for good</small></span><b class="due ${p>g.scrap?'poor':''}">${scrap}${p}</b></button></div>`:''}</div>
    <footer><button class="next">${raided?'Meet the raiders':'To the map'}</button></footer>`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);

import {cards,done} from './cards.js';
import {icon,scrap,star} from './icons.js';
import * as R from './rules.js';

// What scrap is good for, one thing at a time. Only pictures here; rules.js has
// the prices and game.js the buttons. face(kind,level,options) draws a card.
const lv=n=>`<u class="lv">${n}</u>`;
const head=(title,g,back)=>`<div class="top">${back?`<button class="back round" aria-label="Back">${icon('back')}</button>`:''}<h2>${title}</h2><div class="purse">${scrap}<b>${g.scrap}</b></div><button class="x round" aria-label="Close">${icon('close')}</button></div>`;
const cost=(p,g,free='Free')=>`<b class="due ${p>g.scrap?'poor':''}">${p?scrap+p:free}</b>`;
const shape=c=>`r${cards[c.kind].rarity??2} t-${cards[c.kind].type}`;

// Everything there is, the flagship first and each ship before what it carries:
// those of this hand, then the others of the deck. Loose modules come last.
export function owned(g){
  const at=id=>R.card(g,id),flag={kind:'flagship',level:g.flag.level,flag:true};
  return {fleet:[flag,...g.flag.modules.map(at),...[...g.hand,...g.pile,...g.rest].map(at).filter(c=>!c.lent).flatMap(c=>[c,...c.modules.map(at)])],hand:R.loose(g)};
}
export function main(g){
  const {fleet}=owned(g),near=fleet.filter(c=>R.price(g,c)<=g.scrap).length;
  const p=R.starPrice(g),n=R.command(g),most=R.canRetire(g);
  const line=(cls,pic,name,text,end)=>`<button class="${cls}">${pic}<span><b>${name}</b><small>${text}</small></span>${end}</button>`,go=icon('more','go');
  return `<div class="panel shop">${head('Workshop',g)}<div class="deals">
    ${p<Infinity?line('star',star,'One more command',`${n} → ${n+1}. Play more of each hand, for good`,cost(p,g)):''}
    ${line('raise',icon('up'),'Upgrade',near?`${near} ${near===1?'card':'cards'} in your deck within reach`:'Better ships and modules',go)}
    ${line('thin',icon('scrapping'),'Retire a ship',most?`A smaller deck brings your best ships more often. ${scrap}${R.retirePrice(g)}`:'Your deck is as small as it can be',go)}</div></div>`;
}
// Group each shelf by what can be paid for, keeping the indices in owned().
export function upgrades(g,face){
  const {fleet,hand}=owned(g);
  // Two of a kind are told apart by where they are.
  const where=c=>{
    if(c.flag||g.flag.modules.includes(c.id))return c.flag?'':'Flagship';
    const s=c.modules?c:R.deck(g).find(s=>s.modules.includes(c.id));if(!s)return '';
    return s!==c?`On ${cards[s.kind].name.toLowerCase()}${s.level>1?` L${s.level}`:''}`:g.hand.includes(s.id)?'In hand':'';
  };
  function part(list,from){
    const ready=[],later=[];
    for(const [i,c] of list.entries()){
      const p=R.price(g,c);if(p===Infinity)continue;
      const poor=p>g.scrap;
      (poor?later:ready).push(`<button class="buy ${poor?'poor':''}" data-i="${i+from}" aria-label="Upgrade ${cards[c.kind].name} to level ${c.level+1} for ${p} scrap${where(c)?`. ${where(c)}`:''}"><span class="card ${shape(c)}">${face(c.kind,c.level,{id:c.id,mods:(c.modules??[]).map(id=>R.card(g,id))})}</span><b>${scrap+p}</b><small class="where-on">${where(c)}</small></button>`);
    }
    return `<div class="shelf">${ready.join('')}${later.join('')}</div>`;
  }
  return `<div class="panel shop">${head('Upgrade',g,true)}${part(fleet,0)}${hand.some(c=>!done(c.kind,c.level))?`<h3>Not on a ship yet</h3>${part(hand,fleet.length)}`:''}</div>`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);

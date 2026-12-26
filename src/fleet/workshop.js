import {cards,done} from './cards.js';
import {icon,scrap,star} from './icons.js';
import * as R from './rules.js';

// What scrap is good for, one thing at a time. Only pictures here; rules.js has
// the prices and game.js the buttons. face(kind,level,options) draws a card.
const lv=n=>`<u class="lv">${n}</u>`;
const head=(title,g,back)=>`<div class="top">${back?`<button class="back round" aria-label="Back">${icon('back')}</button>`:''}<h2>${title}</h2><div class="purse">${scrap}<b>${g.scrap}</b></div><button class="x round" aria-label="Close">${icon('close')}</button></div>`;
const cost=(p,g,free='Free')=>`<b class="due ${p>g.scrap?'poor':''}">${p?scrap+p:free}</b>`;
const shape=c=>`r${cards[c.kind].rarity??2} t-${cards[c.kind].type}`;

// Everything in the fleet, the flagship first and each ship before what it
// carries. Then the hand.
export function owned(g){
  const at=id=>R.card(g,id),seats=[...R.all(g),...R.posted(g)],flag={kind:'flagship',level:g.flag.level,flag:true};
  return {fleet:[flag,...[...g.flag.modules,...R.postedFlag(g)].map(at),...seats.flatMap(s=>[at(s.id),...s.modules.map(at)])],hand:R.hand(g)};
}
export function main(g){
  const pairs=R.pairs(g),free=pairs.filter(p=>!p.price).length,{fleet}=owned(g),near=fleet.filter(c=>R.price(g,c)<=g.scrap).length;
  const p=R.starPrice(g),n=R.command(g),l=R.buildLevel(g);
  const line=(cls,pic,name,text,end)=>`<button class="${cls}">${pic}<span><b>${name}</b><small>${text}</small></span>${end}</button>`,go=icon('more','go');
  return `<div class="panel shop">${head('Workshop',g)}<div class="deals">
    ${p<Infinity?line('star',star,'One more command',`${n} → ${n+1}. Room for more ships, for good`,cost(p,g)):''}
    ${line('raise',icon('up'),'Upgrade',near?`${near} ${near===1?'card':'cards'} in your fleet within reach`:'Better ships and modules',go)}
    ${pairs.length?line('merge',icon('merge'),'Merge two alike',free?`${free} ${free===1?'pair':'pairs'} for free. Clears your hand`:`${pairs.length} ${pairs.length===1?'pair':'pairs'}. Clears your hand`,go):''}
    ${line('build',icon('plus'),'Build a card',`Any ship or module${l>1?`, at level ${l}`:''}`,go)}</div></div>`;
}
// Group each shelf by what can be paid for, keeping the indices in owned().
export function upgrades(g,face){
  const {fleet,hand}=owned(g);
  function part(list,from){
    const ready=[],later=[];
    for(const [i,c] of list.entries()){
      const p=R.price(g,c);if(p===Infinity)continue;
      const poor=p>g.scrap;
      (poor?later:ready).push(`<button class="buy ${poor?'poor':''}" data-i="${i+from}" aria-label="Upgrade ${cards[c.kind].name} to level ${c.level+1} for ${p} scrap"><span class="card ${shape(c)}">${face(c.kind,c.level,{hurt:c.hurt,id:c.id})}</span><b>${scrap+p}</b></button>`);
    }
    return `<div class="shelf">${ready.join('')}${later.join('')}</div>`;
  }
  return `<div class="panel shop">${head('Upgrade',g,true)}${part(fleet,0)}${hand.some(c=>!done(c.kind,c.level))?`<h3>In your hand</h3>${part(hand,fleet.length)}`:''}</div>`;
}
// Where a card is. With several fleets, two alike can be on ships that are alike.
const place=g=>c=>{
  const here={...g,flag:g.flag.modules},fleets=g.posts?g.posts.map((p,f)=>f===g.post?here:p):[here];
  for(const [f,p] of fleets.entries()){
    const s=[{modules:p.flag},...R.all(p)].find(s=>s.id===c.id||s.modules.includes(c.id)),fleet=`fleet\u00a0${f+1}`;if(!s)continue;
    const ship=s.id?cards[R.card(g,s.id).kind].name.toLowerCase():'flagship';
    return s.id===c.id?`in ${g.posts?fleet:'your fleet'}`:g.posts?`on ${ship}, ${fleet}`:`on your ${ship}`;
  }
  return '';
};
export function merges(g){
  const list=R.pairs(g),free=list.filter(p=>!p.price).length,where=place(g);
  return `<div class="panel shop">${head('Merge two alike',g,true)}<p>Two of a kind become one, a level above the better.</p>
    ${list.length?'':'<p class="none">No two alike left.</p>'}<div class="pairs">${list.map(({c,x,price},i)=>`<div class="mod r${cards[c.kind].rarity}"><s>${icon(cards[c.kind].type==='module'?c.kind:cards[c.kind].type==='wing'?'craft':'fly')}</s><div><b>${cards[c.kind].name}${where(c)?`<small>${where(c)}</small>`:''}</b><span class="sum">${lv(c.level)}+${lv(x.level)}→${lv(Math.max(c.level,x.level)+1)}</span></div><button class="up ${price>g.scrap?'poor':''}" data-i="${i}" aria-label="Merge two ${cards[c.kind].name}">${cost(price,g)}</button></div>`).join('')}</div>
    ${free>1?`<div class="pay"><button class="next all">Merge all ${free} free pairs</button></div>`:''}</div>`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);
export function yard(g,held,face,say){
  const l=R.buildLevel(g),part=type=>`<div class="shelf">${kinds(type).map(kind=>{const p=R.buildPrice(g,kind);return `<button class="buy ${p>g.scrap?'poor':''} ${kind===held?'held':''}" data-kind="${kind}" aria-label="${cards[kind].name}, ${p} scrap" aria-pressed="${kind===held}"><span class="card ${shape({kind})}">${face(kind,l)}</span><b>${scrap+p}</b></button>`;}).join('')}</div>`;
  const p=held&&R.buildPrice(g,held);
  return `<div class="panel shop">${head('Build a card',g,true)}<h3>Ships</h3>${part('ship')}<h3>Modules</h3>${part('module')}
    <div class="pay">${held?`<p>${say(held,l)}</p>`:'<p>Tap a card to read about it.</p>'}<button class="next make ${held&&p<=g.scrap?'':'poor'}" ${held?'':'disabled'}>${held?`Build ${cards[held].name.toLowerCase()} ${scrap}${p}`:'Build'}</button></div></div>`;
}

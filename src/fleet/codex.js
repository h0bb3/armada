import {cards,shipStats} from './cards.js';
import {hullAt,sizeAt} from './career.js';
import {muster} from './combat.js';
import {icon,star} from './icons.js';
import {flagSlots,me,rank,costIn} from './rules.js';
import {gunsBy} from './combos.js';
import {kinds} from './workshop.js';

// Cards in the hand, fitted and in other fleets all live in g.cards. The
// flagship is the one exception, both here and in the workshop's build list.
export function collection(g){
  const levels=new Map([['flagship',g.flag.level]]);
  for(const {kind,level,lent} of g.cards)if(!lent)levels.set(kind,Math.max(level,levels.get(kind)??0));
  return levels;
}
export const rarity=kind=>['Unique','Common','Uncommon','Rare'][cards[kind].rarity??0];

export function catalogue(levels,picture){
  const ships=['flagship',...kinds('ship')],modules=kinds('module');
  function entry(kind){
    const c=cards[kind],level=levels.get(kind),label=rarity(kind);
    return `<button class="card r${c.rarity??0}" data-kind="${kind}" aria-label="${c.name}, ${label}, ${level?'owned at level '+level:'not owned'}">
      ${picture(kind,level??1)}${c.type==='module'?`<span class="glyph">${icon(kind)}</span>`:''}
      <span class="name">${c.name}</span><span class="rarity">${label}</span>
      ${level?`<span class="owned">${icon('check')}L${level}</span>`:''}
    </button>`;
  }
  const group=(title,list)=>`<h3>${title}</h3><div class="entries">${list.map(entry).join('')}</div>`;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="codex-title">
    <div class="top"><button class="back round" aria-label="Back to menu">${icon('back')}</button><h2 id="codex-title">Codex</h2>
      <span>${icon('check')}${levels.size} of ${ships.length+modules.length} owned</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages">${group('Ships &amp; wings',ships)}${group('Modules',modules)}</div>
  </div>`;
}

// A clean hull at the displayed level, even when every copy is damaged or
// fitted. A wing still needs a flagship to launch from in the 3D scene.
export function specimen(g,kind,level){
  const c=cards[kind],s={kind,level},r=rank(g);
  const fleet={...me,hull:hullAt(r),big:sizeAt(r),doctrines:g.doctrines,flag:{kind:'flagship',level:g.flag.level},
    front:c.type==='ship'&&kind!=='flagship'?[s]:[],back:[],wings:c.type==='wing'?[s]:[]};
  const units=muster(fleet,0),u=units.find(v=>v.kind===kind);
  const slots=kind==='flagship'?flagSlots(g):c.slots??0;
  // What the doctrines change is part of what the ship is worth here.
  return {fleet,units,u,slots,cost:costIn(g,kind),guns:gunsBy(g.doctrines,kind)};
}

const tactics={
  flagship:'A shield on your flagship protects the entire back row.',
  destroyer:'Put it in front to give a ship behind it cover for just one command.',
  cruiser:'Fit armour and keep a repair ship nearby to hold the line longer.',
  battleship:'Fit a Battle brain to free up command for another ship.',
  medic:'Keep it behind a ship in the front row to boost repairs. Fit a weapon if you want it to fire.',
  fighters:'Fighters attack ships once the enemy runs out of wings. Seekers give them a harder punch.',
  bombers:'Fit a Hangar on any ship to boost the damage of both wings, and a Cloak on the bombers to get past flak.'
};
export function facts({u,slots,cost,guns},counters){
  const c=cards[u.kind],s=shipStats(u.kind,u.level);
  const stat=(pic,label,n)=>`<div><dt>${pic}${label}</dt><dd>${n}</dd></div>`;
  return `<p class="role">${c.text}</p>
    <dl class="specs">
      ${stat(icon('heart'),u.wing?`Hull · ${c.craft} craft`:'Hull',u.max)}
      ${stat(icon('hit'),'Damage/s',Math.round(s.dmg/c.every*guns))}
      ${stat(star,'Command',cost)}
      ${stat(icon('gem'),'Module slots',slots)}
      ${s.mend?stat(icon('wrench'),'Repairs/s',s.mend):''}
    </dl><p class="when">${tactics[u.kind]}</p>${counters}`;
}

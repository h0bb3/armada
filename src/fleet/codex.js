import {cards,shipStats,fill} from './cards.js';
import {sizeAt} from './career.js';
import {muster} from './combat.js';
import {icon,star} from './icons.js';
import {flagSlots,me,rank,costIn,grown} from './rules.js';
import {ownBy} from './combos.js';
import {kinds} from './workshop.js';
import {doctrines} from './combos.js';
import {bosses} from './bosses.js';
import {creed} from './builds.js';
import {honours} from './commission.js';
import {finds,found,needOf,needs,nameOf,givenBy,bossName,hues,lightOf,plainLight,tally} from './finds.js';

// Cards in the hand, fitted and in other fleets all live in g.cards. The
// flagship is the one exception, both here and in the workshop's build list.
export function collection(g){
  const levels=new Map([['flagship',g.flag.level]]);
  for(const {kind,level,lent} of g.cards)if(!lent)levels.set(kind,Math.max(level,levels.get(kind)??0));
  return levels;
}
export const rarity=kind=>['Unique','Common','Uncommon','Rare'][cards[kind].rarity??0];

export function catalogue(levels,picture,rec={}){
  const ships=['flagship',...kinds('ship')],modules=kinds('module');
  function entry(kind){
    const c=cards[kind],level=levels.get(kind),shut=!found(rec,kind),label=shut?needOf(kind):rarity(kind);
    return `<button class="card r${c.rarity??0} ${shut?'unfound':''}" data-kind="${kind}" aria-label="${c.name}, ${label}, ${shut?'not found yet':level?'owned at level '+level:'not owned'}">
      ${picture(kind,level??1)}${c.type==='module'?`<span class="glyph">${icon(kind)}</span>`:''}
      <span class="name">${c.name}</span><span class="rarity">${label}</span>
      ${shut?`<span class="owned shut">${icon('lock')}</span>`:level?`<span class="owned">${icon('check')}L${level}</span>`:''}
    </button>`;
  }
  const group=(title,list)=>`<h3>${title}</h3><div class="entries">${list.map(entry).join('')}</div>`;
  const [got,all]=tally(rec),laws=Object.keys(doctrines).filter(k=>!doctrines[k].own).sort((a,b)=>found(rec,b)-found(rec,a));
  const law=k=>found(rec,k)?creed(k):`<div class="unfound">${creed(k)}<em>${icon('lock')}${needOf(k)}</em></div>`;
  // Every boss, and what it gives when it falls for the first time.
  const boss=({key,line})=>{const n=rec.felled?.[key]??0,f=givenBy(key);
    return `<li class="${n?'beaten':''}"><span><b>${bossName(key)}</b><small>${line}</small></span><em>${icon(n?'check':'lock')}${nameOf(f)}</em><i>${n?`Beaten ${n===1?'once':`${n} times`}`:'Not beaten yet'}</i></li>`;};
  // A light comes from a danger or from a boss.
  const from=f=>f.boss?bossName(f.boss).replace('The ',''):`Danger ${f.danger}`;
  const now=lightOf(rec),lamp=(h,why='')=>`<button data-hue="${h.key}" class="${why?'unfound':''}" style="--c:${h.light}" aria-pressed="${now===h.light}" aria-label="${h.name}${why?`. ${why}`:''}"><s></s><b>${h.name.replace(' lights','')}</b>${why?`<small>${icon('lock')}${from(finds.find(f=>f.key===h.key))}</small>`:`<small>${now===h.light?'In use':'Use'}</small>`}</button>`;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="codex-title">
    <div class="top"><button class="back round" aria-label="Back to menu">${icon('back')}</button><h2 id="codex-title">Codex</h2>
      <span>${icon('trophy')}${got} of ${all} found</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages">${group('Ships &amp; wings',ships)}${group('Modules',modules)}
      <h3>Doctrines</h3><div class="all-laws">${laws.map(law).join('')}</div><h3>Admirals</h3>${honours(rec)}<h3>Bosses</h3><ul class="trophies">${bosses.map(boss).join('')}</ul>
      <h3>Fleet lights</h3><div class="lamps">${lamp({key:'plain',name:'Home lights',light:plainLight})}${hues.map(h=>lamp(h,found(rec,h.key)?'':needs(finds.find(f=>f.key===h.key)))).join('')}</div></div>
  </div>`;
}

// A clean hull at the displayed level, even when every copy is damaged or
// fitted. A wing still needs a flagship to launch from in the 3D scene.
export function specimen(g,kind,level){
  const c=cards[kind],s={kind,level},r=rank(g);
  const fleet={...me,hull:grown(g).hull,big:sizeAt(r),doctrines:g.doctrines,flag:{kind:'flagship',level:g.flag.level},
    front:c.type==='ship'&&kind!=='flagship'?[s]:[],back:[],wings:c.type==='wing'?[s]:[]};
  const units=muster(fleet,0),u=units.find(v=>v.kind===kind);
  const slots=kind==='flagship'?flagSlots(g):c.slots??0;
  // What the doctrines change is part of what the ship is worth here.
  return {fleet,units,u,slots,cost:costIn(g,kind),guns:ownBy(g.doctrines,kind)};
}

const tactics={
  flagship:'A shield on your flagship protects the entire back row.',
  destroyer:'Put it in front to give a ship behind it cover for just one command.',
  cruiser:'Put Armour on it and keep a repair ship nearby to hold the line longer.',
  carrier:'Bring two wings. Without any it is a battleship with small guns.',
  battleship:'Put a Battle brain on it to free up command for another ship.',
  medic:'Keep it behind a ship in the front row to boost repairs. Give it a weapon if you want it to fire.',
  fighters:'Fighters attack ships once the enemy runs out of wings. Seekers give them a harder punch.',
  bombers:'Put a Hangar on any ship to boost the damage of both wings, and a Cloak on the bombers to get past flak.'
};
export function facts({u,slots,cost,guns},counters){
  const c=cards[u.kind],s=shipStats(u.kind,u.level);
  const stat=(pic,label,n)=>`<div><dt>${pic}${label}</dt><dd>${n}</dd></div>`;
  return `<p class="role">${fill(c.text,u.kind,u.level)}</p>
    <dl class="specs">
      ${stat(icon('heart'),u.wing?`Hull · ${c.craft} craft`:'Hull',u.max)}
      ${stat(icon('hit'),'Damage/s',Math.round(s.dmg/c.every*guns))}
      ${stat(star,'Command',cost)}
      ${stat(icon('gem'),'Module slots',slots)}
      ${s.mend?stat(icon('wrench'),'Repairs/s',s.mend):''}
    </dl><p class="when">${tactics[u.kind]}</p>${counters}`;
}

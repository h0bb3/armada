import {cards} from './cards.js';
import {all,card,keepsFlag,loadout,loadoutSize} from './rules.js';
import {icon} from './icons.js';

// Two names fit beside the button on a phone. Keep a count of the rest and
// put the rare modules first. The names come from the cards still owned.
function names(g,ids,modules=false){
  const counts=new Map();
  for(const id of ids){
    const {kind,level}=card(g,id),name=cards[kind].name+(level>1?` L${level}`:'');
    if(!counts.has(name))counts.set(name,{name,n:0,def:cards[kind]});
    counts.get(name).n++;
  }
  const kinds=[...counts.values()];
  if(modules)kinds.sort((a,b)=>b.def.rarity-a.def.rarity||!!b.def.weapon-!!a.def.weapon);
  const list=kinds.map(({n,name})=>(n>1?`${n}× `:'')+name);
  const more=kinds.slice(2).reduce((n,k)=>n+k.n,0);
  return `<span title="${list.join(', ')}"><span>${list.slice(0,2).join(' · ')}</span>${more?` +${more}`:''}</span>`;
}

// The same ships in a different formation can have very different odds.
function formation(p){
  const row=places=>`<span>${places.map(s=>`<i class="${s?'set':''}"></i>`).join('')}</span>`;
  return `<span class="formation" aria-hidden="true">${row(p.front)}${row(p.back)}${row([p.wings[0],true,p.wings[1]])}</span>`;
}

export function slotRow(g,i,current,ask){
  const p=g.loadouts[i],n=i+1;
  const button=(act,text,style='')=>`<button data-act="${act}" class="${style}" aria-label="${text} loadout ${n}">${text}</button>`;
  const badge=`<b class="number">${n}</b>`;
  if(!p)return `${badge}<span class="unused">Empty slot</span>${button('save','Save','primary')}`;
  const {partial,...plan}=loadout(g,i),same=JSON.stringify(plan)===current;
  // Show what Load will actually place. A plan from another leader has no
  // orders for the flagship, so any modules it keeps are not part of this count.
  const ready=keepsFlag(g,p)?{...plan,flag:[]}:plan,have=loadoutSize(ready),none=partial&&!have.ships&&!have.modules;
  // When nothing can be placed, keep the saved fleet recognisable.
  const shown=none?p:ready,ships=all(shown),mods=[...shown.flag,...ships.flatMap(s=>s.modules)];
  const name=ships.length?names(g,ships.map(s=>s.id)):none&&!mods.length?'No cards left':p.led?'Leader only':'Flagship only';
  const info=mods.length?names(g,mods,true):partial?.modules||none?'':'No modules';
  const note=partial?`${have.ships}/${partial.ships} ships${partial.modules?` · ${have.modules}/${partial.modules} modules`:''}`:'';
  const use=none?'<span class="missing">Unavailable</span>':same?`<span class="current">${icon('check')} In use</span>`:button('load','Load','primary');
  const manage=ask?`<strong>${ask==='clear'?'Clear':'Overwrite'} slot ${n}?</strong><button data-act="cancel">Cancel</button>${button('confirm',ask==='clear'?'Clear':'Overwrite','confirm')}`:
    `${formation(shown)}${button('overwrite','Overwrite')}${button('clear','Clear')}`;
  return `${badge}<div class="summary"><b>${name}</b><small>${info}</small>${note?`<em>${note}</em>`:''}</div>
    ${use}<div class="manage">${manage}</div>`;
}

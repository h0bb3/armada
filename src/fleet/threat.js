import {cards,amount,enemyFleet} from './cards.js';
import {bossAt,tell} from './bosses.js';
import {plain,actOf} from './career.js';
import {groundOf,taskOf} from './sites.js';
import {found} from './finds.js';

// What kind of fleet waits somewhere, in one word, one picture and one line, so
// that the way over the map can be chosen after what is in the deck. No pictures
// here. It is read from the fleet itself, so a new one in cards.js needs nothing.
//   n     how much of it there is, compared with what makes a fleet remarkable
//   weak  what answers it, measured: one more card of the kind raises the win
//         chance more against these than against other fleets of the same level
//         (node tools/threats.mjs). Guesses were wrong for half of them
const mods=(e,...k)=>[e.flag,...e.front,...e.back,...e.wings].flatMap(s=>s.modules).filter(m=>k.includes(m.kind)).length;
const ships=(e,...k)=>[...e.front,...e.back,...e.wings].filter(s=>k.includes(s.kind)).length;
export const threats={
  hole:{name:'Black hole',icon:'gravity',n:e=>mods(e,'gravity')*3,
    say:e=>`Swallows up to ${amount('gravity',e.flag.modules.find(m=>m.kind==='gravity')?.level??e.flag.level)}% of your flagship`,weak:['shield','repair']},
  drones:{name:'Drone swarm',icon:'swarm',n:e=>mods(e,'swarm')*.9,say:()=>'Never miss, and strike behind your front',weak:['flak','fighters']},
  wings:{name:'Carriers',icon:'bomber',n:e=>ships(e,'fighters','bombers')*.75+mods(e,'hangar')*.3,say:()=>'Many wings, that fly past your front',weak:['flak','fighters']},
  armour:{name:'Heavy armour',icon:'armour',n:e=>mods(e,'armour')*.55+mods(e,'repair')*.35+ships(e,'battleship')*.25,say:()=>'Thick hulls that take long to break',weak:['swarm','torpedo']},
  shields:{name:'Shields',icon:'shield',n:e=>mods(e,'shield')*.42,say:()=>'On most ships and those beside them',weak:['ion','torpedo']},
  cloak:{name:'Ambush',icon:'cloak',n:e=>mods(e,'cloak')*.95,say:()=>'Hidden ships that hit hard',weak:['gravity','engines']},
  fast:{name:'Fast ships',icon:'engines',n:e=>mods(e,'engines')*.6,say:()=>'Many of your shots will miss',weak:['reflector','shield']},
  storm:{name:'Lightning',icon:'arc',n:e=>mods(e,'arc')*.75,say:()=>'Hits four of your ships at a time',weak:['shield','plating','repair']},
  beams:{name:'Beams',icon:'prism',n:e=>mods(e,'prism')*.95+mods(e,'lance')*.8,say:()=>'Heavy, and they burn through shields',weak:['ion','cloak']},
  guns:{name:'Big guns',icon:'driver',n:e=>mods(e,'driver')*.7+mods(e,'rail')*.45,say:()=>'Few shots, and each of them is felt',weak:['engines','reflector']},
  missiles:{name:'Torpedoes',icon:'torpedo',n:e=>mods(e,'torpedo')*.8,say:()=>'They go straight through shields',weak:['reflector','fighters']}
};
const light={key:'light',name:'Light patrol',icon:'hit',say:()=>'Small ships with little on board',weak:[]};
const seen=new Map();
export function threatOf(f){
  // The same place always has the same fleet, whatever its level.
  const id=[f.n,f.kind,f.of,f.pic,f.opens].join();if(seen.has(id))return seen.get(id);
  // A boss is told by what nobody else does.
  if(f.kind==='boss'){const b=bossAt(f.pic??plain[actOf(f.n)]),d=b.acts[0],n=b.acts.length;const out={key:'boss',name:n>1?`${['','','Two','Three'][n]} phases`:d.name,icon:d.icon,weak:b.weak,line:()=>n>1?b.acts.map(d=>d.name).join(', then '):tell(d)};seen.set(id,out);return out;}
  // A black hole that every one of them has tells nobody apart.
  const e=enemyFleet(f.n,undefined,{...f,hole:false}),best=Object.entries(threats).map(([key,t])=>({key,...t,score:t.n(e)})).sort((a,b)=>b.score-a.score)[0];
  const t=best.score<.4?light:best,out={key:t.key,name:t.name,icon:t.icon,weak:t.weak,line:f=>t.say(enemyFleet(f.n,f.level,f))};
  seen.set(id,out);return out;
}
export const nameOf=k=>cards[k].name;
// What to bring for a battle: what the place and the task ask for goes before what
// that fleet is weak to, and nothing that is worth less there. Only what can be had.
export function answers(f,records={}){
  const at=[taskOf(f),groundOf(f)],have=k=>found(records,k),less=new Set(at.flatMap(x=>x.avoid));
  const want=at.flatMap(x=>x.weak.filter(have).slice(0,2)),list=[...want,...threatOf(f).weak.filter(have)].filter((k,i,l)=>!less.has(k)&&l.indexOf(k)===i);
  // What the place is good for and the task is not is left out of both lists.
  return {bring:list.slice(0,4),leave:[...less].filter(k=>have(k)&&!at.some(x=>x.weak.includes(k)))};
}

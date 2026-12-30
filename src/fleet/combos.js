// What a deck can be built towards. No pictures here: the battle, the numbers
// and the screens all read these two lists.
//
// A synergy counts the cards of its kind that are in the battle, ships and what
// they carry, the flagship too. At each number in `at` it gives what stands in
// `gives` at the same place. Only the player's fleet has them: the enemies are
// weighed as they are (tools/foes.mjs).
//   more    the third step, for whoever has forged it in the tech tree (tree.js)
//   sealed  it is not there at all until its first star is forged
export const combos={
  carrier:{name:'Carriers',icon:'craft',hue:'#c79bff',of:['fighters','bombers','hangar','decoys','seekers','carrier','pathfinder'],at:[3,5],gives:[.15,.32],more:[7,.5],
    say:n=>`Wings have ${pc(n)} more hull and damage`,brief:n=>`wings ${pc(n)} stronger`},
  ion:{name:'Ion storm',icon:'ion',hue:'#7fd4ff',of:['ion','arc','stasis'],at:[2,3],gives:[.12,.22],more:[5,.3],
    say:n=>`Ion and arc hits slow a ship's guns by ${pc(n)} each, up to ${pc(most+(lab()['ion.most']??0))}, for ${thaw+(lab().thaw??0)} s after the last`,brief:n=>`each ion hit slows guns ${pc(n)}`},
  wall:{name:'Shield wall',icon:'shield',hue:'#86a8ff',of:['shield','reflector'],at:[2,4],gives:[.08,.2],more:[6,.28],
    say:n=>`Shields that hold recharge ${pc(n)} every second`,brief:n=>`shields refill ${pc(n)} a second`},
  siege:{name:'Siege line',icon:'bomber',hue:'#ff9a5c',of:['bombers','torpedo','driver','busters','longshot'],at:[3,5],gives:[.3,.7],more:[7,1],
    say:n=>`Bombers, torpedoes and mass drivers hit ${lab()['siege.rank']?'cruisers, ':''}battleships and flagships ${pc(n)} harder`,brief:n=>`${pc(n)} more damage to big ships`},
  pack:{name:'Wolf pack',icon:'fly',hue:'#ffd76a',of:['destroyer','engines','packlink'],at:[3,5],gives:[.35,.75],more:[7,1],
    say:n=>`Destroyers fire ${pc(n)} faster`,brief:n=>`destroyers fire ${pc(n)} faster`},
  crew:{name:'Engineers',icon:'wrench',hue:'#7fe3a1',of:['medic','repair','armour','control'],at:[3,5],gives:[.006,.014],more:[7,.022],
    say:n=>`Every ship mends ${pc(n)} of its hull each second`,brief:n=>`hulls mend ${pc(n)} a second`},
  // These two come with the tech tree.
  ghost:{sealed:true,name:'Ghost fleet',icon:'cloak',hue:'#e6e9ff',of:['cloak','lance','shard','swarm','scope'],at:[2,4],gives:[.15,.35],more:[6,.5],
    say:n=>`For the first ${dusk+(lab().dusk??0)} s of the battle your weapons hit ${pc(n)} harder`,brief:n=>`first ${dusk+(lab().dusk??0)} s ${pc(n)} harder`},
  line:{sealed:true,name:'Broadside',icon:'gun',hue:'#ff9fd2',of:['battleship','rail','loader','plating','gundeck'],at:[4,6],gives:[.2,.45],more:[8,.62],
    say:n=>`The guns your ships are built with hit ${pc(n)} harder`,brief:n=>`ship guns ${pc(n)} harder`}
};
const pc=n=>`${Math.round(n*1000)/10}%`;
// So much of its rate of fire a ship can lose to ion, and for how long after a hit.
// dusk: how long the first strike of a ghost fleet lasts.
export const most=.5,thaw=5,dusk=10;
export const names=Object.keys(combos);
// What the tech tree has made of them (tech in tree.js): which are open, which
// have a third step, and which cards count for one more of them. A battle is told
// by its fleet (fleet.tech), and the rules say it each time. The screens ask
// without saying, and get what the game that is played has (study, in game.js).
let source=()=>none;const none={};
export const study=from=>{source=from;};
export const lab=()=>source()??none;
export const known=(x=lab())=>names.filter(k=>!combos[k].sealed||!!x.open?.includes(k));
export const stepsOf=(k,x=lab())=>x.third?.includes(k)?[...combos[k].at,combos[k].more[0]]:combos[k].at;
export const givesOf=(k,x=lab())=>x.third?.includes(k)?[...combos[k].gives,combos[k].more[1]]:combos[k].gives;
// The synergies a card counts for. One that is not open yet has no cards.
export const combosOf=(kind,x=lab())=>known(x).filter(k=>combos[k].of.includes(kind)||!!x.also?.[k]?.includes(kind));
export const count=(kinds,x=lab())=>{const n=Object.fromEntries(names.map(k=>[k,0]));for(const kind of kinds)for(const k of combosOf(kind,x))n[k]++;return n;};
export const tier=(k,n,x=lab())=>stepsOf(k,x).filter(a=>n>=a).length;
// The number to reach next, or the last one.
export const goal=(k,n,x=lab())=>stepsOf(k,x).find(a=>n<a)??stepsOf(k,x).at(-1);
export const power=(k,n,x=lab())=>tier(k,n,x)?givesOf(k,x)[tier(k,n,x)-1]:0;
// Every card that is in the battle.
export const aboard=fleet=>[fleet.flag,...fleet.front,...fleet.back,...fleet.wings].filter(Boolean).flatMap(s=>[s.kind,...(s.modules??[]).map(m=>m.kind)]);

// A doctrine changes a rule for the rest of the game, for better and worse. One
// of three is chosen after the first elite and after every boss.
// How long nobody shoots at a stealth admiral.
export const silence=3;
export const doctrines={
  wings:{name:'Carrier command',icon:'craft',good:'Wings cost no command',bad:'Wings have 30% less hull'},
  ranks:{name:'Close ranks',icon:'cover',good:'Your front row takes 20% less damage',bad:'Your back row deals 20% less, except black holes'},
  hunters:{name:'Head hunters',icon:'elite',good:'Elites give two ship picks',bad:'One battle in three becomes an elite'},
  guns:{name:'All power to guns',icon:'hit',good:'Your weapons deal 20% more, except black holes',bad:'Your ships have 15% less hull'},
  strike:{name:'First strike',icon:'loader',good:'Your fleet fires 30% faster for the first 15\u00a0s',bad:'It fires 10% slower after that'},
  yards:{name:'Salvage crews',icon:'wrench',good:'What falls comes back for free, ships at half hull',bad:'Upgrades cost 15% more'},
  full:{name:'All hands',icon:'loadouts',good:'Two more ships in every hand',bad:'No Redraw'},
  light:{name:'Light fleet',icon:'fly',good:'Destroyers get 30% more hull and damage, except black holes',bad:'Battleships cost 1 more command'},
  // These are found (finds.js), and offered from then on.
  hold:{name:'Hold the line',icon:'shield',good:'Your flagship takes 25% less damage',bad:'Your fleet can not retreat'},
  quarter:{name:'No quarter',icon:'lance',good:'You hit ships with less than half their hull 35% harder',bad:'You hit all others 10% less'},
  raider:{name:'Privateers',icon:'trade',good:'Battles pay 50% more scrap',bad:'Repairs and rebuilding cost 50% more'},
  heavy:{name:'Few but heavy',icon:'armour',good:'4 more command',bad:'One card less in every hand'},
  charts:{name:'Old charts',icon:'rocks',good:'Mines, lightning and fire hurt your ships half as much',bad:'Repairs and rebuilding cost 25% more'},
  frontier:{name:'Frontier law',icon:'home',good:'Every system you hold pays 1 more scrap',bad:'Battles pay 15% less scrap'},
  // These come with the tech tree (tree.js), one for each way to play.
  wolves:{name:'Hunting party',icon:'fly',good:'Destroyers dodge 25% of shots',bad:'Your flagship has 15% less hull'},
  wave:{name:'First wave',icon:'craft',good:'Wings have 25% more hull and damage',bad:'Your ships deal 10% less, except black holes'},
  static:{name:'Static field',icon:'ion',good:'Ion, stasis and arc weapons deal 45% more',bad:'All others deal 10% less, except black holes'},
  bulwark:{name:'Bulwark',icon:'shield',good:'Shields are 40% stronger',bad:'Your ships have 10% less hull'},
  bombard:{name:'Bombardment',icon:'bomber',good:'Bombers, torpedoes and mass drivers deal 25% more',bad:'The guns of your ships deal 20% less'},
  haul:{name:'Long haul',icon:'wrench',good:'Repairs mend 60% more hull',bad:'Your weapons deal 10% less, except black holes'},
  behead:{name:'Cut the head',icon:'lance',good:'Your weapons hit flagships 25% harder, except black holes',bad:'They hit all other ships 10% less'},
  battle:{name:'Line of battle',icon:'gun',good:'Your front row fires 25% faster',bad:'Your wings deal 25% less'},
  // These belong to an admiral (admirals.js) and are never offered.
  deck:{own:true,name:'Flight deck',icon:'hangar',good:'Wings deal 15% more, and come back for free when they fall',bad:'Battleships cost 1 more command'},
  iron:{own:true,name:'Iron wall',icon:'armour',good:'Battleships cost 1 less command',bad:'Wings cost 1 more command'},
  shadow:{own:true,name:'Silent running',icon:'cloak',good:`The enemy holds its fire for the first ${silence}\u00a0s`,bad:'Your ships have 10% less hull'}
};

const winged=kind=>kind==='fighters'||kind==='bombers';
export const has=(list,k)=>!!list?.includes(k);
// What the doctrines make of a ship's hull and its guns.
export const hullBy=(list,kind)=>(has(list,'wings')&&(kind==='fighters'||kind==='bombers')?.7:1)*(has(list,'light')&&kind==='destroyer'?1.3:1)*(has(list,'guns')?.85:1)*(has(list,'shadow')&&!winged(kind)?.9:1)*(has(list,'wolves')&&kind==='flagship'?.85:1)*(has(list,'bulwark')&&!winged(kind)?.9:1)*(has(list,'wave')&&winged(kind)?1.25:1);
export const gunsBy=(list,kind)=>(has(list,'guns')?1.2:1)*(has(list,'deck')&&winged(kind)?1.15:1)*(has(list,'light')&&kind==='destroyer'?1.3:1)*(has(list,'wave')?winged(kind)?1.25:.9:1)*(has(list,'haul')?.9:1)*(has(list,'battle')&&winged(kind)?.75:1);
// What they make of one weapon: module is what it came with, and without one it
// is what the ship is built with.
export const armBy=(list,kind,module)=>(has(list,'static')?combos.ion.of.includes(module)?1.45:.9:1)*(has(list,'bombard')?combos.siege.of.includes(module)||kind==='bombers'&&!module?1.25:module||winged(kind)?1:.8:1);
// What the doctrines make of the guns a ship is built with.
export const ownBy=(list,kind)=>gunsBy(list,kind)*armBy(list,kind);
export const shieldBy=list=>has(list,'bulwark')?1.4:1;
export const mendBy=list=>has(list,'haul')?1.6:1;
export const dodgeBy=(list,kind)=>has(list,'wolves')&&kind==='destroyer'?.25:0;
export const dearer=(list,kind)=>kind==='battleship'?has(list,'light')+has(list,'deck')-has(list,'iron'):winged(kind)?+has(list,'iron'):0;
export const freed=(list,kind)=>has(list,'wings')&&(kind==='fighters'||kind==='bombers');

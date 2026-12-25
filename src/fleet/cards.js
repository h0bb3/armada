import {sector,sectorOf,legs} from './career.js';

// Every card in the game. Ships and wings go into the fleet and cost command.
// Modules go into a ship. A card in a collection is {id,kind,level}.
export const cards={
  flagship:{type:'ship',rank:4,name:'Flagship',cost:0,hp:620,dmg:22,every:1.9,slots:2,
    text:'If it falls, the battle is lost.'},
  destroyer:{type:'ship',rank:1,name:'Destroyer',cost:1,hp:155,dmg:9,every:1.45,slots:1,rarity:1,
    text:'Small, cheap and quick to fire.'},
  cruiser:{type:'ship',rank:2,name:'Cruiser',cost:2,hp:340,dmg:18,every:1.7,slots:2,rarity:1,
    text:'Tough enough to hold the front.'},
  battleship:{type:'ship',rank:3,name:'Battleship',cost:4,hp:760,dmg:40,every:2.1,slots:3,rarity:2,
    text:'Heavy guns, thick armour. Its flak kills fighters.'},
  medic:{type:'ship',rank:1,pic:'m',name:'Repair ship',cost:2,hp:210,dmg:0,every:1,weld:50,per:2.5,slots:1,rarity:2,
    text:'Mends hurt ships next to it, also after the battle.'},
  fighters:{type:'wing',name:'Fighter wing',cost:1,craft:8,hp:20,dmg:3.2,every:.5,rarity:1,
    text:'Hunts bombers with double damage.'},
  bombers:{type:'wing',name:'Bomber wing',cost:2,craft:6,hp:30,dmg:28,every:1.7,rarity:2,
    text:'Flies past the front to bomb the biggest ships.'},

  shield:{type:'module',name:'Shield',rarity:1,tag:'+{n} shield',n:140,
    text:'Soaks up {n}. Ships next to it get {s} each.',
    gives:'Shield',tip:'It comes back after it breaks. Ion cannons burn it fast, torpedoes go past it.',fact:true},
  armour:{type:'module',name:'Armour',rarity:1,tag:'+{n}% hull',n:45,
    text:'{n}% more hull.',
    gives:'More hull',tip:'Gives most on a big ship in the front.'},
  engines:{type:'module',name:'Thrusters',rarity:1,tag:'{n}% dodge',n:25,max:60,
    text:'Dodges {n}% of shots. Arcs, drones and black holes still hit.',
    gives:'Dodge',tip:'Good on the ship that takes the hits.'},
  loader:{type:'module',name:'Autoloader',rarity:2,tag:'+{n}% fire rate',n:40,
    text:'Every weapon on the ship fires {n}% faster.',
    gives:'Fire rate',tip:'Gives most on a ship with several weapons.'},
  repair:{type:'module',name:'Repair crew',rarity:2,tag:'+{n} hull/s',n:22,
    text:'Mends {n} hull/s. Ships next to it: {s} each.',
    gives:'Hull per second',tip:'Pays off in a long battle. One big hit beats it.'},
  hangar:{type:'module',name:'Hangar',rarity:2,tag:'wings hit +{n}%',n:35,
    text:'Your wings start here and hit {n}% harder.',
    gives:'Wing damage',tip:'Does nothing without fighters or bombers.'},
  cloak:{type:'module',name:'Cloak',rarity:3,tag:'ambush +{n}%',n:60,
    text:'Hides between shots and strikes {n}% harder. Arcs and drones find it.',
    gives:'Ambush',tip:'Goes best with one slow, heavy weapon.'},
  brain:{type:'module',name:'Battle brain',rarity:3,tag:'−{n} command',n:2,step:1,max:3,
    text:'Runs the ship itself. It takes {n} less command.',
    gives:'Command saved',tip:'Best on a ship that costs a lot. Saves nothing on the flagship.'},

  rail:{type:'module',weapon:'rail',name:'Rail gun',rarity:1,tag:'{n} every 2.7 s',n:26,every:2.7,
    text:'{n} damage every 2.7 seconds.',
    gives:'Damage',tip:'Steady fire at the ships in front.'},
  ion:{type:'module',weapon:'ion',name:'Ion cannon',rarity:1,tag:'{n} every 2 s',n:15,every:2,
    text:'{n} damage every 2 seconds. Four times that against shields.',
    gives:'Damage',tip:'Bring it when they have shields.'},
  torpedo:{type:'module',weapon:'missile',name:'Torpedoes',rarity:1,tag:'{n} every 5 s',n:46,every:5,
    text:'{n} damage every 5 seconds. Goes straight through shields.',
    gives:'Damage',tip:'Bring it when they hide behind shields.'},
  flak:{type:'module',weapon:'flak',name:'Flak',rarity:1,tag:'kills fighters',n:20,every:1.1,
    text:'Shoots fighters and bombers out of the sky.',
    gives:'Damage',tip:'Bring it when they have wings. Without any it helps a little against ships.'},
  lance:{type:'module',weapon:'lance',name:'Lance',rarity:2,tag:'{n} every 3.2 s',n:38,every:3.2,
    text:'{n} damage every 3.2 seconds, to the weakest ship in reach.',
    gives:'Damage',tip:'Finishes off ships that are already hurt.'},
  driver:{type:'module',weapon:'driver',name:'Mass driver',rarity:2,tag:'{n} every 8.5 s',n:130,every:8.5,
    text:'Charges up, then hits for {n}. Every 8.5 seconds.',
    gives:'Damage',tip:'Goes well with a cloak, which makes the blow even harder.'},
  arc:{type:'module',weapon:'arc',name:'Arc',rarity:2,tag:'{n} to 4 ships',n:32,every:6,
    text:'Lightning every 6 seconds. {n} damage to each of four ships.',
    gives:'Damage per ship',tip:'Never misses, and finds cloaked ships.',fact:true},
  swarm:{type:'module',weapon:'swarm',name:'Drone swarm',rarity:3,tag:'{n} every 10 s',n:130,every:10,
    text:'36 drones every 10 seconds. {n} damage behind the front line.',
    gives:'Damage',tip:'Never misses, and finds cloaked ships.',fact:true},
  prism:{type:'module',weapon:'prism',name:'Prism',rarity:3,tag:'{n} every 7 s',n:105,every:7,
    text:'{n} damage every 7 seconds. Double on shields.',
    gives:'Damage',tip:'Bring it when they have shields.'},
  gravity:{type:'module',weapon:'gravity',name:'Black hole',rarity:3,tag:'{n}% of hull, once',n:45,max:75,once:true,
    text:'Once per battle: swallows {n}% of what is left of the enemy flagship.',
    gives:'Of the hull',tip:'Goes through shields. It never kills on its own.',fact:true}
};
export const topLevel=5;
export const grow=level=>1+.3*(level-1);
export function amount(kind,level=1){
  const c=cards[kind];
  return Math.min(c.max??Infinity,Math.round(c.step?c.n+c.step*(level-1):c.n*grow(level)));
}
// What a module gives to each ship next to its own, and what a ship in the
// front does for the one behind it.
export const share={shield:.3,repair:.5},cover=25;
// A cloaked ship lies low for at least the first of these seconds, and longer
// when it has a big weapon to wait for. Then it stays in sight for the second,
// and what it fires in the last one is the ambush.
export const lurk=2,bare=3,volley=1;
// These find it all the same.
export const finders=['arc','swarm'];
// What each class throws up against fighters and bombers, and how much harder
// fighters hit bombers.
export const flakOf=[0,4,6,15,11],hunt=2;
// A ship that went down comes back a wreck, one that barely made it damaged.
// It is the share of the hull that is gone, and the weapons lose half as much.
export const wrecked=.5,damaged=.25,weak=hurt=>1-(hurt??0)/2;
export const shared=(kind,level=1)=>Math.round(amount(kind,level)*share[kind]);
export const fill=(text,kind,level)=>text.replace('{n}',cards[kind].n?amount(kind,level):'').replace('{s}',share[kind]?shared(kind,level):'');
export function shipStats(kind,level=1){
  const c=cards[kind],k=grow(level);
  return {hp:Math.round(c.hp*k*(c.craft??1)),dmg:c.dmg*k,dps:Math.round(c.dmg*k/c.every),mend:Math.round((c.weld??0)*k/(c.per??1))};
}
// A module that cannot get any better is done, whatever its level.
export const done=(kind,level)=>level>=topLevel||!!cards[kind].n&&amount(kind,level+1)<=amount(kind,level);
export const upgradeCost=(kind,level)=>Math.round([0,10,16,26][cards[kind].rarity??2]*1.75**(level-1));

// The ten battles. Each is a fleet that asks for something new. After the
// last, the same ten come back stronger.
//   f front row, b back row, w wings, m modules on the flagship
// The levels come from tools/campaign.mjs, which plays it all and prints how
// many win each battle on the first try.
export const campaign=[
  {name:'Pirate patrol',family:1,light:'#ff9b60',hull:.3,level:1,f:[['destroyer']]},
  {name:'Raiders',family:1,light:'#ff9b60',hull:.55,level:0.48,f:[['destroyer'],['destroyer']],b:[['destroyer','rail']]},
  {name:'Shield wall',family:2,light:'#ef86e8',hull:.6,level:0.95,f:[['cruiser','shield'],['destroyer','shield']]},
  {name:'Carrier group',family:1,light:'#ff7654',hull:.75,level:1.95,f:[['cruiser'],['destroyer']],b:[['destroyer','hangar']],w:['fighters','bombers']},
  {name:'The Hammer',boss:true,family:2,light:'#ff7654',hull:1.05,level:1.32,f:[['battleship','armour'],['destroyer'],['destroyer']],m:['driver']},
  {name:'Storm coven',family:1,light:'#ffb46f',hull:.95,level:1.9,f:[['cruiser','engines'],['cruiser','engines']],b:[['cruiser','arc']],m:['ion']},
  {name:'Glass choir',family:2,light:'#a6f279',hull:1,level:1.4,f:[['cruiser','shield','armour'],['cruiser','shield']],b:[['cruiser','prism','cloak'],['destroyer','ion']],m:['shield']},
  {name:'Hornets',family:1,light:'#ffb46f',hull:1.1,level:2.08,f:[['cruiser','armour'],['destroyer','flak'],['cruiser','armour']],b:[['battleship','swarm']],w:['fighters','bombers','bombers'],m:['flak']},
  {name:'Iron line',family:2,light:'#ef86e8',hull:1.2,level:1.17,f:[['battleship','armour','shield'],['battleship','armour','repair']],b:[['cruiser','lance','loader'],['destroyer','torpedo']],m:['shield','repair']},
  {name:'The Eclipse',boss:true,family:1,light:'#ff7654',hull:1.7,level:1.48,f:[['battleship','shield','arc'],['cruiser','armour','engines'],['battleship','shield','loader']],b:[['cruiser','torpedo','loader'],['cruiser','arc','shield']],w:['bombers'],m:['gravity','shield']}
];
// The second time around nobody comes with two ships and half a flagship.
const more={f:[['cruiser','shield'],['cruiser','armour']],b:[['cruiser','rail'],['destroyer','torpedo']]};
const filled=(row,extra,n)=>[...row,...extra].slice(0,Math.max(n,row.length));
// The fleet you meet in battle n (from 0). rules.js says at which level.
// Five of them make a sector, with names and a sky of its own (career.js).
export function enemyFleet(n,level=campaign[n%campaign.length].level){
  const lap=Math.floor(n/campaign.length),of=campaign[n%campaign.length],at=sector(sectorOf(n));
  const c=lap?{...of,hull:Math.max(1,of.hull),f:filled(of.f,more.f,3),b:filled(of.b??[],more.b,2)}:of;
  const unit=([kind,...modules])=>({kind,level,modules:modules.map(kind=>({kind,level}))});
  return {name:at.battles[n%legs],boss:c.boss,big:c.boss?at.big:1,family:c.family,light:c.light,hull:c.hull,lap,sky:at.sky,
    flag:{kind:'flagship',level,modules:(c.m??[]).map(kind=>({kind,level}))},
    front:(c.f??[]).map(unit),back:(c.b??[]).map(unit),wings:(c.w??[]).map(kind=>({kind,level,modules:[]}))};
}

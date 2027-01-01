import {bosses} from './bosses.js';
import {evenAt,sited} from './sites.js';
import {sector,sectorOf,actOf,plain,legs} from './career.js';

// Every card in the game. Ships and wings go into the fleet and cost command.
// Modules go into a ship. A card in a collection is {id,kind,level}.
export const cards={
  flagship:{type:'ship',rank:4,name:'Flagship',cost:0,hp:620,dmg:22,every:1.9,slots:2,
    text:'It leads every battle. If it falls, the game is over.'},
  destroyer:{type:'ship',rank:1,name:'Destroyer',cost:1,hp:155,dmg:9,every:1.45,slots:1,rarity:1,
    text:'Small, cheap and quick to fire.'},
  cruiser:{type:'ship',rank:2,name:'Cruiser',cost:2,hp:340,dmg:18,every:1.7,slots:2,rarity:1,
    text:'Tough enough to hold the front.'},
  battleship:{type:'ship',rank:3,name:'Battleship',cost:4,hp:760,dmg:40,every:2.1,slots:3,rarity:2,
    text:'Heavy guns, thick armour. Its flak kills fighters.'},
  carrier:{type:'ship',rank:3,pic:'carrier',name:'Carrier',cost:3,hp:560,dmg:22,every:1.9,slots:2,rarity:2,deck:true,
    text:'It has a hangar of its own: your wings start here and hit {n}% harder.'},
  medic:{type:'ship',rank:1,pic:'m',name:'Repair ship',cost:2,hp:210,dmg:0,every:1,weld:50,per:2.5,slots:1,rarity:2,
    text:'Mends hurt ships next to it. If it survives, it saves one ship that fell.'},
  fighters:{type:'wing',name:'Fighter wing',cost:1,craft:8,hp:32,dmg:5,every:.5,slots:1,rarity:1,
    text:'Hunts bombers with double damage.'},
  bombers:{type:'wing',name:'Bomber wing',cost:2,craft:6,hp:44,dmg:28,every:1.7,slots:2,rarity:2,
    text:'Flies past the front to bomb the biggest ships.'},

  shield:{type:'module',name:'Shield',rarity:1,tag:'+{n} shield',n:140,
    text:'Soaks up {n}. Ships next to it get {s} each.',
    gives:'Shield',tip:'It comes back after it breaks. Ion cannons burn it fast, torpedoes go past it.',fact:true},
  armour:{type:'module',on:'any',name:'Armour',rarity:1,tag:'+{n}% hull',n:45,
    text:'{n}% more hull.',
    gives:'More hull',tip:'Gives most on a big ship in the front.'},
  plating:{type:'module',name:'Plating',rarity:2,tag:'−{n} a hit',n:11,
    text:'Every shot that hits the hull does {n} less damage, but at least a third. Black holes and boss attacks ignore it.',
    gives:'Off every hit',tip:'Shrugs off many small hits. One big blow hardly feels it.',fact:true},
  engines:{type:'module',on:'any',name:'Thrusters',rarity:1,tag:'{n}% dodge',n:25,max:60,
    text:'Dodges {n}% of shots, not arcs or drones. Flagship: {n}% off black holes.',
    gives:'Dodge',tip:'Good on the ship that takes the hits. Bring it to the flagship when they have a black hole.'},
  loader:{type:'module',on:'any',name:'Autoloader',rarity:2,tag:'+{n}% fire rate',n:40,
    text:'Every weapon on the ship fires {n}% faster.',
    gives:'Fire rate',tip:'Gives most on a ship with several weapons.'},
  repair:{type:'module',name:'Repair crew',rarity:2,tag:'+{n} hull/s',n:22,
    text:'Mends {n} hull/s. Ships next to it: {s} each.',
    gives:'Hull per second',tip:'Pays off in a long battle. One big hit beats it.'},
  hangar:{type:'module',name:'Hangar',rarity:2,tag:'wings hit +{n}%',n:35,
    text:'Your wings start here and hit {n}% harder.',
    gives:'Wing damage',tip:'Does nothing without fighters or bombers.'},
  cloak:{type:'module',on:'any',name:'Cloak',rarity:3,tag:'ambush +{n}%',n:60,
    text:'Hides between shots and strikes {n}% harder. Arcs and drones find ships.',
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
  vortex:{type:'module',weapon:'vortex',name:'Plasma ring',rarity:3,tag:'{n} and half around',n:78,every:7.5,
    text:'{n} damage every 7.5 seconds, and half of it to every ship next to the target.',
    gives:'Damage',tip:'Best against a full front row. It is slow, so a ship that dodges gets away.',fact:true},
  shard:{type:'module',weapon:'shard',name:'Needles',rarity:3,tag:'{n} every 9 s',n:108,every:9,
    text:'{n} damage every 9 seconds, and up to twice that the less hull the target has left.',
    gives:'Damage',tip:'They dig in where the hull is open already. Let other guns shoot first.',fact:true},
  gravity:{type:'module',weapon:'gravity',name:'Black hole',rarity:3,tag:'{n}% of hull, once',n:35,max:60,once:true,
    text:'Once per battle: swallows {n}% of what is left of the enemy flagship.',
    gives:'Of the hull',tip:'Goes through shields, and never kills on its own. It is slow: thrusters on the flagship get partly clear.',fact:true},

  // Made for fighters and bombers.
  decoys:{type:'module',on:'wing',name:'Decoys',rarity:1,tag:'fools {n} shots',n:12,
    text:'The first {n} shots at the wing hit decoys instead.',
    gives:'Shots fooled',tip:'Bring them when flak or fighters wait for your wing.',fact:true},
  seekers:{type:'module',on:'fighters',weapon:'missile',name:'Seekers',rarity:2,tag:'{n} every 5 s',n:34,every:5,
    text:'Fighters fire missiles for {n} every 5 seconds, past shields, at any ship.',
    gives:'Damage',tip:'Gives fighters a punch when there are no bombers to hunt.'},
  busters:{type:'module',on:'bombers',name:'Siege bombs',rarity:2,tag:'+{n}% of hull',n:3,step:1,max:9,
    text:'Every bomb also tears off {n}% of the hull that is left.',
    gives:'Of the hull, per bomb',tip:'Best against a flagship or battleship with a lot of armour.',fact:true},

  // One for each way to play. They come with the tech tree (tree.js).
  packlink:{type:'module',on:'destroyer',name:'Target link',rarity:2,tag:'+{n}% a destroyer',n:30,step:8,max:110,
    text:'Hits {n}% harder for every destroyer in the battle, itself too.',
    gives:'Damage per destroyer',tip:'With four destroyers in the battle it counts four times.',fact:true},
  pathfinder:{type:'module',on:'fighters',name:'Pathfinders',rarity:2,tag:'bombers hit +{n}%',n:25,
    text:'While these fighters fly, your bombers hit {n}% harder.',
    gives:'Bomber damage',tip:'Bring bombers, and keep the fighters alive. It always counts for Carriers.'},
  stasis:{type:'module',weapon:'ion',name:'Stasis beam',rarity:2,tag:'{n}, and stops guns',n:26,every:5,
    text:'{n} damage every 5 seconds, four times that against shields. The target holds its fire for 2 seconds.',
    gives:'Damage',tip:'A big gun that is stopped fires late. Several beams keep a ship quiet.',fact:true},
  reflector:{type:'module',name:'Mirror shield',rarity:2,tag:'+{n} shield, hits back',n:160,
    text:'Soaks up {n}. The damage it stops is saved up and fired back as a beam at a ship that shoots at it.',
    gives:'Shield',tip:'Put it where they shoot, with shields beside it. Shields that refill give it more to throw back.',fact:true},
  longshot:{type:'module',weapon:'missile',name:'Long torpedo',rarity:2,tag:'{n} every 10 s',n:45,every:10,
    text:'{n} damage every 10 seconds, past shields and past the front, at flagships and battleships.',
    gives:'Damage',tip:'The front does not stop it. It reaches the flagship from the first shot.',fact:true},
  control:{type:'module',name:'Rescue crew',rarity:2,tag:'+{n}% at half hull',n:25,step:4,max:45,
    text:'Once, when half the hull it began with is gone, the crew brings back {n}% of a full hull. It never breaks up then.',
    gives:'Hull brought back',tip:'Best on a big ship in the front, and on the flagship. One hit that destroys the ship is too much for it.',fact:true},
  // And one for each of the two ways to play that the tree opens.
  scope:{type:'module',name:'Hunter scope',rarity:2,tag:'+{n}% to the hurt',n:30,
    text:'The ship hits ships that are already hurt {n}% harder.',
    gives:'Damage to hurt ships',tip:'Best on a ship with many guns. It does nothing to a shield, or to a hull that is whole.'},
  gundeck:{type:'module',name:'Gun deck',rarity:2,tag:'own guns +{n}%',n:40,
    text:'The guns the ship is built with hit {n}% harder.',
    gives:'Own guns',tip:'Best on a battleship or the flagship. A Repair ship has no guns of its own.'}
};
// How many ways a fleet loads its freighters. Each is a hull of its own (hauler.js).
export const loads=24;
// A ship of nobody's deck, that some battles are about (sites.js). It is no card, so
// whoever goes through the cards never meets it.
Object.defineProperty(cards,'freighter',{value:{type:'ship',guest:true,rank:3,pic:'freighter',frame:1,name:'Freighter',cost:0,hp:100,dmg:0,every:1,slots:0,rarity:1,text:'It has no guns. Keep it alive.'}});
// How long the guns are quiet after a stasis beam, and how much a mirror shield
// throws back of what it soaked up.
export const quiet=2,mirrored=1;
// What a module goes on: ships unless it says otherwise, wings, one kind of
// wing, or any of them.
export const goesOn=module=>({any:'Ships and wings',wing:'Fighters and bombers',fighters:'Fighters only',bombers:'Bombers only',destroyer:'Destroyers only'})[cards[module].on]??'Ships';
export const suits=(module,kind)=>{const {on='ship'}=cards[module];return on==='any'||on===kind||on===cards[kind].type;};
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
export const flakOf=[0,1,2,8,4],hunt=2;
// Seconds before a wing is out there and opens fire.
export const scramble=3.5;
// A ship that went down comes back a wreck, one that barely made it damaged.
// It is the share of the hull that is gone, and the weapons lose half as much.
// How a damaged ship is drawn, in three grades, and in how many ways it breaks
// (rend.js). Here, since the page needs them before any of the 3D has come.
export const looks=4,gradeOf=hurt=>!hurt?0:hurt<.2?1:hurt<wrecked?2:3;
// Which way each class gives when it is hurt (strain.js).
export const dents={destroyer:5,cruiser:8,battleship:3,carrier:6,medic:2,flagship:3};
export const wrecked=.5,damaged=.25,weak=hurt=>1-(hurt??0)/2;
export const shared=(kind,level=1)=>Math.round(amount(kind,level)*share[kind]);
// Ion burns shields four times as fast, unless a star says otherwise.
export const ionTold=(text,n=4)=>text.replace(/([Ff])our times that/,(m,f)=>{const w=`${({3.5:'Three and a half',4:'Four',5:'Five'})[n]??n} times that`;return f==='f'?w[0].toLowerCase()+w.slice(1):w;});
export const fill=(text,kind,level)=>text.replaceAll('{n}',cards[kind].deck?amount('hangar',level):cards[kind].n?amount(kind,level):'').replace('{s}',share[kind]?shared(kind,level):'');
export function shipStats(kind,level=1){
  const c=cards[kind],k=grow(level);
  return {hp:Math.round(c.hp*k*(c.craft??1)),dmg:c.dmg*k,dps:Math.round(c.dmg*k/c.every),mend:Math.round((c.weld??0)*k/(c.per??1))};
}
// A module that cannot get any better is done. Everything else can always go
// up another level: each gives as much as the one before, and costs more.
export const done=(kind,level)=>!!cards[kind].n&&amount(kind,level+1)<=amount(kind,level);
// Prices climb fast for the first five levels and slower after them, since what
// a battle pays only grows by the step.
export const dearer=(base,first,level)=>base*first**Math.min(4,level-1)*1.2**Math.max(0,level-5);
export const upgradeCost=(kind,level)=>Math.round(dearer([0,10,16,26][cards[kind].rarity??2],1.75,level));
// From these levels a ship shows that it is better: more plating and lights.
export const refits=[6,10,14],refit=level=>refits.filter(l=>level>=l).length;

// Who waits in each sector: four fleets, two elites and the boss. A fleet is
// written as ship+module+module, front row / back row / wings / what the
// flagship carries. Later sectors have more ships, and modules that help the
// ones beside them.
//   late   who comes in later, for a boss with the deed tide
//   power  how good its ships must be for an even fight against a fleet of the
//          same size. Measured by tools/foes.mjs; run it when a fleet changes.
const F=(family,light,line,power)=>({family,light,line,power});
export const foes=[
  {fights:[F(1,'#ff9b60','destroyer',1),
    F(1,'#ff9b60','destroyer+engines destroyer / destroyer+rail',1.22),
    F(2,'#ef86e8','cruiser+shield destroyer+rail',1.18),
    F(1,'#ff7654','cruiser+armour / destroyer+hangar / fighters bombers',1.03),
    F(2,'#a6f279','destroyer+plating destroyer+plating / destroyer+ion',1.02),
    F(1,'#ff9b60','cruiser+loader / destroyer+swarm / fighters',1.13)],
   elites:[F(1,'#ff6d5c','cruiser+armour+rail cruiser+shield+loader / / / torpedo',0.86),
    F(2,'#ff6d5c','destroyer+shield destroyer+engines / cruiser+cloak+driver / / ion',0.7),
    F(1,'#ff6d5c','cruiser+armour destroyer+engines destroyer+engines / destroyer+torpedo / bombers / shield',0.8)],
   boss:F(2,'#ff7654','destroyer+shield battleship+armour+rail destroyer+flak / / / driver shield',0.59)},
  {fights:[F(1,'#ffb46f','destroyer+ion destroyer',1),
    F(2,'#a6f279','cruiser+shield / destroyer+prism',1.08),
    F(1,'#ffb46f','cruiser+flak / destroyer+hangar / fighters bombers',1.07),
    F(2,'#ef86e8','cruiser+armour cruiser+armour / destroyer+lance',0.82),
    F(2,'#ffb46f','destroyer+arc destroyer+arc / cruiser+shield',0.95),
    F(1,'#ff9b60','cruiser+engines+rail / destroyer+torpedo / bombers',1.01)],
   elites:[F(1,'#ff6d5c','cruiser+shield+arc cruiser+armour / medic / / torpedo',0.69),
    F(2,'#ff6d5c','cruiser+shield destroyer+engines / cruiser+cloak+lance / / ion',0.68),
    F(1,'#ff6d5c','cruiser+armour+flak destroyer+stasis / medic / fighters bombers / rail',0.73)],
   boss:F(1,'#ff7654','cruiser+armour battleship+shield+arc / destroyer+torpedo / fighters / ion shield',0.56)},
  {fights:[F(1,'#8ff0d2','cruiser+engines+shield cruiser+engines+rail destroyer+flak / cruiser+torpedo+loader destroyer+ion / fighters+decoys / rail shield',1.09),
    F(1,'#ffb46f','cruiser+armour+engines cruiser+armour+engines cruiser+armour+loader / cruiser+arc+arc / / torpedo loader',1.18),
    F(2,'#a6f279','battleship+shield+armour+repair cruiser+shield+shield / cruiser+prism+loader medic+shield / / shield ion',0.88),
    F(1,'#ff9b60','cruiser+flak+armour battleship+armour+flak / cruiser+hangar+swarm destroyer+hangar / fighters bombers+decoys bombers / hangar armour',1.04),
    F(2,'#8ff0d2','cruiser+plating+shield cruiser+plating+shield / cruiser+stasis+ion cruiser+stasis+ion / / shield ion',1.06),
    F(1,'#ff9b60','destroyer+engines destroyer+engines destroyer+engines destroyer+engines / destroyer+torpedo destroyer+torpedo destroyer+rail / fighters / engines loader',1.31)],
   elites:[F(2,'#ff6d5c','battleship+shield+lance+loader cruiser+shield+engines / cruiser+cloak+driver cruiser+cloak+driver / / prism shield',0.85),
    F(1,'#ff6d5c','battleship+armour+repair+repair cruiser+repair+armour / medic+shield cruiser+swarm+loader medic+engines / / repair torpedo',0.76),
    F(2,'#ff6d5c','battleship+reflector+shield+prism cruiser+reflector+shield / cruiser+ion+loader medic+shield / / reflector shield',0.94)],
   boss:F(2,'#ff7654','cruiser+shield+armour battleship+shield+prism+loader battleship+shield+armour / cruiser+cloak+driver medic+shield cruiser+ion+loader / fighters+seekers / swarm shield',0.66)},
  {fights:[F(1,'#c79bff','cruiser+engines+shield battleship+arc+arc+loader cruiser+engines+shield / cruiser+arc+loader medic / / arc shield',0.98),
    F(2,'#a6f279','cruiser+shield+prism battleship+shield+shield+armour cruiser+shield+prism / cruiser+prism+cloak cruiser+ion+loader / / prism shield',0.89),
    F(1,'#ffb46f','battleship+armour+flak+repair cruiser+armour+flak / cruiser+hangar+swarm cruiser+hangar+swarm / fighters+seekers bombers+busters bombers / swarm hangar',0.99),
    F(2,'#ef86e8','battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+shield / / repair lance',0.72),
    F(1,'#ff9b60','battleship+plating+armour+driver cruiser+plating+rail / cruiser+driver+loader cruiser+driver+loader / / driver armour',0.99),
    F(2,'#8ff0d2','cruiser+cloak+ion cruiser+cloak+ion / cruiser+cloak+lance cruiser+cloak+lance medic / / cloak prism',1.07)],
   elites:[F(2,'#ff6d5c','battleship+shield+cloak+driver battleship+shield+cloak+driver / medic+shield cruiser+lance+loader / / prism ion',1.01),
    F(1,'#ff6d5c','battleship+armour+repair+engines cruiser+armour+shield / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+cloak / armour repair',0.97),
    F(2,'#ff6d5c','battleship+stasis+shield+ion cruiser+stasis+shield cruiser+stasis+shield / cruiser+arc+loader medic+shield / / stasis arc',0.88)],
   boss:F(1,'#ff7654','cruiser+armour+engines battleship+shield+arc+loader battleship+armour+repair+flak / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+armour / flak shield',0.84)},
  {fights:[F(2,'#d6e6f5','battleship+armour+shield+rail cruiser+shield+engines cruiser+shield+engines / cruiser+driver+cloak medic+shield / / lance shield',0.9),
    F(1,'#ffb46f','cruiser+engines+cloak battleship+engines+cloak+driver cruiser+engines+cloak / cruiser+torpedo+cloak cruiser+torpedo+cloak / / driver engines',1.06),
    F(2,'#a6f279','battleship+shield+prism+loader battleship+shield+prism+loader / cruiser+shield+ion medic+shield cruiser+shield+ion / / prism shield',0.88),
    F(1,'#ff9b60','cruiser+flak+armour battleship+armour+flak+repair cruiser+flak+armour / cruiser+hangar+swarm cruiser+hangar+hangar / fighters+decoys bombers+cloak bombers+busters / hangar swarm',0.89),
    F(1,'#ffb46f','battleship+armour+repair+control battleship+armour+repair+control / medic+shield medic+shield cruiser+repair+shield / / repair armour',0.91),
    F(2,'#ef86e8','cruiser+shield+shard battleship+shield+shard+loader cruiser+shield+shard / cruiser+shard+loader medic / / shard shield',0.97)],
   elites:[F(2,'#ff6d5c','battleship+shield+armour+repair battleship+shield+armour+repair cruiser+shield+prism / medic+shield cruiser+lance+loader cruiser+lance+loader / / shield prism',0.69),
    F(1,'#ff6d5c','battleship+engines+arc+loader battleship+engines+arc+loader / cruiser+swarm+loader medic+engines cruiser+swarm+loader / fighters+seekers bombers+decoys / torpedo engines',0.91),
    F(1,'#ff6d5c','battleship+armour+flak+driver cruiser+engines+driver battleship+armour+flak+driver / medic+shield cruiser+driver+loader / bombers+busters / driver armour',0.83)],
   boss:F(2,'#ff7654','cruiser+shield+armour battleship+shield+lance+loader battleship+shield+armour+repair cruiser+shield+ion / cruiser+cloak+driver medic+shield cruiser+cloak+driver / fighters+cloak / prism shield',0.62)},
  {fights:[F(1,'#ff9b60','cruiser+arc+shield battleship+arc+arc+loader battleship+armour+shield+repair / cruiser+arc+loader medic+shield / / ion arc',0.82),
    F(2,'#c79bff','battleship+shield+cloak+driver cruiser+shield+cloak battleship+shield+cloak+driver / cruiser+prism+loader medic+shield / / lance shield',0.82),
    F(1,'#ffb46f','battleship+armour+flak+repair battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters+engines / swarm hangar',0.79),
    F(2,'#ef86e8','cruiser+shield+armour battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+repair / / repair shield',0.77),
    F(2,'#a6f279','battleship+reflector+shield+repair battleship+reflector+shield+repair / cruiser+prism+loader medic+shield cruiser+prism+loader / / reflector prism',0.66),
    F(1,'#ff9b60','cruiser+engines+torpedo cruiser+engines+torpedo cruiser+engines+torpedo / cruiser+torpedo+loader cruiser+torpedo+loader medic / bombers+cloak bombers+cloak / torpedo engines',1.08)],
   elites:[F(2,'#ff6d5c','battleship+shield+prism+loader battleship+shield+armour+repair cruiser+shield+prism / cruiser+cloak+driver medic+shield cruiser+cloak+driver / / prism loader',0.7),
    F(1,'#ff6d5c','battleship+armour+engines+repair battleship+armour+engines+arc cruiser+shield+swarm / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+busters bombers+decoys / armour repair',0.82),
    F(1,'#ff6d5c','battleship+vortex+shield+armour battleship+armour+shield+repair / cruiser+vortex+loader medic+shield cruiser+vortex+loader / fighters / vortex shield',0.76)],
   boss:F(1,'#ff7654','cruiser+armour+shield battleship+shield+arc+loader battleship+armour+repair+flak cruiser+armour+shield / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+cloak+busters / swarm shield',0.72)},
  {fights:[F(1,'#ffcf6b','destroyer',1),
    F(1,'#ffcf6b','destroyer+cloak destroyer / destroyer+torpedo',1.31),
    F(2,'#a6f279','cruiser+plating destroyer+rail',1.12),
    F(1,'#ff9b60','destroyer+shield destroyer+shield / destroyer+hangar / bombers',1.02),
    F(2,'#ef86e8','cruiser+armour / medic destroyer+ion',0.91),
    F(1,'#ffb46f','destroyer+loader destroyer+loader / destroyer+rail / fighters',1.08)],
   elites:[F(2,'#ff6d5c','cruiser+shield+ion cruiser+armour / destroyer+lance / / shield',0.73),
    F(1,'#ff6d5c','cruiser+engines+rail destroyer+shield / cruiser+torpedo / fighters / loader',0.75),
    F(1,'#ff6d5c','cruiser+armour+plating destroyer+shield / medic cruiser+driver / / armour',0.59)],
   boss:{...F(1,'#ff7654','battleship+armour+rail destroyer+shield / destroyer+torpedo / / torpedo shield',0.52),late:'destroyer+rail destroyer+shield / cruiser+torpedo'}},
  {fights:[F(2,'#ffb0d6','cruiser+shield+reflector cruiser+shield+reflector destroyer+ion / cruiser+prism+loader medic / / shield prism',0.89),
    F(1,'#ffb46f','cruiser+engines+driver cruiser+engines+driver / cruiser+torpedo+loader destroyer+engines / fighters / driver engines',1.22),
    F(2,'#a6f279','cruiser+cloak+lance cruiser+shield+armour / cruiser+cloak+lance medic+shield / / cloak lance',1.03),
    F(1,'#ff9b60','cruiser+hangar+swarm cruiser+armour+flak / destroyer+hangar destroyer+hangar / fighters+decoys bombers+decoys / swarm hangar',1.43),
    F(2,'#ef86e8','cruiser+stasis+shield cruiser+arc+shield cruiser+arc+shield / cruiser+ion+loader medic / / arc ion',0.9),
    F(1,'#ffb46f','battleship+armour+repair+flak cruiser+armour+rail / cruiser+rail+loader cruiser+rail+loader medic / / rail armour',0.86)],
   elites:[F(2,'#ff6d5c','battleship+shield+reflector+prism cruiser+shield+lance / cruiser+lance+loader medic+shield / / shield prism',0.87),
    F(2,'#ff6d5c','battleship+cloak+driver+shield cruiser+cloak+driver / cruiser+cloak+driver medic+shield / / cloak driver',0.74),
    F(1,'#ff6d5c','battleship+armour+arc+loader cruiser+engines+arc / cruiser+swarm+loader medic+engines / bombers+cloak / arc repair',0.95)],
   boss:F(2,'#ff7654','cruiser+shield+cloak battleship+shield+prism+loader battleship+shield+reflector+armour / cruiser+cloak+lance medic+shield cruiser+prism+loader / fighters / prism shield',0.59)},
  {fights:[F(1,'#ffb46f','battleship+armour+plating+rail battleship+armour+plating+rail / cruiser+driver+loader medic+shield / / armour driver',0.91),
    F(1,'#ff9b60','cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating / cruiser+rail+loader medic+shield cruiser+rail+loader / / repair armour',0.9),
    F(2,'#a6f279','cruiser+cloak+driver battleship+shield+armour+repair cruiser+cloak+driver / cruiser+cloak+torpedo medic+shield / fighters+cloak / cloak driver',0.8),
    F(2,'#ef86e8','battleship+stasis+shield+arc cruiser+shield+arc cruiser+shield+arc / cruiser+ion+loader medic+shield cruiser+ion+loader / / stasis arc',0.86),
    F(1,'#ffb46f','battleship+armour+flak+hangar cruiser+armour+flak / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / bombers+busters bombers+busters fighters+seekers / hangar swarm',0.91),
    F(1,'#ff9b60','battleship+armour+shield+repair cruiser+shield+rail battleship+armour+shield+repair / cruiser+torpedo+loader medic+repair cruiser+torpedo+loader / / shield torpedo',0.77)],
   elites:[F(1,'#ff6d5c','battleship+armour+plating+repair battleship+armour+plating+driver / cruiser+driver+loader medic+shield cruiser+driver+loader / / driver repair',0.7),
    F(2,'#ff6d5c','battleship+shield+shard+loader battleship+shield+shard+loader / cruiser+prism+loader medic+shield cruiser+prism+loader / / shard shield',0.81),
    F(1,'#ff6d5c','cruiser+engines+shield battleship+armour+repair+engines cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+swarm+loader / bombers+armour / torpedo armour',0.96)],
   boss:F(1,'#ff7654','cruiser+armour+shield battleship+armour+shield+repair battleship+armour+shield+repair cruiser+armour+shield / cruiser+driver+loader medic+shield cruiser+arc+loader / fighters / rail shield',0.66)},
  {fights:[F(2,'#ffe7a8','battleship+shield+reflector+armour battleship+shield+reflector+armour / cruiser+lance+loader medic+shield cruiser+lance+loader / / lance shield',0.75),
    F(1,'#ffb46f','cruiser+engines+rail battleship+engines+rail+loader cruiser+engines+rail / cruiser+torpedo+loader medic+engines / fighters+seekers fighters+seekers / engines loader',1.04),
    F(2,'#a6f279','battleship+shield+prism+shard battleship+shield+prism+shard / cruiser+prism+loader medic+shield cruiser+shard+loader / / prism shard',0.78),
    F(1,'#ff9b60','battleship+armour+repair+control battleship+armour+repair+control cruiser+armour+shield / medic+shield cruiser+arc+loader medic+shield / / arc repair',0.77),
    F(1,'#ffb46f','battleship+armour+flak+hangar battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters / swarm hangar',0.84),
    F(2,'#ef86e8','cruiser+cloak+driver battleship+cloak+driver+shield battleship+cloak+driver+shield / cruiser+cloak+lance medic+shield cruiser+cloak+lance / / cloak lance',0.77)],
   elites:[F(1,'#ff6d5c','battleship+armour+driver+loader battleship+armour+driver+loader cruiser+armour+shield / cruiser+torpedo+loader medic+shield cruiser+torpedo+loader / / driver torpedo',0.8),
    F(2,'#ff6d5c','battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+prism / cruiser+shard+loader medic+shield cruiser+shard+loader / / reflector shard',0.71),
    F(1,'#ff6d5c','battleship+armour+flak+repair battleship+arc+arc+loader cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+arc+loader / bombers+cloak bombers+busters / arc armour',0.77)],
   boss:F(2,'#ff7654','cruiser+shield+armour battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+armour / cruiser+lance+loader medic+shield cruiser+shard+loader / fighters+cloak / lance shield',0.62)}
];
// How strong they are at every step of the war, and what an elite has more of.
// Nothing here looks at the player's deck: a fleet that has been built well has an
// easier war, and one that has not feels it. Set with tools/campaign.mjs.
export const climb=[
  .71,.87,1.07,1.27,1.44,1.57,.9,
  .67,.72,.78,.82,.87,.91,.61,
  1.01,1.05,1.11,1.16,1.24,1.29,.94,
  1.02,1.06,1.09,1.14,1.17,1.21,1.02],harder={fight:1,elite:1.12,boss:1};
// Who the very first battle of a war is against, in every sector it can be in. One
// ship wins a third of the time, and the chance grows with each one that joins it,
// to about 95 % for the whole hand (tools/first.mjs). The flak is what makes the wings
// worth less than a ship here. The battle itself is always won and costs nothing.
export const opening={line:'cruiser+flak',level:1.7,hull:.5};
// The first flagships are only half built.
const built=[.3,.45,.6,.75,.85,.95];
export const strengthAt=(n,by=climb)=>by[Math.min(n,by.length-1)];
// An enemy can be weaker than level 1: at this one it has 43 % of that.
export const lowest=-1.6;
export const levelOf=power=>Math.max(lowest,Math.round(100*(1+(power-1)/.3))/100);
// Without a map: the fleets of a sector one after the other.
export const usual=n=>n%legs===legs-1?{kind:'boss',of:0}:n%legs?{kind:'fight',of:1+(n%legs-1)%3}:{kind:'fight',of:0};
const side=(text,level)=>(text??'').trim().split(' ').filter(Boolean).map(t=>{const [kind,...m]=t.split('+');return {kind,level,modules:m.map(kind=>({kind,level}))};});
// The fleet that waits at a place on the map. rules.js says at which level.
// hole: its flagship carries a black hole, unless one of its ships does (admirals.js).
// ground, task: where it is and what the battle is about (sites.js).
// opens: the very first battle.
export function enemyFleet(n,level,{kind,of,place,hole,pic,ground,task,opens}=usual(n),by=climb){
  pic??=plain[actOf(n)];const at=sector(actOf(n),pic),them=foes[pic],c={...kind==='boss'?them.boss:them[kind+'s'][of],...(opens?{line:opening.line}:{})},boss=kind==='boss';
  if(opens)level=opening.level;
  const site=sited({ground,task});
  level??=levelOf(c.power*strengthAt(n,by)*harder[kind]*evenAt({ground,task}));
  const [f,b,w,m=[]]=c.line.split('/').map(t=>side(t,level));
  if(hole&&![{modules:m},...f,...b??[],...w??[]].some(u=>u.modules.some(x=>x.kind==='gravity')))m.push({kind:'gravity'});
  const flag={kind:'flagship',level,modules:m.map(({kind})=>({kind,level}))},bulk=site.task?.key==='fort'?site.task.hull:1;
  if(site.task?.guns)flag.fierce=site.task.guns;
  // A boss with friends: they jump in one at a time, into the places that are free.
  if(boss&&c.late){const d=bosses[pic].acts.find(d=>d.key==='tide');let i=0;c.late.split('/').forEach((t,k)=>{for(const u of side(t,level)){u.from=d.from+d.every*i++;[f,b][k].push(u);}});}
  // Every other ship of theirs is in the second wave.
  if(site.task?.key==='waves')[...f,...b??[],...w??[]].forEach((s,i,l)=>{if(i%2||l.length<2)s.from=site.task.at;});
  return {...site,name:boss?at.boss:at[kind+'s'][of],kind,boss,...(boss?{acts:bosses[pic].acts,...(bosses[pic].anchor?{anchor:bosses[pic].anchor}:{})}:{}),big:(boss?at.big:kind==='elite'?1.12:1)*(bulk>1?1.3:1),family:c.family,light:c.light,hull:(opens?opening.hull:built[n]??1)*bulk,pic,sky:{...at.sky,lap:0,spot:boss?6:place??(kind==='elite'?4+of%2:of%4)},
    flag,front:f,back:b??[],wings:w??[]};
}

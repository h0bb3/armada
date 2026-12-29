import {combos,names,doctrines,tier} from './combos.js';
import {cards} from './cards.js';

// The tech tree: what goes on from one war to the next. One branch for each way
// to play, and three steps on each, always in the same order.
//   1  a module. It is found by winning a battle with the synergy at work, or forged
//   2  a blueprint: a new game may begin with that module, in the place of the one
//      that comes with its first prize, and lean that way
//   3  a doctrine, that is offered with the others from then on
// Nothing in here is better than what everybody has. It is more to choose from
// (tools/finds.mjs, tools/campaign.mjs), so a full tree does not win the war.
//   records.tree  {cores, at:{pack:2}}: what is saved up, and the steps taken
// No pictures here (treeview.js). Everything else asks finds.js what is found.
export const steps=3,prices=[10,15,25];
export const branches={
  pack:{module:'packlink',doctrine:'wolves',pitch:'Many small, fast ships that fire again and again.',
    build:['Pick destroyers. Each one is a card, and costs only 1 command.','Thrusters count too, on any ship. Put them on the flagship first.','Let destroyers stand behind destroyers: the ones in front give cover.'],
    beware:'Destroyers break easily. Bring something tough for the front.',
    example:{front:['destroyer','destroyer+engines'],back:['destroyer'],flag:['engines']}},
  carrier:{module:'pathfinder',doctrine:'wave',pitch:'Fighters and bombers win the battle from above.',
    build:['Pick two wings. More do not fit in the battle.','A Hangar counts, and so do the modules made for wings.','Let the ships hold the line while the wings do the work.'],
    beware:'Flak and enemy fighters shoot wings down. Decoys help.',
    example:{front:['cruiser+hangar'],back:[],wings:['fighters+decoys','bombers'],flag:[]}},
  ion:{module:'stasis',doctrine:'static',pitch:'Burn their shields and slow their guns.',
    build:['Two Ion cannons or Arcs are enough to begin.','Spread them over ships that live long. Every hit slows its target more.','Bring one heavy weapon for the hulls when the shields are down.'],
    beware:'Ion does little damage to bare hulls.',
    example:{front:['cruiser+ion'],back:['cruiser+arc'],flag:['ion']}},
  wall:{module:'reflector',doctrine:'bulwark',pitch:'Shields that refill faster than they shoot them down.',
    build:['Put a Shield on two ships that stand side by side: they share.','Four in the battle refill more than twice as fast.','The shield has to hold. One that breaks stops refilling for a while.'],
    beware:'Torpedoes go past shields, and ion burns them.',
    example:{front:['cruiser+shield','cruiser+shield'],back:[],flag:[]}},
  siege:{module:'longshot',doctrine:'bombard',pitch:'Heavy hits on battleships and flagships.',
    build:['Take bombers, Torpedoes and Mass drivers. Each one is a card.','Put slow, heavy weapons in the back row, behind cover.','Go for bosses and elites. They have the biggest ships.'],
    beware:'Slow against many small ships. Keep some fast guns.',
    example:{front:['cruiser'],back:['cruiser+torpedo'],wings:['bombers'],flag:['driver']}},
  crew:{module:'control',doctrine:'haul',pitch:'Outlast them. Every ship mends all the time.',
    build:['Pick a Repair ship, and place it beside the ones that are hit.','Armour counts too, and gives the crews more hull to mend.','A big hull mends more, since it is a share of the hull.'],
    beware:'Black holes and big single hits are faster than any crew.',
    example:{front:['battleship+armour'],back:['medic+repair'],flag:[]}}
};
const by=new Map(names.flatMap(k=>[[branches[k].module,{branch:k,step:1}],[branches[k].doctrine,{branch:k,step:3}]]));
// What the tree has to say about a card or a doctrine. Undefined: it is not in it.
export const nodeOf=key=>by.get(key);
export const stepAt=(rec,k)=>rec?.tree?.at?.[k]??0;
// A daily run is the same for everybody: nothing of the tree is in it, and it
// brings nothing home to it (daily.js).
export const shut=rec=>rec?.all===true;
export const opened=(rec,key)=>{const n=by.get(key);return !shut(rec)&&stepAt(rec,n.branch)>=n.step;};
export const cores=rec=>rec?.tree?.cores??0;
export const taken=rec=>names.reduce((n,k)=>n+stepAt(rec,k),0),whole=names.length*steps;
// The next step of a branch, and what it costs. Null at the end of it.
export const next=(rec,k)=>{const n=stepAt(rec,k);return n<steps?{step:n+1,price:prices[n]}:null;};
export const nameAt=(k,step)=>step===1?cards[branches[k].module].name:step===2?`${combos[k].name} blueprint`:doctrines[branches[k].doctrine].name;
export const affords=rec=>names.some(k=>{const n=next(rec,k);return n&&n.price<=cores(rec);});
// ---- what happens to it ----------------------------------------------------
// Whoever had beaten bosses before there was a tree has something to begin with.
export const welcome=rec=>Math.min(60,8*Object.values(rec?.felled??{}).reduce((n,x)=>n+x,0));
const begin=rec=>rec.tree??={cores:welcome(rec),at:{}};
// Cores come from every battle that is won, also in a war that is lost.
export const pays={fight:1,elite:3,boss:8};
export const worth=(kind,danger=0)=>(pays[kind]??1)+(kind==='boss'?Math.min(4,danger):0);
export function earn(rec,kind,danger){if(shut(rec))return 0;const n=worth(kind,danger);begin(rec).cores+=n;return n;}
export function forge(rec,k){
  const n=next(rec,k);if(!n||shut(rec)||cores(rec)<n.price)return 0;
  const t=begin(rec);t.cores-=n.price;t.at[k]=n.step;return n.step;
}
// A battle was won with these cards on the board: the synergies that worked and
// whose module nobody had found yet.
export function discover(rec,fielded){
  if(shut(rec))return [];
  const l=names.filter(k=>tier(k,fielded[k])&&!stepAt(rec,k));for(const k of l)begin(rec).at[k]=1;
  return l;
}
export const wipe=rec=>{rec.tree={cores:0,at:{}};};
// Which blueprints a new game can begin with.
export const blueprints=rec=>shut(rec)?[]:names.filter(k=>stepAt(rec,k)>=2);
// Whatever a saved game says, only what there is can be in it.
export function tidy(rec){
  if(shut(rec)){delete rec.tree;return;}
  if(!('tree' in rec)){if(welcome(rec))begin(rec);return;}
  const t=rec.tree,{cores:n,at}=t&&typeof t==='object'?t:{};
  rec.tree={cores:Number.isInteger(n)&&n>0?Math.min(n,99999):0,at:Object.fromEntries(names.map(k=>[k,at&&typeof at==='object'?at[k]:0]).filter(([,s])=>Number.isInteger(s)&&s>0).map(([k,s])=>[k,Math.min(steps,s)]))};
}

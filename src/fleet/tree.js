import {combos,names,doctrines,tier,lab} from './combos.js';
import {cards,fill} from './cards.js';

// The tech tree: what goes on from one war to the next. It is a chart of stars,
// Home at the foot and a constellation for each way to play, in lanes that rise from it. A star is forged
// with cores when the stars it needs are forged, and it is the player's from then
// on. Nothing is ever taken back.
//   spine   module, blueprint, doctrine: the three steps the first tree had, for
//           the same prices, so that what was forged then is forged now
//   passive a number that is a little better, in battles or between them
//   fork    one of two. Both can be forged, one of them is lit. Which one may be
//           changed between two wars, never in the middle of one (game.js)
//   master  a third step of the synergy
//   crown   one thing no other fleet does. One crown is worn at a time
//   bridge  between two constellations, and needs a star of each
//   records.tree  {v:2, cores, own:{'pack.G':1}, lit:{'pack.fork':'pack.FA', crown:'ion.C'}}
// What the stars do is written as numbers under names (fx). rules.js and
// combat.js read them from tech(): this file knows no battle.
// No pictures here (treeview.js, starmap.js). Everything else asks finds.js what
// is found.
export const order=['pack','carrier','siege','ghost','ion','wall','crew','line'];
// What each way to play is about, for its page. module and doctrine are its
// first and third step.
export const branches={
  pack:{module:'packlink',doctrine:'wolves',pitch:'Many small, fast ships that fire again and again.',
    build:['Pick destroyers. Each one is a card, and costs only 1 command.','Thrusters count too, on any ship. Put them on the flagship first.','Let destroyers stand behind destroyers: the ones in front give cover.'],
    beware:'Destroyers break easily. Bring something tough for the front.',
    example:{front:['destroyer','destroyer+engines'],back:['destroyer'],flag:['engines']}},
  carrier:{module:'pathfinder',doctrine:'wave',pitch:'Fighters and bombers win the battle from above.',
    build:['Pick two wings. More do not fit in the battle.','A Hangar counts, and so do the modules made for wings.','Let the ships hold the line while the wings do the work.'],
    beware:'Flak and enemy fighters shoot wings down. Decoys help.',
    example:{front:['cruiser+hangar'],back:[],wings:['fighters+decoys','bombers'],flag:[]}},
  siege:{module:'longshot',doctrine:'bombard',pitch:'Heavy hits on battleships and flagships.',
    build:['Take bombers, Torpedoes and Mass drivers. Each one is a card.','Put slow, heavy weapons in the back row, behind cover.','Go for bosses and elites. They have the biggest ships.'],
    beware:'Slow against many small ships. Keep some fast guns.',
    example:{front:['cruiser'],back:['cruiser+torpedo'],wings:['bombers'],flag:['driver']}},
  ghost:{module:'scope',doctrine:'behead',pitch:'Strike first and hardest, then finish what is hurt.',
    build:['Take Lances and a Hunter scope. A Cloak, Needles and drones count too.','The first seconds decide: put your heaviest weapons where they fire at once.','A Lance picks the weakest ship, and a scope makes every hit on a hurt hull count for more. Let them finish what the first strike began.'],
    beware:'A long battle against a tough fleet outlasts the first strike.',
    example:{front:['cruiser+lance'],back:['cruiser+cloak'],flag:[]}},
  ion:{module:'stasis',doctrine:'static',pitch:'Burn their shields and slow their guns.',
    build:['Two Ion cannons or Arcs are enough to begin.','Spread them over ships that live long. Every hit slows its target more.','Bring one heavy weapon for the hulls when the shields are down.'],
    beware:'Ion does little damage to bare hulls.',
    example:{front:['cruiser+ion'],back:['cruiser+arc'],flag:['ion']}},
  wall:{module:'reflector',doctrine:'bulwark',pitch:'Shields that refill faster than they shoot them down.',
    build:['Put a Shield on two ships that stand side by side: they share.','Four in the battle refill more than twice as fast.','The shield has to hold. One that breaks stops refilling for a while.'],
    beware:'Torpedoes go past shields, and ion burns them.',
    example:{front:['cruiser+shield','cruiser+shield'],back:[],flag:[]}},
  crew:{module:'control',doctrine:'haul',pitch:'Outlast them. Every ship mends all the time.',
    build:['Pick a Repair ship, and place it beside the ones that are hit.','Armour counts too, and gives the crews more hull to mend.','A big hull mends more, since it is a share of the hull.'],
    beware:'Black holes and big single hits are faster than any crew.',
    example:{front:['battleship+armour'],back:['medic+repair'],flag:[]}},
  line:{module:'gundeck',doctrine:'battle',pitch:'Big ships, and the guns they are built with.',
    build:['Pick battleships. Rail guns, Autoloaders and a Gun deck count too.','The guns a ship is built with are what grows, so give big ships room in the front.','An Autoloader makes every gun on the ship fire faster.'],
    beware:'Battleships cost a lot of command. Few ships means few targets for them.',
    example:{front:['battleship+rail','battleship'],back:[],flag:['loader']}}
};
// The synergies that are not there until their first star is forged.
export const sealed=['ghost','line'];
export const prices={G:10,L:6,R:6,B:15,FA:12,FB:12,D:25,LA:14,RB:14,M:30,C:45,X:10,Y:22};
// The stars of each constellation that are its own. [name, what it does, fx].
// The spine (G, B, D) and the third step (M) are the same for all and made below.
const pc=n=>`${Math.round(n*1000)/10}%`;
const own={
  pack:{L:['Light hulls','Destroyers have 5% more hull.',{'hull.destroyer':.05}],R:['Spare destroyer','Every war begins with one more destroyer.',{'start.destroyer':1}],
    FA:['Bared teeth','Destroyers hit 8% harder.',{'dmg.destroyer':.08}],FB:['Slippery','Destroyers dodge 7% of shots.',{'dodge.destroyer':.07}],
    LA:['Kill order','Destroyers hit ships that are already hurt 10% harder.',{'cull.destroyer':.1}],RB:['Scatter','Destroyers never break up at half hull. They may still rally.',{'firm.destroyer':1}],
    M:['Great pack'],C:["Wolf's hour",'Every time one of your destroyers falls, the others fire 8% faster for the rest of the battle.',{howl:.08}]},
  carrier:{L:['Flight school','Fighters have 10% more hull.',{'hull.fighters':.1}],R:['Bomb racks','Bombers hit 6% harder.',{'dmg.bombers':.06}],
    FA:['Scramble','Wings are out and firing 1.5 seconds sooner.',{scramble:1.5}],FB:['Armoured cockpits','The first 4 shots at each of your wings miss.',{decoys:4}],
    LA:['Ace pilots','Fighters hit 12% harder.',{'dmg.fighters':.12}],RB:['Relaunch','A wing that fell is rebuilt for free.',{'free.wing':1}],
    M:['Air supremacy'],C:['Fighter screen','While one of your wings flies, your flagship takes 12% less damage.',{screen:.12}]},
  siege:{L:['Heavy warheads','Torpedoes and Long torpedoes hit 8% harder.',{'arm.torpedo':.08,'arm.longshot':.08}],R:['Fast chargers','Mass drivers charge 10% faster.',{'rate.driver':.1}],
    FA:['Armour piercing','What Siege line gives against big ships counts against cruisers too.',{'siege.rank':1}],FB:['Decapitation','Bombers, torpedoes and mass drivers hit flagships 12% harder.',{'siege.flag':.12}],
    LA:['Quick reload','Torpedoes and Long torpedoes fire 12% faster.',{'rate.torpedo':.12,'rate.longshot':.12}],RB:['Opening salvo','The first shot of every Torpedo, Long torpedo and Mass driver hits 25% harder.',{'first.torpedo':.25,'first.longshot':.25,'first.driver':.25}],
    M:['Siege masters'],C:['Breaking shot','A ship that reaches its breaking point under a bomb, a torpedo or a mass driver breaks up twice as often. Never a flagship.',{crack:1}]},
  ghost:{L:['Dark paint','What a Cloak adds to an ambush is 8% larger.',{'mod.cloak':.08}],R:['Lance focus','Lances hit 8% harder.',{'arm.lance':.08}],
    FA:['Patience','The first strike of Ghost fleet lasts 3 seconds longer.',{dusk:3}],FB:['Sudden death','The first shot of every Lance and of Needles hits 25% harder.',{'first.lance':.25,'first.shard':.25}],
    LA:['Ghost crews','A Cloak hides again after 2 seconds, not 3.',{bare:1}],RB:['Mercy shot','Lances hit ships that are already hurt 12% harder.',{'cull.lance':.12}],
    M:['Dead of night'],C:['Dead silence','The enemy holds its fire for the first second of every battle.',{hush:1}]},
  ion:{L:['Capacitors','Ion cannons and Stasis beams hit 8% harder.',{'arm.ion':.08,'arm.stasis':.08}],R:['Conductors','The lightning of an Arc jumps to one more ship.',{'arc.jumps':1}],
    FA:['Deep freeze','Guns slowed by ion stay slow for 2 seconds longer.',{thaw:2}],FB:['Overload','Your ion burns shields five times as fast, not four.',{'ion.burn':1}],
    LA:['Brownout','Ion can slow a ship\'s guns by up to 60%, not 50%.',{'ion.most':.1}],RB:['Feedback','A shield that breaks under your ion takes 30 hull with it.',{'ion.snap':30}],
    M:['Eye of the storm'],C:['Storm front','The guns of every enemy ship begin the battle 15% slower, as if hit by ion.',{front:.15}]},
  wall:{L:['Field coils','Shields and Mirror shields are 5% stronger.',{'mod.shield':.05,'mod.reflector':.05}],R:['Shared grid','Ships next to a Shield get 35% of it, not 30%.',{'share.shield':.05}],
    FA:['Hardened fields','Ion burns your shields three and a half times as fast, not four.',{'ion.proof':.5}],FB:['Quick restart','A shield that broke is back after 7 seconds, not 9.',{back:2}],
    LA:['Torpedo nets','A torpedo, a bomb or a Seeker that hits a ship of yours with its shield up does 30% less.',{nets:.3}],RB:['Flash restart','A shield comes back at 80% of its strength, not 60%.',{restart:.2}],
    M:['Wall of light'],C:['Aegis','While a shield holds in your front row, your flagship takes 15% less damage.',{aegis:.15}]},
  crew:{L:['Spare parts','Repairs between battles cost 15% less.',{repair:.15}],R:['Weld teams','Repair ships mend 10% more.',{weld:.1}],
    FA:['Thick skin','Armour gives 10% more.',{'mod.armour':.1}],FB:['Field surgery','Repair crews mend 15% more.',{'mod.repair':.15}],
    LA:['Bulkheads','Your ships break up a quarter less often at half hull.',{bulk:.25}],RB:['Triage','Repair ships weld every 2 seconds, not 2.5.',{per:.5}],
    M:['Master builders'],C:['Unsinkable','Once in every war, your flagship survives the blow that would have destroyed it, with a fifth of its hull.',{last:.2}]},
  line:{L:['Gunnery drills','The guns cruisers are built with hit 8% harder.',{'gun.cruiser':.08}],R:['Keel plates','Battleships have 6% more hull.',{'hull.battleship':.06}],
    FA:['Rolling fire','The guns your ships are built with fire 6% faster.',{'rate.gun':.06}],FB:['Deck armour','Cruisers and battleships take 4% less damage.',{'guard.cruiser':.04,'guard.battleship':.04}],
    LA:['Crossing the T','The guns your ships are built with hit their front row 8% harder.',{'gun.front':.08}],RB:['Citadel','Plating takes 3 more off every hit.',{'plus.plating':3}],
    M:['Ship of the line'],C:['Full broadside','The first volley from the guns each of your ships is built with hits 75% harder.',{volley:.75}]}
};
// Between two constellations. The inner ones are about the war around the
// battles, the outer ones let a card count for the neighbour as well.
const inner=[['Quartermaster','Every war begins with 10 more scrap.',{'scrap.start':10}],['Prize crews','Battles pay 5% more scrap.',{'scrap.win':.05}],['Scout reports','An elite gives 1 more core.',{'cores.elite':1}],['Black market','Traders sell for 10% less.',{trade:.1}],
  ['Dry docks','Upgrades cost 4% less.',{upgrade:.04}],['Field yards','Rebuilding a ship that fell costs 15% less.',{rebuild:.15}],['Veteran crews','Battles give 10% more experience.',{xp:.1}],['Flag officer','1 more command.',{command:1}]];
const outer=[['Escort wings','fighters','pack'],['Strike carriers','hangar','siege'],['Sniper line','driver','ghost'],['Silent storm','cloak','ion'],['Charged fields','shield','ion'],['Fortress','armour','wall'],['Ironclads','plating','crew'],['Gunboats','destroyer','line']];
export const kinds={G:'module',L:'passive',R:'passive',B:'plan',FA:'fork',FB:'fork',D:'law',LA:'passive',RB:'passive',M:'master',C:'crown',X:'bridge',Y:'bridge'};
export const kindWord={home:'',module:'Module',passive:'Passive',plan:'Blueprint',fork:'Either-or',law:'Doctrine',master:'Mastery',crown:'Crown',bridge:'Bridge'};
const plural=kind=>({fighters:'Fighter wings',hangar:'Hangars',driver:'Mass drivers',cloak:'Cloaks',shield:'Shields',armour:'Armour',plating:'Plating',destroyer:'Destroyers'})[kind];
// ---- the chart -------------------------------------------------------------
// Every star: {id, arm, slot, kind, name, text, price, needs, any, group, with, fx}.
//   needs  all of these must be forged first     any  and one of these
//   group  the stars of which one is lit           with  it works while this star is lit
export const stars=(()=>{
  const l=[{id:'home',arm:-1,slot:'H',kind:'home',name:'Home',text:'Where every war begins. Your cores are kept here.',price:0}];
  order.forEach((k,i)=>{
    const c=combos[k],b=branches[k],m=cards[b.module],d=doctrines[b.doctrine],id=s=>`${k}.${s}`,next=order[(i+1)%order.length];
    const add=(slot,name,text,o={})=>l.push({id:id(slot),arm:i,style:k,slot,kind:kinds[slot],name,text,price:prices[slot],...o});
    add('G',m.name,`${fill(m.text,b.module,1)} ${sealed.includes(k)?`It opens a new way to play, ${c.name}, and turns up`:'It turns up'} among your prizes from now on.`,{needs:['home'],card:b.module,fx:sealed.includes(k)?{[`open.${k}`]:1}:{}});
    // What the stars change in a text is read when it is shown: by then the player's own tree is known.
    const told=write=>Object.defineProperty(l.at(-1),'text',{enumerable:true,get:write});
    if(/four times that/.test(m.text)){const {text}=l.at(-1);told(()=>text.replace('four times that',`${lab()['ion.burn']?'five':'four'} times that`));}
    for(const s of ['L','R'])add(s,own[k][s][0],own[k][s][1],{needs:[id('G')],fx:own[k][s][2]});
    add('B',`${c.name} blueprint`,`Begin a war with a ${m.name} in your deck. Cards for ${c.name} turn up more often. You choose it under New game.`,{needs:[id('G')],plan:k});
    for(const s of ['FA','FB'])add(s,own[k][s][0],own[k][s][1],{needs:[id('B')],group:id('fork'),fx:own[k][s][2]});
    add('D',d.name,`${d.good}. ${d.bad}. A doctrine you may be offered after an elite or a boss.`,{needs:[id('B')],law:b.doctrine});
    // What follows one of the two works while that one is in use: the choice is a path, not a single star.
    add('LA',own[k].LA[0],own[k].LA[1],{needs:[id('FA')],with:id('FA'),fx:own[k].LA[2]});add('RB',own[k].RB[0],own[k].RB[1],{needs:[id('FB')],with:id('FB'),fx:own[k].RB[2]});
    add('M',own[k].M[0],'',{needs:[id('D')],any:[id('LA'),id('RB')],fx:{[`third.${k}`]:1}});
    told(()=>`A third step for ${c.name}. With ${c.more[0]} cards: ${c.say(c.more[1]).replace(/^./,x=>x.toLowerCase())}.`);
    add('C',own[k].C[0],own[k].C[1],{needs:[id('M')],group:'crown',fx:own[k].C[2]});
    l.push({id:`x${i}`,arm:i,slot:'X',kind:'bridge',name:inner[i][0],text:inner[i][1],price:prices.X,needs:[id('R'),`${next}.L`],fx:inner[i][2]});
    const [name,kind,to]=outer[i];
    l.push({id:`y${i}`,arm:i,slot:'Y',kind:'bridge',name,text:`${plural(kind)} count as cards for ${combos[to].name}.`,price:prices.Y,needs:[id('D'),`${next}.D`],fx:{[`also.${to}.${kind}`]:1}});
  });
  return l;
})();
const by=new Map(stars.map(s=>[s.id,s]));
export const star=id=>by.get(id);
export const whole=stars.length-1;
// The stars a card or a doctrine comes from. Undefined: it is not in the tree.
const from=new Map(stars.flatMap(s=>s.card?[[s.card,s]]:s.law?[[s.law,s]]:[]));
export const nodeOf=key=>from.get(key);
// ---- what is forged --------------------------------------------------------
// A daily run is the same for everybody: nothing of the tree is in it, and it
// brings nothing home to it (daily.js).
export const shut=rec=>rec?.all===true;
export const cores=rec=>rec?.tree?.cores??0;
export const has=(rec,id)=>id==='home'||!!rec?.tree?.own?.[id];
// Of a fork and of the crowns one is lit. Everything else that is forged is.
export const lit=(rec,id)=>{const s=by.get(id);return has(rec,id)&&(!s.group||rec.tree.lit?.[s.group]===id)&&(!s.with||lit(rec,s.with));};
export const taken=rec=>stars.reduce((n,s)=>n+(s.id!=='home'&&has(rec,s.id)),0);
export const opened=(rec,key)=>!shut(rec)&&has(rec,from.get(key).id);
// The stars before it are forged.
export const reached=(rec,id)=>{const s=by.get(id);return (s.needs??[]).every(x=>has(rec,x))&&(!s.any||s.any.some(x=>has(rec,x)));};
// What a star is to the player now.
//   own    forged and at work       dark   forged, and the other of its group is lit, or the star it works with is not
//   able   can be forged now        near   the stars before it are forged, the cores are not there
//   far    stars before it are missing
export const stateOf=(rec,id)=>has(rec,id)?lit(rec,id)?'own':'dark':!reached(rec,id)?'far':by.get(id).price<=cores(rec)?'able':'near';
export const affords=rec=>!shut(rec)&&stars.some(s=>stateOf(rec,s.id)==='able');
export const able=rec=>shut(rec)?[]:stars.filter(s=>stateOf(rec,s.id)==='able');
// What is missing before a star can be forged, as names.
export const lacks=(rec,id)=>{const s=by.get(id),name=x=>by.get(x).name;return [...(s.needs??[]).filter(x=>!has(rec,x)).map(name),...(s.any&&!s.any.some(x=>has(rec,x))?[s.any.map(name).join(' or ')]:[])];};
// The other stars of its group, and the one of them that is lit.
export const rivals=id=>{const s=by.get(id);return s.group?stars.filter(x=>x.group===s.group&&x.id!==id):[];};
export const litOf=(rec,group)=>rec?.tree?.lit?.[group];
// ---- what it all comes to --------------------------------------------------
// Every number of the stars that are lit, added up under its name. also and
// open are lists. A fleet takes this along into its battles (rules.js).
const none=Object.freeze({});
// Asked all the time, so it is added up once for each tree as it stands.
const sums=new WeakMap();
export function tech(rec){
  const t=rec?.tree;if(shut(rec)||!t?.own)return none;
  const key=Object.keys(t.own).length+'|'+Object.values(t.lit??{}).join(),was=sums.get(t.own);if(was?.key===key)return was.x;
  const x={};
  for(const s of stars)if(s.fx&&lit(rec,s.id))for(const [k,n] of Object.entries(s.fx)){
    const [a,b,c]=k.split('.');
    if(a==='also')(x.also??={})[b]=[...x.also[b]??[],c];
    else if(a==='open'||a==='third')(x[a]??=[]).push(b);
    else x[k]=(x[k]??0)+n;
  }
  sums.set(t.own,{key,x});return x;
}
// ---- what happens to it ----------------------------------------------------
// Whoever had beaten bosses before there was a tree has something to begin with.
export const welcome=rec=>Math.min(60,8*Object.values(rec?.felled??{}).reduce((n,x)=>n+x,0));
const begin=rec=>{const t=rec.tree??={v:2,cores:welcome(rec),own:{},lit:{}};t.own??={};t.lit??={};return t;};
// Cores come from every battle that is won, also in a war that is lost.
export const pays={fight:1,elite:3,boss:8};
export const worth=(kind,danger=0,rec)=>(pays[kind]??1)+(kind==='boss'?Math.min(4,danger):0)+(kind==='elite'?tech(rec)['cores.elite']??0:0);
export function earn(rec,kind,danger){if(shut(rec))return 0;const n=worth(kind,danger,rec);begin(rec).cores+=n;return n;}
// Forged: it is lit, unless another of its group is.
const hold=(t,s)=>{t.own[s.id]=1;if(s.group&&!t.own[t.lit[s.group]])t.lit[s.group]=s.id;};
export function forge(rec,id){
  const s=by.get(id);if(!s||shut(rec)||stateOf(rec,id)!=='able')return false;
  const t=begin(rec);t.cores-=s.price;hold(t,s);return true;
}
// The other one of a fork, or another crown. Whether it is the time for it is
// for the game to say.
export function light(rec,id){const s=by.get(id);if(!s?.group||shut(rec)||!has(rec,id))return false;rec.tree.lit[s.group]=id;return true;}
// A battle was won with these cards on the board: the synergies that worked and
// whose module nobody had found yet. Their first star is forged for nothing.
export function discover(rec,fielded){
  if(shut(rec))return [];
  const l=names.filter(k=>!sealed.includes(k)&&tier(k,fielded[k])&&!has(rec,`${k}.G`));for(const k of l)hold(begin(rec),by.get(`${k}.G`));
  return l;
}
export const wipe=rec=>{rec.tree={v:2,cores:0,own:{},lit:{}};};
// Which blueprints a new game can begin with.
export const blueprints=rec=>shut(rec)?[]:order.filter(k=>has(rec,`${k}.B`));
// Whatever a saved game says, only what there is can be in it. The first tree
// had three steps on six branches (at:{pack:2}): they are the spine of the
// constellations now, and the cores are as they were.
const spine=['G','B','D'];
export function tidy(rec){
  if(shut(rec)){delete rec.tree;return;}
  if(!('tree' in rec)){if(welcome(rec))begin(rec);return;}
  const t=rec.tree&&typeof rec.tree==='object'?rec.tree:{},n=t.cores,out={v:2,cores:Number.isInteger(n)&&n>0?Math.min(n,99999):0,own:{},lit:{}};
  const old=t.at&&typeof t.at==='object'?t.at:{},had=t.own&&typeof t.own==='object'?t.own:{},was=t.lit&&typeof t.lit==='object'?t.lit:{};
  for(const k of order){const steps=Number.isInteger(old[k])?old[k]:0;for(let i=0;i<Math.min(3,steps);i++)out.own[`${k}.${spine[i]}`]=1;}
  for(const s of stars)if(s.id!=='home'&&Object.hasOwn(had,s.id)&&had[s.id])out.own[s.id]=1;
  // One of each group is lit: the one that was, or the first that is forged.
  const said=g=>{const id=was[g];return typeof id==='string'&&by.get(id)?.group===g&&out.own[id]?id:null;};
  for(const s of stars)if(s.group&&out.own[s.id]&&(said(s.group)===s.id||!out.lit[s.group]&&!said(s.group)))out.lit[s.group]=s.id;
  rec.tree=out;
}

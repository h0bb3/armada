// Who leads the fleet, and how dangerous the war is. Both are chosen when a game
// begins and hold until it ends. No pictures here.
//
// An admiral has a deck to begin with and a rule of their own. The rule is a
// doctrine (combos.js) that nobody else is offered, so everything that shows or
// counts doctrines knows it already.
//   deck   the ten ships, the first five of them are the first hand. A ship is
//          written with its modules: cruiser+cloak
//   flag   what the flagship carries from the start
//   after  what has to be done before they can be chosen (null: free): boss, a
//          boss has fallen; war, the last boss has
export const admirals={
  home:{name:'Vega',title:'Home fleet',ship:'cruiser',text:'A bit of everything.',rule:null,after:null,flag:[],
    deck:['cruiser','destroyer','fighters','destroyer','cruiser','destroyer','destroyer','fighters','destroyer','cruiser']},
  deck:{name:'Wren',title:'Carrier admiral',ship:'bombers',text:'Wings do the work. The ships are there to get them home.',rule:'deck',after:null,flag:['hangar'],
    deck:['fighters','bombers','destroyer','destroyer','cruiser','bombers','destroyer','cruiser','fighters','destroyer']},
  iron:{name:'Korr',title:'Battleship admiral',ship:'battleship',text:'Few ships, and each of them a fortress.',rule:'iron',after:'boss',flag:['armour'],
    deck:['battleship','cruiser','destroyer','destroyer','cruiser','battleship','destroyer','cruiser','destroyer','destroyer']},
  shadow:{name:'Nyx',title:'Stealth admiral',ship:'destroyer',text:'Fast and quiet. The first blow is always yours.',rule:'shadow',after:'war',flag:['engines'],
    deck:['cruiser+cloak','destroyer','destroyer+engines','destroyer','cruiser','destroyer','destroyer+engines','cruiser','destroyer','fighters']}
};
// What each level adds. A level has its own danger and all of those before it.
export const hard={elite:1.2,wear:.1,dear:2};
export const dangers=[
  {key:'elites',name:'Hardened elites',icon:'elite',text:`Elites are ${Math.round(100*hard.elite-100)}% stronger`},
  {key:'wear',name:'Hard wear',icon:'heart',text:`Every battle costs your ships ${100*hard.wear}% more hull, and ships at rest do not mend`},
  {key:'dear',name:'Dear repairs',icon:'wrench',text:'Repairs and rebuilding cost twice as much'},
  {key:'few',name:'Slim pickings',icon:'loadouts',text:'One ship and one module less to choose from'},
  {key:'holes',name:'Black holes',icon:'gravity',text:'Every elite and boss carries a black hole'}
];
export const levels=dangers.length;
export const dangerOf=g=>g?.danger??0;
export const faces=(g,key)=>dangers.findIndex(d=>d.key===key)<dangerOf(g);
export const admiralOf=g=>typeof g?.admiral==='string'&&Object.hasOwn(admirals,g.admiral)?g.admiral:'home';
// ---- what has been won ----------------------------------------------------
// records.beat has the highest danger at which each admiral has beaten a boss, and
// records.won the highest at which they have won the war. All that is unlocked
// follows from them. records.open is what was open before the war had an end,
// when any boss opened the next level: nobody loses what they had.
const at=(o,who)=>o?.[who]??-1,most=o=>Math.max(-1,...Object.keys(admirals).map(k=>at(o,k)));
export const wonAt=(rec,who)=>at(rec?.won,who);
export const openTo=rec=>Math.min(levels,Math.max(rec?.open??0,most(rec?.won)+1));
export const free=(rec,who)=>({boss:()=>most(rec?.beat)>=0,war:()=>most(rec?.won)>=0||(rec?.open??0)>1})[admirals[who].after]?.()??true;
// A boss has fallen, and with the last one the war is won. Gives what that opened,
// for the screen that tells of it.
export function bossFell(g,war=false){
  const rec=g.records,who=admiralOf(g),level=dangerOf(g),was=openTo(rec),had=Object.keys(admirals).filter(k=>free(rec,k));
  for(const key of war?['beat','won']:['beat'])if(level>at(rec[key],who))(rec[key]??={})[who]=level;
  return {level:openTo(rec)>was?openTo(rec):null,admirals:Object.keys(admirals).filter(k=>free(rec,k)&&!had.includes(k))};
}

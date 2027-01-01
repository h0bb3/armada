import {looks,refit} from './cards.js';

// Ships in the interface are the real models, drawn small. This gives the
// place for one, as HTML. dock.js finds every such place that can be seen and
// keeps it drawn, so whoever writes the HTML has nothing more to do.
//   view  'top' lies as on the board, own ships with the bow up and the enemy's
//         with the bow down. 'card' is seen from the side and turns all the way.
//   hurt  the share of its hull that is gone, and id which ship: no two are torn
//         open in the same places. lost is one that fell, blown apart.
//   level how good it is: from some levels on it has been refitted
//   load  which of its fleet's freighters it is
//   light the colour of the fleet, which the engines and lamps have too
const lights=['#86c6f4','#ff9b60','#b58cff'];
export const tint=l=>{lights[0]=l;};
// Two ships that are hurt nearly alike share one drawing.
const steps=20;
export function vessel(kind,{side=0,family=0,light=lights[family],hurt=0,lost=false,view='top',cls='',big=1,id=0,level=1,load=0}={}){
  const wing=kind==='fighters'||kind==='bombers',[w,h]=view==='card'?[92,80]:wing?[96,72]:[100,100];
  return `<canvas class="vessel ${cls}" width="${w}" height="${h}" data-kind="${kind}" data-side="${side}" data-family="${family}" data-light="${light}" data-hurt="${wing?0:lost?'lost':Math.round((hurt||0)*steps)/steps}" data-nr="${(id||0)%looks}"${load?` data-load="${load}"`:''} data-refit="${wing?0:refit(level)}" data-view="${view}"${big===1?'':` data-big="${big}" style="--big:${big}"`} aria-hidden="true"></canvas>`;
}
// How much hull is left, on a card or under a ship. Nothing while it is whole.
export const hullLeft=c=>Math.round(100*(1-(c?.hurt??0)));
export const plate=c=>{const n=hullLeft(c);return n<100?`<span class="plate" data-mood="${n<45?'low':n<75?'mid':'high'}" style="--p:${n}%"><i></i><b>${n}%</b></span>`:'';};

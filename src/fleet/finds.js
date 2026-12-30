import {cards} from './cards.js';
import {doctrines} from './combos.js';
import {bosses} from './bosses.js';
import {sectors} from './career.js';
import * as tree from './tree.js';

// What the wars open. Every boss gives something the first time it falls, on any
// danger, and every danger the first time the war is won there. Nothing that was
// in the game before this list came is on it, so nobody has lost anything.
//   records.felled  how many times each boss has fallen
//   records.won     the highest danger the war was won on (admirals.js)
export const hues=[
  {key:'jade',name:'Jade lights',light:'#6fe6b4'},{key:'rose',name:'Rose lights',light:'#ff9fd2'},{key:'lime',name:'Lime lights',light:'#c9ef6c'},{key:'violet',name:'Violet lights',light:'#b9a4ff'},
  {key:'ivory',name:'Ivory lights',light:'#f3ead2'},{key:'sea',name:'Deep sea lights',light:'#5aa2ff'},{key:'snow',name:'Snow lights',light:'#ffffff'},{key:'gold',name:'Golden lights',light:'#ffd45c'}
];
// These come from a boss, and the ones above from the dangers.
const trophies=[{key:'steel',name:'Steel lights',light:'#a9bccf',boss:'regent'},{key:'pearl',name:'Pearl lights',light:'#ffe6f4',boss:'sovereign'}];
export const finds=[
  {key:'plating',type:'card',boss:'hammer'},{key:'vortex',type:'card',boss:'eclipse'},{key:'hold',type:'doctrine',boss:'warden'},
  {key:'carrier',type:'card',boss:'leviathan'},{key:'quarter',type:'doctrine',boss:'executioner'},{key:'shard',type:'card',boss:'devourer'},
  {key:'charts',type:'doctrine',boss:'harvester'},{key:'frontier',type:'doctrine',boss:'mirage'},...trophies.map(h=>({key:h.key,type:'hue',boss:h.boss})),
  {key:'raider',type:'doctrine',danger:1},{key:'heavy',type:'doctrine',danger:2},...hues.map((h,i)=>({key:h.key,type:'hue',danger:3+i}))
];
hues.unshift(...trophies);
const by=new Map(finds.map(f=>[f.key,f]));
const topWon=rec=>Math.max(-1,...Object.values(rec?.won??{}));
const has=(rec,f)=>f.boss?rec?.felled?.[f.boss]>0:topWon(rec)>=f.danger;
// True for everything that is neither on the list nor in the tech tree.
// rec.all: in a daily run everything on the list is there, for everybody the same
// (daily.js), and nothing of the tree.
export const found=(rec,key)=>{if(tree.nodeOf(key))return tree.opened(rec,key);const f=by.get(key);return !f||rec?.all===true||has(rec,f);};
export const nameOf=f=>f.type==='card'?cards[f.key].name:f.type==='doctrine'?doctrines[f.key].name:hues.find(h=>h.key===f.key).name;
export const bossName=key=>sectors[bosses.findIndex(b=>b.key===key)].boss;
export const needs=f=>f.boss?`Beat ${bossName(f.boss)}`:`Win the war on Danger ${f.danger}`;
export const needOf=key=>tree.nodeOf(key)?'Tech tree':by.has(key)?needs(by.get(key)):'';
export const givenBy=boss=>finds.find(f=>f.boss===boss);
export const givenAt=danger=>finds.find(f=>f.danger===danger);
export const tally=rec=>[finds.filter(f=>has(rec,f)).length,finds.length];
// A boss has fallen: it is counted, and what that and the war opened comes back.
// The danger of the war has to be in the records already.
export function fell(rec,boss,before){
  const had=finds.filter(f=>has(before,f)).map(f=>f.key);if(boss)(rec.felled??={})[boss]=(rec.felled[boss]??0)+1;
  return finds.filter(f=>has(rec,f)&&!had.includes(f.key)).map(f=>f.key);
}
// The lights of the fleet, once there is a choice.
export const plainLight='#86c6f4';
export const lightOf=rec=>{const h=hues.find(h=>h.key===rec?.light);return h&&found(rec,h.key)?h.light:plainLight;};
// Whatever a saved game says, only what is there can be in it.
export function tidy(rec){
  if('felled' in rec&&(!rec.felled||typeof rec.felled!=='object'||Array.isArray(rec.felled)))delete rec.felled;
  if(rec.felled)rec.felled=Object.fromEntries(Object.entries(rec.felled).filter(([k,n])=>bosses.some(b=>b.key===k)&&Number.isInteger(n)&&n>0));
  tree.tidy(rec);
  if('light' in rec&&lightOf(rec)===plainLight)delete rec.light;
}

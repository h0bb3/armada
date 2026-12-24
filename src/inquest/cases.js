import {random} from '../world.js';

// Cases whose answers have been checked by hand against the engine's own
// record. test/inquest.test.js fails if the battle no longer bears them out.
export const cases={
  1:{
    seed:'4-038d',still:162,
    names:{22:'Lark',9:'Halberd',186:'Briar',177:'Matriarch'},
    victim:22,shard:18,open:[5.75,.24],
    // The ship flies, and is lost.
    loss:{from:117.4,to:124.6,view:[1.2,.2],zoom:.62},
    // subject: whose wreck to ask, part: the piece that remembers it, answer: the
    // hull to point at, shard: the piece of it that did it, at: the moment that
    // settles it. from, to, speed: the slow motion around it. Nothing else may hit
    // the ship in that time, or the player has two answers to choose from. show: where that
    // stops when the answer is found. view: a side from which it can be seen
    // (yaw, pitch), zoom: how much closer to stand on a narrow screen, lean: how far to look from the ship towards the answer, over: put
    // the name above the ship, because the answer comes from below, lit: draw
    // the edges of the answer faintly.
    steps:[
      {key:'broke',subject:22,part:0,answer:9,shard:18,at:121.67,from:121.29,to:122.35,speed:.19,show:121.6,view:[4.4,.26],zoom:.62,over:true,lit:true},
      {key:'tore',subject:9,part:18,answer:186,at:104.43,from:103.2,to:105,speed:.36,show:104.34,view:[2.4,.8],zoom:.8,lean:.35},
      {key:'helm',subject:9,part:18,answer:177,at:94.93,from:94,to:95.1,speed:.26,show:94.7,view:[6.2,.24]}
    ],
    // The verdict: what to show, how fast, and from where.
    film:[
      {key:'shot',from:92.7,to:95.7,speed:.8,names:[9,177]},
      {key:'crash',from:101.6,to:105.6,speed:.8,names:[9,186]},
      {key:'drift',from:105.6,to:120.4,speed:5,names:[]},
      {key:'end',from:120.4,to:125,speed:.75,names:[22]}
    ]
  }
};

const words=('Anvil Arrow Aster Bastion Beacon Bellwether Bittern Bright Water Candle Cinder Clarion Cold Harbour Cormorant Crow Curlew '+
  'Daybreak Dogged Dunlin Ember Errant Falchion Far Shore Fathom Fieldfare First Light Flint Gannet Glaive Good Hope Grindstone Harrow Hawthorn '+
  'Heron Hollow Hundredfold Ibis Iron Hour Jackdaw Kestrel Kingfisher Lantern Last Word Linnet Lodestar Long Winter Magpie Marrow Mattock Merlin '+
  'Nightjar Oath Osprey Petrel Pike Plover Quarrel Rampart Redwing Resolve Rook Sable Sandpiper Scythe Shrike Sickle Siskin Skylark '+
  'Slow Tide Snipe Sparrow Spindle Steadfast Stonechat Swift Talon Tern Thistle Thresher Tinder Undaunted Vesper Wagtail Warden Whetstone Whimbrel Wren').split(' ');
// Two-word names were split by the line above. Join them again.
const pairs=new Set(['Bright','Cold','Far','First','Good','Iron','Last','Long','Slow']);
const list=words.reduce((out,x)=>{
  if(pairs.has(out.at(-1)))out[out.length-1]+=' '+x;else out.push(x);
  return out;
},[]);
export function christen(w,given={}){
  const r=random(w.seed+'/christening'),free=list.filter(n=>!Object.values(given).includes(n)),names=new Map();
  for(const u of w.ships)names.set(u,given[u.id]??free.splice(Math.floor(r()*free.length),1)[0]);
  return names;
}

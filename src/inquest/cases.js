import {random} from '../world.js';

// Cases whose answers have been checked by hand against the engine's own
// record. test/inquest.test.js fails if the battle no longer bears them out.
export const cases={
  1:{
    seed:'4-038d',still:162,limit:180,fine:15,
    names:{22:'Lark',9:'Halberd',186:'Briar',177:'Matriarch'},
    victim:22,shard:18,open:[5.75,.24],
    // subject: whose wreck to ask, answer: the hull to point at, at: the moment
    // that settles it, view: a side from which that moment can be seen (yaw,
    // pitch), part: the piece to look at first in the
    // field, shard: the piece of the answer that did it. The camera drifts there until the player turns it.
    steps:[
      {key:'broke',subject:22,answer:9,shard:18,at:121.67,view:[4.4,.26]},
      {key:'tore',subject:9,answer:186,at:104.43,part:18,view:[5.24,.3]},
      {key:'helm',subject:9,answer:177,at:94.93,view:[6.2,.24]}
    ],
    // The verdict: what to show, how fast, and from where.
    film:[
      {key:'shot',from:92.7,to:95.7,speed:.8},
      {key:'crash',from:101.6,to:105.6,speed:.8},
      {key:'drift',from:105.6,to:120.4,speed:5},
      {key:'end',from:120.4,to:125,speed:.75}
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

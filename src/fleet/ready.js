import {fight,dice} from './combat.js';

// How ready the deck is for the boss of the act: how strong a boss it beats
// every other time, next to the one that waits. It grows from the first turn,
// long before the win chance is anything but 0 %, so it can be steered by. No
// pictures here, and nothing of the game: a worker counts it (odds.js).
//   hands  some hands of the deck, as Auto would play them
//   foes   the same boss at rising strength, and what each is of the real one
export const sure=.5,each=5;
export const scale=Array.from({length:33},(_,i)=>.2+i*.05);
export function readiness(hands,foes){
  const known=new Map(),rate=i=>{
    if(!known.has(i)){let n=0;hands.forEach((a,h)=>{for(let k=0;k<each;k++)n+=fight(a,foes[i],{rng:dice(1+h*each+k)}).winner===0;});known.set(i,n/(hands.length*each));}
    return known.get(i);
  };
  let lo=0,hi=foes.length-1;
  if(rate(lo)<sure)return scale[lo]*rate(lo)/sure;
  if(rate(hi)>=sure)return scale[hi];
  while(hi-lo>1){const m=lo+hi>>1;if(rate(m)>=sure)lo=m;else hi=m;}
  // Between the two, so that a small upgrade shows as well.
  const a=rate(lo),b=rate(hi);return scale[lo]+(scale[hi]-scale[lo])*(a-sure)/Math.max(1e-9,a-b);
}

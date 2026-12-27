import {timeEnd} from './world.js';
import {clampLoop,formatLoopSec,readLoop} from './loop.js';

export {readLoop};

// URLSearchParams replaces unpaired surrogates. Keep the 64 UTF-16 unit
// limit, but never start a world with a seed its own link cannot represent.
export function readSeed(params){
  return params.get('seed')?.slice(0,64).replace(/[\uD800-\uDBFF]$/,'');
}

export function readTime(params){
  const raw=params.get('t');
  return /^\d+(?:\.\d+)?$/.test(raw)&&+raw<timeEnd?+raw:null;
}

// Rounding the last frame up to the battle's end would open the next one.
export function linkTenths(time,end=timeEnd){
  return Math.min(Math.round(time*10),Math.ceil(end*10)-1);
}

// The moment to come back to in a battle that is left: the tenth on the
// clock, but never in the fade at the end.
export function leftAt(time,end=timeEnd){
  return linkTenths(Math.min(time,end-2.2),end)/10;
}

// Visiting a seed again from Battles creates another history entry with
// its own time. Only the current address can be changed when navigating.
// An embedded page may lack storage: then the address has to do.
const momentKey=(place,seed)=>'armada.moment.'+place+' '+seed;
export function keepMoment(place,seed,time){try{sessionStorage.setItem(momentKey(place,seed),time);}catch{}}
export function keptMoment(place,seed){
  try{return readTime(new URLSearchParams({t:sessionStorage.getItem(momentKey(place,seed))}));}catch{return null;}
}

export function battleLink(href,seed,time,end,loop){
  const url=new URL(href),look=url.searchParams.get('look');
  url.search='';url.hash='';
  url.searchParams.set('seed',seed);
  if(time!=null)url.searchParams.set('t',(linkTenths(time,end)/10).toFixed(1));
  else if(look==='classic')url.searchParams.set('look',look);
  const range=loop&&loop.a!=null&&loop.b!=null?clampLoop(loop,end??timeEnd):null;
  if(range){
    url.searchParams.set('a',formatLoopSec(range.a));
    url.searchParams.set('b',formatLoopSec(range.b));
  }
  return url.href;
}

export function shotName(seed,time,end){
  const tag=String(seed??'').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-+|-+$/g,'')||'battle';
  return `armada-${tag}-${(linkTenths(time,end)/10).toFixed(1)}s.png`;
}

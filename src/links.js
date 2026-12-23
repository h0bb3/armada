import {timeEnd} from './world.js';

// URLSearchParams replaces unpaired surrogates. Keep the 64 UTF-16 unit
// limit, but never start a world with a seed its own link cannot represent.
export function readSeed(params){
  return params.get('seed')?.slice(0,64).replace(/[\uD800-\uDBFF]$/,'');
}

export function readTime(params){
  const raw=params.get('t');
  return /^\d+(?:\.\d+)?$/.test(raw)&&+raw<timeEnd?+raw:null;
}

// Rounding the last frame up to timeEnd would open the next battle.
export function linkTenths(time){
  return Math.min(Math.round(time*10),timeEnd*10-1);
}

export function battleLink(href,seed,time){
  const url=new URL(href),look=url.searchParams.get('look');
  url.search='';url.hash='';
  url.searchParams.set('seed',seed);
  if(time!=null)url.searchParams.set('t',(linkTenths(time)/10).toFixed(1));
  else if(look==='classic')url.searchParams.set('look',look);
  return url.href;
}

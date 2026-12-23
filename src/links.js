// URLSearchParams replaces unpaired surrogates. Keep the 64 UTF-16 unit
// limit, but never start a world with a seed its own link cannot represent.
export function readSeed(params){
  return params.get('seed')?.slice(0,64).replace(/[\uD800-\uDBFF]$/,'');
}

export function battleLink(href,seed){
  const url=new URL(href),look=url.searchParams.get('look');
  url.search='';url.hash='';
  url.searchParams.set('seed',seed);
  if(look==='classic')url.searchParams.set('look',look);
  return url.href;
}

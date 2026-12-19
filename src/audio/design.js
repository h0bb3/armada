// The first round carries the recoil. Subsequent tracers get a much
// shorter report so each barrel is audible inside a rolling broadside.
export function effect(cue){
  const {kind,unit:u,e,i,field}=cue;
  switch(kind){
    case 'shot': {
      const power=e.featured?.92:e.kill||e.kind==='gravity'?.88:e.cover||e.system?.72:
        e.kind==='bolt'?.21:u.rank>=3?.55:.39;
      if(i&&e.kind!=='missile')return [e.kind,power*.31,.11];
      if(e.kind==='bolt')return ['bolt',power,.24];
      if(e.kind==='lance')return ['lance',power,e.end-e.t];
      if(e.kind==='missile')return ['missile',power*(i?.54:1),.54];
      return [e.kind,power,e.featured||e.kill||e.kind==='gravity'?1.65:.68];
    }
    case 'hit':
      if(e.kind==='missile'||e.kind==='gravity')return ['torpedo',i?.25:.52,i?.45:1.04];
      if(e.kind==='flak')return ['rack',.32,.46];
      return [['plasma','lance','ion','bolt'].includes(e.kind)?'scorch':'armor',
        e.system||e.kill||e.featured?.59:e.gun.rank?.36:.14,e.gun.rank?.51:.2];
    case 'burst':return ['fighter',.24,.49];
    case 'shield':return ['shield',e.cover?.83:e.gun.rank?.47:.17,e.cover?.65:.35];
    case 'collapse':return ['collapse',.87];
    case 'failure':return [cue.system==='drive'?'drive':'failure',.92];
    case 'blast':
      if(u.breakup.core)return ['reactor',1.09];
      return u.rank===4?['flagship',1.36]:['blast',.58+.14*u.rank];
    case 'well':return ['well',field.weapon?1.06:.84,field.weapon?3.05:1.72];
    case 'implode':return ['implode',1.25];
    case 'intake':return ['intake',.83,u.arrive];
    case 'crossing':return ['pass',.76];
    case 'warp':return u.rank===4?['warp',1.18]:['escort',.25,.48];
    case 'exit':return ['exit',u.rank===4?.96:.29,u.rank===4?1.32:.49];
    case 'pass':return cue.shot?['whiz',.4,.32]:['pass',.64];
    case 'collision':return ['collision',.59];
    case 'fighter':return ['fighter',.44,.75];
    case 'rack':return ['rack',.46,.65];
    case 'battery':return ['battery',.38,.46];
    case 'rim':return ['tear',.23,.38];
    case 'tear':return ['tear',.095,.2];
    default:throw Error('Missing sound for '+kind);
  }
}

// The first round carries the recoil. Subsequent tracers get a much
// shorter report so each barrel is audible inside a rolling broadside.
// Fixed heavy weapons. Three strikes in close succession share headroom.
const arsenal={
  charge:{driver:['drivercharge',.62,1.7],arc:['arccharge',.36,.62],vortex:['vortexcharge',.5,1.05],prism:['prismcharge',.44,1.35]},
  shot:{driver:['driver',1.12],arc:['arcbolt',.78],vortex:['vortex',.74],swarm:['swarm',.6],prism:['prism',.74],shard:['shard',.72]},
  hit:{driver:['driverhit',.88],arc:['archop',.44],vortex:['vortexhit',.92],prism:['prismhit',.86],shard:['shardhit',.82]}
};
// Explosions are dealt like cards: every take of a pool is heard before one
// returns. battleEvents deals them in playback order.
const takes=(name,n)=>Array.from({length:n},(_,i)=>name+i);
export const pools={destroyer:takes('destroyer',4),cruiser:takes('cruiser',3),battleship:takes('battleship',2),
  chain:takes('chain',6),warhead:takes('warhead',3),pop:takes('pop',7),ram:takes('ram',2)};
export function poolOf({kind,unit:u,e}){
  switch(kind){
    case 'blast':return u.breakup.core?null:[,'destroyer','cruiser','battleship'][u.rank];
    case 'shock':return 'cruiser';
    case 'ram':case 'crunch':return 'ram';
    case 'front':case 'rack':case 'tear':case 'aftershock':case 'rim':return 'chain';
    case 'hit':return e.kind==='missile'||e.kind==='gravity'?'warhead':['flak','swarm'].includes(e.kind)?'pop':null;
    case 'burst':case 'drone':case 'fighter':case 'vent':case 'fireball':return 'pop';
  }
}
export function effect(cue){
  const {kind,unit:u,e,i,field}=cue,take=cue.take??pools[poolOf(cue)]?.[0];
  const heavy=arsenal[kind]?.[e?.kind];
  if(kind==='hit'&&e.kind==='swarm')return [take,.32,.5];
  if(heavy)return kind==='shot'&&['swarm','vortex','prism'].includes(e.kind)?[...heavy,e.end-e.t]:heavy;
  switch(kind){
    case 'shot': {
      const power=e.featured?.92:e.kill||e.kind==='gravity'?.88:e.cover||e.system?.72:
        e.kind==='bolt'?.28:u.rank>=3?.55:u.rank?.39:.46;
      if(e.kind==='bolt'){
        if(i)return ['needle',power*.54,.116];
        return [u.f?.family?'bolt2':'bolt',power*1.17,.23];
      }
      if(i&&e.kind==='cannon')return ['repeat',power*.38,.134];
      if(e.kind==='lance')return ['lance',power*.42,e.end-e.t];
      if(e.kind==='missile')return ['missile',power*(i?.54:1.15),i?.42:.86];
      return [e.kind,power,e.featured||e.kill||e.kind==='gravity'?1.65:.68];
    }
    case 'hit':
      if(e.kind==='missile'||e.kind==='gravity')return [take,i?.3:.6,i?.6:1.08];
      if(e.kind==='rail')return ['railstrike',e.cover||e.kill?.66:.43,.65];
      if(e.kind==='lance')return ['arc',e.kill?.42:.24,.47];
      if(e.kind==='flak')return [take,.34,.5];
      return [['plasma','ion','bolt'].includes(e.kind)?'scorch':'armor',
        e.system||e.kill||e.featured?.59:e.gun.rank?.36:.14,e.gun.rank?.51:.2];
    case 'burst':return [take,.28,.55];
    case 'shield':return ['shield',e.cover?.83:e.gun.rank?.47:.17,e.cover?.65:.35];
    // Around eighty large fields fail in a battle. Only one the story is
    // about, or the flagship's, may stand out from the guns.
    case 'collapse':return u.rank>1?['shatter',e?.system||e?.featured?.5:.28+.035*u.rank]:['collapse',.4,.8];
    case 'reboot':return ['reboot',.1+.035*u.rank];
    case 'strafe':return ['needle',.17,.116];
    case 'embed':return ['embed',.3];
    case 'splinter':return ['splinter',.4];
    // The jets are felt more than heard, except on the largest hulls.
    case 'rcs':return ['rcs',.1+.05*u.rank];
    case 'drone':return [take,.27,.55];
    case 'failure':return [cue.system==='drive'?'drive':'failure',.92];
    case 'blast':
      if(u.breakup.core)return ['coreburst',1.16,1.98];
      return u.rank===4?['flagship',1.42]:[take,.7+.15*u.rank];
    case 'well':return field.weapon?['well',1.06]:['corewell',.99];
    case 'implode':return [field.weapon?'implode':'singularity',1.53];
    case 'intake':return ['intake',.83,u.arrive];
    case 'crossing':return ['pass',.76];
    case 'warp':
      if(u.rank===4)return ['warp',1.18];
      // Keep the leading crack of every escort. Shorten the tails and
      // share headroom inside each wave without delaying any arrivals.
      return ['escort',(.48+.09*u.rank)/Math.sqrt(1+.36*(cue.neighbours-1)),.19+.045*u.rank];
    case 'exit':return ['exit',u.rank===4?.96:.29,u.rank===4?1.32:.49];
    case 'thrust':return ['thrust',u.k?.17:.37,u.k?.54:1.31];
    case 'pass': {
      if(!cue.shot)return u.rank?['cruiser',.93]:['pass',.78];
      const weapon=cue.shot.e?.kind;
      if(weapon==='missile'||weapon==='gravity')return ['rocketpass',.74];
      if(weapon==='rail'||weapon==='cannon')return ['slug',.53,.31];
      return ['whiz',.44,.32];
    }
    case 'collision':return ['collision',.59];
    case 'ram':return [take,e.scrape?.3+.4*e.power:1.02,e.scrape?1.5:3.2];
    case 'crunch':return [take,.14+.42*cue.crash.power,.9+cue.crash.power*1.4];
    case 'buffet':return ['armor',.2+.4*e.power,.5];
    case 'fighter':return [take,.62,.6];
    case 'front':return [take,.4,.8];
    case 'shock':return [take,.9,1.6];
    case 'rack':return [take,.66,1.2];
    case 'battery':return ['battery',.58,.66];
    case 'rim':return [take,.34,.7];
    case 'tear':return [take,.52,1];
    case 'vent':return [take,.36,.5];
    case 'aftershock':return [take,.64,1.2];
    case 'fireball':return [take,.17*cue.shard.power,.4];
    default:throw Error('Missing sound for '+kind);
  }
}

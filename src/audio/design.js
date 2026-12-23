// The first round carries the recoil. Subsequent tracers get a much
// shorter report so each barrel is audible inside a rolling broadside.
// Fixed heavy weapons. Three strikes in close succession share headroom.
const arsenal={
  charge:{driver:['drivercharge',.62,1.7],arc:['arccharge',.36,.62],vortex:['vortexcharge',.5,1.05],prism:['prismcharge',.44,1.35]},
  shot:{driver:['driver',1.12],arc:['arcbolt',.78],vortex:['vortex',.74],swarm:['swarm',.6],prism:['prism',.74],shard:['shard',.72]},
  hit:{driver:['driverhit',.88],arc:['archop',.44],vortex:['vortexhit',.92],swarm:['rack',.3,.46],prism:['prismhit',.86],shard:['shardhit',.82]}
};
export function effect(cue){
  const {kind,unit:u,e,i,field}=cue;
  const heavy=arsenal[kind]?.[e?.kind];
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
      if(e.kind==='missile'||e.kind==='gravity')return ['torpedo',i?.25:.52,i?.45:1.04];
      if(e.kind==='rail')return ['railstrike',e.cover||e.kill?.66:.43,.65];
      if(e.kind==='lance')return ['arc',e.kill?.42:.24,.47];
      if(e.kind==='flak')return ['rack',.32,.46];
      return [['plasma','ion','bolt'].includes(e.kind)?'scorch':'armor',
        e.system||e.kill||e.featured?.59:e.gun.rank?.36:.14,e.gun.rank?.51:.2];
    case 'burst':return ['fighter',.24,.49];
    case 'shield':return ['shield',e.cover?.83:e.gun.rank?.47:.17,e.cover?.65:.35];
    // Large fields break up plate by plate, over the original pressure hit.
    case 'collapse':return u.rank>1?['shatter',.66+.09*u.rank]:['collapse',.62];
    case 'reboot':return ['reboot',.1+.035*u.rank];
    case 'strafe':return ['needle',.17,.116];
    case 'embed':return ['embed',.3];
    case 'splinter':return ['splinter',.4];
    // The jets are felt more than heard, except on the largest hulls.
    case 'rcs':return ['rcs',.1+.05*u.rank];
    case 'drone':return ['fighter',.24,.5];
    case 'failure':return [cue.system==='drive'?'drive':'failure',.92];
    case 'blast':
      if(u.breakup.core)return ['reactor',1.12,1.98];
      if(u.rank===3)return ['battlecruiser',1.04];
      return u.rank===4?['flagship',1.36]:['blast',.58+.14*u.rank];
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
    case 'fighter':return ['fighter',.56,.78];
    case 'front':return ['blast',.48,.58];
    case 'shock':return ['battlecruiser',.76,.98];
    case 'rack':return [['rack','torpedo','blast'][cue.variant],.78,.82];
    case 'battery':return ['battery',.58,.66];
    case 'rim':return [['tear','battery','rack'][cue.variant],.46,.52];
    case 'tear':return [['tear','torpedo','blast'][cue.variant],.66,.74];
    case 'vent':return [['fighter','rack','tear'][cue.variant],.36,.42];
    case 'aftershock':return [['torpedo','blast','battlecruiser'][cue.variant],.82,.92];
    case 'fireball':return [['rack','fighter','battery'][cue.variant],.16*cue.shard.power,.26];
    default:throw Error('Missing sound for '+kind);
  }
}

import * as T from 'three';
import {vec,random} from '../world.js';

// What there is in the sky of a battle. A sector has two worlds, a star and
// gases of its own, and that is all that has to be baked. Every fleet waits in
// front of them at another place: another world up close, other moons, a comet,
// a belt of rocks. Nothing here costs a new texture.
//   gas    bands that stream past each other, or a globe with land and clouds
//   colours air, ground, and clouds, as in sky.js. hot is what glows in the ground
//   phase  how much of its lit side is turned this way. A world that fills the
//          picture shows mostly its night, so that the ships stand out against it
//   air    how thick the air at the edge is, ring how dense its rings are
//   cities, storm, aurora, corona   what can be seen on and round its dark side
const systems={
  shallows2:{gas:[0x12386a,0x3a2c5e,0x7f86c4],star:[.9,.91,1.0],
    worlds:[{gas:1,air:0x8bc1ed,ground:0x35568f,cloud:0xc9def0,ring:.9,storm:.25},
      {air:0x58a8e8,ground:0x14406e,land:0x6d6a52,cloud:0xd5e4ee,cities:1}],
    extras:['comet','moons','belt']},
  ember1:{gas:[0x632923,0x542a35,0xf29954],star:[1.1,.87,.7],
    worlds:[{air:0xdf6025,ground:0x231412,land:0x3a2018,cloud:0x543b32,hot:0xff5a16,clouds:.45},
      {gas:1,air:0xe5a066,ground:0x7c4128,cloud:0xf0cfa2,ring:.75,storm:.2}],
    extras:['belt','moons','comet']},
  jade:{gas:[0x164653,0x24656e,0x89b89e],star:[1.02,.9,.82],
    worlds:[{gas:1,air:0x52cfcd,ground:0x125561,cloud:0xd0e9ce,ring:.32,storm:1},
      {air:0x6fd9b0,ground:0x0d4a4c,land:0x46683a,cloud:0xdcebdc,cities:.7}],
    extras:['comet','moons','belt']},
  violet3:{gas:[0x33306e,0x4c2468,0xa786e0],star:[.93,.9,1.0],deep:1.5,
    worlds:[{gas:1,air:0xa08bf0,ground:0x46357c,cloud:0xd9c8f4,ring:.8,storm:.5},
      {air:0x8f7ad0,ground:0x4a4454,land:0x8d8494,cloud:0x9d92b4,clouds:.25,thin:1}],
    extras:['pulsar','moons','comet']},
  pale3:{gas:[0x3c4a63,0x5c3a45,0xc9a08c],star:[.97,.95,.92],
    worlds:[{air:0x7cc7e4,ground:0x1c4a68,land:0x8b8f8a,cloud:0xe4eff2,clouds:1.25,aurora:1},
      {gas:1,air:0xcfe0ec,ground:0x7c8a9c,cloud:0xf2efe6,ring:.5,storm:.15}],
    extras:['comet','belt','moons']},
  blacksun:{gas:[0x33220f,0x1d1410,0xc99a5a],star:[1.08,.93,.74],
    worlds:[{air:0xffb765,ground:0x020202,land:0x020202,cloud:0x020202,clouds:0,corona:1},
      {air:0xc97a45,ground:0x17110f,land:0x33251d,cloud:0x4a3a30,hot:0xff8a2a,clouds:.35,storm:.3}],
    extras:['belt','pulsar','comet']},
  amber7:{gas:[0x4a3313,0x3c2a2e,0xe0b868],star:[1.06,.94,.76],
    worlds:[{gas:1,air:0xf0c878,ground:0x7a5426,cloud:0xf4dfb0,ring:.95,storm:.1},
      {air:0xd9a45a,ground:0x3a2a1c,land:0x7c6238,cloud:0xd8c8a4,clouds:.5}],
    extras:['belt','comet','moons']},
  rose8:{gas:[0x5a2548,0x3a2a5e,0xf0a0c4],star:[1.0,.9,.94],
    worlds:[{air:0xf09ac0,ground:0x4a2440,land:0x8a5a70,cloud:0xf2d4e2,clouds:1.15,aurora:.8},
      {gas:1,air:0xe8a8d0,ground:0x6a3560,cloud:0xf6dcea,ring:.6,storm:.4}],
    extras:['pulsar','comet','moons']},
  iron9:{gas:[0x2f3a34,0x3a342c,0xa8b090],star:[.98,.95,.84],
    worlds:[{air:0xa8b48c,ground:0x2a2c28,land:0x5c584a,cloud:0x8c8c7c,clouds:.4,thin:1,cities:.25},
      {gas:1,air:0xb8c0a0,ground:0x5a6048,cloud:0xdcdcc4,ring:1,storm:.2}],
    extras:['belt','moons','pulsar']},
  throne10:{gas:[0x2c3a5c,0x5a4a2c,0xf4e6c0],star:[1.1,1.04,.92],
    worlds:[{gas:1,air:0xfff0c8,ground:0x8a7a58,cloud:0xfffaec,ring:1,storm:.6},
      {air:0xbcd4f4,ground:0x24364c,land:0xa8a89c,cloud:0xf4f6fa,clouds:.9,aurora:1,cities:.6}],
    extras:['moons','pulsar','comet']}
};
export const seeds=Object.keys(systems);
// Where the near world stands as seen from behind the player's own line, which
// is where a battle is watched from. The middle of that view is 57 degrees down
// on a phone held upright and 25 on a wide screen. size is its radius over its
// distance.
export const spots={
  beside:{down:51,aside:19,size:.26},
  below:{down:80,aside:15,size:.5},
  distant:{down:49,aside:8,size:.115},
  above:{down:28,aside:18,size:.2}
};
const lying={beside:{down:26,aside:25,size:.25},below:{down:59,aside:12,size:.52},distant:{down:21,aside:17,size:.115},above:{down:8,aside:31,size:.18}};
const order=['beside','distant','below','above'];
const rad=Math.PI/180,hex=c=>new T.Color(c);

// spot is which place of the sector it is: 6 the boss, and any other number for
// the fleets on the map (realm.js). It takes 24 before a view comes back.
export function heavens(sky,wide=false){
  const seed=systems[sky.seed]?sky.seed:'shallows2',s=systems[seed],k=sky.spot??6,lap=sky.lap??0,first=seeds.indexOf(seed);
  const r=random([seed,k,lap].join('/')+'/heavens'),shift=k+lap*3;
  // The boss stands before the world that the sector is known for, with more
  // round it than anybody else has.
  const near=k===6?0:(shift+(shift>>2))%2,where=k===6?'beside':order[(shift+first)%4],at=(wide?lying:spots)[where];
  const extra=s.extras[k===6?0:shift%3],side=r()<.5?-1:1;
  const down=(at.down+r.range(-3,3))*rad,aside=side*(at.aside+r.range(-2,2))*rad;
  const main=vec(Math.cos(down)*Math.cos(aside),-Math.sin(down),Math.cos(down)*Math.sin(aside));
  // The other world of the system is what the cameras from the side see.
  const other=vec(r.range(-.16,.3),r.range(.1,.3),-1).normalize();
  const worlds=[near,1-near].map((i,far)=>{
    const d=s.worlds[i],dir=far?other:main,size=far?r.range(.15,.3):at.size*r.range(.92,1.1),vast=!far&&where==='below',small=far?size<.2:where==='distant',lean=r.range(-.5,.5);
    // The axis leans in the picture and towards the eye or away from it, so
    // that neither the bands nor the rings are seen quite edge on.
    const up=vec(0,1,0).addScaledVector(dir,-dir.y).normalize(),nod=(r()<.5?-1:1)*r.range(.28,.5);
    const axis=up.applyAxisAngle(dir,lean).multiplyScalar(Math.cos(nod)).addScaledVector(dir,Math.sin(nod));
    const x=vec().crossVectors(dir,axis).normalize(),z=x.clone().cross(axis);
    // Seconds for a turn. Calm, but it can be seen: a few pixels a second in the
    // middle of the globe.
    const day=(d.gas?r.range(210,280):r.range(300,390))*(vast?1.7:small?.6:1);
    return {i,gas:d.gas??0,at:dir,size,vast,small,phase:vast?r.range(-.4,-.18):far?.74:r.range(.3,.72),axis,tilt:new T.Matrix3().set(x.x,x.y,x.z,axis.x,axis.y,axis.z,z.x,z.y,z.z),
      from:r(),day:day*(r()<.12?-1:1),air:hex(d.air),ground:hex(d.ground),land:hex(d.land??d.ground),cloud:hex(d.cloud),hot:hex(d.hot??0).multiplyScalar(vast?.45:1), // a ground that fills the picture may not outshine the guns
     
      clouds:d.clouds??.85,thin:d.thin??0,ring:d.ring&&!vast?d.ring:0,wide:r.range(1.2,1.7),
      cities:d.cities??0,storm:d.storm??0,aurora:d.aurora??0,corona:d.corona??0};
  });
  // A view that is composed by hand, as the one behind the title: where the worlds and the star stand.
  if(sky.set)[0,1].forEach(i=>{const o=sky.set[i?'other':'near'],n=worlds[i];if(!o)return;
    n.at=vec(...o.at).normalize();Object.assign(n,{size:o.size,phase:o.phase??n.phase,vast:o.size>.4,small:false,ring:o.ring??n.ring});
    const up=vec(0,1,0).addScaledVector(n.at,-n.at.y).normalize();n.axis=up.applyAxisAngle(n.at,o.lean??.3).multiplyScalar(Math.cos(o.nod??.4)).addScaledVector(n.at,Math.sin(o.nod??.4)).normalize();
    const x=vec().crossVectors(n.at,n.axis).normalize(),z=x.clone().cross(n.axis);n.tilt=new T.Matrix3().set(x.x,x.y,x.z,n.axis.x,n.axis.y,n.axis.z,z.x,z.y,z.z);});
  // Moons keep to the plane of the rings, outside them, and never so far out that
  // they pass close by the eye. A wide orbit takes longer.
  const moon=(w,out,radius)=>{
    const u=vec().crossVectors(w.at,w.axis).normalize(),v=u.clone().cross(w.axis).normalize(),far=Math.min(out*w.size,w.vast?.72:.55);
    return {of:w,far,radius:radius*Math.min(w.size,.3),u,v,from:r()*2*Math.PI,pace:Math.max(220,(w.vast?1900:1100)*far)};
  };
  const [m,n]=worlds,small=m.small;
  const moons=[moon(m,r.range(2.1,2.3),r.range(.1,.14)*(small?1.3:.65)),extra==='moons'||k===6?moon(m,small?r.range(2.9,3.4):1.6,r.range(.15,.19)):null,moon(n,r.range(2.2,2.6),r.range(.12,.17))];
  const sun=vec(r.range(.79,.88),r.range(.05,.19),r.range(-.59,-.45)).normalize();
  if(sky.set?.sun)sun.set(...sky.set.sun).normalize();
  const [mist,dust,haze]=s.gas.map(hex);
  // A comet, a pulsar and a belt are seen beside the near world, on its free side.
  const free=(downTo,off)=>{const a=(downTo-(wide?25:0))*rad,b=-side*off*(wide?1.9:1)*rad;return vec(Math.cos(a)*Math.cos(b),-Math.sin(a),Math.cos(a)*Math.sin(b));};
  // The band of gas crosses the view from the player's line (angle).
  return {where,extra,side,worlds,moons,sun,mist,dust,haze,deep:s.deep??1,halo:sky.set?.halo??1,star:new T.Color(...sky.set?.star??s.star),
    angle:random(seed+'/band')()*.7+1.2,offset:vec(...[91,73,63].map(n=>random(seed+'/gas'+n)()*n)),seed:random(seed+'/stars')()*49,
    comet:extra==='comet'?{at:free(41+r.range(-3,3),9),way:vec(r.range(-.3,.1),r.range(-.6,-.3),side).normalize()}:null,
    pulsar:extra==='pulsar'?{at:free(38+r.range(-4,4),8),beat:r.range(5,7)}:null,
    belt:extra==='belt'?band(free(47,2),side*r.range(.25,.6)):null};
}
function band(at,lean){
  const flat=vec().crossVectors(at,vec(0,1,0)).normalize(),up=vec().crossVectors(flat,at),along=flat.multiplyScalar(Math.cos(lean)).addScaledVector(up,Math.sin(lean));
  return {at,along,off:vec().crossVectors(at,along)};
}
// Where a moon is at a time, with the distance to its world as one.
export function orbit(m,t,out){
  const a=m.from+t/m.pace*2*Math.PI;
  return out.copy(m.of.at).addScaledVector(m.u,Math.cos(a)*m.far).addScaledVector(m.v,Math.sin(a)*m.far);
}
// Where a comet is on its way, and how much of it is seen. It is gone when it
// starts over.
export function flown(t){
  const s=(t+30)%240;
  return {along:(s-60)*.0011,light:Math.min(1,s/12,(240-s)/12)};
}
// How far a world has turned, and its clouds, which are a little faster. Both
// come round without a jump, after hours as well.
export const turned=(w,t,pace=1)=>((w.from*pace-t*pace/w.day)%1+1)%1;

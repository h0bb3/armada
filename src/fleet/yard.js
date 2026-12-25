import * as T from 'three';
import {vec,random} from '../world.js';
import {cannon,design,turretKinds} from '../hulls.js';
import {soften,muted} from '../realism.js';
import {attitude} from '../fireControl.js';
import {cards} from './cards.js';
import {lengths} from './stage.js';

// Builds the hulls that dock.js draws, as plain arrays. It runs in a worker
// (berth.js), since a hull takes a tenth of a second and far more on a phone.

// Everything of a ship in one piece: the hull and its guns at rest. mount says
// which gun a corner belongs to, from 1, so that the guns can still turn. What only
// a wreck or a cut shows is left out.
function whole(parts){
  const out={position:[],normal:[],color:[],nozzle:[],mount:[]},p=vec(),n=vec();
  for(const {geo,at,rot,gun=0} of parts){
    const a=geo.attributes,zone=a.zone.array;
    for(let i=0;i<zone.length;i++){
      if(zone[i]<0||zone[i]>31)continue;
      p.fromBufferAttribute(a.position,i);n.fromBufferAttribute(a.normal,i);
      if(at){p.applyQuaternion(rot).add(at);n.applyQuaternion(rot);}
      out.position.push(p.x,p.y,p.z);out.normal.push(n.x,n.y,n.z);
      out.color.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));out.nozzle.push(a.nozzle.getX(i),a.nozzle.getY(i));out.mount.push(gun);
    }
  }
  return {position:new Float32Array(out.position),normal:Int8Array.from(out.normal,v=>Math.round(v*127)),color:new Float32Array(out.color),nozzle:new Float32Array(out.nozzle),mount:Uint8Array.from(out.mount)};
}

// The hulls of the detail view, which stage.js makes from this seed.
const seed='5-dock',r=random(seed),shape=[0,1].map(()=>({sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:r.range(.9,1.25)}));
export function lay({kind,side,family,light}){
  const c=cards[kind],rank=c.rank??0,f={...shape[side],side,sign:1-side*2,family,light,color:muted(new T.Color(light)),ships:[],wings:[]},w={seed};
  const hull=design(w,f,rank,false,kind==='bombers',rank&&'small',!!c.pic),parts=[hull],box=new T.Box3();
  if(rank){
    const guns=turretKinds(f),rest={rot:new T.Quaternion()},made=Object.fromEntries([...new Set(guns)].map(k=>[k,cannon(f,k)]));
    if(family===1)soften(hull.geo,.95);
    hull.mounts.forEach((m,i)=>{
      const at=vec(...m),race=new T.Quaternion(),tube=new T.Quaternion(),gun=made[guns[i]];
      attitude(rest,at,-Math.sign(at.z*at.y)*.12,.105,race,tube);
      parts.push({geo:gun.base.geo,at,rot:race,gun:i+1},{geo:gun.geo,at,rot:tube,gun:i+1});
    });
  }
  for(const solid of hull.solids)box.union(solid.box);
  return {...whole(parts),low:box.min.toArray(),high:box.max.toArray(),engines:hull.engines.map(({x,y,z,size})=>({x,y,z,size})),
    mounts:rank?hull.mounts:[],jets:hull.thrusters.map(({x,y,z,dx,dy,dz})=>({x,y,z,dx,dy,dz})),
    length:rank?lengths[rank]:lengths[0]*(kind==='bombers'?1.38:1)};
}

import * as T from 'three';
import {vec,random} from '../world.js';
import {cannon,design,turretKinds} from '../hulls.js';
import {soften,muted} from '../realism.js';
import {attitude} from '../fireControl.js';
import {cards} from './cards.js';
import {lengths} from './stage.js';
import {bulkheads,zoneAt} from '../fracture.js';

// Builds the hulls that dock.js draws, as plain arrays. It runs in a worker
// (berth.js), since a hull takes a tenth of a second and far more on a phone.

// Everything of a ship in one piece: the hull and its guns at rest. zone says
// which part of the hull a corner belongs to. tear is how a broken edge curls,
// or for a gun its number from 1, so that the guns can still turn. The faces
// inside the hull and the plates that peel off come last, after skin corners:
// only a ship that fell shows them. Before them come the torn plates round the holes
// of one that is damaged, up to scarred.
function whole(parts){
  const out={position:[],normal:[],color:[],nozzle:[],zone:[],tear:[]},p=vec(),n=vec(),ends=[];
  for(const turn of [0,1,2]){for(const {geo,at,rot,gun=0,home=0,end=Infinity,scarred=end} of parts){
    const a=geo.attributes,zone=a.zone.array;
    for(let i=0;i<zone.length;i++){
      if(zone[i]<0||(zone[i]>31||i>=scarred?2:i>=end?1:0)!==turn)continue;
      p.fromBufferAttribute(a.position,i);n.fromBufferAttribute(a.normal,i);
      if(at){p.applyQuaternion(rot).add(at);n.applyQuaternion(rot);}
      out.position.push(p.x,p.y,p.z);out.normal.push(n.x,n.y,n.z);
      out.color.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));out.nozzle.push(a.nozzle.getX(i),a.nozzle.getY(i));
      out.zone.push(gun?home:zone[i]);if(gun)out.tear.push(gun,0,0,0);else out.tear.push(a.tear.getX(i),a.tear.getY(i),a.tear.getZ(i),a.tear.getW(i));
    }
  }ends.push(out.zone.length);}
  return {position:new Float32Array(out.position),normal:Int8Array.from(out.normal,v=>Math.round(v*127)),color:new Float32Array(out.color),nozzle:new Float32Array(out.nozzle),zone:Float32Array.from(out.zone),tear:new Float32Array(out.tear),skin:ends[0],scarred:ends[1]};
}

// The hulls of the detail view, which stage.js makes from this seed. The player's own
// ships have them in battle too, or the holes in one would move between the two.
export const seed='5-dock',r=random(seed),shapes=[0,1].map(()=>({sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:r.range(.9,1.25)}));
export function lay({kind,side,family,light,load}){
  const c=cards[kind],rank=c.rank??0,layout=rank&&bulkheads({family},rank),f={...shapes[side],side,sign:1-side*2,family,light,color:muted(new T.Color(light)),ships:[],wings:[]},w={seed};
  const hull=design(w,f,rank,false,kind==='bombers',rank&&'small',c.pic==='m'||(c.pic??false),load),parts=[{geo:hull.geo,end:hull.solids.at(-1).end,scarred:hull.scarred}],box=new T.Box3();
  if(rank){
    const guns=turretKinds(f),rest={rot:new T.Quaternion()},made=Object.fromEntries([...new Set(guns)].map(k=>[k,cannon(f,k)]));
    if(family===1)soften(hull.geo,.95);
    hull.mounts.forEach((m,i)=>{
      const at=vec(...m),race=new T.Quaternion(),tube=new T.Quaternion(),gun=made[guns[i]];
      attitude(rest,at,-Math.sign(at.z*at.y)*.12,.105,race,tube);
      parts.push({geo:gun.base.geo,at,rot:race,gun:i+1,home:zoneAt(layout,at)},{geo:gun.geo,at,rot:tube,gun:i+1,home:zoneAt(layout,at)});
    });
  }
  for(const solid of hull.solids)box.union(solid.box);
  return {...whole(parts),holes:hull.holes,low:box.min.toArray(),high:box.max.toArray(),engines:hull.engines.map(({x,y,z,size})=>({x,y,z,size})),
    // The broken edges, where strips and scrap hang on a damaged ship.
    edges:Float32Array.from((hull.edges??[]).flatMap(({a,b,id,bit,normal:n})=>[a.x,a.y,a.z,b.x,b.y,b.z,id,bit,n.x,n.y,n.z])),
    mounts:rank?hull.mounts:[],jets:hull.thrusters.map(({x,y,z,dx,dy,dz})=>({x,y,z,dx,dy,dz})),
    length:rank?lengths[rank]:lengths[0]*(kind==='bombers'?1.38:1)};
}

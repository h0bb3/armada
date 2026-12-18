import * as T from 'three';
import {vec,course,fly,clamp,smoothstep,eventIndex} from './world.js';

const ray=new T.Ray(),a=vec(),b=vec(),c=vec(),p=vec(),dest=vec(),pivot=vec(),dir=vec();
const forward=vec(1,0,0),nose=vec(.46,0,0),inv=new T.Quaternion(),aimQ=new T.Quaternion();
export function transform(u,point,out){
  return out.copy(point).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}
function pose(u,t){
  const copy={...u,vel:vec(),pos:vec(),rot:new T.Quaternion()};
  if(u.rank)course(copy,t);else fly(copy,t);
  return copy;
}
// Intersect actual plating in model space. Cache the welded local hit so
// scorch marks and fragments stay on the same panel as the target moves.
function trace(target,source,at,bias,hit){
  const position=target.model.geo.attributes.position;
  ray.origin.subVectors(source,target.pos).applyQuaternion(inv.copy(target.rot).invert()).divideScalar(target.length);
  for(const x of [at,at*.46,-.17]){
    dest.set(x,target.f.family?-.003:.001,bias*.019);
    ray.direction.subVectors(dest,ray.origin).normalize();
    let best=Infinity;
    for(let i=0;i<position.count;i+=3){
      a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1);c.fromBufferAttribute(position,i+2);
      if(!ray.intersectTriangle(a,b,c,false,p))continue;
      const d=p.distanceToSquared(ray.origin);
      if(d<best){
        best=d;hit.local.copy(p);
        T.Triangle.getNormal(a,b,c,hit.normal);
        if(hit.normal.dot(ray.direction)>0)hit.normal.negate();
      }
    }
    if(isFinite(best))return;
  }
  hit.local.copy(dest);hit.normal.copy(ray.direction).negate();
}
function resolve(e){
  const from=pose(e.gun,e.t),target=pose(e.target,e.end);
  const local=vec(),normal=vec(),normalB=vec(),localB=vec();
  let mount=-1,best=-Infinity;
  if(e.gun.rank){
    const toward=dir.subVectors(target.pos,from.pos).normalize().applyQuaternion(inv.copy(from.rot).invert());
    for(const [i,base] of e.gun.model.pivots.entries()){
      const weight=base.y*toward.y*1.6+base.z*toward.z+base.x*toward.x*.22;
      if(weight>best){mount=i;best=weight;}
    }
    mount=e.mount??mount;
    transform(from,e.gun.model.pivots[mount],pivot);
  }else transform(from,nose,pivot);
  if(e.kind==='flak'||e.intercept){
    local.set(0,e.intercept?0:.35,0);normal.set(0,1,0);
  }else trace(target,pivot,e.at,e.bias,{local,normal});
  if(e.kind==='lance')trace(target,pivot,clamp(e.at+e.side*.154,-.33,.33),e.bias,{local:localB,normal:normalB});
  else {localB.copy(local);normalB.copy(normal);}
  const end=e.field?.clone()||transform(target,localB,vec());
  const length=e.gun.length*(from.model?.barrel||.3);
  const launch=pivot.clone().addScaledVector(dir.subVectors(end,pivot).normalize(),length);
  e.hit={local,normal,localB,normalB,end,launch,mount};
}
export function prepareFire(w,t){
  for(const u of w.ships){u.ion=0;u.orders.length=0;u.strikes.length=0;(u.wounds??=[]).length=0;}
  for(let i=eventIndex(w.events,t-24);i<w.events.length;i++){
    const e=w.events[i];
    if(e.t>t+1.6)break;
    if(e.end+18<t||e.gun.die<e.t||e.target.die<e.end)continue;
    if(!e.hit)resolve(e);
    if(e.gun.rank&&e.t-1.6<=t&&t<=e.end+.91)e.gun.orders.push(e);
    if(e.kind==='ion'&&t>=e.end&&t<e.end+3.1)e.target.ion=(t-e.end)*.77+.001;
    if(!e.field&&e.target.rank&&t>=e.end){
      if(t<e.end+7.5)e.target.strikes.push(e);
      if(e.kind!=='ion'&&e.kind!=='bolt'){
        e.heat=Math.exp(-(t-e.end)*.137)*(1-smoothstep(t-e.end,14,18));
        e.target.wounds.unshift(e);
      }
    }
  }
}
export function aimAt(e,t,out){
  if(e.kind!=='lance')return out.copy(e.hit.end);
  const q=smoothstep(t,e.t,e.end);
  return transform(e.target,dir.lerpVectors(e.hit.local,e.hit.localB,q),out);
}
// Trunnions traverse during the 1.4 seconds before a shot. The orientation
// used by the barrel instance also determines the launch point of a beam.
export function layGun(u,index,t,point,rot){
  const m=u.model;
  transform(u,m.pivots[index],point);
  const order=u.orders.find(e=>e.hit.mount===index);
  rot.copy(u.rot);
  if(!order)return;
  aimAt(order,t,dest);
  dir.subVectors(dest,point).normalize();
  aimQ.setFromUnitVectors(forward,dir);
  const step=smoothstep(t,order.t-1.5,order.t-.07)*(1-smoothstep(t,order.end+.12,order.end+.9));
  rot.slerp(aimQ,step);
  if(t>order.t&&order.kind!=='lance'){
    const dt=t-order.t;
    const recoil=.014*u.length*Math.min(1,dt*34)*Math.exp(-dt*6.2);
    point.addScaledVector(dir,-recoil);
  }
}
export function muzzle(e,t,out){
  const u=e.gun;
  if(!u.rank)return transform(u,nose,out);
  layGun(u,e.hit.mount,t,out,inv);
  return out.addScaledVector(dir.copy(forward).applyQuaternion(inv),u.model.barrel*u.length);
}

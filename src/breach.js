import {Vector3,Quaternion,MathUtils,SphereGeometry} from 'three';
import {zoneAt} from './fracture.js';

const v=(x,y,z)=>new Vector3(x,y,z);
const {smoothstep}=MathUtils;
export const openingTime=.86;
export function breach(ship,time,weapon,opts={}){
  // A glancing hit leaves the far gallery intact. A hit on the centreline
  // of a doomed ship severs the entire keel without changing the victor.
  const split=opts.split!==undefined?Boolean(opts.split):(weapon&&Number.isFinite(ship.die));
  const center=opts.center?opts.center.clone():(weapon?(split?v(.204,.006,0):v(.204,.038,.123)):v(-.19,0,0));
  const radius=opts.radius??(split?.181:weapon?.174:.165);
  const tumble=(opts.axis?opts.axis.clone():v(.56,.82,-.48)).normalize();
  const drift=opts.drift?opts.drift.clone():v(.009,.018,.011);
  return {center,time,radius,axis:tumble,drift,
    bow:split?{pos:v(),rot:new Quaternion(),length:ship.length}:null};
}
export function cutRadius(cut,t){
  return cut.radius*smoothstep(t-cut.time,0,openingTime);
}
export function removed(u,p,t){
  const cut=u.breach;
  return !!cut&&t>cut.time&&(p.distanceToSquared(cut.center)<cutRadius(cut,t)**2||
    (cut.bow&&t>=cut.time+openingTime&&p.x>cut.center.x)||!!looseAt(u,p,t));
}
// Plating that the cut left without a hold drifts away in the frame that the
// ship had then. See pieces.js.
export const looseAt=(u,p,t)=>u.loose&&t>=u.loose.from?u.loose.host[u.loose.at(p)]:null;
export function moveLoose(l,t){
  const dt=Math.max(0,t-l.from),run=dt-.9*(1-Math.exp(-dt/.9));
  l.pos.copy(l.base).addScaledVector(l.vel,dt);
  for(const g of l.list){
    g.q.setFromAxisAngle(g.axis,g.spin*run);
    g.offset.copy(g.center).applyQuaternion(g.q).negate().add(g.center).addScaledVector(g.drift,run);
  }
}
// A blast on plating the well takes within a tenth of a second is skipped in
// both picture and sound. A slow frame could otherwise hear it, not see it.
export const swallowed=(u,p,at)=>removed(u,p,at+.12);
const defaultAxis=v(.56,.82,-.48).normalize(),turn=new Quaternion();
export function moveBow(u,t){
  const cut=u.breach,{bow,time}=cut;
  const dt=Math.max(0,t-time-openingTime);
  const travel=dt-.7*(1-Math.exp(-dt/.7));
  const spin=.21*Math.log1p(travel*.89)+.022*travel;
  turn.setFromAxisAngle(cut.axis||defaultAxis,spin);
  bow.rot.copy(u.rot).multiply(turn);
  // Pivot about the detached bow's own centre of mass, at constant scale.
  const pivot=(cut.center.x+.55)*.55;
  const drift=cut.drift;
  bow.pos.set(-pivot,0,0).applyQuaternion(turn);
  bow.pos.x+=pivot+(drift?drift.x:.009)*travel;
  bow.pos.y+=(drift?drift.y:.018)*travel;
  bow.pos.z+=(drift?drift.z:.011)*travel;
  bow.pos.multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}

export function bindRim(u,r){
  const cut=u.breach,sites=cut.sites=[];
  if(!u.model.rim.length)return;
  for(let i=0;i<320&&sites.length<26;i++){
    const {point,zone}=r.pick(u.model.rim);
    if(sites.some(s=>s.point.distanceToSquared(point)<.025**2))continue;
    const n=cut.center.clone().sub(point).normalize();
    n.addScaledVector(v(r()-.5,r()-.5,r()-.5),.85).normalize();
    const delay=openingTime+(u.rank===4?.242:.115)*sites.length+r.range(0,.35);
    sites.push({point,n,zone,delay,seed:Math.floor(r()*150),size:r.range(.34,.79)});
  }
}

// Test the union of the original closed lofts at a point on the negative
// sphere. Each station is a convex ring, including on the swept alien hulls.
function contains(sections,p){
  for(const {a,b,box} of sections){
    if(!box.containsPoint(p))continue;
    const k=(p.x-a[0].x)/(b[0].x-a[0].x);
    let inside=true,y0=0,z0=0;
    for(let i=0;i<=a.length;i++){
      const j=i%a.length;
      const y=a[j].y+(b[j].y-a[j].y)*k-p.y,z=a[j].z+(b[j].z-a[j].z)*k-p.z;
      if(y0*z-z0*y<0){inside=false;break;}
      y0=y;z0=z;
    }
    if(inside)return true;
  }
  return false;
}

// Tessellate only the concave metal left inside the ship. Bisect crossings
// with the armour and keep the resulting rim points for vent and spark sites.
export function lineCavity(yard,cut){
  const {radius,center}=cut;
  const sphere=new SphereGeometry(radius,112,64);
  const attr=sphere.attributes.position,indices=sphere.index.array;
  const points=[],rim=[],sections=yard.sections;
  for(let i=0;i<attr.count;i++){
    const p=v().fromBufferAttribute(attr,i).add(center);
    p.inside=contains(sections,p);points.push(p);
  }
  const mid=v();
  function boundary(a,b){
    const p=v();
    let lo=0,hi=1;
    for(let j=0;j<7;j++){
      const f=(lo+hi)*.5;
      p.lerpVectors(a,b,f);
      if(contains(sections,p)===a.inside)lo=f;else hi=f;
    }
    return p;
  }
  for(let i=0;i<indices.length;i+=3){
    // Reverse the winding so the inside wall faces the missing volume.
    const a=points[indices[i]],b=points[indices[i+2]],c=points[indices[i+1]];
    if(!a.inside&&!b.inside&&!c.inside)continue;
    const face=[];
    let prev=c,edge;
    for(const p of [a,b,c]){
      if(p.inside!==prev.inside){edge=boundary(prev,p);face.push(edge);}
      if(p.inside)face.push(p);
      prev=p;
    }
    const zone=zoneAt(yard.layout,mid.copy(a).add(b).add(c).divideScalar(3));
    if(edge)rim.push({point:edge,zone});
    yard.poly(face,0x453533,-1-zone);
  }
  sphere.dispose();
  return rim;
}

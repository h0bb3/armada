import {Quaternion,Triangle} from 'three';
import {vec,course} from './world.js';
import {cutRadius,openingTime} from './breach.js';
import {fragmentPosition} from './gravity.js';

// The crew trains the guns towards the approaching torpedo. Freeze this pose
// before contact, so even a direct seek sees the same cuts in the twin tubes.
const tri=new Triangle(),nearest=vec();
function contact(geo,center){
  const pos=geo.attributes.position;
  let d=Infinity;
  for(let i=0;i<pos.count;i+=3){
    if(geo.attributes.zone.getX(i)<0)continue; // generated end caps
    tri.setFromAttributeAndIndices(pos,i,i+1,i+2);
    tri.closestPointToPoint(center,nearest);
    d=Math.min(d,nearest.distanceToSquared(center));
  }
  return Math.sqrt(d);
}
export function bindGuns(u,battery){
  const cut=u.breach;
  if(!cut)return;
  const {center,time,radius}=cut;
  cut.guns=u.model.pivots.map((base,index)=>{
    const gunModel=Array.isArray(battery)?battery[index]:battery;
    if(base.distanceTo(center)>radius+gunModel.barrel+.024)return null;
    const yaw=cut.bow?Math.sign(base.y*base.z)*.59:0;
    const pitch=cut.bow?-.14:.026;
    const race=new Quaternion().setFromAxisAngle(vec(1,0,0),base.y<0?Math.PI:0)
      .multiply(new Quaternion().setFromAxisAngle(vec(0,1,0),yaw));
    const tube=race.clone().multiply(new Quaternion().setFromAxisAngle(vec(0,0,1),pitch));
    const local=q=>center.clone().sub(base).applyQuaternion(q.clone().invert());
    const clip=local(tube);
    const foot=contact(gunModel.base.geo,local(race)),bore=contact(gunModel.geo,clip);
    const d=Math.min(foot,bore);
    if(d>radius)return null;
    function at(distance){
      if(distance>radius)return Infinity;
      let lo=time,hi=time+openingTime;
      for(let j=0;j<20;j++){
        const mid=(lo+hi)*.5;
        if(cutRadius(cut,mid)<distance)lo=mid;else hi=mid;
      }
      return hi;
    }
    const hit=at(d),release=at(foot);
    const pose={...u,vel:vec(),pos:vec(),rot:new Quaternion()};
    course(pose,Math.min(u.die,isFinite(release)?release:hit));
    const origin=base.clone().multiplyScalar(u.length).applyQuaternion(pose.rot).add(pose.pos);
    return {index,yaw,pitch,hit,release,origin,clip,race,tube,rotation:pose.rot,
      spin:1.9+index*.71,axis:vec(.56,base.y*7,.34+base.z).normalize()};
  });
}
const turn=new Quaternion(),stationary=vec();
export function looseGun(g,fields,t,point,tube,race){
  if(!fragmentPosition(point,fields,t,g.release,g.origin,stationary,0,1,g.spin))return false;
  turn.setFromAxisAngle(g.axis,(t-g.release)*g.spin).premultiply(g.rotation);
  race.multiplyQuaternions(turn,g.race);
  tube.multiplyQuaternions(turn,g.tube);
  return true;
}

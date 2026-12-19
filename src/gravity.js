import {vec,clamp,smoothstep} from './world.js';

const orbit=vec(),pole=vec(-.24,.963,.12).normalize();
export const fieldDuration=4.36;
export const fieldDecay=3.05;
export function fieldStrength(age){
  return smoothstep(age,0,.84)*(1-smoothstep(age,fieldDecay,fieldDuration));
}
// Evaluate from the ejection event, even after a jump on the timeline.
// A shard has constant dimensions. Only crossing the horizon retires it.
export function fragmentPosition(out,fields,t,birth,origin,dir,radius,rate,spin){
  const drift=at=>radius*(.25+2.6*Math.log1p(Math.max(0,at-birth)*rate*1.3));
  out.copy(origin).addScaledVector(dir,drift(t));
  for(const field of fields){
    if(t<field.t)break;
    if(birth>field.t+1.12)continue;
    const start=Math.max(birth,field.t);
    orbit.subVectors(origin,field.p).addScaledVector(dir,drift(start));
    const distance=orbit.length()/field.radius;
    if(distance>=1)continue;
    const duration=.62+distance*1.73+.54*(spin/6.29);
    const q=clamp((t-start)/duration,0,1);
    if(q>=1)return false;
    const fall=q*q;
    orbit.applyAxisAngle(pole,(1.27+.32*spin)*(q+fall*.55));
    out.copy(field.p).addScaledVector(orbit,1-fall);
    return true;
  }
  return true;
}

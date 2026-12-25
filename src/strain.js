// A ship that is still in the fight bends and tears as it loses hull, and
// straightens as it is mended. u.strain is how far (0 to 1), u.dent which way
// this ship gives. The hull shader has the same sums (strainCode).
const {sin,cos,sqrt,abs,max,min,exp}=Math;
export function strained(u,x,y,z,out){
  bowed(u,x,y,z,out);
  // A ship that is shown broken has parts that lie apart (rend.js).
  return u.rend&&abs(x)<=.6&&max(abs(y),abs(z))<=.4?u.rend.place(out,u.rend.zone(x,y,z),out):out;
}
export function bowed(u,x,y,z,out){
  const s=u.strain??0;
  // Only the hull bends. A camera beside it does not.
  if(s<=0||abs(x)>.6||max(abs(y),abs(z))>.4)return out.set(x,y,z);
  const k=u.dent??0,dx=x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1)*dx;
  const wave=sin(x*15+k+1.3*sin(z*23+k)),blow=1-s*.34*max(0,wave*sin(z*19+y*17+k*2.3));
  const Y=y*blow,Z=z*blow,c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return out.set(x+s*.012*sin(z*41+k),Y*c-Z*n+.16*sin(k*2.4+.5)*fold,Y*n+Z*c+(k%2?.44:-.44)*fold);
}
// How bent it is at any time, from a list of [time, strain] in order.
export function strainAt(list,t){
  let lo=0,hi=list.length-1;
  if(t<=list[0][0])return list[0][1];
  if(t>=list[hi][0])return list[hi][1];
  while(hi-lo>1){const i=lo+hi>>1;if(list[i][0]<=t)lo=i;else hi=i;}
  const [a,x]=list[lo],[b,y]=list[hi];
  return x+(y-x)*(t-a)/(b-a);
}
// The whole curve of a ship until it is lost. hits are {t, hp, pull}: the hull
// left after each, in order, and for a black hole how much of it that took.
// Nothing gives way before the hit lands, so every hit has a point of its own.
// A black hole bends the ship slowly, for as long as it grows and pulls.
const ease=x=>{x=min(1,max(0,x));return x*x*(3-2*x);};
export const pullTime=2.4;
export function bending(hits,hp,full,end){
  const times=[...new Set([...Array.from({length:Math.ceil(end*10)+1},(_,i)=>i/10),...hits.map(h=>h.t),end])].filter(t=>t<=end).sort((a,b)=>a-b),out=[];
  const pulls=[];let i=0,s=null,last=0;
  for(const t of times){
    const to=min(1,max(0,.86-(hp+pulls.reduce((sum,p)=>sum+p.pull*(1-ease((t-p.t)/pullTime)),0))/full)/.8);
    out.push([t,s=s===null?to:s+(to-s)*(1-exp(-(to>s?5:1.6)*(t-last)))]);last=t;
    // What lands now shows from here on.
    for(;i<hits.length&&hits[i].t<=t;i++){hp=hits[i].hp;if(hits[i].pull)pulls.push(hits[i]);}
  }
  return out;
}
// In 255 steps: with 63 the stern of a flagship moved in visible jerks.
// Strain and dent ride on top of the ion sweep and the faults in state.x, and
// above them how far the ship has been refitted (0 to 3).
export const pack=u=>16*((u.strain>0?Math.round(min(1,u.strain)*255)+256*((u.dent??0)%16):0)+4096*(u.refit??0));
export const strainCode=`
vec3 strained(vec3 p,float s,float k){
  float dx=p.x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1.)*dx;
  float wave=sin(p.x*15.+k+1.3*sin(p.z*23.+k)),blow=1.-s*.34*max(0.,wave*sin(p.z*19.+p.y*17.+k*2.3));
  vec2 q=p.yz*blow;float c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return vec3(p.x+s*.012*sin(p.z*41.+k),q.x*c-q.y*n+.16*sin(k*2.4+.5)*fold,q.x*n+q.y*c+(mod(k,2.)>.5?.44:-.44)*fold);
}`;

// A ship that is still in the fight bends and tears as it loses hull, and
// straightens as it is mended. u.strain is how far (0 to 1), u.dent which way
// this ship gives. The hull shader has the same sums (strainCode).
const {sin,cos,sqrt,abs,max,min}=Math;
export function strained(u,x,y,z,out){
  const s=u.strain??0;
  // Only the hull bends. A camera beside it does not.
  if(s<=0||abs(x)>.6||max(abs(y),abs(z))>.4)return out.set(x,y,z);
  const k=u.dent??0,dx=x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1)*dx;
  const wave=sin(x*15+k+1.3*sin(z*23+k)),blow=1-s*.34*max(0,wave*sin(z*19+y*17+k*2.3));
  const Y=y*blow,Z=z*blow,c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return out.set(x+s*.012*sin(z*41+k),Y*c-Z*n+.16*sin(k*2.4+.5)*fold,Y*n+Z*c+(k%2?.44:-.44)*fold);
}
// How bent it is at any time, from samples ten times a second.
export function strainAt(list,t){
  const x=max(0,min(list.length-1,t*10)),i=Math.floor(x),a=list[i];
  return a+((list[i+1]??a)-a)*(x-i);
}
// Strain and dent ride on top of the ion sweep and the faults in state.x.
export const pack=u=>u.strain>0?16*(Math.round(min(1,u.strain)*63)+64*((u.dent??0)%16)):0;
export const strainCode=`
vec3 strained(vec3 p,float s,float k){
  float dx=p.x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1.)*dx;
  float wave=sin(p.x*15.+k+1.3*sin(p.z*23.+k)),blow=1.-s*.34*max(0.,wave*sin(p.z*19.+p.y*17.+k*2.3));
  vec2 q=p.yz*blow;float c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return vec3(p.x+s*.012*sin(p.z*41.+k),q.x*c-q.y*n+.16*sin(k*2.4+.5)*fold,q.x*n+q.y*c+(mod(k,2.)>.5?.44:-.44)*fold);
}`;

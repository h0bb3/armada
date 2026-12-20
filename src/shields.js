import * as T from 'three';
import {vec,course} from './world.js';

const capacity=[0,35,56,89,138];
const drain={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39};
const delay=4.5, refill=25;
export function strength(u,t){
  if(t>=u.systems?.shield.down)return 0;
  const max=capacity[u.rank],last=u.shieldLog.findLast(h=>h.at<=t);
  if(!last)return max;
  const charge=Math.min(max,last.left+Math.max(0,t-last.at-delay)*max/refill);
  return last.left===0&&charge<max*.23?0:charge;
}

// Solve the incoming ray against the ellipsoid in hull coordinates. Preserve
// the armour trace for the fire-control servos and for an overload.
const inv=new T.Quaternion(),ray=vec(),source=vec();
export function contact(u,from,towards,local,normal){
  const radii=u.fieldSize;
  inv.copy(u.rot).invert();
  source.subVectors(from,u.pos).applyQuaternion(inv).divideScalar(u.length).divide(radii);
  ray.subVectors(towards,from).applyQuaternion(inv).divide(radii).normalize();
  const b=source.dot(ray),d=b*b-source.lengthSq()+1;
  if(d<0||source.lengthSq()<1)return false;
  local.copy(source).addScaledVector(ray,-b-Math.sqrt(d)).normalize();
  normal.copy(local).divide(radii).normalize();
  local.multiply(radii);
  return true;
}
export function shields(w){
  for(const u of w.ships){
    u.shieldLog=[];
    u.fieldSize=u.f.family?vec(.615,.24,.425):vec(.61,.212,.274);
  }
  // Hull and weapon traces are immutable. Resolve in *impact* order once,
  // so a late seek never grants free charge or counts a blocked salvo.
  const at=e=>e.kind==='lance'&&!e.kill?e.t:e.end;
  for(const e of [...w.events].sort((a,b)=>at(a)-at(b))){
    const u=e.target;
    const generator=e.system==='shield'&&e.end===u.systems.shield.down;
    if(!u.rank||!e.hit||e.missedField||e.kind==='missile'&&!generator||e.end>u.die||e.t>=e.gun.die)continue;
    const time=at(e),charge=strength(u,generator?time-1e-6:time);
    const overload=generator||e.kill||e.kind==='gravity';
    if(!charge&&!overload)continue;
    const target={...u,pos:vec(),rot:new T.Quaternion(),vel:vec()};
    course(target,time);
    const local=vec(),normal=vec();
    const aim=time===e.t?e.hit.local.clone().multiplyScalar(u.length).applyQuaternion(target.rot).add(target.pos):e.hit.end;
    if(!contact(target,e.hit.launch,aim,local,normal)){
      if(!overload)continue;
      normal.set(1,0,0);local.set(u.fieldSize.x,0,0);
    }
    const left=overload?0:Math.max(0,charge-drain[e.kind]);
    const impact={at:time,left,local,normal,collapse:left===0,deflect:!overload,
      power:charge/capacity[u.rank]};
    u.shieldLog.push(impact);
    if(charge)e.shield=impact;
  }
}

// One instanced draw for all active ripples. The honeycomb lies in the
// tangent plane at impact. Its pitch stays constant in ship space.
const vertexShader=`
attribute vec3 strike,ink,radii;
attribute vec4 wave;
varying vec3 vInk,point,impact,axis;
varying vec4 pulse;
void main(){
  point=position*radii;impact=strike;axis=normalize(strike/(radii*radii));
  vInk=ink;pulse=wave;
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(point,1.);
}`;
const fragmentShader=`
varying vec3 vInk,point,impact,axis;
varying vec4 pulse;
uniform float intensity;
void main(){
  vec3 delta=point-impact;
  float d=length(delta),age=pulse.x,broken=pulse.y;
  float reach=.038+sqrt(age)*mix(.44,1.14,broken);
  float tail=1.-smoothstep(.0,.32,reach-d);
  float rim=mix(1.-smoothstep(.12,.36,reach),1.,broken);
  float edge=(1.-smoothstep(.0,.057,abs(reach-d)))*rim;
  float field=(1.-smoothstep(reach,reach+.036,d))*(.21+(.14+.39*rim)*tail+.48*edge);
  if(field<.001)discard;
  vec3 ref=abs(axis.y)<.9?vec3(0.,1.,0.):vec3(0.,0.,1.);
  vec3 x=normalize(cross(axis,ref)),y=cross(axis,x);
  vec2 uv=vec2(dot(delta,x),dot(delta,y))*32.;
  vec2 cell=vec2(1.,1.73205);
  vec2 a=mod(uv+.5*cell,cell)-.5*cell,b=mod(uv,cell)-.5*cell;
  vec2 f=dot(a,a)<dot(b,b)?a:b;
  float id=fract(sin(dot(floor((uv-f)*2.+.5),vec2(11.13,71.73)))*4375.1);
  f=abs(f);
  float h=.5-max(f.x,dot(f,vec2(.5,.866025)));
  float aa=clamp(fwidth(h),.012,.17);
  float seam=1.-smoothstep(.016,.038+aa,h);
  float flicker=.67+.33*sin(24.*age-58.*d+id*3.);
  float holes=smoothstep(.03,.38,age)*.24;
  float burn=mix(1.,(.59+.41*sin(40.*age+id*4.))*smoothstep(age-.24+holes,age+.06+holes,id),broken);
  float light=field*(.14+.92*seam+.39*edge)*flicker*burn;
  light+=exp(-d*22.)*(.46+.47*pulse.w);
  vec3 col=vInk*(.84+.16*pulse.z)+vec3(.11)*edge;
  gl_FragColor=vec4(col*light*1.46*mix(intensity,1.,broken),1.-smoothstep(.06,mix(.92,1.38,broken),age));
}`;
export function shieldSurface(scene){
  const geometry=new T.SphereGeometry(1,40,22),limit=64;
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{intensity:{value:1}},transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
  const mesh=new T.InstancedMesh(geometry,mat,limit);
  mesh.frustumCulled=false;mesh.renderOrder=8;scene.add(mesh);
  const attrs=geometry.attributes,matrix=new T.Matrix4(),scale=vec();
  for(const key of ['strike','ink','radii','wave']){
    const n=key==='wave'?4:3;
    geometry.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(limit*n),n));
  }
  return {
    reset(low){mesh.count=0;mat.uniforms.intensity.value=low?.53:.91;},
    add(u,hit,local,age,beam){
      if(mesh.count>=limit||age>1.38)return;
      const i=mesh.count++,c=u.f.color,r=u.fieldSize;
      mesh.setMatrixAt(i,matrix.compose(u.pos,u.rot,scale.setScalar(u.length)));
      attrs.strike.setXYZ(i,local.x,local.y,local.z);
      attrs.ink.setXYZ(i,c.r,c.g,c.b);
      attrs.radii.setXYZ(i,r.x,r.y,r.z);
      attrs.wave.setXYZW(i,age,+hit.collapse,hit.power,+beam);
    },
    upload(){
      if(!mesh.count)return;
      mesh.instanceMatrix.needsUpdate=true;
      for(const key of ['strike','ink','radii','wave'])attrs[key].needsUpdate=true;
    },
    dispose(){scene.remove(mesh);geometry.dispose();mesh.dispose();mat.dispose();}
  };
}

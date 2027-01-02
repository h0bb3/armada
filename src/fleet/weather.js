import * as T from 'three';
import {bake,noiseCode} from '../sky.js';
import {vec,onHull,smoothstep} from '../world.js';

// Turbulence for the four kinds of weather. Bake the folds, wisps and small
// eddies once, in different channels. The long way round is periodic, so wind
// can carry the dust across the battle for as long as it lasts.
const clouds=noiseCode+`
varying vec2 vUv;
uniform float seed;
void main(){
  float a=vUv.x*6.2831853;
  vec3 p=vec3(cos(a)*3.1,sin(a)*3.1,vUv.y*10.)+seed;
  vec3 warp=vec3(fbm(p),fbm(p+17.1),fbm(p-7.4))-.5;
  vec3 q=p+1.63*warp;
  float bank=fbm(q),fibre=fbm(q*2.7+warp*2.1);
  gl_FragColor=vec4(bank,fibre,fbm(q*9.3),warp.z+.5);
}`;

// Behind the flight paths, tilted towards the view from home. A hundred units
// in the battle make one here. The distant forks of lightning lie just above it.
const origin=vec(200,-388,0),across=vec(0,0,1),up=vec(.92,.392,0).normalize(),normal=vec().crossVectors(across,up);
const visibility=eye=>smoothstep(normal.dot(eye.position)-normal.dot(origin),40,280);
const above=(x,y,h=0)=>origin.clone().addScaledVector(across,x*100).addScaledVector(up,y*100).addScaledVector(normal,h);
const vertex=`
varying vec3 ray,observer;
void main(){
  ray=position;
  observer=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix)*.01;
  gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*mat3(modelMatrix)*ray,1.)).xyww;
}`;
const shared=`
varying vec3 ray,observer;
uniform sampler2D clouds;
uniform float time,veil;
float sq(float x){return x*x;}
vec4 sampleAir(vec2 u){return texture2D(clouds,u+vec2(0.,.5))-.5;}
// Blend three projections so the gas around a free camera never stretches
// out into straight lines when looking along a single projection plane.
vec4 around(vec3 d,float wind){
  vec3 weight=d*d;
  vec2 shift=vec2(wind,0.);
  d*=vec3(.27,.38,.32);
  return sampleAir(d.yz-shift)*weight.x+sampleAir(d.xz-shift)*weight.y+sampleAir(d.xy-shift)*weight.z;
}
`;
// Intersect the ray with the bank below. When a close or free camera looks
// away from it, there is thinner gas of the same kind all around the field.
const air=`
vec2 bankAt(){return observer.xy+ray.xy*(observer.z/max(.08,-ray.z));}
void show(vec3 light,float depth,vec3 tint){
  vec2 p=bankAt();
  vec3 d=normalize(ray);
  float fall=veil*smoothstep(.08,.3,-d.z)*(1.-smoothstep(5.,12.,length(p)));
  vec4 a=around(d,time*.004);
  float wisps=smoothstep(-.23,.32,a.r+.59*a.g+.24*a.b);
  gl_FragColor=mix(vec4(tint*(.12+wisps*wisps),.52*wisps),vec4(light,depth),fall);
}`;

// Hot blue filaments on one bank, rose on the other. The dark channels are
// opaque even where there is very little light.
const nebula=`
void main(){
  vec2 p=bankAt();
  vec4 a=sampleAir(p*vec2(.039,.042)+vec2(time*.002,0.));
  vec4 b=sampleAir(p*vec2(.026,.036)+vec2(.37-time*.0026,0.)+a.ar*.033);
  float lane=p.x+.44*p.y+2.9*a.a+1.5*b.r+.3*sin(time*.21+p.y);
  float fold=a.r+.58*b.r+.25*a.g;
  float body=exp(-sq((abs(lane)-1.75)*.68));
  float mist=smoothstep(-.23,.26,fold+.24*body);
  float lace=exp(-14.*abs(fold-.06+.055*b.g));
  float knot=smoothstep(-.08,.38,b.g+.54*a.b+a.r);
  float lit=(.012+.085*body+.065*lace+.18*knot*knot)*mist*(.95+.75*a.g);
  vec3 dye=mix(vec3(.12,.65,1.),vec3(.69,.17,.97),smoothstep(-2.,.8,lane));
  dye=mix(dye,vec3(1.,.26,.49),smoothstep(1.,3.,lane+b.a*3.));
  vec3 gas=dye*lit+vec3(.24,.25,.5)*(knot*lace*.12+.011*mist);
  show(gas*.63,.13+.58*mist+.24*smoothstep(-.06,.22,a.a-b.g),vec3(.11,.027,.19));
}`;

const dust=`
void main(){
  vec2 p=bankAt();
  float y=p.y-.25*p.x;
  vec4 a=sampleAir(vec2(.021*p.x-time*.006,.037*y));
  vec4 b=sampleAir(vec2(.016*p.x-time*.009,.046*y)+.025*a.ar);
  float drift=y+.38*sin(p.x*1.1-time*.29)+a.a*3.4+b.r*1.6;
  float bank=.5+.5*cos(drift*1.72-.7);
  float dune=a.r+.53*b.r+.29*b.g+bank*.21;
  float density=smoothstep(-.19,.33,dune);
  float edge=exp(-abs(dune-.12)*11.);
  float sand=.59+.71*b.b+.7*a.g+.44*a.b;
  float sun=bank*(.6+.4*sin(drift*2.1))+.4*edge;
  vec3 gas=vec3(.041,.018,.006)*density+vec3(.21,.105,.032)*(sand*sun*density);
  show(gas*.79,.21+.75*density,vec3(.15,.073,.024));
}`;

const storm=`
void main(){
  vec2 p=bankAt();
  vec4 a=sampleAir(p*vec2(.034,.042)+vec2(.004*time,0.));
  vec4 b=sampleAir(p*vec2(.021,.036)+vec2(.5-.006*time,0.)+.027*a.ra);
  float curl=p.x-.29*p.y+3.1*a.a;
  float cell=smoothstep(-.14,.33,a.r+.52*b.r+.1*cos(curl*2.));
  float lit=(.67+.33*sin(p.y+time*2.1+3.*b.a))*cell;
  float seam=exp(-17.*abs(a.g+.33*b.g))*(.21+lit);
  vec3 gas=vec3(.012,.036,.13)*cell+vec3(.042,.12,.31)*(seam*.33+lit*lit*.66)+vec3(.031,.01,.068)*(.6+b.r);
  show(gas*.63,.37+.51*cell,vec3(.021,.051,.16));
}`;

// The edge of the star and the plasma that climbs out along loops of its
// magnetic field. The surface turns more slowly than the fire above it.
const heat=`
float loop(vec2 d,float span,float rise,float curl){
  vec2 q=d/vec2(rise,span);
  float r=abs(length(q)-1.+curl*.18);
  return exp(-r*4.)*.35+exp(-r*24.)+.7*exp(-abs(r-.15)*33.);
}
void main(){
  // Angular distance from the centre gives the limb in every view, even
  // looking over a ship's shoulder. The wind blows in the +Z direction.
  vec3 d=normalize(ray),pole=normalize(vec3(.79,.61,0.));
  vec3 star=normalize(vec3(.61,-.79,-.96));
  vec2 p=vec2(dot(d,cross(star,pole)),dot(d,pole))*17.;
  float h=length(d-star)*17.-10.25;
  vec4 a=sampleAir(p*vec2(.039,.042)-vec2(time*.002,0.));
  vec4 b=sampleAir(p*vec2(.065,.033)+vec2(-.011*time,0.)+a.ra*.021);
  float gas=clamp(.53+.89*a.g+.74*b.g+.58*a.b+.71*b.b,.04,1.);
  float r=h-.13*a.g-.06*b.b;
  float surface=1.-smoothstep(-.04,.02,r);
  float tongue=max(0.,h-.67*b.r-.5*a.r);
  float corona=exp(-tongue*2.3+min(0.,r)*1.8)*(.32+gas);
  float fire=loop(vec2(h,p.y-2.8),.89,1.02+.16*sin(time*.61),a.g+b.g)
            +loop(vec2(h,p.y+1.5),.43,.58+.1*sin(time*.95),a.r+b.g);
  fire*=smoothstep(-.1,.12,h)*gas*gas;
  float rim=exp(-abs(r)*18.);
  vec3 sun=vec3(.28,.041,.004)*(.26+gas*gas+.43*a.r)*surface+vec3(.14,.025,.002)*exp(-abs(r)*1.48);
  sun+=vec3(.88,.24,.019)*(corona*.37+1.47*fire+rim)+vec3(1.,.78,.31)*rim*rim;
  sun+=vec3(.085,.021,.005)*exp(-max(0.,h)*.48)*(.65+a.a);
  vec4 stream=around(d,time*.011);
  float wind=smoothstep(1.,6.,h)*smoothstep(-.19,.36,mix(a.r+b.g*.6,stream.r+stream.g*.6,smoothstep(3.,6.,h)));
  sun+=vec3(.103,.024,.004)*wind*wind;
  gl_FragColor=vec4(sun,max(.3*wind,max(surface,smoothstep(.03,.81,corona+fire))));
}`;
const skies={nebula,dust,storm,heat};
export function weather(scene,renderer,noise,key,seed){
  const cloudsMap=bake(renderer,{randomMap:{value:noise},seed:{value:seed}},clouds,1536);
  const uniforms={clouds:{value:cloudsMap.texture},time:{value:0},veil:{value:1}};
  const sun=key==='heat';
  const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:shared+(sun?'':air)+skies[key],uniforms,
    side:T.BackSide,transparent:true,premultipliedAlpha:true,depthWrite:false});
  const sheet=new T.Mesh(new T.BoxGeometry(2,2,2),material);
  if(!sun){sheet.position.copy(origin);sheet.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(across,up,normal));}
  sheet.frustumCulled=false;sheet.renderOrder=-1;scene.add(sheet);
  return {
    draw(t,eye){
      uniforms.time.value=t;
      uniforms.veil.value=visibility(eye);
    },
    dispose(){scene.remove(sheet);sheet.geometry.dispose();material.dispose();cloudsMap.dispose();}
  };
}

// Slow discharges inside the clouds. Always behind both fleets. Only a
// strike in the battle record goes down to a hull and lights up the ships.
export function lightning(r,w,eye){
  const ice=new T.Color(.19,.57,1),blue=new T.Color(.09,.27,1),count=22,step=1.05;
  const paths=Array.from({length:count},(_,i)=>{
    const side=i%2?1:-1,x=side*r.range(.9,2.4),y=r.range(-2.2,2.9),pieces=[];
    function fork(from,to,n,weight){
      if(!n){pieces.push({from,to,weight});return;}
      const mid=from.clone().lerp(to,.5),bend=from.distanceTo(to)*.24;
      mid.addScaledVector(up,r.range(-bend,bend)).addScaledVector(across,r.range(-bend,bend));
      if(n===3&&weight>.55){
        const off=mid.clone().addScaledVector(up,r.range(-2,2)*bend).addScaledVector(across,-side*bend*2);
        fork(mid,off,3,.43);
      }
      fork(from,mid,n-1,weight);fork(mid,to,n-1,weight*.98);
    }
    const start=above(x,y+1.35,48),end=above(x+side*r.range(-1.5,.9),y-1.6,64);
    fork(start,end,5,1);
    return {start,end,pieces};
  });
  // A fork can appear to hit a ship even when it is far behind it. Leave
  // a soft gap around the projected hulls, and dim the clouds at a real hit.
  const marks=w.ships.flatMap(()=>[vec(),vec(),vec()]),mid=vec();
  let n=0;
  function clear(p){
    mid.copy(p).applyMatrix4(eye.matrixWorldInverse);
    if(mid.z>=-1)return 0;
    const x=mid.x/-mid.z,y=mid.y/-mid.z;
    let gap=1;
    for(let i=0;i<n;i++){
      const m=marks[i],d=(x-m.x)**2+(y-m.y)**2;
      if(d<3*m.z)gap=Math.min(gap,smoothstep(d,m.z,3*m.z));
    }
    return gap;
  }
  return (t,{dot,line})=>{
    let glow=visibility(eye);if(!glow)return;
    for(const h of w.struck??[])if(h.key==='storm')glow=Math.min(glow,.18+.82*smoothstep(Math.abs(t-h.t),.45,.94));
    n=0;
    for(const u of w.ships)if(t>=u.arrive&&t<Math.min(u.die+.6,u.depart)){
      for(const x of [-.34,0,.34]){
        const m=onHull(u,x,0,0,marks[n]).applyMatrix4(eye.matrixWorldInverse);
        if(m.z>=-1)continue;
        const depth=-m.z;m.x/=depth;m.y/=depth;m.z=((u.length*.24+9)/depth)**2;n++;
      }
    }
    const clock=t/step;
    for(let i=0;i<3;i++){
      const age=clock%1+i;if(age>2.42)continue;
      const {start,end,pieces}=paths[(Math.floor(clock)+count-i)%count];
      const surge=Math.exp(-((age-.33)**2)*47)+.56*Math.exp(-((age-.76)**2)*95);
      const light=glow*smoothstep(age,0,.24)*(1-smoothstep(age,.84,2.42))*(.41+surge*.6);
      for(const {from,to,weight} of pieces){
        const power=light*weight*clear(mid.lerpVectors(from,to,.5));if(!power)continue;
        line(from,to,7,blue,power*.32);
        line(from,to,1.58,ice,power*1.95);
      }
      dot(start,250,blue,light*.18*clear(start));dot(end,175,ice,light*.08*clear(end));
    }
  };
}

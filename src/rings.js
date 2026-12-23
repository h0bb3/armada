import * as T from 'three';
import {vec} from './world.js';
import {noiseCode} from './sky.js';

// Smooth rings that lie in the scene, unlike the camera-facing sprites. One
// draw for every shock front, one for the plasma rings.
const discVert=`
attribute vec3 centre,uAxis,vAxis,ink;
attribute vec4 shape;
varying vec2 at;
varying vec3 vInk;
varying vec4 vShape;
void main(){
  at=position.xy*2.;vInk=ink;vShape=shape;
  gl_Position=projectionMatrix*viewMatrix*vec4(centre+uAxis*at.x+vAxis*at.y,1.);
}`;
const discFrag=noiseCode+`
varying vec2 at;
varying vec3 vInk;
varying vec4 vShape;
void main(){
  // shape: width, inner haze, turbulence, seed.
  float d=length(at);
  if(d>1.)discard;
  float turb=0.,streak=1.;
  if(vShape.z>.01){
    vec2 dir=at/max(d,.001);
    float n=noise3(vec3(dir*5.3+vShape.w,vShape.w*3.+d*2.));
    turb=(n-.5)*.09*vShape.z;
    streak=mix(1.,.35+1.35*noise3(vec3(dir*17.+vShape.w,d*3.1)),vShape.z);
  }
  float aa=fwidth(d),w=max(vShape.x,aa*1.1),r=.84+turb;
  float edge=(d-r)/w;
  float line=exp(-edge*edge)*min(1.,vShape.x/w+.18);
  float body=d<r?pow(d/r,5.)*vShape.y:0.;
  float light=(line+body*streak)*mix(1.,streak,.45*vShape.z)*(1.-smoothstep(.95,1.,d));
  gl_FragColor=vec4(vInk*light,1.);
}`;
const torusVert=`
attribute vec3 centre,uAxis,vAxis,wAxis,ink;
attribute vec4 shape;
varying vec2 vRing;
varying vec3 vInk,vNormal,vView;
varying vec4 vShape;
void main(){
  // shape: tube share, time, power, how torn it is.
  float phi=uv.x*6.28318,psi=uv.y*6.28318;
  float t=shape.y;
  float swell=1.+.15*sin(phi*3.+t*5.)+.09*sin(phi*7.-t*9.)+shape.w*.55*sin(phi*11.+t*3.);
  float tube=shape.x*swell,r=1.+tube*cos(psi)+.045*sin(phi*2.+t*3.7);
  vec3 radial=uAxis*cos(phi)+vAxis*sin(phi);
  vec3 p=centre+radial*r+wAxis*(tube*sin(psi)+.05*sin(phi*3.-t*4.1));
  vNormal=radial*cos(psi)+wAxis*sin(psi);
  vView=cameraPosition-p;vRing=uv;vInk=ink;vShape=shape;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const torusFrag=noiseCode+`
varying vec2 vRing;
varying vec3 vInk,vNormal,vView;
varying vec4 vShape;
void main(){
  float phi=vRing.x*6.28318,psi=vRing.y*6.28318,t=vShape.y;
  // Filaments roll around the tube while the entire ring turns.
  float roll=psi-t*9.+phi*4.;
  vec3 q=vec3(cos(phi)*3.,sin(phi)*3.,cos(roll)*.9+t*.5);
  float n=noise3(q*2.3+vec3(0.,0.,sin(roll)))*.62+noise3(q*6.1+vec3(sin(roll)*2.,t,0.))*.38;
  float vein=pow(clamp(1.-abs(2.*n-1.),0.,1.),7.);
  float strand=pow(max(0.,.5+.5*sin(roll*2.+n*5.)),9.);
  float facing=abs(dot(normalize(vNormal),normalize(vView)));
  float body=.16+.5*n*facing;
  float torn=smoothstep(vShape.w*1.15-.28,vShape.w*1.15,n+.12);
  float light=(body+1.5*vein+1.1*strand*facing)*torn*vShape.z;
  vec3 col=mix(vInk,vec3(1.,.95,.88),clamp((vein+strand)*.55*facing,0.,.85));
  gl_FragColor=vec4(col*light,1.);
}`;
function layer(scene,source,defs,vertexShader,fragmentShader,uniforms,capacity){
  const geo=new T.InstancedBufferGeometry();
  geo.index=source.index;
  for(const key of ['position','uv'])geo.setAttribute(key,source.attributes[key]);
  const fields={};
  for(const [name,n] of Object.entries(defs)){
    fields[name]=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n).setUsage(T.DynamicDrawUsage);
    geo.setAttribute(name,fields[name]);
  }
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true});
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=10;scene.add(mesh);
  const dynamic=Object.values(fields);
  // One empty instance in the first frame gets the shader compiled early.
  let primed=false;
  return {n:0,capacity,fields,
    upload(){
      if(!primed&&!this.n)this.n=1;
      primed=true;geo.instanceCount=this.n;mesh.visible=this.n>0;
      if(!this.n)return;
      for(const a of dynamic){a.clearUpdateRanges();a.addUpdateRange(0,this.n*a.itemSize);a.needsUpdate=true;}
    },
    dispose(){scene.remove(mesh);geo.dispose();mat.dispose();}
  };
}
export function ringLayers(scene,uniforms){
  const frame={centre:3,uAxis:3,vAxis:3,ink:3,shape:4};
  const discs=layer(scene,new T.PlaneGeometry(1,1),frame,discVert,discFrag,uniforms,420);
  const tori=layer(scene,new T.TorusGeometry(1,.3,12,72),{...frame,wAxis:3},torusVert,torusFrag,uniforms,24);
  const w=vec();
  function put(l,p,u,ru,v,rv,c,br,x,y,z,s){
    const i=l.n++,f=l.fields;
    f.centre.setXYZ(i,p.x,p.y,p.z);
    f.uAxis.setXYZ(i,u.x*ru,u.y*ru,u.z*ru);f.vAxis.setXYZ(i,v.x*rv,v.y*rv,v.z*rv);
    f.ink.setXYZ(i,c.r*br,c.g*br,c.b*br);f.shape.setXYZW(i,x,y,z,s);
    return i;
  }
  return {
    reset(){discs.n=tori.n=0;},
    // r is the radius of the bright front itself.
    disc(p,u,ru,v,rv,c,br,width=.03,haze=.2,turbulence=0,seed=0){
      if(discs.n<discs.capacity&&br>.004)put(discs,p,u,ru/.84,v,rv/.84,c,br,width,haze,turbulence,seed);
    },
    torus(p,u,v,r,c,t,power,tube=.24,torn=0){
      if(tori.n>=tori.capacity||power<.004)return;
      const i=put(tori,p,u,r,v,r,c,1,tube,t%200,power,torn);
      w.crossVectors(u,v).multiplyScalar(r);tori.fields.wAxis.setXYZ(i,w.x,w.y,w.z);
    },
    upload(){discs.upload();tori.upload();},
    dispose(){discs.dispose();tori.dispose();}
  };
}

import * as T from 'three';
import {vec,random} from './world.js';

// Tileable painted alloy. The atlas stores panel height, metal brightness,
// roughness and fine chipped edges. It contains no lighting or baked colour.
export function metalAtlas(){
  const n=1024, data=new Uint8Array(n*n*4),r=random('armour shop');
  function plate(x,y,w,h,level,value,rough){
    for(let b=0;b<h;b++)for(let a=0;a<w;a++){
      const i=4*(((x+a)&1023)+n*((y+b)&1023));
      const d=Math.min(a,w-a-1,b,h-b-1);
      data[i]=d===0?32:d===1?145:level;
      data[i+1]=d===0?39:d===1?Math.min(255,value+27):value;
      data[i+2]=rough;data[i+3]=d===1?148:0;
    }
  }
  for(let y=0;y<n;){
    const h=Math.floor(r.range(17,70));
    for(let x=0;x<n;){
      const w=Math.floor(r.range(37,194)),l=r.range(82,138),v=r.range(119,178);
      plate(x,y,w,h,l,v,r.range(57,163));
      if(w>75&&r()<.36)plate(x+6,y+5,Math.round(w*.34),h-10,81,v*.75,131);
      if(r()<.14)for(let k=0;k<8;k++)plate(x+w-32+k*3,y+4,3,Math.floor(h*.55),130,58,98);
      if(r()<.76)for(const d of [4,w-6])for(const e of [4,h-6])plate(x+d,y+e,2,2,34,41,98);
      x+=w;
    }
    y+=h;
  }
  for(let i=0;i<data.length;i+=4){
    data[i+1]=Math.min(255,Math.max(0,data[i+1]+r.range(-10,10)));
    data[i+3]=Math.min(255,data[i+3]+r()*42);
  }
  const map=new T.DataTexture(data,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=4;map.needsUpdate=true;
  return map;
}
// Cache a directional depth pass for each design in model space. The fast
// moving ships can bank slightly without a new world-sized shadow map.
export function shadowAtlas(renderer,geo,rank,f,light){
  const n=rank===4?1536:rank===3?1024:512;
  const camera=new T.OrthographicCamera(-.6,.6,.6,-.6,.18,3.8);
  camera.position.copy(light).applyAxisAngle(vec(0,1,0),-(.3+f.side*Math.PI)).multiplyScalar(2);
  camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const projection=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const target=new T.WebGLRenderTarget(n,n,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    depthTexture:new T.DepthTexture(n,n,T.UnsignedIntType)});
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
  const obj=new T.Mesh(geo,mat);obj.frustumCulled=false;
  const prev=renderer.getRenderTarget(),xr=renderer.xr.enabled;
  try {
    renderer.xr.enabled=false;renderer.setRenderTarget(target);renderer.render(obj,camera);
  }finally{renderer.setRenderTarget(prev);renderer.xr.enabled=xr;mat.dispose();}
  return {projection,target};
}
const vertexShader=`
attribute float wreck;
attribute float ion;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
void main(){
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  damage=wreck;blackout=ion;
  if(wreck>0.){
    float side=sign(p.x+.037);
    float a=side*(.061*min(wreck,3.)+.014*wreck);
    float b=.009*wreck*(1.+side*.55);
    mat2 roll=mat2(cos(b),sin(b),-sin(b),cos(b));
    mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
    p.x-=side*.243;
    p.xy=r*p.xy;p.yz=roll*p.yz;
    n.xy=r*n.xy;n.yz=roll*n.yz;
    p.x+=side*(.243+.035*log(1.+wreck)+wreck*.0016);
    p.y+=side*(.016*min(wreck,4.)+wreck*.0028);
    p.z+=wreck*(.0017*side-.0009);
  }
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragmentShader=`
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
uniform vec3 key,sideColor,burstA,burstB;
uniform float wattA,wattB;
uniform bool screenOutput,small,shadowed;
uniform sampler2D atlas,depthMap;
uniform mat4 shadow;
float visibility(){
  vec3 p=(shadow*vec4(vLocal+rawNormal*.0017,1.)).xyz*.5+.5;
  float o=0.;
  vec2 du=1./vec2(textureSize(depthMap,0));
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    float s=texture2D(depthMap,p.xy+vec2(float(x),float(y))*du).r;
    o+=step(p.z-.0005,s);
  }
  return .11+.89*o/9.;
}
vec3 fire(vec3 p,float w,vec3 n){
  vec3 dir=p-vWorld;
  return vec3(1.,.36,.1)*w*(.06+.94*max(dot(normalize(dir),n),0.))/(64.+dot(dir,dir));
}
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=cameraPosition-vWorld;
  float dist=length(v);
  v/=dist;
  vec3 base=vColor2;
  float lamp=step(1.17,max(base.x,max(base.y,base.z)));
  vec3 color=base;
  if(lamp<.5){
    vec3 absN=abs(rawNormal);
    vec2 uv=absN.x>max(absN.y,absN.z)?vLocal.zy:absN.y>absN.z?vLocal.xz:vLocal.xy;
    uv*=small?.61:3.47;
    vec4 plate=texture2D(atlas,uv);
    vec4 fine=texture2D(atlas,uv.yx*3.1);
    vec3 dp1=dFdx(vWorld),dp2=dFdy(vWorld);
    vec3 p1=cross(dp2,n),p2=cross(n,dp1);
    float det=dot(dp1,p1);
    float relief=plate.r+.3*fine.r;
    vec3 grad=dFdx(relief)*p1+dFdy(relief)*p2;
    n=normalize(n-sign(det)*grad*.046/max(.00004,abs(det)));
    float rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
    float direct=shadowed?visibility():1.;
    if(damage>0.)direct=mix(direct,.87,min(1.,damage));
    float diff=max(0.,dot(n,key));
    vec3 halfV=normalize(v+key);
    float spec=pow(max(0.,dot(n,halfV)),mix(148.,19.,plate.b));
    float edge=max(0.,dot(n,normalize(vec3(-.57,.14,.77))));
    float detail=(plate.g*1.41+.12)*(.58+fine.g*.69);
    base*=detail;
    vec3 env=vec3(.041,.062,.092)+vec3(.092,.132,.18)*max(n.y,0.);
    env+=vec3(.052,.109,.161)*edge*edge;
    color=base*(env+vec3(1.,.825,.637)*diff*1.86*direct);
    color+=vec3(.94,.85,.7)*spec*(.39+.65*plate.a)*direct;
    color+=vec3(.073,.112,.166)*rim*(.25+diff)*(.36+.64*direct);
    color+=plate.a*plate.a*vec3(.09,.1,.11)*diff*direct;
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(base+.13);
    if(damage>0.){
      float burn=exp(-abs(vLocal.x+.037)*20.);
      color*=1.-.53*burn;
      color+=vec3(.65,.092,.008)*burn*exp(-damage*.13)*max(0.,fine.g*1.9-.81);
    }
  }else{
    if(blackout>0.)color*=.014+.986*smoothstep(0.,.09,abs(vLocal.x+.5-blackout*.7)-.45);
    if(damage>0.)color*=exp(-damage*5.);
  }
  float fog=1.-exp(-dist*.00056);
  color=mix(color,vec3(.021,.035,.057),fog*(1.-lamp));
  if(screenOutput) color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;
export function hullMaterial(common,shadow,small,sideColor){
  return new T.ShaderMaterial({vertexShader,fragmentShader,vertexColors:true,
    uniforms:{...common,small:{value:small},sideColor:{value:sideColor},
      shadowed:{value:!!shadow},shadow:{value:shadow?.projection||new T.Matrix4()},
      depthMap:{value:shadow?.target.depthTexture||null}}});
}

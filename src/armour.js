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
attribute float wreck,zone,rowId;
attribute vec2 nozzle;
varying vec2 vent;
attribute vec4 hitA,hitB;
uniform sampler2D pieces;
varying vec4 scarsA,scarsB;
varying vec3 fractured;
varying float internalFace,collapse;
vec3 rotateChunk(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
attribute float ion;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  damage=wreck;blackout=ion;
  internalFace=step(31.5,zone);collapse=0.;
  scarsA=hitA;scarsB=hitB;
  if(wreck>0.){
    ivec2 tile=ivec2(int(mod(zone,32.))*2,int(rowId));
    vec4 quat=texelFetch(pieces,tile,0),shift=texelFetch(pieces,tile+ivec2(1,0),0);
    if(shift.w<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    // Thin plating buckles as the pressure front passes. The large
    // sections retain their mass, and exposed edges curl around the gap.
    float fold=smoothstep(.04,.31,wreck);
    vec3 sheet=vec3(sin(29.*p.z+46.*p.y),sin(32.*p.x+19.*p.z),cos(p.y*18.-p.x*41.));
    float strain=sin(10.*p.x-.65)*.012*fold;
    p.y+=strain;
    p+=sheet*(.0045+.006*internalFace)*fold;
    p=rotateChunk(p,quat)+shift.xyz;
    n=rotateChunk(n,quat);
    if(shift.w>0.)collapse=smoothstep(.6,1.44,wreck)*(1.-smoothstep(3.65,4.96,wreck));
  }else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  fractured=p;
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragmentShader=`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,collapse;
varying vec3 fractured;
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
vec3 wound(vec3 color,vec4 mark,vec4 plate){
  if(mark.w<0.)return color;
  float r=distance(mark.xyz,vLocal);
  float edge=r*(.87+.28*plate.g);
  float size=.028+mark.w*.008;
  float heat=exp(-abs(edge-size)*287.);
  color*=1.-.94*(1.-smoothstep(.007,size*2.35,edge));
  return color+vec3(2.7,.42,.049)*heat*mark.w*(.14+plate.r*2.3);
}
void main(){
  float wellDist=length(fractured-vec3(-.19,0.,0.))-.212*collapse;
  if(collapse>.0&&wellDist<0.)discard;
  vec3 n=normalize(vNormal);
  vec3 v=cameraPosition-vWorld;
  float dist=length(v);
  v/=dist;
  vec3 base=vColor2;
  float lamp=step(1.17,max(base.x,max(base.y,base.z)));
  vec3 color=base;
  if(vent.x<2.){
    float r=length(vent),phi=atan(vent.y,vent.x);
    float vane=.5+.5*cos(phi*30.+r*8.);
    float casing=smoothstep(.43,.64,r)*(.18+.82*smoothstep(.27,.38,vane));
    float glow=.09+1.36*exp(-abs(r-.53)*18.)+.57*exp(-r*r*7.);
    glow+=casing*(.82*exp(-abs(r-.74)*8.)+.22*exp(-abs(r-.92)*22.));
    float ready=(1.-smoothstep(.85,1.,r))*exp(-damage*5.);
    if(blackout>0.)ready*=.038;
    vec3 ionHue=sideColor.r>sideColor.b?vec3(1.,.165,.026):vec3(.023,.361,1.);
    color=vec3(.016,.023,.029)+vec3(.046,.052,.059)*casing;
    color+=ready*(ionHue*glow+vec3(.21,.42,.56)*exp(-r*r*18.)+vec3(.29,.34,.39)*exp(-abs(r-.49)*71.));
    lamp=1.;
  }else if(lamp<.5){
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
      float burn=internalFace;
      float rack=vLocal.x+vLocal.y*.23-.14*vLocal.z;
      float tear=min(min(abs(rack+.3),abs(rack+.074)),min(abs(rack-.119),abs(rack-.306)));
      float fissure=exp(-tear*116.)*smoothstep(.06,.23,damage)*exp(-damage*.67);
      color+=vec3(2.25,.4,.037)*fissure*smoothstep(.28,.65,fine.g+plate.a*.44);
      color*=1.-.71*burn;
      float molten=pow(max(0.,fine.r*1.53-plate.g*.92),3.);
      molten*=smoothstep(.34,.72,plate.g)+.24;
      molten+=smoothstep(.64,.99,fine.a)*3.;
      color+=vec3(1.,.139,.008)*burn*(.036+exp(-damage*.139))*molten*2.24;
      color+=vec3(1.43,.34,.074)*collapse*exp(-abs(wellDist)*22.)*(plate.g+.31);
    }else if(shadowed){
      color=wound(wound(color,scarsA,plate),scarsB,fine);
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

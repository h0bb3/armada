import * as T from 'three';
import {vec,random} from './world.js';

export const noiseCode = `
uniform sampler2D randomMap;
float noise3(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 uv=i.xy+f.xy+vec2(37.,17.)*i.z;
  vec2 a=textureLod(randomMap,(uv+.5)/256.,0.).rg;
  return mix(a.x,a.y,f.z);
}
float fbm(vec3 p) {
  float n=0., amp=.52;
  for(int i=0;i<8;i++){
    n+=amp*noise3(p); p=p.zxy*2.045+vec3(3.12,11.8,-1.7); amp*=.49;
  }
  return n;
}
`;
export function noiseMap(){
  const data = new Uint8Array(256*256*2), r = random('dust');
  for(let i=0;i<data.length;i+=2)data[i]=r()*256;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)
    data[2*(256*y+x)+1]=data[2*((x+37)%256+256*((y+17)%256))];
  const tex=new T.DataTexture(data,256,256,T.RGFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.needsUpdate=true;
  return tex;
}
export const quadVert = `varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`;
export const bakeFrag = noiseCode+`
varying vec2 vUv;
uniform vec3 offset, dust, mist, haze;
uniform float angle;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*3.4+offset;
  float belt=abs(dot(d,normalize(vec3(angle,1.,.28))));
  float sheet=exp(-belt*belt*7.5);
  vec3 warp=vec3(fbm(p),fbm(p+21.4),fbm(p+5.25));
  vec3 q=p+1.62*warp;
  float gas=fbm(q*1.63);
  float veil=fbm(q*3.7+warp*2.7);
  float grit=fbm(q*14.);
  float ridges=abs(gas-.48);
  float cut=fbm(p*2.7+2.7*warp);
  float band=exp(-belt*belt*2.25)*(.4+.9*warp.z);
  float fog=pow(clamp((gas-.22)*1.78,0.,1.),2.)*(.25+sheet);
  float tendril=pow(max(0.,1.-ridges*4.4),5.)*.18;
  float cloud=(fog+tendril*band)*(.5+grit)*(.7+veil)*(.18+1.24*sheet);
  vec3 color=mix(mist,dust,smoothstep(.35,.68,warp.y));
  color=mix(color,haze,smoothstep(.48,.75,veil)*.74);
  vec3 nebula=color*cloud*mix(.08,1.3,smoothstep(.30,.59,cut));
  nebula+=mist*pow(veil,4.)*band*.45;
  nebula+=haze*pow(max(0.,cut-.22),3.)*sheet*.69;
  float stars=pow(noise3(d*1390.),13.)*.42+pow(noise3(d*794.),12.)*.35;
  nebula+=vec3(.57,.72,1.)*stars*pow(veil,2.)*(.14+sheet*1.7);
  // Store dark values with more precision on 8-bit hardware.
  gl_FragColor=vec4(sqrt(clamp(nebula,0.,1.)),1.);
}`;
// The same continuous 3D field is sampled on a sphere, with a second
// independent atmosphere layer. No seam at the longitude discontinuity.
export const planetFrag=noiseCode+`
varying vec2 vUv;
uniform vec3 offset;
uniform float bands;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*4.3+offset;
  float curl=fbm(p*1.35);
  vec3 q=p+vec3(fbm(p+13.),curl,fbm(p+29.))*1.41;
  float n=fbm(q*1.87);
  float terrain=fbm(p*.84+.48*curl);
  float clouds=fbm(q*3.6+1.28*n);
  float stria=fbm(vec3(q.x*.74,25.*p.y+curl*6.+n*9.,q.z*.74));
  float high=fbm(q*15.+clouds);
  float sea=terrain+.104*(n-.5)+.086*(high-.5);
  float land=smoothstep(.508,.518,sea);
  float atmosphere=smoothstep(.49,.74,n*.56+clouds*.32+high*.12);
  float lat=d.y*22.+curl*1.8+clouds;
  float jet=.4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4);
  gl_FragColor=vec4(mix(land*(.46+.33*high+.21*clouds),jet,bands),
    mix(atmosphere,clamp(stria*.9+.24*sin(lat*4.)+.4*clouds-.28,0.,1.),bands),
    high*.45+clouds*.55,1.);
}`;
// Belts sheared by the wind, with fine eddies along their edges. The first
// planet has a few broad waves that repeat.
export const calmPlanet=planetFrag.replace('float high=',`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace('.4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)','.4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)')
  .replace('stria*.9+.24*sin(lat*4.)+.4*clouds-.28','(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)');
if(calmPlanet.length<planetFrag.length+200)throw Error('Planet shader has changed');
export const skyCoord=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;
export function bake(renderer,uniforms,fragmentShader,width) {
  const target=new T.WebGLRenderTarget(width,width/2,{depthBuffer:false,wrapS:T.RepeatWrapping,
    minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader:quadVert,fragmentShader,depthTest:false}));
  quad.frustumCulled=false;
  const prev=renderer.getRenderTarget(),stereo=renderer.xr.enabled;
  try{
    renderer.xr.enabled=false;
    renderer.setRenderTarget(target);renderer.render(quad,new T.Camera());
  }finally{
    renderer.setRenderTarget(prev);renderer.xr.enabled=stereo;
    quad.material.dispose();quad.geometry.dispose();
  }
  return target;
}
const skyVert=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`;
const skyFrag=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+skyCoord+`vec3 panorama(sampler2D map,vec2 uv){
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(map,uv,dx,dy).rgb;
}
vec3 hash33(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
vec3 stars(vec3 d,float k,float threshold,float scale){
  vec3 p=d*k+seed;
  vec3 c=floor(p),r=hash33(c);
  float f=length(fract(p)-.12-.76*r);
  float br=fract(98.32*r.x+65.53*r.y);
  float v=smoothstep(threshold,1.,br);
  float sz=scale*(.47+.5*r.z);
  float l=exp(-f*f/(sz*sz));
  return mix(vec3(.4,.72,1.3),vec3(1.,.75,.52),r.z)*v*(l*2.4+.064*exp(-f*f/(sz*sz*10.)));
}
float rings(float r){
  float t=(r-1.15)*ringWidth;
  float a=smoothstep(0.,.115,t)*(1.-smoothstep(.84,1.,t));
  float streak=.065*sin(109.*t+seed)+.045*sin(t*377.+sin(t*160.)*2.)+.042*sin(t*721.+seed);
  float footprint=fwidth(t);
  a*=.49+.15*sin(21.*t+seed)+.09*sin(43.*t+seed)+streak*(1.-smoothstep(.0012,.008,footprint));
  a*=1.-.94*smoothstep(.49,.5,t)*(1.-smoothstep(.55,.559,t));
  a*=1.-.84*smoothstep(.74,.742,t)*(1.-smoothstep(.751,.754,t));
  return (a+.1*smoothstep(1.02,1.026,t)*(1.-smoothstep(1.028,1.034,t)))*(1.-smoothstep(.011,.078,footprint));
}
vec3 satellite(vec3 col,vec3 d,vec3 center,float radius){
  float q=dot(d,center);
  vec3 delta=d*q-center;float h=length(delta)/radius;
  if(h>1.||q<0.)return col;
  vec3 n=delta/radius-d*sqrt(max(0.,1.-h*h));
  vec3 tex=panorama(globe,coord(n));
  vec3 light=normalize(sun-.74*center+vec3(.03,.27,0.));
  float sunlit=pow(max(0.,dot(n,light)),.84);
  return vec3(.005,.007,.014)+vec3(.76,.67,.59)*sunlit*(.05+tex.x*.33+tex.z*.48)
    +vec3(.064,.12,.19)*pow(h,13.)*max(0.,dot(n,light)+.24);
}
void main(){
  vec3 d=normalize(ray);
  vec2 uv=coord(d);
  vec3 bg=panorama(deepMap,uv);
  vec3 col=vec3(.0012,.0023,.0054)+bg*bg*.48;
  col+=stars(d,156.,.74,.105)*.71+stars(d,395.,.84,.138)*.33+stars(d,78.,.87,.083)*1.24;
  float sd=length(d-sun);
  col+=starColor*starColor*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.)+3.*exp(-sd*87.));
  col+=starColor*5.8*(1.-smoothstep(.013,.015,sd));
  col=satellite(col,d,moonB,moonSize*.58);
  float q=dot(d,planet);
  vec3 delta=d*q-planet;
  float h=length(delta)/size;
  float hit=100.;
  if(q>0.){
    vec3 terminator=normalize(delta);
    float day=clamp(dot(terminator,sun)+.32,.0,1.);
    col+=tint*pow(day,.74)*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.));
    if(h<1.){
      float z=sqrt(max(0.,1.-h*h));
      vec3 n=delta/size-d*z;
      hit=q-z*size;
      vec3 m=tilt*n;
      vec2 uvP=coord(m)+vec2(spin,0.);
      vec3 tex=panorama(globe,uvP);
      vec3 key=normalize(sun-planet*.74+vec3(.04,.19,0.));
      float shade=dot(n,key);
      float lit=smoothstep(-.16,.5,shade);
      float diff=pow(max(shade,0.),.67);
      float shadow=-dot(n,ringN)/dot(key,ringN);
      if(shadow>0.)diff*=1.-dustBands*.86*rings(length(n+key*shadow));
      vec3 sea=mix(surface,tint,.24)*(.25+.64*tex.b);
      vec3 land=surface*(1.15+tex.b*1.6)+vec3(.16,.095,.044);
      vec3 base=mix(sea,land,tex.r);
      base=mix(base,cloud,smoothstep(.04,1.,tex.g)*.93);
      float shine=pow(max(0.,dot(reflect(-sun,n),-d)),24.)*(1.-tex.r)*(1.-tex.g);
      float atm=pow(1.-z,3.);
      vec3 night=vec3(.002,.004,.013)+tint*.024*(.2+tex.b)+base*.013;
      col=night+base*(.69*diff+.036*lit)+shine*vec3(1.,.72,.45)*.34;
      col+=tint*(.065*lit+.075*pow(1.-abs(shade),5.)+atm*.8*(.06+day));
      if(biome==2.){
        float lava=smoothstep(.35,.68,tex.b)*exp(-abs(tex.g*.72+tex.b*.55-.41)*78.);
        col+=vec3(2.44,.37,.036)*lava*(.35+.65*tex.r);
      }
      col+=vec3(.74,.86,1.)*pow(1.-z,10.)*(.04+day)*1.7;
    }
  }
  float dist=dot(planet,ringN)/dot(d,ringN);
  if(dist>0. && dist<hit){
    vec3 v=(d*dist-planet)/size;
    float r=length(v);
    if(r>1.15 && r<2.1){
      float s=dot(v,sun);
      float light=s<0.?smoothstep(.92,1.08,length(v-s*sun)):1.;
      vec3 c=mix(vec3(.7,.57,.45),tint,.37)*(.07+light*(.38+.14*sin(32.*r)));
      col=mix(col,c,rings(r)*dustBands*smoothstep(.017,.115,abs(dot(d,ringN))));
    }
  }
  col=satellite(col,d,moon,moonSize);
  if(screenOutput) col=pow(col/(1.+col),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`;
const palettes = [
  [0x12386a,0x542a55,0xd78d76,0x398fd4,0x16416a,0xb7d7e4],
  [0x12435c,0x263571,0x6bb2cd,0x4ab6d1,0x174354,0xe9d9b8],
  [0x1e3663,0x693248,0xce7f5a,0xe58645,0x7f3724,0xffd0a6],
  [0x293d68,0x2d2860,0x8882d7,0x858df8,0x2b275c,0xcdc4fb],
  [0x132d61,0x265077,0xb87347,0x42a3ff,0x173b6d,0xc0e2ff]
];
// Linear RGB, from a low amber star to a blue-white one. Keep luminance
// close across systems so the same exposure works during a battle change.
const stars=[
  [1.,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]
];
export function skyFields(world,randomMap){
  // A game may ask for a sky of its own.
  const own=world.sky,r=random((own?.seed??world.seed)+'/sky'),drawn=r.pick(palettes);
  const [mist,dust,haze,tint,surface,cloud]=drawn.map(hex=>new T.Color(hex));
  const bands=r()<.43?1:0, sun=vec(r.range(.79,.88),r.range(.018,.19),r.range(-.59,-.41)).normalize();
  const planet=vec(r.range(.06,.34),r.range(.12,.34),-1).normalize();
  const angle=r.range(-.41,.4);
  const tilt=new T.Matrix3().setFromMatrix4(new T.Matrix4().makeRotationZ(angle));
  const ringN=vec(Math.sin(angle),Math.cos(angle),r.range(.28,.65)).normalize();
  const size=r.range(.31,.445);
  const fields={randomMap,mist,dust,haze,tint,surface,cloud,planet,sun,tilt,ringN,angle:r.range(-.53,.61),
    offset:vec(r()*91,r()*73,r()*63),size,bands,dustBands:r.range(.39,.91),spin:0,
    seed:r()*49,moonSize:r.range(.042,.078),screenOutput:false,
    moon:vec(.62,r.range(.13,.36),-.92).normalize(),moonB:vec(-.35,.028,-.93).normalize(),
    ringWidth:r.range(1.21,2.38)};
  // Independent system roll keeps the same fleet and shot choreography
  // when expanding the catalogue of astronomical environments.
  const orbit=random((own?.seed??world.seed)+'/system');
  const biome=fields.biome=own?.biome??Math.floor(orbit()*5);
  if(biome===1){ // A pale planet rising from below the orbital plane.
    planet.set(orbit.range(.11,.37),-.54,-1).normalize();
    fields.size=.61;fields.dustBands=0;fields.bands=0;fields.moonSize*=.47;
    tint.setHex(0x56bade);surface.setHex(0x174163);cloud.setHex(0xbde7f0);
    sun.set(.64,.36,-.77).normalize();
  }else if(biome===2){ // Hot basalt, fault lines and a low amber sun.
    planet.set(.22,.15,-1).normalize();fields.size=.357;
    fields.dustBands=0;fields.bands=0;
    mist.setHex(0x632923);haze.setHex(0xf29954);tint.setHex(0xdf6025);
    surface.setHex(0x1d1011);cloud.setHex(0x543b32);
    sun.set(.85,-.129,-.58).normalize();fields.moon.set(.82,.31,-.86).normalize();
  }else if(biome===3){ // Turquoise giant in an inclined orbit.
    fields.bands=1;fields.size=.478;fields.dustBands=.36;
    planet.set(.76,.19,-1).normalize();ringN.set(-.68,.64,.34).normalize();
    sun.set(.08,.14,-1).normalize();fields.moon.set(.28,-.04,-.83).normalize();
    tint.setHex(0x52cfcd);surface.setHex(0x125561);cloud.setHex(0xd0e9ce);
    mist.setHex(0x164653);dust.setHex(0x24656e);haze.setHex(0x89b89e);
  }else if(biome===4){ // Ice giant, narrow near-vertical rings.
    planet.set(.09,.086,-1).normalize();fields.size=.256;fields.bands=1;
    fields.dustBands=.91;ringN.set(.86,.43,.45).normalize();
    fields.moon.set(.76,.07,-.76).normalize();sun.set(.55,.38,-.88).normalize();
    surface.setHex(0x325195);tint.setHex(0x8bc1ed);dust.setHex(0x552f62);
    haze.setHex(0x8687d9);
  }
  if(own?.colours)[mist,dust,haze,tint,surface,cloud].forEach((c,i)=>c.setHex(own.colours[i]));
  if(own?.planet){planet.set(...own.planet).normalize();sun.set(...own.sun).normalize();fields.size=own.size;}
  else if(biome!==0){
    planet.x+=orbit.range(-.126,.133);planet.normalize();
    fields.size*=orbit.range(.86,1.17);
    sun.y+=orbit.range(-.14,.073);sun.normalize();
  }
  fields.starColor=new T.Color(...stars[biome]);
  // There the two fleets have to be told apart, so the star dyes them less.
  if(own)fields.starColor.lerp(new T.Color(.98,.96,.96),.55);
  return fields;
}
export function skyLight({planet,size,sun,surface,tint,cloud,mist,dust,haze,starColor}){
  // The planet shader uses radius / distance. Its square is the projected
  // solid angle divided by pi. Use its actual day-side direction for phase.
  const day=sun.clone().addScaledVector(planet,-.74).add(vec(.04,.19,0)).normalize();
  const phase=.5-.5*planet.dot(day);
  const hue=c=>c.multiplyScalar(1/Math.max(.001,c.r,c.g,c.b));
  // Pale cloud tops dilute the tint of the atmosphere on the shadow side.
  const bounce=hue(tint.clone().lerp(surface,.33)).lerp(cloud,.2).multiplyScalar(size*size*(.29+.29*phase));
  const ambient=hue(mist.clone().lerp(dust,.48).lerp(haze,.16)).multiplyScalar(.027);
  return {starColor,ambient,bounce,planet,limb:Math.sqrt(1-size*size)};
}
// Fainter and greyer gas, as long exposures show it, so that the ships stand out.
const faintSky=skyFrag.replace('vec3 bg=panorama(deepMap,uv);','vec3 bg=panorama(deepMap,uv);\n  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;')
  // A thinner limb, and seas and land with less dye in them.
  .replace('vec3 base=mix(sea,land,tex.r);','vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);')
  .replace('col+=tint*(.065*lit+','col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+')
  .replace('*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))','*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))');
export function createSky(scene,renderer,world,randomMap,small,mirror){
  const fields=skyFields(world,randomMap);
  const uniforms=Object.fromEntries(Object.entries(fields).map(([k,value])=>[k,{value}]));
  const deep=bake(renderer,uniforms,bakeFrag,small?2048:4096);
  const globe=bake(renderer,uniforms,mirror?calmPlanet:planetFrag,small?1024:2048);
  uniforms.deepMap={value:deep.texture};uniforms.globe={value:globe.texture};
  const sky=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({
    uniforms,vertexShader:skyVert,fragmentShader:mirror?faintSky:skyFrag,side:T.BackSide,depthWrite:false,depthTest:false}));
  sky.frustumCulled=false;sky.renderOrder=-9999;scene.add(sky);
  world.sun=fields.sun;
  world.light=skyLight(fields);
  const around=mirror?.(renderer,uniforms);
  world.light.around=around?.texture;
  return {
    update(t,xr){uniforms.spin.value=t*.00012;uniforms.screenOutput.value=xr;},
    dispose(){scene.remove(sky);sky.geometry.dispose();sky.material.dispose();deep.dispose();globe.dispose();around?.dispose();}
  };
}

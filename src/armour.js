import * as T from 'three';
import {vec,random} from './world.js';
import {noiseCode} from './sky.js';
import {openingTime} from './breach.js';
import {bendCode} from './bend.js';
import {strainCode} from './strain.js';
import {heatCode,glowCode} from './tatters.js';
import {realHead,realBody,realLamp,realVertex} from './realism.js';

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
export function shadowAtlas(renderer,geo,rank,f,light,sharp=1){
  const n=(rank===4?1536:rank===3?1024:512)*sharp;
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
attribute float wreck,zone;
attribute vec4 tear;
attribute vec2 nozzle;
varying vec2 vent;
attribute vec4 hitA,hitB,cavity;
attribute vec4 state;
uniform sampler2D pieces;
varying vec4 scarsA,scarsB;
varying vec4 cut;
varying vec3 breachInfo;
varying float internalFace,lip;
${bendCode}
${strainCode}
varying vec2 worn;
varying float hidden,refit;
${heatCode}
vec3 rotateChunk(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout,faults;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  // Below zero it is a living ship that is on its way out of sight.
  damage=max(0.,wreck);hidden=max(0.,-wreck);blackout=mod(state.x,4.);faults=mod(floor(state.x*.25),4.);
  // How far a hull has given way, and which way.
  float load=floor(state.x/16.+.0001);worn=vec2(mod(load,256.)/255.,mod(floor(load/256.),16.));refit=floor(load/4096.);
  bool bent=worn.x>0.;
  float rowId=state.w;
  internalFace=step(31.5,zone);lip=0.;
  cut=cavity;
  bool wall=zone<0.;
  if(zone< -90.){
    float z=zone== -91.?-.0097:.0097;
    vec2 delta=cavity.yz-vec2(0.,z);
    float h=cavity.w*cavity.w-dot(delta,delta);
    float x=cavity.x-sqrt(max(0.,h));
    if(h<=0.||x<-.006||x>position.x+.0015){gl_Position=vec4(0.,0.,2.,1.);return;}
    float r=x<.0365?.0075:x>position.x-.012?.0055:.004;
    vec2 yz=position.yz*r+vec2(0.,z);
    delta=cavity.yz-yz;
    p=vec3(cavity.x-sqrt(max(0.,cavity.w*cavity.w-dot(delta,delta))),yz);
    vLocal=p;n=normalize(cavity.xyz-p);rawNormal=n;
  }else if(wall&&state.y<${openingTime}){gl_Position=vec4(0.,0.,2.,1.);return;}
  breachInfo=vec3(state.yz,wall?1.:0.);
  scarsA=hitA;scarsB=hitB;
  vec3 side0=vec3(0.),up0=vec3(0.);
  if(bent&&zone> -90.){
    // Three points of the surface give its new slope.
    side0=normalize(cross(n,abs(n.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));up0=cross(n,side0);
    p=strained(position,worn.x,worn.y);
    n=normalize(cross(strained(position+side0*.002,worn.x,worn.y)-p,strained(position+up0*.002,worn.x,worn.y)-p));
  }
  if(wreck>0.){
    ivec2 tile=ivec2(int(wall?-zone-1.:mod(zone,32.))*2,int(rowId));
    vec4 quat=texelFetch(pieces,tile,0),shift=texelFetch(pieces,tile+ivec2(1,0),0);
    int seams=int(shift.w);
    if(shift.w<0.||(internalFace>.5&&(int(zone/32.)&seams)==0)){
      gl_Position=vec4(0.,0.,2.,1.);return;
    }
    float age=wreck-fract(shift.w);
    bool heavy=hitB.w>=0.;
    // Where it burned, and the time since the plating here let go.
    scarsB=vec4(age,1.,0.,0.);
    ivec2 row=ivec2(tile.x/2*3,int(heavy?hitB.w:-2.-hitB.w));
    vec4 crook=vec4(0.),seat=vec4(0.);
    if(hitB.w!=-1.){
      crook=texelFetch(bends,row,0);seat=texelFetch(bends,row+ivec2(1,0),0);
      scarsB=vec4(wreck-crook.w,burnt(position,hitA.xyz,texelFetch(bends,row+ivec2(2,0),0)),0.,0.);
    }
    if(heavy){
      // Three points of the surface give its new slope.
      vec3 side=normalize(cross(n,abs(n.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),up=cross(n,side);
      vec3 whole=p;
      p=deform(whole,wreck,crook,seat);
      n=normalize(cross(deform(whole+side*.002,wreck,crook,seat)-p,deform(whole+up*.002,wreck,crook,seat)-p));
      age=(wreck-crook.w)*.3;
    }else{
      float fold=smoothstep(-.04,.29,age);
      p.y+=sin(10.*p.x-.65)*.012*fold;
    }
    if((int(tear.w)&seams)!=0){
      // Low frequency torsion, then individual teeth. Model-space phase
      // keeps the cap, outer plating and neighbouring triangles stitched.
      vec3 phase=position.yzx*87.+position.zxy*61.+rowId*2.39;
      vec3 buckle=sin(phase)+.58*sin(phase.yzx*2.14);
      vec3 teeth=sin(position*477.+phase.zxy*3.4+rowId);
      float curl=smoothstep(-.055,.24,age+.072*buckle.z);
      lip=2.*fract(tear.w)*curl;
      p+=tear.xyz*curl+lip*(.008*buckle+.0046*teeth);
    }
    p=rotateChunk(p,quat)+shift.xyz;
    n=rotateChunk(n,quat);
  }else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragmentShader=noiseCode+glowCode+`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,lip;
varying vec4 cut;
varying vec3 breachInfo;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout,faults;
varying vec2 worn;
varying float hidden,refit;
uniform vec3 key,sideColor,burstA,burstB;
uniform vec3 starColor,nebula,planetLight,planetDir;
uniform float planetLimb;
uniform bool reflections,gem;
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
  // A cloak takes the plates away in flakes with a bright edge.
  float flake=1.;
  if(hidden>0.){
    flake=.8*noise3(vLocal*vec3(23.,41.,41.))+.2*noise3(vLocal*vec3(97.,151.,151.))-hidden*1.02;
    if(flake<0.)discard;
  }
  // The cut is welded to the unbroken local surface. Both halves and their
  // fracture cells retain it after the lens has faded or the camera jumps.
  float cutDist=length(vLocal-cut.xyz)-cut.w;
  bool wall=breachInfo.z>.5;
  if(cut.w>0.){
    if(!wall&&cutDist<0.)discard;
    if((vLocal.x-cut.x)*breachInfo.y<0.)discard;
  }
  // Plates have gone where the hull gave way. What is under them shows.
  float torn=0.;
  if(worn.x>.12&&!wall&&internalFace<.5){
    float gash=noise3(vLocal*vec3(11.,25.,25.)+worn.y*3.7)+.35*noise3(vLocal*vec3(43.,79.,79.)+worn.y);
    torn=gash-(1.13-.42*worn.x);
    if(torn>.07)discard;
  }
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
    if(mod(faults,2.)>.5)ready=0.;
    vec3 ionHue=sideColor.r>sideColor.b?vec3(1.,.165,.026):vec3(.023,.361,1.);
    if(gem)ionHue=pow(sideColor/max(sideColor.r,max(sideColor.g,sideColor.b)),vec3(1.7));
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
    if(lip>0.||internalFace>.5)n=normalize(cross(dp1,dp2));
    vec3 p1=cross(dp2,n),p2=cross(n,dp1);
    float det=dot(dp1,p1);
    float relief=plate.r+.3*fine.r;
    vec3 grad=dFdx(relief)*p1+dFdy(relief)*p2;
    n=normalize(n-sign(det)*grad*(gem?.012:.046)/max(.00004,abs(det)));
    float rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
    float direct=shadowed?visibility():1.;
    if(damage>0.)direct=mix(direct,.87,min(1.,damage));
    float diff=max(0.,dot(n,key));
    vec3 halfV=normalize(v+key);
    float spec=pow(max(0.,dot(n,halfV)),gem?96.:mix(148.,19.,plate.b));
    float edge=max(0.,dot(n,normalize(vec3(-.57,.14,.77))));
    float detail=(plate.g*1.41+.12)*(.58+fine.g*.69);
    // The third fleet is cut from dark glass, without panels or rivets.
    if(gem)detail=.62+.5*plate.g+.24*fine.g;
    base*=detail;
    vec3 env=vec3(.032,.048,.075)+nebula+vec3(.086,.119,.155)*max(n.y,0.);
    env+=vec3(.043,.082,.113)*edge*edge;
    float facing=dot(n,planetDir);
    env+=planetLight*max(0.,.21+.79*facing);
    color=base*(env+starColor*diff*1.86*direct);
    color+=mix(starColor,vec3(.84),.32)*spec*(.39+.65*plate.a)*direct;
    color+=(vec3(.058,.093,.132)+nebula)*rim*(.25+diff)*(.36+.64*direct);
    if(gem){
      // Thin film colours slide over the facets. Lit cracks run inside them.
      float graze=1.-clamp(dot(v,n),0.,1.);
      vec3 film=.5+.5*cos(6.283*(graze*.8+vLocal.x*.3+vec3(.62,.38,.2)));
      film=mix(film,sideColor,.45)*vec3(.8,.75,1.);
      color+=film*graze*graze*(env*1.1+starColor*(.02+.13*diff*direct));
      color+=starColor*spec*.5*direct;
      if(!small){
        // One octave where reflections are off, three on a full screen.
        float vein=noise3(vLocal*vec3(9.,21.,21.)+3.7),lit=.55;
        if(reflections){
          vein=abs(vein+.4*noise3(vLocal*vec3(31.,57.,57.))-.72);
          lit=smoothstep(.35,.75,noise3(vLocal*vec3(5.,11.,11.)+8.1));
        }else vein=abs(vein-.55);
        color+=sideColor*exp(-vein*190.)*1.1*lit*exp(-damage*.6);
      }
    }
    if(reflections){
      // Broaden the reflected limb on rough panels. Mobile, XR and reduced
      // render scales keep the diffuse bounce without this specular lobe.
      float alignment=dot(reflect(-v,n),planetDir);
      float blur=.06+.24*plate.b;
      float disc=smoothstep(planetLimb-blur,planetLimb+blur,alignment);
      color+=planetLight*(.32*rim*max(facing,0.)+disc*(.18+.31*rim));
    }
    color+=plate.a*plate.a*vec3(.09,.1,.11)*diff*direct;
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(base+.13);
    if(damage>0.){
      // MSAA can sample outside a slender splinter. Bound the interpolant
      // before exponentiation so one subpixel cannot flood the bloom pass.
      float rimHeat=clamp(lip,0.,1.);
      float hot=smoothstep(.28,.66,plate.r*.48+fine.r*.34+fine.a*.61);
      float vein=.5+.5*sin(dot(vLocal,vec3(117.,82.,62.))+3.1*plate.g);
      float edgeHeat=pow(rimHeat,7.)*(.11+hot*3.84);
      float cavities=internalFace*(.021+.69*hot*hot);
      // Hot only where it burned, and dark again after some three seconds.
      float burned=clamp(scarsB.y*1.25+(hot-.5)*.35*step(.02,scarsB.y),0.,1.);
      float heat=(edgeHeat+cavities)*(.21+vein*vein)*burned*glow(scarsB.x);
      color*=1.-.61*max(internalFace,rimHeat);
      color+=vec3(2.47,.26,.014)*heat+vec3(.39,.27,.078)*heat*heat;
    }else if(shadowed){
      color=wound(wound(color,scarsA,plate),scarsB,fine);
    }
  }else{
    if(blackout>0.)color*=.014+.986*smoothstep(0.,.09,abs(vLocal.x+.5-blackout*.7)-.45);
    if(faults>1.5)color*=.045;
    if(damage>0.)color*=exp(-damage*5.);
  }
  if(worn.x>.12&&torn> -.2){
    color*=1.-.9*smoothstep(-.2,.02,torn);
    // Only here and there does a lip of the gash still glow.
    float ember=smoothstep(.62,.95,noise3(vLocal*vec3(9.,17.,17.)+worn.y*1.3+4.));
    color+=vec3(1.35,.2,.024)*smoothstep(.03,.068,torn)*(.05+.95*ember)*(.3+.7*noise3(vLocal*vec3(31.,53.,53.)))*exp(-damage*.5);
  }
  if(cut.w>0.&&cutDist<.071){
    float age=max(0.,breachInfo.x);
    vec3 local=vLocal-cut.xyz;
    vec2 st=vec2(atan(local.z,local.x),local.y*10.);
    vec3 vein=vLocal*51.;
    float melt=noise3(vein)+.43*noise3(vein*3.23)+.19*noise3(vein*7.4);
    st+=vec2(melt-.8,noise3(vein.yzx*.53)-.5)*.064;
    vec4 slag=texture2D(atlas,st*vec2(.34,.48));
    vec4 crust=texture2D(atlas,st.yx*vec2(1.32,.93)+vLocal.xz*.87);
    float wave=noise3(vein*2.7+vec3(melt,age*1.8,melt));
    float cooling=exp(-max(0.,age-3.1)*.32);
    float heat;
    if(wall){
      // Scorched decks, ribs, and narrow channels of liquid metal recessed
      // behind the bright torn edge. Keep open space between disconnected bays.
      float metal=smoothstep(.22,.75,slag.r*.45+crust.a*.57+crust.r*.74);
      // Broken strata follow the frozen flow. The edges catch the light
      // independently of the embers, even after the cut has gone cold.
      float fissure=abs(melt-.84+.17*(crust.g-.5));
      float frame=exp(-abs(fissure-.054)*29.)*metal;
      float cavity=smoothstep(.013,.14,fissure)*smoothstep(.17,.61,slag.g);
      float light=.22+.76*max(dot(key,n),0.);
      vec3 fill=starColor*light+nebula*2.+planetLight*max(0.,dot(n,planetDir));
      color=mix(vec3(.012,.014,.018),vec3(.06,.069,.081),cavity*metal)*fill;
      color+=vec3(.073,.086,.099)*frame*fill;
      float magma=smoothstep(.72,1.31,melt+.17*(wave-.5));
      heat=(.042+frame*(.05+.28*wave)+crust.a*.14+slag.a*.24)*(.09+1.64*metal*metal);
      heat+=magma*(.66+wave+metal*.68)+.45*exp(-abs(melt-.87)*41.);
    }else{
      float d=max(0.,cutDist);
      color*=.15+.85*smoothstep(.004,.069,d);
      heat=(.15+1.42*wave+slag.a)*exp(-d*(207.-99.*melt))+1.78*exp(-d*690.);
    }
    heat=clamp(heat*cooling,0.,3.7);
    color+=heat*vec3(2.17,.174,.009)+heat*heat*vec3(.38,.275,.048);
  }
  if(hidden>0.)color+=(sideColor+vec3(.08))*.7*exp(-flake*34.)*min(1.,hidden*6.);
  float fog=1.-exp(-dist*.00056);
  color=mix(color,vec3(.021,.035,.057),fog*(1.-lamp));
  if(screenOutput) color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;
// The realistic look keeps the engines, wounds, embers and cuts of this
// shader and replaces how plating and lamps are lit.
function swap(source,from,to,part){
  const a=source.indexOf(from),b=source.indexOf(to,a+1);
  if(a<0||b<0)throw Error('Hull shader has changed');
  return source.slice(0,a)+part+source.slice(b);
}
function put(source,from,part){
  if(!source.includes(from))throw Error('Hull shader has changed');
  return source.replace(from,()=>part);
}
// Every vertex knows which welded piece it belongs to (pieces.js). A wreck
// reads the body that carries the piece. After a gravity cut, the plates that
// lost their hold are drawn by an instance of their own.
function pieced(){
  let s=vertexShader.replace(/\bzone\b/g,'area');
  s=put(s,'attribute float wreck,area;','attribute float wreck,zone;\nfloat area,tag;');
  s=put(s,'void main(){',`varying float tile;
void main(){
  area=zone;tag=0.;
  if(abs(zone)>4095.){
    float code=zone<0.?-zone-1.:zone;
    tag=floor(code/4096.);code-=tag*4096.;area=zone<0.?-1.-code:code;
  }`);
  s=put(s,'int(wall?-area-1.:mod(area,32.))*2','int(max(tag-1.,0.))*2');
  s=put(s,'  if(wreck>0.){\n',`  bool plates=state.z>1.5;
  if(plates)breachInfo.y=0.;
  if(wreck<=0.&&state.w>=0.&&tag>0.&&state.y>=${openingTime}){
    ivec2 at=ivec2(int(tag-1.)*2,int(state.w));
    vec4 shift=texelFetch(pieces,at+ivec2(1,0),0);
    if((shift.w>=0.)!=plates){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(plates){
      vec4 quat=texelFetch(pieces,at,0);
      p=rotateChunk(p,quat)+shift.xyz;n=rotateChunk(n,quat);
      damage=.001+state.y-${openingTime};
    }
  }else if(plates){gl_Position=vec4(0.,0.,2.,1.);return;}
  if(wreck>0.){
`);
  return put(s,'vec4 world=instanceMatrix*',realVertex+'\n  vec4 world=instanceMatrix*');
}
let realShader,realHull;
function realistic(){
  if(realShader)return realShader;
  let s=swap(fragmentShader,'  }else if(lamp<.5){','    if(damage>0.){\n      // MSAA',realBody);
  s=swap(s,'  }else{\n    if(blackout>0.)color*=.014','    if(blackout>0.)color*=.014',realLamp);
  for(const [from,part] of [
    ['void main(){','void main(){\n  vec4 plate=vec4(0.),fine=vec4(0.);vec3 even0=normalize(rawNormal);'],
    ['vec3 fire(vec3 p',realHead+'vec3 fire(vec3 p'],['exp(-dist*.00056)','exp(-dist*.0002)']])s=put(s,from,part);
  return realShader=s;
}
export function hullMaterial(common,shadow,small,sideColor,gem=false,real=null){
  return new T.ShaderMaterial({vertexShader:real?realHull??=pieced():vertexShader,fragmentShader:real?realistic():fragmentShader,vertexColors:true,
    uniforms:{...common,small:{value:small},sideColor:{value:sideColor},gem:{value:gem},
      shadowed:{value:!!shadow},shadow:{value:shadow?.projection||new T.Matrix4()},
      depthMap:{value:shadow?.target.depthTexture||null},
      ...real&&{make:{value:real.make},seam:{value:real.seam},shaded:{value:!!real.shade},shadeMap:{value:real.shade?.target.texture??null},
        shadeLo:{value:real.shade?.lo??vec()},shadeSize:{value:real.shade?.size??vec(1,1,1)}}}});
}

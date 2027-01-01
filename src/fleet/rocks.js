import * as T from 'three';
import {random,vec,smoothstep} from '../world.js';
import {noiseCode} from '../sky.js';
import {where} from './field.js';

// The stones of a belt and of the narrows (field.js says where they are). Five of
// them, as unlike each other as the ones that have been photographed: a battered
// potato, a shard with flat sides, two that have grown together, a heap of rubble and
// one with a bite out of it. Every stone of a field is one of them, pulled out of shape
// and with its own colour, turn and size.
const steps=[16,8,4,2]; // how often each side of the first body is cut, near to far
const lattice=Float32Array.from({length:4096},random('grit'));
const at=(x,y,z)=>lattice[(x*73+y*179+z*283)&4095],ease=x=>x*x*(3-2*x);
function noise(x,y,z){
  const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=ease(x-i),b=ease(y-j),c=ease(z-k),l=(p,q,t)=>p+(q-p)*t;
  return l(l(l(at(i,j,k),at(i+1,j,k),a),l(at(i,j+1,k),at(i+1,j+1,k),a),b),l(l(at(i,j,k+1),at(i+1,j,k+1),a),l(at(i,j+1,k+1),at(i+1,j+1,k+1),a),b),c)*2-1;
}
const makes=[
  {lumps:9,lump:.2,pits:16,pit:[.1,.42],deep:.2,rough:.1,cuts:0,body:[1.18,.86,.95]},
  {lumps:3,lump:.14,pits:3,pit:[.1,.2],deep:.1,rough:.09,cuts:13,body:[1.25,.7,.9]},
  {lumps:4,lump:.1,pits:9,pit:[.1,.3],deep:.16,rough:.09,cuts:2,body:[1,1,1],two:true},
  {lumps:26,lump:.17,pits:2,pit:[.15,.3],deep:.12,rough:.16,cuts:0,body:[1,.84,1]},
  {lumps:5,lump:.16,pits:7,pit:[.12,.3],deep:.18,rough:.09,cuts:3,body:[1.05,.9,1.1],bite:.72}];
export const shapes=makes.length;
// How far out the stone goes in a direction, and how deep in a pit that is.
function carve(m,r){
  const way=()=>vec(r.range(-1,1),r.range(-1,1),r.range(-1,1)).normalize(),list=(n,f)=>Array.from({length:n},f),off=r()*90;
  const lumps=list(m.lumps,()=>({n:way(),s:r.range(-.5,1)*m.lump,w:m.lumps>20?r.range(14,46):r.range(2,7)})),cuts=list(m.cuts,()=>({n:way(),d:r.range(.66,.9)}));
  const pits=list(m.pits,()=>({n:way(),a:r.range(...m.pit)}));if(m.bite)pits.push({n:way(),a:m.bite});
  const two=vec(.52,.1,0);
  return n=>{
    let k=1,pit=0;
    // Two bodies that touch, the way out of whichever goes farther.
    if(m.two){const out=(c,s)=>{const b=n.dot(c),h=b*b-c.lengthSq()+s*s;return h<0?0:b+Math.sqrt(h);};k=Math.max(out(two,.66),out(vec(-.5,-.06,.05),.52),.3);}
    for(const l of lumps)k+=l.s*Math.exp((n.dot(l.n)-1)*l.w);
    for(const p of pits){const x=Math.acos(Math.min(1,n.dot(p.n)))/p.a;if(x>1.7)continue;
      const bowl=x<1?1-x*x:0;k+=p.a*m.deep*(.42*Math.exp(-((x-1)**2)*16)-1.5*bowl);pit=Math.max(pit,bowl);}
    for(const c of cuts){const d=n.dot(c.n)*k;if(d>c.d)k*=1-(1-c.d/d)*.9;}
    k+=m.rough*(.6*noise(n.x*2.4+off,n.y*2.4,n.z*2.4)+.34*noise(n.x*6+off,n.y*6,n.z*6)+.18*noise(n.x*14+off,n.y*14,n.z*14));
    return [Math.max(.2,k),pit];
  };
}
// One stone, near and far. The corners of each coarser one are corners of the finest,
// with the same light on them, so nothing is seen of the change. Made once.
function hew(m,i){
  const r=random('stone/'+i),out=carve(m,r),known=new Map(),key=p=>`${Math.round(p.x*1e4)},${Math.round(p.y*1e4)},${Math.round(p.z*1e4)}`;let reach=0;
  return {levels:steps.map((cut,level)=>{
    const geo=new T.IcosahedronGeometry(1,cut-1),from=geo.attributes.position,index=[],seen=new Map(),list=[],p=vec();
    for(let j=0;j<from.count;j++){
      p.fromBufferAttribute(from,j).normalize();const k=key(p);
      if(!seen.has(k)){
        if(!known.has(k)){const [far,pit]=out(p);known.set(k,{at:vec(p.x*m.body[0],p.y*m.body[1],p.z*m.body[2]).multiplyScalar(far),n:vec(),pit});}
        seen.set(k,list.length);list.push(known.get(k));
      }
      index.push(seen.get(k));
    }
    if(!level){
      const u=vec(),v=vec();
      for(let j=0;j<index.length;j+=3){const [a,b,c]=[0,1,2].map(q=>list[index[j+q]]);u.subVectors(b.at,a.at);v.subVectors(c.at,a.at).cross(u).negate();for(const q of [a,b,c])q.n.add(v);}
      for(const q of list){q.n.normalize();reach=Math.max(reach,q.at.length());}
    }
    geo.dispose();
    return {index,position:list.flatMap(q=>q.at.toArray()),normal:list.flatMap(q=>q.n.toArray()),pit:list.map(q=>q.pit)};
  }),reach};
}
let hewn=null;
export const stones=()=>hewn??=makes.map(hew);

const vertex=`attribute vec3 tint;attribute vec4 look;attribute float pit;
uniform vec3 burstA,burstB;uniform float wattA,wattB;
varying vec3 n,q,world,paint,boom;varying vec3 mark;varying float deep,hollow;
vec3 fire(vec3 p,float w,vec3 at,vec3 m){vec3 d=p-at;float s=dot(d,d)+60.;return vec3(1.,.62,.34)*(.5*w*max(0.,dot(d,m)/sqrt(s)+.1)/s);}
void main(){
  mat3 m=mat3(instanceMatrix);vec4 p=instanceMatrix*vec4(position,1.);
  n=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
  q=position*look.x+look.z;world=p.xyz;paint=tint;mark=vec3(look.y*min(.5,length(m[0])*.05),look.w,look.y);hollow=pit;
  boom=min(fire(burstA,wattA,world,n)+fire(burstB,wattB,world,n),vec3(2.2));
  gl_Position=projectionMatrix*viewMatrix*p;deep=gl_Position.w;}`;
const fragment=noiseCode+`uniform vec3 sun,glow,air,bounce,planet;
varying vec3 n,q,world,paint,boom;varying vec3 mark;varying float deep,hollow;
// Grain finer than a pixel is only noise: it goes grey before that.
float grain(vec3 p,float much,float step){return mix(.5,noise3(p*much),1.-smoothstep(.34,.85,step*much));}
void main(){
  vec3 m=normalize(n);
  float step=max(length(dFdx(q)),length(dFdy(q))),broad=noise3(q*.9),grit=grain(q+9.,3.7,step)*.6+grain(q,9.1,step)*.4;
  #ifdef NEAR
  float fine=grain(q,23.,step)*.55+grain(q,51.,step)*.45;
  // The light finds every bump: the slope of the grain, from one pixel to the next.
  float h=(grit*.9+fine*.34)*mark.x;
  vec3 dx=dFdx(world),dy=dFdy(world),a=cross(dy,m),b=cross(m,dx);float det=dot(dx,a);
  m=normalize(abs(det)*m-sign(det)*(dFdx(h)*a+dFdy(h)*b)+m*1e-7);
  grit=mix(grit,fine,.4*mark.z);
  #endif
  float lit=max(0.,dot(m,sun)+.04);lit=mix(lit,sqrt(lit),.35)*smoothstep(-.12,.1,dot(normalize(n),sun));
  // Dust lies pale on the heights, and the floors of the pits are in the dark.
  vec3 s=paint*(.5+.85*grit)*(1.-.42*hollow);
  s=mix(s,s*vec3(1.2,1.01,.86),smoothstep(.52,.78,broad)*.7);s=mix(s,vec3(dot(s,vec3(.33)))*1.45,smoothstep(.66,.8,noise3(q*1.7+31.))*.55);
  vec3 c=s*(glow*1.8*lit+boom+air*(1.1+.5*m.y)+bounce*max(0.,.25+.75*dot(m,planet)));
  // What is far off goes a little towards the colour of the sky, and lies behind.
  gl_FragColor=vec4(mix(c,air*.34,smoothstep(420.,1500.,deep)*.6),1.);
  // A stone in front of the lens thins out, or nothing of the battle is seen. Last, for no
  // slope can be asked for after it.
  if(deep<mark.y&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(mark.y*.35,mark.y,deep))discard;
}`;

// Draws a field. Each stone is a copy of one of the five, in one of four finenesses by
// how large it is on the screen, and what is outside the picture is left out. The grain
// of the finest comes little by little, so that nobody sees it change.
export function quarry(scene,w,field,randomMap,small){
  const all=field.stones.filter(s=>!s.ice),light=w.light,up=x=>({value:x}),hue=light?.starColor??light?.sun,bare=c=>c??new T.Color(0);
  const uniforms={randomMap:up(randomMap),sun:up((w.sun??vec(.4,.6,.2)).clone().normalize()),glow:up((hue?new T.Color(hue.r??hue.x,hue.g??hue.y,hue.b??hue.z):new T.Color(1,.92,.82))),
    air:up(new T.Color(.045,.05,.06).add(bare(light?.ambient))),bounce:up(bare(light?.bounce).clone()),planet:up(light?.planet??vec(0,1,0)),burstA:up(vec()),burstB:up(vec()),wattA:up(0),wattB:up(0)};
  const plain=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment}),near=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,defines:{NEAR:''}});
  const sizes=stones(),meshes=sizes.map((s,kind)=>s.levels.map((g,level)=>{
    const most=all.filter(a=>a.shape===kind).length;if(!most)return null;
    const geo=new T.BufferGeometry();geo.setIndex(g.index);for(const [k,n] of [['position',3],['normal',3],['pit',1]])geo.setAttribute(k,new T.BufferAttribute(Float32Array.from(g[k]),n));
    for(const [k,n] of [['tint',3],['look',4]]){const a=new T.InstancedBufferAttribute(new Float32Array(most*n),n);a.setUsage(T.DynamicDrawUsage);geo.setAttribute(k,a);}
    const mesh=new T.InstancedMesh(geo,level?plain:near,most);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;mesh.count=0;scene.add(mesh);return mesh;
  }));
  const list=meshes.flat().filter(Boolean),p=vec(),turn=new T.Quaternion(),scale=vec(),m=new T.Matrix4(),finest=small?[48,18,6]:[40,15,5];
  return {
    uniforms,
    draw(t,flashes,eye,height,bounds){
      for(const a of list)a.count=0;
      const wide=height*eye.projectionMatrix.elements[5]/2;
      for(const s of all){
        where(s,t,p);const reach=s.reach;if(!bounds.visible(p,reach))continue;
        const px=s.r*wide/Math.max(1,bounds.depth(p)-reach*.6);if(px<.35)continue;
        const mesh=meshes[s.shape][px>finest[0]?0:px>finest[1]?1:px>finest[2]?2:3],i=mesh.count++,{tint,look}=mesh.geometry.attributes;
        turn.setFromAxisAngle(s.axis,s.k+t*s.spin);m.compose(p,turn,scale.copy(s.size));mesh.setMatrixAt(i,m);
        tint.setXYZ(i,...s.tint);look.setXYZW(i,s.grain,Math.min(1,Math.max(0,px/finest[0]-1)*.8),s.seed,s.veil);
      }
      for(const a of list){a.visible=a.count>0;if(!a.count)continue;for(const b of [a.instanceMatrix,a.geometry.attributes.tint,a.geometry.attributes.look]){b.clearUpdateRanges();b.addUpdateRange(0,a.count*b.itemSize);b.needsUpdate=true;}}
      for(const [i,k] of ['A','B'].entries()){uniforms['watt'+k].value=flashes?.[i]?.power||0;if(flashes?.[i])uniforms['burst'+k].value.copy(flashes[i].p);}
    },
    get drawn(){return list.map(a=>a.count);},
    dispose(){for(const a of list){scene.remove(a);a.geometry.dispose();a.dispose();}plain.dispose();near.dispose();}
  };
}

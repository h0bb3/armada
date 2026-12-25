import {Vector3,Vector4,Quaternion,Euler,MathUtils,BufferGeometry,Float32BufferAttribute,ShaderMaterial,Mesh,DoubleSide,Color} from 'three';
import {bulkheads,zones,zoneAt} from './fracture.js';
import {random} from './world.js';

// How a damaged ship looks while nobody shoots at it. The same cuts that part a
// hull in battle hold it here at one moment: scorched, cracked or blown apart.
// A small breakup of its own, since that of a battle never stands still.
//   1  dents and burns
//   2  the hull has parted in two or three, and a plate hangs loose
//   3  the sections lie apart in a cluster, with embers along the breaks
// nr is which one of a few ways it broke. The stern never turns, so that the
// flames of its engines still point aft.
const v=(x=0,y=0,z=0)=>new Vector3(x,y,z);
const portCut=16,starboardCut=32,deckCut=64;
export const looks=4;
export const gradeOf=hurt=>!hurt?0:hurt<.2?1:hurt<.5?2:3;
const bent=[0,.15,.24,.32],burns=[0,.6,.8,1],embers=[0,0,.4,.8];
// Which cuts have opened, and the parts that have come loose: column and side
// (1 port, 2 starboard, 3 deck).
const cracks=[{cuts:[2],loose:[[3,2]]},{cuts:[1],loose:[[2,1]]},{cuts:[0,2],loose:[[2,3]]},{cuts:[1,3],loose:[[2,2]]}];
const bursts=[{cuts:[0,1,2,3],loose:[[2,1],[3,3]]},{cuts:[0,2,3],loose:[[1,2],[3,1]]},{cuts:[0,1,3],loose:[[2,2],[2,3]]},{cuts:[1,2,3],loose:[[1,1],[3,2]]}];
const bounds=[-.514,-.302,-.074,.119,.306,.524];

export function rend({rank,family=0,grade,nr=0,dent=0}){
  const layout=bulkheads({family},rank),open=new Uint8Array(zones),cells=[],groups=[],r=random(`rend/${rank}/${grade}/${nr}`);
  const out={grade,nr,layout,open,strain:bent[grade],dent,char:burns[grade],ember:embers[grade],q:Array.from({length:zones},()=>new Quaternion()),at:Array.from({length:zones},()=>v()),cells};
  if(grade<2){for(let i=0;i<zones;i++)cells.push(0);return handle(out);}
  const far=grade>2,{cuts,loose}=(far?bursts:cracks)[nr%looks],turn=new Euler();
  const add=(center,q,move)=>groups.push({q,at:center.clone().add(move).sub(center.clone().applyQuaternion(q))})-1;
  // The sections from the stern on. Each one lies a little further out, and
  // leans the other way than the one before.
  let from=0,section=0,ahead=0,lean=r()<.5?1:-1;const of=[];
  for(let col=0;col<5;col++){
    if(!col||cuts.includes(col-1)){
      let to=col;while(to<4&&!cuts.includes(to))to++;
      const center=v((bounds[col]+bounds[to+1])/2,0,0);
      if(!col)section=add(center,new Quaternion(),v());
      else{
        const yaw=lean*r.range(...far?[.1,.17]:[.035,.06]),pitch=r.range(-1,1)*(far?.09:.03),roll=r.range(...far?[.1,.3]:[.02,.07])*(r()<.5?1:-1);
        ahead+=far?r.range(.078,.092):r.range(.042,.05);
        section=add(center,new Quaternion().setFromEuler(turn.set(roll,yaw,pitch)),v(ahead,r.range(-1,1)*(far?.024:.006),-lean*r.range(...far?[.014,.034]:[.002,.007])));
        lean=-lean;
      }
      from=col;
    }
    of.push(section);
  }
  for(let i=0;i<zones;i++)cells.push(of[i>>2]);
  // A plate swings on its inner edge, or has let go altogether.
  for(const [col,side] of loose){
    const parent=groups[of[col]],s=side===1?-1:1,deck=side===3,w=layout.width,hinge=deck?v(0,layout.top,s*w):v(0,0,s*w);
    const swing=deck?new Quaternion().setFromEuler(turn.set(-(far?.34:.2),0,far?.12:.05)):new Quaternion().setFromEuler(turn.set(-s*(far?.42:.26),s*(far?-.2:-.09),0));
    const move=deck?v(far?.02:0,far?.05:.012,0):v(far?-.012:0,far?.014:.004,s*(far?.045:.012));
    const q=parent.q.clone().multiply(swing),at=hinge.clone().add(move).sub(hinge.clone().applyQuaternion(swing)).applyQuaternion(parent.q).add(parent.at);
    cells[col*4+side]=groups.push({q,at})-1;
  }
  // It grows both ways, and stays in the middle of its place.
  out.longer=ahead;for(const g of groups)g.at.x-=ahead/2;
  for(let i=0;i<zones;i++){out.q[i].copy(groups[cells[i]].q);out.at[i].copy(groups[cells[i]].at);}
  const join=(a,b,bit)=>{if(cells[a]!==cells[b]){open[a]|=bit;open[b]|=bit;}};
  for(let i=0;i<zones;i++){
    if(i+4<zones)join(i,i+4,1<<(i>>2));
    if(i%4===0){join(i,i+1,portCut);join(i,i+2,starboardCut);join(i,i+3,deckCut);join(i+3,i+1,portCut);join(i+3,i+2,starboardCut);}
  }
  return handle(out);
}
// strained() moves every point of the hull that something asks for with this.
const handle=k=>{k.place=(p,zone,out)=>out.copy(p).applyQuaternion(k.q[zone]).add(k.at[zone]);k.zone=(x,y,z)=>zoneAt(k.layout,{x,y,z});return k;};
// Somewhere between two states, as a ship is mended before all eyes. An open
// cut stays open until its parts are home.
export function between(a,b,x){
  const apart=k=>k.apart??(k.grade>1?1:0),mix=k=>a[k]+(b[k]-a[k])*x,open=a.open.map((bits,i)=>x<1?bits|b.open[i]:b.open[i]);
  return handle({...a,open,strain:mix('strain'),char:mix('char'),ember:mix('ember'),q:a.q.map((q,i)=>q.clone().slerp(b.q[i],x)),at:a.at.map((p,i)=>p.clone().lerp(b.at[i],x)),apart:apart(a)+(apart(b)-apart(a))*x});
}

// ---- the hull shader ----------------------------------------------------------
// It takes no attribute more: zone says which part a corner belongs to and tear
// how its broken edge curls.
function put(source,from,part){
  if(!source.includes(from))throw Error('Hull shader has changed');
  return source.replace(from,()=>part);
}
export function tearable(mat){
  mat.vertexShader=put(put(mat.vertexShader,'void main(){','uniform vec4 lotQ[20],lotP[20],sore;\nflat varying float rift;\nvoid main(){\n  rift=0.;'),
    '}else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}',`}else{
    int home=int(mod(area+.5,32.)),seams=int(lotP[home].w+.5);
    if(internalFace>.5&&(int(area/32.)&seams)==0){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(seams!=0){
      rift=float(seams);
      if(tear.x<.5&&(int(tear.w)&seams)!=0){
        vec3 phase=position.yzx*87.+position.zxy*61.+sore.z,buckle=sin(phase)+.58*sin(phase.yzx*2.14),teeth=sin(position*477.+phase.zxy*3.4);
        lip=2.*fract(tear.w)*sore.w;
        p+=(tear.xyz*.6+lip*(.0075*buckle+.0046*teeth))*sore.w;
      }
    }
    p=rotateChunk(p,lotQ[home])+lotP[home].xyz;n=rotateChunk(n,lotQ[home]);
  }`);
  mat.fragmentShader=put(put(mat.fragmentShader,'void main(){','uniform vec4 sore,cutAt;uniform vec3 bay;\nflat varying float rift;\nvoid main(){\n  float sooted=0.;'),'  if(cut.w>0.&&cutDist<.071){',`  if(sore.x>0.){
    // Soot lies in patches and along every open break.
    float d=1.;int seams=int(rift+.5);
    vec3 at=abs(vec3(vLocal.z+bay.x,vLocal.z-bay.x,vLocal.y-bay.y));
    vec4 off=abs(vLocal.x+bay.z*vLocal.y-.14*vLocal.z-cutAt);
    if((seams&1)!=0)d=min(d,off.x);if((seams&2)!=0)d=min(d,off.y);
    if((seams&4)!=0)d=min(d,off.z);if((seams&8)!=0)d=min(d,off.w);
    if((seams&16)!=0)d=min(d,at.x);if((seams&32)!=0)d=min(d,at.y);if((seams&64)!=0)d=min(d,at.z);
    float smudge=noise3(vLocal*vec3(8.,17.,17.)+sore.z)+.35*noise3(vLocal*vec3(37.,71.,71.)+sore.z);
    float black=smoothstep(1.02-.3*sore.x,1.28-.3*sore.x,smudge);
    black=max(black,sore.w*exp(-d*24.)*(.55+.45*smoothstep(.3,.8,smudge)));
    color*=1.-(lamp>.5?.97:.88)*black;
    sooted=black;
    float grain=noise3(vLocal*vec3(61.,93.,93.)),hot=smoothstep(.62,1.02,.55*grain+.7*noise3(vLocal*vec3(9.,17.,17.)+sore.z));
    // Decks and frames inside, black between them.
    if(internalFace>.5){
      float frames=smoothstep(.55,.95,max(abs(sin(vLocal.y*210.)),abs(sin(vLocal.z*150.+vLocal.y*40.))));
      color=color*.35+vec3(.05,.055,.062)*frames*(.35+.65*grain);
      color+=(vec3(1.5,.17,.012)*hot+vec3(.4,.24,.05)*hot*hot*hot)*.8*sore.y*(.2+.8*(1.-frames));
    }else{
      float rim=exp(-d*230.)*(.05+1.1*hot);
      color+=(vec3(2.1,.25,.015)*rim+vec3(.5,.32,.08)*rim*rim)*sore.y;
    }
  }
  if(cut.w>0.&&cutDist<.071){`);
  Object.assign(mat.uniforms,{lotQ:{value:Array.from({length:zones},()=>new Vector4(0,0,0,1))},lotP:{value:Array.from({length:zones},()=>new Vector4())},
    sore:{value:new Vector4()},cutAt:{value:new Vector4()},bay:{value:v()}});
  return mat;
}
// Gives the material what this ship looks like. Null is a whole one.
export function wear(mat,k){
  const u=mat.uniforms;
  for(let i=0;i<zones;i++){
    if(k)u.lotQ.value[i].copy(k.q[i]);else u.lotQ.value[i].set(0,0,0,1);
    k?u.lotP.value[i].set(k.at[i].x,k.at[i].y,k.at[i].z,k.open[i]):u.lotP.value[i].set(0,0,0,0);
  }
  if(k){u.cutAt.value.set(...k.layout.cuts);u.bay.value.set(k.layout.width,k.layout.top,k.layout.slope);}
  u.sore.value.set(k?.char??0,k?.ember??0,k?k.nr*7.3+k.dent*1.9:0,k?k.apart??(k.grade>1?1:0):0);
  mat.uniformsNeedUpdate=true;
}

// ---- strips and scrap ----------------------------------------------------------
// Bands of plating that still hold two parts together, and scrap that drifts
// about them. home is the seam that a corner came from, so that all of it goes
// back there as the ship is mended. edges: {a,b,id,bit,normal} from hulls.js.
const across=(id,bit)=>bit<16?(id>>2)===Math.log2(bit)?id+4:id-4:bit===deckCut?id^3:-1;
export function scraps(k,edges,bend){
  const r=random(`scraps/${k.grade}/${k.nr}/${edges.length}`),far=k.grade>2,data={position:[],normal:[],home:[],hub:[],tone:[]};
  const torn=edges.filter(e=>k.open[e.id]&e.bit&&e.a.distanceTo(e.b)>.008);
  if(k.grade<2||!torn.length)return null;
  const p=v(),q=v(),face=v();
  const put=(corners,home,hub,rate,tone)=>{for(const [a,b,c] of corners){
    face.subVectors(b,a).cross(q.subVectors(c,a)).normalize();
    for(const at of [a,b,c]){data.position.push(at.x,at.y,at.z);data.normal.push(face.x,face.y,face.z);data.home.push(home.x,home.y,home.z);data.hub.push(hub.x,hub.y,hub.z,rate);data.tone.push(...tone(at));}
  }};
  const moved=(point,zone)=>k.place(bend(point,v()),zone,v());
  const taken=[],spread=point=>taken.every(t=>t.distanceTo(point)>(far?.05:.07))&&taken.push(point.clone());
  let bands=far?7:3;
  for(let n=0;n<400&&bands;n++){
    const e=r.pick(torn),other=across(e.id,e.bit);
    if(other<0||other>=zones||k.cells[other]===k.cells[e.id])continue;
    const mid=v().lerpVectors(e.a,e.b,r.range(.2,.8)),A=moved(mid,e.id),B=moved(mid,other),gap=A.distanceTo(B);
    if(gap<.012||gap>.13||!spread(mid))continue;
    const along=v().subVectors(e.b,e.a).normalize(),wide=Math.min(e.a.distanceTo(e.b)*.7,r.range(.006,.013)),out=v().crossVectors(e.normal,along).normalize();
    if(out.dot(p.set(0,mid.y,mid.z))<0)out.negate();
    // Half of those on a wreck have snapped, and curl up from either side.
    const snapped=far&&r()<.4,sag=r.range(-.2,.5)*gap,twist=r.range(-1.3,1.3),steps=9;
    let prev=null;
    for(let i=0;i<=steps;i++){
      const x=i/steps,s=Math.sin(x*Math.PI),at=v().lerpVectors(A,B,x).addScaledVector(out,sag*s+.0015);
      if(snapped)at.addScaledVector(out,gap*.7*s*s);
      const a=twist*s,w=wide*(snapped?1-.75*s:1-.35*s)*.5,side=along.clone().multiplyScalar(Math.cos(a)*w).addScaledVector(out,Math.sin(a)*w);
      const pair=[at.clone().sub(side),at.clone().add(side)];
      if(prev&&!(snapped&&(i===5)))put([[prev[0],prev[1],pair[1]],[prev[0],pair[1],pair[0]]],mid,v(),0,()=>[.07+.04*x,snapped&&(i===4||i===6)?.8:.05]);
      prev=pair;
    }
    bands--;
  }
  for(let n=far?20:5;n--;){
    const e=r.pick(torn),mid=v().lerpVectors(e.a,e.b,r()),out=v(0,mid.y,mid.z).normalize().add(v(r.range(-.5,.5),r.range(-.6,.6),r.range(-.6,.6)));
    const hub=moved(mid,e.id).addScaledVector(out,r.range(.015,far?.085:.04)),size=(far?.0052:.004)*r.range(.6,1)*(r()<.2?2:1);
    const c=Array.from({length:4},(_,i)=>v(...[[1,.1,.3],[-.7,.5,.5],[-.4,-.6,.2],[.1,.1,-1]][i]).multiply(v(r.range(.7,1.7),r.range(.4,1),r.range(.5,1.4))).multiplyScalar(size));
    const tone=[r.range(.05,.13),r()<.25?.8:0];
    put([[c[0],c[1],c[2]],[c[0],c[3],c[1]],[c[1],c[3],c[2]],[c[2],c[3],c[0]]],mid,hub,r.range(.25,.7)*(r()<.5?-1:1),()=>tone);
  }
  const geo=new BufferGeometry();
  for(const [name,size] of [['position',3],['normal',3],['home',3],['hub',4],['tone',2]])geo.setAttribute(name,new Float32BufferAttribute(data[name],size));
  return geo;
}
export const scrapMaterial=({key,screenOutput,gain=1})=>new ShaderMaterial({side:DoubleSide,
  uniforms:{key,screenOutput,gain:{value:gain},time:{value:0},apart:{value:1},ember:{value:1}},
  vertexShader:`attribute vec3 home;attribute vec4 hub;attribute vec2 tone;uniform float time,apart;varying vec3 vNormal;varying vec2 look;
void main(){
  vec3 p=position,n=normal;look=tone;
  if(hub.w!=0.){
    // Scrap turns, and floats about its place.
    float seed=dot(hub.xyz,vec3(91.,57.,73.)),a=time*hub.w+seed*6.;vec3 axis=normalize(sin(seed*vec3(3.,5.,7.))+.01);
    float c=cos(a),s=sin(a);
    p=p*c+cross(axis,p)*s+axis*dot(axis,p)*(1.-c);n=n*c+cross(axis,n)*s+axis*dot(axis,n)*(1.-c);
    p+=hub.xyz+.0045*sin(time*vec3(.31,.43,.37)+seed*vec3(5.,3.,9.));
  }
  p=mix(home,p,apart);
  vNormal=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,
  fragmentShader:`uniform vec3 key;uniform float gain,ember;uniform bool screenOutput;varying vec3 vNormal;varying vec2 look;
void main(){
  vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
  vec3 color=look.x*(vec3(.16,.19,.25)+vec3(.25,.27,.3)*max(0.,n.y)+vec3(2.1,2.02,1.92)*max(0.,dot(n,key)));
  color+=vec3(1.9,.23,.018)*look.y*ember;
  if(screenOutput){color*=gain;color=clamp(color*(2.51*color+.03)/(color*(2.43*color+.59)+.14),0.,1.);color=pow(color,vec3(.455));}
  gl_FragColor=vec4(color,1.);
}`});

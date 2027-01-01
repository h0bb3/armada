import {Ray,Vector3,Box3} from 'three';
import {steel,armor,iron,carbon,shadow,brass,warm} from './paint.js';
import {zoneAt} from './fracture.js';

// Steering jets of the realistic look: where they may sit, and what they are.
// helm.js decides when they burn.
const v=(x,y,z)=>new Vector3(x,y,z);
export const height=1.85; // from the seat to the lip, in nozzle radii
export const sizes=[0,.0125,.0105,.0095,.0085];
// The longest barrel, the race and the arc that no gun can train across. See
// cannon() in hulls.js and the stops in fireControl.js.
export const sweep={barrel:.092,race:.036,arc:2.24,dip:.17};
// Would a point be in the way of a gun, wherever it is laid? The room covers
// the barrels at every bearing and elevation, and the turret itself.
export function fouls(mounts,p,room){
  return mounts.some(([x,y,z])=>{
    const s=y<0?-1:1,dx=p.x-x,dz=p.z-z,r=Math.hypot(dx,dz),up=(p.y-y)*s;
    if(up<-.03-r*sweep.dip-room)return false;
    if(r<sweep.race+.012+room)return true;
    if(r>sweep.barrel+.008+room)return false;
    return Math.abs(Math.atan2(dz,dx))<sweep.arc+Math.asin(Math.min(1,(room+.012)/r));
  });
}
// Where a ray from outside meets the hull, and how much solid hull is behind.
// Rays along an axis look their triangles up in a grid across it.
const a=v(),b=v(),c=v(),hit=v(),n=v(),pitch=.012,wide=128,axes=[['x',1,2],['y',2,0],['z',0,1]];
const slot=x=>Math.max(0,Math.min(wide-1,Math.floor(x/pitch)+wide/2));
export function hullOf({p,zone,color,solids}){
  const grids=axes.map(()=>Array(wide*wide)),owner=new Int32Array(p.length/9),lo=[0,0,0],hi=[0,0,0];
  for(const [id,{start,end}] of solids.entries())for(let i=start/3;i<end/3;i++){
    const o=i*9;owner[i]=id;if(zone[i*3]>31||zone[i*3]<0)continue;
    for(let j=0;j<3;j++){const x=p[o+j],y=p[o+j+3],z=p[o+j+6];lo[j]=slot(x<y?x<z?x:z:y<z?y:z);hi[j]=slot(x>y?x>z?x:z:y>z?y:z);}
    for(let k=0;k<3;k++){
      const u=(k+1)%3,w=(k+2)%3,grid=grids[k];
      for(let x=lo[u];x<=hi[u];x++)for(let y=lo[w];y<=hi[w];y++){const cell=x*wide+y;if(grid[cell])grid[cell].push(i);else grid[cell]=[i];}
    }
  }
  return {p,zone,color,solids,grids,owner};
}
export function probe({p,color,grids,owner},from,dir){
  const k=dir.x?0:dir.y?1:2,[name,u,w]=axes[k],sign=dir[name],marks=[];
  const F=[from.x,from.y,from.z],y=F[u],z=F[w],near=grids[k][slot(y)*wide+slot(z)];
  if(!near)return null;
  for(let q=0;q<near.length;q++){
    const i=near[q],o=i*9,ay=p[o+u]-y,by=p[o+u+3]-y,cy=p[o+u+6]-y;
    // Most of them lie wholly to one side.
    if(ay>0&&by>0&&cy>0||ay<0&&by<0&&cy<0)continue;
    const az=p[o+w]-z,bz=p[o+w+3]-z,cz=p[o+w+6]-z;
    if(az>0&&bz>0&&cz>0||az<0&&bz<0&&cz<0)continue;
    const f=by*cz-bz*cy,g=cy*az-cz*ay,h=ay*bz-az*by,sum=f+g+h;
    if(!sum||(sum>0?f<0||g<0||h<0:f>0||g>0||h>0))continue;
    const d=((p[o+k]*f+p[o+k+3]*g+p[o+k+6]*h)/sum-F[k])*sign;
    // The sum is twice the area seen along the axis, signed as the normal is.
    if(d>=0)marks.push({d,into:sum*sign<0,start:owner[i],lamp:Math.max(color[o],color[o+1],color[o+2])>1});
  }
  if(!marks.length)return null;
  marks.sort((m,o)=>m.d-o.d);
  let level=0,end=marks[0].d;
  for(const [i,m] of marks.entries()){
    // A ray through an edge meets both faces beside it.
    let twice=false;
    for(let j=i-1;j>=0&&m.d-marks[j].d<1e-6;j--)if(marks[j].start===m.start&&marks[j].into===m.into)twice=true;
    if(twice)continue;
    if(level<=0&&m.d>end+.0008)break;
    level+=m.into?1:-1;end=m.d;
  }
  return {d:marks[0].d,thick:end-marks[0].d,lamp:marks[0].lamp};
}
function blocked({p,zone,solids},from,dir){
  const ray=new Ray(from,dir);
  for(const {box,start,end} of solids){
    if(!ray.intersectsBox(box))continue;
    for(let i=start*3;i<end*3;i+=9)if(zone[i/3]<32&&ray.intersectTriangle(a.fromArray(p,i),b.fromArray(p,i+3),c.fromArray(p,i+6),false,hit))return true;
  }
  return false;
}
const ringOf=Array.from({length:8},(_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
const frameOf=dir=>{const f=dir.x?v(0,1,0):v(1,0,0);return [f,dir.clone().cross(f)];};
// The least plating behind a jet, and how uneven the seat may be, in radii.
export const seat={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};
const under=(hull,at,dir)=>probe(hull,at.clone().addScaledVector(dir,.8),dir.clone().negate());
function settle(hull,mounts,at,dir,size,fall,mid=under(hull,at,dir)){
  if(!mid||mid.d>.795||mid.lamp||mid.thick<seat.thick*size)return null;
  const from=at.clone().addScaledVector(dir,.8),back=dir.clone().negate(),p=from.clone().addScaledVector(dir,-mid.d),[f,s]=frameOf(dir);
  if(!clear(mounts,p,dir,size))return null;
  let drop=0,floor=mid.d+mid.thick;
  for(const r of [seat.foot,seat.foot*.9])for(const [x,y] of ringOf){
    const e=probe(hull,from.clone().addScaledVector(f,x*size*r).addScaledVector(s,y*size*r),back);
    if(!e||e.lamp||e.d<mid.d-seat.rise*size||e.d>mid.d+fall*size||e.thick<seat.thick*size*.75)return null;
    drop=Math.max(drop,e.d-mid.d);floor=Math.min(floor,e.d+e.thick);
  }
  // The skirt reaches down to the plating all round, and not out of the back.
  p.skirt=Math.max(1.3,drop/size+.25);
  if(mid.d+p.skirt*size>floor)return null;
  // Not down in a gallery or between two blocks, where the flame would lick.
  for(const [x,y] of ringOf){
    const e=probe(hull,from.clone().addScaledVector(f,x*size*4.4).addScaledVector(s,y*size*4.4),back);
    if(e&&e.d<mid.d-size*1.5)return null;
  }
  return p;
}
// Neither the housing nor the first stretch of the flame meets a gun.
export function clear(mounts,p,dir,size){
  for(let k=0;k<=10;k+=2)if(fouls(mounts,a.copy(p).addScaledVector(dir,k*size),size*2))return false;
  return true;
}
// And the flame, which widens, passes nothing of the ship's own.
function open(hull,lip,dir,size){
  const [f,s]=frameOf(dir);
  for(const lean of [0,.13])for(const [x,y] of lean?ringOf:[[0,0],...ringOf]){
    const from=lip.clone().addScaledVector(f,x*size).addScaledVector(s,y*size).addScaledVector(dir,size*.2);
    if(lean?blocked(hull,from,dir.clone().addScaledVector(f,x*lean).addScaledVector(s,y*lean).normalize()):probe(hull,from,dir))return false;
  }
  return true;
}
const span=(from,to,step)=>Array.from({length:Math.round(Math.abs(to-from)/step)+1},(_,i)=>from+Math.sign(to-from)*step*i);
export function fitJets(yard,f,rank,color,fine=true){
  const jets=yard.thrusters=[],{mounts,ramp,cargo}=yard,hull=hullOf({p:yard.p,zone:yard.zone,color:yard.c,solids:[...yard.solids]});
  let size=sizes[rank];
  const free=p=>jets.every(j=>j.distanceTo(p)>size*7)&&(!cargo||p.x<cargo[0]||p.x>cargo[1])&&(!ramp||Math.hypot(p.x-ramp[0],p.y-ramp[1],Math.abs(p.z)-Math.abs(ramp[2]))>.045)&&
    yard.engines.every(e=>Math.hypot(p.x-e.x,p.y-e.y,p.z-e.z)>e.size*.8+size*3);
  const add=(p,dir,pod=null)=>{
    const lip=p.clone().addScaledVector(dir,height*size);
    jets.push(Object.assign(lip,{dx:dir.x,dy:dir.y,dz:dir.z,size,seat:p,pod,skirt:p.skirt}));
  };
  // Port and starboard take the same place, so that the pair balances.
  const pair=(dir,places)=>{
    // What lies under a place is the same however small the jet.
    const plating=new Map();
    for(const [part,fall] of seat.tries)for(const [k,[x,y,z]] of places.entries()){
      const found=[];size=sizes[rank]*part;
      for(const s of [1,-1]){
        const d=v(dir[0],dir[1],dir[2]*s),at=v(x,y,z*s),key=k*s||s/2;if(!plating.has(key))plating.set(key,under(hull,at,d));
        const p=settle(hull,mounts,at,d,size,fall,plating.get(key));
        if(!p||!free(p)||!open(hull,p.clone().addScaledVector(d,height*size),d,size))break;
        found.push([p,d]);
      }
      if(found.length<2||Math.abs(found[0][0].y-found[1][0].y)+Math.abs(found[0][0].z+found[1][0].z)>.02)continue;
      for(const [p,d] of found)add(p,d);
      return true;
    }
    return false;
  };
  // Ranking the brake seats probes the hull. Probe each point just once.
  const rows=(list,other,cost)=>list.flatMap(x=>other.map(o=>[x,o,cost(x,o)])).sort((a,b)=>b[2]-a[2]);
  for(const end of [1,-1]){
    // Furthest from the middle turns the ship best, close to its centreline.
    pair([0,0,1],rows(span(.44*end,.14*end,.02),span(-.07,.07,.01),(x,y)=>Math.abs(x)-Math.abs(y)*1.2).map(([x,y])=>[x,y,0]));
    for(const up of [1,-1])pair([0,up,0],rows(span(.44*end,.12*end,.02),span(.02,.31,.0145),(x,z)=>Math.abs(x)-z*.15).map(([x,z])=>[x,0,z]));
  }
  // Roll and lift, amidships and as far out as the hull allows.
  for(const up of [1,-1])pair([0,up,0],rows(span(-.24,.12,.03),span(.05,.31,.0145),(x,z)=>z-Math.abs(x+.05)*.5).map(([x,z])=>[x,0,z]));
  // Brakes look ahead from the foremost plating that will carry them.
  if(!pair([1,0,0],rows(span(.03,.29,.0145),span(-.05,.05,.01),(z,y)=>{
    const m=probe(hull,v(.8,y,z),v(-1,0,0));return m?.8-m.d-Math.abs(y):-9;
  }).slice(0,90).map(([z,y])=>[0,y,z]))){
    // A prow of blades has no such seat. A pod does it there, on the flank or
    // else under the belly or on the back.
    const ahead=v(1,0,0),flank=rows(span(.42,-.3,.02),span(-.108,.108,.012),(x,y)=>x-Math.abs(y)).map(([x,y])=>[x,y,0,0]);
    const keel=[-1,1].flatMap(up=>rows(span(.42,-.3,.02),span(.03,.29,.013),(x,z)=>x-z*.3).map(([x,z])=>[x,0,z,up]));
    const place=(x,y,z,up)=>{
      const found=[];
      for(const s of [1,-1]){
        const d=v(0,up,up?0:s),p=settle(hull,mounts,v(x,y,z*s),d,size,2.2);
        if(!p||!free(p))return null;
        p.addScaledVector(d,size*1.15);
        // Its whole length lies along plating.
        for(const k of [1.2,2.4,3.6]){
          const e=probe(hull,p.clone().addScaledVector(ahead,-k*size).addScaledVector(d,.8),d.clone().negate());
          if(!e||e.d-.8>size*1.45||e.thick<size)return null;
        }
        if(!clear(mounts,p,ahead,size)||!open(hull,p.clone().addScaledVector(ahead,height*size),ahead,size))return null;
        found.push(p);
      }
      return found;
    };
    let found=null;
    for(const part of [.8,.55,.42]){
      size=sizes[rank]*part;
      for(const spot of [...flank,...keel])if(found=place(...spot))break;
      if(found){for(const p of found)add(p,ahead,true);break;}
    }
  }
  for(const j of jets){
    const draw=builder(yard,j);
    [bell,siphon,crown][f.family](draw,color,j.pod,fine,-j.skirt);draw.done();
  }
}

// Draws round the axis of one jet, in units of its radius.
function builder(yard,{seat:o,dx,dy,dz,size}){
  const d=v(dx,dy,dz),[f,s]=frameOf(d),zone=zoneAt(yard.layout,o),mid=v(),normal=v(),edge=v();
  const at=(h,r,angle,stretch=1)=>o.clone().addScaledVector(d,h*size).addScaledVector(f,Math.cos(angle)*r*stretch*size).addScaledVector(s,Math.sin(angle)*r*size);
  // Turned so that it faces away from a point on or beside the axis.
  const face=(points,mat,from,inward=false)=>{
    mid.set(0,0,0);for(const p of points)mid.add(p);mid.divideScalar(points.length);
    normal.subVectors(points[1],points[0]).cross(edge.subVectors(points[2],points[0]));
    const out=normal.dot(mid.sub(from))>0;
    yard.poly(out===inward?[...points].reverse():points,mat,zone);
  };
  const start=yard.p.length/3;
  return {
    at,face,
    // A turned profile. Each step is [height, radius, paint of the band below].
    lathe(steps,count,{inward=false,stretch=1,phase=0,cap=null}={}){
      for(let i=1;i<steps.length;i++)for(let j=0;j<count;j++){
        const q=phase+j*2*Math.PI/count,w=phase+(j+1)*2*Math.PI/count,[h0,r0]=steps[i-1],[h1,r1,mat]=steps[i];
        const flat=Math.abs(h0-h1)<1e-6,from=flat?at(h0-(inward?-1:1),0,0):at((h0+h1)*.5-(r0-r1)*(r0+r1)*.5/((h1-h0)||1),0,0);
        face([at(h0,r0,q,stretch),at(h1,r1,q,stretch),at(h1,r1,w,stretch),at(h0,r0,w,stretch)],mat,from,inward);
      }
      if(cap!==null){const [h,r]=steps.at(-1);face(Array.from({length:count},(_,j)=>at(h,r,phase+j*2*Math.PI/count,stretch)),cap,at(h-1,0,0));}
    },
    // A body through rings of equal count. The end in the hull stays open.
    body(rings,mats,closed=false){
      const all=v(),count=rings[0].length;
      rings.flat().forEach(p=>all.add(p));all.divideScalar(rings.length*count);
      for(let i=1;i<rings.length;i++)for(let j=0;j<count;j++){
        const k=(j+1)%count;face([rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],mats[(i+j)%mats.length],all);
      }
      if(closed)face(rings[0],mats[0],all);
      if(closed||rings.at(-1).length>4)face(rings.at(-1),mats[0],all);
    },
    done(){
      const box=new Box3(),end=yard.p.length/3;
      for(let i=start;i<end;i++)box.expandByPoint(mid.fromArray(yard.p,i*3));
      yard.solids.push({box,start,end,jet:true});
    }
  };
}
const TAU=Math.PI*2,straw=0x8c7850,blued=0x46546f;
// Turned steel in a bolted pad: a bell with gussets, and two verniers.
function bell(draw,color,pod,fine,base){
  const n=fine?11:7;
  if(pod)draw.lathe([[-4.9,.3,armor],[-3.7,1.05,armor],[-2,1.55,armor],[.12,1.5,steel]],8,{cap:iron});
  else draw.lathe([[base,1.82,iron],[.12,1.82,iron],[.32,1.64,steel]],8,{stretch:1.18,phase:TAU/16,cap:steel});
  draw.lathe([[.1,1.22,armor],[.7,1.04,armor]],n,{cap:iron});
  draw.lathe([[.5,.5,iron],[1.1,.68,steel],[1.56,.91,straw],[height,1,blued],[height,.87,carbon]],n);
  draw.lathe([[height,.87,carbon],[1.3,.66,carbon],[.8,.3,shadow]],n,{inward:true,cap:shadow});
  if(!fine)return;
  for(let i=0;i<4;i++){
    const q=(i+.5)*TAU/4,rib=w=>[draw.at(.3,1.62,q+w*.055),draw.at(1.02,1.02,q+w*.09),draw.at(1.32,.76,q+w*.11),draw.at(.3,.5,q+w*.17)];
    draw.body([rib(-1),rib(1)],[iron,steel],true);
  }
  if(!pod)for(const q of [0,Math.PI]){
    const o=1.56,small=(h,r)=>Array.from({length:6},(_,j)=>{const w=j*TAU/6;return draw.at(h,Math.hypot(o+Math.cos(w)*r,Math.sin(w)*r),q+Math.atan2(Math.sin(w)*r,o+Math.cos(w)*r));});
    draw.body([small(.2,.2),small(.96,.34)],[iron,carbon]);
  }
}
// A muscled mouth: a swelling in the shell with overlapping lips.
function siphon(draw,color,pod,fine,base){
  const n=fine?11:8;
  if(pod)draw.lathe([[-5.1,.2,warm],[-3.7,1,warm],[-2,1.55,brass],[.3,1.42,warm],[.74,1.2,brass]],n,{cap:iron});
  else draw.lathe([[base,2.12,warm],[-.05,2.05,warm],[.34,1.7,warm],[.7,1.28,brass]],n,{cap:iron});
  draw.lathe([[1.5,.8,0x3b2a22],[.8,.42,0x2c1c18]],n,{inward:true,cap:shadow});
  const count=6;
  for(let i=0;i<count;i++){
    const q=i*TAU/count,lean=i%2*.07,edge=(h,r,w,thick)=>[draw.at(h,r,q-w),draw.at(h,r*1.03,q),draw.at(h,r,q+w),draw.at(h,r-thick,q)];
    draw.body([edge(.4,1.3+lean,.6,.3),edge(1.05,1.33+lean,.6,.24),edge(1.6,1.08+lean,.36,.15),edge(height+.12,.93+lean,.07,.05)],i%2?[warm]:[brass]);
  }
}
// Slivers of stone that lean apart round a crystal.
function crown(draw,color,pod,fine,base){
  const stone=0x3d3b50,dark=0x26252f;
  if(pod)draw.lathe([[-5.2,.1,stone],[-3,1.35,stone],[-.6,1.66,dark],[.2,1.3,stone]],6,{cap:dark});
  else draw.lathe([[base,2.05,dark],[.05,1.9,stone],[.36,1.4,dark]],6,{cap:dark});
  const lit=color.clone().multiplyScalar(1.25/Math.max(color.r,color.g,color.b,.01));
  draw.lathe([[.2,.62,lit],[.62,.66,lit],[1.12,.06,lit]],6);
  for(let i=0;i<6;i++){
    const q=(i+.5)*TAU/6,tall=i%2?1:.76,blade=(h,r,w,thick)=>[draw.at(h,r+thick,q),draw.at(h,r,q+w),draw.at(h,r-thick*.7,q),draw.at(h,r,q-w)];
    draw.body([blade(.1,1.02,.2,.16),blade(.8*tall,1.24,.3,.24),blade((height+.35)*tall,1.42,.02,.02)],i%2?[stone,dark]:[dark,stone]);
  }
}

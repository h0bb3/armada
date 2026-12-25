import {Vector3,Quaternion,MathUtils} from 'three';
import {styles} from './styles.js';
import {heave} from './bend.js';
const v=(x,y,z)=>new Vector3(x,y,z);
const {smoothstep}=MathUtils;
export const zones=20;
// Five oblique transverse bulkheads, each with a keel, two lateral
// compartments and a dorsal compartment. Boundaries are in model space.
export function bulkheads(f,rank){
  return {cuts:[-.302,-.074,.119,.306],slope:f.family?-.3:.23,
    width:(f.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[rank],
    top:[0,.035,.043,.058,.052][rank]};
}
const fore=p=>p.x,vertical=p=>p.y,lateral=p=>p.z;
// One bit per physical cut. At a corner keep both bits, including on the
// reverse cap, so the outside skin and the broken end share a torn rim.
const portCut=16,starboardCut=32,deckCut=64;
function divide(faces,axis,at,bit){
  let below=false,above=false;
  for(const face of faces)for(const p of face){
    if(axis(p)<at)below=true;else above=true;
  }
  if(!above)return [faces,[]];
  if(!below)return [[],faces];
  const lo=[],hi=[],edge=[];
  for(const face of faces){
    const l=[],h=[];
    let a=face.at(-1),d=axis(a)-at;
    for(const b of face){
      const e=axis(b)-at;
      if((d<0)!==(e<0)){
        const cut=a.clone().lerp(b,d/(d-e));
        cut.seam=bit|(a.seam&b.seam);
        l.push(cut);h.push(cut);edge.push(cut);
      }
      (e<0?l:h).push(b);a=b;d=e;
    }
    if(l.length>2){l.interior=face.interior;lo.push(l);}
    if(h.length>2){h.interior=face.interior;hi.push(h);}
  }
  // Seal each volume. The caps are hidden until a neighbouring region tears away.
  if(edge.length>=3){
    const center=v();
    for(const p of edge)center.add(p);
    center.divideScalar(edge.length);
    const angle=axis===lateral?p=>Math.atan2(p.y-center.y,p.x-center.x):
      axis===vertical?p=>Math.atan2(p.x-center.x,p.z-center.z):p=>Math.atan2(p.z-center.z,p.y-center.y);
    edge.sort((a,b)=>angle(a)-angle(b));
    const reverse=[...edge].reverse();reverse.interior=edge.interior=bit;
    lo.push(edge);hi.push(reverse);
  }
  return [lo,hi];
}
function cutNormal(id,bit,slope){
  const band=id%4;
  if(bit===deckCut)return v(0,band===3?-1:1,0);
  if(bit===portCut)return v(0,0,band===1?1:-1);
  if(bit===starboardCut)return v(0,0,band===2?-1:1);
  return v(1,slope,-.14).normalize().multiplyScalar(bit===(1<<(id>>2))?1:-1);
}
// Sample both sides of each sawn edge at the same intervals. Only vertices
// on an exposed seam will move. Recess the cap behind a lip of torn armour.
function rim(yard,face,id,mat){
  const cap=face.interior;
  if(!cap&&!face.some((p,i)=>p.seam&face[(i+1)%face.length].seam))return face;
  const center=v(),points=[center];
  for(let i=0;i<face.length;i++){
    const a=face[i],b=face[(i+1)%face.length],bit=a.seam&b.seam;
    center.add(a);points.push(a);
    if(!bit)continue;
    const length=a.distanceTo(b);
    if(!cap&&length>.009){
      yard.edges.push({a,b,id,bit,steps:Math.ceil(length/yard.pitch),color:mat,normal:cutNormal(id,bit,yard.layout.slope)});
    }
    const n=Math.ceil(length/yard.pitch);
    for(let j=1;j<n;j++){
      const p=a.clone().lerp(b,j/n);p.seam=bit;points.push(p);
    }
  }
  center.divideScalar(face.length);
  if(cap){
    center.seam=cap;center.bend=cutNormal(id,cap,yard.layout.slope).multiplyScalar(-.018);
  }
  points.push(points[1]);
  return points;
}
// A narrow strip lies back against the hull until the cut opens. Unroll it
// around the torn edge with a changing twist and a shorter, chipped corner.
// Add these after the solid volumes so they cannot affect firing solutions.
export function peelPlates(yard,r){
  for(const {a,b,id,bit,normal} of yard.edges){
    const length=a.distanceTo(b);
    if(length<.021||r()>.29)continue;
    const along=v().subVectors(b,a).normalize(),out=v().crossVectors(normal,along).normalize();
    const root=v().lerpVectors(a,b,r.range(.31,.69));
    const reach=r.range(.022,.067),width=Math.min(length*.47,r.range(.007,.022));
    const twist=r.range(-1.72,1.72),curl=r.range(.81,2.4);
    let prev;
    for(let i=0;i<=5;i++){
      const pair=[];
      for(const side of [-1,1]){
        const q=i/5*(side===1?.79:1),angle=q*curl;
        const dx=side*width*.5*(1-q*.39);
        const p=root.clone().addScaledVector(along,dx).addScaledVector(normal,-q*.008);
        p.seam=bit;
        if(i){
          p.bend=v().addScaledVector(normal,q*.008+reach*Math.sin(angle)/curl)
            .addScaledVector(out,reach*(1-Math.cos(angle))/curl+dx*Math.sin(q*twist))
            .addScaledVector(along,dx*(Math.cos(q*twist)-1));
          p.heat=i===5?.93:.22;
        }
        pair.push(p);
      }
      if(prev){
        const quad=[prev[0],prev[1],pair[1],pair[0]];
        yard.poly(quad,0x697077,id,bit);yard.poly(quad.reverse(),0x454345,id,bit);
      }
      prev=pair;
    }
  }
}
// Select real breaks in the outer skin, independently of the encounter and
// flight RNGs. Several points on the same piece can fail in succession.
export function bindBreaches(u,r){
  const {parts,cells,open}=u.breakup;
  for(const g of parts){
    g.breaches=[];
    const edges=u.model.edges.filter(e=>cells[e.id]===g&&(open[e.id]&e.bit));
    for(let j=0;j<u.rank*6&&edges.length&&g.breaches.length<u.rank;j++){
      const edge=r.pick(edges),point=v().lerpVectors(edge.a,edge.b,r.range(.13,.87));
      if(g.breaches.some(b=>b.point.distanceTo(point)<.052))continue;
      const n=edge.normal.clone().addScaledVector(v(r()-.5,r()-.5,r()-.5),.68).normalize();
      const delay=g.start+g.breaches.length*r.range(.38,.93)+r.range(.03,.29);
      g.breaches.push({point,n,delay,seed:Math.floor(r()*150),size:r.range(.58,1.37)});
    }
    if(g.breaches.length)g.fire.copy(g.breaches[0].point);
  }
}
export function partition(yard,faces,mat,stations){
  const {cuts,width,top,slope}=yard.layout;
  const along=p=>fore(p)+slope*p.y-.14*p.z;
  function emit(list,id){
    for(const face of list)yard.poly(rim(yard,face,id,mat),face.interior?0x29272a:mat,id,face.interior);
  }
  // Keep small fittings intact and bolted to their parent plate.
  if(stations.length===2&&stations[1][0]-stations[0][0]<.061&&stations[0][3]<.048&&stations[0][4]<.066){
    const a=stations[0],b=stations[1],x=(a[0]+b[0])*.5,y=(a[1]+b[1])*.5,z=(a[2]+b[2])*.5;
    let col=0;while(col<4&&x+slope*y-.14*z>cuts[col])col++;
    emit(faces,col*4+(z< -width?1:z>width?2:y>top?3:0));return;
  }
  for(let col=0;col<5&&faces.length;col++){
    const [slab,rest]=col===4?[faces,[]]:divide(faces,along,cuts[col],1<<col);
    faces=rest;
    if(!slab.length)continue;
    const [port,body]=divide(slab,lateral,-width,portCut),[inside,starboard]=divide(body,lateral,width,starboardCut);
    const [keel,deck]=divide(inside,vertical,top,deckCut);
    emit(keel,col*4);emit(port,col*4+1);emit(starboard,col*4+2);emit(deck,col*4+3);
  }
}
function grouping(type,col,band,side,variant){
  const key=col*4+band;
  if(type==='core'){
    if(col===1)return key+1;
    if(col===0)return band===0?0:band;
    if(col===2&&band!==0)return key+1;
    if(col===4&&band===side&&variant)return 17;
    return 19;
  }
  if(type==='drive'){
    if(col===0)return band===side||variant?key+1:1;
    if(col===1&&(band===side||band===3))return key+1;
    return 0;
  }
  if(type==='fuel'){
    if(band===side&&col>=1&&col<=3)return variant?col:1;
    if(band===3&&col===2)return 12;
    if(col===4&&variant)return 15;
    return 0;
  }
  if(col<2)return band===3&&variant?5:0;
  if(col===4)return band===side?17:18;
  return band===0&&!variant?8:key+1;
}
// Give a section or a loose body its flight, from its size and its place.
export function launch(g,{source,energy,core,field},failure,r){
  const span=v().subVectors(g.max,g.min);
  // The thin side galleries shear off first. A long rigid keel needs
  // substantially more impulse for the same change in velocity.
  const mass=Math.max(.15,span.x*.78+span.z*.95+span.y*.42);
  const radial=v().subVectors(g.center,source);
  const dist=radial.length();
  if(dist<.01)radial.set(g.center.x>=0?1:-1,g.center.y>=0?1:-1,g.center.z>=0?1:-1);
  const outward=radial.clone();
  outward.y*=2.1;outward.z*=1.45;
  outward.normalize();
  // Add only tangential jitter so every fragment moves strictly outward
  // from the explosion epicentre, weighted by proximity and inverse mass.
  const jitter=v(r.range(-.24,.24),r.range(-.24,.24),r.range(-.24,.24));
  jitter.addScaledVector(outward,-jitter.dot(outward));
  const dir=outward.clone().add(jitter).normalize();
  const proximity=1/(.38+dist*1.45);
  g.drift=dir.multiplyScalar(energy*proximity*r.range(.046,.078)/mass);
  g.axis=v(r()-.5,r()-.5,r()-.5).normalize();
  g.spin=r.range(.14,.32)/mass;
  g.start=.064+dist*.24+r.range(.024,.121);
  if(failure==='magazine')g.start+=Math.max(0,.23-g.center.x)*.58;
  g.duration=r.range(1.05,1.8);
  g.jet=v(r()-.5,r()-.5,r()-.5).normalize();
  if(g.jet.dot(outward)<.15)g.jet.addScaledVector(outward,.3-g.jet.dot(outward)).normalize();
  g.after=g.start+r.range(.35,1.89);
  g.impulse=g.fall||r()<.32?0:energy*r.range(.014,.044)/mass;
  g.twist=new Quaternion();
  g.fire=g.center.clone().addScaledVector(g.jet,-Math.min(.068,g.radius*.41));
  g.field=field;g.warped=core;g.dead=false;
}
export function makeFracture(u,r){
  const layout=bulkheads(u.f,u.rank),side=r()<.5?1:2,variant=r()<.5;
  const groups=new Map(),cells=[];
  const core=u.failure==='core'&&u.rank>=3;
  const bounds=[-.514,...layout.cuts,.524];
  const field=v(-.19,0,0);
  const x=u.failure==='drive'?-.37:u.failure==='magazine'?.16:core?-.19:.04;
  const source=v(x,.018,core?0:(side===1?-1:1)*layout.width*.55);
  const energy=core?.86:u.failure==='magazine'?1.32:u.failure==='drive'?1.1:.91;
  for(let i=0;i<zones;i++){
    const col=i>>2,band=i%4,id=grouping(u.failure,col,band,side,variant);
    let g=groups.get(id);
    if(!g){
      g={id,min:v(1,1,1),max:v(-1,-1,-1),center:v(),offset:v(),q:new Quaternion(),fall:core&&col===1};
      groups.set(id,g);
    }
    const width=layout.width,W=width*styles[u.f.family].wide;
    g.min.min(v(bounds[col],band===3?layout.top:-.061,band===1?-W:band===2?width:-width));
    g.max.max(v(bounds[col+1],band===3?.136:layout.top,band===1?-width:band===2?W:width));
    cells.push(g);
  }
  const parts=[...groups.values()];
  for(const g of parts){
    const span=v().subVectors(g.max,g.min);
    g.center.lerpVectors(g.min,g.max,.5);
    g.radius=.5*span.length();g.half=span.x*.5;g.wide=span.z*.5;g.high=span.y*.5;
    launch(g,{source,energy,core,field},u.failure,r);
  }
  // A bulkhead inside a surviving section must stay cold and welded.
  const open=new Uint8Array(zones);
  function join(a,b,bit){
    if(cells[a]!==cells[b]){open[a]|=bit;open[b]|=bit;}
  }
  for(let i=0;i<zones;i++){
    if(i+4<zones)join(i,i+4,1<<(i>>2));
    if(i%4===0){
      join(i,i+1,portCut);join(i,i+2,starboardCut);join(i,i+3,deckCut);
      join(i+3,i+1,portCut);join(i+3,i+2,starboardCut);
    }
  }
  u.breakup={parts,cells,core,source,energy,open,layout,field};
}
// A single set of rigid transforms drives rendering, attached weaponry,
// flight clearance and playback after a seek. There is no scale animation.
export function moveParts(u,age){
  for(const g of u.breakup.parts)movePart(g,age);
  if(u.breakup.loose)for(const g of u.breakup.loose)movePart(g,age);
}
const pivot=v();
// Returns the place of its centre, in a vector that the next call reuses.
export function movePart(g,age){
  const t=Math.max(0,age-g.start);
  // A short shock pulse breaks the bolts, then steady ballistic drift
  // carries every section outward while tumbling.
  const shock=1-Math.exp(-t*15);
  const kick=shock*1.02+t*.36;
  const second=Math.max(0,age-g.after);
  // A flagship is too heavy to jump. It leans, then drifts (bend.js).
  const way=g.tau?heave(t,g.tau):0;
  const vent=g.impulse*(g.tau?heave(second,g.tau):1-Math.exp(-second*8)+second*.34);
  g.q.setFromAxisAngle(g.axis,g.spin*(g.tau?way:shock*.65+t*.85));
  if(vent)g.q.multiply(g.twist.setFromAxisAngle(g.jet,vent*2.8));
  pivot.copy(g.center).addScaledVector(g.drift,g.tau?way:kick).addScaledVector(g.jet,vent);
  if(g.warped){
    if(g.fall){
      const f=smoothstep(t,.38,g.duration);
      pivot.lerp(g.field,f);g.dead=f>=1;
    }else{
      const pull=smoothstep(t,.34,1.7)*(1-smoothstep(t,2.52,4.95));
      pivot.lerp(g.field,pull*.22);
    }
  }
  // Knocks from other wreckage, worked out in debris.js.
  // Afterwards a section turns evenly from the pose it was struck in.
  if(g.hits){
    let last=null;
    for(const h of g.hits){
      if(age<=h.at)break;
      pivot.addScaledVector(h.dv,age-h.at);last=h;
    }
    if(last)g.q.setFromAxisAngle(last.axis,last.rate*(age-last.at)).multiply(last.q);
  }
  g.offset.copy(g.center).applyQuaternion(g.q).negate().add(pivot);
  return pivot;
}
export function zoneAt({cuts,width,top,slope},p){
  let col=0;while(col<4&&p.x+slope*p.y-.14*p.z>cuts[col])col++;
  return col*4+(p.z< -width?1:p.z>width?2:p.y>top?3:0);
}
export function cellAt(u,p){
  return u.breakup.cells[zoneAt(u.breakup.layout,p)];
}

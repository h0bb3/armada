import {Vector3} from 'three';
import {looks} from './fleet/cards.js';
import {random} from './world.js';
import {fouls} from './nozzles.js';

// What a ship that is still in the fight has lost. The hull keeps its shape for as
// long as it lives (Tobias, 1 January 2027: bending all of it looked like a graphics
// bug). Instead holes are blown in it, one after the other as it loses hull: dark
// inside with embers, torn plates round them, soot over the plating, and flames,
// smoke and sparks out of the newest (effects.js). They close again as it is mended.
//   u.wear  how much of its hull is gone just now, 0 to 1
//   u.dent  which ship it is, 0 to 15: where the holes come (dent%looks) and which
//           lamps go out
const {min,max,exp,abs,sqrt,ceil,round}=Math;
export const holes=9;
// Hole i opens over a little of the hull: the first at 94% and the last at 30%. An
// open hole grows with every further loss. The shader has the same sums.
const first=.06,every=.08,wide=.08,small=.68,more=.8;
const smooth=x=>{x=min(1,max(0,x));return x*x*(3-2*x);};
export const opening=(i,wear)=>smooth((wear-first-every*i)/wide)*(small+more*wear),widest=small+more;
export const bursts=i=>first+every*i+wide/2;

// ---- over time -------------------------------------------------------------------
// From a list of [time, wear] in order.
export function wearAt(list,t){
  let lo=0,hi=list.length-1;
  if(t<=list[0][0])return list[0][1];
  if(t>=list[hi][0])return list[hi][1];
  while(hi-lo>1){const i=lo+hi>>1;if(list[i][0]<=t)lo=i;else hi=i;}
  const [a,x]=list[lo],[b,y]=list[hi];
  return x+(y-x)*(t-a)/(b-a);
}
// The whole curve of a ship until it is lost. hits are {t, hp, pull}: the hull left
// after each, in order, and for a black hole how much of it that took. Nothing shows
// before the hit lands, so every hit has a point of its own. A black hole tears the
// ship open slowly, for as long as it grows and pulls.
const ease=(a,b,x)=>{const k=Math.min(1,Math.max(0,(x-a)/(b-a)));return k*k*(3-2*k);};
export const sputter=(wear,kind,clock)=>1-.8*ease(.5,.75,wear)*ease(.3,.5,Math.sin(clock*9.7+kind*1.9)*Math.sin(clock*3.1+kind*3.7));
export const pullTime=2.4;
export function wearing(hits,hp,full,end){
  const times=[...new Set([...Array.from({length:ceil(end*10)+1},(_,i)=>i/10),...hits.map(h=>h.t),end])].filter(t=>t<=end).sort((a,b)=>a-b),out=[];
  const pulls=[];let i=0,s=null,last=0;
  for(const t of times){
    const to=min(1,max(0,1-(hp+pulls.reduce((sum,p)=>sum+p.pull*(1-smooth((t-p.t)/pullTime)),0))/full));
    out.push([t,s=s===null?to:s+(to-s)*(1-exp(-(to>s?5:1.6)*(t-last)))]);last=t;
    // What lands now shows from here on.
    for(;i<hits.length&&hits[i].t<=t;i++){hp=hits[i].hp;if(hits[i].pull)pulls.push(hits[i]);}
  }
  return out;
}
// When the holes are blown, {t, i} in order. One that was mended can be blown again.
export function blown(list){
  const out=[];
  for(let k=1;k<list.length;k++)for(let i=0;i<holes;i++){
    const at=bursts(i),[t0,a]=list[k-1],[t1,b]=list[k];
    if(a<at&&b>=at)out.push({t:t0+(t1-t0)*(at-a)/(b-a),i});
  }
  return out;
}
// In 255 steps. Wear and dent ride on top of the ion sweep and the faults in
// state.x, and above them how far the ship has been refitted (0 to 3).
export const pack=u=>16*((u.wear>0?round(min(1,u.wear)*255)+256*((u.dent??0)%16):0)+4096*(u.refit??0));

// ---- where the holes come --------------------------------------------------------
// Found on the hull itself, for each of the looks that are wanted: on broad outer plating,
// clear of guns, drives, thrusters and launchers, apart from each other and mostly
// where one who looks down on the ship can see them.
const v=(x=0,y=0,z=0)=>new Vector3(x,y,z);
const base=[0,.034,.034,.034,.031],sizes=[1.05,.8,1.15,.84,1.05,.78,1.2,.86,1.1];
export function scar(yard,rank,seed,wanted=[0,1,2,3]){
  const rolls=Array.from({length:looks},(_,look)=>random(`${seed}/${look}`)),enough=holes*2.4;
  // A hull has to be ready before its battle is, so the sums are written out.
  const P=yard.p,Z=yard.zone,a=v(),b=v(),c=v(),n=v(),e1=v();
  const load=i=>{a.fromArray(P,i*3);b.fromArray(P,i*3+3);c.fromArray(P,i*3+6);};
  // Where a line meets the plating first, from a list of triangles. any: the first that
  // is found will do.
  function meet(list,from,dir,far=Infinity,any=false){
    const {x:ox,y:oy,z:oz}=from,{x:dx,y:dy,z:dz}=dir;let best=far,at=-1;
    for(let m=0;m<list.length;m++){
      const k=list[m]*3,ax=P[k],ay=P[k+1],az=P[k+2],ux=P[k+3]-ax,uy=P[k+4]-ay,uz=P[k+5]-az,wx=P[k+6]-ax,wy=P[k+7]-ay,wz=P[k+8]-az;
      const hx=dy*wz-dz*wy,hy=dz*wx-dx*wz,hz=dx*wy-dy*wx,det=ux*hx+uy*hy+uz*hz;
      if(det<1e-14&&det>-1e-14)continue;
      const sx=ox-ax,sy=oy-ay,sz=oz-az,x=(sx*hx+sy*hy+sz*hz)/det;if(x<0||x>1)continue;
      const qx=sy*uz-sz*uy,qy=sz*ux-sx*uz,qz=sx*uy-sy*ux,y=(dx*qx+dy*qy+dz*qz)/det;if(y<0||x+y>1)continue;
      const t=(wx*qx+wy*qy+wz*qz)/det;if(t>1e-5&&t<best){best=t;at=list[m];if(any)break;}
    }
    return at<0?null:{t:best,i:at};
  }
  // The housings of the thrusters are finer in some models than in others. They keep clear
  // of the holes anyway, and every model is to have the same ones.
  const solids=yard.solids.filter(x=>!x.jet).map(x=>{const {min:lo,max:hi}=x.box;return {...x,skin:null,lo:[lo.x,lo.y,lo.z],hi:[hi.x,hi.y,hi.z],long:max(hi.x-lo.x,hi.y-lo.y,hi.z-lo.z)};});
  const skinOf=x=>{if(!x.skin){x.skin=[];for(let i=x.start;i<x.end;i+=3)if(Z[i]<32)x.skin.push(i);}return x.skin;};
  function around(p,far){
    const out=[],[x0,y0,z0]=[p.x-far,p.y-far,p.z-far],[x1,y1,z1]=[p.x+far,p.y+far,p.z+far];
    for(const x of solids)if(x.lo[0]<=x1&&x.hi[0]>=x0&&x.lo[1]<=y1&&x.hi[1]>=y0&&x.lo[2]<=z1&&x.hi[2]>=z0)for(const i of skinOf(x)){
      const k=i*3;
      if(P[k]>x1&&P[k+3]>x1&&P[k+6]>x1||P[k]<x0&&P[k+3]<x0&&P[k+6]<x0||P[k+1]>y1&&P[k+4]>y1&&P[k+7]>y1||P[k+1]<y0&&P[k+4]<y0&&P[k+7]<y0||P[k+2]>z1&&P[k+5]>z1&&P[k+8]>z1||P[k+2]<z0&&P[k+5]<z0&&P[k+8]<z0)continue;
      out.push(i);
    }
    return out;
  }
  function covered(p,dir){
    const o=[p.x,p.y,p.z],d=[dir.x||1e-9,dir.y||1e-9,dir.z||1e-9];
    for(const x of solids){
      // The slabs of its box.
      let near=0,far=1;
      for(let k=0;k<3;k++){const t0=(x.lo[k]-o[k])/d[k],t1=(x.hi[k]-o[k])/d[k];if(t0<t1){if(t0>near)near=t0;if(t1<far)far=t1;}else{if(t1>near)near=t1;if(t0<far)far=t0;}}
      if(near<=far&&meet(skinOf(x),p,dir,1,true))return true;
    }
    return false;
  }
  // Points on the plating, every square as likely as the next.
  const faces=[],sums=[];let total=0;
  for(const x of solids){
    if(x.long<.1)continue;
    for(let i=x.start;i<x.end;i+=3){
      if(Z[i]>31||yard.nozzle[i*2]<2)continue;
      const k=i*3,ux=P[k+3]-P[k],uy=P[k+4]-P[k+1],uz=P[k+5]-P[k+2],wx=P[k+6]-P[k],wy=P[k+7]-P[k+1],wz=P[k+8]-P[k+2];
      const X=uy*wz-uz*wy,Y=uz*wx-ux*wz,W=ux*wy-uy*wx,area=sqrt(X*X+Y*Y+W*W)/2;if(area<1e-6)continue;
      total+=area;faces.push(i);sums.push(total);
    }
  }
  const pick=r=>{const x=r()*total;let lo=0,hi=sums.length-1;while(lo<hi){const m=lo+hi>>1;if(sums[m]<x)lo=m+1;else hi=m;}return faces[lo];};
  const size=base[rank]*1.15,side=v(),up=v(),from=v(),down=v();
  const clear=p=>yard.mounts.every(([x,y,z])=>Math.hypot(p.x-x,p.y-y,p.z-z)>size+.046)&&yard.engines.every(e=>Math.hypot(p.x-e.x,p.y-e.y,p.z-e.z)>size+e.size*.75)&&
    (yard.thrusters??[]).every(j=>Math.hypot(p.x-j.x,p.y-j.y,p.z-j.z)>size*1.2)&&(!yard.ramp||Math.hypot(p.x-yard.ramp[0],p.y-yard.ramp[1],abs(p.z)-yard.ramp[2])>size*1.3);
  const none=()=>({p:v(),n:v(0,1,0),r:0});
  const sites=Array.from({length:looks},(_,look)=>{
    if(!wanted.some(d=>d%looks===look))return Array.from({length:holes},none);
    const r=rolls[look],spots=[],list=[];
    // Strict at first. A hull of slender parts has to do with less.
    for(const [hold,seen,tries] of [[7,-.15,200],[5,-.5,200],[3,-1,600]]){
      for(let k=0;k<tries&&spots.length<enough;k++){
        const i=pick(r);load(i);const x=sqrt(r()),y=r(),p=v().addScaledVector(a,1-x).addScaledVector(b,x*(1-y)).addScaledVector(c,x*y);
        n.subVectors(b,a).cross(e1.subVectors(c,a)).normalize();
        if(n.y<seen||p.x<-.44||!clear(p)||spots.some(o=>o.p.distanceTo(p)<size*.55))continue;
        const normal=n.clone();
        if(covered(from.copy(p).addScaledVector(normal,.002),normal))continue;
        side.set(1,0,0);if(abs(normal.x)>.8)side.set(0,0,1);side.cross(normal).normalize();up.crossVectors(normal,side);down.copy(normal).negate();
        const near=around(p,size*1.1);let held=0;
        for(let j=0;j<8;j++){
          const w=j*Math.PI/4;
          if(meet(near,from.copy(p).addScaledVector(normal,size*.55).addScaledVector(side,Math.cos(w)*size*.85).addScaledVector(up,Math.sin(w)*size*.85),down,size*1.1,true))held++;
        }
        if(held>=hold)spots.push({p,n:normal,held});
      }
      if(spots.length>=holes*1.5)break;
    }
    // One after the other, as far from the rest as it gets. Those in the middle of the
    // ship and on top come first.
    for(let i=0;i<holes&&spots.length;i++){
      let best=null,most=-Infinity;
      for(const o of spots){
        const apart=list.length?min(...list.map(x=>x.p.distanceTo(o.p))):.3;
        const worth=min(apart,.3)*3+.045*o.held+.3*o.n.y-(i<2?abs(o.p.x)*.7:0)+r()*.25-(apart<size*2.3?4:0);
        if(worth>most){most=worth;best=o;}
      }
      spots.splice(spots.indexOf(best),1);
      list.push({p:best.p,n:best.n,r:base[rank]*sizes[i]*r.range(.92,1.08)});
    }
    while(list.length<holes)list.push(none());
    return list;
  });
  strip(yard,solids,sites);
  for(const [look,list] of sites.entries())list.forEach((site,i)=>{if(site.r)plates(yard,site,look*holes+i,around(site.p,site.r*1.9),meet,random(`${seed}/${look}/${i}`));});
  return sites;
}
// Small fittings beside a hole go with it. They hang on one thing only, and nothing
// hangs on them. For the shader it stands in nozzle.y: 5 to 7 with which hole a corner
// is lost, a digit for each look (1 to 9, 0 for none) so that no look depends on which
// others there are. From 8 on it says of which hole it is a torn plate. Engines have
// nozzle.x under 2.
export const lostWith=near=>5+near.reduce((sum,i,look)=>sum+i*10**look,0)/5000;
function strip(yard,solids,sites){
  const g=.0015,meets=(x,y)=>x!==y&&x.lo[0]-g<=y.hi[0]&&x.hi[0]+g>=y.lo[0]&&x.lo[1]-g<=y.hi[1]&&x.hi[1]+g>=y.lo[1]&&x.lo[2]-g<=y.hi[2]&&x.hi[2]+g>=y.lo[2];
  const needed=[...yard.mounts.map(([x,y,z])=>[v(x,y,z),.05]),...yard.engines.map(e=>[v(e.x,e.y,e.z),e.size*.8]),...(yard.thrusters??[]).map(j=>[v(j.x,j.y,j.z),.016])];
  if(yard.ramp)for(const s of [-1,1])needed.push([v(yard.ramp[0],yard.ramp[1],s*yard.ramp[2]),.03]);
  const mid=v();
  for(const x of solids){
    if(x.long>.11||needed.some(([p,far])=>x.box.distanceToPoint(p)<far))continue;
    x.box.getCenter(mid);
    const near=sites.map(list=>{let best=0,far=Infinity;for(const [i,s] of list.entries())if(s.r&&x.box.distanceToPoint(s.p)<s.r*.9&&s.p.distanceTo(mid)<far){best=i+1;far=s.p.distanceTo(mid);}return best;});
    if(!near.some(Boolean)||solids.some(y=>meets(x,y)&&(y.long<x.long||!solids.some(z=>z!==x&&meets(y,z)))))continue;
    for(let i=x.start;i<x.end;i++)if(yard.nozzle[i*2]>=2)yard.nozzle[i*2+1]=lostWith(near);
  }
}
// Would a point be in the flame of a thruster or of an engine?
export function burnt(yard,p){
  const inside=(x,y,z,dx,dy,dz,far,wide,lean)=>{const a=p.x-x,b=p.y-y,c=p.z-z,along=a*dx+b*dy+c*dz;return along>-wide*.5&&along<far&&Math.hypot(a-along*dx,b-along*dy,c-along*dz)<wide+max(0,along)*lean;};
  return (yard.thrusters??[]).some(j=>inside(j.x,j.y,j.z,j.dx,j.dy,j.dz,j.size*12,j.size*1.3,.13))||yard.engines.some(e=>inside(e.x,e.y,e.z,-1,0,0,e.size*5,e.size*.9,0));
}
// The torn edge of a hole: plates that were bent out by the blast. Each corner lies at
// the root of its plate, so that nothing shows while the hole is closed, and tear says
// how far from there it is when it is open. nozzle.x is how far out it is, from 4 to 5.
function plates(yard,site,code,list,meet,r){
  const {p,n,r:R}=site,side=v(1,0,0);if(abs(n.x)>.8)side.set(0,0,1);
  side.cross(n).normalize();const up=v().crossVectors(n,side),down=n.clone().negate(),count=7+Math.floor(r()*3),turn=r()*7;
  for(let k=0;k<count;k++){
    if(r()<.14)continue;
    const w=turn+(k+r.range(-.2,.2))*Math.PI*2/count,out=v().addScaledVector(side,Math.cos(w)).addScaledVector(up,Math.sin(w)),along=v().crossVectors(n,out);
    const top=v().copy(p).addScaledVector(n,R).addScaledVector(out,R*r.range(.84,1)),hit=meet(list,top,down,R*1.9);
    if(!hit)continue;
    const root=top.clone().addScaledVector(down,hit.t+.0006),C=yard.c,tone=[0,1,2].map(j=>C[hit.i*3+j]),zone=yard.zone[hit.i]%32;
    // Bright paint and lamps would shine in the edge.
    const light=max(...tone);if(light>.5)for(let j=0;j<3;j++)tone[j]*=.5/light;
    const long=R*r.range(.3,1)*(r()<.25?1.35:1),half=Math.PI*R/count*r.range(.62,1.05),rise=r.range(.25,.9),curl=r.range(.5,1.7),twist=r.range(-.7,.7),notch=r.range(-.4,.4);
    const rows=[[0,1],[.45,r.range(.72,.95)],[1,r.range(.12,.55)]].map(([q,wideAt])=>{
      const a=rise+curl*q*.5,at=v().addScaledVector(out,Math.cos(a)*long*q).addScaledVector(n,Math.sin(a)*long*q),t=twist*q;
      const tip=q===1?notch*long*.5:0;
      return [-1,1].map(s=>at.clone().addScaledVector(along,s*half*wideAt*Math.cos(t)).addScaledVector(n,s*half*wideAt*Math.sin(t)).addScaledVector(out,s*tip));
    });
    // None stands where a gun is trained or in a flame. One that would is torn off shorter,
    // or off.
    const grid=[0,.5,1].flatMap(s=>[rows[0],[0,1].map(j=>v().lerpVectors(rows[0][j],rows[1][j],.5)),rows[1],[0,1].map(j=>v().lerpVectors(rows[1][j],rows[2][j],.5)),rows[2]].map(([a,b])=>v().lerpVectors(a,b,s)));
    const free=k=>[.5,.75,1].every(open=>grid.every(x=>{top.copy(root).addScaledVector(x,k*widest*open);return !fouls(yard.mounts,top,.002)&&!burnt(yard,top);}));
    const keep=[1,.6,.35].find(free);if(!keep)continue;
    if(keep<1)for(const x of rows.flat())x.multiplyScalar(keep);
    for(let j=0;j<2;j++){
      const [A,B]=rows[j],[D,E]=rows[j+1],near=[0,.45][j],far=[.45,1][j];
      for(const face of [[[A,near],[B,near],[E,far]],[[A,near],[E,far],[D,far]],[[A,near],[E,far],[B,near]],[[A,near],[D,far],[E,far]]]){
        const normal=v().subVectors(face[1][0],face[0][0]).cross(v().subVectors(face[2][0],face[0][0]));
        if(normal.lengthSq()<1e-16)continue;
        normal.normalize();
        for(const [x,far] of face){
          yard.p.push(root.x,root.y,root.z);yard.n.push(normal.x,normal.y,normal.z);yard.c.push(...tone);yard.zone.push(zone);
          yard.nozzle.push(4+far,8+code);yard.tear.push(x.x,x.y,x.z,0);
        }
      }
    }
  }
}
// The holes of a hull as the shader takes them.
export const spotsOf=sites=>Float32Array.from({length:looks*holes*4},(_,k)=>{const s=sites[Math.floor(k/4/holes)][(k>>2)%holes];return [s.p.x,s.p.y,s.p.z,s.r][k%4];});

// ---- the hull shader -------------------------------------------------------------
// Both halves need holes and how far each of them is open.
const shared=`
uniform vec4 holes[${looks*holes}];
float opened(int i,float wear){return smoothstep(0.,1.,(wear-${first}-${every}*float(i))/${wide})*(${small}+${more}*wear);}`;
// A corner of a fitting that is lost, or of a torn plate.
export const woundVertex=`${shared}
varying vec3 vEye;`;
export const woundPlace=`
  // An empty place in the layer has no size at all.
  vEye=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/max(1e-6,dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz));
  if(nozzle.x>3.&&nozzle.y>4.5){
    bool plate=nozzle.y>7.5;
    int look=int(mod(worn.y+.5,${looks}.)),of=plate?int(nozzle.y-7.5)-look*${holes}:-1;
    if(!plate){float n=floor((nozzle.y-5.)*5000.+.5);for(int k=0;k<look;k++)n=floor(n/10.+.01);of=int(mod(n,10.)+.5)-1;}
    float open=worn.x>0.&&of>=0&&of<${holes}?opened(of,worn.x):0.;
    if(plate?open<=0.:open>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(plate){p+=tear.xyz*open;vLocal=p;}
  }`;
export const woundFragment=`${shared}
uniform float clock;
varying vec3 vEye;
float chance(float a,float b){return fract(sin(a*12.9898+b*78.233)*43758.5453);}
// How much light a lamp still gives: some have gone out, and some flicker.
float current(float wear,float kind){
  float cell=floor(vLocal.x*11.+kind*.37)+step(0.,vLocal.z)*31.+step(.02,vLocal.y)*57.,luck=chance(cell,kind);
  if(luck<wear*.8)return .02;
  if(luck>wear*1.15)return 1.;
  return .12+.88*step(.45,chance(floor(clock*9.),cell));
}
// The drive of a ship that has lost half its hull misses now and then, the more the
// worse it is. sputter() in JavaScript has the same sums.
float sputter(float wear,float kind){
  return 1.-.8*smoothstep(.5,.75,wear)*smoothstep(.3,.5,sin(clock*9.7+kind*1.9)*sin(clock*3.1+kind*3.7));
}
// color is the lit plating, base its paint.
vec3 wounded(vec3 color,vec3 base,float wear,float kind,float panel,float lit,float age,inout float sooted){
  int from=int(mod(kind+.5,${looks}.))*${holes};
  float near=9.,smear=9.,R=1.;vec3 at=vec3(0.);float nr=0.;
  for(int i=0;i<${holes};i++){
    vec4 hole=holes[from+i];
    float r=hole.w*opened(i,wear);
    if(r<=0.0005)continue;
    vec3 q=(vLocal-hole.xyz)/r;
    float d=dot(q,q);
    if(d<near*near){near=sqrt(d);R=r;at=hole.xyz;nr=float(i);}
    // Soot has been drawn aft.
    q.x*=q.x<0.?.55:1.;smear=min(smear,length(q));
  }
  bool torn=vent.y>7.5&&vent.x>3.;
  float cold=exp(-age*.5);
  // Here and there the paint is scorched, the more the worse it is.
  float smudge=noise3(vLocal*vec3(9.,21.,21.)+kind*2.7);
  float grime=smoothstep(1.02-.5*wear,1.3-.5*wear,smudge+.55*(panel-.3));
  float black=max(grime*.75,0.);
  // How fine it is drawn. Asked for here, where every pixel comes by.
  float soft=max(fwidth(near)*1.1,.02);
  if(smear>4.5&&!torn){sooted=black;return color*(1.-.85*black);}
  vec3 s=(vLocal-at)/R;
  float ragged=noise3(s*1.9+kind+nr*3.1),fray=noise3(s*6.3+nr);
  black=max(black,1.-smoothstep(1.25,3.1,smear+1.5*(ragged-.5)+.7*(smudge-.5)));
  sooted=black;
  color*=1.-.9*black;
  // Each fire burns in its own time.
  float flick=.78+.14*sin(clock*7.3+nr*2.1+kind)+.08*sin(clock*17.1+nr*5.3);
  // It lights the plating round it.
  color+=vec3(1.,.31,.07)*(.02+base*.5)*flick*cold*exp(-max(0.,near-1.)*2.3)*.46;
  if(torn){
    float tip=clamp(vent.x-4.,0.,1.);
    float hot=smoothstep(.45,.8,ragged)*(.25+.75*tip*tip);
    return color*.55+vec3(.035,.037,.04)*lit*(1.-tip)+vec3(1.5,.23,.025)*hot*hot*.8*cold*flick;
  }
  // The edge runs along the plates.
  // No hole is round: it is longer one way, and that way is its own.
  float along=dot(normalize(vec3(sin(nr*2.4+kind),cos(nr*3.7),sin(nr*5.1+kind*2.)+.01)),s);
  float edge=near*(.72+.66*ragged)+.22*along*along+.26*(fray-.5)+.3*(panel-.35);
  float inside=1.-smoothstep(1.-soft,1.+soft,edge);
  // Torn metal round the opening: a bare lip, hot here and there.
  float lips=exp(-abs(edge-1.03)*17.),fine=1.-.65*smoothstep(.07,.3,soft);
  color=mix(color,vec3(.09,.092,.095)*(.25+lit),lips*.5*(1.-black*.3));
  color+=vec3(1.9,.34,.04)*lips*smoothstep(.52,.8,ragged+.3*(fray-.5))*cold*flick*.85*fine;
  if(inside<=0.)return color;
  // What is behind it: the far wall of a room, without a room being built there.
  vec3 dir=normalize(vLocal-vEye),q=vLocal-at;
  float wall=R*1.35,b=dot(q,dir),c=dot(q,q)-wall*wall,go=-b+sqrt(max(0.,b*b-c));
  vec3 Q=(q+dir*go)/R;float deep=go/R;
  float junk=noise3(Q*3.7+nr),dust=noise3(Q*vec3(9.,13.,9.)+kind);
  // Decks and frames that end in the open, bent and broken off: dark against the fire.
  vec3 room=Q*vec3(1.05,1.7,1.2)+vec3(nr*.37,nr*.21,kind*.3)+(vec3(ragged,junk,fray)-.5)*.34;
  vec3 cell=abs(fract(room)-.5);
  float left=smoothstep(.36,.56,noise3(Q*1.7+nr*2.3+kind));
  float beams=gem?0.:max(smoothstep(.37,.44,cell.y),smoothstep(.41,.46,max(cell.x,cell.z)))*left;
  vec3 dark=vec3(.006,.008,.011)+vec3(.03,.033,.038)*beams*(.35+.65*junk)*(1.-.28*min(deep,2.5))*(.5+lit);
  // Embers lie in patches, and the fire moves over them.
  float bed=smoothstep(.53,.84,.62*noise3(Q*1.25+vec3(nr,0.,kind))+.38*junk);
  float lick=noise3(Q*2.3+vec3(0.,-clock*.55,clock*.23)+nr*4.);
  float heat=bed*(.22+.95*smoothstep(.35,.75,lick))*flick*cold*(.55+.45*fine);
  vec3 glow=vec3(1.9,.4,.045)*heat+vec3(1.25,.85,.32)*heat*heat*smoothstep(.55,.9,dust+.3*lick);
  // The smoke in there is lit by it.
  glow=glow*(1.-.86*beams)+vec3(.07,.017,.004)*(.4+bed)*(.5+.5*junk)*flick*cold;
  // In stone it is the light within that leaks.
  if(gem)glow+=sideColor*.34*smoothstep(.6,.86,junk*.7+dust*.4)*cold;
  return mix(color,dark+glow,inside);
}`;

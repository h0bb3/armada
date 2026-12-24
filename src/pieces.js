import {ease,rips} from './bend.js';
import {Vector3,Quaternion,Box3} from 'three';
import {zoneAt,zones,launch} from './fracture.js';
import {openingTime,looseAt} from './breach.js';

// Which plates of a hull really hang together. Every solid volume is filled
// with small cells, and volumes that share a cell are welded. That gives a
// list of pieces, each inside one fracture zone and on one side of a gravity
// cut, and the welds between them. What a wreck does with it is decided for
// each ship, since the bulkheads give way in different places.
const grid=.009,nx=136,ny=60,nz=96; // -.61 to .61, -.27 to .27, -.43 to .43
const slice=ny*nz,tagged=4096,most=160;
const v=(x,y,z)=>new Vector3(x,y,z);
const cellOf=(x,y,z)=>{
  const i=Math.floor(x/grid)+nx/2,j=Math.floor(y/grid)+ny/2,k=Math.floor(z/grid)+nz/2;
  return i<0||j<0||k<0||i>=nx||j>=ny||k>=nz?-1:i*slice+j*nz+k;
};
const placeOf=(c,out)=>out.set((Math.floor(c/slice)-nx/2+.5)*grid,(Math.floor(c/nz)%ny-ny/2+.5)*grid,(c%nz-nz/2+.5)*grid);
class Union{
  p=[];
  add(){return this.p.push(this.p.length)-1;}
  find(a){const p=this.p;while(p[a]!==a)a=p[a]=p[p[a]];return a;}
  join(a,b){a=this.find(a);b=this.find(b);if(a!==b)this.p[Math.max(a,b)]=Math.min(a,b);}
}
const around=[];
for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)if(i||j||k)around.push(i*slice+j*nz+k);
const ahead=[1,nz,slice];
let owner,mark,span0,span1;
export function weld(model,layout,cut=null){
  const p=model.geo.attributes.position.array,zone=model.geo.attributes.zone.array,total=nx*ny*nz;
  owner??=new Int32Array(total).fill(-1);mark??=new Int16Array(total);
  span0??=new Float32Array(slice);span1??=new Float32Array(slice);
  const u=new Union(),key=[],joints=[],spot=v(),used=[],nodeOf=new Int32Array(total).fill(-1);
  // A skin thinner than most of a cell beside the cut does not hold anything.
  const inside=q=>cut!==null&&q.distanceToSquared(cut.center)<(cut.radius+grid*.6)**2;
  const list=[],put=c=>{if(c>=0&&!mark[c]){mark[c]=1;list.push(c);}};
  for(const s of model.solids){
    list.length=0;
    let only=-2;const lo=s.box.min,hi=s.box.max;
    // Slivers are thinner than a cell. For the rest, lines along the keel
    // from the first plate they meet to the last fill the convex sections.
    const thin=Math.min(hi.y-lo.y,hi.z-lo.z)<grid*2.5,rows=[];
    for(let f=s.start;f<s.end;f+=3){
      if(zone[f]>31)continue;
      only=only===-2||only===zone[f]?zone[f]:-1;
      const i=f*3,ax=p[i],ay=p[i+1],az=p[i+2],bx=p[i+3]-ax,by=p[i+4]-ay,bz=p[i+5]-az,cx=p[i+6]-ax,cy=p[i+7]-ay,cz=p[i+8]-az;
      const n=Math.max(1,Math.ceil(Math.sqrt(Math.max(bx*bx+by*by+bz*bz,cx*cx+cy*cy+cz*cz,(bx-cx)**2+(by-cy)**2+(bz-cz)**2))/(grid*.8)));
      for(let a=0;a<=n;a++)for(let b=0;a+b<=n;b++)put(cellOf(ax+(bx*a+cx*b)/n,ay+(by*a+cy*b)/n,az+(bz*a+cz*b)/n));
    }
    if(!thin){
      const skin=list.length;
      for(let i=0;i<skin;i++){
        const c=list[i],row=c%slice,x=Math.floor(c/slice);
        if(!span1[row]){span0[row]=x;span1[row]=x+1;rows.push(row);}
        else{span0[row]=Math.min(span0[row],x);span1[row]=Math.max(span1[row],x+1);}
      }
      // Only between skin cells of a run that a ray would call inside: a loft
      // is convex across the keel, so test against its lateral spread too.
      const wide=new Map();
      for(let i=0;i<skin;i++){
        const c=list[i],k=c-c%nz,z=c%nz,e=wide.get(k);
        if(e){e[0]=Math.min(e[0],z);e[1]=Math.max(e[1],z);}else wide.set(k,[z,z]);
      }
      for(const row of rows){
        const z=row%nz;
        for(let x=span0[row]+1;x<span1[row]-1;x++){
          const e=wide.get(x*slice+row-z);
          if(e&&z>e[0]&&z<e[1])put(x*slice+row);
        }
        span1[row]=0;
      }
    }
    // Most volumes are small and lie in one zone, clear of the cut's edge.
    const far=cut?Math.hypot(...['x','y','z'].map(k=>Math.max(Math.abs(lo[k]-cut.center[k]),Math.abs(hi[k]-cut.center[k])))):9;
    const edge=cut?cut.radius+grid*.6:0,whole=only>=0&&(far<edge-grid*2||!cut||s.box.distanceToPoint(cut.center)>edge+grid*2);
    if(whole){
      const id=u.add();key.push(only+(far<edge?zones:0));
      for(const c of list){
        mark[c]=0;
        if(owner[c]<0){owner[c]=id;used.push(c);}
        else if(key[owner[c]]===key[id])u.join(owner[c],id);
        else joints.push(owner[c],id);
      }
      continue;
    }
    for(const c of list){
      placeOf(c,spot);
      mark[c]=1+(only<0?zoneAt(layout,spot):only)+(inside(spot)?zones:0);
    }
    // Connected parts of the volume, zone by zone.
    for(const c of list){
      if(nodeOf[c]>=0)continue;
      const id=u.add(),k=mark[c],stack=[c];key.push(k-1);nodeOf[c]=id;
      while(stack.length){
        const a=stack.pop();
        for(const d of around){const b=a+d;if(b>=0&&b<total&&mark[b]===k&&nodeOf[b]<0){nodeOf[b]=id;stack.push(b);}}
      }
    }
    for(const c of list){
      const id=nodeOf[c];
      for(const d of ahead){const other=c+d<total?nodeOf[c+d]:-1;if(other>=0&&other!==id)joints.push(id,other);}
      if(owner[c]<0){owner[c]=id;used.push(c);}
      else if(key[owner[c]]===key[id])u.join(owner[c],id);
      else joints.push(owner[c],id);
    }
    for(const c of list){mark[c]=0;nodeOf[c]=-1;}
  }
  // Measure the pieces, largest first.
  const found=new Map();
  for(const c of used){
    const id=u.find(owner[c]);let a=found.get(id);
    if(!a)found.set(id,a={cell:key[id]%zones,inner:key[id]>=zones,n:0,sum:v(),box:new Box3(),id});
    placeOf(c,spot);a.n++;a.sum.add(spot);a.box.expandByPoint(spot);
  }
  const pieces=[...found.values()].sort((a,b)=>b.n-a.n);
  // A few slivers too many ride with the nearest piece of the same zone.
  const index=new Map(),near=(a,list)=>{
    let best=0,least=Infinity;
    list.forEach((b,i)=>{const d=b.box.distanceToPoint(a.box.min)+(b.cell===a.cell&&b.inner===a.inner?0:9);if(d<least){least=d;best=i;}});
    return best;
  };
  pieces.forEach((a,i)=>{index.set(a.id,i<most?i:near(a,pieces.slice(0,most)));a.center=a.sum.divideScalar(a.n);a.box.expandByScalar(grid*.5);});
  pieces.length=Math.min(pieces.length,most);
  const map=new Uint8Array(total),links=new Set();
  for(const c of used){map[c]=index.get(u.find(owner[c]))+1;owner[c]=-1;}
  for(let i=0;i<joints.length;i+=2){
    const a=index.get(u.find(joints[i])),b=index.get(u.find(joints[i+1]));
    if(a!==b)links.add(Math.min(a,b)*256+Math.max(a,b));
  }
  // The piece at a point on the plating. Prefers a zone when one is given.
  const at=(q,cell=-1)=>{
    const x=Math.floor(q.x/grid)+nx/2,y=Math.floor(q.y/grid)+ny/2,z=Math.floor(q.z/grid)+nz/2;
    let best=-1,least=Infinity;
    for(let r=0;r<5;r++){
      for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){
        if(Math.max(Math.abs(i),Math.abs(j),Math.abs(k))!==r)continue;
        const a=x+i,b=y+j,c=z+k;
        if(a<0||b<0||c<0||a>=nx||b>=ny||c>=nz)continue;
        const id=map[a*slice+b*nz+c]-1;if(id<0)continue;
        const d=i*i+j*j+k*k+(cell>=0&&pieces[id].cell!==cell?9:0)+(pieces[id].inner?4:0);
        if(d<least){least=d;best=id;}
      }
      if(least<=r*r)break;
    }
    if(best>=0)return best;
    pieces.forEach((a,i)=>{const d=a.box.distanceToPoint(q)+(cell>=0&&a.cell!==cell?.2:0);if(d<least||best<0){least=d;best=i;}});
    return best;
  };
  return {pieces,links:[...links].map(k=>[k>>8,k&255]),at,cut};
}
// Mark every vertex with its piece, for the hull shader.
export function stamp(model,w){
  const zone=model.geo.attributes.zone,p=model.geo.attributes.position.array,z=zone.array,q=v();
  for(let i=0;i<z.length;i+=3){
    const wall=z[i]<0,code=wall?-z[i]-1:z[i],cell=code%32;
    q.set((p[i*3]+p[i*3+3]+p[i*3+6])/3,(p[i*3+1]+p[i*3+4]+p[i*3+7])/3,(p[i*3+2]+p[i*3+5]+p[i*3+8])/3);
    // Of a plate that the cut runs through, the part outside is what stays.
    if(w.cut&&!wall){
      let far=-1;
      for(let k=0;k<3;k++){const j=(i+k)*3,d=(p[j]-w.cut.center.x)**2+(p[j+1]-w.cut.center.y)**2+(p[j+2]-w.cut.center.z)**2;if(d>far){far=d;if(d>w.cut.radius**2&&q.distanceToSquared(w.cut.center)<w.cut.radius**2)q.fromArray(p,j);}}
    }
    const tag=code+tagged*(w.at(q,cell)+1);
    z[i]=z[i+1]=z[i+2]=wall?-1-tag:tag;
  }
  zone.needsUpdate=true;
}

// Groups of pieces that hold together when only some of the welds do.
function clusters(w,has,holds){
  const u=new Union();w.pieces.forEach(()=>u.add());
  for(const [a,b] of w.links)if(has(a)&&has(b)&&holds(a,b))u.join(a,b);
  const sets=new Map();
  w.pieces.forEach((a,i)=>{if(!has(i))return;const k=u.find(i);if(!sets.has(k))sets.set(k,{n:0,ids:[]});const s=sets.get(k);s.n+=a.n;s.ids.push(i);});
  return [...sets.values()].sort((a,b)=>b.n-a.n);
}
function measure(w,ids){
  const box=new Box3(),center=v();let n=0;
  for(const i of ids){const a=w.pieces[i];box.union(a.box);center.addScaledVector(a.center,a.n);n+=a.n;}
  return {box,center:center.divideScalar(n),n};
}
const deep=(w,a)=>w.pieces[a].inner;

// A gravity cut in a ship that lives on: what no longer reaches the hull
// drifts away on its own from the moment the well lets go.
export function shed(u,w,r,place){
  const cut=u.breach;u.loose=null;
  if(!cut||!Number.isFinite(cut.time)||cut.time>u.die)return;
  const bow=i=>cut.bow&&w.pieces[i].center.x>cut.center.x;
  // The stones of a glass hull hover free of each other. Each is held by the
  // nearest stone further in, for as long as that one is there.
  const whole=clusters(w,()=>true,()=>true),held=[];
  for(const s of whole.slice(1)){
    let best=null,least=Infinity;
    for(const i of s.ids)for(const j of whole[0].ids){
      const d=w.pieces[i].center.distanceTo(w.pieces[j].center)-.1*Math.cbrt(w.pieces[j].n*grid**3)+(deep(w,j)?.05:0);
      if(d<least){least=d;best=[i,j];}
    }
    // A bow that is cut off has no field left to hold its stones.
    if(best&&!bow(best[0]))held.push(best);
  }
  const outer={...w,links:[...w.links,...held]};
  const sets=clusters(outer,i=>!deep(w,i),(a,b)=>bow(a)===bow(b));
  const seen=new Set(),list=[];
  for(const s of sets){
    const half=bow(s.ids[0])?1:0;
    if(!seen.has(half)){seen.add(half);continue;}
    const {box,center,n}=measure(w,s.ids),size=box.getSize(v());
    const out=center.clone().sub(cut.center);out.y+=center.y*1.4;out.z+=center.z*1.4;out.normalize();
    const g={ids:s.ids,n,center,q:new Quaternion(),offset:v(),half:size.x*.5,radius:size.length()*.5,
      drift:out.multiplyScalar(r.range(.011,.023)).add(v(r()-.5,r()-.5,r()-.5).multiplyScalar(.006)),
      axis:v(r()-.5,r()-.5,r()-.5).normalize(),spin:r.range(.09,.26)/(1+size.length()*2)};
    list.push(g);
  }
  if(!list.length)return;
  const host=new Array(w.pieces.length).fill(null);
  for(const g of list)for(const i of g.ids)host[i]=g;
  // place: the ship at the moment of release. They coast on in that frame.
  u.loose={list,host,at:w.at,from:cut.time+openingTime,length:u.length,pos:v(),rot:place.rot.clone(),vel:place.vel.clone(),base:place.pos.clone()};
}
// The sections of a wreck, split into bodies that hold together. The largest
// one keeps the motion of its section, which the collisions were worked out
// for. The others are free from the moment that the section lets go.
export function settle(u,w,r){
  const b=u.breakup,{cells,core}=b,cut=u.breach,loose=u.loose?.host;
  const bow=i=>!!cut?.bow&&w.pieces[i].center.x>cut.center.x;
  const has=i=>!bow(i)&&!loose?.[i]&&!(cut&&deep(w,i));
  const sets=clusters(w,has,(i,j)=>cells[w.pieces[i].cell]===cells[w.pieces[j].cell]);
  const host=w.pieces.map(a=>cells[a.cell]),kept=new Set(),bodies=[];
  let id=20;
  for(const s of sets){
    const g=host[s.ids[0]];
    if(!kept.has(g)){kept.add(g);continue;}
    const {box,center,n}=measure(w,s.ids),size=box.getSize(v());
    const body={id:id++,offset:v(),q:new Quaternion(),fall:g.fall,section:g,ids:s.ids,n,min:box.min,max:box.max,center,half:size.x*.5,wide:size.z*.5,high:size.y*.5,radius:size.length()*.5};
    launch(body,b,u.failure,r);
    if(b.bent){body.start=g.start+r.range(0,.5)/b.bent.pace;body.after+=body.start;ease(body,b,r);}
    else body.start=Math.min(.95,Math.max(body.start,g.start));
    body.after=Math.max(body.after,body.start+.3);
    for(const i of s.ids)host[i]=body;
    bodies.push(body);
  }
  b.host=host;b.at=w.at;b.pieces=w.pieces;b.loose=bodies;
  if(b.bent)for(const g of new Set(host))g.rips=rips(b,g);
  // Fires and vents stay on the plating they came from.
  for(const g of b.parts){
    g.fireBody=bodyAt(u,g.fire);
    for(const site of g.breaches??[])site.body=bodyAt(u,site.point);
  }
  return bodies;
}
// The body that carries a point of the hull in a wreck.
export const bodyAt=(u,p)=>u.breakup.host?.[u.breakup.at(p)]??u.breakup.cells[zoneAt(u.breakup.layout,p)];
const whole={offset:v(),q:new Quaternion()};
// What the rim of a gravity cut sits on: a shed plate, the severed bow, the
// hull as long as the ship lives, and then a body of the wreck. The old look
// has no such bodies.
export function rimSeat(u,field,p,t){
  const cut=u.breach,plate=looseAt(u,p,t),bow=!!cut.bow&&p.x>cut.center.x;
  return {hull:plate?u.loose:bow?cut.bow:u,part:plate??(field.weapon&&(bow||t<=u.die||!u.breakup.host)?whole:bodyAt(u,p))};
}

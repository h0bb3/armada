import {BufferAttribute,BufferGeometry} from 'three';
import {random} from './world.js';

// The flagship and the ships of the line are too large to pop into boxes. The
// skin swells between the frames, the keel folds, the sections let go one after the other as the blast reaches them, gather way
// slowly and stay bent. Everything is a function of the time since the blast,
// so a seek, the sound and the collisions all see the same wreck.
// The idea and the numbers come from h0bb3/deform-lab.
const yields=u=>u.rank===4||u.rank===3&&!u.breach&&!u.breakup.core;
const {exp,sin,cos,sqrt,abs,hypot,min,max}=Math;
const smooth=(x,a,b)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t);};

// The same blow is through a shorter ship sooner. The shader has the same line.
const paceOf=L=>L>200?1:200/L;
// Everything that breaks a ship up ends with this.
// The Wreckage Remembers is told from this one battle, second by second (see
// src/inquest/cases.js). It stays stiff until Tobias has said otherwise.
const told='4-038d';
export function slacken(w,u){if(w.seed!==told&&yields(u))soften(u,random(w.seed+'/bend/'+u.id));}
// Slow down a finished breakup. Draws from a stream of its own.
function soften(u,r){
  const b=u.breakup,L=u.length,turn=r.range(-.6,.6)+(r()<.5?0:Math.PI);
  // Steel and shell yield. Glass hardly bends before it parts.
  const give=u.f.family===2?.3:1,far=.17*(.5+.5*give);
  const pace=paceOf(L);
  b.bent={tau:.9*L/120,give,pace,fold:[cos(turn)*far,sin(turn)*far],row:-1};
  for(const g of b.parts){
    const old=g.start;
    // The front runs through the steel at about 1,100 m/s.
    g.start=.42/pace+g.center.distanceTo(b.source)*L*10/1100+r.range(0,.26)/pace;
    g.after+=g.start-old;
    ease(g,b,r);
  }
}
export function ease(g,b,r){
  g.tau=b.bent.tau*(g.section?.7:1);
  g.drift.multiplyScalar(.4).clampLength(0,.16);g.spin=min(.2,g.spin*.42);g.impulse*=.5;
  const a=r.range(-1.2,1.2)+(r()<.5?0:Math.PI),half=max(.05,g.half);
  const tip=min(.05,1.5*half*half)*r.range(.6,1)*b.bent.give/(half*half);
  g.crook=[cos(a)*tip,sin(a)*tip,r.range(-1.9,1.9)*min(1,.2/half)*b.bent.give];
}
// Way gathered since a section let go: a lean at first, then a steady drift.
export const heave=(t,tau)=>t-tau*(1-exp(-t/tau));

const cutsAt=[-.302,-.074,.119,.306];
// The open transverse cuts of a section, as bits.
export function rips({cells,open},g){
  let mask=0;
  const own=g.section??g;
  cells.forEach((c,i)=>{if(c===own)mask|=open[i]&15;});
  return mask;
}
// Where the steel at p has moved to, before the motion of its section.
// The vertex shader below does the same sums.
export function deform(b,g,p,age,out){
  let {x,y,z}=p;
  const s=b.source,{fold:[foldY,foldZ],give,pace}=b.bent,time=age*pace;
  const dx=x-s.x,d=hypot(dx,y-s.y,z-s.z),r=hypot(y,z)+.004;
  const swell=.058*exp(-d*d/.075)*(.8+.3*give*sin(x*43+y*31+s.z*50)*sin(z*37-x*19+y*23))*smooth(time-d*.55,-.05,1.05)*min(1,r/.03)/r;
  y+=y*swell;z+=z*swell;
  const fold=(sqrt(dx*dx+.008)-.0894)*smooth(time,.1,3.4);
  y+=foldY*fold;z+=foldZ*fold;
  const t=(age-g.start)*pace;
  if(t>0){
    const k=1-exp(-t/1.5),X=x-g.center.x,[bendY,bendZ,wring]=g.crook,a=wring*X*k,c=cos(a),n=sin(a);
    const oy=y-g.center.y,oz=z-g.center.z;
    const along=p.x+b.layout.slope*p.y-.14*p.z;let edge=0;
    cutsAt.forEach((at,i)=>{if(g.rips>>i&1)edge=max(edge,exp(-abs(along-at)/.034));});
    const lip=give*edge*k*(.013+.017*sin(p.y*51+p.z*44+g.center.x*20))/r;
    y=g.center.y+oy*c-oz*n+bendY*X*X*k+p.y*lip;z=g.center.z+oy*n+oz*c+bendZ*X*X*k+p.z*lip;
    x+=give*edge*k*.006*sin(p.y*73+p.z*61);
  }
  return out.set(x,y,z);
}
// A point of the hull on its way with the body that carries it.
export function carried(u,g,p,age,out){
  const b=u.breakup;
  if(b?.bent&&g.crook)deform(b,g,p,age,out);else out.copy(p);
  return out.applyQuaternion(g.q).add(g.offset);
}
// hitA holds the source and how far the hull yields, hitB the fold and the row. A wreck has no use for
// its wounds, and all the sixteen attributes are taken.
export const bendCode=`
uniform sampler2D bends;
vec3 deform(vec3 q,float age,vec4 crook,vec4 seat){
  vec3 p=q;
  float L=length(instanceMatrix[0].xyz),pace=L>200.?1.:200./L,time=age*pace;
  float give=hitA.w;
  float d=distance(p,hitA.xyz),dx=p.x-hitA.x,r=length(p.yz)+.004;
  float swell=.058*exp(-d*d/.075)*(.8+.3*give*sin(p.x*43.+p.y*31.+hitA.z*50.)*sin(p.z*37.-p.x*19.+p.y*23.))*smoothstep(-.05,1.05,time-d*.55)*min(1.,r/.03)/r;
  p.yz+=p.yz*swell;
  p.yz+=hitB.xy*(sqrt(dx*dx+.008)-.0894)*smoothstep(.1,3.4,time);
  float t=(age-crook.w)*pace;
  if(t>0.){
    float k=1.-exp(-t/1.5),X=p.x-seat.x,a=crook.z*X*k,c=cos(a),n=sin(a),edge=0.;
    vec2 o=p.yz-seat.yz;
    float along=q.x+hitB.z*q.y-.14*q.z;
    int mask=int(seat.w);
    vec4 near=exp(-abs(along-vec4(-.302,-.074,.119,.306))/.034);
    if((mask&1)!=0)edge=near.x;
    if((mask&2)!=0)edge=max(edge,near.y);
    if((mask&4)!=0)edge=max(edge,near.z);
    if((mask&8)!=0)edge=max(edge,near.w);
    float lip=give*edge*k*(.013+.017*sin(q.y*51.+q.z*44.+seat.x*20.))/r;
    p.yz=seat.yz+vec2(o.x*c-o.y*n,o.x*n+o.y*c)+crook.xy*X*X*k+q.yz*lip;
    p.x+=give*edge*k*.006*sin(q.y*73.+q.z*61.);
  }
  return p;
}`;

// A copy of a hull with no edge longer than reach. A flat plate with corners
// only cannot bend. Every edge is halved by its own length, so neighbours
// that share one get the same new points and no gaps open.
export function refine(geo,reach){
  const keys=Object.keys(geo.attributes).filter(k=>!geo.attributes[k].isInstancedBufferAttribute);
  const from=keys.map(k=>geo.attributes[k]),sizes=from.map(a=>a.itemSize),count=from[0].count;
  const starts=[];let wide=0;
  for(const n of sizes){starts.push(wide);wide+=n;}
  const at=starts[keys.indexOf('position')],torn=starts[keys.indexOf('tear')]+3,flat=starts[keys.indexOf('zone')];
  // All values of a corner lie together. New corners go at the end.
  let pool=new Float32Array(count*wide*4),used=count;
  from.forEach((a,k)=>{for(let i=0;i<count;i++)for(let j=0;j<sizes[k];j++)pool[i*wide+starts[k]+j]=a.array[i*sizes[k]+j];});
  function middle(a,b){
    if((used+1)*wide>pool.length){const more=new Float32Array(pool.length*2);more.set(pool);pool=more;}
    const o=used*wide;a*=wide;b*=wide;
    for(let j=0;j<wide;j++)pool[o+j]=(pool[a+j]+pool[b+j])/2;
    pool[o+flat]=pool[a+flat];
    // Whole numbers name the cuts, the fraction is the heat of the lip.
    const x=pool[a+torn],y=pool[b+torn],bits=Math.floor(x)&Math.floor(y);
    if(bits)pool[o+torn]=bits+(x%1+y%1)/2;
    else pool.fill(0,o+torn-3,o+torn+1);
    return used++;
  }
  const far=(a,b)=>{a=a*wide+at;b=b*wide+at;return (pool[a]-pool[b])**2+(pool[a+1]-pool[b+1])**2+(pool[a+2]-pool[b+2])**2;};
  const limit=reach*reach,order=[];
  function split(a,b,c){
    const ab=far(a,b),bc=far(b,c),ca=far(c,a),most=max(ab,bc,ca);
    if(most<=limit){order.push(a,b,c);return;}
    if(most===ab){const m=middle(a,b);split(a,m,c);split(m,b,c);}
    else if(most===bc){const m=middle(b,c);split(a,b,m);split(a,m,c);}
    else{const m=middle(c,a);split(a,b,m);split(m,b,c);}
  }
  for(let i=0;i<count;i+=3)split(i,i+1,i+2);
  const fine=new BufferGeometry();
  keys.forEach((k,i)=>{
    const n=sizes[i],out=new Float32Array(order.length*n);
    for(let v=0;v<order.length;v++)for(let j=0;j<n;j++)out[v*n+j]=pool[order[v]*wide+starts[i]+j];
    fine.setAttribute(k,new BufferAttribute(out,n));
  });
  return fine;
}

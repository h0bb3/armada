import {MathUtils,Vector3} from 'three';
import {isFlattop,styleOf} from './styles.js';
import {course,timeEnd} from './world.js';
const {clamp,smoothstep}=MathUtils,vec=(x,y,z)=>new Vector3(x,y,z);

// Ships of battles marked "3-" and up plan their courses around each other and
// around wrecks. The detours are worked out once, before anything aims at
// the ships, and stored as a smooth curve per hull. Rendering, fire control
// and the camera read the same curve, so a seek changes nothing.
export const careful=seed=>/^[3-6]-/.test(seed);
const knots=176; // one a second, from a second before to past timeEnd
const wreckLife=16;

// Half beam and height of the hulls above, in ship lengths.
const beam=[.2,.31,.26],rise=[.17,.2,.18];
export const segA=vec(),segB=vec();
const gapDir=vec();
// Closest approach between two keels, and how much hull lies along it.
export function clearance(a,pa,xa,ya,b,pb,xb,yb,out=gapDir){
  const ha=a.length*.34,hb=b.length*.34;
  const rx=pa.x-pb.x,ry=pa.y-pb.y,rz=pa.z-pb.z;
  const d=xa.x*xb.x+xa.y*xb.y+xa.z*xb.z,ra=xa.x*rx+xa.y*ry+xa.z*rz,rb=xb.x*rx+xb.y*ry+xb.z*rz;
  const den=1-d*d;
  let s=den>.01?clamp((d*rb-ra)/den,-ha,ha):0,t=clamp(rb+d*s,-hb,hb);
  s=clamp(d*t-ra,-ha,ha);
  segA.copy(pa).addScaledVector(xa,s);segB.copy(pb).addScaledVector(xb,t);
  out.subVectors(segB,segA);
  const dist=out.length();
  if(dist<1e-3)out.set(0,a.id<b.id?1:-1,0);else out.divideScalar(dist);
  return dist-support(a,xa,ya,out)-support(b,xb,yb,out);
}
function support(u,x,y,dir){
  const along=x.dot(dir),up=y.dot(dir),side=Math.sqrt(Math.max(0,1-along*along-up*up));
  return u.length*Math.hypot(along*.17,up*rise[u.f.family],side*(isFlattop(u)?styleOf(u).half:beam[u.f.family]));
}

// Uniform cubic B-spline: position, and slope per second.
function curve(lane,t,p,v){
  const x=clamp(t+1,1,knots-3),i=Math.min(Math.floor(x),knots-3),f=x-i,g=1-f;
  const b0=g*g*g/6,b1=(3*f*f*f-6*f*f+4)/6,b2=(3*g*g*g-6*g*g+4)/6,b3=f*f*f/6;
  const d0=-g*g/2,d1=(3*f*f-4*f)/2,d2=-(3*g*g-4*g)/2,d3=f*f/2;
  const k=(i-1)*3;
  p.x+=b0*lane[k]+b1*lane[k+3]+b2*lane[k+6]+b3*lane[k+9];
  p.y+=b0*lane[k+1]+b1*lane[k+4]+b2*lane[k+7]+b3*lane[k+10];
  p.z+=b0*lane[k+2]+b1*lane[k+5]+b2*lane[k+8]+b3*lane[k+11];
  v.x+=d0*lane[k]+d1*lane[k+3]+d2*lane[k+6]+d3*lane[k+9];
  v.y+=d0*lane[k+1]+d1*lane[k+4]+d2*lane[k+7]+d3*lane[k+10];
  v.z+=d0*lane[k+2]+d1*lane[k+5]+d2*lane[k+8]+d3*lane[k+11];
}
const detour=vec(),pace=vec();
// Called by course(). Adds the detour, any shove from a blow and the last
// run of a ship without a helm. Returns the extra bank, yaw and pitch.
export const lean={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:vec()};
export function sway(u,t,p,velocity){
  lean.bank=lean.yaw=lean.pitch=lean.charge=0;
  const down=u.systems?.drive.down??Infinity,at=Math.min(t,down);
  detour.setScalar(0);pace.setScalar(0);
  curve(u.lane,at,detour,pace);
  // Without engines the ship keeps the way it had.
  if(t>down)detour.addScaledVector(pace,t-down);
  p.add(detour);velocity.add(pace);
  if(u.shoves)for(const s of u.shoves){
    const dt=t-s.t;
    if(dt<=0)continue;
    const left=Math.exp(-dt/s.tau);
    p.addScaledVector(s.push,s.tau*(1-left));
    // A runaway follows its bow. A knock moves it but does not turn it.
    if(!u.ram||t<u.ram.from)velocity.addScaledVector(s.push,left);
    lean.yaw+=s.yaw*(1-Math.exp(-dt/2.6));
    lean.bank+=s.roll*Math.sin(dt*1.15)*Math.exp(-dt/3.4);
  }
  const ram=u.ram;
  if(ram&&t>ram.from){
    const long=ram.to-ram.from,q=Math.min(1,(t-ram.from)/long);
    p.addScaledVector(ram.delta,q**2.2);
    // The bow comes round to the final course over most of the run. Its old
    // course may point the other way, and a big hull cannot whip round.
    lean.run.copy(velocity).addScaledVector(ram.delta,2.2/long);
    velocity.addScaledVector(ram.delta,2.2*q**1.2/long);
    lean.charge=smoothstep(q,0,.82);
    lean.bank+=.5*Math.sin(q*5.2)*q*(1-q*.4);
  }
  return lean;
}

const weight=u=>u.length**2.4;
export function traffic(w){
  const ships=w.ships,count=ships.length,tracks=[];
  const slope=vec();
  for(const u of ships){
    u.lane=null;
    const path=[],keel=[],deck=[];
    for(let k=0;k<knots;k++){
      const t=k-1,p=vec();
      course(u,Math.min(t,u.die));p.copy(u.pos);
      if(t>u.die)p.addScaledVector(u.vel,t-u.die);
      path.push(p);keel.push(vec(1,0,0).applyQuaternion(u.rot));deck.push(vec(0,1,0).applyQuaternion(u.rot));
    }
    const down=Math.min(u.die,u.systems?.drive.down??Infinity);
    tracks.push({u,path,keel,deck,down,now:path.map(p=>p.clone()),lane:new Float32Array(knots*3),push:new Float32Array(knots*3),
      from:Math.max(0,Math.floor(u.arrive)),to:Math.min(knots-1,Math.ceil(Math.min(u.depart,u.die+wreckLife))+1)});
  }
  const rounds=26;
  for(let round=0;round<rounds;round++){
    for(const a of tracks)a.push.fill(0);
    for(let i=1;i<count;i++)for(let j=0;j<i;j++){
      const a=tracks[i],b=tracks[j],ua=a.u,ub=b.u,sum=ua.length+ub.length;
      const from=Math.max(a.from,b.from),to=Math.min(a.to,b.to,Math.ceil(Math.max(ua.die,ub.die)));
      const own=ua.f===ub.f,room=own?.17*sum+5:.12*sum+5;
      const ma=weight(ua),mb=weight(ub);
      for(let k=from;k<=to;k++){
        const pa=a.now[k],pb=b.now[k],far=sum*.75+room+60;
        const dx=pa.x-pb.x,dy=pa.y-pb.y,dz=pa.z-pb.z;
        if(dx*dx+dy*dy+dz*dz>far*far)continue;
        const t=k-1,sa=t<a.down,sb=t<b.down;
        if(!sa&&!sb)continue;
        let gap=clearance(ua,pa,a.keel[k],a.deck[k],ub,pb,b.keel[k],b.deck[k]),want=room;
        // Debris spreads, and nobody stays beside a hull about to blow.
        for(const [x,l] of [[ua,ua.length],[ub,ub.length]]){
          if(t>=x.die)gap-=Math.min(.3*l,(t-x.die)*.045*l);
          else if(x.rank>1&&x.die<timeEnd)want+=smoothstep(t,x.die-13,x.die-2)*l*.24;
        }
        const need=want-gap;
        if(need<=0)continue;
        // Firm against contact, gentle about the last of the distance.
        const force=need*(gap<4?1:.3+.5*(need/(want+1)));
        const share=!sa?0:!sb?1:mb/(ma+mb);
        for(const [track,part] of [[a,-share],[b,1-share]]){
          track.push[k*3]+=gapDir.x*force*part;
          // Climbing over costs less than turning a long hull aside.
          track.push[k*3+1]+=gapDir.y*force*part*1.15;
          track.push[k*3+2]+=gapDir.z*force*part;
        }
      }
    }
    for(const a of tracks){
      const u=a.u,wide=[0,2,3,4,5][u.rank];
      soften(a.push,wide);
      const gain=.62;
      for(let i=0;i<a.lane.length;i++)a.lane[i]+=a.push[i]*gain;
      const last=clamp(Math.floor(a.down+1),1,knots-2);
      for(let k=0;k<knots;k++){
        const n=Math.min(k,last)*3;
        a.now[k].set(a.lane[n],a.lane[n+1],a.lane[n+2]);
        if(k>last&&a.down<timeEnd){
          slope.set(a.lane[n]-a.lane[n-3],a.lane[n+1]-a.lane[n-2],a.lane[n+2]-a.lane[n-1]);
          a.now[k].addScaledVector(slope,k-1-a.down);
        }
        a.now[k].add(a.path[k]);
      }
    }
  }
  for(const a of tracks)a.u.lane=a.lane;
}
const spare=new Float32Array(knots*3);
// Three box filters stand in for a bell curve.
function soften(data,wide){
  for(let pass=0;pass<3;pass++){
    for(let j=0;j<3;j++){
      let sum=0;
      const at=k=>data[clamp(k,0,knots-1)*3+j];
      for(let k=-wide;k<=wide;k++)sum+=at(k);
      for(let k=0;k<knots;k++){spare[k*3+j]=sum/(2*wide+1);sum+=at(k+wide+1)-at(k-wide);}
    }
    data.set(spare);
  }
}

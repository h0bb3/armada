import {Quaternion,Vector3,MathUtils} from 'three';
import {course} from './world.js';
const {clamp,lerp,smoothstep}=MathUtils,vec=(x,y,z)=>new Vector3(x,y,z);

// Heavy weapons sit outside the turret battery. They have their own mounts
// and stream of random numbers, so ship losses, turret fire and flight paths
// in an old link stay as they were.
//   driver  a spinal mass driver, straight through the target
//   swarm   packs of attack drones that circle, strafe and dive
//   arc     lightning that jumps from ship to ship
//   vortex  a slow, spinning plasma ring
export const heavy=new Set(['driver','swarm','arc','vortex']);
export const kits=[['driver','swarm'],['arc','vortex']];
export const chargeTime={driver:1.7,arc:.62,vortex:1.05,swarm:0};
export const arcHold=.72;
export const packSize=6;
const cadence={driver:[9.5,15],swarm:[15,22],arc:[8.5,13.5],vortex:[11,17]};

function pose(u,t){
  const copy={...u,pos:vec(),vel:vec(),rot:new Quaternion()};
  course(copy,t);
  return copy;
}
const wave=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x);};
const inv=new Quaternion(),from=vec(),ray=vec(),to=vec();
// Does the segment cross a hull? Bounds match the shield ellipsoid's core.
export function crosses(u,a,b){
  inv.copy(u.rot).invert();
  const size=[.55,.19,u.f.family?.3:.2].map(k=>1/(k*u.length));
  from.subVectors(a,u.pos).applyQuaternion(inv);from.set(from.x*size[0],from.y*size[1],from.z*size[2]);
  to.subVectors(b,u.pos).applyQuaternion(inv);to.set(to.x*size[0],to.y*size[1],to.z*size[2]);
  ray.subVectors(to,from);
  const k=clamp(-from.dot(ray)/ray.lengthSq(),0,1);
  return from.addScaledVector(ray,k).lengthSq()<1;
}
export function arsenal(w,r){
  const added=[],p=vec(),dir=vec(),bow=vec();
  const usable=(u,t)=>u.arrive+6<t&&u.die>t+1.5&&(u.systems?.guns.down??Infinity)>t+.5;
  for(const f of w.fleets){
    const pair=kits[f.family],foes=w.fleets[1-f.side].ships;
    const first=pair[1]==='swarm'&&f.plan==='swarm'?1:r()<.5?0:1;
    f.heavy=r()<.62?[pair[first],pair[1-first]]:[pair[first]];
    for(const [slot,kind] of f.heavy.entries()){
      const busy=new Map();
      let t=w.firstShot+(slot?r.range(13,21):r.range(4.5,9));
      while(t<w.finale-5){
        const live=new Map(w.ships.filter(u=>u.arrive+1<t&&u.die>t).map(u=>[u,pose(u,t)]));
        const guns=f.ships.filter(u=>live.has(u)&&usable(u,t)&&(busy.get(u)??-9)<t&&
          (kind==='driver'?u.rank===3||u.rank===4:kind==='arc'?u.rank===2||u.rank===3:u.rank>=3));
        const need=kind==='swarm'?9:kind==='vortex'?4.4:1.4;
        const marks=foes.filter(u=>live.has(u)&&u.arrive+3<t&&u.die>t+need);
        let best=null,score=-Infinity;
        for(const gun of guns)for(const target of marks){
          const a=live.get(gun),b=live.get(target);
          dir.subVectors(b.pos,a.pos);const d=dir.length();dir.divideScalar(d);
          const ahead=dir.dot(bow.set(1,0,0).applyQuaternion(a.rot));
          let value=r()*.6+.16*target.rank;
          if(kind==='driver'){if(ahead<.86||target.rank<2&&r()<.7)continue;value+=ahead*2;}
          else if(kind==='vortex'){if(ahead<.6||d>390)continue;value+=ahead*.7-d*.001;}
          else if(kind==='swarm'){if(d>430||target.rank<2)continue;value-=d*.0015;}
          else {if(d>290)continue;value-=d*.0012;
            value+=.35*Math.min(3,marks.filter(u=>u!==target&&live.get(u).pos.distanceTo(b.pos)<158).length);}
          if(value<=score)continue;
          p.copy(a.pos).addScaledVector(bow.set(1,0,0).applyQuaternion(a.rot),kind==='swarm'||kind==='arc'?0:a.length*.5);
          if(kind!=='swarm'&&[...live].some(([u,s])=>u!==gun&&u!==target&&crosses(s,p,b.pos)))continue;
          score=value;best={gun,target,d};
        }
        const step=r.range(...cadence[kind])*(slot?1.5:1);
        if(!best){t+=Math.min(4,step*.4);continue;}
        const {gun,target,d}=best,side=r()<.5?-1:1;
        const shot={t,gun,target,kind,side,at:r.range(-.3,.3),bias:r.range(-1,1),seed:Math.floor(r()*997)};
        if(kind==='driver')added.push({...shot,end:t+clamp(d/1350,.09,.3)});
        else if(kind==='vortex')added.push({...shot,end:t+clamp(d/92,1.9,4)});
        else if(kind==='swarm'){
          const lead={...shot,end:t+clamp(4.6+d/115,5.2,7.6)};
          for(let i=0;i<6;i++){
            const end=lead.end+i*.23;
            if(end>target.die-.1)break;
            added.push({...lead,t:t+i*.13,end,at:r.range(-.38,.38),bias:r.range(-1,1),side:i%2?-side:side,
              seed:lead.seed+i*31,pack:i,lead:i?lead:null});
          }
        }else{
          // Walk to the nearest consort that has not been struck.
          const hit=[target];let last=added.length;
          added.push({...shot,end:t+.05,hop:0,until:t+arcHold});
          while(hit.length<5){
            const here=live.get(hit.at(-1)).pos;
            const next=marks.filter(u=>!hit.includes(u)&&live.get(u).pos.distanceTo(here)<158)
              .sort((a,b)=>live.get(a).pos.distanceTo(here)-live.get(b).pos.distanceTo(here))[0];
            if(!next)break;
            const hop=hit.length,at=t+hop*.105;
            added.push({...shot,t:at,end:at+.05,target:next,hop,from:added[last],until:t+arcHold,
              at:r.range(-.3,.3),seed:shot.seed+hop*13});
            last=added.length-1;hit.push(next);
          }
        }
        busy.set(gun,t+8);
        t+=step;
      }
    }
  }
  w.heavy=added.filter(e=>!e.hop&&!e.pack).sort((a,b)=>a.t-b.t);
  w.events=[...w.events,...added].sort((a,b)=>a.t-b.t);
}
// Local positions of the fixed mounts. The prow is measured on the plating.
export function mountPoint(e,out){
  const m=e.gun.model;
  if(e.kind==='swarm'){
    const ramp=m.ramp??[.16,.045,.2];
    return out.set(ramp[0]-.02*(e.pack??0),ramp[1]+.012,e.side*(ramp[2]+.02));
  }
  if(e.kind==='arc'){
    const i=Math.max(0,(m.turrets??[]).findIndex((k,j)=>k==='ion'&&m.pivots[j].y>0));
    out.copy(m.pivots[i]).y+=.045;return out;
  }
  if(!m.prow){
    // The foremost plating on the centreline, or the gap between two horns.
    const at=m.geo.attributes.position,tip=m.prow=vec(-1,0,0);
    for(let i=0;i<at.count;i++)if(Math.abs(at.getZ(i))<.035&&at.getX(i)>tip.x)tip.set(at.getX(i),at.getY(i),0);
  }
  out.copy(m.prow).x+=e.kind==='vortex'?.05:.014;return out;
}
// Every drone is a function of time. The trail and sound sample the same path.
const orbit=vec(),lift=vec(),hold=vec();
// Read the pair at once: it is reused, several hundred times a frame.
const span=[0,0];
export function droneTime(e,k){span[0]=e.t+k*.045;span[1]=e.end+k*.037;return span;}
// Staggered bursts while the drone circles, for both tracers and sound.
const beat=1/1.55;
export const strafing=(e,k,t)=>((t-e.t)/beat+wave(e.seed+13,k))%1;
export function strafes(e,k){
  const [born,done]=droneTime(e,k),times=[];
  const a=born+(done-born)*.4,b=born+(done-born)*.86;
  for(let n=Math.ceil((a-e.t)/beat+wave(e.seed+13,k));;n++){
    const t=e.t+(n-wave(e.seed+13,k))*beat;
    if(t>=b)return times;
    times.push(t);
  }
}
export function dronePosition(e,start,end,t,k,out){
  const [born,done]=droneTime(e,k),u=e.target,q=clamp((t-born)/(done-born),0,1);
  const a=wave(e.seed,k+1),b=wave(e.seed+3,k+7);
  const L=u.length,dive=smoothstep(q,.83,1);
  const angle=e.side*(1.7+a*.5)*(q-.3)*9.2+e.seed+k*.22;
  orbit.set(Math.cos(angle)*(.62+.05*b)*L,(Math.sin(angle*1.31+a*6)*.13+.17*(e.pack%2?1:-1))*L,Math.sin(angle)*(.36+.09*a)*L+Math.sign(Math.sin(angle))*4)
    .applyQuaternion(u.rot).add(u.pos);
  const join=smoothstep(q,.02,.42);
  // Clear the launching hull sideways before turning in as a loose cloud.
  lift.set(.18,(b-.5)*.55,e.side*(.62+.3*a)).applyQuaternion(e.gun.rot).multiplyScalar(e.gun.length*.62);
  hold.copy(start).addScaledVector(lift,1-(1-clamp(q*4.6,0,1))**2);
  out.lerpVectors(hold,orbit,join);
  const loose=Math.sin(join*Math.PI)*9+2.1;
  out.x+=loose*Math.sin(t*2.3+a*17);out.y+=loose*Math.sin(t*2.9+b*23);out.z+=loose*Math.cos(t*2.1+a*31);
  return out.lerp(end,dive*dive);
}
export const droneLost=(e,k)=>wave(e.seed+9,k)<.2?lerp(.44,.8,wave(e.seed+5,k)):1;
export function vortexPosition(e,start,end,t,out){
  const q=clamp((t-e.t)/(e.end-e.t),0,1);
  // It rolls out of the prow, then picks up speed.
  return out.lerpVectors(start,end,q*q*(1.6-.6*q)*.82+q*.18);
}
export const vortexRadius=(e,q)=>e.gun.length*.028+smoothstep(q,0,.5)*(6.5+e.gun.length*.018);

import {MathUtils,Vector3} from 'three';
import {course,driftShip,settleTurn,timeEnd} from './world.js';
import {makeFracture} from './fracture.js';
import {slacken} from './bend.js';
import {clearance,segA,segB} from './traffic.js';
import {girth} from './girth.js';
import {crumbles,debris} from './debris.js';
const {clamp}=MathUtils,vec=(x,y,z)=>new Vector3(x,y,z);

// What happens when ships fail to keep apart, and to those beside a hull
// that blows up. Decided once, after the losses are known and before anyone
// aims, so that picture, sound and shields share it. An impact has the shape
// of a shot, with the culprit as its gun.
const keel=vec(),deck=vec(),keelB=vec(),deckB=vec(),toward=vec();
function gapBetween(a,b,t,out=toward){
  driftShip(a,t);driftShip(b,t);
  return clearance(a,a.pos,keel.set(1,0,0).applyQuaternion(a.rot),deck.set(0,1,0).applyQuaternion(a.rot),
    b,b.pos,keelB.set(1,0,0).applyQuaternion(b.rot),deckB.set(0,1,0).applyQuaternion(b.rot),out);
}
// Bounding spheres first, from places noted twice a second. The course of a
// ship is costly, and most pairs are nowhere near each other.
const places=new Map();
function note(u){
  const p=new Float32Array((2*timeEnd+1)*3);
  for(let i=0;i<(2*timeEnd+1);i++){driftShip(u,i/2);u.pos.toArray(p,i*3);}
  places.set(u,p);
}
function apart(a,b,t,room){
  const p=places.get(a),q=places.get(b),i=Math.min(2*timeEnd,Math.round(t*2))*3,far=.51*(a.length+b.length)+room;
  return (p[i]-q[i])**2+(p[i+1]-q[i+1])**2+(p[i+2]-q[i+2])**2>far*far;
}
const present=(u,t)=>t>u.arrive+.3&&t<Math.min(u.die,u.depart);
const mass=u=>u.length**2.4;
function impact(w,kind,t,target,by,from,power,extra){
  const inv=target.rot.clone().invert(),local=(extra.contact??from).clone().sub(target.pos).applyQuaternion(inv).divideScalar(target.length);
  const e={kind,t,end:t,target,gun:by,at:clamp(local.x,-.4,.4),bias:0,side:1,power,from:null,source:from.clone(),impact:true,...extra};
  w.impacts.push(e);
  return e;
}
const top=[0,13,8,4.5,2.4]; // the most a blow moves a ship of each class
// Off-centre blows turn the hull as well as moving it.
function shove(u,t,push,at,tau){
  push.clampLength(0,top[u.rank]);
  // Nothing slows a wreck down again.
  if(t>=u.die){(u.knocks??=[]).push({t,push});return;}
  const arm=at.clone().sub(u.pos).applyQuaternion(u.rot.clone().invert()).divideScalar(u.length);
  const own=push.clone().applyQuaternion(u.rot.clone().invert()),speed=push.length();
  (u.shoves??=[]).push({t,push,tau,yaw:clamp((arm.z*own.x-arm.x*own.z)*4/u.length,-.3,.3),
    roll:clamp((own.z*.5+arm.z*own.y)*6/u.length+Math.sign(own.z||1)*speed/u.length*.6,-.34,.34)});
}

export function aftermath(w,r){
  w.impacts=[];w.blasts=[];w.rams=[];
  if(!w.ships[0].lane)return;
  const held=new Set([w.gravityTarget,w.gravity?.gun,...w.gravity?.victims??[],...w.wells.map(f=>f.source)]);
  for(const u of w.ships)note(u);
  if(!w.game)planRams(w,r,held);
  shockwaves(w,r,held);
  correct(w);
  for(const u of w.ships)if(u.shoves||u.ram)note(u);
  contacts(w);
  correct(w);
  if(crumbles(w.seed))wreckage(w,r,held);
  places.clear();
  // A later blast may have claimed a ship before an earlier one reached it.
  w.impacts=w.impacts.filter(e=>e.t<e.target.die);
  w.kills.sort((a,b)=>a.die-b.die);
  w.impacts.sort((a,b)=>a.t-b.t);
}

// The way from the lane of one ship to the plating of another, measured to
// the hull itself and not to the middle of the target.
const spot=vec(),axle=vec(),side=vec();
function aim(a,b,t,delta){
  const ram=a.ram;a.ram=null;
  gapBetween(a,b,t,side);side.negate();
  axle.set(1,0,0).applyQuaternion(b.rot);
  const middle=clamp(delta.subVectors(a.pos,b.pos).dot(axle)/b.length,-.3,.3);
  side.addScaledVector(axle,-side.dot(axle)).normalize();
  const up=side.dot(deck.set(0,1,0).applyQuaternion(b.rot)),across=Math.sqrt(Math.max(0,1-up*up));
  // Some hulls are open in places. Steer for the nearest solid station.
  let along=middle,wide=0;
  for(const step of [0,.075,-.075,.15,-.15,.225,-.225]){
    along=clamp(middle+step,-.38,.38);wide=girth(b,along,up,across);
    if(wide>b.length*.045)break;
  }
  spot.copy(b.pos).addScaledVector(axle,along*b.length).addScaledVector(side,wide);
  delta.subVectors(spot,a.pos).normalize();
  const square=delta.dot(side)<-.6;
  delta.multiplyScalar(-.42*a.length).add(spot).sub(a.pos);
  a.ram=ram;
  return square;
}
// Blasts and bumps on the way have moved both ships since the plan was made.
function correct(w){
  for(const {a,b,to} of w.rams){
    aim(a,b,to,a.ram.delta);settleTurn(a);
    driftShip(b,to);driftShip(a,to);
    const e=w.impacts.find(e=>e.gun===a&&e.target===b&&e.kind==='ram'&&!e.scrape);
    a.wake.copy(b.vel).lerp(a.vel,.16);
    e.source.copy(a.pos);e.contact.set(.46,0,0).multiplyScalar(a.length).applyQuaternion(a.rot).add(a.pos);
  }
}

// Some of the ships that are lost anyway lose the helm first and run into
// another hull, preferably an enemy, along a path that is free.
function planRams(w,r,held){
  const chances=[.8,.4],delta=vec(),q=vec();
  for(const chance of chances){
    if(r()>chance)continue;
    let best=null;
    for(const a of w.kills){
      const T=a.die;
      if(a.rank>3||a.breach||a.failure==='core'||held.has(a)||a.ram||T<w.firstShot+17||T>w.finale-8||T<a.arrive+14)continue;
      if(a.systems&&a.systems.drive.down<T||w.rams.some(o=>Math.abs(o.to-T)<16||o.b===a))continue;
      // Nothing else may hold the camera at that moment.
      if(w.wells.some(f=>T>f.t-13&&T<f.t+11)||(w.highlights??[]).some(h=>T>h.t-6&&T<h.end+7))continue;
      for(const b of w.ships){
        if(b===a||b.rank<Math.max(2,a.rank)||held.has(b)||apart(a,b,T,260)||!present(b,T-10)||b.die<T+7||b.depart<T+7)continue;
        if(!aim(a,b,T,delta))continue;
        const far=delta.length(),limit=[0,210,150,95][a.rank];
        if(far>limit||far<18)continue;
        const score=b.rank*.8+(b.f===a.f?0:1.3)+a.rank*.6-far/limit*1.4+r()*.8;
        if(best&&score<=best.score)continue;
        const ram={from:T-9.5,to:T,delta:delta.clone(),target:b};
        a.ram=ram;
        let clear=true;
        for(let s=T-8;s<T-.2&&clear;s+=.6){
          driftShip(a,s);q.copy(a.pos);
          for(const o of w.ships){
            const n=Math.min(2*timeEnd,Math.round(s*2))*3,at=places.get(o),far=.51*(a.length+o.length)+9;
            if(o===a||o===b||(at[n]-q.x)**2+(at[n+1]-q.y)**2+(at[n+2]-q.z)**2>far*far||s<o.arrive||s>Math.min(o.depart,o.die+12))continue;
            if(gapBetween(a,o,s)<3){clear=false;break;}
          }
          if(clear&&s<T-1.6&&gapBetween(a,b,s)<1)clear=false;
        }
        delete a.ram;
        if(clear)best={score,a,b,ram};
      }
    }
    if(!best)continue;
    const {a,b,ram}=best,T=ram.to;
    a.ram=ram;settleTurn(a);relieve(w,a,ram.from);a.felled='ram';a.failure='magazine';makeFracture(a,r);slacken(w,a);
    driftShip(b,T);driftShip(a,T);
    const run=a.vel.clone(),ratio=mass(a)/(mass(a)+mass(b));
    // The wreck stays with the hull it struck.
    a.wake=b.vel.clone().lerp(run,.16);
    const bow=vec(.46,0,0).multiplyScalar(a.length).applyQuaternion(a.rot).add(a.pos);
    const push=run.clone().sub(b.vel).multiplyScalar(Math.max(.05,ratio)).clampLength(0,9);
    impact(w,'ram',T,b,a,a.pos,1,{contact:bow});
    shove(b,T,push,bow,4.2);
    w.rams.push({a,b,from:ram.from,to:T});
    held.add(a);held.add(b);
  }
}

// A hull that blows up drains the shields around it, shoves its neighbours
// and can take a small ship with it, which then does the same.
const reachOf=u=>u.length*[0,1.5,1.35,1.2,1.1][u.rank];
function shockwaves(w,r,held){
  const queue=[...w.kills].sort((a,b)=>a.die-b.die);
  let chained=0;
  const spare=w.fleets.map(f=>f.ships.filter(u=>u.die<timeEnd).length);
  for(let i=0;i<queue.length;i++){
    const k=queue[i],T=k.die;
    if(k.failure==='core')continue;
    const reach=reachOf(k);
    w.blasts.push({t:T,u:k,reach});
    for(const u of w.ships){
      if(u===k||apart(k,u,T,reach+12)||!present(u,T+.1))continue;
      const gap=Math.max(0,gapBetween(k,u,T));
      if(gap>reach)continue;
      const near=1-gap/reach,force=near**1.35*Math.min(1,(k.length/u.length)**.8);
      if(force<.07)continue;
      const at=T+.12+gap/(reach*1.5),away=toward.clone();
      if(at>=Math.min(u.die,u.depart)-.05)continue;
      const rammed=k.ram?.target===u;
      const from=k.pos.clone();
      if(!rammed)impact(w,'blast',at,u,k,from,force,{drain:20+190*force});
      if(!rammed)shove(u,at,away.multiplyScalar(11*force*Math.sqrt(Math.min(1.6,k.length/u.length))),from,3.1);
      const late=at+.5+r()*1.9;
      if(!w.game&&u.rank<3&&u.rank<=k.rank&&!u.ram&&!held.has(u)&&chained<3&&force>.42&&r()<.62&&late<u.die-1&&late<w.finale-3&&
        spare[u.f.side]<u.f.ships.length*.8&&late>u.arrive+4){
        const e=w.impacts.at(-1);e.breaks=true;
        fell(w,u,late,r);chained++;spare[u.f.side]++;
        queue.push(u);queue.splice(i+1,Infinity,...queue.slice(i+1).sort((a,b)=>a.die-b.die));
      }
    }
  }
}
// Bring a loss forward, and hand over the duties the ship had after it.
function fell(w,u,t,r){
  u.die=t;u.depart=Infinity;u.felled='blast';u.failure='magazine';
  if(!w.kills.includes(u))w.kills.push(u);
  makeFracture(u,r);slacken(w,u);
  w.raids=w.raids.filter(e=>!(e.target===u&&e.end>t));
  relieve(w,u,t);
}
function relieve(w,u,t){
  for(const e of w.raids)if(e.gun===u&&e.end>t-1){
    const other=u.f.ships.find(s=>s!==u&&s.arrive+1<e.t&&s.die>e.end+1&&!s.ram&&(s.systems?.guns.down??Infinity)>e.end);
    if(other)e.gun=other;
  }
}

// Ships without engines, and wrecks, can still drift into someone. Both
// hulls take the blow and leave the place of contact.
// How deep two hulls are in each other, by the outline of the plating.
function overlap(a,b,t){
  if(gapBetween(a,b,t)>0)return -1;
  const reach=(u,x,y,at,sign)=>{
    const n=at.clone().sub(u.pos),along=toward.dot(x),up=sign*toward.dot(y);
    const side=Math.sqrt(Math.max(0,1-along*along-up*up)),round=Math.hypot(up,side)||1;
    return Math.hypot(girth(u,n.dot(x)/u.length,up/round,side/round)*round,along*u.length*.16);
  };
  return reach(a,keel,deck,segA,1)+reach(b,keelB,deckB,segB,-1)-segA.distanceTo(segB);
}
function contacts(w){
  const ships=w.ships,open=new Map(),step=.5,whole=crumbles(w.seed);
  for(let t=w.firstShot;t<w.finale+4;t+=step)for(let i=1;i<ships.length;i++)for(let j=0;j<i;j++){
    const a=ships[i],b=ships[j],key=i*1000+j;
    if(whole&&t>=Math.min(a.die,b.die))continue; // debris.js takes over
    if(apart(a,b,t,0)||t<a.arrive+1||t<b.arrive+1||t>Math.min(a.depart,b.depart)||t>=a.die&&t>=b.die||t>Math.min(a.die,b.die)+14||(open.get(key)??-9)>t)continue;
    if(a.ram?.target===b||b.ram?.target===a)continue;
    const deep=overlap(a,b,t);
    if(deep<.5)continue;
    const n=toward.clone(),spot=a.pos.clone().lerp(b.pos,a.length/(a.length+b.length));
    const wreck=t>=a.die||t>=b.die,share=mass(b)/(mass(a)+mass(b));
    // Look ahead: the push has to be enough for the whole encounter.
    let need=deep;
    for(let s=t+1;s<t+12;s+=1)need=Math.max(need,overlap(a,b,s));
    need=Math.min(need+4,40);
    driftShip(a,t);driftShip(b,t);
    const speed=a.vel.distanceTo(b.vel),power=clamp(.3+speed*.05+Math.min(a.length,b.length)/300,.3,.9);
    for(const [u,o,part,sign] of [[a,b,share,-1],[b,a,1-share,1]]){
      if(t<u.die)impact(w,'ram',t,u,o,o.pos,power*(wreck?.7:1),{contact:spot,scrape:true});
      shove(u,t,n.clone().multiplyScalar(sign*part*need/2.4),spot,3);note(u);
    }
    open.set(key,t+13);
  }
}

// Sections of a wreck that run into a ship. The blow drains the field, leaves
// a wound and nudges the hull. A heavy section can break up an escort.
function wreckage(w,r,held){
  const spare=w.fleets.map(f=>f.ships.filter(u=>u.die<timeEnd).length),last=new Map();
  let broken=0;
  debris(w,{until:w.finale+12,hit(u,s,t,{contact,push,closing,fresh,share}){
    const power=clamp(.2+closing*.045+s.reach/u.length*.7,.2,.95);
    // One wound a second is enough where a hull ploughs through a cloud.
    let blow=null;
    if(fresh&&!s.big)w.crashes.push({t,at:contact,normal:push.clone().negate().normalize(),drift:u.vel.clone(),a:s.u,b:u,size:s.reach,closing,power:power*.6});
    else if(fresh&&(t-(last.get(u)??-9)>.8||power>.6)){
      last.set(u,t);
      blow=impact(w,'ram',t,u,s.u,contact.clone(),power,{contact,scrape:true,debris:true,drain:15+130*power*Math.min(1,share*2),size:s.reach*1.6,section:s.g,closing});
    }
    // Never move a ship that has an appointment to keep.
    if(!held.has(u)&&!w.rams.some(m=>m.a===u||m.b===u)&&push.length()>.04)shove(u,t,push.clampLength(0,top[u.rank]*.5),contact,3);
    const late=t+.35+r()*.5;
    // Only a ship that would have come through. One with a loss ahead of it has
    // already given its neighbours the blast from that.
    if(!w.game&&blow&&u.die>=timeEnd&&s.big&&broken<2&&u.rank===1&&share>.3&&closing>4.5&&!held.has(u)&&!u.ram&&!w.rams.some(m=>m.b===u)&&late<w.finale-3&&spare[u.f.side]<u.f.ships.length*.8){
      blow.breaks=true;broken++;spare[u.f.side]++;
      // Later scrapes against others will not happen.
      for(const e of w.impacts)if(e.gun===u&&!e.debris&&e.t>late&&e.target.shoves)e.target.shoves=e.target.shoves.filter(m=>m.t!==e.t);
      w.impacts=w.impacts.filter(e=>e.gun!==u||e.debris||e.t<=late);
      fell(w,u,late,r);w.blasts.push({t:late,u,reach:reachOf(u)});
      return [u];
    }
    return [];
  }});
}

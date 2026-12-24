import {Box3,Quaternion,Vector3} from 'three';
import {clamp,driftShip,smoothstep} from '../world.js';
import {movePart} from '../fracture.js';

// One section of a wreck in a time of its own, while the rest of the field
// stands still. Its flight is a function of its age alone, so the only thing
// to correct for is that the wreck as a whole has drifted since.
const vec=(x,y,z)=>new Vector3(x,y,z);
export const wake=2.6;   // seconds after a loss when the whole battle joins in
export const depth=14;   // how far before the loss the metal remembers
const turn=new Quaternion(),far=vec();

// The sections that are large enough to be a witness, with the splinters that
// tore off them. They need the welded pieces of the realistic look.
export function sections(u){
  const {parts,host,pieces,loose}=u.breakup;
  return parts.map(g=>{
    const box=new Box3(),ids=[];let n=0;
    host.forEach((h,i)=>{if(h===g){box.union(pieces[i].box);ids.push(i);n+=pieces[i].n;}});
    return {u,g,ids,n,box,mid:box.getCenter(vec()),reach:box.getSize(vec()).length()*.5*u.length,
      bodies:[g,...loose.filter(b=>b.section===g)],die:u.die,known:Infinity};
  }).filter(s=>s.n>0).map(s=>Object.assign(s,{witness:s.n>=550&&s.reach>=3.4}));
}
// Sets the poses of the section for the time tau, in the frame that its wreck
// has at the time still. stepWorld() undoes it.
export function recall(s,tau,still){
  const {u}=s;
  driftShip(u,tau);far.copy(u.pos);
  driftShip(u,still);
  far.sub(u.pos).applyQuaternion(turn.copy(u.rot).invert()).divideScalar(u.length);
  for(const g of s.bodies){movePart(g,Math.max(0,tau-u.die));g.offset.add(far);}
}
// A point of the hull that the section carries, in the world.
export const carried=(s,p,out=vec())=>out.copy(p).applyQuaternion(s.g.q).add(s.g.offset)
  .multiplyScalar(s.u.length).applyQuaternion(s.u.rot).add(s.u.pos);

// How far a section was from another ship at the time tau. Leaves both ships
// at the time now.
export function apart(s,v,tau,now){
  const {u,g}=s;
  driftShip(u,tau);driftShip(v,tau);movePart(g,Math.max(0,tau-u.die));
  const d=carried(s,s.mid,far).distanceTo(v.pos);
  driftShip(u,now);driftShip(v,now);movePart(g,Math.max(0,now-u.die));
  return d;
}

// The way back, sampled often enough for the knocks to show as corners.
export function flight(s,still,step=.2){
  const n=Math.ceil((still-s.die)/step),path=[];
  for(let i=0;i<=n;i++){
    const t=Math.min(still,s.die+i*step);
    recall(s,t,still);path.push({t,p:carried(s,s.mid)});
  }
  recall(s,still,still);
  return path;
}
// What the section ran into on its way, with the place of the other party.
export function knocks(w,s,still){
  const {u,g}=s,found=[];
  for(const e of w.impacts)if(e.debris&&e.gun===u&&e.section===g)found.push({t:e.t,u:e.target,power:e.power});
  for(const c of w.crashes??[]){
    if(c.a===u&&c.partA===g)found.push({t:c.t,u:c.b,part:c.partB,power:c.power});
    else if(c.b===u&&c.partB===g)found.push({t:c.t,u:c.a,part:c.partA,power:c.power});
  }
  found.sort((a,b)=>a.t-b.t);
  // Hulls that grind against each other are one meeting.
  const list=[];
  for(const k of found)if(k.t<still&&!list.some(o=>o.u===k.u&&k.t-o.last<6&&(o.last=k.t)))list.push({...k,last:k.t});
  for(const k of list){
    driftShip(k.u,k.t);k.pos=k.u.pos.clone();k.rot=k.u.rot.clone();
    k.whole=k.t<k.u.die;
    if(!k.whole&&k.part){movePart(k.part,k.t-k.u.die);k.q=k.part.q.clone();k.offset=k.part.offset.clone();}
    driftShip(k.u,still);
  }
  return list;
}

// Seconds on the tape are not all as wide. The long drift is quick to pull
// through, and the moments around the loss leave room for a steady hand.
export function gauge(die,from,still,travel=8,close=40){
  const step=.05,n=Math.round((still-from)/step),at=new Float32Array(n+1);
  const width=t=>travel+(close-travel)*(1-smoothstep(t,die+wake,die+wake+7));
  for(let i=1;i<=n;i++)at[i]=at[i-1]+step*width(from+(i-.5)*step);
  return {
    x(t){const f=clamp((t-from)/step,0,n),i=Math.min(n-1,Math.floor(f));return at[i]+(at[i+1]-at[i])*(f-i);},
    t(x){
      if(x<=0)return from;if(x>=at[n])return still;
      let lo=0,hi=n;
      while(hi-lo>1){const mid=(lo+hi)>>1;if(at[mid]<=x)lo=mid;else hi=mid;}
      return from+step*(lo+(x-at[lo])/(at[hi]-at[lo]));
    }
  };
}

// A second is paid for once. The seconds before a loss belong to the ship,
// the ones after it to the section.
export function ledger(limit){
  const ships=new Map();
  let spent=0;
  const known=s=>({part:s.known,ship:ships.get(s.u)??s.die});
  return {
    get left(){return Math.max(0,limit-spent);},get spent(){return spent;},
    // The price of going back to tau, from what is remembered already.
    price(s,tau,still){
      const k=known(s);
      return Math.max(0,Math.min(k.part,still)-Math.max(tau,s.die))+Math.max(0,Math.min(k.ship,s.die)-tau);
    },
    // The earliest time that the budget still reaches.
    reach(s,still,from){
      const left=limit-spent;
      if(this.price(s,from,still)<=left+1e-9)return from;
      let lo=from,hi=still;
      for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(this.price(s,mid,still)>left+1e-9)lo=mid;else hi=mid;}
      return hi;
    },
    // Go back as far as the budget allows, and answer with where that was.
    pull(s,tau,still){
      tau=this.reach(s,still,tau);
      spent+=this.price(s,tau,still);
      s.known=Math.min(s.known,Math.max(tau,s.die));
      if(tau<s.die)ships.set(s.u,Math.min(ships.get(s.u)??s.die,tau));
      return tau;
    },
    remembered(s){return Math.min(s.known,ships.get(s.u)??Infinity);},
    // Answers with what there was left to take.
    fine(seconds){const taken=Math.min(seconds,limit-spent);spent+=taken;return taken;}
  };
}

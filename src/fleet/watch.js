import {cards,bare} from './cards.js';
import {slow} from './combat.js';

// What one ship is doing at any moment of a fought battle, read from the
// record. It holds for the battle, the pause and the replay alike. Time is that
// of the record, which begins at zero with the first shots.
const words={rail:['Charging rail gun','Firing rail gun'],ion:['','Firing ion cannon'],torpedo:['Loading torpedoes','Torpedoes away'],flak:['','Firing flak'],
  lance:['Charging lance','Firing lance'],driver:['Charging mass driver','Firing mass driver'],arc:['Charging arc','Firing arc'],swarm:['Preparing drones','Drones away'],
  vortex:['Charging plasma ring','Plasma ring away'],shard:['Loading needles','Needles away'],
  stasis:['Charging stasis beam','Firing stasis beam'],longshot:['Loading long torpedo','Long torpedo away'],
  prism:['Charging prism','Firing prism'],gravity:['Charging black hole','Black hole away'],seekers:['Loading missiles','Missiles away']};
const kinds=['shield','medic','repair','cover','hangar'];
const giver=(l,t)=>l.from.die>t&&(!l.from.from||t>=l.from.from-1e-6)?l.from:undefined;

export function watch(record,u){
  const marks=record.marks.filter(m=>m.u===u),welds=record.welds.filter(e=>e.from===u||e.to===u),links=record.units.flatMap(v=>v.in);
  // One entry for each time a weapon goes off, however many it hits.
  const shots=new Map(u.arms.map(w=>[w,[]]));
  for(const e of record.events)if(e.u===u&&!e.late&&shots.has(e.arm)){const list=shots.get(e.arm);if(!(e.t-list.at(-1)?.t<.9))list.push(e);}
  const heavy=u.arms.filter(slow),light=u.arms.filter(w=>!slow(w)&&!w.light).sort((a,b)=>!!b.module-!!a.module);
  const last=(list,t)=>list.findLast(e=>e.t<=t),next=(list,t)=>list.find(e=>e.t>t);
  const on=(e,t)=>e.t<=t&&t<Math.min(e.until,e.from.die,e.to.die);
  // Out of sight, or how long until it is again. A repair ship that never fires
  // has nothing to count down to.
  const cloaks=u.cloaks??[],under=t=>cloaks.find(c=>c.from<=Math.max(0,t)&&t<Math.min(c.until,record.t));
  function veil(t){
    if(!cloaks.length||t>=u.die||t>=record.t)return null;
    const c=under(t);
    if(c)return c.until<Infinity&&!c.by?{text:'Cloaked',wait:c.until-t,part:Math.max(0,(t-c.from)/(c.until-c.from)),on:true}:{text:'Cloaked',part:1,on:true};
    const was=cloaks.findLast(c=>c.until<=t),wait=Math.max(0,was.until+bare-t);
    return {text:was.by?`Found by ${was.by==='arc'?'an arc':'drones'}`:'In sight',wait,part:1-wait/bare};
  }
  // Said beside its repairs. A ship without them says it where its guns are, for a
  // row of its own would tell before the battle that it is going to rally.
  const keeps=!!u.shieldMax||!!u.mend||u.in.some(l=>l.kind==='repair'||l.kind==='medic');
  const rallied=marks.find(m=>m.rallies)?.t,cheers=t=>t>=rallied&&t<Math.min(rallied+4,u.die,record.t),rally={text:'The crew rallied',part:1};
  // A freighter has no guns. It waits for its jump, and that is what the seconds are.
  const until=u.guest?record.fleets[1].task?.until:0,from=u.from??0;
  function doing(t){
    if(t>=u.die)return {text:u.broke==='breaks'?'Broke up':u.side?'Destroyed':'Knocked out'};
    if(until)return t>=record.t?{text:record.why==='time'?u.side?'Gets away':'Jumps to safety':'No guns on board'}:t<from?{text:'Closing in'}:{text:'Charging its jump',wait:until-t,part:(t-from)/(until-from)};
    if(t>=record.t)return {text:'Holding fire'};
    if(!keeps&&cheers(t))return rally;
    for(const w of heavy){const e=last(shots.get(w),t);if(e&&t-e.t<.8)return {text:words[w.module][1],to:e.to,part:1};}
    // A repair ship with a weapon welds first.
    if(u.weld){
      const e=welds.find(e=>e.from===u&&on(e,t));
      if(e)return {text:'Welding',to:e.to,part:(t-e.t)/(e.until-e.t)};
    }
    let best=null;
    for(const w of heavy){
      const list=shots.get(w),a=last(list,t),b=next(list,t);
      if(w.once&&a)continue;
      // Without another shot in the record it is still being made ready.
      const at=b?b.t:a?a.t+w.every/u.quick:Infinity,from=a?a.t:-4;
      if(at<=t)continue;
      if(!best||!!b>best.sure||!!b===best.sure&&at<best.at)best={sure:!!b,at,text:words[w.module][0],to:b?.to,wait:at<Infinity?at-t:undefined,part:at<Infinity?Math.max(0,(t-from)/(at-from)):0};
    }
    if(best)return best;
    if(under(t))return {text:u.weld?'Ready to weld':'Holding fire'};
    for(const w of light){
      const list=shots.get(w),a=last(list,t),b=next(list,t),each=Math.max(2.5,w.every*1.7);
      const shot=a&&t-a.t<each?a:b&&b.t-t<.5?b:null;
      if(shot)return {text:w.module?words[w.module][1]:u.kind==='bombers'?words.torpedo[1]:'Firing guns',to:shot.to};
    }
    return {text:t<0?'Closing in':u.weld?'Ready to weld':'Holding fire'};
  }
  // What it does to stay in one piece.
  function care(t,hp,shield){
    if(!keeps||t>=u.die)return null;
    if(cheers(t))return rally;
    if(u.shieldMax&&!shield){
      const up=marks.find(m=>m.up&&m.t>t);
      return up?.lent?{text:'Holding without a shield',idle:true}:up?{text:'Restarting shield',wait:up.t-t,part:Math.max(0,1-(up.t-t)/9)}:{text:'Shield down'};
    }
    const rate=u.mend+u.in.filter(l=>l.kind==='repair'&&giver(l,t)).reduce((n,l)=>n+l.n,0),weld=welds.find(e=>e.to===u&&on(e,t));
    if(hp<u.max-.5&&weld)return {text:'Repair ship at work',part:(t-weld.t)/(weld.until-weld.t)};
    if(hp<u.max-.5&&rate)return {text:'Repairing hull',rate:Math.round(rate)};
    return {text:hp>=u.max-.5?'Hull whole':u.shieldMax?'Shield up':'Waiting for repairs',idle:true};
  }
  const boosts=t=>kinds.map(kind=>({kind,n:u.in.filter(l=>l.kind===kind&&giver(l,t)).reduce((n,l)=>n+l.n,0),gives:t>=u.die?0:links.filter(l=>l.kind===kind&&giver(l,t)===u&&l.to.die>t&&(!l.to.from||t>=l.to.from-1e-6)).length}));
  const first=boosts(-1);
  return t=>{
    const m=marks.findLast(m=>m.t<=t),hp=m?m.hp:u.hp0,shield=m?m.shield:u.shieldMax;
    return {hp:hp/u.max,shield:u.shieldMax?shield/u.shieldMax:null,veil:veil(t),doing:doing(t),care:care(t,hp,shield),
      // A boost that is gone stays on the list, with what it was.
      boosts:boosts(t).map((b,i)=>{const on=t<u.die&&(b.n>0||b.gives>0);return {...on?b:first[i],on};}).filter(b=>b.n||b.gives)};
  };
}

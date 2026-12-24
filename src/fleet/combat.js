import {cards,amount,grow,shipStats} from './cards.js';

// The battle itself. It knows nothing about pictures: it decides who fires at
// whom, when it lands and what it costs. The stage then flies exactly these
// shots. Without a log it runs in a fraction of a millisecond, which is what
// the odds on the fleet screen are made of.
export const rows={front:[-1.5,-.5,.5,1.5],back:[-1,0,1]};
// Where the ships stand when they fight. They come in from farther out (stage.js).
export const spot={front:{x:-130,step:100},back:{x:-258,step:140},flag:{x:-445}};
export const cap=62;
// Seconds from the muzzle to the target, by distance.
const flight={cannon:d=>.45+d/900,plasma:d=>.5+d/830,ion:d=>.45+d/900,rail:()=>.3,lance:()=>.82,missile:d=>1.5+d/370,
  flak:d=>.35+d/1070,bolt:()=>.45,driver:d=>.1+d/2300,prism:()=>1.15,swarm:d=>4.8+d/220,arc:()=>.05};
export const own=family=>['cannon','plasma','ion'][family];
const back=9;

export function muster(fleet,side){
  const units=[];
  const add=(spec,row,index)=>{
    const c=cards[spec.kind],s=shipStats(spec.kind,spec.level),mods=spec.modules??[];
    const sum=kind=>mods.filter(m=>m.kind===kind).reduce((n,m)=>n+amount(kind,m.level),0);
    const u={side,row,index,kind:spec.kind,level:spec.level,spec,rank:c.rank??0,wing:c.type==='wing',
      hp:Math.round(s.hp*(1+sum('armour')/100)*(row==='flag'?fleet.hull??1:1)),
      shield:sum('shield'),dodge:c.type==='wing'?0:Math.min(.7,sum('engines')/100),mend:sum('repair'),quick:1+sum('loader')/100,
      arms:[],die:Infinity,pending:0,back:Infinity};
    u.max=u.hp;u.shieldMax=u.shield;
    u.x=row==='wing'?-140:spot[row].x;u.z=row==='flag'||row==='wing'?0:lane(row,index)*spot[row].step;
    if(u.wing){
      u.craft=c.craft;u.each=u.hp/c.craft;
      u.arms.push({kind:spec.kind==='bombers'?'missile':'bolt',dmg:s.dmg*(spec.kind==='bombers'?1:1),every:c.every,wing:true});
    }else{
      u.arms.push({kind:'gun',dmg:s.dmg,every:c.every});
      // Anything can throw up some flak. The module does it properly.
      u.arms.push({kind:'flak',dmg:7*grow(spec.level??1),every:2.6,light:true});
      for(const m of mods)if(cards[m.kind].weapon)
        u.arms.push({kind:cards[m.kind].weapon,dmg:amount(m.kind,m.level),every:cards[m.kind].every??0,once:cards[m.kind].once,module:m.kind});
    }
    units.push(u);
  };
  add(fleet.flag,'flag',0);
  fleet.front.forEach((s,i)=>s&&add(s,'front',s.slot??spread(fleet.front.length,4,i)));
  fleet.back.forEach((s,i)=>s&&add(s,'back',s.slot??spread(fleet.back.length,3,i)));
  fleet.wings.forEach((s,i)=>s&&add(s,'wing',i));
  return units;
}
// Few ships stand in the middle.
export const spread=(n,size,i)=>(size-n)/2+i;
const lane=(row,index)=>index-(row==='front'?1.5:1);

export function fight(a,b,{log=false,rng=Math.random}={}){
  const units=[...muster(a,0),...muster(b,1)],sides=[units.filter(u=>!u.side),units.filter(u=>u.side)];
  const events=[],marks=[],queue=[],score=[{},{}];
  const range=(a,b)=>a+(b-a)*rng(),pick=list=>list[Math.floor(rng()*list.length)];
  for(const u of units)for(const w of u.arms)w.next=w.once?range(6,10):w.every>4?range(1.2,3.2):range(.1,1.3)+(u.wing?5:0);
  // A good or a bad day for each gun crew. It keeps the odds from being all or nothing.
  const luck=[range(.72,1.28),range(.72,1.28)];
  let t=0,over=null;
  const alive=u=>u.hp>0;
  // Never throw a shot after a ship that is already done for.
  const open=u=>alive(u)&&u.pending<u.hp+u.shield*.9;
  const push=hit=>{let i=queue.length;while(i&&queue[i-1].at>hit.at)i--;queue.splice(i,0,hit);hit.to.pending+=hit.dmg;};
  function line(side){
    const foes=sides[1-side].filter(u=>!u.wing&&alive(u));
    for(const row of ['front','back','flag']){
      const list=foes.filter(u=>u.row===row);
      if(list.length)return list;
    }
    return [];
  }
  const wings=side=>sides[1-side].filter(u=>u.wing&&alive(u));
  const ready=list=>{const l=list.filter(open);return l.length?l:list;};
  const far=(u,v)=>Math.hypot(u.x+v.x,u.z+v.z);
  function shoot(u,w){
    const side=u.side,flag=sides[1-side][0];
    let to,kind=w.kind==='gun'?own((side?b:a).family):w.kind,reach=1;
    const flyers=wings(side);
    if(w.kind==='flak'){
      if(!flyers.length)return w.light?.6:guns();
      to=pick(ready(flyers));
    }else if(w.wing&&w.kind==='bolt')to=flyers.length?pick(ready(flyers)):pick(ready(sides[1-side].filter(v=>!v.wing&&alive(v))));
    else if(w.wing||w.kind==='gravity')to=flag;
    else if(w.kind==='swarm'){
      const deep=sides[1-side].filter(v=>!v.wing&&alive(v));
      to=pick(ready(deep.filter(v=>v.row==='back').length?deep.filter(v=>v.row==='back'):deep.filter(v=>v.row==='flag')));
    }else{
      const list=ready(line(side));
      to=w.kind==='lance'?list.reduce((a,b)=>b.hp+b.shield<a.hp+a.shield?b:a):pick(list);
    }
    if(!to||!alive(to))return .5;
    launch(kind,to,w.dmg);
    return w.every/u.quick*range(.88,1.12);

    function guns(){
      // Flak with nothing in the air helps against the front line.
      const foes=ready(line(side));
      if(foes.length)launch('cannon',pick(foes),w.dmg*.4);
      return w.every*2/u.quick;
    }
    function launch(kind,to,dmg){
      const d=far(u,to),base={u,to,kind,t,arm:w};
      const one=(at,dmg,extra)=>{
        const sure=kind==='gravity'||kind==='arc'||kind==='swarm';
        const miss=!sure&&!to.wing&&rng()<(extra?.to??to).dodge;
        const crit=!sure&&rng()<.1;
        const hit={at,by:u,to,kind,dmg:miss?0:dmg*(kind==='gravity'?1:luck[side])*range(.85,1.15)*(crit?2:1),miss,crit,...extra};
        push(hit);
        const e={...base,end:at,hit,to:hit.to,miss,...extra?.e};
        hit.event=e;
        if(log)events.push(e);
        return e;
      };
      if(kind==='swarm'){
        let lead=null;
        for(let i=0;i<6;i++){const e=one(t+flight.swarm(d)+i*.23,dmg/6,{e:{t:t+i*.13,pack:i,lead}});lead??=e;}
      }else if(kind==='arc'){
        const chain=[to];let from=null;
        const pool=sides[1-side].filter(v=>!v.wing&&alive(v)&&v!==to).sort((a,b)=>Math.hypot(a.x-to.x,a.z-to.z)-Math.hypot(b.x-to.x,b.z-to.z));
        chain.push(...pool.slice(0,3));
        chain.forEach((v,hop)=>{from=one(t+hop*.105+.05,dmg,{to:v,e:{t:t+hop*.105,hop,from,until:t+.72}});});
      }else if(kind==='gravity')one(t+3,to.hp*dmg/100,{share:dmg/100});
      else one(t+flight[kind](d),dmg);
    }
  }
  const note=(u,extra)=>{if(log)marks.push({t,u,hp:Math.max(0,u.hp),shield:u.shield,...extra});};
  // What did the work, for the summary: the module, or the ship's own guns.
  function count(hit,n){const a=hit.event.arm,by=a.module??hit.by.kind,o=score[hit.by.side];o[by]=(o[by]??0)+n;}
  function land(hit){
    const {to,kind}=hit;
    to.pending-=hit.dmg;
    // What was still to be launched went down with the ship.
    if(hit.by.die<hit.event.t){hit.event.late=true;return;}
    if(!alive(to)||hit.miss){
      if(!alive(to))hit.event.late=true;
      else note(to,{miss:true});
      return;
    }
    // Late in the battle everything hits harder, so that it ends.
    // A black hole takes a share of what is left, so it never kills alone.
    let dmg=hit.share?to.hp*hit.share:hit.dmg*(1+Math.max(0,t-32)*.06);
    const e=hit.event;
    if(to.shield>0&&kind!=='missile'&&kind!=='gravity'){
      const k=kind==='ion'?4:kind==='prism'?2:1,before=to.shield,soak=Math.min(to.shield,dmg*k);
      to.shield-=soak;dmg-=soak/k;
      if(to.shield<1){to.shield=0;to.back=t+back;}
      count(hit,soak/k);
      e.field={before:before/to.shieldMax,after:to.shield/to.shieldMax,broke:!to.shield};
      note(to,{soak:Math.round(soak),broke:!to.shield});
      if(dmg<.5)return;
      if(to.shield)return;
    }else if(kind==='gravity'){to.shield=0;to.back=t+back;}
    count(hit,Math.min(dmg,to.hp));to.hp-=dmg;e.dealt=dmg;
    if(to.wing){
      const left=Math.max(0,Math.ceil(to.hp/to.each-1e-6));
      e.downs=to.craft-left;to.craft=left;
    }
    if(to.hp<=0){to.hp=0;to.die=t;e.kill=true;if(to.row==='flag')over??={winner:1-to.side,t};}
    note(to,{dmg:Math.round(dmg),crit:hit.crit,dead:to.hp<=0,kind});
  }
  const step=.1;let mend=0;
  while(!over&&t<140){
    while(queue.length&&queue[0].at<=t+step){
      const hit=queue.shift();const old=t;t=hit.at;land(hit);t=old;
      if(over)break;
    }
    if(over)break;
    t+=step;
    for(const u of units){
      if(!alive(u))continue;
      if(t>=u.back){u.back=Infinity;u.shield=u.shieldMax*.6;note(u,{up:true});}
      for(const w of u.arms)if(t>=w.next){const wait=shoot(u,w);w.next=w.once&&wait!==.5?Infinity:t+wait;}
    }
    if(t-mend>=1){
      mend=t;
      for(const u of units)if(u.mend&&alive(u)&&u.hp<u.max){const n=Math.min(u.mend,u.max-u.hp);u.hp+=n;note(u,{mend:Math.round(n)});}
    }
  }
  const winner=over?.winner??(sides[0][0].hp/sides[0][0].max>=sides[1][0].hp/sides[1][0].max?0:1);
  return {winner,t:over?.t??t,units,sides,events:events.sort((a,b)=>a.t-b.t),marks:marks.sort((a,b)=>a.t-b.t),fleets:[a,b],score};
}
// Battle i always has the same luck, so the same two fleets get the same odds.
export function dice(i){
  let s=Math.imul(i+1,0x9e3779b1);
  return ()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
}
export function wins(a,b,from,to){
  let won=0;
  for(let i=from;i<to;i++)won+=fight(a,b,{rng:dice(i)}).winner===0;
  return won;
}
export const odds=(a,b,runs=80)=>wins(a,b,0,runs)/runs;

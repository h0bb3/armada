import {firstShot,random,timeEnd} from './world.js';

// Pick a few audible events from the resolved battle, before the camera or
// frame rate can affect their order. A slot represents a whole exchange.
export function eclipseScore(world){
  const score=[],candidates=[],rests=[];
  const rng=(what,unit,t)=>random(world.seed+'/eclipse/'+what+'/'+unit.id+'/'+t);
  function add(t,kind,unit,data={}){
    score.push({t,kind,unit,...data});
  }
  function offer(t,kind,unit,priority,data={}){
    const r=rng(kind,unit,t);
    candidates.push({t,kind,unit,weight:priority+r(),space:r.range(1.08,3.26),...data});
  }
  for(const u of world.ships){
    if(u.rank===4){
      if(u.arrive>=0){
        if(u.arrive<4)add(Math.max(0,u.arrive-1.55),'jump',u);
        else{
          add(u.arrive-1.03,'crossing',u);
          add(u.arrive,'wake',u);
        }
      }
      if(u.depart<timeEnd)add(u.depart-1.44,'exit',u);
    }
    if(!Number.isFinite(u.die)||u.die>=timeEnd||u.breakup?.core)continue;
    if(u.rank===4){
      // The selected collapse cut has .76 s of intake and silence.
      add(u.die-.76,'final',u);
      rests.push([u.die-1.15,u.die+3.1]);
    }else if(u.rank>=2)add(u.die,'break',u);
    else offer(u.die,'break',u,3);
  }
  for(const f of world.wells){
    const start=f.weapon?f.t:f.source.die;
    const release=f.t+(f.weapon?3.09:.72);
    rests.push([start-.53,release+.72]);
    if(f.weapon)add(start,'pull',f.source,{field:f});
    add(release,f.weapon?'release':'core',f.source,{field:f});
    const cut=f.source.breach;
    // Keep a single deep aftershock at an actual fracture, well clear of
    // the implosion. Later loose plates have no separate bass note.
    const site=cut?.sites?.find(s=>s.seed%3===1&&cut.time+s.delay>release+1);
    if(site)add(cut.time+site.delay,'rim',f.source,{site,field:f});
  }
  for(const hit of world.collisions)offer(hit.t,'collision',hit.u,2);
  for(const f of world.fighters){
    if(f.die<timeEnd&&rng('fighter',f,f.die)()<.08)offer(f.die,'fighter',f,1);
  }
  for(const e of world.events){
    if(e.blocked||e.mount>0&&e.broadside)continue;
    const lead=e.t===firstShot||e.featured||e.kind==='gravity';
    const focus=e.kill||e.system||e.cover;
    const r=rng('detail',e.gun,e.t);
    if(e.t>=0&&(lead||focus||r()<(e.gun.rank ? .069 : .012))){
      offer(e.t,'shot',e.gun,lead?9:focus?4:3,{event:e});
    }
    if(e.miss||e.kill||e.kind==='gravity')continue;
    if(e.shield?.collapse||e.system||e.featured||e.cover||r()<.032){
      offer(e.shield?.at??e.end,'hit',e.target,e.system?7:e.shield?.collapse?2:1,{event:e});
    }
  }
  candidates.sort((a,b)=>b.weight-a.weight);
  for(const cue of candidates){
    if(rests.some(([start,end])=>cue.t>=start&&cue.t<=end))continue;
    if(score.some(other=>Math.abs(other.t-cue.t)<cue.space))continue;
    score.push(cue);
  }
  score.sort((a,b)=>a.t-b.t);
  // Rumble comes in breaths under selected exchanges, never as a loop.
  let next=16;
  const beds=[];
  for(const cue of score){
    if(cue.t<next||cue.t>timeEnd-17||cue.kind!=='shot')continue;
    if(rests.some(([start,end])=>cue.t+5>start&&cue.t<end))continue;
    beds.push({t:cue.t,kind:'drift',unit:cue.unit});
    next=cue.t+rng('drift',cue.unit,cue.t).range(19,31);
  }
  return score.concat(beds).sort((a,b)=>a.t-b.t);
}

// Runs in the real renderer under Playwright. Derive the expected contacts
// from the world, independently of the mixer's index, gain and voice pool.
async ({start,end,seek})=>{
  const {world:w,audio}=armada,ctx=window.audioClock;
  const expected=[],errors=[],seen=new Map(),pending=new Set(),counts={};
  const key=(kind,u,t)=>kind+' '+u.id+' @ '+t.toFixed(7);
  const add=(t,kind,u,part)=>{if(t>=0&&t<172)expected.push({t,key:key(kind,u,t),part});};
  for(const e of w.events){
    const live=o=>o.hit&&!o.blocked&&o.gun.die>=o.t&&o.target.die>=o.end&&(!o.from||live(o.from));
    if(!live(e))continue;
    if(['driver','arc','vortex','swarm','prism','shard'].includes(e.kind)){
      // Drone fire and losses are reported by the renderer below.
      const lead=!e.hop&&!e.pack,charge={driver:1.7,arc:.62,vortex:1.05,prism:1.35}[e.kind];
      if(lead)add(e.t,'shot',e.gun);
      if(lead&&charge)add(e.t-charge,'charge',e.gun);
      if(e.kind!=='arc')add(e.end,'hit',e.target);
      else if(e.hop)add(e.t,'hit',e.target);
      if(e.shield){
        add(e.shield.at,'shield',e.target);
        if(e.shield.collapse)add(e.shield.at,'collapse',e.target);
      }
      continue;
    }
    const burst=e.kind==='bolt'||e.kind==='cannon';
    const count=burst?4:e.kind!=='missile'||e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2;
    for(let i=0;i<count;i++){
      const dt=i*(burst?(e.kind==='bolt'?.115:.077):.043)*(e.end-e.t);
      add(e.t+dt,'shot',e.gun);
      if(i&&burst)continue;
      if(e.miss&&e.kind==='missile')add(e.end+dt,'burst',e.target);
      if(!e.miss&&!e.missedField&&!e.shield?.deflect)add(e.kind==='lance'?e.t:e.end+dt,'hit',e.target);
    }
    if(e.shield){
      add(e.shield.at,'shield',e.target);
      if(e.shield.collapse)add(e.shield.at,'collapse',e.target);
    }
  }
  const carriers=w.ships.filter(u=>u.rank===4&&u.arrive>=0).sort((a,b)=>a.arrive-b.arrive);
  for(const u of w.ships){
    if(u.rank===4&&u.arrive>=0){
      if(u===carriers[0]&&u.arrive<4)add(0,'intake',u);
      else add(Math.max(.4,u.arrive-1.15),'crossing',u);
    }
    add(u.arrive,'warp',u);add(u.depart,'exit',u);
    if(u.rank>1)for(const t of u.reboots)add(t,'reboot',u);
    const cut=u.breach;
    function removed(p,t){
      if(!cut||t<=cut.time)return false;
      const q=Math.min(1,(t-cut.time)/.86);
      return p.distanceTo(cut.center)<cut.radius*q*q*(3-2*q)||cut.bow&&q===1&&p.x>cut.center.x;
    }
    for(const z of Object.values(u.systems??{})){
      if(!(z.down<u.die)||!z.hits[1]?.hit||removed(z.hits[1].hit.localB,z.down))continue;
      add(z.down,'failure',u);
      if(z.key==='guns')u.model.pivots.forEach((p,i)=>{
        const t=z.down+.27*i;
        if(t<u.die&&!removed(p,t))add(t,'battery',u);
      });
    }
    if(!isFinite(u.die))continue;
    add(u.die,'blast',u);
    if(u.failure==='magazine')for(const dt of [.23,.47,.86,1.14])add(u.die+dt,'rack',u);
    for(const g of u.breakup.parts){
      if(!g.breaches.length)continue;
      const flare=(kind,p,dt,body)=>{if(!removed(p,u.die+dt+.12))add(u.die+dt,kind,u,body??g);};
      flare('tear',g.fire,g.start,g.fireBody);
      if(g.impulse)flare('aftershock',g.fire,g.after,g.fireBody);
      for(const b of g.breaches)if(b.seed%3)flare('vent',b.point,b.delay,b.body);
    }
  }
  for(const u of w.fighters){
    if(u.arrive<u.die&&u.arrive<u.depart)add(u.arrive,'thrust',u);
    if(u.die>=u.arrive&&u.die<u.depart)add(u.die,'fighter',u);
  }
  for(const c of w.collisions)add(c.t,'collision',c.u);
  for(const e of w.impacts){
    if(e.t>=e.target.die)continue;
    if(e.shield)add(e.t,'shield',e.target);
    if(e.shield?.collapse)add(e.t,'collapse',e.target);
    // A hole that the gravity torpedo has cut there swallows the blow.
    const cut=e.target.breach,at=e.hit?.localB,q=cut?Math.min(1,Math.max(0,(e.t+.12-cut.time)/.86)):0;
    if(at&&q&&(at.distanceTo(cut.center)<cut.radius*q*q*(3-2*q)||cut.bow&&q===1&&at.x>cut.center.x))continue;
    if(e.kind==='ram')add(e.t,'ram',e.target);
    else if(!e.shield?.deflect&&e.power>.2)add(e.t,'buffet',e.target);
  }
  for(const c of w.crashes??[])add(c.t,'crunch',c.a);
  for(const f of w.wells){
    const u=f.source,cut=f.miss?null:u.breach;
    add(f.t,'well',u);add(f.t+(f.weapon?3.05:.72),'implode',u);
    if(!cut)continue;
    for(const g of cut.guns??[])if(g)add(isFinite(g.release)?g.release:g.hit,'battery',u);
    for(const b of cut.sites??[])add(cut.time+b.delay,'rim',u,f.weapon&&(cut.time+b.delay<=u.die||!u.breakup.host||cut.bow&&b.point.x>cut.center.x)?null:u.breakup.host?.[u.breakup.at(b.point)]??u.breakup.cells[b.zone]);
  }
  expected.sort((a,b)=>a.t-b.t);
  // Sample the renderer itself, including its current detail level. Match
  // each onset to exactly one voice in the same frame and at the same point.
  const visualKinds=new Set(['warp','tear','aftershock','vent','rack','rim','front','shock','fireball','strafe','drone','embed','splinter','rcs','ram','buffet','crunch']);
  const rendered=new Map(),visualDue=new Map(),maxByKind={};
  w.onFlash=(kind,u,t,p)=>rendered.set(key(kind,u,t),{kind,t,p:p.clone()});

  // Tap each voice AFTER the actual envelope, filter, distance gain and pan.
  // A quiet lead-in can precede the real attack. Compare short-time energy
  // with the loudest block of the first 120 ms of this same spatial voice.
  if(!window.tapReady){
    const code=`registerProcessor('onset',class extends AudioWorkletProcessor {
      // Avoid allocating an object for every render quantum on the audio thread.
      powers=new Float64Array(Math.ceil(sampleRate*.12/128)+1);
      count=0;
      peak=0;
      process([input]){
        let power=0;
        for(const channel of input)for(let i=0;i<channel.length;i++)power+=channel[i]*channel[i];
        if(!this.count){
          if(power===0)return true;
          this.start=currentFrame;
        }
        this.powers[this.count++]=power;
        this.peak=Math.max(this.peak,power);
        if(this.count<this.powers.length&&input.length)return true;
        let i=0;
        while(i<this.count&&this.powers[i]<this.peak*.04)i++;
        const onset=(this.start+i*128)/sampleRate;
        this.port.postMessage({first:this.start/sampleRate,onset:this.peak>1e-14&&isFinite(this.peak)?onset:null});
        return false;
      }
    })`;
    await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));
    window.tapReady=true;
  }
  const real=audio.update,original=AudioBufferSourceNode.prototype.start;
  // Connect both meters before start(). The second one on launches only
  // explains movement through the mix. It never sets the timing verdict.
  const starts=new Map(),taps=new WeakMap(),engines=[],moving=new Set();
  const meter=node=>{
    const tap=new AudioWorkletNode(ctx,'onset',{numberOfOutputs:0});
    node.connect(tap);
    pending.add(tap);
    return tap;
  };
  const msSince=(time,at)=>time===null?null:+((time-at)*1000).toFixed(1);
  audio.onpath=voice=>{
    const {cue,filter,pan,gainVal}=voice;
    const tap=meter(pan);
    taps.set(pan,tap);
    if(cue.kind!=='thrust')return;
    const at=clock,pre=meter(filter),id=key(cue.kind,cue.unit,cue.t);
    const sample={id,targetStart:gainVal,targetMax:gainVal};
    tap.engine=sample;
    engines.push(sample);
    moving.add({at,voice,sample});
    pre.port.onmessage=({data})=>{
      sample.beforeGainMs=msSince(data.onset,at);
      pending.delete(pre);pre.port.close();
      try{filter.disconnect(pre);}catch{} // the engine may have ended
    };
  };
  AudioBufferSourceNode.prototype.start=function(...args){
    if(args[0]<clock)errors.push('start scheduled before the frame');
    starts.set(this,{offset:args[1],when:ctx.currentTime});return original.apply(this,args);
  };
  let clock,first=true,n=0,maxMs=0,layers=0,frames=0;
  let index=expected.findIndex(e=>e.t>=start);
  const resumed=[];
  audio.onstart=(cue,src,pan,listenerPos)=>{
    const id=key(cue.kind,cue.unit,cue.t);
    if(cue.t>=start&&visualKinds.has(cue.kind)){
      const pos=visualDue.get(id);
      if(!pos)errors.push('no matching flash '+id);
      else{
        visualDue.delete(id);
        pos.sub(armada.eye.position).applyQuaternion(armada.eye.quaternion.clone().invert());
        if(cue.kind==='warp'&&cue.unit.rank===4)pos.z=Math.sign(pos.z||-1)*(Math.abs(pos.z)+85);
        const expectedPan=Math.max(-1,Math.min(1,Math.atan2(pos.x,Math.abs(pos.z))*(2/Math.PI)));
        if(!listenerPos||pos.distanceTo(listenerPos)>.002||Math.abs(pan.pan.value-expectedPan)>.002)
          errors.push('misplaced '+id);
      }
    }
    if(!(pan instanceof StereoPannerNode))errors.push('missing stereo panner '+id);
    const {offset,when}=starts.get(src)??{};
    if(!starts.delete(src))errors.push('no actual start '+id);
    if(seen.has(cue)&&seen.get(cue)!==frames)errors.push('duplicate '+id);
    if(!seen.has(cue)){
      seen.set(cue,frames);
      if(cue.kind==='pass'){
        // A flyby depends on the viewer. Check proximity at the crossing
        // and require a live ship or an actual projectile in flight.
        const u=cue.unit,shot=cue.shot,e=shot?.e;
        const prev=cue.track.relative,step=cue.position.clone().sub(armada.eye.position).sub(prev);
        const q=Math.min(1,Math.max(0,-prev.dot(step)/step.lengthSq()));
        const radius=shot?24:20+.24*u.length;
        if(first||!(prev.dot(step)<0&&prev.clone().addScaledVector(step,q).length()<=radius))
          errors.push('no near pass '+id);
        if(shot?(!e.hit||e.blocked||e.kind==='lance'||cue.t<shot.t||cue.t>=shot.t+e.end-e.t)
               :(cue.t<u.arrive||cue.t>=Math.min(u.die,u.depart)))errors.push('no moving source '+id);
        const kind=shot?'projectilePass':'shipPass';
        counts[kind]=(counts[kind]??0)+1;
        n++;
      }else if(cue.t<start){
        const beam=cue.kind==='shot'&&(['lance','swarm','vortex','prism'].includes(cue.e.kind)&&cue.e.end>start||
          cue.e.kind==='driver'&&cue.e.t+2.4>start)||cue.kind==='charge'&&cue.e.t>start;
        if(beam&&!(offset>0))errors.push('beam restarted on seek '+id);
        if(!first||!beam&&!['intake','crossing','warp','well','blast','ram','implode','failure'].includes(cue.kind))
          errors.push('replayed '+id);
        resumed.push(id);
      }else{
        const i=due.indexOf(id);
        if(i<0)errors.push('extra '+id);
        else due.splice(i,1);
        counts[cue.kind]=(counts[cue.kind]??0)+1;
        n++;
      }
    }
    const at=clock,tap=taps.get(pan);
    layers++;
    tap.port.onmessage=({data:{first,onset}})=>{
      // The audio thread's block start can precede the main thread clock.
      // Check skew in both directions, separately from the start schedule.
      if(onset===null)errors.push('silent or invalid '+id);
      const ms=onset===null?0:Math.abs(onset-at)*1000;
      if(tap.engine)Object.assign(tap.engine,{firstMs:msSince(first,at),mixedMs:msSince(onset,at)});
      maxMs=Math.max(ms,maxMs);
      maxByKind[cue.kind]=Math.max(maxByKind[cue.kind]??0,ms);
      if(ms>50)errors.push('latency '+id+' '+ms+' ms, start '+(when-at)*1000+', first PCM '+(first-at)*1000);
      pending.delete(tap);tap.port.close();
      if(pan.numberOfOutputs)try{pan.disconnect(tap);}catch{} // already cleaned up on ended
    };
    src.addEventListener('ended',()=>setTimeout(()=>{
      if(pending.delete(tap))errors.push('silent '+id);
    },200));
  };
  let due=[],limits=[],peakVoices=0,peakFrame,prioritized=0,missing=0;
  const decisions=[],byReason={};
  audio.onlimit=(cue,active,reason)=>{
    // Explosive hits (warheads, flak, drones) draw a take from a pool.
    const ordinary=cue.kind==='shot'||cue.kind==='shield'||cue.kind==='hit'&&!cue.take;
    limits.push({id:key(cue.kind,cue.unit,cue.t),ordinary,active,reason});
  };
  const done=new Promise(resolve=>{
    audio.update=(old,t,...args)=>{
      if(ctx.state!=='running')return real(old,t,...args);
      if(first&&Math.abs(start-old)>.001)errors.push('landed at '+old+' instead of '+start);
      due=[];
      for(const [id,{kind,t:at,p}] of rendered){
        if(at>t||at<old||!first&&at===old)continue;
        visualDue.set(id,p);
        if(kind==='front'||kind==='shock'||kind==='fireball'||kind==='strafe'||kind==='drone'||kind==='embed'||kind==='splinter'||kind==='rcs')due.push(id);
      }
      rendered.clear();
      while(index>=0&&index<expected.length&&expected[index].t<=t){
        const {key,part}=expected[index++];
        if(!part?.dead)due.push(key);
      }
      const before=audio.activeVoices;
      clock=ctx.currentTime;
      real(old,t,...args);
      const after=audio.activeVoices;
      if(Math.max(before,after)>peakVoices){
        peakVoices=Math.max(before,after);
        peakFrame={t,before,after};
      }
      for(const row of moving){
        if(clock-row.at>.12)moving.delete(row);
        else{
          row.sample.viewStart??=args[2];
          // Read the scheduled target. AudioParam.value can lag one frame
          // behind a camera cut and miss the entire rise on slow hardware.
          if(row.voice.gainVal>=row.sample.targetMax){
            row.sample.targetMax=row.voice.gainVal;
            row.sample.viewAtMax=args[2];
          }
        }
      }
      for(const {id,ordinary,reason,active} of limits){
        byReason[reason]=(byReason[reason]??0)+1;
        decisions.push({id,reason,before,active,after});
        // Match one actual refusal to one expected background event in
        // this frame. Never excuse an arrival, an explosion, an absent
        // callback, clock trouble, or bad PCM on a voice that did start.
        if(reason!=='reserve'||active<88||!ordinary)continue;
        const i=due.indexOf(id);
        if(i>=0){due.splice(i,1);prioritized++;}
      }
      limits=[];
      if(due.length){
        missing+=due.length;
        errors.push('missing '+due.join(', ')+' (voices '+before+' -> '+after+')');
      }
      if(visualDue.size)errors.push('flash without sound '+[...visualDue.keys()].join(', '));
      visualDue.clear();
      if(starts.size)errors.push('start without event');
      first=false;frames++;
      if(t>=end){
        audio.update=real;delete audio.onstart;delete w.onFlash;
        delete audio.onpath;delete audio.onlimit;
        AudioBufferSourceNode.prototype.start=original;
        resolve();
      }
    };
  });
  // Land through the actual scrubber. Pause during the jump and let the
  // director drive all subsequent frames, including slow motion and cuts.
  const slider=document.querySelector('#seek');
  slider.value=start;slider.dispatchEvent(new Event('input'));
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  if(starts.size)errors.push('played while paused');
  document.querySelector('#pause').click();
  await done;
  await new Promise(resolve=>setTimeout(resolve,200));
  document.querySelector('#pause').click();
  if(pending.size)errors.push('no PCM for '+pending.size+' voices');
  if(seek&&!n)errors.push('no events after seek');
  return {start,end,n,layers,frames,maxMs,maxByKind,counts,resumed,peakVoices,peakFrame,prioritized,missing,byReason,decisions,
    engines:engines.filter(x=>end-start<10||Math.abs(x.mixedMs)>50),errors};
}

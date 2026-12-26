"""Accelerate complete battle scores while Chrome renders real-time Web Audio."""
import sys
from capture import launch, sync_playwright


# Count actual connections, independently of the mixer's own bookkeeping.
# Holding a node until disconnect() also makes missing cleanup deterministic.
MONITOR = """(()=>{
  const nodes=new Set(), sources=new Set();
  const m=window.monitor={nodes,sources,gains:0,peak:0,maxNodes:0,started:0};
  const createGain=AudioContext.prototype.createGain;
  AudioContext.prototype.createGain=function(){
    m.gains++;
    return createGain.call(this);
  };
  const {connect,disconnect}=AudioNode.prototype;
  AudioNode.prototype.connect=function(dest,...args){
    const result=connect.call(this,dest,...args);
    nodes.add(this);
    if(this instanceof AudioScheduledSourceNode){
      sources.add(this);m.started++;
      m.peak=Math.max(m.peak,sources.size);
    }
    m.maxNodes=Math.max(m.maxNodes,nodes.size);
    if(dest===this.context.destination){
      m.ctx=this.context;
      m.meter=m.ctx.createAnalyser();
      connect.call(this,m.meter);
    }
    return result;
  };
  AudioNode.prototype.disconnect=function(...args){
    const result=disconnect.apply(this,args);
    if(!args.length){nodes.delete(this);sources.delete(this);}
    return result;
  };
})()"""

PLAY = """async seed=>{
  const {audio,eye,ui}=armada,m=monitor;
  armada.next(seed);
  armada.frame(0);
  m.maxNodes=m.peak=0;
  const samples=new Float32Array(m.meter.fftSize);
  const before=m.started, start=m.ctx.currentTime;
  const limits={};
  audio.onlimit=(cue,active,reason)=>{
    if(active!==m.sources.size+(reason==='replaced'?1:0))throw Error('incorrect active voice count');
    if(active<({reserve:88,clock:32,replaced:96,capacity:96})[reason])throw Error('early rejection');
    if(reason==='reserve'&&cue.kind==='thrust')throw Error('fighter launch lost with slots to spare');
    limits[reason]=(limits[reason]??0)+1;
  };
  let peak=0,latePeak=0;
  // Keep the listener still and drive the production score faster than
  // voices can decay. The audio clock and ended events are real.
  const end=Number(document.querySelector('#seek').max);
  for(let t=1;t<=end;t++){
    audio.update(t-1,t,eye,1,'free',false,ui.speed);
    await new Promise(resolve=>setTimeout(resolve,25));
    if(m.ctx.state!=='running')throw Error(m.ctx.state);
    m.meter.getFloatTimeDomainData(samples);
    for(const x of samples){
      if(!Number.isFinite(x))throw Error('non-finite sample');
      peak=Math.max(peak,Math.abs(x));
      if(t>end*.8)latePeak=Math.max(latePeak,Math.abs(x));
    }
  }
  // At 40x the simulation can already saturate the pool. Force a burst
  // of final pressure fronts in one turn, with no chance to collect
  // ended sources. An off-by-one or a bypass of the pool must fail.
  const normalPeak=m.peak, events=m.started-before;
  const endTime=armada.world.kills.at(-1).die;
  for(let i=0;i<120;i++)audio.update(endTime-1,endTime,eye,1,'free',false,ui.speed);
  const saturated=m.sources.size;
  delete audio.onlimit;
  audio.seek();audio.update(0,0,eye,0,'free',false,ui.speed);
  return {seed,speed:ui.speed,peak,latePeak,events,normalPeak,saturated,limits,started:m.started-before,seconds:m.ctx.currentTime-start,
          voices:m.peak,nodes:m.maxNodes};
}"""


def main():
    url = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/'
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 640, 'height': 360})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.add_init_script(MONITOR)
        page.goto(url+'?test&seed=arcturus')
        page.wait_for_function('!!window.armada')
        assert page.evaluate('!monitor.ctx')
        page.locator('#sound').click()
        running = 'armada.audio.status()==="running"'
        page.wait_for_function(running)
        baseline = page.evaluate('monitor.nodes.size')
        permanent_gains = page.evaluate('monitor.gains')
        # Hold resume() pending while the score advances. No new sources
        # should queue against the frozen clock or burst out on recovery.
        page.evaluate("""async()=>{
          const {ctx}=monitor,{audio,eye}=armada;
          let allow,attempts=0;
          const ready=new Promise(resolve=>{allow=resolve;});
          ctx.resume=()=>{attempts++;return ready.then(()=>AudioContext.prototype.resume.call(ctx));};
          await ctx.suspend();
          for(let t=1;t<=9;t++)audio.update(t-1,t,eye,1,'free');
          if(monitor.started||attempts!==1)throw Error('queued sounds or repeated resume');
          delete ctx.resume;allow();
        }""")
        page.wait_for_function(running, timeout=3000)
        # A first gesture at a busy broadside must play that exchange
        # immediately. No warp intro or backlog from the frozen clock.
        page.evaluate("""()=>{
          const {audio,eye}=armada;
          audio.update(18.45,18.48,eye,.03,'free');
          const first=[...monitor.sources];
          if(!first.length||first.length>12||first.some(s=>s.buffer.duration>2))
            throw Error('late opt-in missed the broadside or replayed the jump');
        }""")
        # User pause and mute must stick.
        page.evaluate('armada.audio.pause(true)')
        page.wait_for_timeout(350)
        assert page.evaluate('monitor.ctx.state==="suspended"')
        page.evaluate('armada.audio.pause(false)')
        page.wait_for_function(running)
        page.evaluate("""()=>{
          const {audio}=armada;
          audio.pause(true);audio.pause(false);
          audio.pause(true);audio.pause(false);
        }""")
        page.wait_for_function(running, timeout=3000)
        page.locator('#sound').click()
        page.wait_for_timeout(500)
        assert page.evaluate('monitor.ctx.state==="suspended" && armada.audio.status()==="off"')
        page.locator('#sound').click()
        page.wait_for_function(running)
        page.evaluate("""()=>{
          const {audio,eye,world}=armada;
          const bad=eye.clone(), ship=world.ships[0];
          bad.position.x=NaN;audio.volume(NaN);
          audio.update(0,ship.arrive,bad,.016,'free');
          bad.position.copy(eye.position);bad.quaternion.y=Infinity;
          audio.update(0,ship.arrive,bad,.016,'free');
        }""")
        # Let these sounds end naturally, including shared panners.
        def drained():
            page.wait_for_function('monitor.sources.size===0', timeout=10000)
            assert page.evaluate('monitor.nodes.size') == baseline
            assert not errors, errors
        drained()
        page.evaluate("""()=>{
          const {audio,eye,world}=armada;
          audio.battle(world);
          const before=monitor.started;
          audio.update(171.99,0,eye,.016,'free');
          audio.update(0,.01,eye,.01,'free');
          if(monitor.started-before!==1)throw Error('missing or doubled jump on rollover');
          audio.seek();audio.update(12,12,eye,0,'free');
        }""")
        drained()
        # Seek into the same gravity well at each speed. The source must
        # resume at the same sample, with the same amount of audio left.
        page.evaluate("""()=>{
          const {audio,world}=armada,well=world.wells.find(f=>f.weapon);
          const start=AudioBufferSourceNode.prototype.start;
          const segments=new WeakMap(),heard=[];
          AudioBufferSourceNode.prototype.start=function(at,offset,duration){
            segments.set(this,{offset,duration});
            return start.call(this,at,offset,duration);
          };
          audio.onstart=(cue,src)=>{
            if(cue.kind==='well'&&cue.field===well)heard.push({...segments.get(src),rate:src.playbackRate.value});
          };
          for(const rate of [2,.5,1]){
            document.querySelector('#speed').click();
            armada.frame(well.t+.75);
            const voice=heard.at(-1);
            if(voice?.rate!==rate||!(voice.offset>0)||voice.offset!==heard[0].offset||voice.duration!==heard[0].duration)
              throw Error('wrong gravity sample or speed: '+JSON.stringify(heard));
          }
          AudioBufferSourceNode.prototype.start=start;
          delete audio.onstart;
          audio.seek();
        }""")
        drained()
        for i in range(12):
            page.locator('#speed').click()
            result = page.evaluate(PLAY, ['3-0000', '3-0001', '3-0007'][i] if i < 3 else 'soak-'+str(i))
            print(result, flush=True)
            assert result['speed'] == (2,.5,1)[i%3]
            assert result['seconds'] > 2 and result['started'] >= 96
            assert result['events'] >= 96 and result['normalPeak'] <= 96
            assert result['saturated'] == 96
            assert all(result['limits'].get(reason, 0) > 0 for reason in ('reserve', 'capacity', 'replaced'))
            # One fader, distance control and envelope per slot, across battles.
            assert page.evaluate('monitor.gains') <= permanent_gains + 3 * 96
            assert result['peak'] > .01 and result['latePeak'] > .01
            assert result['voices'] == 96 and result['nodes'] <= baseline+6*96
            drained()
        browser.close()


if __name__ == '__main__':
    main()

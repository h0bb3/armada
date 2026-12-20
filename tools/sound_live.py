"""Run a full 3-minute real-time battle in Chrome and verify Web Audio stays live."""
import argparse
import sys
import time
from capture import launch, sync_playwright


MONITOR = """(()=>{
  const sources=new Set();
  const m=window.liveAudio={ctx:null,meter:null,samples:null,sources,peakSources:0,paramCalls:0};
  const OrigAudioContext=window.AudioContext;
  window.AudioContext=class extends OrigAudioContext {
    constructor(opts){super(opts);m.ctx=this;}
  };
  const {connect,disconnect}=AudioNode.prototype;
  AudioNode.prototype.connect=function(dest,...args){
    const result=connect.call(this,dest,...args);
    if(this instanceof AudioScheduledSourceNode){
      sources.add(this);
      m.peakSources=Math.max(m.peakSources,sources.size);
    }
    if(dest===this.context.destination&&!m.meter){
      m.ctx=this.context;
      m.meter=m.ctx.createAnalyser();
      m.meter.fftSize=2048;
      m.samples=new Float32Array(m.meter.fftSize);
      connect.call(this,m.meter);
    }
    return result;
  };
  AudioNode.prototype.disconnect=function(...args){
    const result=disconnect.apply(this,args);
    if(!args.length)sources.delete(this);
    return result;
  };
  const origTarget=AudioParam.prototype.setTargetAtTime;
  AudioParam.prototype.setTargetAtTime=function(...args){
    m.paramCalls++;
    return origTarget.apply(this,args);
  };
  window.sampleLiveAudio=()=>{
    const c=m.ctx;
    let peak=0,rms=0,nonFinite=0;
    if(m.meter&&m.samples){
      m.meter.getFloatTimeDomainData(m.samples);
      let sum=0;
      for(let i=0;i<m.samples.length;i++){
        const x=m.samples[i];
        if(!Number.isFinite(x)){nonFinite++;continue;}
        const ax=Math.abs(x);
        if(ax>peak)peak=ax;
        sum+=x*x;
      }
      rms=Math.sqrt(sum/m.samples.length);
    }
    return {
      state:c?c.state:'none',
      ct:c?c.currentTime:0,
      sr:c?c.sampleRate:0,
      baseLat:c?c.baseLatency:0,
      peak,rms,nonFinite,
      sources:m.sources.size,
      peakSources:m.peakSources,
      paramCalls:m.paramCalls,
      battleT:window.armada?armada.stats.t:-1,
      seed:window.armada?armada.stats.seed:'',
      fps:window.armada?armada.stats.average:0,
    };
  };
})()"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:8765/')
    parser.add_argument('--seconds', type=float, default=180.0)
    parser.add_argument('--seed', default='arcturus')
    args = parser.parse_args()

    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 960, 'height': 540})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.add_init_script(MONITOR)
        page.goto(f"{args.url}?bench&seed={args.seed}")
        page.wait_for_function('!!window.armada')
        page.locator('#sound').click()
        page.wait_for_function('armada.audio.status()==="running"', timeout=10000)

        start_snap = page.evaluate('sampleLiveAudio()')
        t0 = time.monotonic()
        ct0 = start_snap['ct']
        win_t, win_ct = t0, ct0
        prev_params = start_snap['paramCalls']
        min_win_rate = 10.0
        max_params_per_s = 0
        bucket_peaks = {}

        while True:
            elapsed = time.monotonic() - t0
            if elapsed >= args.seconds:
                break
            time.sleep(1.0)
            now = time.monotonic()
            s = page.evaluate('sampleLiveAudio()')
            assert not errors, errors
            assert s['state'] == 'running', f"audio stopped: {s}"
            assert s['nonFinite'] == 0, f"non-finite audio samples: {s}"
            assert s['sources'] <= 96, f"voice cap exceeded: {s}"

            dp = s['paramCalls'] - prev_params
            prev_params = s['paramCalls']
            max_params_per_s = max(max_params_per_s, dp)

            bucket = int((now - t0) // 30)
            bucket_peaks[bucket] = max(bucket_peaks.get(bucket, 0.0), s['peak'])

            if now - win_t >= 5.0:
                win_rate = (s['ct'] - win_ct) / (now - win_t)
                min_win_rate = min(min_win_rate, win_rate)
                print(
                    f"t={now-t0:5.1f}s seed={s['seed']} bt={s['battleT']:6.2f} "
                    f"rate5s={win_rate:.3f}x ct={s['ct']:6.2f} "
                    f"peak={s['peak']:.3f} src={s['sources']:2d}/{s['peakSources']:2d} "
                    f"params/s={dp:4d} fps={s['fps']:.1f}",
                    flush=True,
                )
                assert win_rate >= 0.90, f"audio clock fell behind real time: {win_rate:.3f}x ({s})"
                win_t, win_ct = now, s['ct']

        end_snap = page.evaluate('sampleLiveAudio()')
        total_wall = time.monotonic() - t0
        total_audio = end_snap['ct'] - ct0
        overall_rate = total_audio / total_wall

        # Watchdog check: unexpected suspend recovers automatically; intentional pause sticks.
        page.evaluate('liveAudio.ctx.suspend()')
        page.wait_for_function('armada.audio.status()==="running"', timeout=5000)
        page.evaluate('armada.audio.pause(true)')
        page.wait_for_timeout(400)
        assert page.evaluate('liveAudio.ctx.state==="suspended"')
        page.evaluate('armada.audio.pause(false)')
        page.wait_for_function('armada.audio.status()==="running"', timeout=5000)

        print(
            f"PASS {total_wall:.1f}s overall_rate={overall_rate:.3f}x "
            f"min_5s_rate={min_win_rate:.3f}x peak_voices={end_snap['peakSources']} "
            f"max_params/s={max_params_per_s} bucket_peaks={ {k: round(v, 3) for k, v in bucket_peaks.items()} }",
            flush=True,
        )
        assert overall_rate >= 0.95, f"overall audio clock drifted: {overall_rate:.3f}x"
        assert max_params_per_s < 6000, f"excessive AudioParam automation rate: {max_params_per_s}/s"
        for b, p in bucket_peaks.items():
            assert p > 0.01, f"audio went silent in 30s bucket {b}: peak={p}"
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    main()

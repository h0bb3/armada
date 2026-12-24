"""Measure full seeded battles in Chrome. Use --live for real-time playback with sound."""
import argparse
import json
from math import isfinite
from pathlib import Path
from statistics import mean
from urllib.parse import quote

from capture import launch, sync_playwright
from check import inspect
from sound_soak import MONITOR

# Kinetic / glass, organic / kinetic and glass / organic. Together they field all six weapons.
FLEET_PAIRS = ('3-0000', '3-0001', '3-0007')
PROFILES = {'desktop': (1280, 720), 'mobile': (390, 844)}

# Count the bytes actually sent to dynamic WebGL buffers (including the WebGL2
# length=0 case, which uploads the entire remaining array).
UPLOADS = """()=>{
  const gl=armada.renderer.getContext(), original=gl.bufferSubData;
  window.uploaded=0;
  gl.bufferSubData=function(target,offset,data,start=0,length=0){
    uploaded+=length?length*data.BYTES_PER_ELEMENT:data.byteLength-start*data.BYTES_PER_ELEMENT;
    return original.apply(this,arguments);
  };
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  return gl.getParameter(debug?.UNMASKED_RENDERER_WEBGL??gl.RENDERER);
}"""

PLAY = """async ([live,step,ahead])=>{
  const {stats,renderer,world,metrics,gpu}=armada, end=+document.querySelector('#seek').max;
  let frames=0, draws=0, triangles=0, scale=0, next=0;
  const samples=[], intervals=[];
  const frame=()=>new Promise(requestAnimationFrame);
  monitor.maxNodes=monitor.peak=0;
  metrics.length=gpu.length=uploaded=0;
  let prev=await frame(),last=prev,at=stats.t;
  while(true){
    if(!live)armada.frame(frames*step);
    const now=await frame();
    if(armada.world!==world||renderer.getContext().isContextLost())throw Error('Battle interrupted');
    if(stats.t!==at){at=stats.t;last=now;}
    if(now-last>10000)throw Error('Battle clock stopped');
    if(ahead&&stats.t>=end-13){armada.prepare(ahead);ahead=null;}
    intervals.push(now-prev);prev=now;
    frames++;draws+=stats.draws;triangles+=stats.triangles;scale+=stats.scale;
    if(stats.t>=next){
      samples.push({t:stats.t,scale:stats.scale,...renderer.info.memory,
                    nodes:monitor.nodes.size,voices:monitor.sources.size});
      next+=10;
    }
    if(live?stats.t>=end-1:frames*step>=end)break;
  }
  return {seed:world.seed,pair:world.fleets.map(f=>f.family),frames,draws:draws/frames,
          triangles:triangles/frames,scale:scale/frames,bytes:uploaded/frames,
          intervals,gpu:gpu.slice(),samples,peakVoices:monitor.peak,peakNodes:monitor.maxNodes,
          gainNodesCreated:monitor.gains,starts:monitor.started};
}"""


def measure(browser, args, profile, report):
    width, height = PROFILES[profile]
    mobile = profile == 'mobile'
    page = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=mobile,
                            has_touch=mobile, device_scale_factor=2 if mobile else 1)
    page.set_default_timeout(90000)
    page.add_init_script(MONITOR)
    mode = 'bench' if args.live else 'test'
    inspect(page, f'{args.url}?{mode}&seed={quote(args.seeds[0])}', report['errors'])
    script = page.locator('script[type=module]').get_attribute('src')
    assert report.setdefault('script', script) == script, 'Build changed between profiles'
    report['gpu'] = page.evaluate(UPLOADS)
    print(profile, report['gpu'], report['script'], flush=True)
    cdp = page.context.new_cdp_session(page)
    if args.live:
        page.keyboard.press('m')
        page.wait_for_function('armada.audio.status()==="running"')
    starts = gains = 0
    for index, seed in enumerate(args.seeds):
        load_ms = None
        if index:
            if args.prepare:
                # The fixed-step run may have skipped the preparation window.
                if not args.live and not page.evaluate('armada.preparation'):
                    page.evaluate('s=>armada.prepare(s)', seed)
                page.wait_for_function('armada.preparation!=="running"')
                assert page.evaluate('armada.preparation') == 'ready'
            load_ms = page.evaluate('s=>{const t=performance.now();armada.next(s);return performance.now()-t}', seed)
        load = page.evaluate('armada.load')
        if load:
            assert load['prepared'] == bool(index and args.prepare)
            print(seed, 'change ms', round(load_ms or 0), 'phases ms',
                  {key: round(ms, 1) for key, ms in load['phases'].items()},
                  'worker ms', round(load.get('workerMs') or 0),
                  'sampled peak MiB', round(load.get('peakBytes', 0)/2**20, 1), flush=True)
        ahead = args.seeds[index+1] if args.prepare and index+1<len(args.seeds) else None
        data = page.evaluate(PLAY, [args.live, args.step, ahead])
        data['profile'] = profile
        data['changeMs'] = load_ms
        data['load'] = load
        # MONITOR persists across battles. Count only the new nodes and
        # starts, including the first battle's permanent mix buses.
        starts, data['starts'] = data['starts'], data['starts'] - starts
        gains, data['gainNodesCreated'] = data['gainNodesCreated'], data['gainNodesCreated'] - gains
        data['heap'] = cdp.send('Runtime.getHeapUsage')
        cdp.send('HeapProfiler.collectGarbage')
        data['retained'] = cdp.send('Runtime.getHeapUsage')
        intervals = data['intervals']
        data['fps'] = 1000 / mean(intervals)
        data['p95'] = sorted(intervals)[int(len(intervals)*.95)]
        print(seed, {k: round(data[k], 2) for k in ('fps', 'p95', 'draws', 'triangles', 'bytes',
              'scale', 'peakVoices', 'peakNodes')}, 'retained MiB',
              round(data['retained']['usedSize']/2**20, 1), flush=True)
        report['battles'].append(data)
        args.out.write_text(json.dumps(report, indent=2)+'\n')
        assert data['seed'] == seed and data['draws'] > 0
        assert data['bytes'] > 0 and data['retained']['usedSize'] > 0
        assert not args.live or 0 < data['peakVoices'] <= 96
        assert not report['errors'], report['errors']
    page.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('--live', action='store_true')
    parser.add_argument('--prepare', action='store_true', help='time switches with the next flight plan ready')
    parser.add_argument('--step', type=float, default=.5)
    parser.add_argument('--profiles', nargs='+', choices=PROFILES, default=list(PROFILES))
    parser.add_argument('--seeds', nargs='+', default=FLEET_PAIRS)
    parser.add_argument('--out', type=Path, default=Path('review/battle-bench.json'))
    args = parser.parse_args()
    if not isfinite(args.step) or args.step <= 0:
        parser.error('--step must be finite and positive')
    args.out.parent.mkdir(exist_ok=True, parents=True)
    report = {'live': args.live, 'step': None if args.live else args.step, 'errors': [], 'battles': []}
    with sync_playwright() as pw:
        browser = launch(pw, ['--enable-precise-memory-info'])
        report['chrome'] = browser.version
        for profile in args.profiles:
            measure(browser, args, profile, report)
        browser.close()


if __name__ == '__main__':
    main()

"""Measure the director's subsystem markers in both viewports, without changing its cuts."""
import argparse
import json
from collections import Counter
from urllib.parse import quote

from capture import Path, handle, launch, sync_playwright

# Look for the actual ring on the selected subsystem. A wing or retreat label
# in the same frame is not a hit marker. Stop scanning once visibility is proven.
SAMPLE = """seed=>{
  if(armada.stats.seed!==seed)armada.next(seed,0);
  const intel=document.querySelector('#intel'),ring=intel.querySelector('circle');
  return armada.world.highlights.filter(h=>h.hit).map(h=>{
    const u=h.target;
    function frame(t){
      armada.frame(t);
      const p=h.hit.localB.clone().multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos).project(armada.eye);
      const x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2;
      const inside=Math.abs(p.x)<=1&&Math.abs(p.y)<=1&&Math.abs(p.z)<=1;
      const mode=armada.stats.mode;
      const marked=mode==='system'&&ring.checkVisibility()&&+getComputedStyle(intel).opacity>0&&
        Math.hypot(ring.getAttribute('cx')-x,ring.getAttribute('cy')-y)<1;
      return {mode,inside,marked};
    }
    const jump=h.end-1,landing=frame(jump),impact=frame(h.end),later=frame(h.end+1.5);
    function visible(start,end){
      for(let i=0;start+i/10<end;i++)if(frame(start+i/10).marked)return true;
      return false;
    }
    const after=landing.marked||impact.marked||later.marked||visible(jump,h.end+3.46);
    const any=after||visible(h.t,jump);
    return {seed,system:h.system,jump,landing,impact,later,after,any};
  });
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('seeds', nargs='*', default=[f'4-{i:04d}' for i in range(32)])
    args = parser.parse_args()
    report = {}
    with sync_playwright() as pw:
        browser = launch(pw)
        for width, height in [(1440, 900), (390, 844)]:
            p = browser.new_page(viewport={'width': width, 'height': height},
                                 is_mobile=width == 390, has_touch=width == 390)
            handle(p)
            p.goto(args.url + '?test&t=0&seed=' + quote(args.seeds[0]))
            p.wait_for_function('!!window.armada', timeout=60000)
            hits = report[width] = []
            for seed in args.seeds:
                rows = p.evaluate(SAMPLE, seed)
                hits.extend(rows)
                print(width, seed, len(rows), 'hits, unmarked on arrival',
                      [round(r['jump'], 3) for r in rows if not r['landing']['marked']], flush=True)
            print(width, len(hits), 'hits in', len(args.seeds), 'battles,',
                  sum(round(h['jump'], 1) < h['jump'] for h in hits), 'shared times rounded down')
            for key in ('landing', 'impact', 'later'):
                missing = [h[key] for h in hits if not h[key]['marked']]
                print(key, len(missing), 'missing,', sum(not m['inside'] for m in missing),
                      'outside frame, by shot', dict(Counter(m['mode'] for m in missing)))
            print('Never marked from jump', sum(not h['after'] for h in hits),
                  'from launch', sum(not h['any'] for h in hits), flush=True)
            assert p.locator('#error').is_hidden()
            p.close()
        browser.close()
    Path('review').mkdir(exist_ok=True)
    Path('review/hit-check.json').write_text(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()

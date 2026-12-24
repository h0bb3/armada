"""Look for hulls in the lens during the last two shots.
With --line also while ships of the line fall.

Every .1 s from just before the flagship falls until the winner leaves, on a
desktop and a phone screen. Twelve battles take about a minute.
"""
import argparse

from capture import launch, sync_playwright

SEARCH = """line=>{
  const w=armada.world,fallen=w.kills.find(u=>u.rank===4),V=fallen.pos.constructor,hits={};
  const add=(name,t)=>(hits[name]??=[]).push(+t.toFixed(1));
  const times=[];
  for(let t=fallen.die-2.5;t<Math.min(w.end-1,fallen.die+12);t+=.1)times.push(t);
  if(line)for(const u of w.kills)if(u.rank===3&&!u.breakup.core)for(let a=.1;a<4.7;a+=.1)if(u.die+a<fallen.die-2.5)times.push(u.die+a);
  for(const t of times){
    armada.frame(t);
    const eye=new V(...armada.stats.camera);
    for(const u of w.kills)if(t>u.die&&u.breakup&&!u.breakup.core)for(const g of u.breakup.parts){
      const r=g.radius*u.length;
      if(g.dead||r<1.5)continue;
      const at=g.center.clone().applyQuaternion(g.q).add(g.offset).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
      if(at.distanceTo(eye)<r*.8+1)add('wreck '+u.id,t);
    }
    for(const u of w.ships)if(t<u.die&&t<u.depart&&eye.distanceTo(u.pos)<u.length*.45)add('ship '+u.id,t);
  }
  return hits;
}"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('--line', action='store_true')
    parser.add_argument('seeds', nargs='*', default=[f'5-{i:04d}' for i in range(12)])
    args = parser.parse_args()
    bad = []
    with sync_playwright() as pw:
        browser = launch(pw)
        for seed in args.seeds:
            for width, height in ((1440, 900), (390, 844)):
                page = browser.new_page(viewport={'width': width, 'height': height})
                page.set_default_timeout(90000)
                page.goto(f'{args.url}?test&seed={seed}')
                page.wait_for_function('!!window.armada', timeout=60000)
                hits = page.evaluate(SEARCH, args.line)
                print(seed, width, hits or 'clear', flush=True)
                if hits:
                    bad.append((seed, width, hits))
                page.close()
        browser.close()
    assert not bad, bad


if __name__ == '__main__':
    main()

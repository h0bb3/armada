"""Stills of the three strategic prototypes, and a short play of each.
   uv run --with playwright python tools/strat_shots.py ADDRESS OUT [a b c] [390x844]"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from capture import launch, sync_playwright
url, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
args = sys.argv[3:]; plans = [a for a in args if a in 'abc'] or list('abc'); sizes = [a for a in args if 'x' in a] or ['390x844']
TAPS = {'a': ['.sys.open', '.sys.ours[data-i="1"]', '.sys.cap'], 'b': ['.star2.open:not(.side)', '.here'], 'c': ['.hex.ours[data-i="1"]', '.hex.open[data-i="3"]', '.hex.core']}
def one(job):
    plan, size = job; w, h = map(int, size.split('x')); errors = []
    with sync_playwright() as pw:
        b = launch(pw); p = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=w < 900, is_mobile=w < 900).new_page()
        p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        p.goto(f'{url}?strat={plan}'); p.wait_for_selector('#map.strat .next', timeout=30000); p.wait_for_timeout(6000)
        shot = lambda n: p.screenshot(path=out/f'{plan}-{size}-{n}.png')
        shot(0)
        over = p.evaluate('''()=>[...document.querySelectorAll('#map button,#map .choice *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)}).map(e=>e.className+' '+e.textContent.slice(0,30))''')
        if over: errors.append('outside: '+'; '.join(over))
        for i, s in enumerate(TAPS[plan]):
            p.locator(s).first.click(timeout=4000); p.wait_for_timeout(1300); shot(i+1)
        b.close()
    return plan, size, errors
with ThreadPoolExecutor(6) as ex:
    for r in ex.map(one, [(p, s) for p in plans for s in sizes]): print(r)

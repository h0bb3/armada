"""Plays some turns of each strategic prototype in the browser, with real battles.
   uv run --with playwright python tools/strat_play.py ADDRESS OUT [a b c] [turns]"""
import sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from capture import launch, sync_playwright
url, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
plans = [a for a in sys.argv[3:] if a in 'abc'] or list('abc'); turns = int(next((a for a in sys.argv[3:] if a.isdigit()), 4))
ORDER = {'a': ['.sys.hit', '.sys.open', '.sys.ours'], 'b': ['.star2.open.side', '.star2.open', '.here'], 'c': ['.hex.open[data-i="3"]', '.hex.open[data-i="6"]', '.hex.open']}
def one(plan):
    log = []; t0 = time.time()
    with sync_playwright() as pw:
        b = launch(pw); p = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1, has_touch=True, is_mobile=True).new_page()
        p.on('pageerror', lambda e: log.append('ERROR '+str(e))); p.on('console', lambda m: log.append('CONSOLE '+m.text) if m.type == 'error' else None)
        p.goto(f'{url}?strat={plan}'); p.wait_for_selector('#map.strat footer', timeout=30000)
        shots = iter(range(99)); shot = lambda n: p.screenshot(path=out/f'{plan}{next(shots):02d}-{n}.png')
        seen = lambda s: p.locator(s).first.is_visible() if p.locator(s).count() else False
        done = 0
        for _ in range(turns*14):
            p.wait_for_timeout(700)
            if seen('#map .over'): shot('over'); log.append(p.locator('#map .over h1').inner_text()); break
            if seen('#map.strat footer'):
                if done >= turns: break
                shot('map')
                if done == 1 and 'reloaded' not in log: log.append('reloaded'); p.reload(); p.wait_for_selector('#map.strat footer', timeout=30000); continue
                if seen('#map .quick') and done % 2: p.locator('#map .quick').click(); done += 1; continue
                if seen('#map .mendnow'): p.locator('#map .mendnow').click(); p.wait_for_timeout(300)
                if plan != 'c' or not seen('#map .quick'):
                    for s in ORDER[plan]:
                        if seen('#map '+s) and not seen('#map .stay'): p.locator('#map '+s).first.click(); break
                p.wait_for_timeout(900); shot('choice')
                log.append(p.locator('#map .choice').inner_text().replace('\n', ' | ')[:230]); p.locator('#map .next').click(); done += 1; continue
            if seen('#hud:not([hidden]) #skip') and p.evaluate('!!fleetGame.live&&!fleetGame.live.done'):
                p.wait_for_timeout(1500)
                if done == 1: shot('battle')
                p.evaluate('fleetGame.skip()'); p.wait_for_timeout(2500); p.evaluate('fleetGame.live&&!fleetGame.live.done&&fleetGame.skip()'); continue
            if seen('#result.gifts .card'): p.locator('#result.gifts .card').first.click(); p.wait_for_timeout(500); continue
            if seen('#result.visit'):
                shot('visit'); q = p.locator('#result .mendall:not([disabled]), #result .deals button:not([disabled]), #result .next').first; p.wait_for_timeout(400); q.click(); continue
            if seen('#result .next'):
                shot('result'); p.wait_for_timeout(500)
                try: p.locator('#result .next').click(timeout=1500)
                except Exception: pass
        shot('end'); b.close()
    return plan, round(time.time()-t0), log
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(one, plans): print(r[0], r[1], 's'); [print('   ', x) for x in r[2]]

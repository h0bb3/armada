"""Sectors: hours away are nights, also when the map was left open. The usual game keeps its own save."""
import sys
from capture import launch, sync_playwright
url = sys.argv[1]
with sync_playwright() as pw:
    b = launch(pw); p = b.new_page(viewport={'width': 390, 'height': 844}); p.clock.install()
    errors = []; p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(f'{url}?strat=c'); p.clock.run_for(3000); p.wait_for_selector('#map.strat footer')
    assert 'Day 1' in p.inner_text('#map h2')
    hide = lambda v: p.evaluate("v=>{Object.defineProperty(document,'hidden',{value:v,configurable:true});document.dispatchEvent(new Event('visibilitychange'));}", v)
    hide(True); p.clock.set_system_time(p.evaluate('Date.now()')/1000+3.2*3600); hide(False); p.clock.run_for(1500)
    text = p.inner_text('#map'); assert 'while you were away' in text and 'Day 1' not in text, text
    keys = p.evaluate('Object.keys(localStorage)'); assert not any(k.startswith('armada-fleet') and 'strat' not in k for k in keys), keys
    p.goto(url); p.clock.run_for(3000); assert not p.locator('#map.strat').count()
    assert not errors, errors; print('ok', keys); b.close()

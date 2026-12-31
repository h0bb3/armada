"""The gas and the stars of every sector (systems.js) as a picture for the fleet screen and the map. The living sky fades in over it, with the same view, and its worlds with it.

uv run --with playwright --with pillow python tools/skies.py URL OUT
"""
import io, sys
from capture import launch, sync_playwright, handle
from PIL import Image

url, out = sys.argv[1:]
EMPTY = """async seed=>{const b=fleetGame.backdrop;b.set({seed,spot:6,lap:0});while(!b.shown.startsWith(seed+',6'))await new Promise(f=>setTimeout(f,50));
const {h,uniforms:u}=b.sky;h.moons.length=0;for(const m of u.moons.value)m.set(0,0,0,0);u.near.value.size=u.other.value.size=1e-7;u.cometLight.value=0;u.beat.value=0;b.time=0}"""

with sync_playwright() as pw:
    b = launch(pw); p = b.new_page(viewport={'width': 508, 'height': 1100}); handle(p)
    p.goto(url+'?play'); p.wait_for_function('window.fleetGame?.backdrop', timeout=30000)
    p.add_style_tag(content='#fleet>:not(#backdrop){visibility:hidden!important}#backdrop canvas{transition:none!important;opacity:1!important}')
    for i, seed in enumerate(['shallows2', 'ember1', 'jade', 'violet3', 'pale3', 'blacksun', 'amber7', 'rose8', 'iron9', 'throne10']):
        p.evaluate(EMPTY, seed); p.wait_for_timeout(80); p.evaluate('fleetGame.backdrop.time=0')
        Image.open(io.BytesIO(p.screenshot())).convert('RGB').save(f'{out}/sky{i+1}.webp', quality=74, method=6)
    b.close()

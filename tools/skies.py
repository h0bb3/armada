"""The sky of every sector in career.js as a picture for the fleet screen and the map.

uv run --with playwright --with pillow python tools/skies.py URL OUT
"""
import io, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from capture import launch, sync_playwright, handle
from PIL import Image

LOOK = [(.12, -.12), (.2, -.12), (.62, -.05), (.12, -.1), (.3, .02), (.3, -.05)]
START = """()=>{const g=fleetGame.state;g.sound=false;g.battle=g.best=1;g.seen.map=9;g.front[1]={id:g.cards[0].id,modules:[]};fleetGame.state=g;fleetGame.attack()}"""
SHOW = """async([sky,look])=>{const th=fleetGame.theatre,r=fleetGame.live.record;r.fleets[1].sky=sky;await th.load(r,()=>{},'5-0021');th.hold(true);
th.pin=eye=>{for(const o of [...th.world.ships,...th.world.fighters])o.pos.y=9e4;const V=eye.position.constructor;eye.position.set(0,0,0);eye.up.set(0,1,0);eye.lookAt(new V(look[0],look[1],-1));eye.fov=78;eye.updateProjectionMatrix()};
th.scene.traverse(o=>{if((o.isMesh||o.isPoints||o.isLine)&&o.renderOrder>-9999)o.layers.disableAll()});th.show(2)}"""

url, out = sys.argv[1:]
skies = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', "import {sectors} from './src/fleet/career.js';console.log(JSON.stringify(sectors.map(s=>s.sky)))"]))


def take(jobs):
    with sync_playwright() as pw:
        b = launch(pw); p = b.new_page(viewport={'width': 1000, 'height': 1300}); handle(p)
        p.goto(url); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(START)
        p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.1', timeout=60000)
        p.add_style_tag(content='#hud,#jump,#toast,#news,#tags,#result{display:none!important}')
        for i, sky in jobs:
            p.evaluate(SHOW, [sky, LOOK[i]]); p.wait_for_timeout(150)
            Image.open(io.BytesIO(p.screenshot())).convert('RGB').save(f'{out}/sky{i+1}.webp', quality=72, method=6)
        b.close()


jobs = list(enumerate(skies))
with ThreadPoolExecutor(3) as ex:
    list(ex.map(take, [jobs[i::3] for i in range(3)]))

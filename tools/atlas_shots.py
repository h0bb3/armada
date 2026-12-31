"""Pictures of the map of a sector and what a tap on it says.
   uv run --with playwright python tools/atlas_shots.py <address> [WxH ...]"""
import sys
from capture import launch, sync_playwright
URL = sys.argv[1]; SIZES = [tuple(map(int, x.split('x'))) for x in sys.argv[2:]] or [(390, 844)]
# A fleet for the sector i, on a map of the size of tier, with n systems taken.
MAKE = """([i,tier,take])=>{const {M,R}=fleetGame,g=R.fresh(),n=i*7+(i?0:1),l=1+Math.floor(n/6);Object.assign(g,{battle:n,best:n,maps:tier,xp:120*n,scrap:60});g.flag.level=l;g.seen={hold:1,upgrade:1,shop:1,install:1,map:2};
for(const k of ['cruiser','cruiser','destroyer',...(i>1?['battleship','fighters','medic']:[])])R.give(g,k,l);R.deal(g);
const m=M.realm(g);for(let k=0;k<take;k++){const o=M.open(m).filter(x=>m.cells[x].kind!=='boss');const x=o[k*7%o.length],c=m.cells[x];c.own=true;delete c.guard;c.used=true;m.at=x}
if(take>3){m.calm=-1;M.wait(g)}fleetGame.state=g;fleetGame.map()}"""
OUT = """()=>[...document.querySelectorAll('#map button,#map .choice p,#map .choice b,#map .plan p')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.field')&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)}).map(e=>e.className+e.textContent)"""
with sync_playwright() as pw:
    b = launch(pw)
    for w, h in SIZES:
        errors = []
        c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if w < 800 else 1, has_touch=w < 900, is_mobile=w < 900); p = c.new_page()
        p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        p.goto(URL+'?play'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
        for i, tier, take in [(0, 0, 1), (1, 1, 5), (2, 2, 4), (4, 4, 7), (5, 5, 9)]:
            p.evaluate(MAKE, [i, tier, take]); p.wait_for_timeout(1500); n = f'{w}-{i}'
            t = p.evaluate("()=>{const e=[...document.querySelectorAll('.hex.open.held .chance')];return e.map(x=>x.textContent)}")
            p.screenshot(path=f'review/atlas-{n}.png'); wrong = p.evaluate(OUT)
            for q, name in [('.hex.open.held:not(.boss)', 'foe'), ('.hex.raided', 'raid'), ('.hex.ours:not(.raided):not(.home)', 'own'), ('.hex.far:not(.boss)', 'far')]:
                l = p.locator(q)
                if not l.count(): continue
                l.first.scroll_into_view_if_needed(); l.first.click(position={'x': l.first.bounding_box()['width']/2, 'y': 30}); p.wait_for_timeout(500); p.screenshot(path=f'review/atlas-{n}-{name}.png'); wrong += p.evaluate(OUT)
            print(w, h, i, t, 'outside:', wrong)
        print('errors', errors); c.close()
    b.close()

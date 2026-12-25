"""Pictures of the map of a sector and what a tap on it says.
   uv run --with playwright python tools/atlas_shots.py <address> [WxH ...]"""
import sys
from capture import launch, sync_playwright
URL = sys.argv[1]; SIZES = [tuple(map(int, x.split('x'))) for x in sys.argv[2:]] or [(390, 844)]
# A fleet for the sector i, on a map of the size of tier, with n systems taken.
MAKE = """([i,tier,take])=>{const g=fleetGame.state,M=fleetGame.M,add=(kind,level=1)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
delete g.map;delete g.posts;delete g.post;delete g.gifts;g.cards=[];const n=i*7+(i?0:1),l=1+Math.floor(n/6);Object.assign(g,{battle:n,best:n,maps:tier,xp:120*n,scrap:60,flag:{level:l,modules:[add('shield',l)]}});g.seen={hold:1,upgrade:1,repair:1,install:1};
g.front=[null,{id:add('cruiser',l),modules:[add('armour',l)]},{id:add('cruiser',l),modules:[add('rail',l)]},null];g.back=[null,{id:add('destroyer',l),modules:[]},null];g.wings=[null,null];if(i>1){g.back[0]={id:add('battleship',l),modules:[]};for(const k of ['cruiser','cruiser','destroyer','fighters','rail'])add(k,l)}
fleetGame.home();const m=M.realm(g);for(let k=0;k<take;k++){const o=M.open(m).filter(x=>m.cells[x].kind!=='boss');const x=o[k*7%o.length],c=m.cells[x];c.own=true;delete c.guard;c.used=true;m.at[0]=x}
if(take>3){m.due=true;m.calm=-1}fleetGame.state=g;fleetGame.map()}"""
OUT = """()=>[...document.querySelectorAll('#map button,#map .choice p,#map .choice b,#map .plan p')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.field')&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)}).map(e=>e.className+e.textContent)"""
with sync_playwright() as pw:
    b = launch(pw)
    for w, h in SIZES:
        errors = []
        c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if w < 800 else 1, has_touch=w < 900, is_mobile=w < 900); p = c.new_page()
        p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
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

"""The freighter of every fleet style on a phone, in battle and close up, beside the warships of its fleet.

uv run --with playwright --with pillow python tools/freighters.py URL OUT [0,1,2] [--seed 7,8] [--views game,close,pair,ships] [--size 411x923]
Writes OUT/<style>-<seed>-<view>.png. The seed is also the place on the map, which says how the ship is loaded. game: as the battle shows it. close: from the bow, the stern, the side and above. pair: both transports.
"""
import argparse, io
from pathlib import Path
from PIL import Image
from capture import launch, sync_playwright, handle

a = argparse.ArgumentParser(); a.add_argument('url'); a.add_argument('out'); a.add_argument('styles', nargs='?', default='0,1,2'); a.add_argument('--seed', default='7'); a.add_argument('--views', default='game,close,ships'); a.add_argument('--size', default='411x923'); a = a.parse_args()
w, h = map(int, a.size.split('x')); out = Path(a.out); out.mkdir(parents=True, exist_ok=True); views = a.views.split(',')
LUCK = "{let s=%d;Math.random=()=>{s=(s*1103515245+12345)%%2147483648;return s/2147483648}}"
# A style of theirs: a sector and a fleet in it that has it (foes in cards.js).
FLEETS = {'0': (1, 0, 'escort'), '1': (0, 3, 'hunt'), '2': (3, 5, 'hunt')}
BATTLE = """([pic,of,task,seed])=>{const stage=fleetGame.theatre,load=stage.load;stage.load=(record,step,own,single)=>load(record,step,own??(single?own:"5-"+seed),single);
  const {M,R}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null,extra:30});for(const k of ['over','map','spent','fight'])delete g[k];g.seen={...g.seen,escort:1,hunt:1};for(const c of [g.flag,...g.cards]){c.level=6;delete c.hurt;}fleetGame.state=g;
  const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];c.kind='fight';c.n=9;delete c.ground;c.guard={n:9,kind:'fight',of,pic,place:seed%24,task,level:3};
  const q=fleetGame.state;M.aim(q,i);R.deal(q);R.auto(q);fleetGame.state=q;fleetGame.attack()}"""
PIN = """([x,y,z,fov,t,rank])=>{const s=fleetGame.theatre,w=s.world,u=rank<0?w.fleets[1].ships.filter(u=>u.medic==='freighter')[-1-rank]:rank?w.fleets[w.cargo.f.side].ships.find(u=>u.rank===rank&&!u.medic):w.cargo;if(!u)return false;const V=u.pos.constructor;
  s.pin=eye=>{eye.position.copy(new V(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos));eye.up.set(0,1,0).applyQuaternion(u.rot);eye.lookAt(u.pos);eye.fov=fov;eye.updateProjectionMatrix();};s.show(t);return true}"""
CLOSE = [(.95, .42, .95, 46), (-1.05, .38, -.8, 46), (.05, .12, 1.3, 44), (.02, 1.3, .02, 46)]
with sync_playwright() as pw:
    b = launch(pw)
    try:
        for style in a.styles.split(','):
            for seed in map(int, a.seed.split(',')):
                pic, of, task = FLEETS[style]; p = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=True, is_mobile=True); handle(p); p.add_init_script(LUCK % seed)
                p.goto(a.url+'?play'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(BATTLE.replace('{', '{'+LUCK % seed+';', 1), [pic, of, task, seed])
                p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000); p.evaluate('fleetGame.theatre.hold(true)')
                assert p.evaluate('fleetGame.theatre.world.cargo.f.family') == int(style), style
                if 'game' in views:
                    for name, t in (('comes', 4.6), ('field', 9)): p.evaluate('t=>fleetGame.theatre.show(t)', t); p.screenshot(path=str(out/f'{style}-{seed}-{name}.png'))
                p.add_style_tag(content='#hud{opacity:0!important}'); p.set_viewport_size({'width': 640, 'height': 400})
                def sheet(name, shots):
                    got = [Image.open(io.BytesIO(p.screenshot())).convert('RGB').resize((640, 400), Image.LANCZOS) for v in shots if p.evaluate(PIN, v)]
                    page = Image.new('RGB', (1280, 400*((len(got)+1)//2)))
                    for i, g in enumerate(got): page.paste(g, (640*(i % 2), 400*(i//2)))
                    page.save(out/f'{style}-{seed}-{name}.png')
                if 'close' in views: sheet('close', [[*v, 6, 0] for v in CLOSE])
                # Both transports of a battle beside each other: no two are loaded alike.
                if 'pair' in views and task == 'hunt': sheet('pair', [[*v, 23, nr] for v in ((.95, .42, .95, 40), (.02, 1.3, .02, 42)) for nr in (-1, -2)])
                if 'ships' in views: sheet('ships', [[*CLOSE[0], 6, r] for r in (1, 2, 3, 4)])
                p.close()
    finally: b.close()

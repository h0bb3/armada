"""Damaged ships on a phone: how every ship of a battle and every ship of the interface looks with so much of its hull left.

uv run --with playwright --with pillow python tools/wounds.py URL OUT [--left 100,80,60,40,20] [--views follow,near,line,board] [--foes 1,2] [--size 411x923] [--ships own,foe]
follow: a ship as the game follows it, with the panel. near: every class close up. line: the whole battle. hole: the holes of a ship from close by. board: the ships of the interface.
Writes OUT/<view>-<name>.png, one picture for each ship with the levels beside each other.
"""
import argparse, io
from pathlib import Path
from PIL import Image
from capture import launch, sync_playwright, handle

a = argparse.ArgumentParser(); a.add_argument('url'); a.add_argument('out'); a.add_argument('--left', default='100,80,60,40,20'); a.add_argument('--views', default='follow,near,line,board'); a.add_argument('--foes', default='1,2'); a.add_argument('--size', default='411x923'); a.add_argument('--ships', default='own,foe'); a.add_argument('--kinds', default=''); a.add_argument('--time', type=float, default=14); a = a.parse_args()
w, h = map(int, a.size.split('x')); out = Path(a.out); out.mkdir(parents=True, exist_ok=True); views = a.views.split(','); left = [int(x) for x in a.left.split(',')]
LUCK = "{let s=7;Math.random=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648}}"
FLEETS = {'1': (0, 3), '2': (3, 5)}
# One of every class on our side.
BATTLE = """([pic,of])=>{const stage=fleetGame.theatre,load=stage.load;stage.load=(record,step,own,single)=>load(record,step,own??(single?own:"5-7"),single);
  const {M,R}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null,extra:60});for(const k of ['over','map','spent','fight'])delete g[k];
  const add=kind=>{R.give(g,kind,6);return g.cards.at(-1).id};g.cards=g.cards.filter(c=>!c.modules);g.front=[null,null,null,null];g.back=[null,null,null];g.wings=g.wings.map(()=>null);for(const k of ['hand','pile','rest','was'])if(g[k])g[k]=[];delete g.was;g.flag.level=6;const ids=['battleship','cruiser','destroyer','carrier','medic','destroyer'].map(add);
  fleetGame.state=g;const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];c.kind='fight';c.n=9;delete c.ground;c.guard={n:9,kind:'fight',of,pic,place:3,level:5};
  const q=fleetGame.state;M.aim(q,i);R.deal(q);q.hand=[...ids];q.front=[null,null,null,null];q.back=[null,null,null];[['front',1],['front',0],['front',3],['front',2],['back',1],['back',2]].forEach(([r,i],n)=>R.place(q,ids[n],r,i));fleetGame.state=q;fleetGame.attack()}"""
# So much hull left, for all ships and at any time.
HURT = "([left,all])=>{for(const u of fleetGame.theatre.world.ships){if(all)u.die=1e6;u.wears=[[0,1-left],[999,1-left]];u.blown=[]}}"
# The panel would say what the ship has left in the battle itself.
METER = "l=>{document.querySelector('#meter')?.remove();document.head.insertAdjacentHTML('beforeend',`<style id=meter>#focus .hu{--v:${l/100}!important}#focus .care{visibility:hidden}</style>`);const b=document.querySelector('#focus .hu b');if(b)b.textContent=l+'%'}"
PIN = """([side,nr,x,y,z,fov,t])=>{const s=fleetGame.theatre,u=s.world.fleets[side].ships[nr],V=u.pos.constructor;s.pin=eye=>{const k=Math.max(1,.62/eye.aspect);eye.position.copy(new V(x*k,y*k,z*k).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos));eye.up.set(0,1,0).applyQuaternion(u.rot);eye.lookAt(u.pos);eye.fov=fov;eye.updateProjectionMatrix()};s.show(t)}"""
HOLE = """([side,nr,i,t])=>{const s=fleetGame.theatre,u=s.world.fleets[side].ships[nr],V=u.pos.constructor;s.show(t);const h=u.model.sites[u.dent%4][i];s.pin=eye=>{const to=(v,k)=>v.multiplyScalar(k).applyQuaternion(u.rot);const at=to(h.p.clone(),u.length).add(u.pos);eye.position.copy(at).add(to(h.n.clone().add(new V(-.45,.25,.3)).normalize(),u.length*.2));eye.up.set(0,1,.01).applyQuaternion(u.rot);eye.lookAt(at);eye.fov=46;eye.updateProjectionMatrix()};s.show(t)}"""
def row(shots, name, size):
    got = [Image.open(io.BytesIO(s)).convert('RGB').resize(size, Image.LANCZOS) for s in shots]; page = Image.new('RGB', (size[0]*len(got)+4*(len(got)-1), size[1]), (70, 80, 100))
    for i, g in enumerate(got): page.paste(g, ((size[0]+4)*i, 0))
    page.save(out/f'{name}.png')
with sync_playwright() as pw:
    b = launch(pw)
    try:
        for foe in a.foes.split(','):
            p = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=True, is_mobile=True); handle(p); p.add_init_script(LUCK)
            p.goto(a.url+'?play'); p.wait_for_function('window.fleetGame?.theatre&&fleetGame.dock', timeout=60000)
            if 'board' in views and foe == a.foes[0]:
                for family in (0, 1, 2):
                    for view in ('top', 'card'):
                        p.evaluate("""([family,view,left])=>{document.querySelector('#wounds')?.remove();const kinds=['flagship','battleship','carrier','cruiser','medic','destroyer','freighter'],lights=['#86c5f5','#ff9d5c','#c79bff'];const e=document.createElement('div');e.id='wounds';
                          e.style.cssText=`position:fixed;inset:0;z-index:99;background:#0b1224;display:grid;grid-template-columns:repeat(${left.length},1fr);gap:2px;align-content:start`;
                          e.innerHTML=kinds.map((k,n)=>left.map((l,i)=>`<canvas class="vessel" style="width:78px;height:112px;object-fit:contain" width="100" height="144" data-kind="${k}" data-side="${family?1:0}" data-family="${family}" data-light="${lights[family]}" data-hurt="${l<0?'lost':1-l/100}" data-nr="${n%4}" data-refit="0" data-view="${view}"></canvas>`).join('')).join('');document.querySelector('#fleet').append(e)}""", [family, view, left])
                        p.wait_for_function("[...document.querySelectorAll('#wounds .vessel')].every(e=>e.dataset.on)", timeout=90000); p.wait_for_timeout(200); p.screenshot(path=str(out/f'board-{family}-{view}.png'))
                p.evaluate("document.querySelector('#wounds').remove()")
            if not set(views) & {'follow', 'near', 'line', 'hole'}: p.close(); continue
            p.evaluate(BATTLE.replace('{', '{'+LUCK+';', 1), FLEETS[foe]); p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000); p.evaluate('fleetGame.theatre.hold(true)')
            ships = p.evaluate("fleetGame.theatre.world.fleets.map(f=>f.ships.map(u=>u.unit.kind))")
            shot = lambda clip=None: p.screenshot(clip=clip) if clip else p.screenshot()
            if 'line' in views:
                got = []
                for l in left: p.evaluate(HURT, [l/100, False]); p.evaluate('t=>{fleetGame.theatre.pin=null;fleetGame.theatre.show(t)}', a.time); got.append(shot())
                row(got, f'line-{foe}', (w, h))
            if 'follow' in views and foe == a.foes[0]:
                got = []
                for l in left:
                    p.evaluate(HURT, [l/100, False]); p.evaluate("t=>{const s=fleetGame.theatre;s.pin=null;s.show(t);s.pilot.focus(s.world.fleets[0].ships.find(u=>u.unit.kind==='battleship'));for(let i=0;i<40;i++)s.show(t+i*.02)}", a.time); p.wait_for_timeout(500); p.evaluate(METER, l); p.wait_for_timeout(400); got.append(shot()); p.evaluate('fleetGame.theatre.fly(false)')
                row(got, 'follow-battleship', (w, h))
            if 'hole' in views:
                p.add_style_tag(content='#hud{opacity:0!important}'); p.set_viewport_size({'width': 800, 'height': 700}); p.evaluate(HURT, [left[-1]/100, True])
                for side, name in ((0, 'own'), (1, 'foe')):
                    for nr, kind in enumerate(ships[side]):
                        if name in a.ships.split(',') and kind not in ships[side][:nr] and (not a.kinds or kind in a.kinds.split(',')) and (side or foe == a.foes[0]):
                            got = []
                            for i in range(6): p.evaluate(HOLE, [side, nr, i, a.time+i*.4]); got.append(shot())
                            row(got, f'hole-{foe if side else 0}-{kind}', (400, 350))
                p.set_viewport_size({'width': w, 'height': h})
            if 'near' in views:
                p.add_style_tag(content='#hud{opacity:0!important}'); p.set_viewport_size({'width': 1200, 'height': 1000})
                for side, name in ((0, 'own'), (1, 'foe')):
                    if name not in a.ships.split(',') or side == 0 and foe != a.foes[0]: continue
                    for nr, kind in enumerate(ships[side]):
                        if kind in ships[side][:nr] or a.kinds and kind not in a.kinds.split(','): continue
                        for angle, v in (('aft', (-.8, .62, -.72, 46)), ('bow', (.85, .5, .8, 46))):
                            got = []
                            for l in left: p.evaluate(HURT, [l/100, True]); p.evaluate(PIN, [side, nr, *v, a.time]); got.append(shot())
                            row(got, f'near-{foe if side else 0}-{kind}-{angle}', (600, 500))
                p.set_viewport_size({'width': w, 'height': h})
            p.close()
    finally: b.close()

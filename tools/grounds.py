"""What the ground of a battle looks like on a phone: the same battle on each ground, at the same times.

uv run --with playwright python tools/grounds.py URL OUT [belt,narrow] [5,12,20] [--film 8,14] [--size 412x870] [--seed 7]
--film writes the seconds from and to as an mp4 (needs ffmpeg).
"""
import argparse, shutil, subprocess, tempfile
from pathlib import Path
from capture import launch, sync_playwright, handle

LUCK = "{let s=%d;Math.random=()=>{s=(s*1103515245+12345)%%2147483648;return s/2147483648}}"
BATTLE = """([ground,seed])=>{const stage=fleetGame.theatre,load=stage.load;stage.load=(record,step,own,single)=>load(record,step,own??(single?own:"5-"+seed),single);
  const {M,R}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null,extra:30});for(const k of ['over','map','spent','fight'])delete g[k];for(const c of [g.flag,...g.cards]){c.level=6;delete c.hurt;}fleetGame.state=g;
  const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];c.kind='fight';c.n=9;c.ground=ground;c.guard={n:9,kind:'fight',of:1,pic:m.pic,place:1,ground};
  const q=fleetGame.state;M.aim(q,i);R.deal(q);R.auto(q);fleetGame.state=q;fleetGame.attack()}"""


def start(p, url, ground, seed, manual=False):
    p.add_init_script(LUCK % seed)
    p.goto(url+'?play')
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    if manual:
        # Keep the resolution fixed, and stay in the battle even at its last frame.
        p.evaluate('()=>{fleetGame.theatre.play=()=>{window.loadedGround=true}}')
    p.evaluate(BATTLE.replace('{', '{'+LUCK % seed+';', 1), [ground, seed])
    if manual:
        p.wait_for_function('window.loadedGround', timeout=90000)
    else:
        p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000)
        p.evaluate('fleetGame.theatre.hold(true)')
    assert p.evaluate('fleetGame.theatre.world.ground?.key??""') == ground, ground


if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('url'); a.add_argument('out'); a.add_argument('grounds', nargs='?', default='belt,narrow,mines,nebula,dust,heat,storm,well'); a.add_argument('times', nargs='?', default='5,12,20')
    a.add_argument('--film'); a.add_argument('--seed', type=int, default=7); a.add_argument('--size', default='412x870'); a.add_argument('--fps', type=int, default=30); a.add_argument('--hud', action='store_true'); a = a.parse_args()
    w, h = map(int, a.size.split('x')); out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        b = launch(pw)
        try:
            for ground in a.grounds.split(','):
                p = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=min(w, h) < 600, is_mobile=min(w, h) < 600)
                handle(p)
                start(p, a.url, ground, a.seed)
                if not a.hud: p.add_style_tag(content='#hud{opacity:0!important}')
                for t in map(float, a.times.split(',')): p.evaluate('t=>fleetGame.theatre.show(t)', t); p.screenshot(path=str(out/f'{ground}-{t:g}.png'))
                if a.film:
                    t, end = map(float, a.film.split(',')); tmp = Path(tempfile.mkdtemp()); n = 0
                    while t < end: p.evaluate('t=>fleetGame.theatre.show(t)', t); p.screenshot(path=str(tmp/f'{n:04}.jpg'), quality=92, type='jpeg'); n += 1; t += 1/a.fps
                    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', str(a.fps), '-i', str(tmp/'%04d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', str(out/f'{ground}.mp4')], check=True); shutil.rmtree(tmp)
                p.close()
        finally: b.close()

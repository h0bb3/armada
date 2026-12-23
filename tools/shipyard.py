"""Contact sheet of every hull: python tools/shipyard.py OUT.png [seed] [time] [url].

One row per fleet, escorts to carrier, seen from the bow quarter and from
the stern. The camera is pinned to the ship, everything else stays.
"""
import io, json, sys
from capture import launch, sync_playwright
from PIL import Image

VIEW = """([side,rank,view,t])=>{
  const w=armada.world,f=w.fleets[side],V=w.ships[0].pos.constructor;
  const u=f.ships.find(u=>u.rank===rank&&u.arrive<t-1&&u.die>t);
  if(!u)return false;
  const [x,y,z,fov]=view;
  armada.pin((eye)=>{
    eye.position.copy(new V(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos));
    eye.up.set(0,1,0).applyQuaternion(u.rot);eye.lookAt(u.pos);eye.fov=fov;eye.updateProjectionMatrix();
  });
  armada.frame(t);return true;
}"""
VIEWS = [(.72, .34, .8, 48), (-.95, .3, -.55, 46)]


def main():
    out, seed = sys.argv[1], (sys.argv[2:] or ['vesper'])[0]
    t = float((sys.argv[3:] or [9])[0])
    url = (sys.argv[4:] or ['http://127.0.0.1:8765/'])[0]
    size = (640, 360)
    sheet = Image.new('RGB', (size[0]*4, size[1]*4))
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': size[0], 'height': size[1]}, device_scale_factor=1.5)
        page.on('pageerror', lambda e: print('ERROR', e, flush=True))
        page.on('console', lambda m: print(m.text[:900], flush=True) if m.type == 'error' else None)
        page.goto(f'{url}?test&seed={seed}')
        page.wait_for_function('!!window.armada', timeout=30000)
        page.add_style_tag(content='#hud,#toast,#splash{display:none!important}')
        for side in (0, 1):
            for i, rank in enumerate((1, 2, 3, 4)):
                for j, view in enumerate(VIEWS):
                    if page.evaluate(VIEW, [side, rank, view, t]):
                        shot = Image.open(io.BytesIO(page.screenshot(type='jpeg', quality=95))).convert('RGB').resize(size, Image.LANCZOS)
                        sheet.paste(shot, (i*size[0], (side*2+j)*size[1]))
        browser.close()
    sheet.save(out)


if __name__ == '__main__':
    main()

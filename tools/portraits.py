"""Pictures of ships for the cards, taken from the engine.

uv run --with playwright --with pillow --with numpy --with scipy python tools/portraits.py URL OUT KIND:HURT ...

HURT is 0 (whole), 1 (damaged) or 2 (a wreck). Each gives a view from behind
and above for the fleet and one from the bow quarter for the card, cut out
on a transparent background.
"""
import io, os, sys
from concurrent.futures import ThreadPoolExecutor
from capture import launch, sync_playwright, handle
from PIL import Image
import numpy as np
from scipy import ndimage as nd

STATE = """k=>{const g=fleetGame.state;g.battle=g.best=1;g.sound=false;g.cards=[{id:1,kind:k,level:1}];g.uid=9;g.front=[null,null,null,null];g.back=[null,{id:1,modules:[]},null];
g.wings=[null,null];g.flag={level:1,modules:[]};fleetGame.state=g;fleetGame.attack()}"""
LOAD = "async()=>{const th=fleetGame.theatre;await th.load(fleetGame.live.record,()=>{},'5-0021');}"
POSE = """([[x,y,z,fov],strain,dent])=>{const th=fleetGame.theatre;th.hold(true);const w=th.world,u=w.fleets[0].ships.find(u=>u.unit.row==='back');
w.links=[];w.welds=[];w.events=[];for(const o of w.ships){o.dent=dent;}w.want=()=>strain;
// Only hulls and turrets.
th.scene.traverse(o=>{if((o.isMesh||o.isPoints||o.isLine)&&!o.geometry.attributes.wreck)o.layers.disableAll()});
th.pin=eye=>{const V=u.pos.constructor,at=(a,b,c)=>new V(a,b,c).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
for(const o of w.ships)if(o!==u)o.pos.y=9e4;
eye.position.copy(at(x,y,z));eye.up.set(0,1,0).applyQuaternion(u.rot);eye.lookAt(at(0,0,0));eye.up.set(0,1,0);eye.fov=fov;eye.updateProjectionMatrix()};th.show(6)}"""
VIEWS = {'back': (-1.75, 1.45, 0, 40), 'card': (1.15, .52, .95, 52)}
DENT = {'destroyer': 5, 'cruiser': 8, 'battleship': 3, 'medic': 2}
NAME = {'destroyer': 'p1', 'cruiser': 'p2', 'battleship': 'p3', 'medic': 'pm'}


def cut(png, box):
    a = np.asarray(Image.open(io.BytesIO(png)).convert('RGB')).astype(float)
    m = a.max(2)
    # The star of the battle tints the plates. The cards all share one light.
    dull = (m > 25) & (m-a.min(2) < 90)
    a = np.clip(a*(np.array([88, 93, 102])/a[dull].mean(0)), 0, 255)
    solid = nd.binary_closing(m > 13, iterations=3)
    lab, n = nd.label(solid)
    size = nd.sum(solid, lab, range(1, n+1))
    keep = nd.binary_fill_holes(np.isin(lab, 1+np.flatnonzero(size > max(size)*.004)))
    keep &= ~(nd.binary_opening(m < 11, iterations=5) & keep)
    alpha = nd.gaussian_filter(nd.binary_erosion(keep).astype(float), .9)
    out = np.dstack([np.clip(a*1.2+4, 0, 255), alpha*255]).astype('uint8')
    ys, xs = np.where(alpha > .05)
    im = Image.fromarray(out[ys.min():ys.max()+1, xs.min():xs.max()+1], 'RGBA')
    im.thumbnail(box, Image.LANCZOS)
    return im


def take(job):
    url, out, kind, hurts = job
    with sync_playwright() as pw:
        b = launch(pw)
        p = b.new_page(viewport={'width': 720, 'height': 900}, device_scale_factor=1.5)
        handle(p)
        p.on('pageerror', lambda e: print(kind, e, flush=True))
        p.goto(url)
        p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
        p.evaluate(STATE, kind)
        p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.1', timeout=60000)
        p.evaluate(LOAD)
        p.add_style_tag(content='#hud,#jump,#toast,#news,#tags{display:none!important}')
        for hurt in hurts:
            for view, pose in VIEWS.items():
                p.evaluate(POSE, [pose, [0, .42, .85][hurt], DENT[kind]])
                raw = p.screenshot()
                if os.environ.get('RAW'):
                    open(f'{out}/{NAME[kind]}{["","-hurt","-wreck"][hurt]}-{view}.png', 'wb').write(raw)
                else:
                    cut(raw, (330, 250) if view == 'card' else (190, 300)).save(f'{out}/{NAME[kind]}{["","-hurt","-wreck"][hurt]}-{view}.webp', quality=80, method=6)
        b.close()


if __name__ == '__main__':
    url, out, *list_ = sys.argv[1:]
    os.makedirs(out, exist_ok=True)
    kinds = {}
    for item in list_:
        k, h = item.split(':')
        kinds.setdefault(k, []).append(int(h))
    with ThreadPoolExecutor(2) as ex:
        list(ex.map(take, [(url, out, k, h) for k, h in kinds.items()]))

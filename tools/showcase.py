"""Record close-up clips of single events with a scripted camera.

The camera is pinned through armada.pin() in ?test mode, so the same
event can be filmed in two builds (for example before and after a change).
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse, subprocess, json

# Each JS selector returns {e, u, start, length} for world w. The camera
# follows u at a fixed offset in its own frame and looks at the event.
PICK = r"""
(spec)=>{
  const w=armada.world,V=w.ships[0].pos.constructor;
  const evs=w.events.filter(e=>e.hit&&!e.blocked);
  let e;
  if(spec.kind==='shield')e=evs.filter(x=>x.shield&&x.kind===spec.weapon&&x.target.rank>=spec.rank&&(spec.collapse==null||!!x.shield.collapse===spec.collapse)&&x.t>spec.after)[spec.index||0];
  else e=evs.filter(x=>x.kind===spec.weapon&&x.t>spec.after&&(spec.hop==null||(x.hop||0)===spec.hop))[spec.index||0];
  if(!e)return null;
  const u=spec.follow==='gun'?e.gun:e.target;
  const at=(e.shield?.at??e.end);
  const local=e.shield?e.shield.local.clone():(spec.follow==='gun'?new V(.2,0,0):e.hit.localB.clone().multiplyScalar(1));
  const n=e.shield?e.shield.normal.clone():new V(0,1,0);
  const L=u.length*(spec.zoom||1);
  const off=new V(...(spec.offset||[0,0,0]));
  armada.pin((eye,t)=>{
    const p=local.clone().multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
    const nn=n.clone().applyQuaternion(u.rot);
    const side=new V(0,1,0).applyQuaternion(u.rot);
    const o=off.clone().applyQuaternion(u.rot).multiplyScalar(L);
    eye.position.copy(p).addScaledVector(nn,L*.95).addScaledVector(side,L*.35).add(o);
    const look=p.clone().lerp(u.pos,spec.center??.25);
    if(spec.wide){const g=e.gun;const m=g.pos.clone().lerp(u.pos,spec.wide);look.copy(m);const ab=u.pos.clone().sub(g.pos),D=ab.length();const s=new V(0,1,0).cross(ab).normalize();eye.position.copy(m).addScaledVector(s,D*(spec.far||.75)*(spec.flip||1)).add(new V(0,D*.2,0));}
    eye.up.set(0,1,0);eye.lookAt(look);
    eye.fov=spec.fov||46;eye.updateProjectionMatrix();
  });
  return {t:at,kind:e.kind,target:u.rank,collapse:!!e.shield?.collapse,health:e.shield?.health,seed:w.seed};
}
"""

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--url',default='http://127.0.0.1:8765/')
    ap.add_argument('--seed',default='arcturus')
    ap.add_argument('--spec',required=True,help='JSON selector, see PICK')
    ap.add_argument('--size',default='960x540')
    ap.add_argument('--pre',type=float,default=.6)
    ap.add_argument('--length',type=float,default=2.4)
    ap.add_argument('--fps',type=int,default=30)
    ap.add_argument('--out',required=True)
    ap.add_argument('--stills',default='')
    a=ap.parse_args()
    w,h=map(int,a.size.split('x'))
    out=Path(a.out);out.parent.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu','--force-color-profile=srgb'])
        page=b.new_page(viewport={'width':w,'height':h})
        page.on('pageerror',lambda exc: print('ERROR',exc,flush=True))
        page.on('console',lambda m: print(m.type,m.text[:400]) if m.type=='error' else None)
        page.goto(a.url+'?test&seed='+a.seed)
        page.wait_for_function('!!window.armada')
        page.add_style_tag(content='#hud,#toast{display:none!important}')
        page.evaluate('armada.frame(0)')
        info=page.evaluate(PICK,json.loads(a.spec))
        print(json.dumps(info),flush=True)
        if not info: raise SystemExit('no event')
        t0=info['t']-a.pre
        if a.stills:
            for i,dt in enumerate(map(float,a.stills.split(','))):
                page.evaluate('(t)=>armada.frame(t)',info['t']+dt)
                page.screenshot(path=str(out.with_suffix(''))+f'-{i}.png')
        proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',str(a.fps),'-i','-',
            '-pix_fmt','yuv420p','-c:v','libx264','-crf','22','-preset','veryfast','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
        for i in range(round(a.fps*a.length)):
            page.evaluate('(t)=>armada.frame(t)',t0+i/a.fps)
            proc.stdin.write(page.screenshot(type='jpeg',quality=90))
        proc.stdin.close();assert proc.wait()==0
        b.close()
if __name__=='__main__':main()

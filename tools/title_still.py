"""The two pictures of the title, taken from its own scene when the ships have left.
uv run --with playwright --with pillow python tools/title_still.py   (after changes in overture.js or nameplate.js)"""
import io
import subprocess
import sys
import tempfile
from pathlib import Path
from PIL import Image
sys.path.insert(0, str(Path(__file__).parent))
from capture import launch, sync_playwright, handle  # noqa: E402

root = Path(__file__).resolve().parent.parent
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    page = Path(tmp) / 'still.html'
    code = "import {overture,turn} from './src/fleet/overture.js';import * as R from './src/fleet/rules.js';window.go=async(width,height)=>{const c=document.querySelector('canvas');const o=overture(c,{small:height>width,width,height,ratio:height>width?1.5:1.25});await o.load(R.fleet(R.fresh()));for(let i=0;i<4;i++)o.draw(turn-.001);};"
    js = subprocess.run(['node_modules/.bin/esbuild', '--bundle', '--format=iife', '--loader=js'], input=code, capture_output=True, text=True, cwd=root, check=True).stdout
    page.write_text('<body style="margin:0;background:#000"><canvas style="width:100vw;height:100vh;display:block"></canvas><script>' + js.replace('</script', '<\\/script') + '</script>')
    b = launch(pw)
    try:
        # The shapes are the frames of overture.js.
        for name, w, h, k, q in [('tall', 414, 920, 2, 90), ('wide', 1440, 900, 1.25, 88)]:
            p = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=k); handle(p); p.set_default_timeout(30000)
            p.goto(page.as_uri()); p.evaluate('([w,h])=>go(w,h)', [w, h])
            im = Image.open(io.BytesIO(p.screenshot())).convert('RGB'); out = root / f'src/fleet/art/title-{name}.webp'; im.save(out, quality=q, method=6)
            print(out.name, im.size, out.stat().st_size // 1024, 'KiB'); p.close()
    finally:
        b.close()

"""Look for black blocks over whole battles on a desktop screen.

A single NaN from a shader is spread into large squares by the bloom. With
multisampling, a power of an interpolated value that lands just below zero is
enough, and a close-up or a phone does not show it. Black hole weapons are skipped.
For Armada Fleet, --fleet uses the same battles as grounds.py. Pass ground
names in place of seeds to check just those grounds.
"""
import argparse
import io

import numpy as np
from PIL import Image

from capture import launch, sync_playwright

SEEDS = ('4-0000', '4-0001', '4-0003', '4-0005', '4-0008', '5-0011', '5-0005', 'vesper')
GROUNDS = ('nebula', 'dust', 'heat', 'storm', 'well', 'mines', 'belt', 'narrow')


def outside_shadow(page, dark, w, h):
    # The shadow in Heavy gravity is black on purpose. The centre of a
    # 16-pixel block is inside it if the sightline falls within the disc.
    x, y, z, radius, focal = page.evaluate("""() => {
      const {eye,scene}=fleetGame.theatre,hole=scene.getObjectByName('Heavy gravity');
      const p=hole.position.clone().applyMatrix4(eye.matrixWorldInverse);
      return [p.x,p.y,p.z,hole.scale.x,eye.projectionMatrix.elements[5]];
    }""")
    j, i = np.where(dark)
    u, v = (i*16+8-w/2)*2/(h*focal), (h/2-j*16-8)*2/(h*focal)
    # A circle of radius R perpendicular to the ray through the centre,
    # at distance D, subtends a half-angle of atan(R / D).
    d2 = x*x+y*y+z*z
    return int(np.count_nonzero((u*x+v*y-z)*np.sqrt(d2+radius*radius) < d2*np.sqrt(1+u*u+v*v)))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('--step', type=float, default=4)
    parser.add_argument('--look', default='real')
    parser.add_argument('--fleet', action='store_true')
    parser.add_argument('seeds', nargs='*')
    args = parser.parse_args()
    bad = []
    with sync_playwright() as pw:
        browser = launch(pw)
        try:
            for seed in args.seeds or (GROUNDS if args.fleet else SEEDS):
                page = browser.new_page(viewport={'width': 1920, 'height': 1080})
                if args.fleet:
                    from grounds import start
                    page.on('pageerror', lambda e: bad.append((seed, str(e))))
                    page.on('console', lambda m: bad.append((seed, m.text[:500])) if 'program not valid' in m.text or 'Shader Error' in m.text else None)
                    start(page, args.url, seed, 7, manual=True)
                    stage, draw = 'fleetGame.theatre', 'show'
                else:
                    page.goto(f'{args.url}?test&seed={seed}&look={args.look}')
                    page.wait_for_function('!!window.armada', timeout=60000)
                    stage, draw = 'armada', 'frame'
                page.add_style_tag(content='#hud,#toast,#splash,#jump{display:none!important}')
                wells = page.evaluate(f'{stage}.world.wells.map(f=>f.t)')
                worst, n, t = 0, 0, 6.5
                end = page.evaluate(f'{stage}.world.end-4')
                while t < end:
                    if not any(-.1 < t-at < 6 for at in wells):
                        page.evaluate(f't=>{stage}.{draw}(t)', t)
                        grey = np.asarray(Image.open(io.BytesIO(page.screenshot(type='jpeg', quality=90))).convert('L'))
                        h, w = grey.shape
                        blocks = grey[:h//16*16, :w//16*16].reshape(h//16, 16, w//16, 16).max(axis=(1, 3))
                        dark = int((blocks <= 6).sum())
                        if args.fleet and seed == 'well' and dark:
                            dark = outside_shadow(page, blocks <= 6, w, h)
                        worst, n = max(worst, dark), n+1
                        if dark > 60:
                            bad.append((seed, round(t, 2), dark))
                    t += args.step
                print(seed, 'frames', n, 'darkest', worst, flush=True)
                page.close()
        finally:
            browser.close()
    assert not bad, bad
    print('No black blocks')


if __name__ == '__main__':
    main()

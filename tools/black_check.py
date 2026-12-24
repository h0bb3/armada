"""Look for black blocks over whole battles on a desktop screen.

A single NaN from a shader is spread into large squares by the bloom. With
multisampling, a power of an interpolated value that lands just below zero is
enough, and a close-up or a phone does not show it. Black holes are skipped.
"""
import argparse
import io

import numpy as np
from PIL import Image

from capture import launch, sync_playwright

SEEDS = ('4-0000', '4-0001', '4-0003', '4-0005', '4-0008', '5-0011', '5-0005', 'vesper')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('--step', type=float, default=4)
    parser.add_argument('--look', default='real')
    parser.add_argument('seeds', nargs='*', default=SEEDS)
    args = parser.parse_args()
    bad = []
    with sync_playwright() as pw:
        browser = launch(pw)
        for seed in args.seeds or SEEDS:
            page = browser.new_page(viewport={'width': 1920, 'height': 1080})
            page.goto(f'{args.url}?test&seed={seed}&look={args.look}')
            page.wait_for_function('!!window.armada', timeout=60000)
            page.add_style_tag(content='#hud,#toast,#splash{display:none!important}')
            wells = page.evaluate('armada.world.wells.map(f=>f.t)')
            worst, n, t = 0, 0, 6.5
            end = page.evaluate('armada.world.end-4')
            while t < end:
                if not any(-.1 < t-at < 6 for at in wells):
                    page.evaluate('t=>armada.frame(t)', t)
                    grey = np.asarray(Image.open(io.BytesIO(page.screenshot(type='jpeg', quality=90))).convert('L'))
                    h, w = grey.shape
                    blocks = grey[:h//16*16, :w//16*16].reshape(h//16, 16, w//16, 16).max(axis=(1, 3))
                    dark = int((blocks <= 6).sum())
                    worst, n = max(worst, dark), n+1
                    if dark > 60:
                        bad.append((seed, round(t, 2), dark))
                t += args.step
            print(seed, 'frames', n, 'darkest', worst, flush=True)
            page.close()
        browser.close()
    assert not bad, bad
    print('No black blocks')


if __name__ == '__main__':
    main()

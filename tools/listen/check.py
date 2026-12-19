"""Exercise the stand-alone player and check what Chrome actually renders."""
import base64
from pathlib import Path
import sys

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from capture import launch, sync_playwright
from sound_spectrum import FLOOR_LIMIT, noise_floor
from sound_tonality import check_detector, tonality
from sound_transients import check_attacks, check_detector as check_attack_detector, spectrum


# Capture the full bus before the user fader. This includes MP3 decoding,
# playback rate, channel panning, limiting and the final low-pass filters.
MONITOR = """
window.mixes = [];
window.live = new Set();
const render = OfflineAudioContext.prototype.startRendering;
OfflineAudioContext.prototype.startRendering = async function() {
  const pcm = await render.call(this);
  mixes.push(pcm);
  return pcm;
};
const start = AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start = function(...args) {
  if (this.context instanceof AudioContext) {
    live.add(this);
    this.addEventListener('ended', () => live.delete(this));
  }
  return start.apply(this,args);
};
"""

CHANNEL = """([index,side]) => new Promise(resolve => {
  const pcm = mixes[index];
  const reader = new FileReader();
  reader.onload = () => resolve([pcm.sampleRate,reader.result.split(',')[1]]);
  reader.readAsDataURL(new Blob([pcm.getChannelData(side)]));
})"""


def audio(page):
    for i, label in enumerate('ABC'):
        for side in range(2):
            rate, data = page.evaluate(CHANNEL, [i, side])
            samples = np.frombuffer(base64.b64decode(data), '<f4')
            assert len(samples) == rate*70 and np.isfinite(samples).all()
            assert np.max(abs(samples)) < .95
            for part, start, end in [('warp', 0, 6), ('combat', 6, 66), ('final', 66, 70)]:
                x = samples[start*rate:end*rate]
                key = label, side, part
                assert np.max(abs(x)) > .2, key
                assert all(ok for *_, ok in spectrum(x, rate)), key
                assert noise_floor(x, rate) <= FLOOR_LIMIT, key
                if part == 'combat':
                    # Keep breaths in the mix, and catch a stalled audio clock.
                    rms = np.mean(x.reshape(-1, rate//5)**2, axis=1)**.5
                    assert np.count_nonzero(rms < .001) >= 5, key
                    assert np.all(rms.reshape(6, -1).max(axis=1) > .02), key
            check_attacks(f'{label} ch{side+1}', samples, rate)
            assert not (hits := tonality(samples, rate)), (label, side, hits)
        print(f'{label} passed, 70 s stereo at {rate} Hz', flush=True)


def controls(page):
    assert page.evaluate('!live.size && document.body.scrollWidth <= innerWidth')
    choices = page.locator('.choices button')
    parts = page.locator('.row button')
    parts.nth(1).click()
    page.wait_for_function('live.size === 1 && Number(document.querySelector("#seek").value) > 6.2')
    choices.nth(1).click()
    page.wait_for_timeout(120)
    assert 6.2 <= float(page.locator('#seek').input_value()) < 9
    assert page.evaluate('live.size === 1')
    page.locator('#toggle').click()
    page.wait_for_function('live.size === 0')
    choices.nth(2).click()
    assert page.evaluate('live.size === 0')
    parts.nth(2).click()
    page.wait_for_function('live.size === 1 && Number(document.querySelector("#seek").value) >= 66')
    page.locator('#reset').click()
    page.wait_for_timeout(150)
    assert float(page.locator('#seek').input_value()) < 1
    page.locator('#toggle').click()
    page.wait_for_function('live.size === 0')


def main():
    check_detector()
    check_attack_detector()
    path = Path('review/t700/armada.html').resolve()
    assert path.stat().st_size < 1_000_000
    with sync_playwright() as pw:
        browser = launch(pw)
        for width, height in [(390, 844), (1280, 800), (320, 670)]:
            page = browser.new_page(viewport={'width': width, 'height': height},
                                    is_mobile=width < 600, has_touch=width < 600, offline=True)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.add_init_script(MONITOR)
            page.goto(path.as_uri())
            page.wait_for_function('mixes.length === 3')
            controls(page)
            if width == 390:
                audio(page)
            assert not errors, errors
            page.close()
            print(f'Player controls passed at {width} px')
        browser.close()


if __name__ == '__main__':
    main()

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


# Capture the full bus before the user fader. This includes WAV decoding,
# playback rate, channel panning, limiting and the final low-pass filters.
MONITOR = """
window.mixes = [];
window.live = new Set();
window.cuts = new Set();
const connect = AudioNode.prototype.connect;
AudioNode.prototype.connect = function(dest, ...args) {
  const ctx = this.context;
  if (ctx instanceof AudioContext && dest === ctx.destination) {
    const split = ctx.createChannelSplitter(2);
    connect.call(this, split);
    window.readOutput = [0,1].map(side => {
      const meter = ctx.createAnalyser();
      meter.fftSize = 4096;
      meter.smoothingTimeConstant = 0;
      split.connect(meter,side);
      return () => {
        const bins = new Float32Array(meter.frequencyBinCount);
        meter.getFloatFrequencyData(bins);
        return [64,480,1200].map(hz => bins[Math.round(hz*meter.fftSize/ctx.sampleRate)]);
      };
    });
  }
  return connect.call(this,dest,...args);
};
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
  } else {
    cuts.add(this.buffer);
  }
  return start.apply(this,args);
};
"""

CHANNEL = """([index,side,isolated]) => new Promise(resolve => {
  const pcm = isolated ? [...cuts][index] : mixes[index];
  const reader = new FileReader();
  reader.onload = () => resolve([pcm.sampleRate,reader.result.split(',')[1]]);
  reader.readAsDataURL(new Blob([pcm.getChannelData(side)]));
})"""


def channel(page, index, side=0, isolated=False):
    rate, data = page.evaluate(CHANNEL, [index, side, isolated])
    return rate, np.frombuffer(base64.b64decode(data), '<f4')


def audio(page):
    count = page.evaluate('cuts.size')
    assert count == 22, count
    for i in range(count):
        rate, samples = channel(page, i, isolated=True)
        assert all(ok for *_, ok in spectrum(samples, rate)), i
        assert noise_floor(samples, rate) <= FLOOR_LIMIT, i
        assert not (hits := tonality(samples, rate)), (i, hits)
    print(f'{count} isolated cuts passed', flush=True)
    for i, label in enumerate('AB'):
        channels = []
        for side in range(2):
            rate, samples = channel(page, i, side)
            assert len(samples) == rate*70 and np.isfinite(samples).all()
            channels.append(samples)
            assert np.max(abs(samples)) < .7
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
        # Two mono references around the stereo battle. The difference
        # signal in deep bass should also stay small during hard pans.
        left, right = channels
        side = left-right
        assert np.max(abs(side[:6*rate])) < 1e-6 and np.max(abs(side[66*rate:])) < 1e-6
        assert np.std(side) > .04*np.std(left)
        def sub(x):
            return np.linalg.norm(np.fft.rfft(x)[1:80*70])
        assert sub(side) < .08*sub(left)
        print(f'{label} passed, 70 s stereo at {rate} Hz', flush=True)


def monitoring(page):
    # After checking the actual mixes, use a test-only buffer with a shared
    # bass tone and a different marker per ear. Tap the real output fader.
    page.evaluate("""() => {
      const pcm = mixes[0];
      for (const [side,hz] of [480,1200].entries()) {
        const signal = pcm.getChannelData(side);
        for (let i=0; i<5*pcm.sampleRate; i++) {
          const t = 2*Math.PI*i/pcm.sampleRate;
          signal[i] = .05*(Math.sin(hz*t)+Math.sin(64*t));
        }
      }
    }""")

    def levels(button):
        page.locator(button).click()
        page.wait_for_timeout(340)
        return np.array(page.evaluate('readOutput.map(read => read())'))

    normal = levels('#toggle')
    swapped = levels('#swap')
    mono = levels('#mono')
    reduced = levels('#bass')
    assert normal[0, 1] > normal[0, 2]+40 and normal[1, 2] > normal[1, 1]+40
    assert swapped[0, 2] > swapped[0, 1]+40 and swapped[1, 1] > swapped[1, 2]+40
    assert np.max(abs(mono[0]-mono[1])) < .1 and np.min(mono) > -60
    assert np.all(reduced[:, 0] < mono[:, 0]-8)
    assert np.max(abs(reduced[:, 1:]-mono[:, 1:])) < 1
    page.locator('#toggle').click()
    page.wait_for_function('live.size === 0')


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
    choices.nth(0).click()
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
            page.wait_for_function('mixes.length === 2')
            controls(page)
            if width == 390:
                audio(page)
                monitoring(page)
            assert not errors, errors
            page.close()
            print(f'Player controls passed at {width} px')
        browser.close()


if __name__ == '__main__':
    main()

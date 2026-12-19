"""Isolate near-field events in Chrome and measure the final stereo output."""
import base64
from pathlib import Path
import sys
import wave

import numpy as np
from capture import launch, sync_playwright
from sound_transients import RECORDER, check_spectrum, check_spectrum_detector, transients


# Use the production event paths and seeded hulls. Put the listener close
# enough that distance filtering cannot mask an overly bright source.
ISOLATE = """async ([name, seconds]) => {
  const {world: w, audio, eye} = armada;
  const hull = w.kills.find(u => u.rank >= 2 && !u.breakup.core);
  const u = {...hull, arrive: -10, depart: Infinity, die: Infinity,
             vel: hull.vel.clone().setScalar(0)};
  const world = {...w, events: [], ships: [], fighters: [], collisions: [], wells: []};
  let at = 2;
  const p = eye.position.copy(u.pos);
  p.z += 8;
  if (name === 'warp') {
    const ship = w.ships.find(a => a.rank === 4);
    world.ships = [ship];
    p.copy(ship.pos);
    p.z += 66;
  } else if (name === 'rupture') {
    world.ships = [{...u, die: at}];
  } else if (name === 'collision') {
    world.collisions = [{u, t: at}];
  } else if (name === 'core') {
    const field = w.wells.find(a => !a.weapon);
    world.wells = [field];
    p.copy(field.p);
    p.z += 8;
    at = field.t + .73;
  } else {
    // Cross just the selected shot or impact, never both.
    const e = {gun: u, target: u, t: 1, end: at, kind: 'rail', featured: true};
    if (name === 'drive') e.system = 'drive';
    if (name === 'shield' || name === 'loss') e.shield = {at, collapse: name === 'loss'};
    if (['bolt', 'ion', 'missile', 'flak', 'rail'].includes(name)) {
      e.kind = name;
      e.t = at - .02;
      e.end = 4;
    }
    world.events = [e];
  }
  audio.battle(world);
  audio.update(0, 0, eye, 0, 'free');
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  await wait(300);  // let the previous test fade before starting the tap
  const result = recordSection(null, seconds);
  if (name === 'warp') {
    const start = performance.now();
    let old = 0;
    while (old < world.ships[0].arrive) {
      const t = (performance.now() - start) / 1000;
      audio.update(old, t, eye, t-old, 'free');
      old = t;
      await wait(12);
    }
  } else {
    audio.update(at-.05, at, eye, .05, 'free');
  }
  return result;
}"""


def check_arrival(pcm, rate):
    def peak_hz(start, end):
        part = pcm[round(start*rate):round(end*rate)].mean(axis=1)
        return np.argmax(abs(np.fft.rfft(part * np.hanning(len(part)), n=rate)))

    early = peak_hz(.31, .75)
    crest = peak_hz(1.18, 1.53)
    pressure = peak_hz(1.85, 2.45)
    tail = pcm[4*rate:5*rate]
    width = np.std(tail[:, 0] - tail[:, 1])
    print(f'Warp: {early} to {crest} Hz, arrival {pressure} Hz, stereo tail {width:.4f}')
    assert 24 <= early < crest - 7 and crest < 58 and 28 <= pressure <= 55
    assert np.std(pcm[rate*2:rate*3]) > .1
    assert .005 < np.std(tail) < np.std(pcm[rate*2:rate*3]) / 2 and width > .003
    assert np.std(pcm[-rate//2:]) < .002
    for side in pcm.T:
        assert not transients(side, rate)


def main():
    check_spectrum_detector()
    url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
    out = Path('review/spectrum')
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 640, 'height': 360})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url + '?test&seed=arcturus')
        page.wait_for_function('!!window.armada')
        page.evaluate('armada.frame(1.55)')
        page.locator('#sound').click()
        page.wait_for_function('armada.audio.status()==="running"')
        rate = page.evaluate(RECORDER)
        for name in ('drive', 'bolt', 'flak', 'shield', 'loss', 'steel', 'collision',
                     'ion', 'missile', 'rail', 'rupture', 'core', 'warp'):
            seconds = 8 if name == 'warp' else 3
            raw = page.evaluate(ISOLATE, [name, seconds])
            assert raw and not errors, (name, errors)
            pcm = np.frombuffer(base64.b64decode(raw), '<f4').reshape(-1, 2)
            assert len(pcm) == rate*seconds and np.all(np.max(abs(pcm), axis=0) > .005), name
            with wave.open(str(out / f'{name}.wav'), 'wb') as wav:
                wav.setparams((2, 2, rate, 0, 'NONE', ''))
                wav.writeframes((np.clip(pcm, -1, 1)*32767).astype('<i2').tobytes())
            check_spectrum(name, pcm, rate)
            if name == 'warp':
                check_arrival(pcm, rate)
        browser.close()


if __name__ == '__main__':
    main()

"""Isolate near-field events in Chrome and measure the final stereo output."""
import base64
from pathlib import Path
import sys
import wave

import numpy as np
from capture import launch, sync_playwright
from sound_transients import (RECORDER, check_attacks, check_spectrum, check_spectrum_detector,
                              spectrum, window_power)
from sound_tonality import tonality


# Use the production event paths and seeded hulls. Put the listener close
# enough that distance filtering cannot mask an overly bright source.
ISOLATE = """async ([name, seconds]) => {
  const {world: w, audio, eye} = armada;
  const hull = w.kills.find(u => u.rank >= 2 && !u.breakup.core);
  const u = {...hull, arrive: -10, depart: Infinity, die: Infinity, systems: null,
             vel: hull.vel.clone().setScalar(0)};
  const world = {...w, events: [], ships: [], fighters: [], collisions: [], wells: []};
  let at = 2;
  const p = eye.position.copy(u.pos);
  p.z += 8;
  if (name === 'warp') {
    const ship = w.ships.find(a => a.rank === 4);
    world.ships = [ship];
    // Centre the listener on the arrival axis. Off-axis arrivals pan.
    p.copy(ship.pos).addScaledVector(p.clone().set(1,0,0).applyQuaternion(ship.rot),66);
    eye.lookAt(ship.pos);
  } else if (name === 'rupture') {
    world.ships = [{...u, die: at}];
  } else if (name === 'rim') {
    const field = w.wells.find(a => a.weapon);
    const cut = field.source.breach;
    const site = cut.sites.find(s => s.seed % 3 === 1 && cut.time + s.delay > field.t + 4.09);
    at = cut.time + site.delay;
    const hull = cut.bow && site.point.x > cut.center.x ? cut.bow : field.source;
    p.copy(site.point).multiplyScalar(hull.length).applyQuaternion(hull.rot).add(hull.pos);
    p.z += 8;
    world.wells = [field];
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
    const zero = p.clone().setScalar(0);
    const e = {gun: u, target: u, t: -1, end: at, kind: 'rail', side: 1, featured: true,
               hit: {launch:u.pos, twin:zero, end:u.pos, localB:zero}};
    if (name === 'drive') {
      e.system = 'drive';
      u.systems = {drive:{key:'drive', hits:[e], down:at}};
      world.ships = [u];
    }
    if (name === 'shield' || name === 'loss') {
      e.shield = {at, local:zero, deflect:true, collapse:name === 'loss'};
    }
    if (['bolt', 'ion', 'missile', 'flak', 'rail'].includes(name)) {
      e.kind = name;
      e.t = at - .02;
      e.end = 4;
    }
    world.events = [e];
  }
  audio.battle(world);
  if (name !== 'warp') audio.update(0, 0, eye, 0, 'free');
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
    audio.update(at-(name==='rim'?.001:.05), at, eye, .05, 'free');
  }
  return result;
}"""


# A low-pass filter alone left the sound of sizzling metal intact. Measure
# broadband energy between the resonances in isolated events. In a full
# battle many overlapping pitched sounds can fill those gaps too.
FLOOR_LIMIT = -40


def noise_floor(samples, rate):
    hz, power = window_power(samples, rate)
    band = power[:, (hz >= 700) & (hz < 3000)]
    floor = np.median(band, axis=1) * band.shape[1]
    return 10*np.log10(max(floor.max(), 1e-16))


def check_floor_detector():
    for rate in (44100, 48000):
        t = np.arange(rate)/rate
        bend = .3*np.sin(2*np.pi*(850*t + 250*t*t))
        assert noise_floor(bend, rate) < FLOOR_LIMIT
        bins = np.fft.rfft(np.random.default_rng(699).normal(size=rate))
        bins[3000:] = 0
        sizzle = bend + .12*np.fft.irfft(bins)*(1 + np.sin(2*np.pi*23*t))
        assert all(ok for *_, ok in spectrum(sizzle, rate))
        assert noise_floor(sizzle, rate) > FLOOR_LIMIT


def check_material(name, pcm, rate):
    floor = max(noise_floor(side, rate) for side in pcm.T)
    print(f'{name} 700–3000 Hz broadband floor: {floor:.1f} dBFS')
    assert floor <= FLOOR_LIMIT, (name, floor)
    if name in ('rim', 'drive'):
        # Silence or a high, thin chime must not pass for a buckling hull.
        hz, power = window_power(pcm.mean(axis=1), rate)
        bass = power[:, (hz >= 35) & (hz < 180)].sum()
        assert bass > .5*power.sum(), name


def check_arrival(pcm, rate):
    def level(start, end):
        return np.std(pcm[round(start*rate):round(end*rate)])

    # Förmörkelse draws breath, cuts to silence, then releases centred
    # broadband bass. A tonal glide is a regression, even in the sub.
    intake, gap = level(.5, 1.18), level(1.32, 1.5)
    body, tail = level(1.8, 2.8), level(4, 5)
    print(f'Warp RMS: intake {intake:.4f}, gap {gap:.4f}, body {body:.4f}, tail {tail:.4f}')
    assert intake > .02 and gap < intake/8
    assert body > .055 and .003 < tail < body*.6
    assert np.max(abs(pcm[:, 0]-pcm[:, 1])) < .001
    hz, power = window_power(pcm[rate*2:rate*3, 0], rate)
    assert power[:, (hz >= 35) & (hz <= 180)].sum() > .5*power.sum()
    assert np.std(pcm[-rate//2:]) < .002
    for label, side in zip('LR', pcm.T):
        check_attacks(f'warp {label}', side, rate)


def check_camera(page):
    # Keep one broadside fixed in world space. Move the listener across the
    # muzzle and then far away on the same bearing. Measure the final mix.
    def listen(x, z):
        raw = page.evaluate("""async ([x,z])=>{
          const {world:w,audio,eye}=armada;
          const e=w.events.find(e=>e.featured&&e.hit);
          audio.battle({...w,events:[e],ships:[],fighters:[],collisions:[],wells:[]});
          eye.quaternion.identity();
          eye.position.copy(e.hit.launch).addScaledVector(e.hit.twin,e.side);
          eye.position.x+=x;eye.position.z+=z;
          await new Promise(resolve=>setTimeout(resolve,150));
          const pcm=recordSection(null,1);
          audio.update(e.t-.01,e.t,eye);
          return pcm;
        }""", [x, z])
        return np.frombuffer(base64.b64decode(raw), '<f4').reshape(-1, 2)

    near, away = listen(25, 16), listen(1250, 800)
    left, right, far = near.std(axis=0), listen(-25, 16).std(axis=0), away.std(axis=0)
    print('Camera RMS (L, R)', left, right, far)
    assert left[0] > left[1] and right[1] > right[0]
    assert 0 < far.max() < .4*left.max()
    # Relative high-frequency energy drops with distance even after matching levels.
    assert away.std() > 0 and np.diff(away, axis=0).std()/away.std() < np.diff(near, axis=0).std()/near.std()


def main():
    # Reproduce the old listening session only on an explicit comparison run.
    eclipse = '--eclipse' in sys.argv
    if eclipse:
        sys.argv.remove('--eclipse')
        check_spectrum_detector()
        check_floor_detector()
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
        for name in ('rim', 'drive', 'bolt', 'flak', 'shield', 'loss', 'steel', 'collision',
                     'ion', 'missile', 'rail', 'rupture', 'core', 'warp'):
            seconds = 8 if name == 'warp' else 3
            raw = page.evaluate(ISOLATE, [name, seconds])
            assert raw and not errors, (name, errors)
            pcm = np.frombuffer(base64.b64decode(raw), '<f4').reshape(-1, 2)
            assert len(pcm) == rate*seconds and np.all(np.isfinite(pcm)), name
            assert .005 < np.max(abs(pcm)) < 1, name
            with wave.open(str(out / f'{name}.wav'), 'wb') as wav:
                wav.setparams((2, 2, rate, 0, 'NONE', ''))
                wav.writeframes((np.clip(pcm, -1, 1)*32767).astype('<i2').tobytes())
            print(name, 'peak', round(float(abs(pcm).max()), 3))
            if not eclipse:
                continue
            check_spectrum(name, pcm, rate)
            for side in pcm.T:
                assert not (hits := tonality(side, rate)), (name, hits)
            if name in ('rim', 'drive', 'shield', 'loss', 'steel', 'rupture', 'core', 'warp'):
                check_material(name, pcm, rate)
            if name == 'warp':
                check_arrival(pcm, rate)
        check_camera(page)
        browser.close()


if __name__ == '__main__':
    main()

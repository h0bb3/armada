"""Record one minute of combat in stereo. Optional legacy comparison with Eclipse."""
import base64
from pathlib import Path
import sys
import wave

import numpy as np
from capture import launch, sync_playwright
from sound_tonality import tonality


# Capture the final fader through the app's recording port. Count PCM samples
# on the audio thread so long video frames cannot hide a transient.
RECORDER = """async () => {
  const ctx = new AudioContext();
  const code = `
    registerProcessor('tap', class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.port.onmessage = e => { this.left = e.data; };
        this.pcm = new Float32Array(8192);
        this.n = 0;
      }
      process([input]) {
        if (this.left && input.length === 2) {
          for (let i = 0; i < input[0].length && this.left; i++) {
            this.pcm[this.n++] = input[0][i];
            this.pcm[this.n++] = input[1][i];
            this.left--;
            if (!this.left || this.n === this.pcm.length) {
              this.port.postMessage(this.pcm.slice(0, this.n));
              this.n = 0;
            }
          }
        }
        return true;
      }
    });
  `;
  await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([code], {type:'text/javascript'})));
  const tap = new AudioWorkletNode(ctx, 'tap', {numberOfOutputs:0});
  ctx.createMediaStreamSource(armada.audio.record()).connect(tap);
  await ctx.resume();
  window.recordSection = (start, seconds) => new Promise(resolve => {
    if (start !== null) {
      const seek = document.querySelector('#seek');
      seek.value = start;
      seek.dispatchEvent(new Event('input'));
    }
    const frames = seconds * ctx.sampleRate, chunks = [];
    const timeout = setTimeout(() => resolve(''), (seconds+10)*1000);
    let count = 0;
    tap.port.onmessage = ({data}) => {
      chunks.push(data);
      count += data.length;
      if (count === 2 * frames) {
        clearTimeout(timeout);
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(new Blob(chunks));
      }
    };
    tap.port.postMessage(frames);
  });
  return ctx.sampleRate;
}"""


STARTS = (12, 51, 104, 154)

# Cutoff, maximum energy relative to the whole passage, and maximum
# short-term RMS in dBFS. A loud bass layer must not hide a burst of hiss.
HIGH_BANDS = ((6000, -40, -48), (8000, -50, -58))


def window_power(samples, rate):
    n = 4096
    assert rate > 16000 and len(samples) >= n and np.isfinite(samples).all()
    frames = np.lib.stride_tricks.sliding_window_view(samples, n)[::n//2]
    window = np.hanning(n)
    hz = np.fft.rfftfreq(n, 1/rate)
    # One-sided power, corrected for the Hann window and FFT scaling.
    power = np.abs(np.fft.rfft(frames * window))**2 * (2 / (n * (window @ window)))
    power[:, [0, -1]] *= .5
    return hz, power


def spectrum(samples, rate):
    hz, power = window_power(samples, rate)
    total = max(power.sum(), 1e-20)
    for cutoff, relative_limit, peak_limit in HIGH_BANDS:
        band = power[:, hz >= cutoff].sum(axis=1)
        relative = 10*np.log10(max(band.sum()/total, 1e-16))
        peak = 10*np.log10(max(band.max(), 1e-16))
        yield cutoff, relative, peak, relative <= relative_limit and peak <= peak_limit


def check_spectrum(label, pcm, rate):
    for side, samples in zip('LR', pcm.T):
        for cutoff, relative, peak, ok in spectrum(samples, rate):
            line = (f'{label} {side} above {cutoff} Hz: {relative:.1f} dB relative, '
                    f'{peak:.1f} dBFS peak window')
            print(line)
            assert ok, line


def check_spectrum_detector():
    for rate in (44100, 48000):
        t = np.arange(rate)/rate
        low = .4*np.sin(2*np.pi*90*t)
        assert all(ok for *_, ok in spectrum(low, rate))
        assert all(ok for *_, ok in spectrum(t*0, rate))
        tone = .01*np.sin(2*np.pi*7000*t)
        below, above = spectrum(low + tone, rate)
        assert not below[-1] and above[-1]
        assert abs(below[2] + 43.01) < .1  # 0.01 peak, 0.00707 RMS
        # A short burst under loud bass and continuous low-level hiss test
        # the absolute and relative limits independently.
        hiss = .01*low + .0005*np.random.default_rng(699).normal(size=len(t))
        for i, (cutoff, relative_limit, peak_limit) in enumerate(HIGH_BANDS):
            amp = 2 * 10**(peak_limit/20)
            burst = low + amp*np.sin(2*np.pi*(cutoff+1000)*t)*(abs(t-.5) < .03)
            _, relative, peak, ok = list(spectrum(burst, rate))[i]
            assert not ok and relative < relative_limit and peak > peak_limit
            _, relative, peak, ok = list(spectrum(hiss, rate))[i]
            assert not ok and relative > relative_limit and peak < peak_limit


def record(url):
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 960, 'height': 540})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url + '?bench&seed=arcturus')
        page.wait_for_function('window.armada?.stats.mode !== undefined')
        page.keyboard.press('m')
        page.wait_for_function('armada.stats.audio === "running"')
        rate = page.evaluate(RECORDER)
        sections = []
        # First broadside, gravity torpedo and rim, reactor, carrier breakup.
        for start in STARTS:
            raw = page.evaluate('t => recordSection(t, 15)', start)
            assert raw, f'No stereo recording at {start} s'
            pcm = np.frombuffer(base64.b64decode(raw), '<f4').reshape(-1, 2)
            end = page.evaluate('armada.stats.t')
            assert len(pcm) == rate * 15 and end > start + 7, (start, end)
            assert np.isfinite(pcm).all() and np.all(np.max(np.abs(pcm), axis=0) > .01)
            assert not errors, errors
            print(f'{start}-{end:.1f} s, peak {np.max(np.abs(pcm)):.3f}', flush=True)
            sections.append(pcm)
        browser.close()
        return rate, sections


# A drum-like low note rises from 25% to 80% in at most 35 ms and
# falls back below 25% within 350 ms. Analyse L/R separately so panned
# shots are tested even when the centre of the mix is busy.
LOW_HZ, HIGH_HZ = 35, 180
ATTACK_MS, SHORT_MS = 35, 350
HOP_MS = 5


def transients(samples, rate):
    # Retain only the bottom kHz, with gentle skirts around the bass band.
    # Pad the FFT to keep the end of one section out of its own attack.
    sr = 2000
    signal = np.pad(samples, rate//4)
    count = round(len(signal) * sr / rate)
    hz = np.fft.rfftfreq(count, 1/sr)
    response = (1 + (hz/230)**10)**-.5 * (1 + (27/np.maximum(hz, .1))**10)**-.5
    spectrum = np.fft.rfft(signal)[:len(hz)] * response
    bass = np.fft.irfft(spectrum, n=count)[sr//4:-sr//4] * sr / rate
    hop = sr * HOP_MS // 1000
    # Centre a 20 ms RMS window at each step.
    rms = np.sqrt(np.convolve(bass**2, np.ones(4*hop)/(4*hop), 'same')[::hop])
    peaks = np.flatnonzero((rms[1:-1] >= .01) & (rms[1:-1] >= rms[:-2])
                           & (rms[1:-1] > rms[2:])) + 1
    window = np.hanning(round(.075 * sr))
    nfft = sr  # 1 Hz grid
    hits = []
    for peak in peaks:
        level = rms[peak]
        if level < rms[max(0, peak-6):peak+7].max():
            continue
        left = max(0, peak-100//HOP_MS)
        before = np.flatnonzero(rms[left:peak] <= .25*level)
        if not len(before):
            continue
        onset = left + before[-1]
        attack = np.argmax(rms[onset:peak+1] >= .8*level)*HOP_MS
        if attack > ATTACK_MS or not np.any(rms[peak:onset+SHORT_MS//HOP_MS+1] <= .25*level):
            continue
        # Fraction of windowed energy explained by one low sinusoid.
        # Check just behind the attack as well, for kicks with a noisy front.
        for start in (onset+1, onset+5):
            part = bass[start*hop:start*hop+len(window)]
            if len(part) < len(window):
                continue
            power = np.abs(np.fft.rfft(part*window, nfft))**2
            pitch = np.argmax(power)
            energy = np.dot(window, part**2)
            if energy == 0:
                continue
            tonal = 2*power[pitch]/(window.sum() * energy)
            if LOW_HZ <= pitch <= HIGH_HZ and tonal >= .70:
                hits.append((round(float(onset)*hop/sr, 3), int(attack), int(pitch), round(float(tonal), 2)))
                break
    return hits


def snare_runs(samples, rate):
    """Locate clusters of short broadband cracks, independently of low thumps."""
    hop = round(.01*rate)
    window = np.hanning(2*hop)
    hz = np.fft.rfftfreq(len(window), 1/rate)
    frames = np.lib.stride_tricks.sliding_window_view(samples, len(window))[::hop]
    power = np.abs(np.fft.rfft(frames*window))**2 * (2/(len(window)*(window @ window)))
    # Median power rejects a ringing partial. A snare's noisy edge is
    # audible well below 6 kHz, even when the treble check is clean.
    band = power[:, (hz >= 700) & (hz < 3500)]
    edge = np.median(band, axis=1)*band.shape[1]
    peaks = np.flatnonzero((edge > 10**(-42/10)) & (edge > .04*power.sum(axis=1)))
    times = []
    for i in peaks:
        if i < 3 or i+1 == len(edge) or (times and i-times[-1] < 9):
            continue
        if edge[i] < edge[i-1] or edge[i] <= edge[i+1]:
            continue
        # A quick rise and release distinguish individual hits from a roar.
        if edge[i-3] < edge[i]/16 and np.min(edge[i+1:i+26]) < edge[i]/16:
            times.append(i)
    return [round((a+1)*hop/rate, 2) for a, c in zip(times, times[2:]) if c-a <= 250]


def check_attacks(label, samples, rate):
    # An isolated kick-like bass crest can belong to a convincing explosion.
    bass = sorted({hit[0] for hit in transients(samples, rate)})
    if bass:
        print(f'{label} bass accents in seconds (listen only): {bass}')
    runs = snare_runs(samples, rate)
    assert not runs, f'{label} check repeated snare-like cracks near {runs} s'


def check_detector():
    # Keep silence, upper metallic notes and slow bass swells legal.
    rate = 44100
    t = np.maximum(0, np.arange(rate)/rate - .25)

    def note(hz, attack, decay):
        return .4 * np.sin(2*np.pi*hz*t) * np.minimum(1, t/attack) * np.exp(-t/decay)

    for hz in (42, 75, 165):
        hits = transients(note(hz, .006, .112), rate)
        assert hits and abs(hits[0][2] - hz) < 3, (hz, hits)
    # The former cannon bank fell steeply in pitch during the attack.
    fall = 63 * (.79 + .76*np.exp(-32*t) + .21*np.exp(-4*t))
    phase = np.cumsum(2*np.pi*fall/rate)
    assert transients(.4*np.sin(phase)*np.minimum(1, t*640)*np.exp(-8*t), rate)
    assert not transients(np.zeros_like(t), rate)
    assert not transients(note(340, .005, .102), rate)
    assert not transients(note(53, .24, .33), rate)
    assert not transients(note(80, .005, .65), rate)
    # Bass accents or an isolated crack must not count as a snare run.
    for sr in (24000, 44100, 48000):
        time = np.arange(sr*4)/sr
        noise = np.random.default_rng(700).normal(size=len(time))

        def burst(at):
            return (time >= at)*np.exp(-np.maximum(time-at, 0)/.058)

        def crack(envelope):
            # Keep even the positive control under the separate treble limits.
            bins = np.fft.rfft(.2*noise*envelope)
            bins[np.fft.rfftfreq(len(time), 1/sr) > 3700] = 0
            return np.fft.irfft(bins)

        one = burst(.2)
        three = one + burst(.71) + burst(1.37)
        assert not snare_runs(.45*np.sin(2*np.pi*80*time)*three, sr)
        assert not snare_runs(crack(one), sr)
        assert not snare_runs(crack(one+burst(1.7)+burst(3.2)), sr)
        roll = crack(three)
        assert all(ok for *_, ok in spectrum(roll, sr))
        assert snare_runs(roll, sr)


def main():
    eclipse = '--eclipse' in sys.argv
    if eclipse:
        sys.argv.remove('--eclipse')
        check_detector()
        check_spectrum_detector()
    url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
    rate, sections = record(url)
    path = Path('review/transients.wav')
    path.parent.mkdir(exist_ok=True)
    with wave.open(str(path), 'wb') as wav:
        wav.setparams((2, 2, rate, 0, 'NONE', ''))
        wav.writeframes((np.clip(np.vstack(sections), -1, 1) * 32767).astype('<i2').tobytes())
    for start, section in zip(STARTS, sections):
        assert np.max(np.abs(section)) < 1, start
        if not eclipse:
            continue
        # Never analyse across a seek boundary in the concatenated WAV.
        check_spectrum(f'seek {start}s', section, rate)
        for side, samples in zip('LR', section.T):
            check_attacks(f'seek {start}s {side}', samples, rate)
            assert not (hits := tonality(samples, rate)), (start, side, hits)
    print(f'{path}: 60 s stereo, finite output below full scale')


if __name__ == '__main__':
    main()

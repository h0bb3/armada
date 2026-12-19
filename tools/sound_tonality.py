"""Find sustained narrow resonances and moving pitched ridges in stereo PCM.

Run without paths for the detector fixtures, or pass WAV files to check them.
Inspect each continuous take separately. Never join across a seek.
"""
from pathlib import Path
import sys
import wave

import numpy as np


def ridges(samples, rate, ms, low, high, share):
    """Estimate peaks a fraction of a bin apart by fitting the log spectrum."""
    size = round(rate * ms / 1000)
    hop = round(rate * .015)
    window = np.hanning(size)
    scale = 2 / (size * (window @ window))
    step = rate / size
    first, last = round(low/step), round(high/step)
    for start in range(0, len(samples)-size+1, hop):
        power = np.abs(np.fft.rfft(samples[start:start+size]*window))**2 * scale
        band = power[first:last]
        peaks = np.flatnonzero((band > power[first-1:last-1]) &
                               (band >= power[first+1:last+1]) &
                               (band > max(1e-6, power.sum()*.003))) + first
        pitches = []
        for i in peaks:
            # Three bins hold almost all the power of a Hann-windowed tone.
            # Require both strong local contrast and a narrow crest. A low
            # spectral centroid or a shifting broadband maximum isn't a note.
            peak = power[i-1:i+2].sum()
            local = power[max(1,i-14):i+15].sum()
            if peak < share*local or power[i] < .42*peak:
                continue
            left, centre, right = np.log(power[i-1:i+2]+1e-25)
            delta = .5*(left-right)/(left-2*centre+right)
            pitches.append(float((i+delta)*step))
        yield (start+size/2)/rate, pitches


def tonality(samples, rate):
    """Return (kind, start seconds, low Hz, high Hz) for persistent tracks."""
    assert rate >= 16000 and np.isfinite(samples).all()
    hits = []
    # Long windows resolve 30–42 Hz, short ones follow fast midrange glides.
    for ms, low, high, share, frames in ((260, 25, 170, .49, 40), (65, 165, 3100, .21, 9)):
        active = []
        for t, peaks in ridges(samples, rate, ms, low, high, share):
            following = []
            for start, track, reported in active:
                if not peaks:
                    break
                hz = min(peaks, key=lambda x: abs(x-track[-1]))
                if abs(hz-track[-1]) > 1.6*1000/ms:
                    continue
                peaks.remove(hz)
                track.append(hz)
                if len(track) >= frames:
                    # Use medians at both ends so one erratic bin can't
                    # turn a steady mode into a sweep.
                    a, b = np.median(track[:3]), np.median(track[-3:])
                    travel = np.abs(np.diff(track)).sum()
                    spread = max(track)-min(track)
                    kind = None
                    if abs(a-b) > max(.072*min(a,b), .8*1000/ms) and abs(a-b) > .67*travel:
                        kind = 'sweep'
                    elif spread < .58*1000/ms:
                        kind = 'resonance'
                    if kind and kind not in reported:
                        hits.append((kind, round(start, 3), round(min(track)), round(max(track))))
                        reported.add(kind)
                    track = track[-frames:]
                    start = t - .015*(len(track)-1)
                following.append((start, track, reported))
            active = following + [(t, [hz], set()) for hz in peaks]
    return hits


def check_detector():
    for rate in (24000, 44100, 48000):
        t = np.arange(rate*2)/rate
        rng = np.random.default_rng(700)
        background = rng.normal(0, .006, t.size)

        def kinds(x):
            return {hit[0] for hit in tonality(x, rate)}

        # The former arrival and a descending weapon, without any production
        # samples. Strictly test the classification as well as detection.
        assert 'sweep' in kinds(.23*np.sin(2*np.pi*(30*t+4*t*t)))
        assert 'sweep' in kinds(.13*np.sin(2*np.pi*(720*t-110*t*t)) + background)
        ring = sum(np.sin(2*np.pi*f*t) for f in (366, 602, 791))
        assert 'resonance' in kinds(.11*ring*np.exp(-4*t)+background)
        assert not kinds(t*0)
        assert not kinds(background)
        burst = np.sin(2*np.pi*560*t)*np.exp(-((t-.3)/.014)**2)
        assert not kinds(burst)
        # A rise in volume over a broad band is allowed.
        spectrum = np.fft.rfft(background)
        spectrum[np.fft.rfftfreq(len(t), 1/rate) > 250] = 0
        assert not kinds(np.fft.irfft(spectrum)*100*np.sin(np.pi*t/2)**2)


def main():
    check_detector()
    print('Tonality detector controls passed')
    failed = []
    for path in map(Path, sys.argv[1:]):
        with wave.open(str(path), 'rb') as wav:
            assert wav.getsampwidth() == 2
            pcm = np.frombuffer(wav.readframes(wav.getnframes()), '<i2') / 32768
            for index, samples in enumerate(pcm.reshape(-1, wav.getnchannels()).T):
                hits = tonality(samples, wav.getframerate())
                if hits:
                    failed.append(f'{path} ch{index+1}: {hits}')
    assert not failed, '\n'.join(failed)


if __name__ == '__main__':
    main()

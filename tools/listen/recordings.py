"""Build the listening session from pinned CC0 field recordings, off line after download."""
import hashlib
from pathlib import Path
import subprocess
import sys

import numpy as np
from scipy import signal
from scipy.ndimage import gaussian_filter1d

# The public HQ previews, not the much larger original masters. See SOURCES.md.
SOURCES = {
    'blast': ('455513_7482766', '5ae180edffed04d44f91089763615f733894ffb368ed6b038722a44874178564'),
    'thunder': ('505113_9395330', '1a0c4e1c05b5a87146ef06fb9cde0f66724c04bac267cf7a071dac8acd5e7a4f'),
    'launch': ('613617_1661766', '5cc81f34caa01674cf71b9c393a321ad1d7ea1a1b730fd348aa2df86cbbc7b05'),
    'gun': ('187767_71257', '4710f7fe566f3367f5630544daceb18a1216dd9c359ccb87fe940bd0c97ee858'),
    'distant': ('415293_8184822', '0f8791da454ba47946ca1b2a417fd52ce27c79b32dbbdab3ee44fa816578258c'),
    'crack': ('594382_13391684', 'eeb96e3f85142e9e6723f11489ec2091f12335c2729fb80af3f9baafeedd61ba'),
}
RATE = 24000
OUT = Path('review/t700')
ROOT = Path(__file__).parent
recordings = {}


def ffmpeg(*args, data=None):
    return subprocess.run(['ffmpeg', '-v', 'error', *args], input=data, check=True,
                          stdout=subprocess.PIPE).stdout


def load():
    OUT.mkdir(exist_ok=True, parents=True)
    for name, (identifier, sha) in SOURCES.items():
        path = OUT / (identifier.split('_')[0] + '.mp3')
        if not path.exists() and '--fetch' in sys.argv:
            url = f'https://cdn.freesound.org/previews/{identifier[:3]}/{identifier}-hq.mp3'
            subprocess.run(['curl', '-fsSL', '--retry', '2', url, '-o', str(path)], check=True)
        if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != sha:
            raise ValueError(f'Check {path} against SOURCES.md. Use --fetch for missing files.')
        raw = ffmpeg('-i', str(path), '-ar', str(RATE), '-ac', '2', '-f', 'f32le', '-')
        recordings[name] = np.frombuffer(raw, '<f4').reshape(-1, 2)


def band(x, lo, hi):
    sos = signal.butter(3, [lo, hi], btype='bandpass', fs=RATE, output='sos')
    return signal.sosfiltfilt(sos, x, axis=0)


def shape(times, keys):
    """Cosine transitions between (time, linear gain) pairs."""
    t, gains = np.asarray(keys).T
    i = np.clip(np.searchsorted(t, times) - 1, 0, len(t) - 2)
    fraction = np.clip((times-t[i])/(t[i+1]-t[i]), 0, 1)
    return gains[i] + (gains[i+1]-gains[i]) * (.5-.5*np.cos(np.pi*fraction))


def soften_bass(x):
    # Geophone rumble has very high crest factors around 40–60 Hz. Ease
    # fast accents into the surrounding pressure without blunting the crack.
    low = band(x, 20, 198)
    frames = low.reshape(-1, RATE//200, 2)
    power = np.mean(frames**2, axis=(1, 2))
    local = gaussian_filter1d(power, 1.65)
    slow = gaussian_filter1d(power, 15)
    trim = np.clip(((slow+1e-8)/(local+1e-8))**.4, .44, 1.7)
    envelope = np.interp(np.arange(len(x)), (np.arange(len(trim))+.5)*(RATE//200), trim)
    return x + low*(envelope[:, None]-1)


class Clip:
    def __init__(self, seconds):
        self.pcm = np.zeros((round(RATE*seconds), 2))
        self.used = set()

    def layer(self, source, start, speed, lo, hi, gain, keys, pan=0):
        """One fixed-speed tape cut. Only level and position move during a cut."""
        self.used.add(source)
        first = round(keys[0][0]*RATE)
        length = round(keys[-1][0]*RATE)-first
        raw = recordings[source]
        begin = round(start*RATE)
        count = (length * round(abs(speed)*100) + 99) // 100
        x = raw[begin:begin + count]
        if speed < 0:
            x = x[::-1]
        assert first+length <= len(self.pcm) and len(x) == count
        x = signal.resample_poly(x, 100, round(abs(speed)*100), axis=0)[:length]
        x = band(x, lo, hi)
        t = (np.arange(length)+first)/RATE
        # Balance each layer by its strongest 50 ms, independent of tape level.
        blocks = x[:len(x)//1200*1200].reshape(-1, 2400)
        x *= gain / np.sqrt(np.max(np.mean(blocks**2, axis=1)))
        x *= shape(t, keys)[:, None]
        if isinstance(pan, list):
            pan = shape(t, pan)
        x[:, 0] *= np.sqrt(1-pan)
        x[:, 1] *= np.sqrt(1+pan)
        self.pcm[first:first+length] += x

    def space(self, amount, seconds):
        # Convolve the dry mid with two different slices of natural thunder
        # decay. Short, diffuse returns without a feedback loop or tuned modes.
        mid = self.pcm.mean(axis=1)
        for side, start in enumerate((5.65, 8.3)):
            i, n = round(start*RATE), round(seconds*RATE)
            ir = band(recordings['thunder'][i:i+n, side], 95, 1550)
            ir *= np.exp(-5*np.arange(n)/n)
            ir[:480] *= np.linspace(0, 1, 480)
            wet = signal.fftconvolve(mid, ir)[:len(mid)]
            self.pcm[:, side] += wet * (amount*np.linalg.norm(mid)/np.linalg.norm(wet))
        self.used.add('thunder')

    def save(self, name, kbps=112):
        x = soften_bass(band(self.pcm, 24, 3050))
        # Leave room for summing and keep both ends click free.
        x[-1200:] *= np.linspace(1, 0, 1200)[:, None]
        x[:120] *= np.linspace(0, 1, 120)[:, None]
        x = .86 * np.tanh(x * (1.55/np.abs(x).max()))
        # Control the broadband fizz generated by saturation as well.
        x = signal.sosfiltfilt(signal.butter(7, 1470, fs=RATE, output='sos'), x, axis=0)
        assert np.isfinite(x).all()
        path = OUT / (name + '.mp3')
        ffmpeg('-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-',
               '-b:a', f'{kbps}k', '-codec:a', 'libmp3lame', str(path), data=x.astype('<f4').tobytes())
        print(name, round(len(x)/RATE, 2), path.stat().st_size, ','.join(sorted(self.used)))
        return path

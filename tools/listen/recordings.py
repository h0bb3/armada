"""Build the listening session from pinned CC0 field recordings, off line after download."""
import hashlib
from pathlib import Path
import subprocess
import sys
import wave

import numpy as np
from scipy import signal
from scipy.ndimage import gaussian_filter1d

# The public HQ previews, not the much larger original masters. See SOURCES.md.
SOURCES = {
    'demolition': ('125937_296888', '5126440c3dce6de5098c7abec3232a4c0676bfcf501c8b7f9b4fd41859d6ccc9'),
    'dynamite': ('160797_1241124', '7a1b34d1e3bc0fd9cb4fd99d68520037a9e988a33befc12dcca82f91c4153607'),
    'thunder': ('505113_9395330', '1a0c4e1c05b5a87146ef06fb9cde0f66724c04bac267cf7a071dac8acd5e7a4f'),
    'launch': ('613617_1661766', '5cc81f34caa01674cf71b9c393a321ad1d7ea1a1b730fd348aa2df86cbbc7b05'),
    'pass': ('329029_4361321', 'e2501227d0e79d077dc82e6f2fb8bfaa8cf97fd1e2dab13da3663123a63602e5'),
    'distant': ('415293_8184822', '0f8791da454ba47946ca1b2a417fd52ce27c79b32dbbdab3ee44fa816578258c'),
    'arrow': ('388036_7280678', 'b7178cc5ec5944ca9c539645091a256095580c4e3e5d081aa5e3ee899e5514c0'),
}
RATE = 24000
OUT = Path('review/t700')
ROOT = Path(__file__).parent
recordings = {}


def ffmpeg(*args):
    return subprocess.run(['ffmpeg', '-v', 'error', *args], check=True,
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
        raw = ffmpeg('-i', str(path), '-ar', str(RATE), '-ac', '1', '-f', 'f32le', '-')
        recordings[name] = np.frombuffer(raw, '<f4')


def band(x, lo, hi):
    sos = signal.butter(3, [lo, hi], btype='bandpass', fs=RATE, output='sos')
    return signal.sosfiltfilt(sos, x, axis=0)


def shape(times, keys):
    """Cosine transitions between (time, linear gain) pairs."""
    t, gains = np.asarray(keys).T
    i = np.clip(np.searchsorted(t, times) - 1, 0, len(t) - 2)
    fraction = np.clip((times-t[i])/(t[i+1]-t[i]), 0, 1)
    return gains[i] + (gains[i+1]-gains[i]) * (.5-.5*np.cos(np.pi*fraction))


class Clip:
    def __init__(self, seconds):
        self.pcm = np.zeros(round(RATE*seconds))
        self.used = set()

    def layer(self, source, start, speed, lo, hi, gain, keys):
        """One fixed-speed tape cut. The envelope changes level only."""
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
        x *= shape(t, keys)
        # Match the strongest 50 ms after fades. A wind blast beyond the
        # edit point must not determine how loud the usable part sounds.
        blocks = x[:len(x)//1200*1200].reshape(-1, 1200)
        x *= gain / np.sqrt(np.max(np.mean(blocks**2, axis=1)))
        self.pcm[first:first+length] += x

    def save(self, name):
        x = band(self.pcm, 42, 2350)
        # Reduce only sustained overloads. A short pressure front can keep
        # its shape. No distortion, MP3 re-encoding or stereo sample pairs.
        rms = np.sqrt(np.mean(x.reshape(-1, RATE//200)**2, axis=1))
        level = gaussian_filter1d(rms, 8)
        gain = 1 / np.maximum(1, level/(.56*level.max()))**.5
        x *= np.interp(np.arange(len(x)), (np.arange(len(gain))+.5)*(RATE//200), gain)
        x = signal.sosfiltfilt(signal.butter(6, 1580, fs=RATE, output='sos'), x)
        # 8 kHz linear PCM leaves room above the filter and fits the entire
        # two-minute session into one private, offline page.
        x = signal.resample_poly(x, 1, 3)
        x[-320:] *= np.linspace(1, 0, 320)
        x[:48] *= np.linspace(0, 1, 48)
        assert np.isfinite(x).all() and np.max(np.abs(x)) > .001
        path = OUT / (name + '.wav')
        with wave.open(str(path), 'wb') as wav:
            wav.setparams((1, 2, 8000, 0, 'NONE', ''))
            wav.writeframes(np.rint(x*(27500/np.max(np.abs(x)))).astype('<i2').tobytes())
        print(name, round(len(x)/8000, 2), path.stat().st_size, ','.join(sorted(self.used)))
        return path

"""A small studio for the music of Armada Fleet: a sampler for the recorded
instruments, a few synthesizer voices, a hall and a mixing desk."""
import functools, re
import numpy as np
from numba import njit
from scipy.signal import butter, fftconvolve, sosfilt, sosfiltfilt
from samples import SETS, DRUMS, SR, pitch, read

rng = np.random.default_rng(7)
STEPS = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11}
def m(name):
    """MIDI number of a note name, C4 is 60."""
    if isinstance(name, (int, float)): return name
    a, o = re.match(r'([A-G][#b]?)(-?\d)', name).groups(); return STEPS[a] + 12 * (int(o) + 1)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)

def low(x, f, order=2): return sosfilt(butter(order, min(f, SR * .45), 'low', fs=SR, output='sos'), x, axis=0)
def high(x, f, order=2): return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x, axis=0)
def shelf(x, f, db):
    """Lifts or lowers everything above f (below -f when f is negative)."""
    g = 10 ** (db / 20) - 1
    return x + g * (high(x, f, 1) if f > 0 else low(x, -f, 1))
def bell(x, f, db, width=1.):
    lo, hi = f / 2 ** (width / 2), f * 2 ** (width / 2)
    return x + (10 ** (db / 20) - 1) * sosfilt(butter(1, [lo, hi], 'band', fs=SR, output='sos'), x, axis=0)

# ---- recorded instruments ---------------------------------------------------
@functools.lru_cache(None)
def zones(kind):
    """The notes of an instrument as [midi, [takes]], in tune with each other."""
    folder, files = SETS[kind]; out = {}
    raw = [(f, read(folder + f + '.wav')) for f in files]
    found = [69 + 12 * np.log2(pitch(x) / 440) for _, x in raw]
    named = [re.search(r'_([A-G]#?\d)(?:_|$)', f) for f, _ in raw]
    if all(named):
        # Trust the names for the octave and the ear for the cents.
        ids = [m(n[1]) for n in named]; off = np.median([12 * round((a - b) / 12) for a, b in zip(found, ids)])
        found = [i + off + ((a - i + 6) % 12 - 6 if abs((a - i + 6) % 12 - 6) < .6 else 0) for a, i in zip(found, ids)]
    for a, (f, x) in zip(found, raw): out.setdefault(round(a), []).append((a, x))
    return sorted(out.items())

@functools.lru_cache(4000)
def take(kind, note, turn):
    near = min(zones(kind), key=lambda z: abs(z[0] - note))[1]
    a, x = near[turn % len(near)]; ratio = 2 ** ((note - a) / 12)
    at = np.arange(0, len(x) - 2, ratio); i = at.astype(int); f = (at - i)[:, None].astype('float32')
    # A curve through four samples keeps the top of the sound.
    p0, p1, p2, p3 = x[np.maximum(i - 1, 0)], x[i], x[np.minimum(i + 1, len(x) - 1)], x[np.minimum(i + 2, len(x) - 1)]
    return (p1 + .5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)))).astype('float32')

def held(x, n, skip=.55, fade=.5):
    """At least n samples of a long note, bowed again under a crossfade."""
    if len(x) >= n: return x[:n]
    env = np.convolve(np.abs(x).max(1), np.ones(2205) / 2205, 'same'); alive = np.flatnonzero(env > env.max() * .3)[-1]
    end = max(int(1.2 * SR), alive - int(.15 * SR)); a = int(skip * SR); w = min(int(fade * SR), (end - a) // 3)
    if w < 200: return np.pad(x, ((0, n - len(x)), (0, 0)))
    out = [x[:end]]; size = end; up = np.sin(np.linspace(0, np.pi / 2, w))[:, None].astype('float32')
    while size < n:
        part = x[a:end].copy(); last = out[-1] = out[-1].copy()
        last[-w:] = last[-w:] * up[::-1] + part[:w] * up; out.append(part[w:]); size += len(part) - w
    return np.concatenate(out)[:n]

turns = {}
def play(kind, note, dur, vel=.8, attack=.01, release=.25, dark=0):
    note = m(note); k = turns[kind] = turns.get(kind, 0) + 1
    x = take(kind, note, k); n = int((dur + release) * SR)
    short = 'spic' in kind or 'stac' in kind or kind in ('harp', 'piano', 'glock', 'timpani')
    x = (x[:n] if short else held(x, n)).copy()
    a = max(8, int(attack * SR)); x[:a] *= np.linspace(0, 1, a)[:len(x), None] ** 1.3
    r = int(release * SR); off = int(dur * SR)
    if len(x) > off: q = len(x) - off; x[off:] *= np.exp(-np.arange(q) / (r * .32))[:, None] * np.linspace(1, 0, q)[:, None] ** .5
    if vel < .75 or dark: x = low(x, 900 + 9000 * vel ** 1.6 * (1 - dark), 1)
    return x * vel

@functools.lru_cache(None)
def drumtake(kind, i): d, l = DRUMS[kind]; return read(d + l[i % len(l)] + '.wav')
def hit(kind, vel=.8, tune=0, i=None):
    k = turns[kind] = turns.get(kind, 0) + 1
    x = drumtake(kind, k if i is None else i)
    if tune: at = np.arange(0, len(x) - 1, 2 ** (tune / 12)); x = np.stack([np.interp(at, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    return (low(x, 700 + 14000 * vel ** 1.5, 1) if vel < .8 else x) * vel

# ---- synthesizer ------------------------------------------------------------
@njit(cache=True)
def _saw(f, phase, width):
    """A saw, or a pulse with that width, without the folding of a naive one."""
    n = len(f); out = np.empty(n)
    def corner(t, d):
        if t < d: t /= d; return t + t - t * t - 1
        if t > 1 - d: t = (t - 1) / d; return t * t + t + t + 1
        return 0.
    for i in range(n):
        d = f[i] / SR; phase += d
        if phase >= 1: phase -= 1
        v = 2 * phase - 1 - corner(phase, d)
        if width > 0:
            q = phase + width
            if q >= 1: q -= 1
            v = (v - (2 * q - 1 - corner(q, d))) * .7
        out[i] = v
    return out
@njit(cache=True)
def _ladder(x, cut, res, drive):
    """Four poles with a soft knee, twice for every sample."""
    a = b = c = d = 0.; out = np.empty(len(x))
    for i in range(len(x)):
        g = 1 - np.exp(-np.pi * min(cut[i], 16000.) / SR)
        for _ in range(2):
            u = np.tanh(drive * x[i] - res * d)
            a += g * (u - a); b += g * (a - b); c += g * (b - c); d += g * (c - d)
        out[i] = d
    return out * (1 + res * .4) / drive ** .5

def env(n, attack, decay, sustain, off, release):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(attack, 1e-4)) * (sustain + (1 - sustain) * np.exp(-np.maximum(0, t - attack) / decay))
    k = int(off * SR)
    if k < n: e[k:] = e[k] * np.exp(-(t[k:] - t[k]) / release)
    return e
def synth(note, dur, vel=.8, voices=5, spread=.12, wide=.8, cut=1800, peak=0, decay=.4, res=.6, attack=.01, release=.25, sustain=1., hold=.5, sub=0., pulse=0., drive=1.1, glide=None, vibrato=0.):
    """One note: detuned saws through a filter that opens and closes."""
    n = int((dur + release * 5) * SR); t = np.arange(n) / SR; note = m(note)
    bend = np.zeros(n) if glide is None else (m(glide) - note) * np.exp(-t / .045)
    bend = bend + vibrato * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / .7) ** 2
    out = np.zeros((n, 2)); e = env(n, attack, hold, sustain, dur, release)
    f = cut * (1 + .5 * vel) + peak * vel * np.exp(-t / decay)
    for k in range(voices):
        u = 0 if voices == 1 else 2 * k / (voices - 1) - 1
        x = _saw(hz(note + bend + u * spread + rng.normal(0, .012)), rng.random(), pulse)
        p = .5 + .5 * wide * u * (1 if k % 2 else -1) if voices > 1 else .5
        out[:, 0] += x * np.cos(p * np.pi / 2); out[:, 1] += x * np.sin(p * np.pi / 2)
    out /= voices ** .5
    if sub: s = np.sin(2 * np.pi * np.cumsum(hz(note + bend - 12)) / SR) * sub; out += s[:, None]
    for c in (0, 1): out[:, c] = _ladder(out[:, c], f, res, drive)
    return (out * (e * vel)[:, None]).astype('float32')
def sine(note, dur, vel=.8, attack=.02, release=.2):
    n = int((dur + release * 5) * SR); t = np.arange(n) / SR; f = hz(m(note))
    x = (np.sin(2 * np.pi * f * t) + .16 * np.sin(4 * np.pi * f * t)) * env(n, attack, 1, 1, dur, release) * vel
    return np.stack([x, x], 1).astype('float32')
def kick(vel=.9, f=47, sweep=170, length=.42):
    t = np.arange(int(length * 1.6 * SR)) / SR; ph = 2 * np.pi * (f * t + sweep * .028 * (1 - np.exp(-t / .028)))
    x = np.tanh(1.7 * np.sin(ph) * np.exp(-t / (length * .42))) + .22 * np.exp(-t / .003) * rng.normal(0, 1, len(t)); return np.stack([x, x], 1) * vel * .8
def noise(vel=.5, lo=2500, hi=12000, length=.09, attack=.001):
    t = np.arange(int(length * 6 * SR)) / SR; x = rng.normal(0, .35, (len(t), 2)) * (np.minimum(1, t / attack) * np.exp(-t / length))[:, None]
    return high(low(x, hi), lo) * vel

# ---- rooms and the desk -----------------------------------------------------
@functools.lru_cache(None)
def room(length=2.8, bright=5200, first=.018):
    """A hall: the low end rings longest, the top is gone first."""
    r = np.random.default_rng(3); n = int(length * 1.25 * SR); t = np.arange(n) / SR; x = np.zeros((n, 2))
    edges = [60, 200, 500, 1200, 2600, 5200, 11000]; take = [1.0, 1.05, 1., .82, .6, .34]
    for (a, b), k in zip(zip(edges, edges[1:]), take):
        w = sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), r.normal(0, 1, (n, 2)), axis=0)
        x += w * (np.exp(-6.9 * t / (length * k)) * (1 if a < bright else .5))[:, None]
    x *= np.minimum(1, t / .035)[:, None] ** .7
    for i in range(14): k = int((first + .006 * i + r.random() * .01) * SR); x[k, r.integers(2)] += 2.6 * r.choice([-1, 1]) * .86 ** i
    x = np.pad(x, ((int(first * SR), 0), (0, 0))); return x / np.sqrt((x ** 2).sum(0).mean())
def verb(x, amount=.3, **k):
    ir = room(**k); wet = np.stack([fftconvolve(x[:, c], ir[:, c]) for c in (0, 1)], 1)[:len(x)]
    return x + amount * high(wet, 110, 1)
def echo(x, time, feed=.4, amount=.35, cut=2600):
    """Left, right, left. Each repeat is darker."""
    d = int(time * SR); out = x.copy(); tap = high(low(x, cut), 250)
    for k in range(1, 9):
        tap = low(tap, cut) * (feed if k > 1 else amount); s = np.zeros_like(x)
        if k * d >= len(x): break
        s[k * d:] = tap[:len(x) - k * d]; w = .85 if k % 2 else .15; mid = s.mean(1)
        out[:, 0] += mid * w * 1.2; out[:, 1] += mid * (1 - w) * 1.2
    return out
@njit(cache=True)
def _follow(level, up, down):
    e = 0.; out = np.empty(len(level))
    for i in range(len(level)): k = up if level[i] > e else down; e += k * (level[i] - e); out[i] = e
    return out
def glue(x, at=-18, ratio=2., up=.02, down=.2):
    e = 20 * np.log10(_follow(np.abs(x).max(1).astype('float64'), 1 - np.exp(-1 / (up * SR)), 1 - np.exp(-1 / (down * SR))) + 1e-6)
    return x * (10 ** (-np.maximum(0, e - at) * (1 - 1 / ratio) / 20))[:, None]
def ceiling(x, top=.89):
    """Nothing passes the top, and what is below two thirds of it is left alone."""
    k = top * .66; a = np.abs(x); return np.where(a <= k, x, np.sign(x) * (k + (top - k) * np.tanh((a - k) / (top - k))))

class Desk:
    """A piece of music with a length in bars. What rings on past the end of a
    loop is heard under its beginning."""
    def __init__(self, bpm, bars, beats=4, tail=5.):
        self.bpm, self.bars, self.beats = bpm, bars, beats
        self.long = bars * beats * 60 / bpm; self.n = round(self.long * SR); self.tail = int(tail * SR); self.buses = {}
    def at(self, bar, beat=0): return (bar * self.beats + beat) * 60 / self.bpm
    def len(self, beats): return beats * 60 / self.bpm
    def put(self, bus, x, bar, beat=0, gain=1., pan=0., late=.0):
        t = self.at(bar, beat) + late; b = self.buses.setdefault(bus, np.zeros((self.n + self.tail, 2)))
        i = int(round(t * SR))
        if i < 0: i += self.n
        x = x[:len(b) - i]; l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
        b[i:i + len(x), 0] += x[:, 0] * gain * l; b[i:i + len(x), 1] += x[:, 1] * gain * r
    def note(self, bus, kind, name, bar, beat, beats, vel=.8, gain=1., pan=0., loose=.008, **k):
        late = rng.normal(0, loose) if loose else 0
        self.put(bus, play(kind, name, self.len(beats), vel * (1 + rng.normal(0, .05) if loose else 1), **k), bar, beat, gain, pan, late)
    def out(self, bus):
        x = self.buses.get(bus)
        if x is None: x = np.zeros((self.n + self.tail, 2))
        return x
    def wrap(self, x, loop=True):
        if not loop: return x
        y = x[:self.n].copy(); rest = x[self.n:]; k = min(len(rest), self.n); y[:k] += rest[:k]; return y

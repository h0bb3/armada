# /// script
# dependencies = ["numpy", "scipy"]
# ///
"""Cut the arsenal and shield sounds from pinned CC0 recordings into clips.js.

uv run tools/listen/arsenal.py --fetch          build direction A into the game
uv run tools/listen/arsenal.py --direction b    build the electric direction
Listening copies stay in the ignored review folder.
"""
import argparse
import base64
import concurrent.futures
import hashlib
import json
from pathlib import Path
import re
import subprocess

import numpy as np
from scipy import signal

SOURCES = {
    'tank': ('239135_71257', '1f1a42248042'),
    'strike': ('434359_197070', '1eb7ddad74d7'),
    'cannon': ('187767_71257', '4710f7fe566f'),
    'tesla': ('362975_6668765', 'c60718484cc6'),
    'discharge': ('415962_6668765', 'be3537b032cd'),
    'ladder': ('449013_1036771', '6fd5cbf0c82b'),
    'drone': ('677833_5287430', 'd3e71841baf6'),
    'flyby': ('524331_630102', '10f54b3bb60f'),
    'pass': ('329029_4361321', 'e2501227d0e7'),
    'glass': ('349905_4557960', '9a5e28408bfa'),
    'ice': ('329744_4361321', '9f574e420282'),
    'crack': ('840628_16682330', '3104c195a1c9'),
    'rolling': ('581125_9395330', 'b9df1ba92664'),
}
RATE = 44100
MONO = ('drivercharge', 'arccharge', 'archop', 'vortexcharge', 'swarm', 'prismcharge', 'embed', 'splinter', 'rcs')
OUT = Path('review/t756/audio')
CLIPS = Path('src/audio/clips.js')
raw = {}


def ffmpeg(*args, data=None):
    return subprocess.run(['ffmpeg', '-v', 'error', *args], input=data, check=True, stdout=subprocess.PIPE).stdout


def pcm(*source, data=None):
    return np.frombuffer(ffmpeg(*source, '-ar', str(RATE), '-ac', '2', '-f', 'f32le', '-', data=data), '<f4').reshape(-1, 2).astype(float)


def load(fetch, sources):
    folder = OUT/'raw'
    folder.mkdir(exist_ok=True, parents=True)

    def one(item):
        name, (identifier, sha) = item
        number = identifier.split('_')[0]
        path = folder/(number+'.mp3')
        if not path.exists() and fetch:
            url = f'https://cdn.freesound.org/previews/{int(number)//1000}/{identifier}-hq.mp3'
            subprocess.run(['curl', '-fsSL', '--retry', '2', url, '-o', str(path)], check=True)
        if not path.exists() or not hashlib.sha256(path.read_bytes()).hexdigest().startswith(sha):
            raise ValueError(f'Check {path} against SOURCES.md. Use --fetch for missing files.')
        return name, pcm('-t', '45', '-i', str(path))
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        raw.update(pool.map(one, sources.items()))


def curve(t, keys):
    x, y = np.asarray(keys, float).T
    return np.interp(t, x, y)


class Cut:
    def __init__(self, seconds):
        self.x = np.zeros((round(RATE*seconds), 2))

    def add(self, source, start, gain, keys, speed=1, lo=30, hi=17500, width=1, reverse=False, wobble=None):
        """keys is the level curve. speed may be a curve of its own."""
        first = round(keys[0][0]*RATE)
        n = min(round(keys[-1][0]*RATE), len(self.x))-first
        t = np.arange(n)/RATE+keys[0][0]
        rate = curve(t, speed) if isinstance(speed, list) else np.full(n, float(speed))
        at = np.concatenate([[0], np.cumsum(rate)[:-1]])
        if reverse:
            at = at[-1]-at
        data = raw[source] if isinstance(source, str) else source
        at += start*RATE
        assert at.max() < len(data)-1, (source, at.max()/RATE)
        grid = np.arange(len(data))
        y = np.stack([np.interp(at, grid, data[:, c]) for c in range(2)], 1)
        sos = signal.butter(2, [lo, min(hi, RATE*.45)], 'bandpass', fs=RATE, output='sos')
        y = signal.sosfilt(sos, y, axis=0)
        mid = y.mean(1, keepdims=True)
        y = mid+(y-mid)*width
        y *= curve(t, keys)[:, None]
        if wobble:
            rate_, depth = wobble
            y *= (1-depth*(.5+.5*np.cos(2*np.pi*np.cumsum(curve(t, rate_) if isinstance(rate_, list) else np.full(n, rate_))/RATE)))[:, None]
        loud = np.sqrt(np.convolve((y**2).mean(1), np.ones(1764)/1764, 'same').max())
        self.x[first:first+n] += y*gain/max(loud, 1e-9)
        return self

    def master(self, drive=1.5, fade=.12):
        y = self.x/np.sqrt(np.convolve((self.x**2).mean(1), np.ones(1764)/1764, 'same').max())
        # Tape-style saturation gives the bass overtones that small speakers keep.
        y = np.tanh(y*drive*.42)
        n = round(fade*RATE)
        y[-n:] *= np.cos(np.linspace(0, np.pi/2, n))[:, None]**2
        return y*.89/np.abs(y).max()


def onset(name, start, end):
    """First sample above 30 % of the local peak, so hits land on the frame."""
    x = np.abs(raw[name][round(start*RATE):round(end*RATE)]).max(1)
    return start+np.argmax(x > .3*x.max())/RATE


def build(direction):
    film = direction == 'a'
    bang, tank, gun = onset('crack', .3, 1.2), onset('tank', 6.4, 7.2), onset('cannon', 5.8, 7)
    snap = onset('discharge', 7, 7.6)
    out = {}
    c = Cut(1.72)
    c.add('tesla', 3, .55, [(0, 0), (.01, .2), (.3, .17), (1.2, .55), (1.66, 1), (1.7, 0)], [(0, .32), (1.1, .75), (1.7, 1.9)], 60, 9000, wobble=([(0, 5), (1.7, 31)], .72))
    c.add('pass', 6.2, .75, [(0, 0), (.01, .12), (1, .4), (1.66, 1), (1.7, 0)], [(0, .5), (1.7, 1.5)], 40, 700, reverse=True)
    if not film:
        c.add('drone', 12, .5, [(0, 0), (1.66, 1), (1.7, 0)], [(0, .35), (1.7, 2.4)], 120, 9000)
    out['drivercharge'] = c.master(1.2, .02), 80

    c = Cut(2.7)
    if film:
        c.add('crack', bang, 1, [(0, 1), (.12, .8), (.9, .28), (2.6, 0)], .82)
        c.add('tank', tank, 1.05, [(0, 1), (.3, .7), (1.5, 0)], .62, 28, 5200)
        c.add('cannon', gun, .9, [(0, 1), (.5, .5), (1.9, 0)], .4, 26, 420, .3)
        c.add('strike', 3.2, .3, [(.1, 0), (.5, 1), (2.6, 0)], .8, 45, 2400)
    else:
        c.add('discharge', snap, .8, [(0, 1), (.07, .6), (.5, 0)], .7, 150)
        c.add('crack', bang, .8, [(0, 1), (.2, .45), (1.2, 0)], [(0, 1.7), (.5, .7), (2.7, .4)])
        c.add('cannon', gun, 1.15, [(0, 1), (.7, .6), (2.2, 0)], [(0, .6), (1.2, .32), (2.7, .3)], 26, 600, .3)
        c.add('tesla', 9, .3, [(.05, 0), (.2, 1), (1.4, 0)], [(0, 1.6), (1.6, .35)], 90, 7000)
    out['driver'] = c.master(2), 176

    c = Cut(1.5)
    c.add('tank', onset('tank', 8.3, 9), 1, [(0, 1), (.25, .5), (1.2, 0)], .8, 32)
    c.add('strike', onset('strike', 2.9, 3.4), .7, [(0, 1), (.5, .4), (1.45, 0)], .74, 30, 4200)
    c.add('glass', .08, .22, [(.02, 0), (.05, 1), (.9, 0)], .72, 900)
    out['driverhit'] = c.master(1.9), 128

    c = Cut(.64)
    c.add('ladder', 1.9, .7, [(0, 0), (.008, .3), (.3, .4), (.6, 1), (.63, 0)], [(0, .7), (.63, 1.8)], 90, 12000)
    c.add('tesla', 14, .4, [(0, 0), (.008, .25), (.6, 1), (.63, 0)], [(0, .6), (.63, 1.7)], 200, 9000)
    out['arccharge'] = c.master(1.2, .02), 80

    c = Cut(1.35)
    # Bursts follow the visible 26 Hz restrikes until the arc opens at 0.72 s.
    if film:
        c.add('crack', bang, 1, [(0, 1), (.1, .55), (.55, .15), (1.3, 0)], 1.32, 45)
        c.add('discharge', snap, .75, [(0, 1), (.3, .75), (.7, .7), (.76, 0)], .84, 120, wobble=(26, .55))
        c.add('cannon', gun, .8, [(0, 1), (.3, .3), (.8, 0)], .7, 32, 380, .3)
    else:
        c.add('discharge', snap, 1, [(0, 1), (.3, .85), (.7, .8), (.76, 0)], 1.22, 180, wobble=(26, .8))
        c.add('tesla', 27.9, .8, [(0, 1), (.7, .8), (.77, 0)], .5, 60, 11000, wobble=(13, .4))
        c.add('crack', bang, .5, [(0, 1), (.15, 0)], 2)
    c.add('ladder', 2.3, .22, [(.6, 0), (.74, 1), (1.3, 0)], .6, 80, 6000)
    out['arcbolt'] = c.master(1.7), 144

    c = Cut(.42)
    c.add('discharge', snap, .8, [(0, 1), (.1, .5), (.4, 0)], 1.1, 90, wobble=(26, .4))
    c.add('crack', bang, .8, [(0, 1), (.08, .4), (.35, 0)], 1.8, 60)
    out['archop'] = c.master(1.7, .05), 96

    c = Cut(7.9)
    whole = [(0, 0), (.008, .6), (.25, 1), (6.9, 1), (7.8, 0)]
    speeds = ((10, .62, .8), (17, .74, .7), (24, .53, .8)) if film else ((10, 1, .8), (17, 1.32, .7), (24, .83, .7))
    for i, (start, speed, gain) in enumerate(speeds):
        turns = [(k*.65, speed*(1+.13*np.sin(k*1.9+i*2.1))) for k in range(13)]
        c.add('drone', start, gain, whole, turns, 70 if film else 140, 9500, 1.4, wobble=(1.1+i*.37, .55))
    for i, at in enumerate((.9, 2.6, 4.1, 5.7)):
        c.add('flyby', (.35, 9.3, 17, .35)[i], .8, [(at, 0), (at+.45, 1), (at+1.1, 0)], .7 if film else 1.1, 90, 11000)
    out['swarm'] = c.master(1.3, .5), 96

    c = Cut(1.08)
    c.add('pass', 6.4, .9, [(0, 0), (.01, .3), (.7, .5), (1.04, 1), (1.07, 0)], [(0, .6), (1.07, 1.5)], 36, 2600, reverse=True, wobble=([(0, 4), (1.07, 19)], .5))
    c.add('ladder', 2, .3, [(0, 0), (.01, .3), (1.04, 1), (1.07, 0)], [(0, .4), (1.07, 1.1)], 120, 9000)
    out['vortexcharge'] = c.master(1.2, .02), 80

    c = Cut(4.1)
    body = [(0, 1), (.35, .72), (3.3, 1), (4, 0)]
    c.add('pass', 5.4, 1, body, .62 if film else .85, 34, 3200, 1.5, wobble=(3.5, .62))
    c.add('rolling', 4.6, .7 if film else .35, body, .5, 30, 700, wobble=(1.75, .4))
    c.add('tesla', 6, .16 if film else .6, body, [(0, .5), (4, .8)], 160, 9500, 1.4, wobble=(7, .7))
    c.add('cannon', gun, .8, [(0, 1), (.3, .6), (.9, 0)], .5, 30, 800)
    out['vortex'] = c.master(1.5, .3), 112

    c = Cut(1.9)
    c.add('strike', onset('strike', 2.9, 3.4), 1, [(0, 1), (.3, .8), (1.8, 0)], .55, 28, 3600)
    c.add('pass', 6.5, .75, [(0, .5), (.12, 1), (1.4, 0)], [(0, 1.5), (1.8, .5)], 40, 4200, 1.6)
    c.add('discharge', snap, .4 if film else .8, [(0, 1), (.6, .5), (1.3, 0)], .8, 160, wobble=(17, .7))
    out['vortexhit'] = c.master(1.9), 128

    # The third fleet: glass and ice for the crystals, thunder underneath.
    c = Cut(1.37)
    c.add('glass', .5, .6, [(0, 0), (.01, .15), (1.3, 1), (1.35, 0)], [(0, .3), (1.35, .8)], 300, 12000, 1.5, reverse=True)
    c.add('tesla', 4, .5, [(0, 0), (.01, .15), (.8, .4), (1.33, 1), (1.35, 0)], [(0, .4), (1.35, 1.5)], 70, 8000, wobble=([(0, 6), (1.35, 28)], .6))
    c.add('pass', 6.2, .5, [(0, 0), (.01, .1), (1.33, 1), (1.35, 0)], [(0, .5), (1.35, 1.4)], 40, 600, reverse=True)
    out['prismcharge'] = c.master(1.2, .02), 80

    c = Cut(1.2)
    c.add('discharge', snap, .6, [(0, 1), (.12, .5), (.6, .55), (1.14, 1), (1.19, 0)], [(0, .7), (1.19, 1.25)], 110, 13000, 1.4, wobble=(34, .45))
    c.add('tesla', 9, .7, [(0, .8), (.2, .5), (1.14, 1), (1.19, 0)], [(0, .55), (1.19, 1.3)], 60, 9000, wobble=(17, .35))
    c.add('cannon', gun, .75, [(0, 1), (.3, .4), (.8, 0)], .55, 30, 500, .3)
    c.add('glass', .3, .25, [(0, .6), (.1, .3), (1.14, 1), (1.19, 0)], .9, 900, 15000, 1.7)
    out['prism'] = c.master(1.5, .03), 128

    c = Cut(1.7)
    c.add('crack', bang, 1, [(0, 1), (.12, .6), (.8, .15), (1.6, 0)], .95, 40)
    c.add('strike', onset('strike', 2.9, 3.4), .6, [(0, 1), (.4, .5), (1.6, 0)], .68, 30, 3600)
    c.add('glass', .1, .5, [(0, 1), (.3, .7), (1.6, 0)], .8, 400, 15000, 1.7)
    c.add('discharge', snap, .3, [(0, 1), (.5, 0)], .9, 200, wobble=(26, .6))
    out['prismhit'] = c.master(1.9), 128

    # Twelve needles leave in 0.6 s.
    c = Cut(1.6)
    for i in range(12):
        at = i*.055
        c.add('ice', onset('ice', 3.8, 4.2), .55-.02*i, [(at, 1), (at+.2, 0)], .72+.05*(i*5 % 7), 180, 13000, 1.5)
        c.add('cannon', gun, .4-.02*i, [(at, 1), (at+.16, 0)], .95+.04*(i % 3), 45, 1400, .5)
    c.add('pass', 6.3, .5, [(0, .3), (.4, 1), (1.55, 0)], [(0, .9), (1.6, 1.5)], 120, 6000, 1.5)
    out['shard'] = c.master(1.7), 112

    c = Cut(.32)
    c.add('ice', onset('ice', 4.8, 5.2), .8, [(0, 1), (.05, .6), (.3, 0)], .8, 160, 13000)
    c.add('tank', onset('tank', 8.3, 9), .8, [(0, 1), (.05, .5), (.26, 0)], 1.35, 60, 2600)
    out['embed'] = c.master(1.7, .05), 96

    c = Cut(1.5)
    c.add('tank', tank, 1, [(0, 1), (.2, .55), (1.1, 0)], .75, 32, 6000)
    c.add('glass', .08, .6, [(0, 1), (.35, .7), (1.4, 0)], .9, 300, 15000, 1.7)
    c.add('crack', bang, .7, [(0, 1), (.1, .4), (.7, 0)], 1.2, 45)
    out['shardhit'] = c.master(1.9), 128

    c = Cut(.62)
    c.add('crack', bang, .8, [(0, 1), (.08, .5), (.45, 0)], 1.35, 45)
    c.add('glass', .1, .6, [(0, 1), (.15, .6), (.6, 0)], 1.15, 350, 15000, 1.6)
    c.add('cannon', gun, .6, [(0, 1), (.3, 0)], .8, 35, 700, .4)
    out['splinter'] = c.master(1.8, .08), 96

    # Cold gas from a large hull: a valve knock, then a soft rush.
    c = Cut(1.1)
    c.add('pass', 6.4, 1, [(0, .9), (.05, 1), (.5, .7), (1.08, 0)], 1.6, 260, 7000, .8)
    c.add('tank', onset('tank', 8.3, 9), .5, [(0, 1), (.09, 0)], 1.2, 70, 1500)
    out['rcs'] = c.master(1.1, .2), 80

    # The field lets go: a dull thump, the hum dying under it and only a trace
    # of splinters. It happens every other second, so it must not ring out.
    c = Cut(1.15)
    c.add('tank', tank, 1, [(0, 1), (.12, .6), (.7, 0)], .66, 32, 1500)
    c.add(old('collapse'), 0, .6, [(0, 1), (.3, .7), (1.05, 0)], 1, 40, 2600)
    c.add('tesla', 20, .3, [(0, 1), (.2, .6), (.9, 0)], [(0, 1.1), (.9, .35)], 70, 1700)
    c.add('glass', .1, .12, [(0, 1), (.12, .5), (.5, 0)], .62, 300, 4200, 1.3)
    out['shatter'] = c.master(1.5, .3), 96

    # Plates lock in along the hull. A quiet run of ice ticks, then a soft close.
    c = Cut(2.2)
    ticks = [onset('ice', a-.2, a+.2) for a in (1.1, 4, 5, 6.5, 8.8)]
    for i in range(17):
        at = 2*(i/17)**.86+.02
        c.add('ice', ticks[i*3 % 5], .3+.03*i, [(at, 1), (at+.11, 0)], 1.1+.05*(i*7 % 6), 300, 14000, 1.4)
    c.add('tesla', 20, .3, [(0, 0), (.01, .1), (1.6, 1), (2.1, 0)], [(0, .4), (2.1, 1)], 100, 3600)
    out['reboot'] = c.master(1.1, .15), 72
    return out


def table():
    text = CLIPS.read_text()
    lengths = json.loads(re.search(r'const lengths=(\{.*?\});', text, re.S)[1])
    data = base64.b64decode(re.search(r"const mix='([^']*)'", text)[1])
    clips, start = {}, 0
    for name, size in lengths.items():
        clips[name] = data[start:start+size]
        start += size
    return text, clips


def old(name):
    return np.pad(pcm('-i', 'pipe:0', data=table()[1][name]), ((0, 8), (0, 0)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch', action='store_true')
    parser.add_argument('--direction', choices='ab', default='a')
    parser.add_argument('--only', nargs='+', help='Build these clips and leave the others untouched')
    parser.add_argument('--listen', action='store_true', help='Only write listening copies')
    args = parser.parse_args()
    load(args.fetch, SOURCES)
    made = build(args.direction)
    if args.only:
        made = {name: made[name] for name in args.only}
    store(made, OUT/args.direction, MONO, args.listen)


def store(made, folder, mono, listen=False, drop=(), peak=.89):
    folder.mkdir(exist_ok=True)
    text, clips = table()
    for name, (x, kbps) in made.items():
        channels = 1 if name.startswith(mono) else 2
        if channels == 1:
            x = x.mean(1, keepdims=True)
            if peak:
                x = x*peak/np.abs(x).max()
        path = folder/(name+'.mp3')
        ffmpeg('-y', '-f', 'f32le', '-ar', str(RATE), '-ac', str(channels), '-i', 'pipe:0', '-b:a', f'{kbps}k',
               '-map_metadata', '-1', str(path), data=x.astype('<f4').tobytes())
        clips[name] = path.read_bytes()
        print(f'{name:13} {len(x)/RATE:.2f} s {len(clips[name])//1024:4} KiB  rms {20*np.log10(np.sqrt((x**2).mean())):.1f} dB')
    if listen:
        return
    clips = {k: v for k, v in sorted(clips.items()) if k not in drop}
    lengths = json.dumps({k: len(v) for k, v in clips.items()}, indent=2)
    text = re.sub(r'const lengths=\{.*?\};', lambda _: f'const lengths={lengths};', text, flags=re.S)
    mix = base64.b64encode(b''.join(clips.values())).decode()
    CLIPS.write_text(re.sub(r"const mix='[^']*'", lambda _: f"const mix='{mix}'", text))
    print('total', round(sum(map(len, clips.values()))/1024), 'KiB')


if __name__ == '__main__':
    main()

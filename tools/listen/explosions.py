# /// script
# dependencies = ["numpy", "scipy"]
# ///
"""Cut the explosions from pinned CC0 recordings into clips.js.

uv run tools/listen/explosions.py --fetch
Every bang is a crack, a body, a falling bass note and what the ship sheds
afterwards. The game deals the takes of a pool like cards (design.js).
"""
import argparse

import numpy as np

import arsenal
from arsenal import Cut, RATE, old, onset, raw

SOURCES = {
    'big': ('741173_71257', '5d6deca1eddc'),
    'huge': ('741174_71257', 'ef3cb8cb6d07'),
    'massive': ('741175_71257', '13b0500cee49'),
    'illegal': ('840508_71257', '6ad68adf5c0d'),
    'punchy': ('251759_960618', '3ce9606a53fb'),
    'film': ('483295_2524442', 'd2483bf578ae'),
    'scrap': ('438522_2524442', 'ca5135b5aaa6'),
    'crash': ('366086_4557960', 'df45c9be9c47'),
    'rubble': ('132929_1887925', 'c731b947e074'),
    'volcano': ('675740_2524442', 'cb315000bf1a'),
    'small': ('523089_11537497', '2b3b764b697e'),
    'bolt': ('437243_213249', '9e4169956c8f'),
    'deep': ('841831_15176424', '25d9ca9bad75'),
    'fall': ('703247_13504080', '6d812be91eec'),
    'creak': ('878048_14225658', '47ec63d3dc3f'),
    'plates': ('530209_6027544', 'f2c77660977e'),
    'rocks': ('438684_2524442', 'e062ffa8bea1'),
    'open': ('259300_1038806', '76d13e6718c0'),
}
SHARED = ('tank', 'strike', 'cannon', 'crack', 'discharge', 'pass', 'glass', 'rolling')
# Takes the new pools replace.
MONO = ('pop', 'warhead')
RETIRED = ('blast', 'battlecruiser', 'torpedo', 'rack', 'tear', 'fighter')


def sub(seconds, top, low, drop=.09):
    """A bass note that falls with the pressure."""
    t = np.arange(round(RATE*(seconds+.1)))/RATE
    f = low+(top-low)*np.exp(-t/drop)
    x = np.sin(2*np.pi*np.cumsum(f)/RATE)*np.exp(-t/(seconds*.34))
    return np.repeat(x[:, None], 2, 1)


def loudness(x):
    """Loudest 0.1 s as the ear weighs it."""
    m = x.mean(1)
    f2 = np.fft.rfftfreq(2*len(m), 1/RATE)**2
    ear = 1.2589*12194**2*f2**2/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2))
    y = np.fft.irfft(np.fft.rfft(m, 2*len(m))*ear)[:len(m)]
    return np.sqrt(np.convolve(y**2, np.ones(4410)/4410, 'same').max())


def level(out):
    """Takes in a pool share one loudness, so the ship decides and not the draw."""
    pools = {}
    for name in out:
        pools.setdefault(name.rstrip('0123456789'), []).append(name)
    for pool, names in pools.items():
        if pool in MONO:
            for n in names:
                x = np.repeat(out[n][0].mean(1, keepdims=True), 2, 1)
                out[n] = x*.89/np.abs(x).max(), out[n][1]
        loud = {n: loudness(out[n][0]) for n in names}
        for n in names:
            out[n] = out[n][0]*min(loud.values())/loud[n], out[n][1]
    return out


def build():
    on = {
        'punchy': onset('punchy', 0, .5), 'big': onset('big', 0, .5), 'huge': onset('huge', 0, .5),
        'massive': onset('massive', 0, .5), 'open': onset('open', 0, .5), 'small': onset('small', 0, .5),
        'deep': onset('deep', 0, .5), 'illegal': onset('illegal', 0, .6), 'rubble': onset('rubble', 0, .5),
        'volcano': onset('volcano', 0, .6), 'crack': onset('crack', .3, 1.2), 'tank': onset('tank', 6.4, 7.2),
        'shell': onset('tank', 8.3, 9), 'cannon': onset('cannon', 5.8, 7), 'strike': onset('strike', 2.9, 3.4),
        'bolt': onset('bolt', 20.5, 21.3), 'film1': onset('film', 4, 4.8), 'film2': onset('film', 12.3, 13),
        'film3': onset('film', 19.7, 20.4), 'scrap': onset('scrap', 2.9, 3.6), 'plates': onset('plates', 0, .3),
        'plates2': onset('plates', .4, .8), 'fall': onset('fall', 0, .4), 'crash': onset('crash', 0, 1.6), 'snap': onset('discharge', 7, 7.6)}
    alias = {'shell': 'tank', 'film1': 'film', 'film2': 'film', 'film3': 'film', 'plates2': 'plates', 'snap': 'discharge'}
    out = {}

    def bang(c, name, gain, length, speed=1, at=0, lo=30, hi=16000, hold=.3, width=1.2):
        c.add(alias.get(name, name), on[name], gain, [(at, 1), (at+length*hold, .55), (at+length, 0)], speed, lo, hi, width)

    def snap(c, name, gain, speed=1, at=0, length=.22):
        """Only the bright edge of a recording. This is what small speakers play."""
        c.add(alias.get(name, name), on[name], gain, [(at, 1), (at+.03, .8), (at+length, 0)], speed, 900, 16000, 1.3)

    def drop(c, gain, seconds, top, low, at=0):
        c.add(sub(seconds, top, low), 0, gain, [(at, 1), (at+seconds, .2), (at+seconds+.05, 0)], 1, 20, 400)

    def shed(c, name, start, gain, at, length, speed=1, lo=350, hi=14000):
        """Falling scrap and bending plate, behind the bang."""
        c.add(name, start, gain, [(at, 0), (at+.09, 1), (at+length*.5, .6), (at+length, 0)], speed, lo, hi, 1.7)

    # Destroyers: short, hard and four quite different characters.
    c = Cut(2.2)
    bang(c, 'punchy', 1, 1.4); snap(c, 'crack', .75, 1.1); drop(c, .7, .5, 120, 46)
    shed(c, 'fall', .3, .34, .14, 1.9, .95)
    out['destroyer0'] = c.master(2.1, .3), 112
    c = Cut(2.2)
    bang(c, 'big', .8, 1.5, 1.2); bang(c, 'shell', .8, .7, .85); snap(c, 'plates', 1, .7, length=.4); drop(c, .6, .45, 140, 52)
    shed(c, 'plates', on['plates2'], .42, .24, 1.1, .82, 300); shed(c, 'creak', 3, .2, .4, 1.7, .8, 160, 6000)
    out['destroyer1'] = c.master(2.1, .3), 112
    c = Cut(2.2)
    bang(c, 'illegal', .85, .9, 1.15); snap(c, 'film1', .5, 1.2); bang(c, 'small', .95, .9, .85, .15); snap(c, 'bolt', .7, 1.2, .15)
    drop(c, .75, .5, 110, 44, .15); shed(c, 'rubble', .5, .34, .3, 1.8, 1.1)
    out['destroyer2'] = c.master(2.1, .3), 112
    c = Cut(2.2)
    bang(c, 'deep', .9, 1.6, 1.15); snap(c, 'tank', .4, .8, length=.4); drop(c, .8, .7, 85, 38)
    c.add('pass', 6.5, .95, [(.01, .4), (.1, 1), (.5, .7), (1.5, 0)], [(0, 1.9), (1.5, .6)], 160, 8000, 1.6)
    shed(c, 'rocks', .7, .24, .3, 1.7, .9, 500)
    out['destroyer3'] = c.master(2.1, .3), 112

    # Cruisers: longer, with the hull coming apart in the tail.
    c = Cut(3.1)
    bang(c, 'open', .9, 2.8); snap(c, 'crack', 1.2, .9, length=.4); bang(c, 'tank', .9, 1.2, .72, lo=150); drop(c, .8, .8, 105, 36)
    shed(c, 'fall', .2, .38, .2, 2.3, .8, 300); shed(c, 'creak', 1, .2, .6, 2.3, .62, 120, 5000)
    out['cruiser0'] = c.master(2.2, .5), 128
    c = Cut(3.1)
    bang(c, 'huge', .95, 2.7, 1.05); snap(c, 'bolt', .9, .95, length=.45); bang(c, 'strike', .55, 1.8, .72, hi=5000); drop(c, .7, .9, 90, 34)
    shed(c, 'rubble', .4, .4, .3, 2.6, .85, 260); shed(c, 'scrap', on['scrap']+.4, .25, .5, 2.2, 1, 200)
    out['cruiser1'] = c.master(2.2, .5), 128
    c = Cut(3.1)
    bang(c, 'film2', .7, 1.2, .9); snap(c, 'tank', .7); bang(c, 'big', 1, 2.6, .85, .17); snap(c, 'crack', .8, .8, .17, .4)
    drop(c, .9, .8, 120, 36, .17); shed(c, 'plates', on['plates'], .34, .42, 1.6, .55, 250); shed(c, 'glass', .3, .16, .3, 2.3, .8, 900)
    out['cruiser2'] = c.master(2.2, .5), 128

    # Battleships and the flagship.
    c = Cut(4.4)
    bang(c, 'massive', .9, 4.1, .92); bang(c, 'bolt', 1, 2.2, .8, lo=220, hi=9000, hold=.15); snap(c, 'crack', 1.1, .72, length=.6)
    bang(c, 'tank', .9, 1.8, .55, lo=140); drop(c, .8, 1.3, 95, 29)
    shed(c, 'fall', .1, .36, .3, 3.4, .55, 220); shed(c, 'creak', 2, .3, .8, 3.4, .42, 90, 4000)
    out['battleship0'] = c.master(2.4, .8), 128
    c = Cut(4.4)
    bang(c, 'volcano', .8, 3, .95); snap(c, 'bolt', 1, .8, length=.6); bang(c, 'huge', .9, 3.9, .8, .21); bang(c, 'film3', .9, 2, .75, .21, lo=180); snap(c, 'tank', 1, .8, .21, .5)
    drop(c, .8, 1.3, 105, 30, .21); shed(c, 'crash', 1.2, .4, .5, 3.7, .9, 200); shed(c, 'rubble', .4, .3, .5, 3.5, .6, 260)
    out['battleship1'] = c.master(2.4, .8), 128
    c = Cut(6.4)
    bang(c, 'massive', .9, 6.1, .72); snap(c, 'crack', 1.3, .6, length=.9); bang(c, 'bolt', 1.3, 3.2, .62, lo=200, hi=11000, hold=.2)
    bang(c, 'tank', 1, 2.4, .45, lo=120); drop(c, .8, 1.9, 90, 25)
    c.add('rolling', 4.6, .45, [(.5, 0), (1.6, 1), (4.6, .6), (6.3, 0)], .7, 30, 900, 1.5)
    shed(c, 'crash', .6, .42, .6, 5.4, .75, 160); shed(c, 'fall', .1, .3, .9, 4.4, .42, 200); shed(c, 'creak', 1, .3, 1.4, 4.8, .34, 70, 3600)
    out['flagship'] = c.master(2.6, 1.2), 128

    # A core tears open before the gravity well takes over. The original
    # reactor stays in the bank as the bed, so this can be built again.
    c = Cut(2.7)
    c.add(old('reactor'), 0, 1, [(0, 1), (2.4, 1), (2.65, 0)])
    snap(c, 'bolt', .9, .85, length=.6); bang(c, 'tank', .8, 1.2, .6, hi=6000); drop(c, .8, .9, 110, 32)
    c.add('discharge', on['snap'], .4, [(0, 1), (.4, .5), (1.4, 0)], .7, 200, 13000, 1.6, wobble=([(0, 30), (1.4, 9)], .7))
    out['coreburst'] = c.master(2, .3), 128

    # Hull against hull: the blow first, then long plates that fold and tear.
    c = Cut(3.3)
    bang(c, 'tank', 1, 1.1, .6, lo=60); bang(c, 'strike', .9, 1.4, .6, hi=6000); snap(c, 'plates', 1, .6, length=.5); drop(c, .9, .8, 80, 32)
    shed(c, 'crash', on['crash'], .85, .02, 2.6, .8, 150, 12000); shed(c, 'creak', 1, .5, .3, 2.8, .7, 100, 7000); shed(c, 'fall', .1, .35, .5, 2.6, .7, 250)
    out['ram0'] = c.master(2.2, .5), 128
    c = Cut(3.3)
    bang(c, 'shell', 1, 1.2, .55, lo=60); bang(c, 'big', .6, 1.6, .75, hi=5000); snap(c, 'plates2', 1, .55, length=.5); drop(c, .9, .9, 88, 30)
    shed(c, 'scrap', on['scrap'], .8, .04, 2.4, .72, 150, 12000); shed(c, 'creak', 3, .55, .2, 2.9, .55, 90, 7000); shed(c, 'plates', on['plates'], .3, .55, 1.4, .5, 250)
    out['ram1'] = c.master(2.2, .5), 128

    # Chained detonations inside a wreck. They follow each other closely.
    chain = [
        (('punchy', .9, 1.25), ('crack', .8, 1.5), ('fall', .5, .3)),
        (('small', 1, 1.1), ('film1', .8, 1), ('plates', .3, .42)),
        (('illegal', 1, 1), ('bolt', .7, 1.5), ('rubble', .8, .34)),
        (('film2', 1, .85), ('tank', .9, 1.3), ('scrap', 3.6, .3)),
        (('deep', 1, 1.4), ('film3', .9, 1.1), ('rocks', 1.2, .28)),
        (('cannon', 1, .8), ('shell', .9, 1.1), ('glass', .3, .24))]
    for i, ((body, a, s), (edge, b, s2), (tail, start, g)) in enumerate(chain):
        c = Cut(1.25)
        bang(c, body, a, 1.1, s); snap(c, edge, b, s2); drop(c, .65, .34, 150-9*i, 50+3*(i % 3))
        shed(c, tail, start, g, .1, 1.1, 1.05-.06*(i % 4))
        out[f'chain{i}'] = c.master(2, .2), 96

    # Torpedoes: a hard shell into plate.
    for i, (body, s, edge, s2, tail, start) in enumerate((
            ('shell', .8, 'crack', 1.3, 'plates', .02), ('film3', .85, 'tank', .95, 'fall', .4), ('strike', .95, 'film1', 1.1, 'scrap', 3.5))):
        c = Cut(1.1)
        bang(c, body, 1, .9, s); snap(c, edge, .75, s2, length=.18); drop(c, .7, .32, 160, 58-4*i)
        shed(c, tail, start, .3, .08, .9, .95)
        out[f'warhead{i}'] = c.master(1.9, .2), 96

    # Fighters, stray missiles and the many small fireballs.
    for i, (body, s, edge, s2) in enumerate((
            ('punchy', 1.7, 'crack', 1.9), ('small', 1.5, 'shell', 1.5), ('film1', 1.25, 'bolt', 1.8), ('illegal', 1.55, 'tank', 1.6),
            ('film2', 1.4, 'crack', 1.55), ('rubble', 1.8, 'film3', 1.4), ('cannon', 1.3, 'plates', 1.2))):
        c = Cut(.62)
        bang(c, body, 1, .56, s, lo=(55, 160, 90)[i % 3]); snap(c, edge, (.5, 1, .75)[i % 3], s2, length=(.1, .16, .3)[i % 3]); drop(c, (.6, .15, .35)[i % 3], .2, 190-14*i, 70)
        out[f'pop{i}'] = c.master(1.8, .12), 72
    return level(out)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fetch', action='store_true')
    parser.add_argument('--listen', action='store_true', help='Only write listening copies')
    args = parser.parse_args()
    arsenal.load(args.fetch, {**SOURCES, **{k: arsenal.SOURCES[k] for k in SHARED}})
    arsenal.store(build(), arsenal.OUT/'explosions', MONO, args.listen, RETIRED, None)


if __name__ == '__main__':
    main()

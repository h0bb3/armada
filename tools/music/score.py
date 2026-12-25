"""The music of Armada Fleet, composed here and played by studio.py.

One theme runs through everything: a call that climbs from A over D to F. It is
calm among the ships of the fleet, twice as wide in battle, bent around a
tritone when a boss is near, bright when you win and falling when you lose.

  python score.py OUT [orchestra|synth|organ ...] [yard|battle|boss|win|lose ...]
"""
import os, sys
import numpy as np
from studio import *

# bass note, then a close voicing around middle C
CH = {'Dm': ('D2', 'A2 D3 F3 A3 D4'), 'Bb': ('Bb1', 'Bb2 D3 F3 Bb3 D4'), 'F': ('F1', 'A2 C3 F3 A3 C4'), 'F2': ('A1', 'A2 C3 F3 A3 C4'), 'C': ('C2', 'G2 C3 E3 G3 C4'),
      'Gm': ('G1', 'Bb2 D3 G3 Bb3 D4'), 'As': ('A1', 'A2 D3 E3 A3 D4'), 'A': ('A1', 'A2 C#3 E3 A3 C#4'), 'Eb': ('Eb2', 'Bb2 Eb3 G3 Bb3 Eb4'), 'D': ('D2', 'A2 D3 F#3 A3 D4')}
bass = lambda c: m(CH[c][0])
tones = lambda c: [m(x) for x in CH[c][1].split()]
# bar, beat, beats, note
CALL = [(0, 0, 1, 'A3'), (0, 1, 2, 'D4'), (0, 3, 1, 'E4'), (1, 0, 3, 'F4'), (1, 3, 1, 'D4'), (2, 0, 2, 'C5'), (2, 2, 2, 'A4'), (3, 0, 3, 'G4'), (3, 3, 1, 'E4'),
        (4, 0, 1, 'A3'), (4, 1, 2, 'D4'), (4, 3, 1, 'E4'), (5, 0, 2, 'F4'), (5, 2, 2, 'Bb4'), (6, 0, 1.5, 'A4'), (6, 1.5, .5, 'G4'), (6, 2, 1, 'F4'), (6, 3, 1, 'G4'), (7, 0, 4, 'E4')]
REPLY = [(0, 0, 3, 'D5'), (0, 3, 1, 'C5'), (1, 0, 2, 'C5'), (1, 2, 2, 'G4'), (2, 0, 3, 'A4'), (2, 3, 1, 'F4'), (3, 0, 2, 'C5'), (3, 2, 2, 'A4'),
         (4, 0, 3, 'Bb4'), (4, 3, 1, 'A4'), (5, 0, 2, 'F4'), (5, 2, 2, 'G4'), (6, 0, 1, 'G4'), (6, 1, 1, 'A4'), (6, 2, 2, 'E4'), (7, 0, 4, 'D4')]
CALLED = 'Dm Bb F C Dm Bb Gm As'.split(); REPLIED = 'Bb C Dm F2 Gm Bb C Dm'.split()

def melody(d, bus, kind, line, bar, up=0, wide=1, vel=.7, gain=1., pan=0., skip=(), **k):
    """A line of the theme, its notes tied. wide stretches it over more bars."""
    for b, beat, long, name in line:
        if b in skip: continue
        at = (b * 4 + beat) * wide
        d.note(bus, kind, m(name) + up, bar, at, long * wide + .12, vel * (1.05 if beat == 0 else .95), gain, pan, attack=k.get('attack', .06), release=k.get('release', .3), dark=k.get('dark', 0))
def chords(d, bus, kind, names, bar, each=1, pick=slice(None), up=0, vel=.5, gain=1., pan=0., attack=.5, release=.9, **k):
    for i, c in enumerate(names):
        for j, n in enumerate(tones(c)[pick]): d.note(bus, kind, n + up, bar + i * each, 0, each * d.beats, vel, gain, pan + .12 * (j % 3 - 1), attack=attack, release=release, **k)
def lows(d, bus, kind, names, bar, each=1, up=0, vel=.6, gain=1., **k):
    for i, c in enumerate(names): d.note(bus, kind, bass(c) + up, bar + i * each, 0, each * d.beats, vel, gain, attack=k.get('attack', .15), release=k.get('release', .5))
def runs(d, bus, kind, names, bar, order, step=.5, up=0, vel=.5, gain=1., pan=.2, ring=2.5, accent=(), each=1):
    """Broken chords. order picks notes out of the voicing, over 5 an octave up."""
    for i, c in enumerate(names):
        for b in range(each):
            for j in range(round(d.beats / step)):
                k = order[(j + round(b * d.beats / step)) % len(order)]
                if k is None: continue
                n = tones(c)[k % 5] + 12 * (k // 5) + up; loud = vel * (1.35 if j in accent else 1)
                d.note(bus, kind, n, bar + i * each + b, j * step, ring, loud, gain, pan * (1 if j % 2 else -1), release=.3)
def saws(d, bus, line, bar, up=0, wide=1, vel=.7, gain=1., pan=0., skip=(), **k):
    last = None
    for b, beat, long, name in line:
        if b in skip: last = None; continue
        d.put(bus, synth(m(name) + up, d.len(long * wide) * .96, vel, glide=last, **k), bar, (b * 4 + beat) * wide, gain, pan); last = m(name) + up
def padded(d, bus, names, bar, each=1, up=0, gain=1., pick=slice(None), **k):
    o = dict(voices=5, spread=.14, cut=700, attack=.6, release=.5, res=.3) | k
    for i, c in enumerate(names):
        for j, n in enumerate(tones(c)[pick]): d.put(bus, synth(n + up, d.len(each * d.beats), .6, **o), bar + i * each, 0, gain, .25 * (j % 3 - 1))
def drum(d, bus, kind, bars, beats, vel=.8, gain=1., pan=0., tune=0):
    for b in bars:
        for x in beats: beat, v = x if isinstance(x, tuple) else (x, 1.); d.put(bus, hit(kind, vel * v * (1 + rng.normal(0, .06)), tune), b, beat, gain, pan, rng.normal(0, .004))
def rises(d, bus, bar, beats=4, vel=.6, gain=.8):
    """A cymbal that swells into the start of a bar."""
    x = drumtake('swell', 0); top = np.argmax(np.convolve(np.abs(x).max(1), np.ones(4410) / 4410, 'same')); n = int(d.len(beats) * SR); a = max(0, top - n); y = x[a:top + int(1.2 * SR)].copy()
    y[:2000] *= np.linspace(0, 1, 2000)[:, None]; t = d.at(bar) - (top - a) / SR; d.put(bus, y * vel, 0, t / d.len(1) if t >= 0 else t / d.len(1) + d.bars * d.beats, gain)

# ---- the fleet between the battles -----------------------------------------
def yard(style):
    d = Desk(72, 24, tail=7); opened = 'Dm Bb F C Gm Bb As A'.split(); every = opened + CALLED + REPLIED
    if style == 'orchestra':
        chords(d, 'strings', 'cellosoft', every, 0, pick=slice(0, 2), vel=.42, gain=.5, attack=.7)
        chords(d, 'strings', 'violasoft', every, 0, pick=slice(1, 4), vel=.4, gain=.42, pan=.2, attack=.8)
        chords(d, 'strings', 'violinsoft', every[8:], 8, pick=slice(3, 5), up=12, vel=.34, gain=.24, pan=-.35, attack=1.)
        lows(d, 'strings', 'bass', every, 0, vel=.45, gain=.5, attack=.4)
        runs(d, 'harp', 'harp', every, 0, [0, 2, 3, 4, 6, 4, 3, 2], vel=.5, gain=.5)
        melody(d, 'solo', 'flute', CALL, 0, up=12, vel=.42, gain=.3, pan=.25, skip=(0, 1, 2, 3, 6, 7), attack=.12)
        melody(d, 'solo', 'hornsoft', CALL, 8, vel=.62, gain=.72, pan=-.15, attack=.09)
        melody(d, 'solo', 'flute', CALL, 8, up=12, vel=.4, gain=.24, pan=.3, skip=(0, 1, 2, 3), attack=.12)
        melody(d, 'strings', 'violinsoft', REPLY, 16, vel=.62, gain=.6, pan=-.25, attack=.14)
        melody(d, 'strings', 'cellosoft', REPLY, 16, up=-12, vel=.6, gain=.52, pan=.2, attack=.14)
        for b, n in [(1, 'F5'), (3, 'G5'), (5, 'D5'), (7, 'E5'), (15, 'A5'), (23, 'D6')]: d.note('harp', 'glock', n, b, 2, 4, .3, .2, .3)
        drum(d, 'drums', 'soft', [0, 8, 16], [0], .5, .55); drum(d, 'drums', 'gongsoft', [0], [0], .5, .3); rises(d, 'drums', 16, 4, .3, .35)
        mix = [('strings', .42, 1.), ('harp', .4, .9), ('solo', .5, 1.), ('drums', .4, 1.)]
    elif style == 'synth':
        padded(d, 'pad', every, 0, cut=620, gain=.2, sub=.1); padded(d, 'pad', every, 0, up=12, pick=slice(1, 4), cut=1300, gain=.055, attack=1.2, spread=.2)
        for i, c in enumerate(every): d.put('bass', sine(bass(c) if bass(c) > 32 else bass(c) + 12, d.len(3.8), .8, .08, .4), i, 0, .2)
        order = [0, 2, 3, 4, 6, 4, 3, 2, 0, 2, 4, 6, 7, 6, 4, 2]
        for i, c in enumerate(every):
            for j, k in enumerate(order):
                n = tones(c)[k % 5] + 12 * (k // 5); w = .5 + .5 * np.sin(2 * np.pi * (i * 16 + j) / 128 - 1.6)
                d.put('arp', synth(n, .1, .5, voices=2, spread=.05, cut=260 + 500 * w, peak=1800 + 1500 * w, decay=.09, res=1.1, attack=.003, release=.12, sub=.15), i, j * .25, .17 if i >= 4 else .1, .35 * (1 if j % 2 else -1))
        o = dict(voices=3, spread=.07, cut=1150, peak=500, decay=.6, res=.5, attack=.06, release=.32, vibrato=.13, wide=.4)
        saws(d, 'lead', CALL, 8, vel=.6, gain=.3, **o); saws(d, 'lead', REPLY, 16, vel=.62, gain=.32, **o); saws(d, 'lead', REPLY, 16, up=-12, vel=.5, gain=.17, **(o | dict(cut=700)))
        for b in (0, 8, 16): d.put('air', noise(.3, 500, 3500, 1.6, 2.2), b, 0, .1)
        d.buses['arp'] = echo(d.buses['arp'], d.len(.75), .45, .4); d.buses['lead'] = echo(d.buses['lead'], d.len(.75), .4, .28)
        mix = [('pad', .35, 1.), ('bass', .05, 1.), ('arp', .3, 1.), ('lead', .4, 1.), ('air', .5, 1.)]
    else:
        chords(d, 'organ', 'organ', every, 0, pick=slice(0, 4), vel=.4, gain=.2, attack=.35, release=.7)
        chords(d, 'organ', 'organ', every[8:], 8, pick=slice(2, 5), up=12, vel=.4, gain=.1, attack=.5, release=.7); lows(d, 'organ', 'pedal', every, 0, vel=.5, gain=.26, attack=.3)
        order = [0, 2, 4, 2, 6, 4, 2, 4]
        runs(d, 'piano', 'piano', every, 0, order, vel=.42, gain=.5, pan=.12)
        melody(d, 'piano', 'piano', CALL, 8, up=12, vel=.62, gain=.75, release=1.2, attack=.002); melody(d, 'piano', 'piano', CALL, 8, vel=.45, gain=.4, release=1.2, attack=.002)
        melody(d, 'strings', 'cello', REPLY, 16, up=-12, vel=.6, gain=.55, pan=.15, attack=.12); melody(d, 'strings', 'violinsoft', REPLY, 16, vel=.5, gain=.38, pan=-.25, attack=.16)
        chords(d, 'strings', 'violasoft', every[12:], 12, pick=slice(1, 4), vel=.36, gain=.3, attack=1.)
        for b, n in [(0, 'A5'), (2, 'C6'), (4, 'Bb5'), (6, 'A5')]: d.note('piano', 'piano', n, b, 2.5, 3, .4, .45, .2)
        drum(d, 'drums', 'soft', [8, 12, 16, 20], [0], .4, .4)
        mix = [('organ', .45, 1.), ('piano', .4, 1.), ('strings', .5, 1.), ('drums', .4, 1.)]
    return d, [mix]

# ---- battle: three layers that lie on top of each other ---------------------
def battle(style):
    d = Desk(126, 24, tail=5); wide = [c for c in CALLED[:7] for _ in (0, 1)] + ['As', 'A']; climb = 'Bb C Dm F2 Gm Bb As A'.split(); every = wide + climb
    push = [(16 + i, 0, 4, n) for i, n in enumerate('D5 E5 F5 A5 Bb5 D6 D6 C#6'.split())]
    accents = (0, 3, 6, 9, 12, 14); L = [[], [], []]
    if style == 'orchestra':
        for i, c in enumerate(every):
            r = bass(c); o = r if r < m('Bb1') + 1 else r - 12
            for j, k in enumerate([0, 0, 12, 0, 0, 7, 0, 12]):
                v = .78 if j in (0, 3, 6) else .52
                d.note('low', 'cellospic', r + 12 + k if r + 12 + k < 62 else r + k, i, j * .5, .45, v, .8, .2); d.note('low', 'bassspic', o + 12, i, j * .5, .45, v * .9, .7, .05)
        chords(d, 'veil', 'violintrem', every, 0, pick=slice(2, 5), up=12, vel=.36, gain=.2, pan=-.25, attack=.25, release=.35); lows(d, 'veil', 'cellosoft', every, 0, vel=.5, gain=.4)
        drum(d, 'pulse', 'thud', range(24), [(0, 1), (1.5, .55), (3, .7)], .7, .6)
        L[0] = [('low', .22, 1.), ('veil', .4, 1.), ('pulse', .25, 1.)]
        for i, c in enumerate(every):
            t = tones(c)
            for j in range(16):
                v = .82 if j in accents else .46; n = [t[4], t[2], t[3]][j % 3] if j < 12 else [t[4], t[3]][j % 2]
                d.note('spic', 'violaspic', n, i, j * .25, .3, v, .62, .3, loose=.005); d.note('spic', 'violinspic', n + 12, i, j * .25, .3, v, .4, -.35, loose=.005)
            if i % 2 == 0 or i >= 16:
                for n in t[1:4]: d.note('stabs', 'hornstac', n, i, 0, .6, .85, .4, -.2); d.note('stabs', 'hornstac', n, i, 1.5, .5, .7, .32, -.2)
                d.note('stabs', 'trombonestac', bass(c) + 12, i, 0, .6, .85, .45, .25); d.note('stabs', 'trombonestac', bass(c) + 12, i, 1.5, .5, .7, .36, .25)
        drum(d, 'drums', 'giant', range(24), [(0, 1), (1.5, .8), (2.5, .5), (3, .85)], .85, .75); drum(d, 'drums', 'tenor', range(24), [(.75, .4), (1.25, .5), (1.75, .4), (2, .75), (2.75, .5), (3.25, .5), (3.5, .7), (3.75, .55)], .7, .33, .25)
        drum(d, 'drums', 'tenor', [7, 15, 21, 22, 23], [x / 4 for x in range(16)], .72, .3, -.2)
        L[1] = [('spic', .24, 1.), ('stabs', .4, 1.), ('drums', .3, 1.)]
        melody(d, 'brass', 'horn', CALL, 0, wide=2, vel=.86, gain=.55, pan=-.25, release=.35); melody(d, 'brass', 'trombone', CALL, 0, up=-12, wide=2, vel=.84, gain=.42, pan=.2, release=.35)
        melody(d, 'brass', 'trumpet', CALL, 0, wide=2, vel=.8, gain=.3, pan=.1, skip=(0, 1, 2, 3), release=.3)
        for b, beat, long, n in push:
            d.note('brass', 'trumpet', m(n) - 12, b, beat, long, .84, .34, .1, attack=.03); d.note('brass', 'horn', m(n) - 12, b, beat, long, .84, .4, -.2, attack=.04); d.note('high', 'violin', m(n), b, beat, long, .82, .4, -.3, attack=.05)
        chords(d, 'brass', 'trombone', climb, 16, pick=slice(0, 3), vel=.7, gain=.22, attack=.05, release=.3); lows(d, 'brass', 'tuba', every, 0, vel=.8, gain=.34, up=0, attack=.04)
        chords(d, 'high', 'violin', wide, 0, pick=slice(2, 5), up=12, vel=.6, gain=.2, pan=-.3, attack=.2, release=.4)
        drum(d, 'big', 'boom', range(0, 24, 2), [0], .95, .9); drum(d, 'big', 'crash', [0, 8, 16], [0], .8, .34)
        for b in (8, 16, 24): rises(d, 'big', b, 6, .7, .45)
        L[2] = [('brass', .42, 1.), ('high', .4, 1.), ('big', .35, 1.)]
    elif style == 'synth':
        for i, c in enumerate(every):
            r = bass(c); r = r if r >= m('F1') else r + 12
            for j in range(16):
                k = [0, 0, 12, 0, 0, 7, 0, 12, 0, 0, 12, 0, 7, 0, 10 if c in ('Dm', 'Gm') else 12, 0][j]; w = .5 + .5 * np.sin(2 * np.pi * (i * 16 + j) / 256 - 1.5)
                d.put('seq', synth(r + k, d.len(.21), .8 if j in accents else .55, voices=2, spread=.06, cut=170 + 260 * w, peak=1300 + 1500 * w, decay=.075, res=1.5, attack=.002, release=.03, sub=.4, wide=.3, drive=1.6), i, j * .25, .3)
        padded(d, 'pad', every, 0, cut=900, gain=.1, attack=.3); drum(d, 'pulse', 'thud', range(24), [(0, 1), (2, .7)], .6, .35)
        L[0] = [('seq', .05, 1.), ('pad', .35, 1.), ('pulse', .2, 1.)]
        for i, c in enumerate(every):
            for b in range(4): d.put('beat', kick(.95), i, b, .62)
            for b in (1, 3): d.put('snare', noise(.9, 900, 8000, .075), i, b, .5); d.put('snare', kick(.6, 165, 160, .12), i, b, .4)
            for j in range(8): d.put('beat', noise(.5, 7000, 15000, .022 if j % 2 == 0 else .05), i, j * .5, .22, .2)
            for j in range(16):
                k = [2, 4, 6, 7, 4, 6, 7, 9][j % 8]; n = tones(c)[k % 5] + 12 * (k // 5)
                d.put('arp', synth(n, .07, .6, voices=2, spread=.06, cut=600, peak=3200, decay=.07, res=.9, attack=.002, release=.06), i, j * .25, .13, .4 * (1 if j % 2 else -1))
        for b in (7, 15, 23):
            for j in range(6): d.put('snare', kick(.8, 130 - 14 * j, 120, .2), b, 2.5 + j * .25, .55, .4 - .16 * j)
        d.buses['arp'] = echo(d.buses['arp'], d.len(.75), .4, .35)
        L[1] = [('beat', .06, 1.), ('snare', .4, 1.), ('arp', .22, 1.)]
        o = dict(voices=7, spread=.16, cut=2600, peak=2200, decay=.5, res=.4, attack=.015, release=.16, vibrato=.1)
        saws(d, 'lead', CALL, 0, wide=2, vel=.75, gain=.26, **o); saws(d, 'lead', CALL, 0, up=-12, wide=2, vel=.7, gain=.2, **(o | dict(cut=1500)))
        saws(d, 'lead', [(b - 16, x, l, n) for b, x, l, n in push], 16, vel=.75, gain=.26, **o)
        padded(d, 'wide', every, 0, up=12, pick=slice(0, 4), cut=2600, gain=.07, attack=.03, voices=7, spread=.2)
        for b in (0, 8, 16): d.put('lead', noise(.8, 3000, 14000, .5), b, 0, .3)
        d.buses['lead'] = echo(d.buses['lead'], d.len(.75), .35, .25); L[2] = [('lead', .3, 1.), ('wide', .35, 1.)]
    else:
        order = [2, 4, 6, 7, 6, 4]
        for i, c in enumerate(every):
            for j in range(12): k = order[j % 6]; d.note('organ', 'organ', tones(c)[k % 5] + 12 * (k // 5), i, j / 3, .42, .66 if j % 3 == 0 else .5, .3, .25 * (1 if j % 2 else -1), loose=.003, attack=.012, release=.12)
        lows(d, 'pedal', 'pedal', every, 0, vel=.7, gain=.36, attack=.05, release=.25); drum(d, 'pulse', 'soft', range(24), [(0, 1), (.67, .7)], .8, .7); drum(d, 'pulse', 'soft', range(24), [(2, .9), (2.67, .6)], .7, .6)
        L[0] = [('organ', .4, 1.), ('pedal', .25, 1.), ('pulse', .2, 1.)]
        for i, c in enumerate(every):
            t = tones(c)
            for j in range(12): d.note('spic', 'cellospic', [t[1], t[2], t[3]][j % 3], i, j / 3, .3, .8 if j % 3 == 0 else .5, .55, .3, loose=.005); d.note('spic', 'violaspic', [t[4], t[3], t[2]][j % 3], i, j / 3, .3, .78 if j % 3 == 0 else .48, .5, -.2, loose=.005)
            r = bass(c); r = r + 12 if r < 36 else r
            for b, v in ((0, .95), (1.67, .6), (2, .8)): d.note('piano', 'piano', r, i, b, 1.6, v, .7); d.note('piano', 'piano', r + 12, i, b, 1.6, v, .45)
        drum(d, 'drums', 'giant', range(24), [(0, 1), (1.67, .6), (2, .85), (3, .6), (3.67, .7)], .8, .6)
        L[1] = [('spic', .28, 1.), ('piano', .3, 1.), ('drums', .3, 1.)]
        melody(d, 'theme', 'violin', CALL, 0, up=12, wide=2, vel=.82, gain=.42, pan=-.25, attack=.07); melody(d, 'theme', 'viola', CALL, 0, wide=2, vel=.82, gain=.42, pan=.15, attack=.07); melody(d, 'theme', 'cello', CALL, 0, up=-12, wide=2, vel=.82, gain=.42, pan=.3, attack=.07); melody(d, 'theme', 'horn', CALL, 0, wide=2, vel=.8, gain=.34, pan=-.1)
        for b, beat, long, n in push:
            for k, up, g in (('violin', 0, .42), ('viola', -12, .4), ('horn', -12, .36)): d.note('theme', k, m(n) + up, b, beat, long, .84, g, attack=.05)
        chords(d, 'full', 'organ', every, 0, pick=slice(0, 5), vel=.85, gain=.2, attack=.02, release=.25); chords(d, 'full', 'organ', every, 0, pick=slice(1, 5), up=12, vel=.85, gain=.13, attack=.02, release=.25)
        drum(d, 'big', 'boom', range(0, 24, 2), [0], .9, .8); drum(d, 'big', 'crash', [0, 8, 16], [0], .7, .28); [rises(d, 'big', b, 6, .6, .4) for b in (8, 16, 24)]
        L[2] = [('theme', .45, 1.), ('full', .45, 1.), ('big', .35, 1.)]
    return d, L

# ---- the boss: slow, heavy and in threes ------------------------------------
def boss(style):
    d = Desk(92, 16, tail=6); every = 'Dm Dm Eb Eb Dm Dm Gm A Bb Bb Eb Eb Gm Eb As A'.split(); T = 1 / 3; L = [[], [], []]
    step = {'Dm': ((0, 0, 1, 0), (6, 5, 3, 1)), 'Eb': ((0, 0, 2, 0), (7, 5, 4, 2)), 'Bb': ((0, 0, 1, 0), (7, 5, 4, 2)), 'Gm': ((0, 0, 1, 0),) * 2, 'A': ((0, 0, 1, 4),) * 2, 'As': ((0, 0, 5, 7),) * 2}
    riff = [(i, b, l, bass(c) + step[c][i % 2][k]) for i, c in enumerate(every) for k, (b, l) in enumerate(((0, 1.6), (5 * T, T), (2, .95), (3, .95)))]
    cry = [(0, 0, 2, 'A3'), (0, 2, 2, 'D4'), (1, 0, 4, 'F4'), (2, 0, 2, 'G4'), (2, 2, 2, 'Eb4'), (3, 0, 4, 'G4'), (4, 0, 2, 'A4'), (4, 2, 2, 'F4'), (5, 0, 2, 'D4'), (5, 2, 2, 'Ab4'), (6, 0, 4, 'G4'), (7, 0, 2, 'E4'), (7, 2, 2, 'C#4'),
           (8, 0, 2, 'D4'), (8, 2, 2, 'F4'), (9, 0, 4, 'Bb4'), (10, 0, 2, 'Bb4'), (10, 2, 2, 'G4'), (11, 0, 4, 'Eb5'), (12, 0, 4, 'D5'), (13, 0, 2, 'Bb4'), (13, 2, 2, 'G4'), (14, 0, 4, 'A4'), (15, 0, 4, 'C#5')]
    def threes(bus, kind, up, gain, pan, vel=.8):
        for i, c in enumerate(every):
            t = tones(c)
            for j in range(12): d.note(bus, kind, [t[1], t[1], t[2], t[1], t[1], t[3], t[1], t[1], t[2], t[3], t[2], t[1]][j] + up, i, j * T, .36, vel if j % 3 == 0 else vel * .58, gain, pan, loose=.005)
    if style == 'orchestra':
        threes('low', 'cellospic', 0, .75, .25)
        for b, beat, l, n in riff: d.note('low', 'bass', n, b, beat, l, .85, .6, attack=.02, release=.15); d.note('low', 'cello', n + 12, b, beat, l, .7, .4, .2, attack=.02, release=.15)
        drum(d, 'pulse', 'boom', range(16), [0], .8, .75); drum(d, 'pulse', 'thud', range(16), [(5 * T, .6), (2, .8), (3, .6)], .75, .6); drum(d, 'pulse', 'gong', [0, 8], [0], .6, .3)
        L[0] = [('low', .28, 1.), ('pulse', .35, 1.)]
        for b, beat, l, n in riff: d.note('brass', 'trombone', n + 12, b, beat, l, .9, .55, .25, attack=.015, release=.12); d.note('brass', 'tuba', n, b, beat, l, .9, .5, .05, attack=.02, release=.12); d.note('brass', 'horn', n + 12, b, beat, l, .88, .4, -.25, attack=.015, release=.12)
        threes('spic', 'violaspic', 12, .5, .3); threes('spic', 'violinspic', 12, .42, -.3); chords(d, 'veil', 'violintrem', every, 0, pick=slice(3, 5), up=24, vel=.5, gain=.17, attack=.1, release=.2)
        drum(d, 'drums', 'giant', range(16), [(0, 1), (2 * T, .5), (T * 5, .75), (2, .95), (3, .8), (T * 10, .5), (T * 11, .65)], .9, .8); drum(d, 'drums', 'anvil', range(1, 16, 2), [3], .6, .16, .3); drum(d, 'drums', 'tenor', [7, 15], [k * T for k in range(12)], .8, .4, -.2)
        L[1] = [('brass', .4, 1.), ('spic', .24, 1.), ('veil', .4, 1.), ('drums', .35, 1.)]
        melody(d, 'cry', 'trumpet', cry, 0, vel=.86, gain=.42, pan=.12, attack=.03); melody(d, 'cry', 'horn', cry, 0, vel=.86, gain=.5, pan=-.25, attack=.04); melody(d, 'cry', 'violin', cry, 0, up=12, vel=.8, gain=.36, pan=-.3, attack=.06)
        chords(d, 'cry', 'viola', every, 0, pick=slice(1, 4), vel=.7, gain=.2, pan=.3, attack=.06, release=.3); drum(d, 'big', 'crash', [0, 4, 8, 12], [0], .85, .32); rises(d, 'big', 8, 4, .7, .5); rises(d, 'big', 16, 4, .8, .5)
        L[2] = [('cry', .42, 1.), ('big', .35, 1.)]
    elif style == 'synth':
        for b, beat, l, n in riff: d.put('low', synth(n, d.len(l) * .9, .9, voices=5, spread=.13, cut=240, peak=1500, decay=.2, res=.9, attack=.004, release=.06, sub=.6, drive=2.6), b, beat, .34)
        for i in range(16):
            for b, v in ((0, 1), (T * 5, .6), (2, .9)): d.put('pulse', kick(.95 * v, 42, 200, .6), i, b, .65)
        padded(d, 'pad', every, 0, cut=520, gain=.13, attack=.2); L[0] = [('low', .1, 1.), ('pulse', .1, 1.), ('pad', .35, 1.)]
        for i, c in enumerate(every):
            for j in range(12): d.put('arp', synth(tones(c)[[1, 3, 4, 1, 4, 3, 1, 3, 4, 6, 4, 3][j] % 5] + 12, .06, .8 if j % 3 == 0 else .5, voices=2, spread=.09, cut=500, peak=3000, decay=.08, res=1.3, attack=.002, release=.05, drive=1.8), i, j * T, .17, .4 * (1 if j % 2 else -1))
            d.put('snare', noise(1., 500, 7000, .16), i, 3, .6); d.put('snare', kick(.8, 140, 170, .16), i, 3, .5)
            if i % 4 == 3:
                for j in range(6): d.put('snare', kick(.9, 120 - 12 * j, 120, .25), i, 2 + j * T, .55, .4 - .16 * j)
        padded(d, 'stab', every, 0, up=0, cut=700, peak=2600, decay=.25, gain=.14, attack=.004, voices=7, spread=.2, sustain=.35, hold=.5); d.buses['arp'] = echo(d.buses['arp'], d.len(2 * T), .4, .35)
        L[1] = [('arp', .2, 1.), ('snare', .55, 1.), ('stab', .3, 1.)]
        o = dict(voices=7, spread=.18, cut=2300, peak=2000, decay=.5, res=.7, attack=.02, release=.2, vibrato=.14, drive=1.6)
        saws(d, 'cry', cry, 0, vel=.8, gain=.26, **o); saws(d, 'cry', cry, 0, up=12, vel=.7, gain=.1, **o); d.buses['cry'] = echo(d.buses['cry'], d.len(1), .35, .25)
        for b in range(0, 16, 4): d.put('cry', noise(.9, 2500, 14000, .7), b, 0, .3)
        L[2] = [('cry', .35, 1.)]
    else:
        for b, beat, l, n in riff: d.note('pedal', 'pedal', n, b, beat, l, .85, .5, attack=.012, release=.12, loose=0); d.note('pedal', 'organ', n + 12, b, beat, l, .8, .3, attack=.012, release=.12, loose=0)
        drum(d, 'pulse', 'soft', range(16), [(0, 1), (T, .6), (2, .9), (7 * T, .6)], .9, .9); chords(d, 'pedal', 'organ', every, 0, pick=slice(1, 3), up=12, vel=.5, gain=.13, attack=.05, release=.2)
        L[0] = [('pedal', .4, 1.), ('pulse', .3, 1.)]
        for i, c in enumerate(every):
            for j in range(12): k = [2, 4, 6, 7, 6, 4][j % 6]; d.note('run', 'organ', tones(c)[k % 5] + 12 * (k // 5), i, j * T, .4, .8 if j % 3 == 0 else .55, .24, .25 * (1 if j % 2 else -1), loose=.003, attack=.01, release=.1)
        for b, beat, l, n in riff: d.note('piano', 'piano', n + 12 if n < 36 else n, b, beat, l, .95, .8); d.note('piano', 'trombone', n + 12, b, beat, l, .85, .35, .2, attack=.02, release=.12)
        threes('run', 'cellospic', 0, .6, .3); drum(d, 'drums', 'giant', range(16), [(0, 1), (T * 5, .7), (2, .95), (3, .8), (T * 11, .6)], .9, .75)
        L[1] = [('run', .4, 1.), ('piano', .3, 1.), ('drums', .35, 1.)]
        chords(d, 'full', 'organ', every, 0, vel=.9, gain=.2, attack=.02, release=.2); chords(d, 'full', 'organ', every, 0, pick=slice(1, 5), up=12, vel=.9, gain=.14, attack=.02, release=.2)
        melody(d, 'cry', 'violin', cry, 0, up=12, vel=.84, gain=.42, pan=-.25, attack=.06); melody(d, 'cry', 'viola', cry, 0, vel=.84, gain=.4, pan=.2, attack=.06); melody(d, 'cry', 'horn', cry, 0, vel=.84, gain=.42, pan=-.1, attack=.04)
        drum(d, 'big', 'crash', [0, 8], [0], .8, .3); rises(d, 'big', 8, 4, .7, .45); rises(d, 'big', 16, 4, .7, .45); L[2] = [('full', .5, 1.), ('cry', .42, 1.), ('big', .35, 1.)]
    return d, L

# ---- the end of a battle ----------------------------------------------------
def win(style):
    d = Desk(104, 2, tail=4.5); up = [(0, 0, .5, 'A3'), (0, .5, .5, 'D4'), (0, 1, 1, 'E4'), (0, 2, 1, 'F4'), (0, 3, 1, 'G4'), (1, 0, 5, 'A4')]
    ch = [('Bb', 0, 2), ('C', 2, 2), ('D', 4, 5)]
    for c, at, l in ch:
        if style == 'synth':
            for n in tones(c): d.put('pad', synth(n + 12, d.len(l), .8, voices=7, spread=.18, cut=1700, peak=2500, decay=.5, attack=.01, release=.5, res=.4), 0, at, .11)
            d.put('pad', synth(bass(c), d.len(l), .8, voices=3, cut=400, peak=1200, decay=.3, sub=.6, release=.4), 0, at, .3)
        else:
            k = 'organ' if style == 'organ' else 'trombone'
            for n in tones(c)[:4]: d.note('full', k, n, 0, at, l, .85, .24, attack=.02, release=.9)
            for n in tones(c)[1:]: d.note('full', 'violin', n + 12, 0, at, l, .75, .22, -.25, attack=.04, release=.9); d.note('full', 'horn', n, 0, at, l, .8, .2, -.2, attack=.03, release=.9)
            d.note('full', 'pedal' if style == 'organ' else 'tuba', bass(c), 0, at, l, .85, .4, attack=.02, release=.9); d.note('full', 'bass', bass(c), 0, at, l, .8, .4, release=.9)
    if style == 'synth':
        saws(d, 'lead', up, 0, up=12, vel=.8, gain=.26, voices=7, spread=.15, cut=2600, peak=2400, decay=.5, res=.4, attack=.01, release=.4, vibrato=.1); d.buses['lead'] = echo(d.buses['lead'], d.len(.75), .4, .3)
        for b in (0, 2, 4): d.put('drums', kick(1, 45, 190, .5), 0, b, .7)
        d.put('drums', noise(1, 2500, 14000, .9), 1, 0, .4); mix = [('pad', .4, 1.), ('lead', .35, 1.), ('drums', .3, 1.)]
    else:
        for k, o, g in (('trumpet', 0, .44), ('horn', 0, .5), ('violin', 12, .4)): melody(d, 'lead', k, up, 0, up=o, vel=.86, gain=g, attack=.025, release=.9)
        drum(d, 'drums', 'giant', [0], [(0, .9), (2, .8), (3, .6), (3.5, .7)], .85, .7); drum(d, 'drums', 'boom', [1], [0], .95, .9); drum(d, 'drums', 'crash', [1], [0], .85, .42)
        mix = [('full', .45, 1.), ('lead', .4, 1.), ('drums', .4, 1.)]
    return d, [mix]
def lose(style):
    d = Desk(60, 2, tail=4.5); fall = [(0, 0, 1, 'A3'), (0, 1, 1, 'D4'), (0, 2, 1, 'C4'), (0, 3, 1, 'Bb3'), (1, 0, 1, 'A3'), (1, 1, 1, 'F3'), (1, 2, 3, 'D3')]
    for c, at, l in [('Dm', 0, 2), ('Gm', 2, 2), ('Bb', 4, 2), ('Dm', 6, 3)]:
        if style == 'synth':
            for n in tones(c)[:4]: d.put('pad', synth(n, d.len(l), .6, cut=520, attack=.25, release=.7, res=.3), 0, at, .2)
            d.put('pad', sine(bass(c) + (12 if bass(c) < 36 else 0), d.len(l), .8, .08, .6), 0, at, .35)
        else:
            for n in tones(c)[:3]: d.note('full', 'organ' if style == 'organ' else 'violasoft', n, 0, at, l, .5, .3, .15, attack=.25, release=1.)
            d.note('full', 'pedal' if style == 'organ' else 'bass', bass(c), 0, at, l, .5, .42, attack=.12, release=1.); d.note('full', 'cellosoft', tones(c)[0], 0, at, l, .5, .36, attack=.2, release=1.)
    if style == 'synth': saws(d, 'lead', fall, 0, vel=.6, gain=.32, voices=3, spread=.08, cut=1000, peak=600, decay=.6, attack=.05, release=.5, vibrato=.14); d.buses['lead'] = echo(d.buses['lead'], .75, .4, .3)
    elif style == 'organ': melody(d, 'lead', 'piano', fall, 0, up=12, vel=.6, gain=.85, attack=.002, release=1.5); melody(d, 'lead', 'cello', fall, 0, vel=.55, gain=.4, attack=.12, release=1.)
    else: melody(d, 'lead', 'horn', fall, 0, vel=.6, gain=.6, attack=.07, release=1.); melody(d, 'lead', 'cello', fall, 0, vel=.6, gain=.45, pan=.2, attack=.1, release=1.)
    drum(d, 'drums', 'gongsoft', [0], [0], .7, .5); drum(d, 'drums', 'soft', [0, 1], [(0, 1), (2, .7)], .7, .7)
    return d, [[('full' if style != 'synth' else 'pad', .5, 1.), ('lead', .5, 1.), ('drums', .4, 1.)]]

PIECES = dict(yard=yard, battle=battle, boss=boss, win=win, lose=lose)
LOUD = dict(yard=-21, battle=-15, boss=-14.5, win=-15, lose=-19)
AIR = {'orchestra': 5.5, 'synth': 4., 'organ': 6.5}; LOWS = {'orchestra': 0, 'synth': -5, 'organ': 0}
HALL = {'orchestra': dict(length=2.9), 'synth': dict(length=2.4, bright=8000), 'organ': dict(length=3.8, bright=4200)}
def render(style, name):
    """The layers of a piece as they lie on top of each other, at the level they play."""
    import pyloudnorm
    d, layers = PIECES[name](style); loop = name not in ('win', 'lose'); out = []
    for mix in layers:
        x = sum(verb(d.out(bus), wet, **HALL[style]) * gain for bus, wet, gain in mix)
        x = high(x, 28); x = bell(x, 280, -2.4, 1.4); x = shelf(shelf(x, 3000, AIR[style]), -90, LOWS[style])
        out.append(d.wrap(glue(x, -16, 1.8), loop))
    if not loop:
        n = len(out[0]); out[0][-int(1.5 * SR):] *= np.linspace(1, 0, int(1.5 * SR))[:, None] ** 2
    whole = sum(out); k = 10 ** ((LOUD[name] - pyloudnorm.Meter(SR).integrated_loudness(whole)) / 20)
    return d, [x * k for x in out]

if __name__ == '__main__':
    import soundfile as sf
    from concurrent.futures import ProcessPoolExecutor
    folder, *want = sys.argv[1:]; os.makedirs(folder, exist_ok=True)
    styles = [w for w in want if w in HALL] or list(HALL); pieces = [w for w in want if w in PIECES] or list(PIECES)
    def one(job):
        s, p = job; d, layers = render(s, p)
        for i, x in enumerate(layers): sf.write(f'{folder}/{s}-{p}{i + 1 if len(layers) > 1 else ""}.wav', x.astype('float32'), SR, subtype='FLOAT')
        total = sum(layers); return f'{s:10}{p:7}{len(total) / SR:6.1f}s peak {np.abs(total).max():.2f} rms ' + ' '.join(f'{20 * np.log10((x ** 2).mean() ** .5):.1f}' for x in layers)
    import multiprocessing as mp
    with ProcessPoolExecutor(6, mp_context=mp.get_context('fork')) as ex:
        for line in ex.map(one, [(s, p) for p in ('battle', 'boss', 'yard', 'win', 'lose') if p in pieces for s in styles]): print(line, flush=True)

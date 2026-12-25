"""Recorded instruments for the music of Armada Fleet.

VSCO 2 Community Edition by Versilian Studios, released under CC0:
https://github.com/sgossner/VSCO-2-CE (commit pinned below). Only the notes the
score uses are fetched, into a cache outside the repository. The pitch of every
note is measured, since the instruments do not agree on what C3 is.
"""
import os, pathlib, re, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from math import gcd
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

COMMIT = '440300901dfe9275fd84e0b7763af1f8443ae62e'
BASE = f'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/{COMMIT}/'
CACHE = pathlib.Path(os.environ.get('VSCO', pathlib.Path.home() / '.cache/armada-music'))
SR = 44100

def names(prefix, notes, *tails): return [f'{prefix}{n}{t}' for n in notes.split() for t in tails]

SETS = {
  'cello': ('Strings/Cello Section/susvib/', names('susvib_', 'C1 E1 G1 B1 D2 F2 A2 C3 E3 G3 B3 D4 F4', '_v3_1')),
  'cellosoft': ('Strings/Cello Section/susvib/', names('susvib_', 'C1 E1 G1 B1 D2 F2 A2 C3 E3 G3 B3 D4 F4', '_v1_1')),
  'cellospic': ('Strings/Cello Section/spic/', names('spic_', 'C1 E1 G1 B1 D2 F2 A2 C3 E3 G3 B3 D4 F4', '_v2_RR1', '_v2_RR2')),
  'viola': ('Strings/Viola Section/susvib/', names('ViolaEns_susvib_', 'C2 E2 G2 B2 D3 F3 A3 C4 E4 G4 B4', '_v2_1')),
  'violasoft': ('Strings/Viola Section/susvib/', names('ViolaEns_susvib_', 'C2 E2 G2 B2 D3 F3 A3 C4 E4 G4 B4', '_v1_1')),
  'violaspic': ('Strings/Viola Section/spic/', names('Violas_spic_', 'C2 E2 G2 B2 D3 F3 A3 C4 E4 G4', '_v2_rr1', '_v2_rr2')),
  'violin': ('Strings/Violin Section/susVib/', names('VlnEns_susVib_', 'G2 A2 B2 D3 F#3 A3 C4 E4 G4 B4 D5', '_v2')),
  'violinsoft': ('Strings/Violin Section/susVib/', names('VlnEns_susVib_', 'G2 A2 B2 D3 F#3 A3 C4 E4 G4 B4 D5', '_v1')),
  'violinspic': ('Strings/Violin Section/Spic/', names('VlnEns_Spic_', 'G2 A2 B2 D3 F#3 A3 C4 E4 G4 B4 D5', '_v2_rr1', '_v2_rr2')),
  'violintrem': ('Strings/Violin Section/Trem/', names('VlnEns_Trem_', 'G2 B2 D3 A3 C4 E4 G4 B4 D5', '_v2')),
  'bass': ('Strings/Solo Contrabass/SusNV/', names('BKCtbss_SusNV_', 'E0 F#0 G0 A#0 C1 D1 E1 F#1 G#1 A1 C#2', '_v3_rr1')),
  'bassspic': ('Strings/Solo Contrabass/Spic/', names('BKCtbss_Spic_', 'E0 F#0 G0 A#0 C1 D1 E1', '_v3_rr1', '_v3_rr2')),
  'horn': ('Brass/F Horn/sus/', names('MOHorn_sus_', 'C1 D#1 G1 A#1 D2 F2 A2 C3', '_v3_1') + ['MOHorn_sus_D4_v1_1', 'MOHorn_sus_F4_v1_1']),
  'hornsoft': ('Brass/F Horn/sus/', names('MOHorn_sus_', 'C1 D#1 G1 A#1 D2 F2 A2 C3 D4', '_v1_1')),
  'hornstac': ('Brass/F Horn/stac/', names('MOHorn_stac_', 'A#1 D2 F2 A2 C3 D4', '_v3_rr1', '_v3_rr2')),
  'trombone': ('Brass/Tenor Trombone/sus/', names('tenortbn_sus_', 'D#1 F1 A#1 D2 F2 C3 D#3 F3', '_v3_1') + ['tenortbn_sus_A#0_v2_1', 'tenortbn_sus_C#1_v2_1']),
  'trombonestac': ('Brass/Tenor Trombone/stac/', names('tenortbn_stac_', 'A#0 F1 A#1 F2 A#2 D3 F3', '_v4_rr1')),
  'trumpet': ('Brass/Trumpet/sus/', names('Sum_SHTrumpet_sus_', 'F2 A2 C3 D#3 G3 A#3 D4 F4 A4', '_v3_rr1')),
  'tuba': ('Brass/Tuba/sus/', names('Tuba3_sus_', 'A#0 D#1 F1 A#1 D2 F2', '_v3_rr1_Mid')),
  'harp': ('Strings/Harp/', names('KSHarp_', 'D2 F2 A2 C3 E3 G3 B3 D4 F4 A4 C5 E5 G5 B5 D6', '_mf')),
  'piano': ('Keys/Upright Piano/', [f'Player_dyn1_rr1_{n:03d}' for n in range(8, 40, 2)]),
  'organ': ('Keys/Organ/Quiet/', [f'NT5_Man3Quiet_{n}_rr1' for n in range(122, 176, 3)]),
  'pedal': ('Keys/Organ/Quiet/', [f'NT5_PedalQuiet_{n:03d}_rr1' for n in range(64, 95, 3)]),
  'flute': ('Woodwinds/Flute/susvib/', names('LDFlute_susvib_', 'C3 E3 A3 C4 E4 A4 C5 E5 A5', '_v1_1')),
  'glock': ('Percussion/Glock/', names('glock_medium_', 'G4 C5 G5 C6 G6', '')),
  'timpani': ('Percussion/Timpani/', [f'Timpani{i}_Hit_v{4 if i>1 else 3}_rr{r}_Sum' for i in range(1, 6) for r in (1, 2)]),
}
DRUMS = {
  'boom': ('VSCO 1 Percussion/drums/bass/', ['bdrum_fff_1', 'bdrum_fff_2', 'bdrum3_fff_1']),
  'thud': ('VSCO 1 Percussion/drums/bass/', ['bdrum_muted_ff_1', 'bdrum_muted_fff_1', 'bdrum_muted_fff_2']),
  'soft': ('VSCO 1 Percussion/drums/bass/', ['bdrum_mp_1', 'bdrum_mp_2']),
  'giant': ('VSCO 1 Percussion/drums/other/ethnic/giant/mallet/', ['EthnicLargeMallet_hit_ff_1', 'EthnicLargeMallet_hit_ff_2', 'EthnicLargeMallet_hit_f_1']),
  'tenor': ('VSCO 1 Percussion/drums/tenor/tenor_lower/', ['tenor_ff_1', 'tenor_ff_2', 'tenor_ff_3', 'tenor_f_1', 'tenor_f_2']),
  'tenorsoft': ('VSCO 1 Percussion/drums/tenor/tenor_lower/', ['tenor_mf_1', 'tenor_mf_2', 'tenor_mf_3', 'tenor_mf_4']),
  'swell': ('VSCO 1 Percussion/varMetal/Cymbals/susp/', ['susp_hit_softmall_roll2_cresc']),
  'crash': ('VSCO 1 Percussion/varMetal/Cymbals/susp/', ['susp_hit_softmall_ff', 'susp_hit_hardmall_fff']),
  'gong': ('VSCO 1 Percussion/varMetal/Gong/', ['gong_hit_ff', 'gong_hit_mf']),
  'gongsoft': ('VSCO 1 Percussion/varMetal/Gong/', ['gong_hit_mp', 'gong_hit_p']),
  'anvil': ('Percussion/', ['Anvil_Hit1_v3_Sum', 'BrakeDrum1_Hammer_v3_Sum']),
  'shaker': ("VSCO 1 Percussion/varWood/Camo's Shaker/", None),
}

def fetch(path):
    f = CACHE / path
    if not f.exists():
        f.parent.mkdir(parents=True, exist_ok=True)
        data = urllib.request.urlopen(BASE + urllib.parse.quote(path), timeout=120).read()
        f.with_suffix('.part').write_bytes(data); f.with_suffix('.part').rename(f)
    return f

def read(path):
    x, sr = sf.read(fetch(path), dtype='float32', always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    x = x[:, :2]
    if sr != SR:
        g = gcd(sr, SR); x = resample_poly(x, SR // g, sr // g, axis=0).astype('float32')
    # Start at the sound itself.
    env = np.abs(x).max(1); top = env.max()
    if top <= 0: raise ValueError(path)
    at = max(0, int(np.argmax(env > top * .03)) - int(.004 * SR))
    return x[at:] / top

def pitch(x, low=26., high=2400.):
    """Fundamental in Hz of the steady part, by the harmonic product of an autocorrelation."""
    m = x.mean(1); a = int(.12 * SR); m = m[a:a + int(1.2 * SR)]
    if len(m) < 4096: m = x.mean(1)[:int(.8 * SR)]
    m = m - m.mean(); n = 1 << (int(np.ceil(np.log2(len(m)))) + 1)
    s = np.fft.rfft(m * np.hanning(len(m)), n); ac = np.fft.irfft(np.abs(s) ** 1.0, n)  # compressed spectrum
    lo, hi = int(SR / high), min(int(SR / low), len(ac) // 2 - 1)
    ac = ac / ac[0]; seg = ac[lo:hi]
    peaks = [i for i in range(1, len(seg) - 1) if seg[i] > seg[i - 1] and seg[i] >= seg[i + 1]]
    best = max(seg[i] for i in peaks); i = next(i for i in peaks if seg[i] > .82 * best)
    k = i + lo; y0, y1, y2 = ac[k - 1:k + 2]; k = k + .5 * (y0 - y2) / (y0 - 2 * y1 + y2)
    return SR / k

if __name__ == '__main__':
    jobs = [d + n + '.wav' for d, l in [*SETS.values(), *DRUMS.values()] if l for n in l]
    bad = []
    def get(p):
        try: fetch(p)
        except Exception as e: bad.append((p, e))
    with ThreadPoolExecutor(12) as ex: list(ex.map(get, jobs))
    print(len(jobs), 'files', bad)
    note = 'C C# D D# E F F# G G# A A# B'.split()
    for k, (d, l) in SETS.items():
        out = []
        for n in l:
            try: m = 69 + 12 * np.log2(pitch(read(d + n + '.wav')) / 440); r = round(m); out.append(f'{re.sub(r"^.*?_(?=[A-G0-9])", "", n)[:9]}={note[r % 12]}{r // 12 - 1}{100 * (m - r):+.0f}')
            except Exception as e: out.append(f'{n}:{e}')
        print(k, ' '.join(out))

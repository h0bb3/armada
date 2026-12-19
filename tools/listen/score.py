"""Two different edits of Arcturus (battle clock 12..72), not live gameplay."""
import base64
import json

from recordings import ROOT, OUT, load
from cuts import broadside, eclipse


# [battle second, cut, gain, pan, fixed rate, optional end pan]
# A follows individual gunners. Keep the paired reports at irregular intervals.
GUNS = [
    [12, 'hull', .047, 0, .91],
    [12.4, 'gun1', .85, -.22, .94],
    [12.67, 'bolt1', .23, .47, 1.04],
    [13.92, 'gun2', .43, .36, 1.19],
    [14.61, 'rupture1', .34, -.25, 1.24],
    [16.4, 'bolt0', .32, .43, .89],
    [17.12, 'bolt1', .17, .24, 1.22],
    [18.46, 'gun0', .93, -.34, .82],
    [18.77, 'gun2', .52, .33, .85],
    [19.44, 'rupture0', .37, .1, 1.25],
    [20.53, 'gun1', .47, -.57, 1.11],
    [21.09, 'rupture2', .72, .29, .89],
    [21.88, 'bolt0', .17, -.22, 1.09],
    [23.98, 'gun0', .46, .28, 1.25],
    [24.54, 'rupture1', .5, -.2, 1.06],
    [25.76, 'bolt0', .33, .55, .81],
    [25.95, 'bolt1', .14, .23, .94],
    [27.07, 'rupture0', .54, -.17, .86],
    [29.06, 'gun1', .41, -.44, .68],
    [29.59, 'bolt1', .26, -.21, 1.19],
    [30.86, 'gun2', .67, .32, 1.05],
    [31.42, 'rupture2', .42, .39, 1.28],
    [32.5, 'intake', .39, -.13, 1.16],
    [34.92, 'rupture1', .61, -.25, .79],
    [35.55, 'hull', .049, 0, 1.17],
    [36.68, 'gun0', .39, .21, .94],
    [37.05, 'gun1', .3, -.41, 1.31],
    [38.6, 'bolt1', .33, .22, .71],
    [39.31, 'bolt0', .17, .27, 1.24],
    [40.62, 'rupture2', .41, -.34, 1.09],
    [41.91, 'rupture0', .7, .23, 1.07],
    [42.42, 'gun2', .43, -.43, .72],
    [45.46, 'bolt1', .14, .5, 1.16],
    [46.1, 'rupture2', .32, .36, .75],
    [47.11, 'bolt0', .33, .56, .97],
    [48, 'gun1', .67, .15, .81],
    [48.56, 'rupture1', .68, -.26, .92],
    [48.89, 'bolt0', .17, -.43, .75],
    [52.21, 'gun0', .82, -.21, .71],
    [52.32, 'hull', .08, 0, 1.59],
    [55.21, 'intake', .49, .03, .76],
    [58.3, 'rupture0', .79, -.09, .69],
    [58.56, 'gun1', .19, -.46, .99],
    [59.26, 'bolt1', .19, -.49, .81],
    [60.81, 'bolt0', .18, -.35, 1.17],
    [62.12, 'rupture2', .56, .33, .95],
    [65.4, 'gun0', .54, -.14, 1.15],
    [65.65, 'bolt1', .24, -.25, 1.21],
    [68.11, 'gun2', .55, .32, 1.12],
    [69.42, 'rupture1', .59, -.29, .83],
    [70.77, 'rupture2', .32, .18, 1.44],
]

# B hears moving fields. Let a few passes and gaps carry the same scene.
FIELDS = [
    [12.28, 'pulse1', .55, -.5, .76, .38],
    [12.91, 'transit', .39, -.66, .72, .55],
    [16.17, 'drift', .062, 0, .8],
    [18.46, 'pulse0', .62, .51, .84, -.36],
    [19.12, 'pulse2', .25, -.33, 1.19],
    [21.09, 'breach1', .52, -.1, .71],
    [25.76, 'transit', .4, .72, 1.26, -.51],
    [27.07, 'breach0', .43, .15, .92],
    [29.06, 'pulse2', .35, -.38, .68, .69],
    [30.86, 'pulse1', .24, .47, 1.17],
    [32.5, 'well', .37, .04, 1.4],
    [34.92, 'breach1', .55, -.11, .96],
    [37.37, 'transit', .28, -.66, .94, .72],
    [38.6, 'pulse0', .21, .4, 1.32],
    [41.91, 'breach0', .59, .14, .77],
    [42.1, 'drift', .057, 0, 1.09],
    [46.1, 'pulse2', .32, .24, .88, -.5],
    [48.56, 'breach1', .55, .22, .8],
    [52.21, 'transit', .49, -.48, .62, .52],
    [55.21, 'well', .51, -.06, .87],
    [58.3, 'breach0', .73, .03, .69],
    [59.26, 'pulse0', .15, -.4, .7, .24],
    [62.12, 'transit', .27, .61, .82, -.73],
    [65.4, 'pulse1', .27, -.38, .91],
    [68.11, 'pulse0', .42, .43, 1.03, -.58],
    [69.42, 'breach1', .58, -.12, .91],
]


def score(opening, action, finale):
    cues = [[0, *opening, 0, 1], [66.12, *finale, 0, 1]]
    for at, sound, level, *params in action:
        cues.append([round(at-6, 3), sound, level, *params])
    return sorted(cues)


def build():
    load()
    files = [*broadside(), *eclipse()]
    bank = {path.stem: base64.b64encode(path.read_bytes()).decode() for path in files}
    scores = [score(('arrival', .83), GUNS, ('magazine', .91)),
              score(('aperture', 1), FIELDS, ('collapse', 1))]
    assert all(len(s) <= 96 and all(c[1] in bank for c in s) for s in scores)
    page = (ROOT / 'player.html').read_text(encoding='utf8')
    page = page.replace('/* BANK */', json.dumps(bank)).replace('/* SCORES */', json.dumps(scores))
    assert len(page.encode()) < 1_000_000
    path = OUT / 'armada.html'
    path.write_text(page, encoding='utf8')
    print(path, path.stat().st_size)


if __name__ == '__main__':
    build()

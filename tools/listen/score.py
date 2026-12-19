"""A one-minute editorial cut of Arcturus (battle clock 12..72), not live gameplay."""
import base64
import json

from recordings import ROOT, OUT, load
from cuts import arrival, battle, finale


def score(mix):
    # Times below are encounter seconds. Leave 6 s for the arrival, and
    # 4 s after the battle for a close-up of the flagship's loss.
    jump, battle_gain, end = {'a': (.84, 1, .93), 'b': (.92, .97, .91), 'c': (.79, 1.13, 1.04)}[mix]
    cues = [[0, 'jump-'+mix, jump, 0, 1], [66.16, 'final-'+mix, end, 0, 1]]

    def play(at, clip, level, pan=0, rate=1):
        cues.append([round(at-6, 3), clip, round(level*battle_gain, 4), pan, rate])

    # The same action can be inaudible at a distance. Entire salvos share
    # a wake. No fixed-rate firing loop or random sprinkling of impacts.
    if mix == 'a':
        play(12, 'drift0', .042, 0, .88)
        play(12.4, 'gun2', .43, -.38)
        play(13.92, 'arc1', .21, .66, .93)
        play(15.27, 'wake', .19, -.19, 1.16)
        play(16.1, 'shear0', .1, .7, .94)
        play(18.46, 'gun0', .55, -.62, .91)
        play(18.63, 'wake', .18, .35, 1.31)
        play(19.44, 'hull3', .25, .6, 1.15)
        play(20.53, 'arc0', .26, -.43, 1.1)
        play(21.09, 'hull2', .48, .54, .91)
        play(21.88, 'shear1', .09, -.38, 1.27)
        play(23.98, 'gun1', .22, .7, 1.2)
        play(24.54, 'hull0', .36, -.22, 1.18)
        play(25.76, 'arc1', .28, -.8, .77)
        play(27.07, 'hull3', .42, .27, .84)
        play(29.06, 'wake', .19, -.66, .91)
        play(30.86, 'gun2', .18, -.35, 1.28)
        play(31.42, 'hull1', .26, .63, 1.07)
        play(32.5, 'gravity', .19, .22, 1.33)
        play(34.84, 'hull0', .32, .33, .77)
        play(35.9, 'drift1', .031, 0, 1.14)
        play(36.68, 'wake', .13, .52, 1.38)
        play(38.6, 'arc0', .19, -.33, .74)
        play(39.31, 'arc1', .15, .81, 1.24)
        play(40.62, 'hull2', .28, -.57, 1.26)
        play(41.91, 'hull3', .51, .38, 1.04)
        play(42.42, 'wake', .21, -.18, .83)
        play(46.1, 'shear0', .16, .6, .79)
        play(47.11, 'arc0', .22, -.16, .94)
        play(48, 'gun1', .39, .55, .81)
        play(48.56, 'hull1', .56, -.3, .9)
        play(52.21, 'wake', .28, -.37, .88)
        play(55.21, 'gravity', .46)
        play(58.3, 'hull0', .68, -.05, .89)
        play(59.26, 'shear2', .16, -.55, .76)
        play(60.81, 'arc1', .13, -.64)
        play(62.12, 'hull2', .32, .52, .81)
        play(63.3, 'drift0', .029, 0, 1.33)
        play(65.4, 'hull1', .22, -.67, 1.19)
        play(68.11, 'arc0', .25, .37, 1.29)
        play(69.42, 'hull3', .46, -.27, .93)
        play(70.77, 'shear1', .11, -.45, .68)
    elif mix == 'b':
        play(12.4, 'shear1', .25, .1)
        play(12.43, 'gun1', .54, -.18, 1.08)
        play(13.92, 'gun0', .13, .62, 1.31)
        play(15.46, 'arc0', .18, .18, 1.08)
        play(16.31, 'shear2', .14, -.33, 1.25)
        play(16.9, 'drift1', .024, 0, 1.48)
        play(18.46, 'gun2', .55, -.36, 1.22)
        play(18.48, 'shear0', .27, -.27, .76)
        play(18.84, 'gun1', .26, .44, .85)
        play(19.44, 'shear1', .15, .7, .83)
        play(20.53, 'gun0', .28, -.34, 1.08)
        play(21.09, 'hull1', .24, .6, 1.26)
        play(21.88, 'arc1', .11, .38, .84)
        play(23.98, 'shear0', .12, -.3, 1.23)
        play(24.54, 'hull3', .35, -.15, 1.13)
        play(25.76, 'arc0', .32, -.54, .86)
        play(27.07, 'gun2', .33, .38, .89)
        play(27.32, 'shear2', .22, .24, .67)
        play(29.06, 'wake', .18, .11, 1.29)
        play(30.86, 'gun1', .43, .14)
        play(31.19, 'arc1', .15, -.57, 1.16)
        play(31.42, 'hull0', .2, -.22, 1.31)
        play(32.5, 'shear1', .12, .04, 1.26)
        play(34.92, 'gun0', .39, .24, .88)
        play(36.68, 'wake', .12, -.05, 1.02)
        play(38.6, 'shear2', .29, -.4, .94)
        play(38.69, 'hull1', .27, -.11, 1.07)
        play(39.31, 'arc0', .17, .63, 1.25)
        play(40.62, 'shear0', .16, .3, .89)
        play(41.91, 'hull2', .47, -.16, 1.18)
        play(42.42, 'gun2', .21, -.54, 1.08)
        play(43.6, 'drift0', .036, 0, 1.31)
        play(46.1, 'shear1', .21, .25, .68)
        play(46.19, 'gun1', .4, .37, .72)
        play(47.11, 'arc1', .14, -.52, .91)
        play(48, 'gun0', .36, -.29, 1.23)
        play(48.56, 'hull0', .39, .33, 1.11)
        play(48.67, 'shear2', .28, .5, .82)
        play(52.21, 'gun2', .44, .46, .74)
        play(52.32, 'wake', .22, .21, 1.17)
        play(55.21, 'gravity', .29, -.27, 1.17)
        play(58.3, 'gun1', .51, .23, .79)
        play(58.38, 'hull3', .47, -.16, 1.06)
        play(59.26, 'shear0', .16, .26, .71)
        play(60.81, 'arc0', .19, -.45, .96)
        play(62.12, 'hull1', .33, .45, .94)
        play(65.4, 'shear1', .12, -.63, 1.09)
        play(68.11, 'arc1', .25, .5, .72)
        play(69.42, 'gun0', .39, -.13, .95)
        play(69.63, 'shear2', .23, -.45, 1.09)
        play(70.77, 'hull0', .25, .41, 1.45)
    else:
        play(12, 'drift1', .055, 0, .73)
        play(12.4, 'arc0', .19, -.73, .67)
        play(14.8, 'wake', .16, .19, .82)
        play(18.46, 'gun2', .31, -.72, .68)
        play(19.44, 'shear2', .06, .87, .71)
        play(21.09, 'hull0', .49, .24, .72)
        play(25.76, 'arc1', .14, -.55, .64)
        play(27.07, 'hull2', .31, .75, .83)
        play(29.06, 'wake', .31, -.1, .74)
        play(32.5, 'gravity', .21, .23, 1.34)
        play(34.92, 'hull3', .43, -.41, .67)
        play(36.68, 'drift0', .038, 0, .8)
        play(38.6, 'arc0', .09, .89, .77)
        play(40.62, 'hull1', .21, .75, .87)
        play(41.91, 'hull2', .44, -.56, .64)
        play(46.1, 'wake', .15, -.33, 1.15)
        play(48.56, 'hull0', .51, .35, .81)
        play(52.21, 'arc1', .16, -.32, .57)
        play(55.21, 'gravity', .39)
        play(58.3, 'hull1', .68, -.16, .77)
        play(62.12, 'wake', .16, .14, .7)
        play(65.4, 'hull3', .23, .73, .75)
        play(68.11, 'arc0', .1, -.65, .61)
        play(69.42, 'hull2', .42, .3, .79)
    return sorted(cues)


def build():
    load()
    files = [*arrival(), *finale(), *battle()]
    bank = {path.stem: base64.b64encode(path.read_bytes()).decode() for path in files}
    scores = [score(mix) for mix in 'abc']
    assert all(len(s) <= 96 and all(c[1] in bank for c in s) for s in scores)
    page = (ROOT / 'player.html').read_text(encoding='utf8')
    page = page.replace('/* BANK */', json.dumps(bank)).replace('/* SCORES */', json.dumps(scores))
    assert len(page.encode()) < 1_000_000
    path = OUT / 'armada.html'
    path.write_text(page, encoding='utf8')
    print(path, path.stat().st_size)


if __name__ == '__main__':
    build()

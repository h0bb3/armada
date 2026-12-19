"""Three perspectives on the same arrival, battle and carrier loss."""
from recordings import Clip


def arrival():
    # A. The jump opens at 1.55 s. A reverse reflection gives way to a wide
    # pressure front. Keep the low end centred as the wake crosses the frame.
    a = Clip(5.8)
    a.layer('launch', 7, .91, 28, 144, .81, [(0,0), (.6,.4), (1.35,1), (1.53,0)])
    a.layer('thunder', .77, -.4, 66, 780, .58, [(.12,0), (1.37,1), (1.5,0)], -.34)
    a.layer('blast', 47.31, .82, 32, 650, .89, [(1.51,0), (1.65,1), (2.12,.66), (3.4,0)])
    a.layer('gun', .15, .41, 96, 1420, .52, [(1.54,0), (1.61,1), (2.3,.28), (3.16,0)])
    a.layer('launch', 2, .79, 27, 149, 1, [(1.53,0), (1.85,1), (2.65,.76), (5.45,0)])
    a.layer('thunder', 1.69, .58, 64, 590, .53, [(1.6,0), (2.17,1), (3.1,.38), (5.7,0)],
            [(1.6,-.71), (3.6,.83)])
    a.space(.26, 1.28)
    yield a.save('jump-a')

    # B. The pressure arrives through the deck. A small structural failure
    # precedes the close, dry blast, with a much shorter release.
    b = Clip(4.3)
    b.layer('gun', .16, -.67, 55, 670, .42, [(0,0), (.81,.52), (1.36,1), (1.43,0)])
    b.layer('launch', 16, 1.41, 31, 175, .58, [(0,0), (1.21,1), (1.44,0)])
    b.layer('crack', 2.64, .19, 215, 1870, .21, [(1.09,0), (1.18,1), (1.49,0)], -.43)
    b.layer('gun', 6.37, .52, 48, 1470, 1, [(1.51,0), (1.62,1), (1.82,.81), (2.8,0)])
    b.layer('blast', 131.08, .74, 30, 510, .85, [(1.52,0), (1.79,1), (2.63,0)])
    b.layer('crack', .67, .22, 185, 1260, .26, [(1.58,0), (1.71,1), (2.21,0)], .38)
    b.layer('launch', 12, 1.03, 30, 168, .78, [(1.57,0), (1.86,1), (2.53,.36), (4.22,0)])
    b.space(.12, .48)
    yield b.save('jump-b')

    # C. A distant opening heard across a gap in the hull vibration.
    c = Clip(5.9)
    c.layer('blast', 2.25, -.61, 43, 620, .83, [(0,0), (1.17,1), (1.32,0)],
            [(0,.75), (1.24,-.36)])
    c.layer('launch', 22, .76, 25, 115, .49, [(0,0), (1.1,1), (1.29,0)])
    c.layer('distant', 53.75, 1.37, 29, 370, .75, [(1.51,0), (1.7,1), (2.35,0)])
    c.layer('thunder', .73, .32, 43, 560, .94, [(1.53,0), (1.84,1), (2.98,.65), (5.44,0)],
            [(1.53,-.42), (3.6,.57)])
    c.layer('launch', 33, .85, 26, 123, 1, [(1.63,0), (2.37,1), (3.27,.69), (5.9,0)])
    c.space(.42, 1.74)
    yield c.save('jump-c')


def finale():
    a = Clip(2.45)
    a.layer('gun', .12, .57, 78, 1620, .79, [(0,0), (.076,1), (.31,.6), (.92,0)])
    a.layer('blast', 2.21, .71, 33, 490, 1, [(0,0), (.18,1), (.61,.74), (1.64,0)])
    a.layer('launch', 4.7, .86, 28, 126, .8, [(.04,0), (.21,1), (.63,.78), (2.17,0)])
    a.layer('thunder', 1.95, .5, 96, 1100, .48, [(.15,0), (.35,1), (.74,.35), (1.28,0)], -.37)
    a.space(.23, .86)
    yield a.save('final-a')

    b = Clip(1.95)
    b.layer('crack', 2.64, .24, 155, 1940, .44, [(0,0), (.033,1), (.31,.47), (.56,0)], .28)
    b.layer('gun', 6.365, .69, 75, 1750, .96, [(.018,0), (.078,1), (.27,.86), (.81,0)])
    b.layer('blast', 47.32, 1.03, 34, 405, .92, [(.02,0), (.16,1), (.41,.68), (1.21,0)])
    b.layer('launch', 10.1, 1.16, 28, 143, .73, [(.025,0), (.21,1), (.58,.61), (1.84,0)])
    b.layer('crack', .67, .16, 133, 1290, .23, [(.21,0), (.42,1), (1,0)], -.55)
    b.space(.12, .46)
    yield b.save('final-b')

    c = Clip(2.65)
    c.layer('thunder', 1.96, -.73, 110, 1250, .45, [(0,0), (.28,1), (.35,0)])
    c.layer('distant', 17.83, 1.46, 27, 430, 1, [(.53,0), (.68,1), (1.32,0)])
    c.layer('blast', 171, .77, 36, 510, .97, [(.54,0), (.67,1), (1.13,.63), (2.42,0)])
    c.layer('thunder', .74, .53, 89, 850, .55, [(.5,0), (.66,1), (.95,.6), (1.86,0)], .23)
    c.layer('launch', 5.2, .88, 27, 122, .63, [(.59,0), (.82,1), (1.44,.45), (2.52,0)])
    c.space(.32, 1.13)
    yield c.save('final-c')


def battle():
    # Intermittent vibration. Neither take loops.
    for i, start in enumerate((18, 54)):
        bed = Clip(8.7)
        bed.layer('launch', start, .93, 30, 128, 1, [(0,0), (1.87,1), (6,.65), (8.7,0)])
        bed.layer('thunder', 6.5+i, .49, 66, 227, .43, [(0,0), (3.4,.74), (5.4,1), (8.4,0)],
                  [(0,-.55), (8,.55)])
        yield bed.save('drift'+str(i), 56)

    # The loose parts of the deck travel separately from the main front.
    for index, (start, speed) in enumerate(((.68,.22), (2.63,.19), (5.96,.21))):
        x = Clip(.52)
        x.layer('crack', start, speed, 190, 1820, .74, [(0,0), (.064,1), (.31,.61), (.51,0)])
        x.layer('gun', .45+index*.17, .7, 126, 815, .4, [(.018,0), (.083,1), (.43,0)])
        x.space(.14, .29)
        yield x.save('shear'+str(index), 80)

    for i, (start, rate) in enumerate(((.134,.58), (6.36,.74), (.17,.43))):
        gun = Clip(1.13)
        gun.layer('gun', start, rate, 78, 1590-i*250, 1, [(0,0), (.066,1), (.2,.7), (.83,0)])
        gun.layer('thunder', .76+i*.57, .81, 132, 935, .38, [(.04,0), (.12,1), (.53,0)])
        gun.layer('launch', 5+i, 1.33, 39, 200, .55, [(0,0), (.162,1), (.34,.65), (1.03,0)])
        gun.space(.16, .69)
        yield gun.save('gun'+str(i), 96)

    # An energy discharge opens backwards, then a short, dry pressure release.
    for i, begin in enumerate((.76, 1.95)):
        arc = Clip(.78)
        arc.layer('thunder', begin, -.78, 213, 1620, 1, [(0,0), (.135,1), (.168,0)], -.24)
        arc.layer('gun', 6.44, .95, 184, 1340, .76, [(.118,0), (.16,1), (.59,0)], .32)
        arc.layer('blast', 131.35, 1.51, 74, 490, .55, [(.03,0), (.18,1), (.74,0)])
        arc.space(.23, .42)
        yield arc.save('arc'+str(i), 96)

    for i, start in enumerate((47.36, 131.13, 171.04, 2.26)):
        hull = Clip(1.58)
        hull.layer('blast', start, .89+i*.08, 34, 660, 1, [(0,0), (.14,1), (.43,.74), (1.3,0)])
        hull.layer('thunder', (.77, 1.51, 1.93, 4.12)[i], .76, 96, 1230, .58,
                   [(0,0), (.065,1), (.51,.4), (1.14,0)])
        hull.layer('launch', 27+2*i, .95, 36, 150, .52, [(0,0), (.2,1), (1.46,0)])
        hull.space(.2, .65)
        yield hull.save('hull'+str(i))

    wake = Clip(2.2)
    wake.layer('gun', .32, -.58, 60, 890, .78, [(0,0), (.72,.4), (1.06,1), (1.18,0)],
               [(0,-.84), (1.19,.67)])
    wake.layer('thunder', 1.85, .67, 87, 640, .71, [(.48,0), (1.18,1), (2.2,0)],
               [(.48,-.41), (1.34,.83)])
    wake.layer('launch', 26, 1.1, 41, 154, .69, [(0,0), (1.03,1), (2.13,0)])
    wake.space(.18, .64)
    yield wake.save('wake')

    void = Clip(2.84)
    void.layer('thunder', .78, -.55, 74, 520, .58, [(0,0), (1.65,.37), (2.45,1), (2.56,0)])
    void.layer('launch', 35, .9, 28, 146, 1, [(0,0), (2.35,1), (2.51,0)])
    yield void.save('gravity', 80)

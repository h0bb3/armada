"""Independent source palettes. Keep even the jumps and ambience distinct."""
from recordings import Clip


def broadside():
    # The hull tears through, then the shock front reaches the listener at
    # 1.55 s. Leave the natural movement of the building collapse intact.
    jump = Clip(4.5)
    jump.layer('demolition', 11.06, .71, 66, 420, .68, [(0,0), (.19,1), (.59,.57), (1.48,.06)])
    jump.layer('dynamite', .085, -.52, 110, 940, .53, [(.5,0), (1.46,1), (1.55,0)])
    jump.layer('demolition', 10.02, .87, 47, 1500, 1, [(1.49,0), (1.55,1), (2.31,.91), (4.39,0)])
    jump.layer('distant', 69.55, 1.7, 45, 490, .97, [(1.51,0), (1.58,1), (2.36,0)])
    jump.layer('dynamite', .023, .34, 86, 1160, .66, [(1.5,0), (1.58,1), (2.1,.5), (3.85,0)])
    yield jump.save('arrival')

    final = Clip(2.15)
    final.layer('dynamite', .004, .36, 82, 1470, .71, [(0,0), (.031,1), (.36,.43), (1,0)])
    final.layer('demolition', 10.195, .81, 41, 840, 1, [(.015,0), (.061,1), (.39,1), (1.89,0)])
    final.layer('distant', 3.28, 1.58, 45, 380, .95, [(0,0), (.067,1), (.48,.8), (.66,0)])
    final.layer('demolition', 11.11, .49, 73, 1280, .48, [(.26,0), (.43,1), (1.54,0)])
    yield final.save('magazine')

    for i, (start, speed) in enumerate(((17.85, 1.87), (53.73, 1.6), (69.58, 2.11))):
        gun = Clip(.78)
        gun.layer('distant', start, speed, 49, 472, .95, [(0,0), (.038,1), (.21,.68), (.63,0)])
        gun.layer('dynamite', .012*i, .53+i*.13, 118, 1710, .65,
                  [(0,0), (.021,1), (.123,.52), (.6,0)])
        gun.layer('demolition', 10.78+.23*i, .84, 134, 1010, .35,
                  [(.032,0), (.081,1), (.72,0)])
        yield gun.save('gun'+str(i))

    for i, start in enumerate((10.18, 10.31, 10.72)):
        hit = Clip(1.34)
        hit.layer('demolition', start, .76+i*.21, 44, 830, 1,
                  [(0,0), (.073,1), (.35,.8), (1.29,0)])
        hit.layer('dynamite', .08+i*.18, .49, 156, 1440, .54,
                  [(0,0), (.039,1), (.35,.5), (.89,0)])
        yield hit.save('rupture'+str(i))

    for i, start in enumerate((.061,.34)):
        burst = Clip(.37)
        burst.layer('dynamite', start, .79+i*.38, 196, 1280, 1,
                    [(0,0), (.025,1), (.085,.74), (.33,0)])
        burst.layer('demolition', 10.28+i*.73, 1.1, 142, 1040, .83,
                    [(.015,0), (.047,1), (.3,0)])
        yield burst.save('bolt'+str(i))

    shock = Clip(1.87)
    shock.layer('demolition', 10.21, -.91, 56, 652, 1, [(0,0), (1.61,1), (1.77,0)])
    shock.layer('distant', 17.86, -1.32, 54, 250, .55, [(1.21,0), (1.73,1), (1.8,0)])
    yield shock.save('intake')

    bed = Clip(4.47)
    bed.layer('demolition', 10.78, .59, 49, 186, 1, [(0,0), (.64,.42), (2.7,1), (4.45,0)])
    bed.layer('dynamite', .49, .76, 64, 194, .58, [(0,0), (2,1), (4.2,0)])
    yield bed.save('hull')


def eclipse():
    # Fold inwards, cut to vacuum, then open into a single rolling wake.
    # No gun reports or structural impacts in this perspective.
    jump = Clip(5.83)
    jump.layer('pass', 5.19, .78, 89, 820, .73, [(0,0), (1.12,1), (1.22,0)])
    jump.layer('launch', 15, 1.31, 42, 170, .49, [(0,0), (.91,1), (1.23,0)])
    jump.layer('thunder', .77, .35, 43, 560, .93, [(1.55,0), (1.8,1), (2.36,.63), (4.76,0)])
    jump.layer('launch', 6.61, 1.12, 42, 176, 1, [(1.54,0), (1.75,1), (2.58,.82), (5.66,0)])
    jump.layer('pass', 5.63, .49, 61, 315, .58, [(1.68,0), (2.7,1), (5.82,0)])
    yield jump.save('aperture')

    final = Clip(2.78)
    final.layer('pass', 6.46, -.93, 99, 850, .52, [(0,0), (.39,1), (.47,0)])
    final.layer('thunder', .76, .64, 49, 720, .94, [(.76,0), (.87,1), (1.2,.7), (1.85,0)])
    final.layer('launch', 2.94, 1.55, 42, 205, 1, [(.81,0), (.94,1), (1.43,.73), (2.63,0)])
    final.layer('pass', 6.02, .54, 53, 360, .74, [(.78,0), (1.04,1), (2.47,0)])
    yield final.save('collapse')

    for i, start in enumerate((1.89, 3.03, 20.52)):
        pulse = Clip(.55)
        pulse.layer('pass', (6.62, 7.87, 8.55)[i], 1.24, 172, 899, 1,
                    [(0,0), (.118,1), (.16,.65), (.33,0)])
        pulse.layer('arrow', start, .69, 220, 1590, .9, [(.035,0), (.101,1), (.28,0)])
        pulse.layer('thunder', .84+i*.5, -.84, 119, 780, .46,
                    [(.08,0), (.18,1), (.53,0)])
        yield pulse.save('pulse'+str(i))

    for i, start in enumerate((.86, 1.95)):
        field = Clip(1.38)
        field.layer('thunder', start, .48+i*.13, 61, 710, .8,
                    [(0,0), (.15,1), (.6,.54), (1.24,0)])
        field.layer('launch', 29+i*6, 1.83, 43, 214, 1,
                    [(0,0), (.23,1), (.43,.84), (1.36,0)])
        yield field.save('breach'+str(i))

    wake = Clip(1.74)
    wake.layer('pass', 4.65, 1.71, 100, 934, 1, [(0,0), (.78,1), (1.14,.42), (1.73,0)])
    wake.layer('thunder', .79, -.83, 130, 683, .45, [(.03,0), (.72,1), (.81,0)])
    yield wake.save('transit')

    well = Clip(2.33)
    well.layer('pass', 5.4, -.74, 62, 572, .76, [(0,0), (2.08,1), (2.17,0)])
    well.layer('launch', 21, .94, 41, 122, 1, [(0,0), (1.81,1), (2.19,0)])
    yield well.save('well')

    bed = Clip(5.15)
    bed.layer('launch', 41, 1.36, 41, 139, 1, [(0,0), (1.42,1), (3,.85), (5.1,0)])
    bed.layer('pass', 6.57, .41, 90, 214, .42, [(.34,0), (2.1,1), (5.1,0)])
    yield bed.save('drift')

"""Drive free flight the way a visitor does: mouse, keys, gamepad and touch."""
from capture import launch, sync_playwright
import sys

PAD = """window.pad={connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
navigator.getGamepads=()=>window.padOn?[pad]:[];"""
HELP = """window.probe=()=>{const e=armada.eye,p=armada.ui.pilot,d=e.getWorldDirection(e.position.clone());
return {p:e.position.toArray(),d:d.toArray(),mode:armada.stats.mode,ship:p.ship?.id??null,far:p.ship?e.position.distanceTo(p.ship.pos):null,speed:p.speed,
middle:p.ship?p.ship.pos.clone().project(e).toArray().slice(0,2):null,len:p.ship?.length}}"""
SEEK = """()=>{const s=document.getElementById('seek');s.value=30;s.dispatchEvent(new Event('input'))}"""


def main():
    url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
    with sync_playwright() as pw:
        b = launch(pw)
        errors = []

        def page(**kw):
            c = b.new_context(**kw)
            p = c.new_page()
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.add_init_script(PAD)
            p.goto(url+'?bench&seed=arcturus')
            p.wait_for_function('window.armada?.stats.mode')
            p.evaluate(HELP)
            p.evaluate(SEEK)
            p.wait_for_timeout(300)
            return p

        # Read what is on screen after the last input, however slow the machine.
        def look(p): return p.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(probe()))))')
        p = page(viewport={'width': 1000, 'height': 600})
        # Either button looks around. The view turns, the place stays.
        for button in ('left', 'right'):
            p.mouse.move(500, 300); p.mouse.down(button=button); p.mouse.move(520, 300); a = look(p)
            p.mouse.move(640, 300, steps=6); p.wait_for_timeout(60); c = look(p); p.mouse.up(button=button)
            assert c['mode'] == 'free' and a['d'] != c['d'], (button, a, c)
        p.keyboard.press('g'); p.wait_for_timeout(100)

        def travel(*keys, ms=700):
            a = look(p)
            for k in keys: p.keyboard.down(k)
            p.wait_for_timeout(ms)
            for k in keys: p.keyboard.up(k)
            c = look(p); p.wait_for_timeout(450)
            return [y-x for x, y in zip(a['p'], c['p'])], a, c
        assert travel('e')[0][1] > 12 and travel('q')[0][1] < -12
        move, a, _ = travel('w')
        assert sum(x*y for x, y in zip(move, a['d'])) > 12
        move, a, _ = travel('ArrowDown')
        assert sum(x*y for x, y in zip(move, a['d'])) < -12
        a = look(p); p.mouse.wheel(0, -200); p.wait_for_timeout(500); c = look(p)
        assert sum((y-x)*d for x, y, d in zip(a['p'], c['p'], a['d'])) > 4, 'wheel forward'
        p.mouse.down(button='right'); p.mouse.wheel(0, -300); p.wait_for_timeout(80); p.mouse.up(button='right')
        assert look(p)['speed'] > 70
        # Follow, orbit, zoom, let go.
        p.keyboard.press('f'); p.wait_for_timeout(1200); a = look(p)
        assert a['ship'] is not None and max(map(abs, a['middle'])) < .02, a
        p.mouse.move(400, 300); p.mouse.down(); p.mouse.move(650, 260, steps=6); p.wait_for_timeout(80); p.mouse.up(); c = look(p)
        assert abs(c['far']-a['far']) < .5 and max(map(abs, c['middle'])) < .02 and a['d'] != c['d']
        p.mouse.wheel(0, 300); p.wait_for_timeout(80); assert look(p)['far'] > a['far']*1.2
        p.screenshot(path='review/follow.png')
        p.keyboard.press('Escape'); p.wait_for_timeout(60); c = look(p); assert c['ship'] is None and c['mode'] == 'free'
        p.keyboard.press('Escape'); p.wait_for_timeout(60); assert look(p)['mode'] not in ('free', 'xr')
        p.keyboard.press('c'); p.wait_for_timeout(60); assert look(p)['mode'] == 'free'
        # Around 41s the nearest ship is behind the director button. Use a
        # fixed view for this gesture regardless of the preceding test speed.
        p.keyboard.press('Space'); p.evaluate(SEEK); look(p)
        p.keyboard.press('g'); look(p)
        at = p.evaluate("""()=>{const e=armada.eye,s=armada.ui.pilot.find(0,0,true),v=s.pos.clone().project(e);return [(v.x+1)*500,(1-v.y)*300,s.id]}""")
        assert p.evaluate('([x,y])=>document.elementFromPoint(x,y)?.id', at) == 'space', at
        p.mouse.dblclick(at[0], at[1]); assert look(p)['ship'] == at[2], at
        p.keyboard.press('Space')
        p.keyboard.press('w'); p.wait_for_timeout(60); assert look(p)['ship'] is None, 'keys let go'
        # Letting go halfway through the glide keeps the view.
        p.keyboard.press('g'); p.wait_for_timeout(80); p.keyboard.press('f'); p.wait_for_timeout(200)
        jump = p.evaluate("""async()=>{const d=()=>{const v=probe().d;return v};const a=d();dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape'}));
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const b=d();return Math.acos(Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))}""")
        assert look(p)['ship'] is None and jump < .06, jump
        # The director button wins over a drag that is still going on.
        p.mouse.move(400, 300); p.mouse.down(); p.mouse.move(450, 300, steps=3); p.keyboard.press('c')
        p.mouse.move(520, 300, steps=3); p.wait_for_timeout(60); assert look(p)['mode'] != 'free'; p.mouse.up()
        # Nothing flies behind the help.
        p.keyboard.press('c'); p.keyboard.down('w'); p.wait_for_timeout(100); p.keyboard.press('?'); p.wait_for_timeout(60)
        p.evaluate('window.padOn=true;pad.axes[1]=-1'); a = look(p); p.wait_for_timeout(300); c = look(p)
        assert max(abs(x-y) for x, y in zip(a['p'], c['p'])) < 1e-6, 'flew behind the help'
        p.evaluate('window.padOn=false;pad.axes[1]=0'); p.keyboard.up('w'); p.keyboard.press('Escape'); p.wait_for_timeout(60)
        p.keyboard.press('c'); p.keyboard.press('c'); p.wait_for_timeout(60)
        # Gamepad: from the director straight into flight.
        p.keyboard.press('c'); p.evaluate('window.padOn=true;pad.axes[3]=0;pad.axes[1]=-1'); p.wait_for_timeout(600)
        a = look(p); assert a['mode'] == 'free'
        p.evaluate('pad.axes[1]=0;pad.buttons[7].value=1'); p.wait_for_timeout(700); c = look(p)
        assert c['p'][1]-a['p'][1] > 10, 'right trigger climbs'
        p.evaluate('pad.buttons[7].value=0;pad.axes[2]=1'); p.wait_for_timeout(300); assert look(p)['d'] != c['d']
        p.evaluate('pad.axes[2]=0;pad.buttons[0].pressed=true'); p.wait_for_timeout(120)
        assert look(p)['ship'] is not None
        p.evaluate('pad.buttons[0].pressed=false'); p.wait_for_timeout(60)
        p.evaluate('pad.buttons[3].pressed=true'); p.wait_for_timeout(120); assert look(p)['mode'] != 'free'
        p.evaluate('pad.buttons[3].pressed=false;window.padOn=false')
        # Help lists the same controls and fits.
        p.keyboard.press('?'); p.wait_for_timeout(100); p.screenshot(path='review/controls.png')
        box = p.evaluate("(()=>{const g=document.getElementById('guide').getBoundingClientRect();return [g.top,g.bottom,innerHeight]})()")
        assert box[0] >= 0 and box[1] <= box[2], box
        p.close()

        q = page(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
        cdp = q.context.new_cdp_session(q)

        def fingers(kind, *points):
            cdp.send('Input.dispatchTouchEvent', dict(type=kind, touchPoints=[dict(x=x, y=y, id=i) for i, (x, y) in enumerate(points)]))
        q.locator('#free').tap(); q.wait_for_timeout(200)
        a = look(q); fingers('touchStart', (150, 300), (240, 300))
        for d in range(1, 9): fingers('touchMove', (150-d*7, 300), (240+d*7, 300)); q.wait_for_timeout(16)
        fingers('touchEnd'); q.wait_for_timeout(100); c = look(q)
        assert sum((y-x)*d for x, y, d in zip(a['p'], c['p'], a['d'])) > 15 and a['d'] == c['d'], ('pinch', a, c)
        at = q.evaluate("""()=>{const e=armada.eye,s=armada.ui.pilot.find(0,.2,true),v=s.pos.clone().project(e);return [(v.x+1)*195,(1-v.y)*422]}""")
        for _ in range(2):
            fingers('touchStart', tuple(at)); q.wait_for_timeout(30); fingers('touchEnd'); q.wait_for_timeout(90)
        q.wait_for_timeout(1000); a = look(q); assert a['ship'] is not None, ('double tap', at, q.evaluate('([x,y])=>document.elementFromPoint(x,y)?.id', at))
        q.screenshot(path='review/follow-phone.png')
        fingers('touchStart', (100, 300), (280, 300))
        for d in range(1, 9): fingers('touchMove', (100+d*7, 300), (280-d*7, 300)); q.wait_for_timeout(16)
        fingers('touchEnd'); q.wait_for_timeout(80); assert look(q)['far'] > a['far']*1.3, 'pinch out'
        q.locator('#help').tap(); q.wait_for_timeout(200); q.screenshot(path='review/controls-phone.png')
        b.close()
        assert not errors, errors
        print('Mouse, keys, wheel, follow, gamepad, pinch and double tap passed.')


if __name__ == '__main__':
    main()

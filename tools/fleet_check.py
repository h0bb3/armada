"""Pause and fly in a battle of Armada Fleet, with mouse and keys and with fingers.
   python tools/fleet_check.py [address of the game]"""
from capture import launch, sync_playwright
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path
import sys

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/fleet/'
PROBE = """()=>{const s=fleetGame.theatre,e=s.eye;return {t:s.t,paused:s.paused,free:s.free,mode:s.mode,
p:e.position.toArray(),d:e.getWorldDirection(e.position.clone()).toArray(),ship:s.pilot.ship?.id??null}}"""


def begin(p):
    p.goto(URL)
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    battle(p)


def battle(p):
    p.evaluate("""()=>{const g=fleetGame.state,s=g.cards.find(c=>c.kind==='cruiser'||c.kind==='destroyer');
      if(!g.front.some(Boolean)&&s)g.front[1]={id:s.id,modules:[]};fleetGame.state=g;fleetGame.attack()}""")
    p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000)


def look(p):
    return p.evaluate(f'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(({PROBE})()))))')


def far(a, b): return sum((x-y)**2 for x, y in zip(a, b))**.5


def still(p):
    a = look(p); p.wait_for_timeout(300); b = look(p)
    assert a['paused'] and a['t'] == b['t'], ('time stands still', a, b)
    return b


def fits(p):
    out = p.evaluate("""()=>[...document.querySelectorAll('.tools button,#steer:not([hidden]) #stick,#steer:not([hidden]) button')].filter(b=>b.offsetWidth).map(b=>{
      const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      return [b.id,r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&(h===b||b.contains(h))]}).filter(x=>!x[1])""")
    assert not out, ('buttons outside or covered', out)


def desk(b, errors):
    p = b.new_context(viewport={'width': 1440, 'height': 900}).new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    begin(p); fits(p)
    p.wait_for_timeout(2500); p.keyboard.press('Space'); a = still(p); assert not a['free']
    p.mouse.move(700, 450); p.mouse.down(); p.mouse.move(900, 420, steps=5); p.mouse.up(); c = look(p)
    assert c['paused'] and c['free'] and far(a['d'], c['d']) > .2 and far(a['p'], c['p']) < 1, ('look while paused', a, c)
    p.keyboard.down('w'); p.wait_for_timeout(600); p.keyboard.up('w'); d = still(p)
    assert far(c['p'], d['p']) > 12, 'fly while paused'
    p.screenshot(path='review/fleet-desk-free.png')
    p.keyboard.press('Space'); p.wait_for_timeout(200); e = look(p); assert not e['paused'] and e['t'] > d['t'] and e['free']
    # From the automatic view there is always a ship in sight to follow.
    p.keyboard.press('c'); look(p); p.keyboard.press('f'); p.wait_for_timeout(100); assert look(p)['ship'] is not None
    p.locator('#fly').click(); a = look(p); assert a['mode'] != 'free' and not a['free'] and a['ship'] is None, 'auto lets go of the ship'
    # Clicking the drawing on a button may not leave Space tied to it.
    assert p.locator('#fly').is_hidden(), 'only what is needed while the battle runs'
    p.keyboard.press('Space'); p.locator('#fly svg').click(); p.keyboard.press('Space'); a = look(p); assert a['free'] and not a['paused']; p.keyboard.press('Space'); still(p)
    p.keyboard.press('Space'); p.locator('#fly').click()
    # Space still pauses after a click on another button.
    p.keyboard.press('Space'); still(p); p.locator('#hold').click(); assert not look(p)['paused']
    p.keyboard.press('c'); p.locator('#hold').click(); p.locator('#skip').click(); p.wait_for_timeout(200)
    c = look(p); assert not c['paused'], 'skip goes on'
    p.wait_for_function("!document.querySelector('#result').hidden", timeout=40000)
    p.wait_for_timeout(800); assert p.evaluate("document.querySelector('#hud').inert"); a = look(p); p.keyboard.down('w'); p.wait_for_timeout(300); p.keyboard.up('w'); assert far(a['p'], look(p)['p']) < 5
    p.locator('.next').click(); p.locator('#result .card').first.click(); p.wait_for_timeout(700); p.locator('#result .card').first.click()
    p.wait_for_selector('#yard:not([hidden])'); battle(p); a = look(p)
    assert not a['free'] and not a['paused'], 'a new battle starts by itself'


def phone(b, errors):
    p = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    begin(p); fits(p); cdp = p.context.new_cdp_session(p)

    def fingers(kind, *points):
        cdp.send('Input.dispatchTouchEvent', dict(type=kind, touchPoints=[dict(x=x, y=y, id=i) for i, (x, y) in enumerate(points)]))
    p.wait_for_timeout(2500); p.locator('#hold').tap(); a = still(p)
    p.screenshot(path='review/fleet-phone-paused.png')
    fingers('touchStart', (200, 400))
    for i in range(1, 7): fingers('touchMove', (200+i*15, 400)); p.wait_for_timeout(16)
    fingers('touchEnd'); c = look(p); assert c['free'] and far(a['d'], c['d']) > .2, ('drag', a, c)
    fits(p)
    fingers('touchStart', (150, 400), (240, 400))
    for i in range(1, 9): fingers('touchMove', (150-i*7, 400), (240+i*7, 400)); p.wait_for_timeout(16)
    fingers('touchEnd'); d = look(p); assert far(c['p'], d['p']) > 15 and far(c['d'], d['d']) < 1e-6, ('pinch', c, d)
    box = p.locator('#stick').bounding_box(); x, y = box['x']+52, box['y']+52
    fingers('touchStart', (x, y)); fingers('touchMove', (x, y-34)); p.wait_for_timeout(600); fingers('touchEnd'); e = still(p)
    assert far(d['p'], e['p']) > 12, 'stick'
    box = p.locator('#up').bounding_box(); fingers('touchStart', (box['x']+20, box['y']+20)); p.wait_for_timeout(500); fingers('touchEnd')
    assert look(p)['p'][1] > e['p'][1]+8, 'up'
    p.screenshot(path='review/fleet-phone-free.png')
    # The stick lets go of a ship that is being followed.
    p.evaluate('fleetGame.theatre.pilot.focus(fleetGame.theatre.world.ships[0])'); p.wait_for_timeout(1000); a = look(p); assert a['ship'] is not None
    box = p.locator('#stick').bounding_box(); fingers('touchStart', (box['x']+52, box['y']+86)); p.wait_for_timeout(500); fingers('touchEnd')
    e = look(p); assert e['ship'] is None and far(a['p'], e['p']) > 10, 'stick while following'
    p.locator('#fly').tap(); a = look(p); assert not a['free'] and a['paused'] and p.locator('#steer').is_hidden()
    p.locator('#hold').tap(); assert not look(p)['paused']


SAID = """()=>{const seen=e=>!e.hidden&&+getComputedStyle(e).opacity>.05,go=document.querySelector('#go');
return {coach:seen(document.querySelector('#coach'))?document.querySelector('#coach').textContent:'',
toast:document.querySelector('#toast').classList.contains('on')?document.querySelector('#toast').textContent:'',
odds:document.querySelector('.meter b').textContent,wait:go.classList.contains('wait'),aria:go.ariaDisabled,
away:document.querySelector('#yard').classList.contains('leaving')||document.querySelector('#yard').hidden}}"""


def first(b, errors):
    """A new player: no attack and no odds without a ship, and one thing said at a time."""
    for width, height in ((390, 844), (1440, 900)):
        small = width < 600
        p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.goto(URL); p.wait_for_selector('#coach:not([hidden])')
        tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))

        def said(**want):
            p.wait_for_timeout(120); now = p.evaluate(SAID)
            assert not (now['coach'] and now['toast']), ('two things at once', width, now)
            assert all(now[k] == v for k, v in want.items()), (width, want, now)
            return now
        shut = dict(odds='–', wait=True, aria='true', away=False)
        said(coach='Tap your first ship', **shut); p.screenshot(path=f'review/fleet-first-{width}-empty.png')
        for _ in range(3): tap('#go'); said(coach='Tap your first ship', toast='', **shut)
        p.screenshot(path=f'review/fleet-first-{width}-refused.png')
        # A toast for a wrong place is gone as soon as the card is picked.
        assert p.locator('.own .seat.empty[data-seat=wings]').first.is_hidden(), 'no wing places before there is a wing'
        tap('#hand .card'); said(coach='', toast='', **shut)
        tap('.own [data-seat=flag]'); said(**shut); p.wait_for_timeout(100)
        if not p.locator('.own.choosing').count(): tap('#hand .card')
        # Attack with the card in hand puts it down and points at it again.
        tap('#go'); said(coach='Tap your first ship', toast='', **shut)
        tap('#hand .card'); tap('#hand .card'); p.wait_for_function("document.querySelector('.meter b').textContent==='99%'")
        assert said(wait=False, aria='false', toast='')['coach'] in ('', 'Ready. Attack!')
        p.wait_for_timeout(2900); said(coach='Ready. Attack!', toast='', odds='99%'); p.screenshot(path=f'review/fleet-first-{width}-ready.png')
        # What a sheet said is over when it closes.
        tap('.own .ship[data-seat=front]'); tap('#sheet .acts .up'); assert said()['toast'].startswith('You need')
        p.locator('#sheet .move').click(); said(coach='', toast=''); tap('.own .ship[data-seat=front]')
        # Taken off again, there is nothing to attack with.
        tap('.own .ship[data-seat=front]'); p.locator('#sheet button', has_text='Take off').click(); said(coach='Tap your first ship', **shut)
        # Also after the hints have ended.
        p.evaluate('()=>{const g=fleetGame.state;g.battle=6;fleetGame.state=g}'); p.wait_for_timeout(300)
        said(coach='Tap a ship', **shut); assert not p.locator('#title').text_content(); tap('#go'); said(coach='Tap a ship', toast='', **shut)
        p.evaluate('()=>{const g=fleetGame.state;g.battle=0;fleetGame.state=g}'); p.wait_for_timeout(300)
        tap('#hand .card'); tap('#hand .card'); tap('#go'); said(away=True, coach='', toast=''); p.close()


FLEET = """()=>({seats:[...document.querySelectorAll('.own .seat')].map(b=>[b.dataset.seat+b.dataset.i,b.dataset.card??'',b.querySelectorAll('.mods s:not(.empty)').length]),
hand:[...document.querySelectorAll('#hand .card')].map(c=>c.dataset.id+(c.querySelector('.new')?.textContent??'')+(c.querySelector('.n')?.textContent??'')),
bars:document.querySelector('#line').ariaLabel})"""


def undo(width, height, b, errors):
    """The last change to the fleet is taken back: moves, swaps, modules and what went to the hand."""
    small = width < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_selector('#coach:not([hidden])')
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    button = p.locator('#undo')

    def look():
        p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')"); p.wait_for_timeout(500)
        return p.evaluate(FLEET) | dict(odds=p.locator('.meter b').text_content())

    def change(act):
        """Do it, take it back, make it again and take it back."""
        a = look(); act(); c = look(); assert a != c and button.get_attribute('title').startswith('Undo'), (width, a, c)
        tap('#undo'); d = look(); assert d == a, (width, a, d)
        assert button.get_attribute('title').startswith('Redo'); p.reload(); p.wait_for_selector('.own .seat')
        tap('#undo'); d = look(); assert (d['seats'], d['bars'], d['odds']) == (c['seats'], c['bars'], c['odds']), (width, c, d)
        tap('#undo'); d = look(); assert (d['seats'], d['bars'], d['odds']) == (a['seats'], a['bars'], a['odds']), (width, a, d)
        return a, c
    assert button.is_hidden()
    # The very first ship, and then the move that costs its protection.
    change(lambda: (tap('#hand .card'), tap('.own [data-seat=front][data-i="0"]'))); tap('#undo')
    move = lambda row, i, to, j: (tap(f'.own [data-seat={row}][data-i="{i}"]'), tap('#sheet .move'), tap(f'.own [data-seat={to}][data-i="{j}"]'))
    a, c = change(lambda: move('front', 0, 'back', 0))
    assert 'Protection 1160 ' in a['bars'] and 'Protection 1030 ' in c['bars'], (a, c)
    p.screenshot(path=f'review/fleet-undo-{width}.png')
    # A larger fleet: one ship takes the place of another with its modules on.
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,x={})=>{const c={id:++g.uid,kind,level:1,...x};g.cards.push(c);return c.id};
      g.battle=g.best=8;g.scrap=400;delete g.was;delete g.redo;
      g.front=[null,{id:add('cruiser',{hurt:.5,fix:9}),modules:[add('shield')]},{id:add('destroyer'),modules:[]},null];
      add('battleship');add('rail');add('rail');fleetGame.state=g}""")
    assert button.is_hidden()
    ship = "#hand .card.t-ship:has(img), #hand .card.t-ship"
    change(lambda: (tap(ship), tap('.own [data-seat=front][data-i="1"]')))
    change(lambda: move('front', 1, 'front', 2))
    change(lambda: (tap('#hand .t-module'), tap('.own [data-seat=flag]')))
    change(lambda: (tap('.own [data-seat=front][data-i="1"]'), tap('#sheet .acts .off')))
    change(lambda: (tap('.own [data-seat=front][data-i="1"]'), p.wait_for_timeout(350), tap('#sheet .out'), p.wait_for_timeout(350), tap('#sheet .x')))
    # What is bought in between stays. A picked card is put down.
    tap('.own [data-seat=flag]'); tap('#sheet .acts .up'); tap('#sheet .x'); tap('#mend'); tap('#hand .card'); tap('#undo'); look()
    assert p.evaluate('()=>{const g=fleetGame.state;return [g.flag.level,g.cards.some(c=>c.hurt)]}') == [2, False]
    assert p.locator('.own.choosing').count() == 0
    out = p.evaluate("""()=>[...document.querySelectorAll('footer button:not([hidden])')].filter(b=>{const r=b.getBoundingClientRect();return r.left<0||r.right>innerWidth||r.bottom>innerHeight||b.scrollWidth>b.clientWidth||r.height<44||r.width<44}).map(b=>b.id)""")
    assert not out, (width, out); p.screenshot(path=f'review/fleet-undo-{width}-full.png')
    # The battle settles it.
    p.wait_for_function('fleetGame.theatre', timeout=60000); tap('#go')
    p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.2', timeout=90000); tap('#skip')
    p.wait_for_selector('#result:not([hidden])', timeout=60000); assert p.evaluate('fleetGame.state.was===undefined'); p.close()


def app(width, height, b, errors):
    """The menu, a new game, the lines that only answer a question, and all of it without a connection."""
    small = width < 600
    c = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = c.new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,level=2)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
      g.battle=g.best=8;g.scrap=77;g.front=[null,{id:add('cruiser'),modules:[add('shield')]},{id:add('cruiser'),modules:[]},null];add('rail');delete g.foe;fleetGame.state=g}""")
    p.wait_for_timeout(400); assert p.locator('.links').count() == 0, 'a clean board'
    p.locator('.own [data-seat=front][data-i="1"]').click(); assert p.locator('.own .links path').count(); p.screenshot(path=f'review/fleet-links-{width}.png')
    p.locator('#sheet .x').click(); assert p.locator('.links').count() == 0
    # A module no ship has room for still says what it does.
    p.evaluate("()=>{const g=fleetGame.state,add=k=>{const c={id:++g.uid,kind:k,level:2};g.cards.push(c);return c.id};window.was=structuredClone(g);for(const u of [g.flag,...g.front.filter(Boolean)])while(u.modules.length<4)u.modules.push(add('armour'));fleetGame.state=g}")
    p.wait_for_timeout(300); p.locator('#hand .t-module').first.click(force=True); assert len(p.locator('#title').text_content()) > 20 and 'full' in p.locator('#toast').text_content()
    p.evaluate('()=>{fleetGame.state=window.was}'); p.wait_for_timeout(300)
    # Everything is there without a connection, the fleet too.
    p.wait_for_function('navigator.serviceWorker.ready.then(()=>true)', timeout=60000); c.set_offline(True); p.reload(); p.wait_for_selector('.own .ship')
    assert p.evaluate('[fleetGame.state.battle,fleetGame.state.scrap,fleetGame.state.cards.length]') == [8, 77, 5]
    assert p.evaluate("fetch('art/p4-card.webp').then(r=>r.ok)"); battle(p); p.screenshot(path=f'review/fleet-offline-{width}.png'); p.locator('#skip').click()
    p.wait_for_selector('#result:not([hidden])', timeout=60000); c.set_offline(False); p.reload(); p.wait_for_selector('.own .ship')
    # A new game asks first.
    p.locator('#menu').click(); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-menu-{width}.png'); p.locator('.again').click(); p.wait_for_timeout(200)
    p.screenshot(path=f'review/fleet-again-{width}.png'); p.locator('.keep').click(); assert p.evaluate('fleetGame.state.cards.length') >= 5
    p.locator('#menu').click(); p.wait_for_timeout(300); r = p.locator('.again').bounding_box()
    p.mouse.dblclick(r['x']+r['width']*.75, r['y']+r['height']/2, delay=40); p.wait_for_timeout(200); assert p.evaluate('fleetGame.state.cards.length') >= 5, 'a double tap is no yes'
    p.locator('.over').click(); p.wait_for_selector('#coach:not([hidden])')
    for _ in range(2):
        assert p.evaluate('[fleetGame.state.battle,fleetGame.state.best,fleetGame.state.scrap,fleetGame.state.cards.length]') == [0, 0, 0, 1]
        p.reload(); p.wait_for_selector('.own .seat')
    cdp = c.new_cdp_session(p); found = cdp.send('Page.getAppManifest'); assert found['url'] and not found['errors'], found
    problems = [e['errorId'] for e in cdp.send('Page.getInstallabilityErrors')['installabilityErrors']]
    assert not [e for e in problems if e != 'in-incognito'], problems; c.close()


def run(part):
    errors = []
    with sync_playwright() as pw:
        b = launch(pw); part(b, errors); b.close()
    assert not errors, errors


if __name__ == '__main__':
    Path('review').mkdir(exist_ok=True)
    with ThreadPoolExecutor(4) as ex: list(ex.map(run, (first, *(partial(undo, *size) for size in ((390, 844), (360, 640), (1440, 900))), *(partial(app, *size) for size in ((390, 844), (1440, 900))), desk, phone)))
    print('The first card, undo, the menu, a new game, no connection, pause, looking, flying and the way back passed on desktop and phone.')

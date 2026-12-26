"""Pause and fly in a battle of Armada Fleet, with mouse and keys and with fingers.
   python tools/fleet_check.py [address of the game] [first fair undo loadouts app codex ships replay report fly follow swap brain hand shop second cloak wings module ahead journey atlas pages dock sky music]
   Without names everything runs. The parts do not depend on each other. follow:390 runs it in that width only."""
import math
from capture import launch, sync_playwright
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path
from time import monotonic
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
      if(!g.front.some(Boolean)&&s)g.front[1]={id:s.id,modules:[]};fleetGame.state=g;fleetGame.sail();fleetGame.attack()}""")
    p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000)


def ashore(p):
    """The map comes up when there is a target to choose. Go to a battle from it."""
    p.wait_for_timeout(450)
    if p.locator('#map').is_visible():
        p.evaluate("document.querySelector('#map .fleet,#map .next').click()"); p.wait_for_selector('#map', state='hidden')
    p.evaluate('fleetGame.sail()')


def again(p):
    """Opens the game again, as a player who has chosen a target."""
    if not p.evaluate('!!fleetGame.state.gifts'): p.evaluate('fleetGame.sail()')
    p.reload()


def look(p):
    return p.evaluate(f'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(({PROBE})()))))')


def far(a, b): return sum((x-y)**2 for x, y in zip(a, b))**.5


def still(p):
    a = look(p); p.wait_for_timeout(300); b = look(p)
    assert a['paused'] and a['t'] == b['t'], ('time stands still', a, b)
    return b


def details(tap, seat):
    """The first tap picks a ship and shows its boosts, the second opens it."""
    tap(seat); tap(seat)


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
    p.wait_for_selector('#yard:not([hidden])'); ashore(p); battle(p); a = look(p)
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
    # The stick makes way for the panel while a ship is followed.
    p.evaluate('fleetGame.theatre.pilot.focus(fleetGame.theatre.world.ships[0])'); p.wait_for_timeout(1000); assert look(p)['ship'] is not None and p.locator('#steer').is_hidden()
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
        details(tap, '.own .ship[data-seat=front]'); tap('#sheet .acts .up'); assert said()['toast'].startswith('You need')
        p.locator('#sheet .move').click(); said(coach='', toast=''); tap('.own .ship[data-seat=front]')
        # Taken off again, there is nothing to attack with.
        details(tap, '.own .ship[data-seat=front]'); p.locator('#sheet button', has_text='Take off').click(); said(coach='Tap your first ship', **shut)
        # Also after the hints have ended.
        p.evaluate('()=>{const g=fleetGame.state;g.battle=6;fleetGame.state=g;fleetGame.sail()}'); p.wait_for_timeout(300)
        said(coach='Tap a ship', **shut); assert not p.locator('#title').text_content(); tap('#go'); said(coach='Tap a ship', toast='', **shut)
        p.evaluate('()=>{const g=fleetGame.state;g.battle=0;fleetGame.state=g;fleetGame.sail()}'); p.wait_for_timeout(300)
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
        assert button.get_attribute('title').startswith('Redo'); again(p); p.wait_for_selector('.own .seat')
        tap('#undo'); d = look(); assert (d['seats'], d['bars'], d['odds']) == (c['seats'], c['bars'], c['odds']), (width, c, d)
        tap('#undo'); d = look(); assert (d['seats'], d['bars'], d['odds']) == (a['seats'], a['bars'], a['odds']), (width, a, d)
        return a, c
    assert button.is_hidden()
    # The very first ship, and then the move that costs its protection.
    change(lambda: (tap('#hand .card'), tap('.own [data-seat=front][data-i="0"]'))); tap('#undo')
    move = lambda row, i, to, j: (details(tap, f'.own [data-seat={row}][data-i="{i}"]'), tap('#sheet .move'), tap(f'.own [data-seat={to}][data-i="{j}"]'))
    a, c = change(lambda: move('front', 0, 'back', 0))
    assert 'Protection 1160 ' in a['bars'] and 'Protection 1030 ' in c['bars'], (a, c)
    p.screenshot(path=f'review/fleet-undo-{width}.png')
    # A larger fleet: one ship takes the place of another with its modules on.
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,x={})=>{const c={id:++g.uid,kind,level:1,...x};g.cards.push(c);return c.id};
      g.battle=8;g.best=12;g.seen.map=2;g.scrap=400;delete g.was;delete g.redo;
      g.front=[null,{id:add('cruiser',{hurt:.5,fix:9}),modules:[add('shield')]},{id:add('destroyer'),modules:[]},null];
      add('battleship');add('rail');add('rail');fleetGame.state=g;fleetGame.sail()}""")
    assert button.is_hidden()
    ship = "#hand .card.t-ship:has(.vessel), #hand .card.t-ship"
    change(lambda: (tap(ship), tap('.own [data-seat=front][data-i="1"]')))
    change(lambda: move('front', 1, 'front', 2))
    change(lambda: (tap('#hand .t-module'), tap('.own [data-seat=flag]')))
    change(lambda: (details(tap, '.own [data-seat=front][data-i="1"]'), tap('#sheet .acts .off')))
    change(lambda: (details(tap, '.own [data-seat=front][data-i="1"]'), p.wait_for_timeout(350), tap('#sheet .out'), p.wait_for_timeout(350), tap('#sheet .x')))
    # What is bought in between stays. A picked card is put down.
    details(tap, '.own [data-seat=flag]'); tap('#sheet .acts .up'); tap('#sheet .x'); tap('#mend'); tap('#hand .card'); tap('#undo'); look()
    assert p.evaluate('()=>{const g=fleetGame.state;return [g.flag.level,g.cards.some(c=>c.hurt)]}') == [2, False]
    assert p.locator('.own.choosing').count() == 0
    out = p.evaluate("""()=>[...document.querySelectorAll('footer button:not([hidden])')].filter(b=>{const r=b.getBoundingClientRect();return r.left<0||r.right>innerWidth||r.bottom>innerHeight||b.scrollWidth>b.clientWidth||r.height<44||r.width<44}).map(b=>b.id)""")
    assert not out, (width, out); p.screenshot(path=f'review/fleet-undo-{width}-full.png')
    # The battle settles it.
    p.wait_for_function('fleetGame.theatre', timeout=60000); tap('#go')
    p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.2', timeout=90000); tap('#skip')
    p.wait_for_selector('#result:not([hidden])', timeout=60000); assert p.evaluate('fleetGame.state.was===undefined'); p.close()


def loadouts(width, height, b, errors):
    """Two one-tap formations against the same target, including a partial load onto another page."""
    small = min(width, height) < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    shot = lambda name: p.screenshot(path=f'review/fleet-loadouts-{width}-{name}.png')
    tap = p.tap if small else p.click
    point = p.touchscreen.tap if small else p.mouse.click
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).bounding_box())
    button = lambda n, act: f'.loadouts .slot:nth-of-type({n}) [data-act="{act}"]'
    sheet = p.locator('#sheet')
    layout = lambda: p.evaluate("fleetGame.R.layout(fleetGame.state)")

    def board():
        p.wait_for_selector('.meter:not(.counting)', timeout=60000); p.wait_for_timeout(480)
        assert sheet.is_hidden() and p.locator('#jump').is_hidden() and not p.evaluate('!!fleetGame.live')
        assert p.evaluate("""()=>{const {state:g,R}=fleetGame,l=R.layout(g),ids=(l.fleets??[l]).flatMap(p=>[...p.flag,...R.all(p).flatMap(s=>[s.id,...s.modules])]);
          const used=new Set([...ids,...R.hand(g).map(c=>c.id)]);return new Set(ids).size===ids.length&&used.size===g.cards.length&&g.cards.every(c=>used.has(c.id))}""")
        return layout(), p.locator('.meter b').text_content()

    def show():
        tap('#loadouts'); panel = p.locator('#sheet.loadouts .panel')
        # The first frame of the slide can arrive late while the ships are being built.
        panel.evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
        hidden = p.evaluate(HIDDEN, '.loadouts button')
        assert not hidden and p.evaluate("document.querySelector('#yard').inert"), (width, hidden)
        assert p.locator('.slot').count() == 3 and panel.evaluate('e=>e.scrollWidth<=e.clientWidth && e.scrollHeight<=e.clientHeight')

    def twice(q):
        x, y = at(q); point(x, y); p.wait_for_timeout(120); point(x, y)

    p.goto(URL); p.wait_for_selector('#coach:not([hidden])')
    assert p.locator('#loadouts').is_hidden()
    p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh(),add=k=>R.give(g,k).id;
      Object.assign(g,{best:2,battle:2,sound:false,music:false,seen:{shop:1,pages:1,carry:1,upgrade:1,repair:1}});
      g.front[1]={id:add('cruiser'),modules:[add('ion')]};g.wings[0]={id:add('bombers'),modules:[add('cloak')]};
      g.flag.modules=[add('shield')];add('rail');fleetGame.state=g;fleetGame.to('fight',1,1.5)}""")
    assert p.locator('#loadouts').is_hidden()
    p.evaluate("()=>{const g=fleetGame.state;g.battle=g.best=3;fleetGame.to('fight',1,1.5)}")
    a = board(); assert a[1] == '25%', (width, a)
    show(); shot('empty'); twice(button(1, 'save')); assert p.locator('.current').count() == 1
    assert 'Ion cannon' in sheet.inner_text() and 'Cloak' in sheet.inner_text()
    twice('.loadouts .x'); assert board() == a and p.locator('#undo').is_hidden()
    if height < 500:
        # Chrome can send a tap in the advice line to Details just below.
        tap('#hand [data-id="1"]')
        point(at('#more')[0], at('#title')[1])
        assert sheet.is_hidden() and p.locator('#loadouts').is_visible()
    tap('#hand [data-id="1"]'); tap('.own [data-seat=front][data-i="2"]')
    tap('#hand [data-id="7"]'); tap('.own [data-seat=flag]')
    other = board(); assert other[1] == '92%', (width, other)
    assert not p.evaluate(HIDDEN, '#loadouts,#undo,#command'); shot('board')
    show(); tap(button(2, 'save')); assert p.locator('#undo').is_visible()
    p.wait_for_timeout(350); shot('saved'); p.keyboard.press('Escape')
    assert p.evaluate("document.activeElement.id==='loadouts'")
    if width >= 660:
        # A tap on the backdrop goes straight to Attack if it closes too early.
        show(); x, y = at('#go')
        assert p.evaluate('([x,y])=>document.elementFromPoint(x,y).id', [x, y]) == 'sheet'
        point(x, y); p.wait_for_timeout(120); point(x, y); assert board() == other
    p.reload(); p.wait_for_selector('#loadouts'); assert board() == other
    show(); twice(button(1, 'load')); assert board() == a
    tap('#undo'); assert board() == other
    tap('#undo'); assert board() == a
    show(); twice(button(2, 'load')); assert board() == other
    # Neither a new plan nor a change to it spends the step back.
    # On a narrow screen Clear appears right underneath the finger that saved.
    show(); twice(button(3, 'save')); assert p.locator(button(3, 'clear')).is_visible()
    p.wait_for_timeout(650); twice(button(3, 'clear')); assert p.locator(button(3, 'cancel')).is_visible()
    tap(button(3, 'cancel')); tap(button(1, 'overwrite')); p.wait_for_timeout(200); shot('confirm')
    tap(button(1, 'cancel')); tap(button(3, 'clear')); p.wait_for_timeout(670); tap(button(3, 'confirm'))
    assert p.locator(button(3, 'save')).is_visible()
    p.keyboard.press('Escape'); tap('#undo'); assert board() == a
    show(); tap(button(3, 'save')); p.keyboard.press('Escape'); tap('#undo'); assert board() == other
    # On a phone the last Load covers Attack. Make the second tap in the same place.
    show()
    x, y = at(button(3, 'load'))
    if width < 600:
        go = p.locator('#go').bounding_box(); y = max(y, go['y']+4)
        assert go['x'] <= x <= go['x']+go['width'] and y <= go['y']+go['height'], (width, x, y, go)
        assert p.evaluate('([x,y])=>document.elementFromPoint(x,y).dataset.act', [x, y]) == 'load'
    point(x, y); p.wait_for_timeout(120); point(x, y); assert board() == a
    tap('#undo'); assert board() == other
    show(); tap(button(3, 'overwrite')); p.wait_for_timeout(670); tap(button(3, 'confirm')); p.keyboard.press('Escape')
    assert p.evaluate('JSON.stringify(fleetGame.state.loadouts[2])===JSON.stringify(fleetGame.state.loadouts[1])')
    # A lost ship after a reload. The rest, including its neighbour, still loads.
    p.evaluate("""()=>{const {R,state:g}=fleetGame;R.dismantle(g,R.card(g,1));R.lift(g,'wings',0);fleetGame.state=g}""")
    p.reload(); p.wait_for_selector('#loadouts'); before = board()
    show(); assert '2/3 ships · 4/4 modules' in sheet.inner_text()
    twice(button(2, 'load')); assert p.locator('#toast.on').count() and 'skipped' in p.locator('#toast').inner_text()
    after = board(); assert after[0]['wings'] == other[0]['wings'] and not after[0]['front'][2] and after[0]['flag'] == [6, 7]
    tap('#undo'); assert board() == before
    # Only the wing is free. The first fleet keeps the cruiser and both flagship modules.
    p.evaluate("""()=>{const {R,state:g}=fleetGame;g.post=0;g.posts=[null,R.layout(R.fresh())];g.map.at.push(g.map.at[0]);
      R.place(g,R.give(g,'medic').id,'back',1);fleetGame.state=g}""")
    tap('#pages [data-p="2"]'); p.wait_for_selector('#fleet:not(.sliding)')
    before = board(); show(); shot('second')
    assert '1/2 ships · 1/3 modules' in sheet.inner_text()
    twice(button(1, 'load'))
    after = board(); assert after[0]['fleets'][0] == before[0]['fleets'][0]
    second = after[0]['fleets'][1]; assert second['wings'] == a[0]['wings'] and not second['flag'] and not any(second['front'])
    p.reload(); p.wait_for_selector('#loadouts'); assert board() == after
    tap('#pages [data-p="1"]'); p.wait_for_selector('#fleet:not(.sliding)'); tap('#undo')
    p.wait_for_selector('#fleet:not(.sliding)'); assert board() == before and p.evaluate('fleetGame.state.post') == 1
    # Save the wing and the bare flagship of Fleet 2, and later load it onto
    # Fleet 1. A plan means the same wherever it was saved.
    tap('#undo'); assert board() == after
    show(); tap(button(3, 'overwrite')); p.wait_for_timeout(670); tap(button(3, 'confirm')); p.keyboard.press('Escape')
    # Fleet 2 holds the entire plan. Identify it even when Load is unavailable.
    tap('#pages [data-p="1"]'); p.wait_for_selector('#fleet:not(.sliding)'); show()
    held = p.locator('.loadouts .slot').last.inner_text()
    assert all(t in held for t in ['Bomber wing', 'Cloak', 'Unavailable', '0/1 ships · 0/1 modules']), held
    assert not p.locator(button(3, 'load')).count()
    shot('unavailable'); p.keyboard.press('Escape')
    tap('#pages [data-p="2"]'); p.wait_for_selector('#fleet:not(.sliding)')
    tap('#undo'); assert board() == before
    tap('#pages [data-p="1"]'); p.wait_for_selector('#fleet:not(.sliding)'); p.reload(); p.wait_for_selector('#loadouts')
    show(); tap(button(3, 'load')); first = board()[0]['fleets'][0]
    assert first['wings'] == second['wings'] and first['flag'] == [] and not any(first['front'])
    tap('#undo'); assert board()[0] == before[0]
    p.close()


def app(width, height, b, errors):
    """The menu, a new game, the lines that only answer a question, and all of it without a connection."""
    small = width < 600
    c = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = c.new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,level=2)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
      g.battle=8;g.best=12;g.scrap=77;g.front=[null,{id:add('cruiser'),modules:[add('shield')]},{id:add('cruiser'),modules:[]},null];add('rail');delete g.foe;fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(400); assert p.locator('.links').count() == 0, 'a clean board'
    p.locator('.own [data-seat=front][data-i="1"]').click(); assert p.locator('.own .links path').count() and p.locator('#sheet').is_hidden() and p.locator('.looked').count() == 1; p.screenshot(path=f'review/fleet-links-{width}.png')
    p.locator('.own [data-seat=front][data-i="1"]').click(); p.locator('#sheet .x').click(); assert p.locator('.looked').count() == 0 and p.locator('.links').count() == 0
    # A module no ship has room for still says what it does, and that it can take a place.
    p.evaluate("()=>{const g=fleetGame.state,add=k=>{const c={id:++g.uid,kind:k,level:2};g.cards.push(c);return c.id};window.was=structuredClone(g);for(const u of [g.flag,...g.front.filter(Boolean)])while(u.modules.length<4)u.modules.push(add('armour'));fleetGame.state=g;fleetGame.sail()}")
    p.wait_for_timeout(300); p.locator('#hand .t-module').first.click(force=True); assert len(p.locator('#title').text_content()) > 20 and set(p.locator('.own .can .offer').all_text_contents()) == {'Swap'}
    p.evaluate('()=>{fleetGame.state=window.was}'); p.wait_for_timeout(300)
    # Everything is there without a connection, the fleet too.
    p.wait_for_function('navigator.serviceWorker.ready.then(()=>true)', timeout=60000); c.set_offline(True); again(p); p.wait_for_selector('.own .ship')
    assert p.evaluate('[fleetGame.state.battle,fleetGame.state.scrap,fleetGame.state.cards.length]') == [8, 77, 5]
    assert p.evaluate("fetch('art/m-arc.webp').then(r=>r.ok)"); battle(p); p.screenshot(path=f'review/fleet-offline-{width}.png'); p.locator('#skip').click()
    p.wait_for_selector('#result:not([hidden])', timeout=60000); c.set_offline(False); again(p); p.wait_for_selector('.own .ship')
    # A new game asks first.
    p.locator('#menu').click(); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-menu-{width}.png'); p.locator('.again').click(); p.wait_for_timeout(200)
    p.screenshot(path=f'review/fleet-again-{width}.png'); p.locator('.keep').click(); assert p.evaluate('fleetGame.state.cards.length') >= 5
    p.locator('#menu').click(); p.wait_for_timeout(300); r = p.locator('.again').bounding_box()
    p.mouse.dblclick(r['x']+r['width']*.75, r['y']+r['height']/2, delay=40); p.wait_for_timeout(200); assert p.evaluate('fleetGame.state.cards.length') >= 5, 'a double tap is no yes'
    p.locator('.over').click(); p.wait_for_selector('#coach:not([hidden])')
    for _ in range(2):
        assert p.evaluate('[fleetGame.state.battle,fleetGame.state.best,fleetGame.state.scrap,fleetGame.state.cards.length]') == [0, 0, 0, 1]
        again(p); p.wait_for_selector('.own .seat')
    cdp = c.new_cdp_session(p); found = cdp.send('Page.getAppManifest'); assert found['url'] and not found['errors'], found
    problems = [e['errorId'] for e in cdp.send('Page.getInstallabilityErrors')['installabilityErrors']]
    assert not [e for e in problems if e != 'in-incognito'], problems; c.close()


def codex(width, height, b, errors):
    """Every class is readable, including cards the player has never seen."""
    small = width < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=True, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    tap = lambda q: p.locator(q).tap() if small else p.locator(q).click()
    p.goto(URL); p.wait_for_selector('#menu')
    p.evaluate("""()=>{const {state:g,R}=fleetGame;g.flag.level=3;g.xp=850;
      const cruiser=R.give(g,'cruiser',6);cruiser.hurt=.5;cruiser.fix=9;R.place(g,cruiser.id,'front',1);
      R.fit(g,R.give(g,'shield',4).id,g.front[1]);R.give(g,'shield',2);R.give(g,'cruiser',1);
      fleetGame.state=g}""")
    assert p.locator('#go[aria-disabled=false]').text_content() == 'Attack'
    tap('#menu'); tap('#sheet .guide')
    p.wait_for_function("document.querySelectorAll('.codex .vessel[data-on]').length===7", timeout=60000)
    state = lambda: p.evaluate('JSON.stringify(fleetGame.state)')
    start = state()
    assert p.locator('.codex h3').all_text_contents() == ['Ships & wings', 'Modules']
    assert p.locator('.codex .glyph').count() == 21
    entries = p.locator('.codex [data-kind].card').evaluate_all("""list=>list.map(b=>[b.dataset.kind,b.querySelector('.name').textContent,
        b.querySelector('.owned')?.textContent,b.querySelector('.rarity').textContent])""")
    assert len(entries) == len(set(k for k, *_ in entries)) == 28
    assert {k: badge for k, _, badge, _ in entries if badge} == {'flagship':'L3', 'destroyer':'L1', 'cruiser':'L6', 'shield':'L4'}
    assert p.evaluate("""()=>[...document.querySelectorAll('.codex .pages,.codex .card,.codex .name')].every(e=>e.scrollWidth<=e.clientWidth+1)""")
    p.screenshot(path=f'review/fleet-codex-{width}.png')
    scroll = lambda: p.locator('.pages').evaluate('e=>e.scrollTop')
    for i, (kind, name, badge, rarity) in enumerate(entries):
        q = f'.codex [data-kind="{kind}"].card'
        if small: p.locator(q).scroll_into_view_if_needed()
        else:
            p.keyboard.press('Tab')
            assert p.locator(q+':focus').count(), (width, kind, 'tab order')
        y = scroll()
        if small or i % 2: tap(q)
        else: p.keyboard.press('Enter')
        p.wait_for_selector('#space.ready', timeout=60000)
        assert p.locator('#sheet h2').text_content() == name
        level = 'Level '+(badge[1:] if badge else '1')
        assert p.locator('.crown small').text_content() == f'{rarity} · {level}'
        assert p.locator('#sheet button').count() == 1 and p.locator('#sheet .back:focus').count()
        assert p.locator('#sheet .when').text_content()
        assert p.locator('.about').evaluate('e=>e.scrollHeight<=e.clientHeight+1 && e.scrollWidth<=e.clientWidth+1'), (width, kind)
        if i < 7:
            stats = p.locator('.specs dd').all_text_contents()
            assert len(stats) >= 4 and p.locator('.role').text_content()
            if kind == 'cruiser': assert stats == ['850','26','2','2'], stats
            if kind == 'flagship': assert stats[-1] == '3'
            if kind == 'medic': assert stats[1:] == ['0','2','1','20']
        else:
            assert p.locator('.rungs .now small').text_content() == level
            assert p.locator('.does').text_content() and p.locator('.over3d').is_visible()
        if kind in ('cruiser','bombers','shield','gravity'):
            p.wait_for_timeout(900); p.screenshot(path=f'review/fleet-codex-{width}-{kind}.png')
        if i % 2: p.keyboard.press('Escape')
        else: tap('#sheet .back')
        assert p.locator(q+':focus').count() and p.locator('#space').is_hidden(), (width, kind, 'back')
        assert abs(scroll()-y) <= 1, (width, kind, y, scroll())
    assert start == state(), 'browsing changes neither the fleet nor tutorial progress'
    p.keyboard.press('Tab'); assert p.locator('.codex .back:focus').count()
    p.keyboard.press('Escape'); assert p.locator('.menu .guide:focus').count()
    p.keyboard.press('Escape'); assert p.locator('#menu:focus').count()
    # In a double tap, another button (or the backdrop) can appear under the finger.
    def twice(q, x=.5):
        p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
        r = p.locator(q).bounding_box()
        hit = p.touchscreen.tap if small else p.mouse.click
        point = r['x']+r['width']*x, r['y']+r['height']*.7
        assert p.locator(q).evaluate('(b,xy)=>b.contains(document.elementFromPoint(...xy))', point), (width, q)
        hit(*point); p.wait_for_timeout(200); hit(*point)
    tap('#menu'); twice('#sheet .guide'); assert p.locator('.codex .pages').is_visible()
    tap('.codex .card[data-kind=cruiser]'); twice('.crown .back', .85)
    assert p.locator('.codex .card[data-kind=cruiser]:focus').count()
    twice('.codex .back'); assert p.locator('.menu .guide:focus').count()
    tap('#sheet .guide'); twice('.codex .x')
    assert p.locator('#sheet').is_hidden() and p.locator('#menu:focus').count()
    # A tap outside can land on scrap above the panel, or Attack below on a tablet.
    for q in (['#purse'] if small else ['#purse','#go']):
        p.wait_for_timeout(700); tap('#menu'); tap('#sheet .guide'); p.wait_for_timeout(300)
        r = p.locator(q).bounding_box()
        p.touchscreen.tap(r['x']+r['width']/2, r['y']+r['height']*.25 if small else r['y']+r['height']*.75)
        p.wait_for_timeout(300)
        assert p.locator('#sheet').is_hidden() and p.locator('#jump').is_hidden(), (width, q)
        assert p.evaluate('!fleetGame.live && !document.querySelector("#yard").inert'), (width, q)
    p.close()


def records(width, height, b, errors):
    """Career log and records: fresh save, played campaign, keyboard, double-tap and backdrop guards."""
    small = width < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=True, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    tap = lambda q: p.locator(q).tap() if small else p.locator(q).click()
    p.goto(URL); p.wait_for_selector('#menu')
    state = lambda: p.evaluate('JSON.stringify(fleetGame.state)')

    # 1. Fresh save: Records sits right below Codex and shows dashes cleanly.
    tap('#menu')
    order = p.locator('.menu button.line b').all_text_contents()
    assert order.index('Records') == order.index('Codex') + 1, order
    assert p.locator('.menu .log em').text_content() == 'Rank & stats'
    tap('#sheet .log')
    p.wait_for_selector('#sheet.records .ladder')
    p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
    start = state()
    assert p.locator('.records .ladder li').count() == 10
    assert p.locator('.records .ladder li[aria-current=step] b').text_content() == 'Ensign'
    assert p.locator('.records .ladder .slot-tag').count() == 2
    slot_ranks = p.locator('.records .ladder li:has(.slot-tag) b').all_text_contents()
    assert slot_ranks == ['Captain', 'Vice Admiral'], slot_ranks
    assert p.locator('.records .stat-grid dd b').all_text_contents() == ['—'] * 8
    assert p.locator('.records .sec-name').text_content() == 'The Shallows'
    assert p.locator('.records .sec-stats b').all_text_contents() == ['—'] * 3
    assert 'No battles fought in this sector yet.' in p.locator('.records .rec-empty').text_content()
    overflow = p.evaluate("""()=>[...document.querySelectorAll('.records .panel,.records .pages,.records .ladder li,.records .stat-grid div,.records .sec-stats span')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className||e.tagName)""")
    assert not overflow, (width, 'fresh overflow', overflow)
    p.screenshot(path=f'review/fleet-records-fresh-{width}.png')
    assert start == state(), 'viewing fresh records does not mutate the save'

    # Keyboard navigation, scrolling & focus return.
    assert p.locator('.records .x:focus').count()
    scroll = lambda: p.locator('.records .pages').evaluate('e=>e.scrollTop')
    can_scroll = p.locator('.records .pages').evaluate('e=>e.scrollHeight>e.clientHeight+1')
    if can_scroll:
        assert scroll() == 0
        p.keyboard.press('ArrowDown'); assert scroll() > 0, (width, 'ArrowDown from Close')
        p.keyboard.press('End'); at_end = scroll(); assert at_end > 0
        p.keyboard.press('Home'); assert scroll() == 0
    p.keyboard.press('Tab'); assert p.locator('.records .pages:focus').count()
    if can_scroll:
        p.keyboard.press('PageDown'); assert scroll() > 0, (width, 'PageDown on pages')
        p.keyboard.press('Home'); assert scroll() == 0
    p.keyboard.press('Tab'); assert p.locator('.records .back:focus').count()
    p.keyboard.press('Tab'); assert p.locator('.records .x:focus').count()
    p.keyboard.press('Escape'); assert p.locator('.menu .log:focus').count()
    p.keyboard.press('Escape'); assert p.locator('#menu:focus').count()

    # 2. Populated campaign state with played battles and sector breakdown.
    p.evaluate("""()=>{const {state:g,R}=fleetGame;
      g.battle=11;g.best=11;g.maps=1;g.xp=2950;g.scrap=120;
      const cruiser=R.give(g,'cruiser',5);R.place(g,cruiser.id,'front',1);
      R.fit(g,R.give(g,'lance',4).id,g.front[1]);
      R.place(g,R.give(g,'bombers',3).id,'wings',0);
      g.records={fights:14,wins:11,kills:38,streak:4,run:6,fast:16.4,hit:485};
      g.tour={i:1,from:7,fights:5,kills:16,fallen:2,score:{rail:420,cruiser:1680,flagship:940,bombers:710,lance:1230}};
      fleetGame.state=g;fleetGame.sail()}""")
    assert p.locator('#go[aria-disabled=false]').text_content() == 'Attack'
    tap('#menu')
    assert p.locator('.menu .log em').text_content() == '11 of 14 won'
    tap('#sheet .log')
    p.wait_for_selector('#sheet.records .dmg-list')
    p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
    start = state()
    assert p.locator('.records .xp-total').text_content() == '2950 XP'
    assert p.locator('.records .ladder li[aria-current=step] b').text_content() == 'Vice Admiral'
    assert 'Flagship hull +30%' in p.locator('.records .rec-perk').text_content()
    assert 'Flagship slots 4' in p.locator('.records .rec-perk').text_content()
    stats = p.locator('.records .stat-grid div').evaluate_all("list=>Object.fromEntries(list.map(d=>[d.dataset.stat,d.querySelector('dd').textContent.trim()]))")
    assert stats == {
        'battles': '14', 'victories': '1179% win rate', 'ships-destroyed': '38', 'sectors-cleared': '1',
        'win-streak': '4', 'best-streak': '6', 'fastest-win': '16.4 s', 'hardest-hit': '485'
    }, stats
    assert p.locator('.records .sec-name').text_content() == 'Ember Gate'
    assert p.locator('.records .sec-stats b').all_text_contents() == ['5', '16', '2']
    dmg_order = p.locator('.records .dmg-list li').evaluate_all("list=>list.map(li=>[li.dataset.kind,li.querySelector('.dmg-who b').textContent,li.querySelector('.dmg-val b').textContent])")
    assert dmg_order == [
        ['cruiser', 'Cruiser guns', '1680'],
        ['lance', 'Lance', '1230'],
        ['flagship', 'Flagship guns', '940'],
        ['bombers', 'Bomber wing', '710'],
        ['rail', 'Rail gun', '420'],
    ], dmg_order
    overflow = p.evaluate("""()=>[...document.querySelectorAll('.records .panel,.records .pages,.records .ladder li,.records .stat-grid div,.records .sec-stats span,.records .dmg-list li')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className||e.tagName)""")
    assert not overflow, (width, 'populated overflow', overflow)
    p.screenshot(path=f'review/fleet-records-{width}.png')
    p.keyboard.press('End')
    p.wait_for_timeout(120)
    assert p.locator('.records .pages').evaluate('e=>e.scrollTop>0||e.scrollHeight<=e.clientHeight+1'), (width, 'keyboard scroll to bottom')
    p.screenshot(path=f'review/fleet-records-{width}-sector.png')
    p.keyboard.press('Home')
    assert p.locator('.records .pages').evaluate('e=>e.scrollTop===0')
    assert start == state(), 'viewing populated records does not mutate the save'

    # 3. Double-tap and backdrop guards (cannot open Workshop or trigger Attack).
    def twice(q, x=.5):
        p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
        r = p.locator(q).bounding_box()
        hit = p.touchscreen.tap if small else p.mouse.click
        point = r['x']+r['width']*x, r['y']+r['height']*.7
        assert p.locator(q).evaluate('(b,xy)=>b.contains(document.elementFromPoint(...xy))', point), (width, q)
        hit(*point); p.wait_for_timeout(200); hit(*point)

    twice('.records .back'); assert p.locator('.menu .log:focus').count()
    p.wait_for_timeout(700); twice('#sheet .log'); assert p.locator('.records .pages').is_visible()
    p.wait_for_timeout(700); twice('.records .x'); assert p.locator('#sheet').is_hidden() and p.locator('#menu:focus').count()
    targets = [('#purse', 'top')] if small else ([('#purse', 'top'), ('#go', 'right')] if height < 500 else [('#purse', 'top'), ('#pages button', 'bottom')])
    for q, edge in targets:
        p.wait_for_timeout(700); tap('#menu'); tap('#sheet .log'); p.wait_for_timeout(300)
        p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
        r = p.locator(q).first.bounding_box()
        if edge == 'top':
            pt = (r['x'] + r['width'] / 2, r['y'] + 4)
        elif edge == 'right':
            pt = (r['x'] + r['width'] - 6, r['y'] + r['height'] / 2)
        else:
            pt = (r['x'] + r['width'] / 2, r['y'] + r['height'] - 4)
        assert p.evaluate('(xy)=>document.elementFromPoint(...xy)?.id==="sheet"', pt), (width, q, pt)
        p.touchscreen.tap(*pt)
        p.wait_for_timeout(300)
        assert p.locator('#sheet').is_hidden() and p.locator('#jump').is_hidden(), (width, q)
        assert p.evaluate('!fleetGame.live && !document.querySelector("#yard").inert && !document.querySelector("#pages").inert'), (width, q)
    p.close()


def ships(width, height, b, errors):
    """Pick a ship, look at it in 3D, both sides, and nothing is picked afterwards."""
    small = width < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,x={})=>{const c={id:++g.uid,kind,level:2,...x};g.cards.push(c);return c.id};
      g.battle=5;g.best=7;g.scrap=400;g.front=[null,{id:add('cruiser',{hurt:.5,fix:9}),modules:[add('shield')]},{id:add('cruiser'),modules:[]},null];
      g.wings=[{id:add('fighters'),modules:[]},null];delete g.foe;fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_function('fleetGame.theatre', timeout=60000)
    ready = lambda: p.wait_for_function("document.querySelector('#space').classList.contains('ready')", timeout=30000)
    seats = ['.own [data-seat=front][data-i="1"]', '.own [data-seat=wings][data-i="0"]', '.foe [data-seat=front]', '.foe [data-seat=flag]']
    # Every ship can be hit in its middle, also with the phone on its side.
    hit = "[...document.querySelectorAll('.zone .ship')].filter(b=>{const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !(b===h||b.contains(h))||r.height<44}).map(b=>b.ariaLabel)"
    for size in ({'width': 844, 'height': 390}, {'width': width, 'height': height}):
        p.set_viewport_size(size); p.wait_for_timeout(300); p.screenshot(path=f"review/fleet-board-{size['width']}.png"); assert not p.evaluate(hit), (size, p.evaluate(hit))
    for seat in seats:
        tap(seat); assert p.locator('#sheet').is_hidden() and p.locator('.looked').count() == 1 and p.locator(seat+'.looked').count() == 1, seat
        assert 'Tap again' in p.locator('#title').text_content(); tap(seat); ready(); assert p.locator('.looked').count() == 0
        # Drag turns it. Nothing moves on the board behind.
        box = p.locator('#space').bounding_box(); x, y = box['width']/2, box['height']/2
        turn = lambda: p.evaluate('fleetGame.theatre.pilot.angles.y')
        a = turn(); p.mouse.move(x, y); p.mouse.down(); p.mouse.move(x+90, y, steps=5); p.mouse.up(); c = turn(); assert abs(c-a) > .2; p.wait_for_timeout(250); assert turn() == c
        far = lambda: p.evaluate('fleetGame.theatre.eye.position.distanceTo(fleetGame.theatre.pilot.ship.pos)')
        a = far(); p.mouse.wheel(0, -300); p.wait_for_timeout(200); assert far() < a*.85
        inside = p.evaluate("(()=>{const r=document.querySelector('.about').getBoundingClientRect(),b=document.querySelector('#sheet .x').getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&b.right<=innerWidth})()"); assert inside
        tap('#sheet .x'); p.wait_for_timeout(100)
        assert p.locator('.looked').count() == 0 and p.locator('.links').count() == 0 and p.locator('#space').is_hidden() and p.evaluate('!fleetGame.theatre.world')
    # The ship stays while it is upgraded and repaired, and Escape closes.
    details(tap, seats[0]); ready(); tap('#sheet .acts .up'); p.wait_for_timeout(100); assert p.evaluate("document.querySelector('#space').classList.contains('ready')&&!!fleetGame.theatre.world")
    out = p.evaluate("[...document.querySelectorAll('.about .acts button,.about .mod')].filter(e=>{const r=e.getBoundingClientRect(),a=document.querySelector('.about').getBoundingClientRect();return r.left<a.left||r.right>a.right+1||r.width<40}).length"); assert not out, 'the panel keeps its shape'
    assert '3' in p.locator('#sheet h2 .lv').text_content(); p.keyboard.press('Escape'); assert p.locator('#sheet').is_hidden() and p.locator('.looked').count() == 0
    # From one ship to another, a tap beside, and closing before it is built.
    tap(seats[0]); tap(seats[2]); assert p.locator('.looked').count() == 1 and p.locator('.foe .looked').count() == 1
    tap('#purse'); assert p.locator('.looked').count() == 0
    details(tap, seats[3]); p.keyboard.press('Escape'); details(tap, seats[2]); ready(); p.keyboard.press('Escape')
    battle(p); p.close()


def replay(width, height, b, errors):
    """Back into the battle from the result: rewind, pause, fly, and out again."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    begin(p); p.locator('#skip').click(); p.wait_for_selector('#result:not([hidden])', timeout=60000); p.wait_for_timeout(800)
    saved = p.evaluate('JSON.stringify([fleetGame.state.scrap,fleetGame.state.battle,fleetGame.state.gifts])')
    bars = "JSON.stringify([...document.querySelectorAll('.side .bar')].map(b=>[b.parentNode.style.getPropertyValue('--hp'),b.parentNode.style.getPropertyValue('--sh')]).concat(document.querySelectorAll('.side s.gone').length))"
    at_end = p.evaluate(bars)
    p.locator('#result .again').click(); p.wait_for_timeout(300); a = look(p); assert a['t'] < 3 and not a['paused'] and p.locator('#skip').is_hidden(); fits(p)
    finale = p.evaluate('fleetGame.live.w.finale'); track = p.locator('#reel input').bounding_box(); most = float(p.locator('#reel input').get_attribute('max'))
    def to(t):
        x = track['x']+11+(track['width']-22)*t/most; p.mouse.click(x, track['y']+track['height']/2); p.wait_for_timeout(150)
    to(finale*.7); a = look(p); assert abs(a['t']-finale*.7) < 1.5 and not a['paused'], (a, finale)
    p.locator('#hold').click(); still(p); to(finale*.9); half = p.evaluate(bars); a = still(p)
    to(2); start = p.evaluate(bars); assert start != at_end and '"1"' in start and look(p)['t'] < 3
    to(finale*.9); assert p.evaluate(bars) == half, 'the same moment, the same bars'
    p.locator('#fly').click(); assert look(p)['free']; fits(p)
    over = p.evaluate("""()=>{const e=document.querySelector('#toast'),was=e.textContent;e.textContent='Drag to look, stick to fly. Tap a ship to follow it.';const t=e.getBoundingClientRect();
      const out=[...document.querySelectorAll('#reel,#steer:not([hidden]) #stick,#steer:not([hidden]) button')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&r.right>t.left&&r.left<t.right&&r.bottom>t.top&&r.top<t.bottom}).map(b=>[b.id||b.className,b.getBoundingClientRect().top,t.top,t.bottom]);e.textContent=was;return out}""")
    assert not over, ('the hint lies on', over)
    p.screenshot(path=f'review/fleet-replay-{width}.png'); to(finale*.5); assert look(p)['free'] and look(p)['paused']
    # First tear: stands still where a large ship breaks, with the camera on it.
    tear = p.locator('#tear'); at = p.evaluate('fleetGame.live.tear.t'); assert tear.is_visible() == (width >= 600), 'flying by touch needs the room'
    if small: p.locator('#fly').click(); p.wait_for_timeout(200)
    p.locator('#hold').click(); p.wait_for_timeout(100); tear.click(); a = still(p)
    assert abs(a['t']-at) < .01 and not a['free'] and a['mode'] == 'fall' and tear.get_attribute('aria-current') is not None, a
    seen = p.evaluate("(()=>{const v=fleetGame.live.tear.u.pos.clone().project(fleetGame.theatre.eye);return [v.x,v.y,v.z]})()"); assert max(abs(seen[0]), abs(seen[1])) < .6 and seen[2] < 1, seen
    fits(p); box = tear.bounding_box(); reel = p.locator('#reel').bounding_box(); assert box['height'] >= 44 and box['x'] >= 0 and (box['y']+box['height'] <= reel['y'] or box['y'] >= reel['y']+reel['height']), (box, reel)
    assert p.evaluate("()=>{const t=document.querySelector('#tear').getBoundingClientRect();return [...document.querySelectorAll('.tools button')].every(b=>{const r=b.getBoundingClientRect();return !r.width||r.right<=t.left||r.left>=t.right||r.bottom<=t.top||r.top>=t.bottom})}"), 'the button lies on another'
    assert p.locator('#news div').count() == 0, 'old news after the jump'
    p.screenshot(path=f'review/fleet-tear-{width}.png')
    to(2); assert tear.get_attribute('aria-current') is None; p.keyboard.press('t'); a = still(p); assert abs(a['t']-at) < .01
    # It stops at the end, and Play begins again.
    p.locator('#hold').click(); to(most-.3); p.wait_for_function('fleetGame.theatre.paused', timeout=8000); p.locator('#hold').click(); p.wait_for_timeout(200); assert look(p)['t'] < 3
    p.locator('#done').click(); p.wait_for_selector('#result:not([hidden])'); assert p.evaluate(bars) == at_end and p.locator('#reel').is_hidden()
    assert saved == p.evaluate('JSON.stringify([fleetGame.state.scrap,fleetGame.state.battle,fleetGame.state.gifts])')
    p.locator('.next').click(); p.wait_for_timeout(700); p.locator('#result .card').first.click(); p.wait_for_timeout(700); p.locator('#result .card').first.click(); p.wait_for_selector('#yard:not([hidden])')
    battle(p); assert p.locator('#skip').is_visible() and p.locator('#reel').is_hidden(); p.close()


def report(width, height, b, errors):
    """Every ship has its own row, shot totals and replay, even with two identical cards."""
    small = width < 900
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda msg: errors.append(msg.text[:300]) if msg.type == 'error' else None)
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    tap = lambda item: item.tap() if small else item.click()
    def twice(item):
        # The second tap lands on the canvas or on Continue, at the same point.
        r = item.bounding_box()
        hit = p.touchscreen.tap if small else p.mouse.click
        x, y = r['x'] + 20, r['y'] + r['height']/2
        gap = 120 if lost else 500
        # Measure from touch to touch. Chrome can spend a frame on the first one.
        start = monotonic()
        hit(x, y); p.wait_for_timeout(max(0, gap - (monotonic()-start)*1000)); hit(x, y)

    rows = p.locator('#result .roster button')
    saved = 'JSON.stringify([fleetGame.state.scrap,fleetGame.state.xp,fleetGame.state.battle,fleetGame.state.gifts])'
    for lost in (False, True):
        if lost:
            p.evaluate(ADMIRAL.replace('LEVEL', '40'))
        else:
            p.evaluate("""()=>{const g=fleetGame.state,add=k=>{const c={id:++g.uid,kind:k,level:2};g.cards.push(c);return c.id},
              s=(k,...m)=>({id:add(k),modules:m.map(add)});
              g.extra=12;g.sound=g.music=false;g.flag.level=4;g.front=[null,s('cruiser','shield'),s('cruiser','rail','repair'),null];
              g.back=[null,s('medic','rail'),null];g.wings=[s('fighters'),null];fleetGame.state=g}""")
        battle(p)
        p.evaluate("()=>{fleetGame.skip();fleetGame.skip()}")
        p.wait_for_selector('#result .next:not([disabled])', timeout=60000)
        assert p.locator('#result h1').inner_text() == ('Defeat' if lost else 'Victory')
        before = p.evaluate(saved)
        tap(p.locator('#result summary'))
        expected = p.evaluate("""()=>{const {record,w}=fleetGame.live,side=record.sides[0];
          return side.map((u,i)=>({i,kind:u.kind,score:u.dealt+u.mended,level:u.level,row:u.row,n:u.n,
            damage:u.arms.length?Math.round(u.dealt):null,mended:u.mend||u.weld?Math.round(u.mended):null,
            fate:isFinite(u.die)?'Fell at '+Math.floor(w.firstShot+u.die)+' s':'Survived'})).sort((a,b)=>b.score-a.score)}""")
        assert rows.count() == len(expected) == (10 if lost else 5)
        assert p.locator('#result .work').first.is_visible()
        p.locator('.roster').evaluate("e=>e.scrollIntoView({block:'center'})")
        p.screenshot(path=f'review/fleet-report-{width}-{"lost" if lost else "won"}.png')
        for i, u in enumerate(expected):
            item = rows.nth(i); text = item.inner_text()
            assert f"Level {u['level']}" in text and u['fate'] in text, (u, text)
            if u['row'] != 'flag': assert f"{u['row'].title()} {u['n']+1}" in text, text
            for key in ('damage', 'mended'):
                if u[key] is not None: assert f'{u[key]} {key}' in text, (u, text)
            assert item.evaluate("e=>e.offsetHeight>=44&&e.scrollWidth<=e.clientWidth"), text
            if lost and u['kind'] not in ('flagship', 'medic', 'bombers'): continue
            item.evaluate("e=>e.scrollIntoView({block:'center'})")
            press = twice if u['kind'] == 'flagship' else tap
            if not small and u['kind'] == 'medic': item.press('Enter')
            else: press(item)
            a = look(p)
            assert a['free'] and not a['paused'] and p.locator('#focus').is_visible(), (text, a)
            assert p.evaluate("""i=>{const s=fleetGame.theatre,v=s.pilot.ship,q=v.pos.clone().project(s.eye);
              return fleetGame.live.replay&&v.unit===fleetGame.live.record.sides[0][i]&&v.arrive<s.t&&s.t<v.die
                &&(!isFinite(v.die)||v.die-s.t<=5.01)&&Math.abs(q.x)<.8&&Math.abs(q.y)<.8&&q.z<1}""", u['i']), (u, a)
            if u['kind'] == 'cruiser' and u['n'] == 2:
                p.screenshot(path=f'review/fleet-report-{width}-follow.png')
            press(p.locator('#done')); p.wait_for_selector('#result details[open]', timeout=5000)
            p.locator('#result .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
            assert item.evaluate("e=>document.activeElement===e"), ('back on the same row', text)
            assert p.evaluate(saved) == before, 'a replay must not award anything twice'
        covered = p.evaluate(HIDDEN, '#result .ends button')
        assert not covered, (width, covered)
    if small:
        # A low row can sit exactly where Chrome will put the replay slider.
        x, y = width/2, height-104
        rows.last.evaluate("""(e,y)=>{const r=e.getBoundingClientRect();
          e.closest('.panel').scrollBy(0,r.top+r.height/2-y)}""", y)
        assert rows.last.evaluate('(e,[x,y])=>e.contains(document.elementFromPoint(x,y))', [x, y])
        p.touchscreen.tap(x, y); p.wait_for_timeout(100)
        track = p.locator('#reel input')
        assert track.evaluate('(e,[x,y])=>e===document.elementFromPoint(x,y)', [x, y])
        track.evaluate("e=>e.addEventListener('input',()=>e.dataset.moved='yes')")
        p.touchscreen.tap(x, y)
        assert look(p)['ship'] is not None and not track.get_attribute('data-moved')
        # A busy frame can deliver a second touch only after the guard expires.
        assert track.evaluate("""async (e,[x,y])=>{
          const point=new Touch({identifier:1,target:e,clientX:x,clientY:y});
          const queued=new TouchEvent('touchstart',{changedTouches:[point],bubbles:true,cancelable:true});
          await new Promise(resolve=>setTimeout(resolve,700));
          return !e.dispatchEvent(queued);
        }""", [x, y]), 'the time of the touch determines whether it is a repeat'
        p.touchscreen.tap(x, y)
        assert track.get_attribute('data-moved'), 'a deliberate seek still works'
        tap(p.locator('#done')); p.wait_for_selector('#result details[open]')
    # Losing the canvas while reading the result leaves the same report without replay actions.
    p.evaluate('fleetGame.theatre.renderer.forceContextLoss()')
    p.wait_for_selector('#result .again', state='detached')
    assert not rows.count() and len(expected) == p.locator('.roster .shipline').count()
    assert 'Follow in replay' not in p.locator('.roster').inner_text()
    p.close()


def follow(width, height, b, errors):
    """A tap on a ship follows it with a panel that never covers it, and a tap beside gives the camera back."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=k=>{const c={id:++g.uid,kind:k,level:2};g.cards.push(c);return c.id},s=(k,...m)=>({id:add(k),modules:m.map(add)});
      g.battle=8;g.best=12;g.sound=false;g.front=[null,s('cruiser','shield'),s('battleship','rail','repair'),null];g.back=[s('cruiser','driver'),s('medic'),null];fleetGame.state=g;fleetGame.sail()}""")
    battle(p)
    tap = p.touchscreen.tap if small else p.mouse.click
    box = """()=>{const s=fleetGame.theatre,u=s.pilot.ship;if(!u)return null;let l=1e9,r=-1e9,t=1e9,b=-1e9;for(const i of [-.5,.5])for(const j of [-.1,.1])for(const k of [-.2,.2]){
      const q=u.pos.clone().set(i,j,k).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos).project(s.eye),x=(q.x+1)/2*innerWidth,y=(1-q.y)/2*innerHeight;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
      const q=document.querySelector('#focus').getBoundingClientRect();return {id:u.id,away:document.querySelector('#focus').classList.contains('away'),clear:r<q.left||l>q.right||b<q.top||t>q.bottom,inside:l>-3&&r<innerWidth+3&&t>40&&b<innerHeight,side:u.f.side,hull:[l,t,r,b],panel:[q.left,q.top,q.right,q.bottom]}}"""
    # Moments when the whole field is in sight.
    lines = p.evaluate("()=>{const s=fleetGame.theatre,f=fleetGame.live.w.finale,out=[];s.hold(true);for(let t=9.5;t<f-3;t+=1.5){s.show(t);if(s.mode==='line')out.push(t)}return out}")
    tried = 0
    for t in lines[::max(1, len(lines)//2)][:2]:
        for i in range(p.evaluate('fleetGame.live.w.ships.length')):
            at = p.evaluate("""([t,i])=>{const s=fleetGame.theatre;s.fly(false);s.show(t);const u=s.world.ships[i],q=u.pos.clone().project(s.eye),x=(q.x+1)/2*innerWidth,y=(1-q.y)/2*innerHeight;
              return u.die>t+1&&document.elementFromPoint(x,y)?.id==='space'?[x,y,u.id]:null}""", [t, i])
            if not at: continue
            tap(*at[:2]); p.wait_for_timeout(950); p.wait_for_function("!document.querySelector('#focus').classList.contains('away')", timeout=4000); now = p.evaluate(box); tried += 1
            assert now and now['clear'] and now['inside'] and not now['away'], (width, t, i, now)
            # Two hulls can lie over each other. The nearer one is meant then.
    assert tried > 5, tried
    # One that has arrived and lives on, whatever the last tap met.
    keep = "()=>{const s=fleetGame.theatre;s.hold(true);s.show(fleetGame.live.w.firstShot+3);s.pilot.focus(s.world.ships.filter(u=>u.arrive<s.t-1).sort((a,b)=>b.die-a.die)[0])}"
    p.evaluate(keep); p.wait_for_timeout(1100)
    panel = p.locator('#focus'); text = panel.inner_text(); assert '%' in text and p.locator('#focus .act.main span').text_content(), text
    assert p.locator('#fly').is_visible() and p.locator('#steer').is_hidden(); p.screenshot(path=f'review/fleet-follow-{width}.png'); fits(p)
    # It turns with a drag and stays with the ship. A tap on the panel changes nothing.
    ship = look(p)['ship']; q = panel.bounding_box(); tap(q['x']+q['width']/2, q['y']+12); assert look(p)['ship'] == ship
    a = look(p); p.mouse.move(width*.75, height*.4); p.mouse.down(); p.mouse.move(width*.75-90, height*.4, steps=4); p.mouse.up(); c = look(p)
    # The heading is what turns. Seen from high above, the two directions are close to each other all the same.
    turn = abs(math.remainder(math.atan2(a['d'][2], a['d'][0])-math.atan2(c['d'][2], c['d'][0]), math.tau)); assert c['ship'] == ship and turn > .2, (turn, a, c)
    p.wait_for_timeout(100); now = p.evaluate(box); assert now['clear'] and now['inside'], now
    # Close up the hull fills the screen, and then the panel makes way.
    for k in (-1, 1):
        for _ in range(7): p.evaluate("k=>document.querySelector('#space').dispatchEvent(new WheelEvent('wheel',{deltaY:k*100,bubbles:true,cancelable:true}))", k)
        p.wait_for_timeout(300); now = p.evaluate(box); assert now['away'] or now['clear'] and (k > 0 or not now['inside']), (k, now)
    # On the way in it waits until the hull has left its place.
    seen = p.evaluate(f"()=>new Promise(done=>{{const s=fleetGame.theatre,box={box},out=[];s.fly(false);s.pilot.focus(s.world.ships.filter(u=>!u.f.side&&u.arrive<s.t).sort((a,b)=>b.die-a.die)[0]);let n=0;const go=()=>{{const b=box();out.push(b.clear||b.away);++n<90?requestAnimationFrame(go):done(out)}};requestAnimationFrame(()=>requestAnimationFrame(go))}})")
    assert sum(not x for x in seen) <= 1, seen
    # Time goes on, and the panel with it.
    p.evaluate("()=>{const s=fleetGame.theatre;s.pilot.focus(s.world.ships.find(u=>u.unit.arms.some(w=>w.module==='driver')))}"); p.evaluate('fleetGame.theatre.show(fleetGame.live.w.firstShot+2)')
    p.locator('#hold').click(); em = "document.querySelector('#focus .main em').textContent"
    p.wait_for_function(em+".endsWith(' s')", timeout=8000); a = p.evaluate(em); p.wait_for_function(f"a=>{em}!==a", arg=a, timeout=3000)
    # A tap beside the ship, or Auto, and the camera goes on by itself.
    p.evaluate(keep); p.wait_for_timeout(1100)
    # A long hull can fill a narrow screen. Then the camera backs away first.
    for _ in range(12):
        spot = p.evaluate(f"""()=>{{const n=({box})();for(const y of [.2,.3,.5,.62])for(const x of [.06,.94,.5]){{const X=x*innerWidth,Y=y*innerHeight;if(document.elementFromPoint(X,Y)?.id==='space'&&(X<n.hull[0]-60||X>n.hull[2]+60||Y<n.hull[1]-60||Y>n.hull[3]+60))return [X,Y]}}}}""")
        if spot: break
        p.evaluate("document.querySelector('#space').dispatchEvent(new WheelEvent('wheel',{deltaY:100,bubbles:true,cancelable:true}))"); p.wait_for_timeout(200)
    for _ in range(4):
        tap(*spot); p.wait_for_timeout(100)
        if look(p)['ship'] is None: break  # another ship may lie under the first tap
    a = look(p); assert not a['free'] and a['ship'] is None and panel.is_hidden(), a
    p.evaluate("()=>{const s=fleetGame.theatre;s.pilot.focus(s.world.ships.find(u=>u.die===Infinity))}"); assert panel.is_visible(); p.locator('#fly').click(); assert panel.is_hidden() and not look(p)['free']
    # A ship that falls lets go of the camera, and so does Skip.
    p.evaluate("()=>{const s=fleetGame.theatre,u=s.world.kills[0];s.fly(false);s.hold(false);fleetGame.live.jumping=true;s.seek(u.die-.6);s.pilot.focus(u)}"); p.wait_for_timeout(1200)
    if p.locator('#result').is_hidden() and panel.is_visible(): assert p.locator('#focus .main span').text_content() in ('Destroyed', 'Knocked out')
    p.wait_for_function('!fleetGame.theatre.pilot.ship||fleetGame.live.done', timeout=9000)
    if p.locator('#result').is_hidden():
        p.evaluate("()=>{const s=fleetGame.theatre;s.pilot.focus(s.world.ships.find(u=>u.die===Infinity))}"); p.locator('#skip').click(); assert panel.is_hidden()
    # The replay says the same thing at the same moment.
    p.wait_for_selector('#result:not([hidden])', timeout=60000); assert panel.is_hidden(); p.wait_for_timeout(750); p.locator('#result .again').click()
    p.evaluate("()=>{const s=fleetGame.theatre;s.hold(true);s.seek(14);s.pilot.focus(s.world.ships.find(u=>u.die===Infinity&&u.arrive<9))}"); p.wait_for_timeout(1100); a = panel.inner_text(); now = p.evaluate(box); assert now['clear'] and now['inside'], now
    fits(p); p.screenshot(path=f'review/fleet-follow-replay-{width}.png'); p.evaluate('fleetGame.theatre.seek(20)'); p.wait_for_timeout(200); p.evaluate('fleetGame.theatre.seek(14)'); p.wait_for_timeout(200); assert panel.inner_text() == a
    p.evaluate('fleetGame.theatre.seek(0)'); p.wait_for_timeout(200); assert panel.is_hidden() and not look(p)['free']; p.locator('#done').click(); assert panel.is_hidden(); p.close()


def brain(width, height, b, errors):
    """The battle brain makes room for more, and a ship can be scrapped for good."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=4;g.best=6;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.front=[null,{id:add('battleship',3),modules:[]},{id:add('cruiser'),modules:[]},null];g.back=[null,{id:add('cruiser'),modules:[]},null];add('cruiser');add('brain');fleetGame.state=g;fleetGame.sail()}""")
    count = lambda: p.evaluate("[...document.querySelectorAll('#command em:not([hidden]),#command b')].map(e=>e.textContent)")
    assert count() == ['8/8'], count(); assert '−2' in p.locator('#hand .t-module .less').text_content()
    tap('#hand .t-module'); assert '−2' in p.locator('.own [data-seat=front][data-i="1"] .offer').text_content() and 'no command' in p.locator('.own [data-seat=flag] .offer').text_content()
    p.screenshot(path=f'review/fleet-brain-{width}-held.png'); tap('.own [data-seat=front][data-i="1"]'); assert count() == ['−2', '6/8'], count()
    assert '2 command free' in p.locator('#title').text_content(); assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); p.wait_for_timeout(700); p.screenshot(path=f'review/fleet-brain-{width}.png')
    tap('#hand .t-ship'); tap('.own [data-seat=back][data-i="0"]'); assert count() == ['−2', '8/8']
    # Without it there is too much: that is said, the button waits, and nothing else is in the way. An upgrade saves one more.
    details(tap, '.own [data-seat=front][data-i="1"]'); assert p.locator('#sheet .takes b').inner_text() == '2' and p.locator('#sheet .takes s').inner_text() == '4'
    p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-brain-{width}-ship.png'); tap('#sheet .out'); assert count() == ['10/8'], count(); tap('#sheet .x')
    red = lambda: p.evaluate("document.querySelector('#command').classList.contains('over')"); go = p.locator('#go')
    assert red() and '2 command too much' in p.locator('#title').text_content() and go.get_attribute('aria-disabled') == 'true' and p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-brain-{width}-over.png')
    tap('#go'); p.wait_for_timeout(200); assert '2 command too much' in p.locator('#toast').text_content() and p.locator('#jump').is_hidden() and p.locator('#yard').is_visible()
    again(p); p.wait_for_selector('.own .ship'); assert count() == ['10/8'] and red(), 'it stands as it was left'
    tap('#hand .t-module'); tap('.own [data-seat=front][data-i="1"]'); assert count() == ['−2', '8/8'] and not red() and go.get_attribute('aria-disabled') == 'false'; details(tap, '.own [data-seat=front][data-i="1"]')
    tap('#sheet .mod .up'); p.wait_for_timeout(100); assert count() == ['−3', '7/8'] and p.locator('#sheet .mod .up').is_disabled()
    again(p); p.wait_for_selector('.own .ship'); assert count() == ['−3', '7/8'], 'the same fleet after a reload'
    # Scrapping asks first, and a double tap is no yes.
    cards = lambda: p.evaluate('[fleetGame.state.cards.length,fleetGame.state.scrap]')
    details(tap, '.own [data-seat=flag]'); assert p.locator('.wreckit').count() == 0, 'never the flagship'; tap('#sheet .x')
    had = cards(); details(tap, '.own [data-seat=front][data-i="1"]'); p.locator('.wreckit').scroll_into_view_if_needed(); p.wait_for_timeout(250); p.locator('.wreckit').dblclick(); p.wait_for_timeout(200); assert cards() == had
    p.screenshot(path=f'review/fleet-scrap-{width}.png'); p.wait_for_timeout(600); p.locator('.keep').click(); assert cards() == had and p.locator('.wreckit').count()
    p.locator('.wreckit').click(); p.wait_for_timeout(700); p.locator('.over').click(); p.wait_for_timeout(300)
    assert cards() == [had[0]-1, had[1]+23], (had, cards()); assert p.locator('#sheet').is_hidden() and p.locator('.own [data-seat=front][data-i="1"].empty').count() == 1
    now = [p.locator('#hand .card.t-module').count(), p.locator('#undo').is_hidden(), count()]; assert now == [1, True, ['6/8']], now; p.screenshot(path=f'review/fleet-scrapped-{width}.png'); p.close()


def hand(width, height, b, errors):
    """A ship in the hand opens like one in the fleet and can be scrapped there. Holding still opens any ship."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
    cdp = p.context.new_cdp_session(p)

    def hold(q, ms=700):
        x, y = at(q)
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
        else: p.mouse.move(x, y); p.mouse.down()
        p.wait_for_timeout(ms); up = p.locator('#sheet.full').count()
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else: p.mouse.up()
        p.wait_for_timeout(450); return up
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1,x={})=>{const c={id:++g.uid,kind:k,level,...x};g.cards.push(c);return c.id};g.cards=[];g.battle=4;g.best=6;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.front=[null,{id:add('cruiser'),modules:[add('shield')]},{id:add('cruiser'),modules:[]},{id:add('cruiser'),modules:[]}];g.back=[{id:add('destroyer'),modules:[]},null,null];g.wings=[null,null];g.was={flag:[],front:[null,null,null,null],back:[null,null,null],wings:[null,null]};
      add('destroyer');add('destroyer');add('battleship',3);add('fighters');add('rail');fleetGame.state=g;fleetGame.sail()}""")
    own = lambda: p.evaluate('[fleetGame.state.cards.length,fleetGame.state.scrap]')
    card = lambda k: f'#hand [data-id="{p.evaluate("k=>{const g=fleetGame.state,out=new Set([...g.front,...g.back,...g.wings].filter(Boolean).map(s=>s.id));return g.cards.find(c=>c.kind===k&&!out.has(c.id)).id}", k)}"]'
    reach = lambda q: p.locator(q).first.evaluate('e=>e.scrollIntoView({inline:"center",block:"nearest"})')
    sheet, more = p.locator('#sheet'), p.locator('#more')
    had = own(); assert p.locator('#undo').is_visible() and more.is_hidden()
    # A ship that fits: the first tap holds it, and the button shows what it is.
    q = card('destroyer'); reach(q); tap(q); assert more.is_visible() and p.locator('#undo').is_visible() and p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); p.screenshot(path=f'review/fleet-hand-{width}-held.png')
    tap('#more'); assert 'Destroyer' in sheet.inner_text() and 'You have 2 like this' in sheet.inner_text() and p.locator('.move').inner_text() == 'Place' and more.is_hidden()
    p.wait_for_function("document.querySelector('#space').classList.contains('ready')", timeout=60000); p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-hand-{width}.png')
    reach('.wreckit'); p.wait_for_timeout(200); p.locator('.wreckit').dblclick(); p.wait_for_timeout(200); assert own() == had, 'a double tap is no yes'
    p.screenshot(path=f'review/fleet-hand-{width}-ask.png'); p.wait_for_timeout(600); tap('.keep'); assert own() == had and p.locator('.wreckit').count()
    reach('.wreckit'); tap('.wreckit'); p.wait_for_timeout(750); tap('.over'); p.wait_for_timeout(300)
    assert own() == [had[0]-1, had[1]+5] and sheet.is_hidden() and p.locator('#undo').is_hidden() and '+5 scrap' in p.locator('#toast').inner_text(); p.screenshot(path=f'review/fleet-hand-{width}-done.png')
    # One that takes more command than is left is held like the others, and its page says so. It can be upgraded there as well.
    q = card('battleship'); reach(q); tap(q); assert more.is_visible() and p.locator('.own .can').count() == 7 and 'too much' in p.locator('.own .offer').first.inner_text(); p.screenshot(path=f'review/fleet-hand-{width}-dear.png')
    tap('#more'); assert 'Needs 4 command' in p.locator('.nogo').inner_text() and p.locator('.move').count() == 1
    n = own(); tap('.acts .up'); p.wait_for_timeout(100); assert own()[1] < n[1] and p.locator('#sheet h2 .lv').inner_text() == '4'; tap('#sheet .x'); assert sheet.is_hidden()
    tap('.own [data-seat=front][data-i="1"]'); assert p.locator('.own .looked').count() == 1 and more.is_hidden(); tap('.own [data-seat=front][data-i="1"]'); assert 'Cruiser' in sheet.inner_text(); tap('#sheet .x')
    # Holding still opens every ship at once, and letting go presses nothing.
    for q, name in ((card('fighters'), 'Fighter'), (card('battleship'), 'Battleship'), ('.own [data-seat=front][data-i="1"]', 'Cruiser'), ('.own [data-seat=flag]', 'Flagship'), ('.foe .ship', 'Enemy')):
        # A ship of the fleet comes loose under a finger, and opens when it is let go where it was.
        n = own(); reach(q); assert hold(q) == (0 if small and name == 'Cruiser' else 1) and sheet.is_visible() and name.lower() in sheet.inner_text().lower(), q
        assert own() == n and p.locator('.wreckit').count() == (name not in ('Flagship', 'Enemy')), q; tap('#sheet .x'); assert sheet.is_hidden()
    # A module opens its own card, and a short press is a tap.
    assert hold('.t-module', 700); assert p.locator('#sheet.module').count() == 1; p.wait_for_timeout(400); p.keyboard.press('Escape'); p.wait_for_timeout(60); q = card('fighters'); reach(q); assert not hold(q, 200); assert p.locator('#sheet').is_hidden()
    q = '.own [data-seat=front][data-i="1"]'; x, y = at(q); tx, ty = at('.own [data-seat=back][data-i="1"]')
    if small:
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
        for k in range(1, 9): cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x+(tx-x)*k/8, 'y': y+(ty-y)*k/8}]}); p.wait_for_timeout(90)
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    else: p.mouse.move(x, y); p.mouse.down(); p.mouse.move(tx, ty, steps=6); p.wait_for_timeout(600); p.mouse.up()
    p.wait_for_timeout(200); assert p.evaluate('!!fleetGame.state.back[1]') and sheet.is_hidden(), 'a slow drag is a drag'
    n = own(); again(p); p.wait_for_selector('.own .ship'); assert own() == n
    # An upgrade can put a card on another pile: it is still the one that is held, and Escape goes back to it.
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.scrap=100;g.front=[null,{id:add('cruiser'),modules:[add('brain')]},null,null];g.back=[null,null,null];g.wings=[null,null];
      g.was={flag:[],front:[null,null,null,null],back:[null,null,null],wings:[null,null]};add('destroyer',2);add('destroyer');add('medic');add('fighters');fleetGame.state=g;fleetGame.sail()}""")
    q = f"#hand [data-id=\"{p.evaluate('fleetGame.state.cards.find(c=>c.kind===`destroyer`&&c.level===1).id')}\"]"; reach(q); hold(q); tap('.acts .up'); p.wait_for_timeout(100); p.keyboard.press('Escape')
    assert p.evaluate("document.activeElement.classList.contains('card')"); q = '#hand .card:has(.n)'; reach(q); hold(q); tap('.move'); assert p.locator('#hand .card.held .n').count() == 1; tap(q); assert p.locator('#hand .card.held').count() == 0
    q = card('medic'); reach(q); tap(q); assert more.is_visible() and p.locator('#undo').is_visible() and p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); p.screenshot(path=f'review/fleet-hand-{width}-full.png'); tap(q)
    # Holding a ship works beside an open panel, and a key that places the card in the meantime wins.
    tap('#line'); q = '.foe .ship'; assert sheet.is_visible(); assert hold(q) and 'Enemy' in sheet.inner_text(); tap('#sheet .x')
    if not small:
        q = card('fighters'); x, y = at(q); p.mouse.move(x, y); p.mouse.down(); p.locator(q).focus(); p.keyboard.press('Enter'); p.wait_for_timeout(700); p.mouse.up(); p.wait_for_timeout(400)
        assert sheet.is_hidden() and p.evaluate('fleetGame.state.wings.filter(Boolean).length') == 1
    p.close()


def swap(width, height, b, errors):
    """What each placed ship costs, and a module for a full ship takes the place of another."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
    cdp = p.context.new_cdp_session(p)
    def drag(q, to, straight=False):
        x, y = at(q); X, Y = at(to); path = [(x+(X-x)*k/8, y+(Y-y)*k/8) for k in range(1, 9)]
        path = path if straight else [(x, y-14*k) for k in (1, 2)]+path
        if small:
            finger = lambda kind, *pos: cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': a, 'y': c, 'id': 1} for a, c in pos]})
            finger('touchStart', (x, y)); [finger('touchMove', q) for q in path]; p.wait_for_timeout(80); finger('touchEnd')
        else: p.mouse.move(x, y); p.mouse.down(); [p.mouse.move(*q) for q in path]; p.wait_for_timeout(80); p.mouse.up()
        p.wait_for_timeout(80)
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1,x={})=>{const c={id:++g.uid,kind:k,level,...x};g.cards.push(c);return c.id};g.cards=[];g.battle=8;g.best=12;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.flag={level:1,modules:[add('shield'),add('flak')]};g.front=[{id:add('destroyer'),modules:[]},{id:add('battleship',3),modules:[add('brain'),add('armour',2),add('repair')]},{id:add('cruiser',2,{hurt:.4,fix:9}),modules:[add('repair'),add('armour')]},null];
      g.back=[null,{id:add('cruiser'),modules:[add('shield'),add('hangar')]},null];g.wings=[{id:add('fighters'),modules:[]},{id:add('bombers'),modules:[]}];add('rail');add('brain',2);fleetGame.state=g;fleetGame.sail()}""")
    ship, full = '.own [data-seat=front][data-i="1"]', '#sheet.swap'
    # Every ship and wing says what it takes, and together that is the counter.
    says = lambda: p.evaluate("[...document.querySelectorAll('.own .price')].map(e=>[+e.textContent,e.classList.contains('less')])")
    used = lambda: int(p.locator('#command b').text_content().split('/')[0])
    assert len(says()) == 6 and sum(n for n, _ in says()) == used() and [n for n, less in says() if less] == [2] and p.locator('.own [data-seat=flag] .price').count() == 0, (says(), used())
    hits = p.evaluate("""()=>{const out=[],hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;for(const s of document.querySelectorAll('.own .ship')){const q=s.querySelector('.price');if(!q)continue;
      const r=q.getBoundingClientRect(),o=s.getBoundingClientRect();if(r.left<o.left||r.top<o.top)out.push('outside');for(const e of s.querySelectorAll('.lv,.hp,.worn,.mods s:not(.empty)'))if(hit(r,e.getBoundingClientRect()))out.push(s.ariaLabel+' '+e.className);
      const w=s.querySelector('.worn')?.getBoundingClientRect();if(w)for(const e of s.querySelectorAll('.lv,.hp,.mods s:not(.empty)'))if(hit(w,e.getBoundingClientRect()))out.push('worn '+e.className)}return out}""")
    assert not hits, (width, hits); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-swap-{width}-board.png'); fits(p)
    fleet = lambda: p.evaluate("(g=>JSON.stringify([g.flag,g.front,g.back,g.wings,g.was??null]))(fleetGame.state)"); had = fleet()
    kind = lambda k, n=0: p.evaluate('([k,n])=>fleetGame.state.cards.filter(c=>c.kind===k)[n].id', [k, n])
    rail = f'#hand [data-id="{kind("rail")}"]'
    # Dragged there, it asks. Every way out leaves all as it was.
    for out in ('.cancel', '#sheet .x', 'beside', 'Escape'):
        drag(rail, ship); assert p.locator(full).is_visible() and p.locator('.swap .mod').count() == 3 and fleet() == had, (width, out); p.wait_for_timeout(450)
        if out == 'Escape': p.keyboard.press(out)
        elif out == 'beside': (p.touchscreen.tap if small else p.mouse.click)(12, 60)
        else: tap(out)
        p.wait_for_timeout(60); assert p.locator('#sheet').is_hidden() and fleet() == had and p.locator(rail).count() == 1 and p.locator('.own .over,.own .can,.held').count() == 0, (width, out)
    if width == 844:
        # The ships are beside the hand here: straight there, also from a hand that scrolls, and a swipe within it only scrolls.
        drag(rail, ship, True); assert p.locator(full).is_visible(); p.wait_for_timeout(450); tap('.cancel')
        p.evaluate("()=>{const g=fleetGame.state;window.was=structuredClone(g);for(const k of ['arc','lance','prism','swarm','torpedo'])g.cards.push({id:++g.uid,kind:k,level:1});fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(100)
        x, y = at('#hand .card:nth-child(3)'); finger = lambda kind, *pos: cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': a, 'y': c, 'id': 1} for a, c in pos]})
        finger('touchStart', (x, y)); [(finger('touchMove', (x-k*16, y)), p.wait_for_timeout(16)) for k in range(1, 7)]; finger('touchEnd'); p.wait_for_timeout(500)
        assert p.evaluate("document.querySelector('#hand').scrollLeft") > 60 and p.locator('#sheet').is_hidden() and p.locator('.ghost,.own .can').count() == 0
        p.evaluate("document.querySelector('#hand').scrollLeft=0"); drag('#hand .card:nth-child(2)', ship, True); assert p.locator(full).is_visible(); p.wait_for_timeout(450); tap('.cancel')
        p.evaluate("()=>{fleetGame.state=window.was}"); p.wait_for_timeout(100)
    # What the neighbours give never lies over the cost.
    tap(ship); p.wait_for_timeout(300); over = p.evaluate("()=>{const hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1,n=[...document.querySelectorAll('.own .links span')].map(e=>e.getBoundingClientRect());return [n.length,[...document.querySelectorAll('.own .price')].filter(e=>getComputedStyle(e).visibility!=='visible'||n.some(r=>hit(r,e.getBoundingClientRect()))).length]}")
    assert over[0] and not over[1], over; p.screenshot(path=f'review/fleet-swap-{width}-looked.png'); tap('#title')
    # Clearing a selection must not open the Loadouts button revealed beneath it.
    assert p.locator('#sheet').is_hidden(), (width, 'a tap on the title opened a sheet')
    # With the keyboard, and back to the ship.
    p.locator(rail).focus(); p.keyboard.press('Enter'); p.locator(ship).focus(); p.keyboard.press('Enter'); p.wait_for_timeout(450); assert p.locator(full).is_visible(); p.keyboard.press('Escape')
    assert p.evaluate(f"document.activeElement===document.querySelector('{ship}')") and p.locator('.own .over').count() == 0
    # Without the brain it costs too much, and that is no reason to say no.
    p.evaluate("()=>{const g=fleetGame.state;g.best=9;fleetGame.state=g;fleetGame.sail()}"); had = fleet(); assert used() == 10, used()
    drag(rail, ship); p.wait_for_timeout(450); q = p.locator('.swap .mod'); assert q.nth(0).is_enabled() and q.nth(1).is_enabled(); fits(p)
    box = p.locator('.swap .panel').bounding_box(); assert box['y'] >= 0 and box['y']+box['height'] <= height+1, box; p.screenshot(path=f'review/fleet-swap-{width}.png')
    tap('.swap .mod:nth-child(2)'); p.wait_for_timeout(400); mods = lambda q='front', i=1: p.evaluate("([q,i])=>{const g=fleetGame.state,s=q==='flag'?g.flag:g[q][i];return s.modules.map(id=>g.cards.find(c=>c.id===id).kind)}", [q, i])
    assert mods() == ['brain', 'rail', 'repair'] and p.locator(f'#hand [data-id="{kind("armour")}"]').count() == 1 and p.locator(rail).count() == 0; p.screenshot(path=f'review/fleet-swap-{width}-done.png')
    tap('#undo'); assert mods() == ['brain', 'armour', 'repair'] and p.locator(rail).count() == 1; tap('#undo'); assert mods() == ['brain', 'rail', 'repair']
    # A better brain for the old one, by tapping the card and then the ship. A double tap chooses nothing.
    better = f'#hand [data-id="{kind("brain", 1)}"]'; tap(better); assert 'Swap' in p.locator(ship+' .offer').text_content(); p.wait_for_timeout(100); p.screenshot(path=f'review/fleet-swap-{width}-held.png')
    x, y = at(ship); [(p.touchscreen.tap if small else p.mouse.click)(x, y) for _ in range(2)]; assert p.locator(full).is_visible() and mods() == ['brain', 'rail', 'repair']; p.wait_for_timeout(450); tap('.swap .mod:nth-child(1)'); p.wait_for_timeout(100)
    assert used() == 9 and [n for n, less in says() if less] == [1] and '1 command free' in p.locator('#title').text_content(), (used(), says())
    # The flagship too, and the fleet is the same after a reload.
    drag(f'#hand [data-id="{kind("armour")}"]', '.own [data-seat=flag]'); p.wait_for_timeout(450); assert 'flagship' in p.locator('.swap p').text_content(); tap('.swap .mod:nth-child(2)'); p.wait_for_timeout(100); assert mods('flag', 0) == ['shield', 'armour']
    had = fleet(); again(p); p.wait_for_selector('.own .ship'); assert fleet() == had
    # Where there is room it goes straight in, and wings take none.
    drag(f'#hand [data-id="{kind("flak")}"]', '.own [data-seat=front][data-i="0"]'); assert p.locator('#sheet').is_hidden() and mods('front', 0) == ['flak']; had = fleet()
    drag('#hand .card.t-module', '.own [data-seat=wings]'); assert p.locator('#sheet').is_hidden() and fleet() == had
    # One ship for another, with a battle brain and no command to spare: in one move, and the modules stay.
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.best=6;delete g.was;g.flag.modules=[];
      g.front=[null,{id:add('battleship',3),modules:[add('rail'),add('armour'),add('brain')]},{id:add('battleship',2),modules:[]},null];g.back=[null,{id:add('cruiser'),modules:[]},null];g.wings=[null,null];add('battleship',6);add('destroyer',4);add('fighters');fleetGame.state=g;fleetGame.sail()}"""); p.wait_for_timeout(100)
    level = lambda k='battleship', i=1: p.evaluate("([k,i])=>{const g=fleetGame.state,c=g.cards.find(c=>c.id===g.front[i]?.id);return [c.kind,c.level]}", ['', i]); hand = lambda n: f'#hand [data-id="{p.evaluate("([k,l])=>fleetGame.state.cards.find(c=>c.kind===k&&c.level===l).id", n)}"]'
    six = hand(['battleship', 6]); assert used() == 8; drag(six, ship); assert level() == ['battleship', 6] and mods() == ['rail', 'armour', 'brain'] and used() == 8 and p.locator(hand(['battleship', 3])).count() == 1; assert 'back in your hand' in p.locator('#title').text_content()
    p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-swap-{width}-traded.png'); tap('#undo'); assert level() == ['battleship', 3] and mods() == ['rail', 'armour', 'brain']
    # By tapping, too. A place says what would be too much there.
    tap(six); assert p.locator(ship+' .offer .over').count() == 0 and '4 too much' in p.locator('.own [data-seat=back][data-i="0"] .offer').text_content(); p.wait_for_timeout(100); p.screenshot(path=f'review/fleet-swap-{width}-places.png'); tap(ship); assert level() == ['battleship', 6]; tap('#undo')
    # And from the page of the ship. A smaller one keeps the brain, and the rest goes to the hand.
    details(tap, ship); p.wait_for_timeout(300); acts = p.evaluate("[...document.querySelectorAll('.acts button')].map(e=>[e.scrollWidth<=e.clientWidth+1,e.getBoundingClientRect().right<=innerWidth])"); assert len(acts) == 4 and all(a and b for a, b in acts), acts; p.screenshot(path=f'review/fleet-swap-{width}-page.png')
    tap('.trade'); p.wait_for_timeout(450); assert p.locator('.ships .buy').count() == 2; p.screenshot(path=f'review/fleet-swap-{width}-replace.png'); fits(p); tap('.ships .buy:has(.card:has-text("Destroyer"))'); p.wait_for_timeout(300)
    assert level() == ['destroyer', 4] and mods() == ['brain'] and p.locator('#hand .t-module').count() == 2 and '2 modules' in p.locator('#title').text_content(); tap('#undo'); assert mods() == ['rail', 'armour', 'brain']
    # Only ships are offered, and the second tap of a double tap on one does not start the battle behind it.
    p.wait_for_timeout(450); details(tap, ship); p.wait_for_timeout(100); tap('.trade'); p.wait_for_timeout(450); assert p.locator('.ships .t-module').count() == 0 and p.locator('.ships .buy').count() == 2
    x, y = at('.ships .buy .name'); [(p.touchscreen.tap if small else p.mouse.click)(x, y) for _ in range(2)]; p.wait_for_timeout(500); assert level() == ['battleship', 6] and p.locator('#jump').is_hidden() and p.locator('.held').count() == 0; tap('#undo')
    # The hint never points where it would be too much, and a wing can take the place of another beside a free one.
    tap(six); p.wait_for_timeout(100); assert p.locator('.own .hint .over').count() == 0 and p.locator('.own .hint').count() == 1; tap(six)
    p.evaluate("()=>{const g=fleetGame.state,c={id:++g.uid,kind:'fighters',level:3};g.cards.push(c);g.wings=[{id:c.id,modules:[]},null];g.best=8;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(100); wing = hand(['fighters', 1])
    tap(wing); tap('.own [data-seat=wings][data-i="0"]'); assert p.evaluate("(g=>[g.cards.find(c=>c.id===g.wings[0].id).level,g.wings[1]])(fleetGame.state)") == [1, None]; tap('#undo')
    tap(wing); tap(wing); assert p.evaluate('!!fleetGame.state.wings[1]'); tap('#undo')
    # What is said about a card has room beside a red counter.
    p.evaluate("()=>{const g=fleetGame.state;g.best=2;for(const kind of ['cloak','lance','swarm','gravity','brain','prism'])g.cards.push({id:++g.uid,kind,level:1});fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(100); assert p.locator('#command.over').count() == 1
    for k in ('cloak', 'lance', 'swarm', 'gravity', 'prism'):
        q = hand([k, 1]); p.locator(q).evaluate('e=>e.scrollIntoView({inline:"center"})'); p.wait_for_timeout(60); tap(q); assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"), (width, k, p.locator('#title').text_content()); tap(q)
    p.evaluate("()=>{const g=fleetGame.state;g.cards=g.cards.filter(c=>!['cloak','lance','swarm','gravity','prism'].includes(c.kind));g.cards.pop();g.wings=[null,null];g.best=6;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(100)
    if not small:
        # A key places the card while the mouse has it: it is in one place all the same.
        q = hand(['destroyer', 4]); tap(q); x, y = at(q); p.mouse.move(x, y); p.mouse.down(); p.locator(q).focus(); p.keyboard.press('Enter'); X, Y = at('.own [data-seat=back][data-i="2"]'); p.mouse.move(X, Y, steps=6); p.wait_for_timeout(80); p.mouse.up(); p.wait_for_timeout(150)
        ids = p.evaluate("(g=>[...g.front,...g.back,...g.wings].filter(Boolean).flatMap(s=>[s.id,...s.modules]))(fleetGame.state)"); assert len(set(ids)) == len(ids), ids
        p.evaluate("()=>{const g=fleetGame.state,d=g.cards.find(c=>c.kind==='destroyer').id;for(const r of ['front','back'])g[r]=g[r].map(s=>s?.id===d?null:s);fleetGame.state=g}"); p.wait_for_timeout(100)
    # Over what there is: it may stand there, and it may not fight.
    drag(six, '.own [data-seat=back][data-i="0"]'); assert used() == 12 and p.locator('#command.over').count() == 1 and p.locator('#go').get_attribute('aria-disabled') == 'true'; drag('.own [data-seat=front][data-i="2"]', '#deck'); assert used() == 8 and p.locator('#go').get_attribute('aria-disabled') == 'false'; p.close()


def second(width, height, b, errors):
    """Every large ship takes modules, in both fleets: two battleships of a kind and the flagship, which is the same in both."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
    cdp = p.context.new_cdp_session(p)
    def drag(q, to):
        x, y = at(q); X, Y = at(to); path = [(x+(X-x)*k/8, y+(Y-y)*k/8) for k in range(1, 9)]
        if small:
            finger = lambda kind, *pos: cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': a, 'y': c, 'id': 1} for a, c in pos]})
            finger('touchStart', (x, y)); [finger('touchMove', q) for q in path]; p.wait_for_timeout(80); finger('touchEnd')
        else: p.mouse.move(x, y); p.mouse.down(); [p.mouse.move(*q) for q in path]; p.wait_for_timeout(80); p.mouse.up()
        p.wait_for_timeout(80)
    p.goto(URL); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id},two=()=>[null,{id:add('battleship',2),modules:[]},{id:add('battleship',2),modules:[]},null];
      g.cards=[];Object.assign(g,{battle:15,best:15,maps:2,xp:900,extra:20,scrap:100,seen:{brain:1,upgrade:1,repair:1,carry:1,pages:1,hold:1}});delete g.map;delete g.was;
      g.flag={level:1,modules:[]};g.front=two();g.back=[null,null,null];g.wings=[{id:add('fighters'),modules:[]},null];g.post=0;g.posts=[null,{flag:[],front:two(),back:[null,null,null],wings:[null,null]}];
      for(const k of ['rail','shield','armour','flak'])add(k);fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(500)
    if p.locator('#map').is_visible(): ashore(p)
    mods = lambda r, i: p.evaluate("([r,i])=>{const g=fleetGame.state;return (r==='flag'?g.flag:g[r][i]).modules.map(id=>g.cards.find(c=>c.id===id).kind)}", [r, i])
    def holds(r, i, want):
        for _ in range(40):
            if mods(r, i) == want: return True
            p.wait_for_timeout(50)
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(300)
    card = lambda k: f'#hand [data-id="{p.evaluate("k=>fleetGame.state.cards.find(c=>c.kind===k).id", k)}"]'
    seat = lambda r, i: f'.own [data-seat={r}][data-i="{i}"]'
    same = []
    hull = lambda: p.evaluate("[document.querySelector('.own [data-seat=flag] .hp').textContent,Math.round(620*fleetGame.R.fleet(fleetGame.state).hull)]")
    for f in (0, 1):
        if f: tap('#pages button[data-p="2"]'); p.wait_for_function('fleetGame.state.post===1'); p.wait_for_timeout(700)
        slots = p.locator(seat('flag', 0)+' .mods s').count(); assert slots == 3, (width, f, slots)
        shown, real = hull(); assert int(shown) == real, (width, f, shown, real)
        same.append([slots, real, p.evaluate("(({hull,big,flag})=>[hull,big,flag.level])(fleetGame.R.fleet(fleetGame.state))")]); assert same[0] == same[-1], (width, same)
        for r, i in (('front', 1), ('front', 2), ('flag', 0)):
            for way in ('drag', 'tap'):
                if way == 'drag': drag(card('rail'), seat(r, i))
                else: tap(card('rail')); assert p.locator(seat(r, i)+'.can').count() == 1, (width, f, r, i, 'does not light up'); tap(seat(r, i)); p.wait_for_timeout(80)
                assert holds(r, i, ['rail']), (width, f'fleet {f+1}', r, i, way, mods(r, i)); tap('#undo'); assert holds(r, i, []), (width, 'undo')
    # The flagship of fleet 2 is full after three, as in fleet 1. The fourth asks which one makes room, and all is there after a reload.
    lead = seat('flag', 0)
    for n, k in enumerate(('rail', 'shield', 'armour')): drag(card(k), lead); assert holds('flag', 0, ['rail', 'shield', 'armour'][:n+1])
    drag(card('flak'), lead); p.wait_for_timeout(450); assert p.locator('.swap .mod').count() == 3; tap('.swap .mod:nth-child(1)'); p.wait_for_timeout(400); had = ['flak', 'shield', 'armour']; assert mods('flag', 0) == had, mods('flag', 0)
    p.screenshot(path=f'review/fleet-second-{width}.png'); fits(p)
    details(tap, lead); p.wait_for_timeout(300); assert p.locator('.fitted-list .out').count() == 3 and 'smaller' not in p.locator('#sheet .about').text_content(); p.screenshot(path=f'review/fleet-second-{width}-page.png'); p.keyboard.press('Escape')
    # A card that does not suit the ship it is let go on says why.
    p.evaluate("()=>{const g=fleetGame.state;g.cards.push({id:++g.uid,kind:'decoys',level:1});fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(150)
    drag(card('decoys'), lead); assert mods('flag', 0) == had and 'Decoys' in p.locator('#toast.on').text_content()
    again(p); p.wait_for_selector('.own .ship'); assert p.evaluate('fleetGame.state.post') == 1 and mods('flag', 0) == had; p.close()


def cloak(width, height, b, errors):
    """A cloaked ship: its card, its countdown in the panel, and out of sight in the picture."""
    small = width < 900
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=6;g.best=9;g.scrap=100;g.sound=false;g.seen={brain:1,cloak:1,upgrade:1,follow:1,fly:1,repair:1};
      g.front=[null,{id:add('battleship',2),modules:[add('driver')]},{id:add('cruiser'),modules:[]},null];g.back=[null,{id:add('medic'),modules:[]},null];g.wings=[null,null];add('cloak');delete g.foe;fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(300); tap = p.tap if small else p.click
    # With the button for undo beside it the text has the least room.
    p.evaluate("()=>{const g=fleetGame.state;g.was={flag:[],front:[null,null,null,null],back:[null,null,null],wings:[null,null]};fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(200)
    tap('#hand .card.t-module'); title = p.locator('#title'); assert p.locator('#undo').is_visible()
    assert 'Arcs and drones find' in title.text_content(); assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"), 'the text of the card is cut'
    assert 'stays hidden' in p.locator('.own [data-seat=back][data-i="1"] .offer').text_content(); p.screenshot(path=f'review/fleet-cloak-{width}-held.png')
    tap('.own [data-seat=front][data-i="1"]'); assert 'big weapon' in title.text_content(), title.text_content()
    battle(p); p.evaluate("()=>{const t=fleetGame.theatre;t.hold(true);window.U=t.world.ships.find(u=>u.veils&&!u.f.side);t.seek(U.veils[0].until-1);t.pilot.focus(U)}"); p.wait_for_timeout(1500)
    act = p.locator('#focus .veil'); assert 'Cloaked' in act.text_content() and '1.0 s' in act.text_content(), act.text_content(); p.screenshot(path=f'review/fleet-cloak-{width}-hidden.png')
    p.evaluate("()=>fleetGame.theatre.seek(U.veils[0].until+.2)"); p.wait_for_timeout(500); assert 'In sight' in act.text_content() and '2.8 s' in act.text_content(), act.text_content(); p.screenshot(path=f'review/fleet-cloak-{width}-seen.png'); p.close()


WINGED = """()=>{const g=fleetGame.state,add=(kind,level=2)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
  Object.assign(g,{cards:[],battle:16,best:16,xp:900,scrap:300,sound:false,music:false,front:[null,null,null,null],back:[null,null,null],wings:[null,null]});delete g.map;delete g.gifts;
  g.seen={map:2,hold:true,cloak:true,brain:true,shop:true,upgrade:true,repair:true,decoys:true};g.flag={level:4,modules:[]};
  g.front[1]={id:add('cruiser',4),modules:[]};g.back[1]={id:add('cruiser',4),modules:[]};g.wings=[{id:add('fighters',4),modules:[]},{id:add('bombers',4),modules:[]}];
  for(const k of ['rail','seekers','busters','decoys','armour','cloak','loader'])add(k);fleetGame.state=g;fleetGame.to('fight',2)}"""


def wings(width, height, b, errors):
    """Wings carry modules: those that suit them and no others, put on, swapped and taken off as on a ship, and they work in the battle."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(WINGED); p.wait_for_timeout(500)
    def tap(q):
        e = p.locator(q).first; e.scroll_into_view_if_needed(); e.tap(force=True) if small else e.click(force=True)
        p.wait_for_timeout(120)
    card = lambda k: p.evaluate("k=>`#hand [data-id=\"${fleetGame.state.cards.filter(c=>c.kind===k).find(c=>!JSON.stringify([fleetGame.state.flag,fleetGame.state.front,fleetGame.state.back,fleetGame.state.wings].flat().map(s=>s?.modules)).match(new RegExp('\\\\b'+c.id+'\\\\b'))).id}\"]`", k)
    seat = lambda row, i: f'.own [data-seat={row}]' + (f'[data-i="{i}"]' if row != 'flag' else '')
    on = lambda i: p.evaluate("i=>(g=>g.wings[i].modules.map(id=>g.cards.find(c=>c.id===id).kind))(fleetGame.state)", i)
    lit = lambda: p.evaluate("[...document.querySelectorAll('.own .can')].map(e=>e.dataset.seat+(e.dataset.i??''))")
    fighters, bombers = seat('wings', 0), seat('wings', 1)
    for kind, want in (('seekers', {'wings0'}), ('busters', {'wings1'}), ('decoys', {'wings0', 'wings1'}), ('rail', {'flag', 'front1', 'back1'}), ('armour', {'flag', 'front1', 'back1', 'wings0', 'wings1'})):
        tap(card(kind)); got = {x if not x.startswith('flag') else 'flag' for x in lit()}; assert got == want, (width, kind, got)
        if kind == 'decoys': p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-wings-{width}-held.png')
        tap(card(kind))
    # Where a card does not go, the game says why and nothing changes.
    tap(card('rail')); tap(fighters); assert on(0) == [] and 'wing' in p.locator('#toast').text_content(), p.locator('#toast').text_content(); tap(card('rail')) if p.locator('.held').count() else None
    # On, and the slots are the wing's own: one for fighters, two for bombers.
    tap(card('seekers')); tap(fighters); assert on(0) == ['seekers'], on(0)
    tap(card('busters')); tap(bombers); tap(card('cloak')); tap(bombers); assert on(1) == ['busters', 'cloak'], on(1)
    p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-wings-{width}-on.png')
    # A full wing offers a swap.
    tap(card('decoys')); tap(fighters); p.wait_for_timeout(450); assert p.locator('#sheet.swap .mod').count() == 1; p.screenshot(path=f'review/fleet-wings-{width}-swap.png')
    tap('.swap .mod'); p.wait_for_timeout(300); assert on(0) == ['decoys'], on(0); tap('#undo'); assert on(0) == ['seekers'], on(0)
    # Off again on the page of the wing, which has room for all of it.
    tap(bombers); tap(bombers); p.wait_for_selector('#sheet .view.gone3d', state='attached', timeout=30000); assert p.locator('#sheet .mod').count() == 2; p.wait_for_timeout(900); p.screenshot(path=f'review/fleet-wings-{width}-page.png')
    off = p.locator('#sheet .mod').nth(1).locator('button').last; off.tap(force=True) if small else off.click(force=True); p.wait_for_timeout(200); assert on(1) == ['busters'], on(1); tap('#sheet .x'); tap('#undo'); assert on(1) == ['busters', 'cloak'], on(1)
    # The battle has what they carry.
    p.evaluate('fleetGame.attack()'); p.wait_for_function('fleetGame.live&&fleetGame.theatre.world&&fleetGame.theatre.t>.2', timeout=90000)
    got = p.evaluate("""()=>{const T=fleetGame.theatre,w=T.world,by=k=>w.fighters.filter(u=>!u.f.side&&u.unit.kind===k);
      return {veiled:by('bombers').filter(u=>u.veils?.length).length,seekers:w.events.filter(e=>e.kind==='missile'&&e.gun.unit?.kind==='fighters'&&!e.gun.f.side).length,open:by('fighters').some(u=>u.veils)}}""")
    assert got['veiled'] and got['seekers'] and not got['open'], (width, got); p.close()


def module(width, height, b, errors):
    """A module held still opens a card that shows what it does, wherever the module is, and goes back there."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e))); cdp = p.context.new_cdp_session(p)
    at = lambda q: (lambda r: (r['x']+min(40, r['width']/2), r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
    def finger(kind, *pos): cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': 1} for x, y in pos]})
    def hold(q):
        p.locator(q).first.scroll_into_view_if_needed(); xy = at(q)
        if small: finger('touchStart', xy); p.wait_for_timeout(560); finger('touchEnd')
        else: p.mouse.move(*xy); p.mouse.down(); p.wait_for_timeout(560); p.mouse.up()
        p.wait_for_timeout(420)
    card = p.locator('#sheet.module')
    def shows(name, shot=None):
        assert card.count() == 1 and name in p.locator('#sheet h2').text_content(), (width, name)
        p.wait_for_selector('#sheet .view.gone3d', state='attached', timeout=30000)
        # Everything can be read without a scroll, and the bars are in the picture.
        a = p.evaluate("(e=>[e.scrollHeight,e.clientHeight])(document.querySelector('#sheet .about'))"); assert a[0] <= a[1]+1, (width, name, a)
        a, c = (p.locator(q).bounding_box() for q in ('#space', '#sheet .over3d')); assert all(abs(a[k]-c[k]) < 1.5 for k in a), (width, a, c)
        if shot: p.wait_for_timeout(1500); p.screenshot(path=f'review/fleet-module-{width}-{shot}.png')
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=6;g.best=9;g.scrap=100;g.sound=false;g.seen={brain:1,cloak:1,upgrade:1,repair:1};
      g.flag={level:1,modules:[]};g.front=[null,{id:add('cruiser'),modules:[add('repair'),add('driver',2)]},null,null];g.back=[null,null,null];g.wings=[null,null];add('flak');add('shield');fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(200); fleet = lambda: p.evaluate("(g=>JSON.stringify([g.flag,g.front,g.back,g.cards,g.scrap]))(fleetGame.state)"); had = fleet()
    ship, flak = '.own [data-seat=front][data-i="1"]', p.evaluate("'#hand [data-id=\"'+fleetGame.state.cards.find(c=>c.kind==='flak').id+'\"]'")
    # In the hand.
    hold(flak); shows('Flak', 'hand'); tap('#sheet .x'); p.wait_for_timeout(80); assert p.locator('#sheet').is_hidden() and p.locator('.held,.own .can').count() == 0 and fleet() == had
    # With another like it in the hand the button to merge them is below, and in sight. It fits after the merge and a turn of the phone too.
    p.evaluate("()=>{const g=fleetGame.state;window.was=structuredClone(g);g.cards.push({id:++g.uid,kind:'flak',level:4});fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(100)
    hold(flak); shows('Flak', 'merge'); r = p.locator('#sheet .fuse').bounding_box(); assert r['y']+r['height'] <= height, (width, r); tap('#sheet .fuse'); p.wait_for_timeout(450); assert p.locator('#sheet .fuse').count() == 0; shows('Flak')
    if small:
        # On a phone that is turned the camera stands as far away as when the card is opened there.
        away = lambda: p.evaluate("()=>{const T=fleetGame.theatre,u=T.world.ships.find(u=>!u.f.side&&u.pos.y>-1e3),e=T.eye;return e.position.distanceTo(u.pos)}")
        turn = lambda w, h: (p.set_viewport_size({'width': w, 'height': h}), p.wait_for_timeout(400))
        turn(height, width); turned = away(); tap('#sheet .x'); p.wait_for_timeout(100); hold(flak); shows('Flak'); fresh = away(); assert abs(turned/fresh-1) < .08, (width, turned, fresh)
        turn(width, height); shows('Flak')
    tap('#sheet .x'); p.evaluate("()=>{fleetGame.state=window.was;fleetGame.sail()}"); p.wait_for_timeout(100); assert fleet() == had
    # On a ship, and back to it. A press on Upgrade is not a press on the module.
    tap(ship); tap(ship); hold('#sheet .mod:nth-child(2)'); shows('Mass driver'); tap('#sheet .x'); p.wait_for_timeout(80)
    assert 'Cruiser' in p.locator('#sheet h2').text_content() and card.count() == 0; p.wait_for_selector('#sheet .view.gone3d', state='attached', timeout=30000)
    hold('#sheet .mod:nth-child(2)'); shows('Mass driver', 'ship'); p.keyboard.press('Escape'); p.wait_for_timeout(80); assert 'Cruiser' in p.locator('#sheet h2').text_content() and fleet() == had; tap('#sheet .x')
    # In the question about a full ship.
    tap(flak); tap(ship); p.wait_for_timeout(450); hold('.swap .mod'); shows('Repair crew'); tap('#sheet .x'); p.wait_for_timeout(450); assert p.locator('#sheet.swap .mod').count() == 2 and fleet() == had; tap('.swap .cancel')
    # On an enemy ship.
    foe = '.zone.foe [data-seat=front]'; tap(foe); tap(foe); hold('#sheet .mod'); assert 'Enemy module' in p.locator('.crown').text_content(); shows('Shield'); assert p.locator('.rungs').count() == 0 and 'L1' not in p.locator('#sheet h2').text_content(); tap('#sheet .x'); p.wait_for_timeout(80); assert 'Enemy' in p.locator('.crown').text_content() and card.count() == 0; tap('#sheet .x')
    # Among the prizes: looking takes nothing, a tap still does.
    p.evaluate("()=>{const g=fleetGame.state;g.gifts={picks:[['gravity','lance','arc']],level:1};delete g.seen.hold;localStorage.setItem('armada-fleet-1',JSON.stringify(g))}"); again(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_selector('.gifts .card')
    n = p.evaluate('fleetGame.state.cards.length'); assert 'Hold one' in p.locator('.gifts .cmdline').text_content(); p.screenshot(path=f'review/fleet-module-{width}-hint.png'); hold('.gifts .card'); shows('Black hole', 'prize'); assert p.evaluate("document.elementFromPoint(innerWidth/2,innerHeight-20).closest('#sheet,#space')!==null"); tap('#sheet .x'); p.wait_for_timeout(80)
    assert p.locator('.gifts .card').count() == 3 and p.locator('#space').is_hidden() and p.evaluate('fleetGame.state.cards.length') == n and p.evaluate("document.querySelector('#yard').inert")
    # And on a ship of the next enemy, before a card is picked.
    tap('.ahead [data-row=front]'); hold('#sheet .mod'); shows('Shield', 'next'); tap('#sheet .x'); p.wait_for_timeout(80); assert 'Enemy' in p.locator('.crown').text_content() and card.count() == 0; tap('#sheet .x'); p.wait_for_timeout(80); assert p.locator('.gifts .card').count() == 3
    tap('.gifts .card'); p.wait_for_timeout(700); assert p.evaluate('fleetGame.state.cards.length') == n+1 and p.locator('#result').is_hidden()
    # A battle starts as ever after all this.
    battle(p); assert p.evaluate("getComputedStyle(document.querySelector('#space')).height===innerHeight+'px'"); p.close()


def ahead(width, height, b, errors):
    """Who comes next opens from the prizes, and the same pick goes on after it."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    tap = p.tap if small else p.click; shot = lambda name: p.screenshot(path=f'review/fleet-ahead-{width}-{name}.png')
    picks = lambda: p.evaluate('JSON.stringify([fleetGame.state.gifts,fleetGame.state.cards.length])')
    rail = '.ahead [data-row=flag][data-i="0"]'; sheet = p.locator('#sheet')
    def shown():
        assert 'lagship' in sheet.text_content() and 'Enemy' in sheet.text_content(), sheet.text_content()
        assert p.evaluate("""()=>{const x=document.querySelector('#sheet .x').getBoundingClientRect(),h=document.elementFromPoint(x.x+x.width/2,x.y+x.height/2);return !!h.closest('.x')&&document.querySelector('#result').inert}"""), 'the sheet lies over the prizes'
        p.wait_for_selector('#space.dock.ready', timeout=60000)
    def closed(was):
        assert sheet.is_hidden() and p.locator('#result.gifts').is_visible() and picks() == was, 'the same pick goes on'
        assert p.evaluate("!document.querySelector('#result').inert&&document.querySelector('#yard').inert&&document.querySelector('#coach').hidden&&!fleetGame.theatre.world"), 'only the prizes are left'
    begin(p)
    for _ in range(3):
        if p.locator('#result .next').count(): break
        p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
    p.wait_for_selector('#result .next:not([disabled])', timeout=60000); tap('#result .next'); p.wait_for_selector('.ahead'); p.wait_for_timeout(500); shot('pick')
    assert p.evaluate("[...document.querySelectorAll('.ahead button')].every(b=>{const r=b.getBoundingClientRect();return r.bottom<=innerHeight&&r.right<=innerWidth})"), 'the next enemy is on the screen'
    had = picks(); tap(rail); shown(); p.wait_for_timeout(500); shot('open'); tap('#sheet .x'); closed(had); shot('back')
    p.locator(rail).focus(); p.keyboard.press('Enter'); shown(); p.keyboard.press('Escape'); closed(had)
    assert p.evaluate(f"document.activeElement===document.querySelector('{rail}')"), 'the focus comes back'
    again(p); p.wait_for_selector('.ahead'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); had = picks()
    tap(rail); shown(); tap('#sheet .x'); closed(had)
    tap('.three .card >> nth=0'); p.wait_for_function("document.querySelector('#result h1').textContent.includes('module')")
    had = picks(); tap(rail); shown(); tap('#sheet .x'); closed(had)
    tap('.three .card >> nth=0'); p.wait_for_selector('#result', state='hidden'); ashore(p); assert not p.evaluate('fleetGame.state.gifts') and p.evaluate("!document.querySelector('#yard').inert")
    battle(p); assert p.locator('#space').is_visible() and p.evaluate("!document.querySelector('#space').classList.contains('dock')")
    # The largest fleets keep every ship on the screen and large enough for a finger.
    for n in (7, 13, 20, 27, 41):
        p.evaluate("""n=>{const g=fleetGame.state;g.battle=n;delete g.map;g.gifts={level:2,picks:[['cruiser','fighters','medic'],['rail','brain','cloak']]};fleetGame.state=g}""", n)
        again(p); p.wait_for_selector('.ahead'); p.wait_for_timeout(500); shot(f'battle{n+1}')
        out = p.evaluate("""()=>[...document.querySelectorAll('.ahead .who button,.three .card')].map(b=>{const r=b.getBoundingClientRect();return [r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&r.width>=33&&r.height>=44,r.left,r.right,r.top,r.bottom]}).filter(x=>!x[0])""")
        assert not out, (n, out)
        # The wings keep the size and the colour of the enemy.
        assert p.evaluate("[...document.querySelectorAll('.ahead [data-row=wings]')].every(b=>b.querySelector('.vessel').getBoundingClientRect().width>25&&getComputedStyle(b).color!=='rgb(238, 244, 255)')"), n
    # The text of every card can be read beside the largest fleet, also on a small phone.
    kinds = 'gravity lance arc|rail driver swarm|ion torpedo prism|flak bombers armour|shield repair engines|loader hangar brain|cloak armour ion|destroyer cruiser battleship|fighters bombers medic'
    for size in [(width, height), *([(640, 360), (667, 375), (568, 320)] if height == 390 else [])]:
        p.set_viewport_size({'width': size[0], 'height': size[1]})
        for three in kinds.split('|'):
            p.evaluate("k=>{const g=fleetGame.state;g.gifts={level:1,picks:k[0]==='destroyer'||k[0]==='fighters'?[k,['rail']]:[k]};localStorage.setItem('armada-fleet-1',JSON.stringify(g))}", three.split()); again(p); p.wait_for_selector('.ahead')
            out = p.evaluate("""()=>[...document.querySelectorAll('.three .card')].flatMap(c=>{const b=c.getBoundingClientRect(),t=c.querySelector('.text'),range=document.createRange();range.selectNodeContents(t);
              return [...range.getClientRects()].some(r=>r.bottom>b.bottom||r.right>b.right)?[c.textContent]:[]}).concat([...document.querySelectorAll('.ahead button')].filter(b=>{const r=b.getBoundingClientRect();return r.top<0||r.bottom>innerHeight||r.right>innerWidth}).map(b=>b.ariaLabel))""")
            assert not out, (size, out)
        a = p.evaluate("(e=>[e.scrollHeight,e.clientHeight])(document.querySelector('#result .panel'))"); assert a[0] <= a[1]+1, (size, a)
        p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-ahead-{size[0]}x{size[1]}.png')
    p.close()


JOURNEY = """([n,xp,level])=>{const g=fleetGame.state;let id=0;g.cards=[];const c=(kind)=>{g.cards.push({id:++id,kind,level});return id};
g.front=[null,{id:c('battleship'),modules:[c('shield'),c('armour')]},{id:c('battleship'),modules:[c('driver')]},null];g.back=[null,{id:c('cruiser'),modules:[c('rail')]},null];g.wings=[null,null];g.uid=id;
g.tour={i:Math.floor(n/7),from:n-n%7,fights:0,kills:0,fallen:0,score:{}};Object.assign(g,{battle:n,best:n,xp,scrap:0,flag:{level,modules:[]},gifts:null,records:{fast:99,hit:3,streak:4,run:4}});g.seen={brain:1,cloak:1,install:1,repair:1,upgrade:1,fly:1,follow:1};delete g.map;delete g.posts;delete g.post;delete g.maps;fleetGame.state=g;fleetGame.to(n%7===6?'boss':'fight',1,.3)}"""
HIDDEN = """q=>[...document.querySelectorAll(q)].filter(b=>{const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
return !(r.width&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&h&&(h===b||b.contains(h)))}).map(b=>b.outerHTML.slice(0,90))"""


def journey(width, height, b, errors):
    """A boss falls: the summary, a new rank, the prizes and the map of the next sector."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    tap = p.tap if small else p.click; shot = lambda name: p.screenshot(path=f'review/fleet-journey-{width}-{name}.png'); text = lambda q: p.locator(q).first.text_content()
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    def outcome():
        for _ in range(3):
            if p.locator('#result .next').count(): break
            p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
        p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(1600)
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.locator('#map').is_hidden(), 'a new player begins with the ship'
    p.evaluate(JOURNEY, [13, 1390, 5]); p.wait_for_timeout(500)
    assert text('#nr') == 'Boss of Ember Gate' and text('#foe') == 'The Eclipse'; shot('boss')
    tap('.where'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(400); assert 'Ember Gate' in text('#map h2') and 'The Eclipse' in text('#map .chief') and 'The Eclipse' in text('.choice'); seen('#map .menu,#map .both button'); shot('map')
    p.keyboard.press('Escape'); p.keyboard.press('Escape'); p.wait_for_selector('#map', state='hidden'); assert p.evaluate("!document.querySelector('#yard').inert"); p.evaluate("fleetGame.to('boss',0,.3)")
    tap('#menu'); tap('#sheet .chart'); p.wait_for_selector('#map:not([hidden])'); tap('#map .menu'); assert p.locator('#map').is_hidden() and p.locator('#sheet .chart').is_visible(); tap('#sheet .x'); p.evaluate("fleetGame.to('boss',0,.3)")
    big = p.evaluate("()=>{const r=q=>document.querySelector(q).getBoundingClientRect().height;return r('.foe [data-seat=flag] .vessel')/r('.foe [data-seat=front] .vessel')}"); assert big > 1.3, ('a boss is large', big)
    battle(p); size = p.evaluate("fleetGame.theatre.world.fleets.map(f=>f.ships.find(u=>u.unit.row==='flag').length)"); assert size[1] > 215 and 160 < size[0] < 180, size
    assert p.evaluate("fleetGame.theatre.world.sky.seed==='ember1'"), 'the sector has its sky'
    outcome(); shot('cleared')
    assert text('#result h1') == 'Ember Gate cleared' and 'Captain' in text('#result .rank') and '550 / 550' in text('#result .rank') and p.locator('#result .feats span').count() and '1battle' in text('.tour'), text('#result'); seen('#result .feats span')
    seen('#result .ends button')
    fill = p.evaluate("document.querySelector('.rank .bar i').offsetWidth/document.querySelector('.rank .bar').offsetWidth"); assert fill > .98, ('the old rank is full', fill)
    tap('#result .next'); p.wait_for_selector('#result.promo .next:not([disabled])'); p.wait_for_timeout(1700); shot('promoted'); assert text('#result h1') == 'Commodore'; seen('#result .next,#result li,#result .grown .vessel')
    tap('#result .next'); p.wait_for_selector('.three'); assert 'The boss: The Warden' in text('.ahead')
    for _ in range(2): p.wait_for_timeout(700); tap('#result .card >> nth=0')
    p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(2200); shot('next')
    assert 'Jade Reach' in text('#map h2') and 'The Warden' in text('#map .chief') and p.locator('.hex.ours').count() == 1 and p.locator('.hex').count() == 12; seen('#map .menu,#map .both button')
    assert p.evaluate("getComputedStyle(document.querySelector('#fleet')).getPropertyValue('--sky').includes('sky3')")
    p.reload(); p.wait_for_selector('#map:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert 'Jade Reach' in text('#map h2'), 'the map is where the game goes on'
    # A lost battle counts too, and a rank with a slot says so.
    p.evaluate(JOURNEY, [8, 845, 1]); p.evaluate("fleetGame.to('fight',1,40)"); battle(p); outcome(); shot('lost')
    assert text('#result h1') == 'Defeat'; seen('#result .ends button'); tap('#result .next'); p.wait_for_selector('#result.promo .next:not([disabled])'); p.wait_for_timeout(1700)
    assert text('#result h1') == 'Captain' and '+1 flagship module slot' in text('.promo ul'); seen('#result .next,#result li'); shot('captain'); tap('#result .next'); p.wait_for_selector('#result', state='hidden'); ashore(p)
    assert p.evaluate("document.querySelectorAll('.own [data-seat=flag] .mods s').length") == 3
    p.close()


DRAWN = """q=>[...document.querySelectorAll(q)].filter(e=>{const k=fleetGame.dock?.known.get(e);return e.offsetWidth&&(!k||k.seen)}).map(e=>{
if(!e.dataset.on)return [e.dataset.kind,0,0];const d=e.getContext('2d').getImageData(0,0,e.width,e.height).data;let n=0,h=0;for(let i=3;i<d.length;i+=4)if(d[i]>200){n++;h=(h*31+d[i-1]+i)%1e9}return [e.dataset.kind,n/(e.width*e.height),h]})"""
SHIPS = """()=>{const g=fleetGame.state;let id=0;g.cards=[];const c=(kind,hurt)=>{g.cards.push({id:++id,kind,level:1,...(hurt?{hurt,fix:5}:{})});return {id,modules:[]}};
g.front=[c('battleship'),c('cruiser',.5),c('destroyer',.25),c('destroyer')];g.back=[c('medic'),null,null];g.wings=[c('fighters'),c('bombers')];for(const k of ['battleship','cruiser','medic','destroyer','fighters','bombers'])c(k);
g.uid=id;g.seen={map:2};Object.assign(g,{battle:7,best:14,scrap:99,xp:700,gifts:null});fleetGame.state=g;fleetGame.sail()}"""


def dock(width, height, way, b, errors):
    """Every ship of the interface is drawn from its model, and moves. way: also without a worker, when the start fails, or for one who wants no motion."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if way == 'still' else 'no-preference')
    p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); tap = p.tap if small else p.click
    p.on('console', lambda m: errors.append(m.text[:400]) if 'Shader Error' in m.text or 'WebGLProgram' in m.text or 'INVALID_OPERATION' in m.text else None)
    if way == 'alone': p.add_init_script("window.Worker=class{constructor(){throw new DOMException('no','SecurityError')}}")
    if way == 'blocked': p.route('**/*berth-*.js*', lambda r: r.abort())
    # The graphics are busy at first, and the worker fails once.
    if way == 'flaky': p.add_init_script("""let bad=2,calls=0;const get=HTMLCanvasElement.prototype.getContext,post=Worker.prototype.postMessage;
      HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)&&!this.id&&bad-->0?null:get.call(this,t,...a)};
      Worker.prototype.postMessage=function(...a){if(calls++===1)throw Error('no');return post.apply(this,a)}""")
    p.add_init_script("window.orders=[];{const post=Worker.prototype.postMessage;Worker.prototype.postMessage=function(m,...a){if(m.kind)orders.push([m.kind,m.side,m.family,m.light].join());return post.call(this,m,...a)}}")
    def drawn(q='.vessel'):
        p.wait_for_function("q=>fleetGame.dock&&[...document.querySelectorAll(q)].every(e=>{const k=fleetGame.dock.known.get(e);return k&&(!e.offsetWidth||!k.seen||e.dataset.on)})", arg=q, timeout=20000)
        out = p.evaluate(DRAWN, q); assert out and all(x[1] > .015 for x in out), (width, way, q, out); return out
    p.goto(URL); p.wait_for_function('window.fleetGame?.dock')
    if way == 'still': assert p.evaluate("(()=>{const c=document.querySelector('.vessel').cloneNode();delete c.dataset.on;c.classList.remove('late');document.querySelector('#yard').append(c);const n=getComputedStyle(c).animationName;c.remove();return n})()") == 'none', 'a silhouette stands still'
    p.evaluate(SHIPS); a = drawn(); assert way != 'worker' or p.evaluate('orders.length===new Set(orders).size&&orders.length>8'), ('each hull once', p.evaluate('orders')); assert len({x[0] for x in a}) == 7, a
    assert p.evaluate("document.querySelectorAll('#yard img').length") == 0
    p.screenshot(path=f'review/fleet-dock-{width}-{way}.png'); p.wait_for_timeout(500); c = drawn()
    assert all((x[2] == y[2]) == (way == 'still') for x, y in zip(a, c)), (width, way, 'motion', a, c)
    # A card lies still until it is held, and then shows its ship all round. Nobody else does.
    if way == 'worker':
        spins = "[...fleetGame.dock.known].filter(([e,k])=>e.isConnected&&k.pace.spin).map(([e])=>!!e.closest('.card.held'))"
        assert p.evaluate(spins) == [], (width, 'all lie still'); q = p.locator('#hand .card:has(.vessel)').first; q.scroll_into_view_if_needed(); q.tap() if small else q.click()
        p.wait_for_timeout(900); held = p.evaluate(spins); assert held == [True], (width, 'only the held card turns', held)
        q.tap() if small else q.click(); p.mouse.move(2, 2); p.wait_for_function(f"!document.querySelector('.card.held')&&!{spins}.length", timeout=9000)
        # One that was turning when it left the hand lies still when it comes back.
        q.tap() if small else q.click(); p.wait_for_timeout(1500); assert p.evaluate(spins) == [True]
        p.evaluate("()=>{const g=fleetGame.state;window.all=g.cards;g.cards=g.cards.filter(c=>c.id!==+document.querySelector('.card.held').dataset.id);fleetGame.state=g}")
        p.mouse.move(2, 2); p.wait_for_timeout(200); p.evaluate("()=>{const g=fleetGame.state;g.cards=all;fleetGame.state=g}"); p.wait_for_timeout(120)
        assert not p.locator('.card.held').count() and p.evaluate(spins) == [], (width, 'it comes back at rest', p.evaluate(spins))
    # What the change of a card brings is there in the same frame.
    assert p.evaluate("""()=>new Promise(r=>{fleetGame.home();requestAnimationFrame(()=>requestAnimationFrame(()=>r([...document.querySelectorAll('.own .vessel')].every(e=>e.dataset.on))))})"""), 'no blank frame'
    tap('#mend'); p.wait_for_timeout(1300); assert not p.locator('.vessel[data-was]').count() or way == 'still'; drawn()
    # Worse damage opens more of the hull, two wrecks break in two ways, and all of it is whole again afterwards.
    if way == 'worker':
        broken = p.evaluate("[...fleetGame.dock.ships.values()].filter(s=>s.load.rend).map(s=>[s.load.rend.grade,!!s.bits,s.mesh.geometry.drawRange.count===Infinity])"); assert broken and all(x[1] == (x[0] > 1) and x[2] for x in broken), broken
        assert p.evaluate("[...fleetGame.dock.ships.values()].every(s=>s.load.rend||s.mesh.geometry.drawRange.count===s.skin)"), 'no inside of a whole ship is drawn'
    p.evaluate("document.querySelector('#hand').scrollLeft=9999"); p.wait_for_timeout(200); drawn('#hand .vessel')
    if way != 'still':
        p.evaluate("()=>{window.old=fleetGame.dock;old.renderer.forceContextLoss()}"); p.wait_for_function('fleetGame.dock!==old', timeout=20000); p.evaluate('fleetGame.home()'); drawn()
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); battle(p); p.wait_for_timeout(300)
    assert p.evaluate("[...fleetGame.dock.known].every(([e,k])=>!k.w)"), 'nothing is drawn behind a battle'
    cx.close()


# A map with everything on it: h is home, and around it what the list says. The
# fleet stands on the first system that is held.
MAP = """([own,around,raid,i=1,tier=1,sourceLevel])=>{const g=fleetGame.state,M=fleetGame.M;delete g.map;g.maps=tier;const m=M.realm(g);delete m.joined;
for(let k=0;k<own;k++){const x=M.open(m).filter(x=>m.cells[x].kind!=='boss')[0],c=m.cells[x];Object.assign(c,{own:true,used:true,taken:true,kind:'fight'});delete c.guard;m.at[0]=x}
M.open(m).filter(x=>m.cells[x].kind!=='boss').forEach((x,k)=>{const c=m.cells[x],kind=around[k%around.length];c.kind=kind;c.used=false;c.guard=['fight','elite'].includes(kind)?{n:c.n,kind,of:0}:undefined});
if(raid){const to=M.mine(m).filter(i=>i!==M.home(m)).find(i=>M.near(m,i).some(k=>m.cells[k].guard)),from=M.near(m,to).find(k=>m.cells[k].guard);m.at[0]=M.home(m);m.raids=[{from,to,foe:{n:8,kind:'fight',of:1,level:.4,hull:.8,plain:true,raid:true}}]}
if(sourceLevel)m.cells[m.raids[0].from].guard.level=sourceLevel;
m.calm=99;g.scrap=80;fleetGame.state=g;fleetGame.map()}"""


def sky(width, height, way, b, errors):
    """The worlds behind the fleet, the map and the battle turn, and only while they are seen. way: also for one who wants no motion."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if way == 'still' else 'no-preference')
    p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text[:400]) if 'Shader Error' in m.text or 'WebGLProgram' in m.text or 'INVALID_' in m.text else None)
    p.goto(URL); p.wait_for_function("document.querySelector('#backdrop canvas.on')", timeout=20000)
    # What is on the canvas, in a small picture. It has to be read in the frame it was drawn.
    look = """at=>{const b=fleetGame.backdrop,c=document.querySelector('#backdrop canvas'),s=document.createElement('canvas');s.width=64;s.height=64;const x=s.getContext('2d',{willReadFrequently:true});
      if(at!==null)b.time=at;x.drawImage(c,0,0,64,64);return [...x.getImageData(0,0,64,64).data].filter((v,i)=>i%4<3)}"""
    apart = lambda a, b: sum(abs(x-y) for x, y in zip(a, b))/len(a)
    seen = set()
    for spot in range(7):
        p.evaluate("spot=>fleetGame.backdrop.set({seed:'jade',spot,lap:0})", spot); p.wait_for_function("spot=>fleetGame.backdrop.shown.startsWith('jade,'+spot+',')", arg=spot, timeout=20000)
        a, c = p.evaluate(look, 0), p.evaluate(look, 40)
        assert max(a) > 60 and sum(a)/len(a) > 4, (width, spot, 'nothing in the sky'); assert .15 < apart(a, c) < 25, (width, spot, 'it moves calmly', apart(a, c)); seen.add(tuple(a))
    assert len(seen) == 7
    # It goes on by itself, unless motion is not wanted.
    clock = "fleetGame.backdrop.sky.uniforms.time.value"
    a = p.evaluate(clock); p.wait_for_timeout(700); assert (p.evaluate(clock) > a) == (way != 'still'), (width, way)
    p.evaluate("fleetGame.home()"); battle(p); p.wait_for_timeout(300); a = p.evaluate(clock); p.wait_for_timeout(500)
    assert p.evaluate(clock) == a, 'nothing is drawn behind a battle'
    # The battle is fought under the sky that was seen before it.
    assert p.evaluate("(()=>{const s=fleetGame.theatre.world.sky;return fleetGame.backdrop.shown.startsWith([s.seed,s.spot,s.lap].join())})()"), 'the same sky'
    assert p.evaluate("(()=>{const {planet,bounce}=fleetGame.theatre.world.light;return planet.length()>.99&&bounce.r+bounce.g+bounce.b>0})()")
    # Whoever turns the phone in a battle still sees the near world, there and behind the fleet.
    if small and way == 'live':
        near = """()=>{const T=fleetGame.theatre,e=T.eye,w=fleetGame.live.record.fleets[1].sky,n=T.world.light.planet.clone().multiplyScalar(1000);T.show(8);e.updateMatrixWorld();const V=e.position.constructor,v=n.clone().applyQuaternion(e.quaternion.clone().invert());
          return [T.world.light.planet.toArray().map(x=>+x.toFixed(3)).join(),-v.z>0]}"""
        p.evaluate('fleetGame.theatre.hold(true)'); up = p.evaluate(near); p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(300); down = p.evaluate(near)
        assert up[0] != down[0] and up[1] and down[1], (up, down); p.screenshot(path='review/fleet-sky-turned.png')
        p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300); assert p.evaluate(near)[0] == up[0]
    # A phone takes the graphics back: the picture is there at once, and the sky comes again.
    p.evaluate("()=>{fleetGame.skip()}"); p.evaluate("()=>{window.old=fleetGame.backdrop;document.querySelector('#backdrop canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()}")
    p.wait_for_function("!document.querySelector('#backdrop canvas.on')", timeout=3000); p.wait_for_function("fleetGame.backdrop&&fleetGame.backdrop!==old&&document.querySelector('#backdrop canvas.on')", timeout=20000)
    cx.close()


def atlas(width, height, b, errors):
    """The map: what a tap says is what happens, for battles, raids, the yard, the trader and a gamble."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-atlas-{width}-{name}.png'); text = lambda q: p.locator(q).first.text_content()
    game = lambda js: p.evaluate(f'(g=>{js})(fleetGame.state)')
    def tap(q): (p.tap if small else p.click)(q)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    def on(q):
        """A tap on a system. The panel under it must not move the map."""
        e = p.locator(f'#map .hex{q}').first; e.scroll_into_view_if_needed(); was = e.bounding_box(); e.tap() if small else e.click(); p.wait_for_timeout(350); now = p.locator('#map .hex.on').first.bounding_box()
        assert abs(was['y']-now['y']) < 2 and abs(was['width']-now['width']) < 1, (width, q, was, now); seen('#map .both button,#map .menu,#map .choice p'); return text('.choice')
    def panel():
        p.wait_for_selector('#result.visit'); p.wait_for_timeout(450)
        a = p.evaluate("(e=>{const r=e.getBoundingClientRect();return [r.left>=0,r.right<=innerWidth,r.top>=0,r.bottom<=innerHeight,e.scrollWidth<=e.clientWidth+1]})(document.querySelector('#result .panel'))"); assert all(a), (width, a)
    def outcome():
        for _ in range(3):
            if p.locator('#result .next').count() and p.locator('#result .next').is_visible(): break
            p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
        p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(700)
    def onward():
        """Past the prizes and back to the map."""
        for _ in range(8):
            if p.locator('#map').is_visible(): break
            if p.locator('.three button.card').count(): tap('.three button.card >> nth=0')
            else: tap('#result .next:not([disabled])')
            p.wait_for_timeout(1000)
        p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500)
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate(JOURNEY, [9, 500, 4]); p.evaluate(MAP, [2, ['fight', 'elite', 'yard'], False]); p.wait_for_timeout(300)
    # Nothing is chosen for the player, and every enemy in reach says how likely it is.
    assert p.locator('.hex.on').count() == 0 and p.locator('#map .both .next').count() == 0 and p.locator('.token').count() == 1
    p.wait_for_function("[...document.querySelectorAll('.hex.open.held .chance')].every(e=>/^\\d+%$/.test(e.textContent))", timeout=20000); shot('map')
    assert p.evaluate("[...document.querySelectorAll('.hex')].every(b=>b.scrollWidth<=b.clientWidth+1)"), 'every word fits its system'
    assert 'next to it first' in on('.far:not(.boss)') and p.locator('#map .both .next').count() == 0; assert 'weaker' in on('.boss')
    # The map and the board name the same chance, and a double tap does not begin the battle.
    said = on('.elite.open'); assert 'Better cards' in said and '→' in said; p.wait_for_function("/\\d+%/.test(document.querySelector('.ask .chance').textContent)"); shot('elite')
    odds = text('.ask .chance').split()[-1]; assert odds == text('.hex.on .chance'); q = p.locator('#map .fleet').bounding_box(); at = (q['x']+q['width']/2, q['y']+q['height']/2)
    for _ in range(2): p.touchscreen.tap(*at) if small else p.mouse.click(*at)
    p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')"); p.wait_for_timeout(700); assert not p.evaluate('!!fleetGame.live') and text('.meter b') == odds, (text('.meter b'), odds)
    assert text('#nr').startswith('Elite battle for') and text('#go') == 'Attack' and p.locator('#ways').is_hidden()
    level = game('g.map.cells[g.map.aim.to].guard.level'); tap('.where'); p.wait_for_selector('#map:not([hidden])'); assert p.locator('.hex.elite.on').count() == 1 and game('g.map.cells.find(c=>c.kind===\'elite\'&&c.guard?.level).guard.level') == level, 'the enemy is settled once'
    # The yard is taken by flying there. It mends, and stays open when the game is closed in between.
    game('Object.assign(g.cards.find(c=>c.kind==="battleship"),{hurt:.35,fix:5}).id'); n = game('g.battle'); assert 'Nobody guards it' in on('.yard.open'); tap('#map .next'); panel(); shot('shipyard'); assert '1 ship is damaged' in text('.deals') and game('g.battle') == n+1
    p.reload(); panel(); tap('.mendall'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500); assert not game('g.cards.some(c=>c.hurt)') and p.locator('.hex.yard.ours').count() == 1; assert 'cost half' in on('.yard.ours')
    p.evaluate("()=>{document.querySelector('#map').hidden=true;const g=fleetGame.state;g.flag.level=5;for(const c of g.cards)c.level=5;fleetGame.to('yard')}"); panel(); assert p.locator('.mendall').is_disabled(); tap('.improve'); panel(); shot('improve'); tap('.shelf .card >> nth=1'); p.wait_for_selector('#map:not([hidden])'); assert game('g.cards.some(c=>c.level===6)')
    # The trader takes scrap for a card and gives some back for another. He has new goods later.
    p.evaluate("()=>{document.querySelector('#map').hidden=true;const g=fleetGame.state;for(const k of ['rail','ion'])g.cards.push({id:++g.uid,kind:k,level:1});g.scrap=400;fleetGame.to('trade')}"); panel(); shot('trade'); n, scrap = game('[g.cards.length,g.scrap]'); tap('.buy:not(.poor) >> nth=0'); p.wait_for_timeout(450); assert game('g.cards.length') == n+1 and game('g.scrap') < scrap and p.locator('.buy.sold').count() == 1
    scrap = game('g.scrap'); p.locator('.sell').first.scroll_into_view_if_needed(); tap('.sell >> nth=0'); p.wait_for_timeout(450); assert game('g.cards.length') == n and game('g.scrap') > scrap
    p.reload(); panel(); assert p.locator('.buy.sold').count() == 1; tap('#result .next'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500)
    assert 'trader' in on('.trade.ours'); tap('#map .next'); panel(); tap('#result .next'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500); assert 'New goods in 3 battles' in on('.trade.ours') and p.locator('#map .next').count() == 0
    # Every gamble says its odds and what came of it, once.
    for k in range(8):
        p.evaluate("()=>{document.querySelector('#map').hidden=true;const g=fleetGame.state;g.scrap=80;fleetGame.to('event')}"); p.evaluate("k=>{const g=fleetGame.state;g.map.stop={cell:0,kind:'event',event:k};localStorage.setItem('armada-fleet-1',JSON.stringify(g))}", k); p.reload(); panel()
        seen('.deals button'); assert p.locator('.deals button').count() == 2 and 'undefined' not in text('.panel') and 'NaN' not in text('.panel'); tap(f'.deals button >> nth={k%2}'); p.wait_for_selector('#result .next:not([disabled])'); panel(); seen('#result .next')
        assert 'undefined' not in text('.panel')
        if k == 3: done = game('JSON.stringify(g.map.stop)'); p.reload(); panel(); assert game('JSON.stringify(g.map.stop)') == done, 'a gamble is not played again'
    # A raid: the arrow, what is lost when nobody comes, and the battle for the one who does.
    p.evaluate(JOURNEY, [9, 500, 6]); p.evaluate(MAP, [3, ['fight'], True]); p.wait_for_timeout(400); name = text('.ask b'); assert 'Raiders strike' in name and p.locator('.arrow').count() == 1; shot('raid')
    to = game('g.map.raids[0].to'); lost = on(f'[data-i="{to}"]'); assert 'Nobody is there' in lost and 'free' in text('#map .next'); shot('raided'); before = text('.chief em'); tap('#map .next'); p.wait_for_timeout(900)
    assert game('g.map.at[0]') == to and text('#map .next') == 'Wait for them' and text('.chief em') == before and game('g.map.raids.length') == 1; tap('#map .next'); p.wait_for_timeout(600); assert 'Raiders attack' in text('.ask b') and text('#map .next') == 'Defend'; seen('#map .both button'); shot('defend')
    p.reload(); p.wait_for_selector('#map:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert text('#map .next') == 'Defend', 'a raid waits for the one who closes the game'
    tap('.quick'); p.wait_for_selector('#result .next:not([disabled])'); p.wait_for_timeout(700); assert 'is safe' in text('.after') and 'from your systems' in text('#result .gain'); shot('safe')
    tap('#result summary')
    assert p.locator('.roster .shipline').first.is_visible() and not p.locator('#result .again,.roster button').count()
    onward(); assert game(f'g.map.cells[{to}].own') and p.locator('.arrow').count() == 0
    # Nobody comes, and it is gone. What the panel says of the boss is what it becomes.
    p.evaluate(JOURNEY, [9, 500, 6]); p.evaluate(MAP, [3, ['fight', 'event'], True]); p.wait_for_timeout(300); to, source = game('[g.map.raids[0].to,g.map.raids[0].from]'); p.evaluate("i=>{const m=fleetGame.state.map;m.at[0]=fleetGame.M.home(m)}", to)
    said = on('.event.open'); assert 'falls. Nobody is there' in said; want = text('.choice').split('→')[1].split('%')[0].strip() if '→' in said else text('.chief em').strip('%')
    tap('#map .next'); panel(); tap('.deals button:not([disabled]) >> nth=1'); p.wait_for_selector('#result .next:not([disabled])'); p.wait_for_timeout(400); onward(); assert not game(f'g.map.cells[{to}].own') and text('.chief em') == want+'%', (text('.chief em'), want); shot('fell')
    # Two raids: to wait for one is to lose the other, and to leave a place is said to be that.
    p.evaluate(JOURNEY, [30, 3000, 9]); p.evaluate(MAP, [5, ['fight', 'event'], False, 4, 1]); p.evaluate("""()=>{const g=fleetGame.state,M=fleetGame.M,m=g.map,to=M.mine(m).filter(i=>i!==M.home(m)&&M.near(m,i).some(k=>m.cells[k].guard)).slice(0,2);
      m.raids=to.map(t=>({to:t,from:M.near(m,t).find(k=>m.cells[k].guard),foe:{n:30,kind:'fight',of:1,level:.4,hull:.8,plain:true,raid:true}}));m.at[0]=to[0];fleetGame.state=g;fleetGame.map()}"""); p.wait_for_timeout(400)
    one, two = game('g.map.raids.map(r=>[r.to,g.map.cells[r.to].name])'); said = on(f'[data-i="{one[0]}"]'); assert text('#map .next') == 'Wait for them' and f'{two[1]} falls. Nobody is there' in said, said; both = on('.event.open'); assert 'fall. Nobody stays there' in both and one[1] in both and two[1] in both, both; shot('two')
    on(f'[data-i="{one[0]}"]'); tap('#map .next'); p.wait_for_timeout(600); tap('.quick'); p.wait_for_selector('#result .next:not([disabled])'); p.wait_for_timeout(700); onward(); assert not game(f'g.map.cells[{two[0]}].own') and game(f'g.map.cells[{one[0]}].own')
    # A battle that is won: the system is ours, the fleet is there and the raid from it is off.
    # Fix the defending fleet's level here. Otherwise it scales with the player and can win.
    p.evaluate(JOURNEY, [9, 500, 9]); p.evaluate(MAP, [3, ['fight'], True, 1, 1, .4]); p.wait_for_timeout(300); source = game('g.map.raids[0].from'); assert 'A win stops the raid' in on(f'[data-i="{source}"]'); tap('#map .next')
    p.wait_for_function('fleetGame.live', timeout=60000); p.evaluate("fleetGame.live.record&&0"); outcome(); assert 'No raid on' in text('.after') and 'is yours' in text('.after'); shot('won'); onward(); assert game('g.map.at[0]') == source and p.locator('.arrow').count() == 0
    # The largest map scrolls, and two fleets can be told apart and sent on their own.
    p.evaluate(JOURNEY, [37, 5000, 9]); p.evaluate("()=>{const g=fleetGame.state;for(const k of ['cruiser','cruiser','destroyer','battleship','rail'])g.cards.push({id:++g.uid,kind:k,level:8})}"); p.evaluate(MAP, [6, ['fight', 'elite'], True, 5, 5]); p.wait_for_timeout(500); shot('large')
    if height == 844: assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('.field'))"), 'the largest map is whole on a phone'
    assert p.locator('.token').count() >= 2 and p.locator('.hex').count() == 21; to = game('g.map.raids[0].to'); on(f'[data-i="{to}"]'); assert p.locator('.from button').count() >= 2; tap('.from button >> nth=1'); p.wait_for_timeout(300); assert game('g.post') == 1; p.wait_for_function("[...document.querySelectorAll('.from small')].every(e=>/\\d+%/.test(e.textContent))", timeout=20000); shot('fleets')
    tap('#map .next'); p.wait_for_timeout(900); assert game('g.map.at[1]') == to and game('g.map.at[0]') != to; tap('#map .fleet'); p.wait_for_selector('#map', state='hidden'); p.wait_for_timeout(300); seen('#pages button'); assert text('#pages [aria-current]') == 'Fleet 2'; shot('board')
    n = game('g.front.filter(Boolean).length'); tap('#pages [data-p="1"]'); p.wait_for_timeout(500); assert game('g.post') == 0 and p.locator('.own .row.front .seat.ship').count() == game('g.front.filter(Boolean).length'); shot('board1')
    p.close()


TWO = """()=>{const g=fleetGame.state;for(const k of ['cruiser','cruiser','destroyer','battleship','rail','fighters'])g.cards.push({id:++g.uid,kind:k,level:3})}"""


def pages(width, height, b, errors):
    """The map and the fleets are pages: turned by a finger, a name or a key. Ships are carried from one to the next with all they have."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-pages-{width}-{name}.png'); game = lambda js: p.evaluate(f'(g=>{js})(fleetGame.state)')
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
    details = lambda _, q: (tap(q), p.wait_for_timeout(150), tap(q), p.wait_for_timeout(150))
    cdp = p.context.new_cdp_session(p); last = [0, 0]
    def finger(kind, x=None, y=None):
        if small: cdp.send('Input.dispatchTouchEvent', {'type': {'down': 'touchStart', 'move': 'touchMove', 'up': 'touchEnd'}[kind], 'touchPoints': [] if kind == 'up' else [{'x': x, 'y': y, 'id': 1}]})
        else: kind != 'up' and p.mouse.move(x, y); kind == 'down' and p.mouse.down(); kind == 'up' and p.mouse.up()
        if kind != 'up': last[:] = x, y
    def to(x, y, n=8, ms=14):
        a, c = last
        for k in range(1, n+1): finger('move', a+(x-a)*k/n, c+(y-c)*k/n); p.wait_for_timeout(ms)
    rest = lambda: (p.wait_for_function("!document.querySelector('#fleet').matches('.sliding')"), p.wait_for_timeout(120))
    def swipe(x, y, dx, dy=0, wait=0): finger('down', x, y); to(x+dx, y+dy); p.wait_for_timeout(wait); finger('up'); rest()
    page = lambda: p.evaluate("(e=>{const p=+e.dataset.p;return document.querySelector('#map').hidden===(p>0)&&(!p||(fleetGame.state.post??0)===p-1)?p:-1})(document.querySelector('#pages [aria-current]'))")
    fleets = lambda: p.evaluate("(g=>{const M=fleetGame.M;return Array.from({length:M.fleets(g)},(_,f)=>{const v=M.view(g,f);return ['front','back','wings'].map(r=>v[r].map(s=>s&&[s.id,...s.modules]))})})(fleetGame.state)")
    everything = lambda: sorted(x for f in fleets() for r in f for s in r if s for x in s)
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.locator('#pages').is_hidden(), 'nowhere to go before the first battle'
    if small: x, y = at('#line'); swipe(x+60, y, 120); assert p.locator('#map').is_hidden()
    p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(TWO); p.evaluate('()=>{fleetGame.state.seen.shop=1}'); p.evaluate(MAP, [3, ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(500)
    assert page() == 0 and p.locator('#pages button').all_text_contents() == ['Map', 'Fleet 1', 'Fleet 2'] and not p.evaluate(HIDDEN, '#pages button,#map .both button'); all_ = everything(); shot('map')
    # The one that is looked at on the map is the one the fleet goes against, whichever way it is left.
    (p.tap if small else p.click)('#map .hex.elite.open'); p.wait_for_timeout(200)
    if small:
        f = p.locator('#map .field').bounding_box(); x, y = f['x']+f['width']*.75, f['y']+f['height']*.3; swipe(x, y, 0, 140); assert page() == 0, 'up and down scrolls'
        swipe(x, y, 160); assert page() == 0 and p.evaluate("document.querySelector('#map').style.transform===''"), 'nothing to the left of the map'
        swipe(x, y, -70, 0, 200); assert page() == 0 and game('g.map.aim') is None, 'a short pull goes back'
        finger('down', x, y); to(x-190, y); shot('pull'); finger('up'); rest()
    else: p.keyboard.press('ArrowRight'); rest()
    # The hint lies on Attack. A tap on it goes where it points, and two quick keys go two pages.
    seen = 'fleetGame.state.seen'
    if small: x, y = at('#coach'); p.touchscreen.tap(x, y); p.touchscreen.tap(x, y); rest(); p.wait_for_timeout(300); assert page() == 2 and not p.evaluate('!!fleetGame.live'); tap('#pages [data-p="1"]'); rest()
    else: tap('#pages [data-p="0"]'); rest(); p.keyboard.press('ArrowRight'); p.keyboard.press('ArrowRight'); rest(); assert page() == 2; p.keyboard.press('ArrowLeft'); rest()
    p.evaluate(f'delete {seen}.pages'); tap('#pages [data-p="0"]'); rest(); tap('#pages [data-p="1"]'); rest()
    assert page() == 1 and game('g.map.cells[g.map.aim.to].kind') == 'elite'; assert p.locator('#go').text_content() == 'Attack'; p.wait_for_timeout(200)
    assert ('Swipe to see fleet 2' if small else 'See fleet 2') in p.locator('#coach').text_content() and p.locator('#coach').is_visible(); fits(p); shot('one')
    assert not p.evaluate(HIDDEN, '#pages button,#go,#purse,#menu'), p.evaluate(HIDDEN, '#pages button,#go,#purse,#menu')
    first = '.own .seat.ship:not([data-seat=flag])'; x, y = at(first); had = fleets()
    # A quick stroke turns the page wherever it begins, also on a ship, and takes nothing along.
    if small: x, y = at('.own .seat.ship:not([data-seat=flag]) >> nth=1'); swipe(x+20, y, -170)
    else: p.keyboard.press('ArrowRight'); rest()
    assert page() == 2 and fleets() == had and p.locator('.own .looked,.ghost').count() == 0 and p.locator('#sheet').is_hidden(), (width, page(), fleets() == had, p.locator('.own .looked,.ghost').count(), p.locator('#sheet').is_hidden()); p.wait_for_timeout(200); assert 'another fleet' in p.locator('#coach').text_content(), p.locator('#coach').text_content(); shot('two')
    if small:
        x, y = at('.zone.foe'); swipe(x+40, y, -140); assert page() == 2, 'nothing behind the last one'
        swipe(x-60, y, 190); assert page() == 1; h = p.locator('#hand').bounding_box(); q = at('#hand .card') if width < height else None  # on its side a card leaves the hand that way
        if q: swipe(q[0], q[1], -90); assert page() == 1, 'the hand is not a page'
        # Two in a row, without waiting for the first.
        x, y = at('.zone.foe'); finger('down', x+60, y); to(x-130, y, 5); finger('up'); finger('down', x-60, y); to(x+130, y, 5); finger('up'); rest(); assert page() == 1
        tap('#pages [data-p="0"]'); rest(); f = p.locator('#map .field').bounding_box(); q = f['x']+f['width']*.8, f['y']+f['height']*.3
        finger('down', *q); to(q[0]-190, q[1], 5); finger('up'); finger('down', width*.8, y); to(width*.8-190, y, 5); finger('up'); rest(); assert page() == 2, 'the next stroke begins on what is on its way in'
        tap('#pages [data-p="1"]'); rest()
        # In the view of a ship a finger turns the ship.
        details(tap, first); p.wait_for_timeout(500); swipe(width*.4, height*.25, -140); assert page() == 1 and p.locator('#sheet.full').is_visible(); tap('#sheet .x'); p.wait_for_timeout(100)
    tap('#pages [data-p="0"]'); rest(); assert page() == 0 and p.locator('.hex.elite.on').count() == 1; tap('#pages [data-p="2"]'); rest(); assert page() == 2
    # What is held goes along, and a tap puts it down there.
    ship = p.evaluate("()=>{const s=fleetGame.state.front.find(Boolean);return s.id}"); q = f'.own [data-card="{ship}"]'
    details(tap, q); tap('#sheet .move'); tap('#pages [data-p="1"]'); rest(); assert p.locator('.own .can').count() > 1; empty = '.own [data-seat=front].empty'; tap(empty); p.wait_for_timeout(100)
    assert page() == 1 and any(s and s[0] == ship for s in fleets()[0][0]) and everything() == all_ and 'in fleet 1' in p.locator('#title').text_content(), p.locator('#title').text_content()
    p.wait_for_timeout(300); shot('moved'); tap('#undo'); rest(); assert fleets() == had
    # The second tap of a double tap on the button lands on Attack where the page is short.
    if page() != 1: tap('#pages [data-p="1"]'); rest()
    details(tap, first); x, y = at('#sheet .hop button'); [p.touchscreen.tap(x, y) if small else p.mouse.click(x, y) for _ in range(2)]; rest(); p.wait_for_timeout(700)
    assert not p.evaluate('!!fleetGame.live') and everything() == all_ and fleets() != had; tap('#undo'); rest(); assert fleets() == had
    if small:  # The screen is turned while a ship is held over another: nothing is moved.
        if page() != 1: tap('#pages [data-p="1"]'); rest()
        q = at(first); finger('down', *q); p.wait_for_timeout(620); to(*at('.own .seat.ship:not([data-seat=flag]) >> nth=1')); p.wait_for_timeout(100); assert p.locator('.ghost').count() == 1
        p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(200); finger('up'); p.wait_for_timeout(200); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300)
        assert fleets() == had and p.locator('.ghost,.carrying').count() == 0
    # Held until it comes loose, and carried over the edge. The ship has its module with it.
    if page() != 1: tap('#pages [data-p="1"]'); rest()
    big = game("g.front.find(s=>s&&s.modules.length>1).id"); x, y = at(f'.own [data-card="{big}"]'); r = p.locator('#berths').bounding_box()
    # A busy computer may be too slow to look at the edge while it fills.
    p.evaluate("()=>{window.edges=[];new MutationObserver(()=>edges.push([...document.querySelectorAll('.edge.near')].map(e=>e.className+e.textContent).join())).observe(document.querySelector('#berths'),{subtree:true,attributes:true,attributeFilter:['class']})}")
    finger('down', x, y); p.wait_for_timeout(560 if small else 0); assert p.locator('.own .lifted').count() == small and p.locator('#sheet').is_hidden()
    to(r['x']+r['width']-9, y, 10); shot('edge')
    p.wait_for_function("fleetGame.state.post===1", timeout=3000); rest(); assert page() == 2 and p.locator('.ghost').count() == 1 and fleets() == had and 'edge right nearFleet 2' in p.evaluate('edges'); p.wait_for_timeout(250); shot('carried')
    place = '.own .seat.empty:is([data-seat=front],[data-seat=back])'; seat = p.locator(place).first.evaluate('e=>[e.dataset.seat,+e.dataset.i]'); to(*at(place)); p.wait_for_timeout(60); assert p.locator('.own .seat.over').count() == 1; finger('up'); p.wait_for_timeout(300)
    now = fleets(); assert next(s for r_ in now[1] for s in r_ if s and s[0] == big) == next(s for r_ in had[0] for s in r_ if s and s[0] == big) and everything() == all_ and p.locator('.ghost,.edge:not([hidden]),.near,.lifted').count() == 0
    assert game(f"g[{seat[0]!r}][{seat[1]}]?.id") == big and p.locator('#sheet').is_hidden(); shot('dropped'); again(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert fleets() == now, 'it is still so after a reload'
    if p.locator('#map').is_visible(): tap('#pages [data-p="2"]'); rest()
    tap('#undo'); rest(); assert fleets() == had
    # One ship for another. Both keep what they carry.
    if page() != 1: tap('#pages [data-p="1"]'); rest()
    x, y = at(f'.own [data-card="{big}"]'); finger('down', x, y); p.wait_for_timeout(560 if small else 0); to(*at('#pages [data-p="2"]'), 12); p.wait_for_function("fleetGame.state.post===1", timeout=3000); rest()
    other = game('g.front.find(Boolean).id'); to(*at(f'.own [data-card="{other}"]')); p.wait_for_timeout(60); finger('up'); p.wait_for_timeout(200); now = fleets()
    assert everything() == all_ and any(s and s[0] == big for s in now[1][0]) and any(s and s[0] == other for s in now[0][0]) and sum(bool(s) for s in now[0][0]) == sum(bool(s) for s in had[0][0]); tap('#undo'); rest(); assert fleets() == had
    # Let go beside every place, or on the page it came from: nothing has changed.
    if page() != 1: tap('#pages [data-p="1"]'); rest()
    x, y = at(f'.own [data-card="{big}"]'); finger('down', x, y); p.wait_for_timeout(560 if small else 0); to(*at('#line'), 6); finger('up'); p.wait_for_timeout(100); assert fleets() == had and page() == 1
    # From the page of the ship, to the first free place. When there is none you say with whom it changes.
    details(tap, f'.own [data-card="{big}"]'); p.wait_for_timeout(300); b_ = p.evaluate("[...document.querySelectorAll('.acts button')].map(e=>[e.scrollWidth<=e.clientWidth+1,e.getBoundingClientRect().right<=innerWidth])"); assert all(x_ and y_ for x_, y_ in b_), b_
    shot('hop'); assert p.locator('.hop button').all_text_contents() == ['Move to fleet 2']; p.wait_for_function("document.querySelector('#space').classList.contains('ready')", timeout=60000); shot('page'); p.locator('.hop button').scroll_into_view_if_needed(); tap('.hop button'); rest()
    assert page() == 2 and any(s and s[0] == big for r_ in fleets()[1] for s in r_) and 'in fleet 2' in p.locator('#title').text_content() and everything() == all_; tap('#undo'); rest(); assert fleets() == had
    p.evaluate("""()=>{const g=fleetGame.state,add=()=>{const c={id:++g.uid,kind:'destroyer',level:1};g.cards.push(c);return {id:c.id,modules:[]}},M=fleetGame.M;M.take(g,1);for(const r of ['front','back'])g[r]=g[r].map(s=>s??add());M.take(g,0);delete g.was;fleetGame.state=g}"""); p.evaluate("()=>{const m=document.querySelector('#map');if(!m.hidden)document.querySelector('#pages [data-p=\"1\"]').click()}"); rest(); had = fleets(); p.wait_for_timeout(300)
    details(tap, f'.own [data-card="{big}"]'); p.wait_for_timeout(300); p.locator('.hop button').scroll_into_view_if_needed(); tap('.hop button'); rest(); assert page() == 2 and fleets() == had and 'full' in p.locator('#toast').text_content() and p.locator('.own .can').count() == 7; shot('full')
    tap('.own [data-seat=back][data-i="1"]'); p.wait_for_timeout(100); assert game('g.back[1].id') == big; tap('#undo'); rest(); assert fleets() == had
    # Too much command for all of them together stops the attack, not the move. It is the same on either page.
    assert p.locator('#command.over').count() == 1 and p.locator('#go').get_attribute('aria-disabled') == 'true'
    # A fleet of only its flagship may attack, the second as well as the first. On the map it stays the chosen one.
    p.evaluate("()=>{const g=fleetGame.state,M=fleetGame.M;M.take(g,1);g.front=g.front.map(()=>null);g.back=g.back.map(()=>null);g.wings=[null,null];g.cards=g.cards.filter(c=>[g.posts[0]].some(p=>[...p.front,...p.back,...p.wings].some(s=>s&&(s.id===c.id||s.modules.includes(c.id)))));M.aim(g,M.open(g.map).find(i=>g.map.cells[i].guard));fleetGame.state=g}"); p.wait_for_timeout(300)
    assert p.locator('#go').get_attribute('aria-disabled') == 'false' and p.locator('#go').text_content() == 'Attack'; p.wait_for_function("/%/.test(document.querySelector('.meter b').textContent)", timeout=30000); shot('alone')
    tap('#pages [data-p="0"]'); rest(); assert page() == 0 and game('g.post') == 1 and p.locator('.token').count() == 2 and p.locator('.token.now').text_content() == '2'
    # Command is shared. What was too much and is taken back in one fleet frees the other on the map as well.
    told = lambda q: p.wait_for_function("q=>{const l=[...document.querySelectorAll('.hex.open.held .chance')];return l.length&&l.every(e=>q.includes('!')?e.textContent==='!':/^\\d+%$/.test(e.textContent))}", arg=q, timeout=60000)
    told('%'); p.evaluate("()=>{const {R,M,state:g}=fleetGame;g.held=g.extra??0;g.extra=(g.extra??0)+R.used(g)-R.command(g)-1;fleetGame.state=g;fleetGame.map()}"); told('!'); p.evaluate("()=>{const g=fleetGame.state;g.extra=g.held;delete g.held;fleetGame.state=g;fleetGame.map()}"); told('%')
    p.evaluate("if(!document.querySelector('.hex.on'))document.querySelector('.hex.open.held').click()")
    tap('#pages [data-p="2"]'); rest(); tap('#go'); p.wait_for_function('!!fleetGame.live', timeout=60000)
    # Raiders at the door: the other pages wait.
    p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(TWO); p.evaluate(MAP, [3, ['fight'], True, 2, 2]); p.evaluate("()=>{const g=fleetGame.state,m=g.map;m.at[0]=m.raids[0].to;m.due=true;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500); assert p.locator('#map .next').text_content() == 'Defend'
    tap('#pages [data-p="2"]'); p.wait_for_timeout(100); assert page() == 0 and 'raiders' in p.locator('#toast').text_content()
    if small:
        swipe(width*.3, height*.3, -170); assert page() == 0
        # After a stroke the board answers at once: this was dead for half a second.
        p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(TWO); p.evaluate(MAP, [3, ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(500); p.tap('#map .hex.elite.open'); f = p.locator('#map .field').bounding_box(); q = f['x']+f['width']*.8, f['y']+f['height']*.3; go = at('#go')
        finger('down', *q); to(q[0]-190, q[1], 5); finger('up'); p.wait_for_function("!document.querySelector('#fleet').matches('.sliding')"); p.touchscreen.tap(*go); p.wait_for_function('!!fleetGame.live', timeout=15000)
    p.close()


def music(width, height, b, errors):
    """Every screen has its piece. A battle gets its layers one by one, ends with a few bars and is switched off apart from the sound."""
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=width < 700, is_mobile=width < 700); p.on('pageerror', lambda e: errors.append(str(e))); tap = p.tap if width < 700 else p.click
    p.add_init_script("window.contexts=[];const A=AudioContext;window.AudioContext=class extends A{constructor(o){super(o);contexts.push(this)}}")
    p.goto(URL); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.evaluate('contexts.length') == 0, 'nothing before the first touch'
    now = lambda name: p.wait_for_function("n=>fleetGame.music.now?.name===n", arg=name, timeout=30000)
    level = lambda: p.evaluate("""async()=>{const {ctx,out}=fleetGame.music,a=ctx.createAnalyser(),d=new Float32Array(a.fftSize=8192);out.connect(a);let top=0;
      for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,60));a.getFloatTimeDomainData(d);top=Math.max(top,...d.map(Math.abs))}out.disconnect(a);return top}""")
    share = lambda: p.evaluate('fleetGame.music.now.layers.map(g=>g.gain.value)')
    tap('#hand .card'); now('yard'); p.wait_for_timeout(1500); quiet = level(); assert .01 < quiet < .8, quiet
    p.evaluate(JOURNEY, [13, 1390, 5]); p.wait_for_timeout(300); battle(p); now("boss")
    p.evaluate('fleetGame.theatre.rate(1)'); first = p.evaluate('fleetGame.theatre.world.firstShot'); assert p.evaluate('fleetGame.theatre.t') < first and share()[1] < .1, ('one layer to begin with', share())
    tap('#hold'); p.wait_for_timeout(1500); assert p.evaluate('fleetGame.music.out.gain.value') < .5; tap('#hold'); p.wait_for_timeout(1500); assert p.evaluate('fleetGame.music.out.gain.value') > .8
    p.wait_for_function('t=>fleetGame.theatre.t>t+4', arg=first, timeout=60000); assert share()[1] > .8, share(); loud = level(); assert .03 < loud < .95, loud
    p.wait_for_function('fleetGame.music.last', timeout=90000); assert p.evaluate("fleetGame.music.last.name") == 'win'; sting = level(); assert .03 < sting < .95, sting
    now('yard'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.screenshot(path=f'review/fleet-music-{width}-won.png'); tap('#result .again'); now('boss'); p.wait_for_timeout(900); tap('#done'); now('yard'); p.wait_for_timeout(500)
    again(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;fleetGame.state=g}")
    if p.locator('#map').is_visible(): ashore(p)
    if p.locator('#result').is_visible(): p.evaluate("document.querySelector('#result').hidden=true;document.querySelector('#yard').hidden=false;document.querySelector('#yard').inert=false")
    tap('#menu'); p.wait_for_timeout(500); tap('#sheet .tune'); assert p.evaluate("!fleetGame.state.music&&fleetGame.state.sound&&!fleetGame.music.playing"), 'the music alone'; p.screenshot(path=f'review/fleet-music-{width}.png')
    tap('#sheet .x'); battle(p); p.wait_for_timeout(1500); assert p.evaluate("!fleetGame.music.now&&fleetGame.theatre.audio.status()==='running'"); p.close()


def shop(width, height, b, errors):
    """Scrap opens the workshop: more command, upgrades, two into one, any card. After a battle it buys other cards to pick from."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(15000)
    p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: 'program not valid' in m.text and errors.append(m.text))
    def tap(q):
        e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)()
        p.wait_for_timeout(420)
    def twice(q, gap=0):
        r = p.locator(q).first.bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2
        press = p.touchscreen.tap if small else p.mouse.click
        press(x, y)
        if gap: p.wait_for_timeout(gap)
        press(x, y)
        p.wait_for_timeout(420)
    def shelves(*expected):
        rows = p.locator('.shop .shelf').evaluate_all("""shelves=>shelves.map(s=>[...s.querySelectorAll('.buy')].map(b=>[+b.dataset.i,b.classList.contains('poor')]))""")
        assert rows == [[[i, False] for i in ready]+[[i, True] for i in poor] for ready, poor in expected], rows
    own = lambda k: p.evaluate('k=>fleetGame.state[k]??0', k)
    lit = lambda: p.evaluate("""()=>[...document.querySelectorAll('#sheet.shop button')].filter(b=>b.offsetWidth).map(b=>[b.className,b.getBoundingClientRect()]).filter(([c,r])=>r.left<0||r.right>innerWidth||r.height<38||r.width<38||/next|round/.test(c)&&r.bottom>innerHeight).map(x=>x[0])""")
    p.goto(URL); p.wait_for_selector('.own .seat')
    # Each shelf keeps ownership order within both price groups. The maxed brain still takes index 1.
    p.evaluate("""()=>{const {R,state:g}=fleetGame;g.scrap=62;g.flag.level=6;g.flag.modules=[R.give(g,'brain',2).id];
      R.place(g,R.give(g,'cruiser',3).id,'front',1);R.fit(g,R.give(g,'shield').id,g.front[1]);R.place(g,R.give(g,'bombers',5).id,'wings',1);
      g.cards[0].level=6;R.give(g,'rail',3);R.give(g,'fighters',5);R.give(g,'ion');fleetGame.state=g}""")
    tap('#purse'); tap('.shop .raise')
    shelves(([2, 3], [0, 4]), ([6, 8], [5, 7]))
    p.screenshot(path=f'review/fleet-shop-{width}-sorted.png')
    assert p.locator('.shop .buy').first.get_attribute('aria-label') == 'Upgrade Cruiser to level 4 for 31 scrap'
    twice('.shop .buy', 450)  # The shield takes the cruiser's place, even after the usual 350 ms guard.
    assert own('scrap') == 31 and p.evaluate('fleetGame.state.cards.find(c=>c.kind==="cruiser").level') == 4
    shelves(([3], [0, 2, 4]), ([6, 8], [5, 7]))
    p.get_by_role('button', name='Upgrade Rail gun to level 4 for 31 scrap').press('Enter')
    assert own('scrap') == 0 and p.evaluate('fleetGame.state.cards.find(c=>c.kind==="rail").level') == 4
    shelves(([], [0, 2, 3, 4]), ([], [5, 6, 7, 8]))
    assert p.locator('.shop .buy:focus').get_attribute('data-i') == '6'
    p.keyboard.press('Escape')
    # Spending 10 makes the six preceding upgrades too dear. The focused card
    # moves up to the first row, which was partly behind the sticky header.
    p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh();g.scrap=40;g.cards[0].level=3;
      for(let i=0;i<5;i++)R.give(g,'destroyer',3);R.give(g,'ion');
      for(let i=0;i<24;i++)R.give(g,'shield',5);fleetGame.state=g}""")
    tap('#purse'); tap('.shop .raise')
    p.get_by_role('button', name='Upgrade Ion cannon to level 2 for 10 scrap').focus()
    p.evaluate("document.querySelector('.shop .panel').scrollTop=document.querySelector('.shop .shelf:last-child .buy').offsetTop-30")
    p.keyboard.press('Enter')
    assert own('scrap') == 30
    assert p.locator('.shop .shelf:last-child .buy:first-child:focus').evaluate("""b=>b.dataset.i==='7'&&
      b.getBoundingClientRect().top>=document.querySelector('.shop .top').getBoundingClientRect().bottom""")
    p.keyboard.press('Escape')
    p.evaluate("""()=>{const g=fleetGame.R.fresh(),add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=g.best=45;g.scrap=1108;g.seen={map:7,brain:1,cloak:1,upgrade:1,repair:1};
      g.front=[{id:add('cruiser',6),modules:[add('shield',5)]},{id:add('destroyer',5),modules:[]},null,null];g.back=[{id:add('battleship',9),modules:[]},null,null];g.wings=[null,null];
      add('shield',5);add('rail',7);add('rail',7);add('cruiser',8);add('medic',6);add('medic',6);fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(300); assert 'spend your scrap' in p.locator('#coach').inner_text(), 'the first time it says so'
    p.screenshot(path=f'review/fleet-shop-{width}-hint.png')
    n = p.locator('#command b').inner_text(); tap('#purse'); assert p.locator('#sheet.shop').is_visible() and p.locator('.shop .deals button').count() == 4; assert not lit(), lit()
    p.screenshot(path=f'review/fleet-shop-{width}.png')
    s = own('scrap'); tap('.shop .star'); assert own('scrap') == s-80 and own('extra') == 1 and p.locator('#command b').inner_text() != n and '110' in p.locator('.shop .star .due').inner_text()
    # The two rails, the medics and the shields are free. What was on board stays there.
    tap('.shop .merge'); assert p.locator('.shop .up').count() >= 3 and not lit(), lit(); p.screenshot(path=f'review/fleet-shop-{width}-merge.png')
    s = own('scrap'); tap('.shop .all'); assert own('scrap') == s and p.evaluate("(g=>g.cards.length===7&&g.cards.find(c=>c.id===g.front[0].modules[0]).level===6)(fleetGame.state)"); tap('.shop .back')
    p.keyboard.press('Escape')
    # A double tap on what is free does not buy what comes to lie there, and the button for all takes those it counted.
    p.evaluate("()=>{const g=fleetGame.state;g.kept=g.cards;const add=(k,level)=>g.cards.push({id:++g.uid,kind:k,level});g.cards=[...g.cards];add('flak',2);add('flak',2);add('swarm',4);add('swarm',1);fleetGame.state=g;fleetGame.sail()}"); tap('#purse'); tap('.shop .merge')
    s, n = own('scrap'), p.evaluate('fleetGame.state.cards.length'); twice('.shop .up:has-text("Free")'); assert own('scrap') == s and p.evaluate('fleetGame.state.cards.length') == n-1, 'one pair, for free'
    p.keyboard.press('Escape'); p.evaluate("()=>{const g=fleetGame.state;g.cards=g.kept.filter(c=>c.kind!=='destroyer'||c.id===g.front[1].id);delete g.kept;for(let i=0;i<4;i++)g.cards.push({id:++g.uid,kind:'loader',level:1});fleetGame.state=g;fleetGame.sail()}"); tap('#purse'); tap('.shop .merge')
    assert '2 free pairs' in p.locator('.shop .all').inner_text(); tap('.shop .all'); assert p.evaluate("fleetGame.state.cards.filter(c=>c.kind==='loader').map(c=>c.level).join()") == '2,2'
    p.keyboard.press('Escape'); p.evaluate("()=>{const g=fleetGame.state;g.cards=g.cards.filter(c=>c.kind!=='loader');fleetGame.state=g;fleetGame.sail()}"); tap('#purse')
    # An upgrade keeps the list where it was. One that costs too much says so.
    tap('.shop .raise'); assert not lit(), lit(); s = own('scrap'); q = '.shop .buy[data-i="3"]'; tap(q); assert own('scrap') < s and p.evaluate('fleetGame.state.cards.find(c=>c.kind==="destroyer").level') == 6 and 'refitted' in p.locator('#toast').inner_text(); p.screenshot(path=f'review/fleet-shop-{width}-raise.png')
    p.evaluate('fleetGame.state.scrap=3'); tap(q); assert own('scrap') == 3 and 'more scrap' in p.locator('#toast').inner_text(); p.evaluate('fleetGame.state.scrap=900'); tap('.shop .back')
    tap('.shop .build'); assert p.locator('.shop .make').is_disabled(); p.evaluate('fleetGame.state.scrap=0'); tap('.shop [data-kind=arc]'); assert 'gradient' not in p.locator('.shop .make').evaluate('e=>getComputedStyle(e).backgroundImage'), 'it does not shine without the scrap'; p.evaluate('fleetGame.state.scrap=900'); tap('.shop [data-kind=lance]'); assert not lit(), lit(); p.screenshot(path=f'review/fleet-shop-{width}-build.png')
    n = p.evaluate('fleetGame.state.cards.length'); tap('.shop .make'); assert p.evaluate('fleetGame.state.cards.length') == n+1 and p.evaluate('fleetGame.state.cards.at(-1).kind') == 'lance' and own('scrap') < 900
    p.keyboard.press('Escape'); assert p.locator('#sheet').is_hidden() and not (p.locator('#coach').is_visible() and 'spend' in p.locator('#coach').inner_text())
    # It is all there when the game opens again.
    p.evaluate('dispatchEvent(new Event("pagehide"))'); s = own('scrap'); p.reload(); p.wait_for_selector('.own .seat'); assert own('scrap') == s and own('extra') == 1
    # Where a card is looked at it can take in its like and go up.
    p.evaluate("()=>{const g=fleetGame.state;g.cards.push({id:++g.uid,kind:'lance',level:g.cards.find(c=>c.kind==='lance').level});g.scrap=5000;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(200)
    tap('.own [data-seat=back][data-i="0"]'); tap('.own [data-seat=back][data-i="0"]'); assert 'level 10' in p.locator('.soon').inner_text(); p.wait_for_timeout(700); p.screenshot(path=f'review/fleet-shop-{width}-ship.png')
    # A new outfit is seen at once.
    assert p.evaluate("document.querySelector('.view .vessel').dataset.refit") == '1'; tap('.acts .up'); p.wait_for_function("document.querySelector('#space').classList.contains('ready')"); assert p.evaluate("document.querySelector('.view .vessel').dataset.refit") == '2' and p.evaluate("fleetGame.theatre?.world?.ships.some(s=>s.unit.level===10&&s.refit===2)??false"); tap('#sheet .x')
    # What went into another cannot be put on board afterwards.
    p.evaluate("()=>{const g=fleetGame.state;g.cards=g.cards.filter(c=>c.kind!=='shield');for(const x of g.front)if(x)x.modules=[];const add=l=>{const c={id:++g.uid,kind:'shield',level:l};g.cards.push(c);return c.id};g.flag.modules=[];for(let i=0;i<6;i++)g.flag.modules.push(add(3));add(3);fleetGame.state=g;fleetGame.sail()}")
    tap('#hand .t-module:has-text("Shield")'); tap('.own [data-seat=flag]'); assert p.locator('#sheet.swap').is_visible(); p.locator('.swap .mod').first.dispatch_event('contextmenu')
    if not p.locator('#sheet.module').count(): p.locator('.swap .mod').first.hover(); (lambda r: (p.mouse.move(r['x']+30, r['y']+20), p.mouse.down(), p.wait_for_timeout(700), p.mouse.up()))(p.locator('.swap .mod').first.bounding_box()); p.wait_for_timeout(450)
    assert p.locator('#sheet.module').count(); tap('.fuse'); tap('#sheet .x'); assert p.locator('#sheet').is_hidden() and p.evaluate("(g=>g.flag.modules.every(id=>g.cards.some(c=>c.id===id)))(fleetGame.state)")

    p.evaluate("""()=>{const g=fleetGame.state;g.gifts={level:9,at:44,kind:'fight',won:44,picks:[['cruiser','destroyer','fighters'],['rail','ion','shield']]};fleetGame.state=g;localStorage.setItem('armada-fleet-1',JSON.stringify(g))}"""); p.reload()
    p.wait_for_selector('#result.gifts .card.big'); p.wait_for_timeout(400); s = own('scrap'); was = p.locator('.three').inner_text(); p.screenshot(path=f'review/fleet-shop-{width}-cards.png'); tap('.redraw')
    assert own('scrap') < s and p.locator('.three').inner_text() != was and p.locator('.three .card').count() == 3; q = own('scrap'); tap('.redraw'); assert q-own('scrap') == 2*(s-q), 'twice as dear'
    r = p.locator('.redraw').bounding_box(); assert r['y']+r['height'] <= height and r['height'] >= 44, r


ADMIRAL = """()=>{const g=fleetGame.state;Object.assign(g,{cards:[],uid:0,battle:51,best:51,xp:3000,scrap:737,extra:9,front:[null,null,null,null],back:[null,null,null],wings:[null,null],map:undefined});
  delete g.map;delete g.gifts;delete g.was;delete g.redo;g.seen={map:2,hold:true,cloak:true,brain:true,shop:true,upgrade:true,repair:true};
  const add=(kind,level,x={})=>{const c={id:++g.uid,kind,level,...x};g.cards.push(c);return c.id},ship=(kind,level,mods=[],x)=>({id:add(kind,level,x),modules:mods.map(m=>add(...m))}),hurt={hurt:.25,fix:23};
  g.flag={level:5,modules:[['armour',5],['driver',8],['cloak',7],['driver',8]].map(m=>add(...m))};
  g.front=[ship('battleship',7,[['brain',2],['armour',7],['cloak',7]]),ship('battleship',10,[['arc',8],['rail',8],['swarm',8]]),ship('battleship',11,[['shield',10],['prism',8],['swarm',8]]),ship('battleship',9,[['hangar',8],['torpedo',8],['prism',8]],hurt)];
  g.back=[ship('battleship',8,[['brain',2],['loader',8],['driver',8]],hurt),ship('medic',11,[['repair',8]]),ship('battleship',8,[['loader',8],['brain',2],['driver',8]])];
  g.wings=[ship('bombers',9),ship('fighters',6)];add('fighters',10);fleetGame.state=g;fleetGame.to('elite',1,LEVEL)}"""


FAIR = {}


def fair(width, height, b, errors, way='workers'):
    """Better fighters do not cost a chance, the same fleet always shows the same one, and the page says why they did not help."""
    small = width < 600 or height < 500
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    if way == 'alone': p.route('**/odds-*.js*', lambda r: r.abort())
    p.goto(URL); p.wait_for_selector('#coach:not([hidden])')
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    numbers = []

    def odds():
        p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')", timeout=60000); p.wait_for_timeout(500)
        return int(p.locator('.meter b').text_content()[:-1])
    title = lambda: p.locator('#title').text_content()
    level = lambda: p.evaluate("(g=>g.cards.find(c=>c.id===g.wings[1].id).level)(fleetGame.state)")
    for foe in (12.08, 12.09, 12.2, 13):
        p.evaluate(ADMIRAL.replace('LEVEL', str(foe))); worse = odds(); assert level() == 6
        assert p.locator('#foe').text_content() == 'Ash widow II'
        tap('#hand .t-wing'); tap('.own [data-seat=wings][data-i="1"]'); better = odds(); assert level() == 10
        assert better >= worse, (width, foe, worse, better)
        if better == worse:
            assert title().startswith('Flak downs your fighters in '), (width, foe, title())
            p.screenshot(path=f'review/fleet-fair-{width}.png')
            box = p.evaluate("(e=>[e.scrollHeight,e.clientHeight])(document.querySelector('#title'))"); assert box[0] <= box[1]+1, box
        for want, at in ((worse, 6), (better, 10)): tap('#undo'); assert (odds(), level()) == (want, at), (width, foe, want, at)
        numbers.append((worse, better)); print(width, way, foe, worse, better, title())
    # With and without workers, on every screen.
    assert FAIR.setdefault('all', numbers) == numbers, (FAIR, numbers)
    if way == 'alone': return p.close()
    # The wing itself and the sheet behind the chance say it as well.
    details(tap, '.own [data-seat=wings][data-i="1"]'); p.wait_for_selector('#sheet .end .rival'); assert 'shoots them down' in p.locator('#sheet .end').text_content()
    p.wait_for_timeout(600); p.screenshot(path=f'review/fleet-fair-{width}-wing.png'); was = p.locator('.meter b').text_content()
    tap('#sheet .acts .up'); p.wait_for_selector('#sheet .end .rival', timeout=60000); assert level() == 11
    tap('#sheet .x'); assert odds() >= int(was[:-1]); p.wait_for_timeout(300)
    # The sheet behind the chance may be open while the battles are fought.
    note = lambda: [t for t in p.locator('#sheet .rival.bad em').all_text_contents() if t.endswith(' s')]
    tap('#undo'); tap('#line'); p.wait_for_selector('#sheet .rival')
    early = p.evaluate("[document.querySelector('.meter').classList.contains('counting'),[...document.querySelectorAll('#sheet .rival.bad em')].some(e=>e.textContent.endsWith(' s'))]"); assert early != [True, True], 'the times of another fleet'
    odds(); assert note()
    assert any(t.endswith(' s') for t in p.locator('#sheet .rival.bad em').all_text_contents()); p.locator('#sheet .rival.bad').last.scroll_into_view_if_needed()
    p.wait_for_timeout(400); p.screenshot(path=f'review/fleet-fair-{width}-why.png'); p.close()


def run(part):
    errors = []
    with sync_playwright() as pw:
        b = launch(pw); part(b, errors); b.close()
    assert not errors, errors


if __name__ == '__main__':
    Path('review').mkdir(exist_ok=True)
    phone_, desk_ = (390, 844), (1440, 900)
    parts = dict(first=[first], fair=[partial(fair, *size) for size in (phone_, (360, 640), (844, 390), desk_)]+[partial(fair, *phone_, way='alone')], undo=[partial(undo, *size) for size in (phone_, (360, 640), desk_)], app=[partial(app, *size) for size in (phone_, desk_)],
                 loadouts=[partial(loadouts, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 codex=[partial(codex, *size) for size in (phone_, (360, 640), desk_)],
                 records=[partial(records, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 ships=[partial(ships, *size) for size in (phone_, desk_)], replay=[partial(replay, *size) for size in (phone_, (844, 390), desk_)], fly=[desk, phone],
                 report=[partial(report, *size) for size in (phone_, desk_)],
                 follow=[partial(follow, *size) for size in (phone_, (844, 390), desk_)], swap=[partial(swap, *size) for size in (phone_, (360, 640), (844, 390), desk_)], brain=[partial(brain, *size) for size in (phone_, (844, 390), desk_)],
                 hand=[partial(hand, *size) for size in (phone_, (360, 640), (844, 390), desk_)], cloak=[partial(cloak, *size) for size in (phone_, (844, 390), desk_)],
                 shop=[partial(shop, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 second=[partial(second, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 wings=[partial(wings, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 module=[partial(module, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 ahead=[partial(ahead, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 journey=[partial(journey, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 atlas=[partial(atlas, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 pages=[partial(pages, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 dock=[partial(dock, *phone_, 'worker'), partial(dock, 844, 390, 'worker'), partial(dock, *desk_, 'worker'), partial(dock, *phone_, 'alone'), partial(dock, *phone_, 'still'), partial(dock, *phone_, 'flaky'), partial(dock, *phone_, 'blocked'), partial(dock, *desk_, 'blocked')],
                 sky=[partial(sky, *phone_, 'live'), partial(sky, *desk_, 'live'), partial(sky, *phone_, 'still')],
                 music=[partial(music, *size) for size in (phone_, (360, 640), desk_)])
    chosen = sys.argv[2:] or list(parts)
    with ThreadPoolExecutor(4) as ex: list(ex.map(run, [f for name in chosen for part, _, width in [name.partition(':')] for f in parts[part] if not width or f.args[0] == int(width)]))
    print(', '.join(chosen), 'passed on desktop and phone.')

"""Pause and fly in a battle of Armada Fleet, with mouse and keys and with fingers.
   python tools/fleet_check.py [address of the game] [title count first daily tree point combos admirals deck chance fair undo app codex records backup erase history ships replay report fly follow swap brain hand shop cloak wings module ahead journey chase lens edges stuck atlas pages dock sky music]
   Without names everything runs. The parts do not depend on each other. follow:390 runs it in that width only.
   BROWSERS=1 runs one browser at a time (four without it)."""
import json, math
from capture import launch, sync_playwright
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path
from time import monotonic, time as now_
import os, re, sys

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/fleet/'
# Straight into the game. The title that an ordinary visit begins with is a part of its own.
GAME = URL+'?play'
PROBE = """()=>{const s=fleetGame.theatre,e=s.eye;return {t:s.t,paused:s.paused,free:s.free,mode:s.mode,
p:e.position.toArray(),d:e.getWorldDirection(e.position.clone()).toArray(),ship:s.pilot.ship?.id??null}}"""


def begin(p):
    p.goto(GAME)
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


def reach(q, mid=False, low=70, high=52):
    """On a low screen a ship of the deck can lie behind the button at the bottom. Whoever wants it scrolls, just as far as it takes."""
    q.evaluate("""(e,[mid,low,high])=>{const l=e.closest('#build .scroll');if(!l||!e.closest('.tile'))return;const box=q=>document.querySelector(q).getBoundingClientRect(),r=e.getBoundingClientRect(),b=l.getBoundingClientRect(),y=r.top+(mid?r.height/2:Math.min(24,r.height/2));
      const bottom=Math.min(b.bottom,box('#build .next').top>b.top+80?box('#build .next').top:b.bottom)-low,top=b.top+high;
      l.scrollTop+=y>bottom?y-bottom:y<top?y-top:0}""", [mid, low, high])


def busy(p, q, kind, after, ms):
    """The page is too busy to listen for a while, from a moment after q is pressed: a slow phone."""
    p.locator(q).first.evaluate("(e,[kind,after,ms])=>e.addEventListener(kind,()=>setTimeout(()=>{const t=performance.now();while(performance.now()-t<ms);},after),{once:true,capture:true})", [kind, after, ms])


def batch(p, q, a, pts):
    """A finger goes down at a, and the page hears of the rest in one movement: pts are (x, y, ms after it went down). Up at the last one. Says whether something was carried until then."""
    return p.evaluate("""([q,a,pts])=>{const el=document.querySelector(q),t=performance.now(),at=(k,x,y,ms)=>{const e=new PointerEvent(k,{bubbles:true,cancelable:true,composed:true,pointerId:77,pointerType:'touch',isPrimary:true,button:k==='pointermove'?-1:0,clientX:a[0]+x,clientY:a[1]+y});Object.defineProperty(e,'timeStamp',{value:t+ms});return e;};
      el.dispatchEvent(at('pointerdown',0,0,0));const l=pts.map(p=>at('pointermove',...p)),e=at('pointermove',...pts.at(-1));Object.defineProperty(e,'getCoalescedEvents',{value:()=>l});el.dispatchEvent(e);const on=document.querySelector('#fleet').matches('.hauling,.carrying');el.dispatchEvent(at('pointerup',...pts.at(-1)));return on;}""", [q, list(a), [list(k) for k in pts]])


def stroke(p, a, b, wait, stall=900, up=True):
    """A finger goes down at a, rests there for wait seconds and goes to b, all while the page is too busy to hear of it. When it did what is what
    the events say, and nobody waits for an answer, so the browser hands them over in one, as on a slow phone. Without up it stays down; call what comes back.
    With no stall it is a stroke like any other, only never slower than it says."""
    cdp = p.context.new_cdp_session(p); t = now_(); sent = []
    def send(kind, at, d): sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': at[0], 'y': at[1], 'id': 1}] if at else [], 'timestamp': t+d}, 60000)))
    p.evaluate("ms=>{window.stalled=0;addEventListener('pointerdown',()=>setTimeout(()=>{const t=performance.now();while(performance.now()-t<ms);window.stalled=1;},30),{once:true,capture:true})}", stall)
    send('touchStart', a, 0)
    if stall: p.wait_for_timeout(150)
    for k in range(1, 9): send('touchMove', (a[0]+(b[0]-a[0])*k/8, a[1]+(b[1]-a[1])*k/8), wait+k*.016); p.wait_for_timeout(8)
    def rest():
        while not all(x.done() for x in sent): p.wait_for_timeout(20)
        for x in sent: x.result()
    def let(): send('touchEnd', None, wait+.15); rest(); cdp.detach()
    if up: let()
    else: rest()
    p.wait_for_function('window.stalled'); return let


def skips(p, act):
    """The shuffle is over because of what was done now, and not by itself: that takes seconds more. The page measures."""
    p.evaluate("""()=>{const w=window.skipped={},note=e=>{w.at??=e.timeStamp;};for(const k of ['click','keydown'])addEventListener(k,note,{once:true,capture:true});
      const look=()=>{const e=document.querySelector('.shuffling');if(e?.matches('.lands'))w.lands??=performance.now();if(e)requestAnimationFrame(look);else w.gone=performance.now();};look();}""")
    assert p.locator('.shuffling:not(.lands)').count() == 1, 'there is nothing to skip'
    act(); dealt(p); p.wait_for_function('window.skipped.gone'); t = p.evaluate('window.skipped'); # By itself it lays the hand down first, two seconds after it was there.
    assert 0 <= t['gone']-t['at'] < 2300 and 0 <= t.get('lands', t['at'])-t['at'] < 1000, ('it ended by itself', t); return t


def lifted(p):
    """What is dragged hangs under the finger. A busy page says so a little later."""
    p.wait_for_selector('.hauling,.carrying', state='attached')


def landed(p):
    """It was let go, and its picture has come to rest."""
    p.wait_for_function("!document.querySelector('.hauling,.carrying,.ghost,.aloft')")


def repeat(p, small, x, y, n=2, gap=110):
    """Taps on the same spot, gap ms apart. Each says itself when it was made, so that a busy computer does not make them slower."""
    cdp = p.context.new_cdp_session(p); t = now_()
    for i in range(n):
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y, 'id': 1}], 'timestamp': t+i*gap/1000}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [], 'timestamp': t+i*gap/1000+.02})
        else: [cdp.send('Input.dispatchMouseEvent', {'type': k, 'x': x, 'y': y, 'button': 'left', 'clickCount': 1, 'timestamp': t+i*gap/1000+d}) for k, d in (('mousePressed', 0), ('mouseReleased', .02))]
        p.wait_for_timeout(gap)
    cdp.detach()


def dealt(p):
    """The deck was shuffled, and the hand lies on the page that came."""
    p.wait_for_selector('.shuffling', state='detached'); p.wait_for_timeout(150)


def settle(p):
    """Past the ships that fell: rebuild what the scrap is enough for and let the rest go."""
    for _ in range(8):
        if not p.locator('#result.losses:not([hidden])').count(): return
        p.wait_for_timeout(700)
        p.evaluate("(document.querySelector('#result .rebuild:not(.poor)')??document.querySelector('#result .leave')).click()"); p.wait_for_timeout(400)


def again(p):
    """Opens the game again, as a player who has chosen a target."""
    if not p.evaluate('!!(fleetGame.state.gifts||fleetGame.state.spent)'): p.evaluate('fleetGame.sail()')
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


def build(p):
    """The open deck, as after a battle, but with the hand and the board as they are. board() closes it again."""
    p.evaluate('fleetGame.state.spent=true;fleetGame.build()'); p.wait_for_timeout(450)


def board(p): p.evaluate('delete fleetGame.state.spent;fleetGame.home()'); p.wait_for_timeout(100)


def rack(p, modules=True):
    """From the ships of the deck to its modules, or back. Both are the page of the deck."""
    p.evaluate("n=>document.querySelector(`#pages [data-p=\"${n}\"]`).click()", 3 if modules else 0); p.wait_for_function("n=>document.querySelector('#build .scroll').dataset.rack===String(n===3)&&!document.querySelector('#fleet').matches('.sliding')&&document.querySelectorAll('#build .scroll').length===1", arg=3 if modules else 0); p.wait_for_timeout(120)


def chip(p, kind, n=0):
    """The card of a module, in its row over the hand."""
    return f'#kit [data-kit="{p.evaluate("([k,n])=>fleetGame.state.kit.filter(id=>fleetGame.R.card(fleetGame.state,id).kind===k)[n]", [kind, n])}"]'


def fit(p, tap, kind, on):
    """Puts a module card on a ship of the board: on is its number, 0 the flagship."""
    q = chip(p, kind); p.locator(q).evaluate("e=>e.scrollIntoView({block:'nearest',inline:'nearest'})"); tap(q); p.wait_for_timeout(120)
    tap('.own .seat[data-seat=flag]' if not on else f'.own .seat[data-card="{on}"]'); p.wait_for_timeout(120)


def game_card(p, kind): return p.evaluate('k=>fleetGame.state.cards.find(c=>c.kind===k).id', kind)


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
    p.locator('.next').click(); p.locator('#result .card').first.click(); p.wait_for_timeout(700)
    # The first battle gives a ship and no module.
    if p.locator('#result .card').first.is_visible(): p.locator('#result .card').first.click(); p.wait_for_timeout(700)
    if p.locator('#build').is_visible(): p.locator('#build .next').click(); dealt(p)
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
        p.goto(GAME); p.wait_for_selector('#coach:not([hidden])')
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
        tap('#hand .card'); said(coach='', toast='', **shut)
        tap('.own [data-seat=flag]'); said(**shut); p.wait_for_timeout(100)
        if not p.locator('.own.choosing').count(): tap('#hand .card')
        # Attack with the card in hand puts it down and points at it again.
        tap('#go'); said(coach='Tap your first ship', toast='', **shut)
        tap('#hand .card'); tap('#hand .card'); chance = lambda: (p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')&&/^[0-9]+%$/.test(document.querySelector('.meter b').textContent)"), int(p.locator('.meter b').text_content()[:-1]))[1]
        one = chance(); assert 20 <= one <= 50, (width, 'the first ship alone', one)
        # There is command left, so the next ship is what glows.
        p.wait_for_timeout(2900); said(wait=False, aria='false', coach='Tap a ship', toast='')
        # What a sheet said is over when it closes.
        details(tap, '.own .ship[data-seat=front]'); assert p.locator('#sheet .up,#sheet .toDeck').count() == 0, 'no deck page before the first battle'
        p.locator('#sheet .move').click(); said(coach='', toast=''); tap('.own .ship[data-seat=front]')
        # Taken off again, there is nothing to attack with.
        details(tap, '.own .ship[data-seat=front]'); p.locator('#sheet button', has_text='Take off').click(); said(coach='Tap your first ship', **shut)
        # Every ship that joins them shows in the chance.
        climb = [0]
        for _ in range(3): tap('#hand .card:not(.dear)'); tap('#hand .card.held'); p.wait_for_timeout(200); climb.append(chance())
        assert all(y >= x+4 for x, y in zip(climb, climb[1:])) and climb[-1] >= 90, (width, climb)
        p.wait_for_timeout(2900); said(coach='Ready. Attack!', toast=''); p.screenshot(path=f'review/fleet-first-{width}-ready.png')
        # A lone wing hardly has a chance. The first battle is won all the same, and what it cost is mended.
        kept = p.evaluate("()=>JSON.stringify(fleetGame.state)"); p.evaluate("()=>{const {R,state:g}=fleetGame;R.clearBoard(g);R.place(g,g.cards.find(c=>c.kind==='fighters').id,'wings',0);fleetGame.state=g}"); assert chance() < 10, width
        film = "()=>{const r=fleetGame.live?.record;return r&&[r.seed,r.t,r.winner,Math.round(r.sides[0][0].hp),r.units.filter(u=>u.hp<=0).length]}"
        tap('#go'); p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>1', timeout=60000); was = p.evaluate(film); assert was[2] == 0, (width, was)
        # Loaded again in the middle of it, it is the same battle.
        p.reload(); p.wait_for_function('window.fleetGame?.live&&fleetGame.theatre.t>1', timeout=60000); assert p.evaluate(film) == was, (width, was, p.evaluate(film))
        p.wait_for_selector('#skip:not([hidden])', timeout=60000); p.wait_for_timeout(1500)
        # Now and then nobody is hurt, and then there is nothing to mend.
        hurt = p.evaluate("()=>{const {R,state}=fleetGame,g=structuredClone(state);return R.fallen(g,fleetGame.live.record.units).free}")
        tap('#skip'); p.wait_for_selector('#result.won', timeout=60000); text = p.locator('#result').inner_text(); assert ('mended for free' in text) == hurt and 'damaged' not in text and 'Fell in battle' not in text, (width, text); p.wait_for_timeout(700); p.screenshot(path=f'review/fleet-first-{width}-won.png')
        now = p.evaluate("()=>{const g=fleetGame.state;return [g.cards.filter(c=>c.down||c.hurt).length,g.flag.hurt??0,g.battle]}"); assert now == [0, 0, 1], (width, now)
        # The same game again, from before it.
        p.add_init_script("(()=>{const k=sessionStorage.k;if(k){localStorage.setItem('armada-fleet-deck-1',k);delete sessionStorage.k}})()"); p.evaluate("k=>{sessionStorage.k=k}", kept); p.reload(); p.wait_for_function('window.fleetGame?.theatre'); p.wait_for_timeout(600)
        p.evaluate('()=>{const {R,state:g}=fleetGame;R.clearBoard(g);fleetGame.state=g}')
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
    p.goto(GAME); p.wait_for_selector('#coach:not([hidden])')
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
    assert 'Protection 1440 ' in a['bars'] and 'Protection 1150 ' in c['bars'], (a, c)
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
    # A tap on a ship and one on an empty place move it as well.
    change(lambda: (tap('.own [data-seat=front][data-i="1"]'), p.wait_for_timeout(500), tap('.own [data-seat=front][data-i="3"]')))
    # A module card, too, on the flagship and on another ship.
    change(lambda: fit(p, tap, 'rail', 0)); change(lambda: fit(p, tap, 'rail', p.evaluate("fleetGame.R.all(fleetGame.state).at(-1).id")))
    change(lambda: (details(tap, '.own [data-seat=front][data-i="1"]'), tap('#sheet .acts .off')))
    # What is bought in between stays. A picked card is put down.
    details(tap, '.own [data-seat=flag]'); assert p.locator('#sheet .up').count() == 0; tap('#sheet .x'); build(p); tap('#build .tile .card[data-id="0"]'); p.wait_for_timeout(300); tap('#sheet .acts .up'); tap('#sheet .x'); board(p); tap('#hand .card'); tap('#undo'); look()
    assert p.evaluate('fleetGame.state.flag.level') == 2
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
    p.goto(GAME); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(kind,level=2)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
      g.battle=8;g.best=12;g.scrap=77;g.front=[null,{id:add('cruiser'),modules:[add('shield')]},{id:add('cruiser'),modules:[]},null];add('rail');delete g.foe;fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(400); assert p.locator('.links').count() == 0, 'a clean board'
    p.locator('.own [data-seat=front][data-i="1"]').click(); assert p.locator('.own .links path').count() and p.locator('#sheet').is_hidden() and p.locator('.looked').count() == 1; p.screenshot(path=f'review/fleet-links-{width}.png')
    p.locator('.own [data-seat=front][data-i="1"]').click(); p.locator('#sheet .x').click(); assert p.locator('.looked').count() == 0 and p.locator('.links').count() == 0
    # Everything is there without a connection, the fleet too.
    p.wait_for_function('navigator.serviceWorker.ready.then(()=>true)', timeout=60000); c.set_offline(True); again(p); p.wait_for_selector('.own .ship')
    assert p.evaluate('[fleetGame.state.battle,fleetGame.state.scrap,fleetGame.state.cards.length]') == [8, 77, 14]
    assert p.evaluate("fetch('art/m-arc.webp').then(r=>r.ok)"); p.evaluate("fleetGame.to('fight',1,.2)"); battle(p); p.screenshot(path=f'review/fleet-offline-{width}.png'); p.locator('#skip').click()
    p.wait_for_selector('#result:not([hidden])', timeout=60000); c.set_offline(False); again(p); p.wait_for_function('window.fleetGame'); p.evaluate("()=>{const g=fleetGame.state;for(const c of g.cards)delete c.down;g.gifts=null;delete g.over;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_selector('.own .ship')
    # A new game asks first.
    p.locator('#menu').click(); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-menu-{width}.png'); p.locator('.again').click(); p.wait_for_timeout(200)
    p.screenshot(path=f'review/fleet-again-{width}.png'); p.locator('.keep').click(); assert p.evaluate('fleetGame.state.cards.length') >= 5
    p.locator('#menu').click(); p.wait_for_timeout(300); r = p.locator('.again').bounding_box()
    p.mouse.dblclick(r['x']+r['width']*.75, r['y']+r['height']/2, delay=40); p.wait_for_timeout(200); assert p.evaluate('fleetGame.state.cards.length') >= 5, 'a double tap is no yes'
    p.locator('#sheet .over').click(); p.wait_for_selector('#coach:not([hidden])')
    for _ in range(2):
        assert p.evaluate('[fleetGame.state.battle,fleetGame.state.best,fleetGame.state.scrap,fleetGame.state.cards.length]') == [0, 0, 0, 10]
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
    p.goto(GAME); p.wait_for_selector('#menu')
    p.evaluate("""()=>{const {state:g,R}=fleetGame;g.flag.level=3;g.xp=850;
      const cruiser=R.give(g,'cruiser',6);cruiser.hurt=.5;cruiser.fix=9;R.place(g,cruiser.id,'front',1);
      R.fit(g,R.give(g,'shield',4).id,g.front[1]);R.give(g,'shield',2);R.give(g,'cruiser',1);
      fleetGame.state=g}""")
    assert p.locator('#go[aria-disabled=false]').text_content() == 'Attack'
    tap('#menu'); tap('#sheet .guide')
    p.wait_for_function("document.querySelectorAll('.codex .vessel[data-on]').length>=8", timeout=60000)
    state = lambda: p.evaluate('JSON.stringify(fleetGame.state)')
    start = state()
    assert p.locator('.codex h3').all_text_contents() == ['Ships & wings', 'Modules', 'Doctrines', 'Admirals', 'Bosses', 'Fleet lights']
    assert p.locator('.codex .glyph').count() == 32
    entries = p.locator('.codex [data-kind].card').evaluate_all("""list=>list.map(b=>[b.dataset.kind,b.querySelector('.name').textContent,
        b.querySelector('.owned')?.textContent,b.querySelector('.rarity').textContent])""")
    assert len(entries) == len(set(k for k, *_ in entries)) == 40
    assert {k: badge for k, _, badge, _ in entries if badge} == {'flagship':'L3', 'destroyer':'L1', 'cruiser':'L6', 'fighters':'L1', 'shield':'L4'}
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
        locked = rarity == 'Tech tree' or rarity.startswith('Beat')
        if rarity == 'Tech tree': level = 'Tech tree to find it'; rarity = 'Uncommon'
        elif rarity.startswith('Beat'): level = rarity+' to find it'; rarity = {'carrier':'Uncommon', 'plating':'Uncommon', 'vortex':'Rare', 'shard':'Rare'}[kind]
        else: level = 'Level '+(badge[1:] if badge else '1')
        assert (p.locator('.crown .frame').inner_text() if p.locator('.crown .frame').count() else 'Unique', p.locator('.crown small').text_content()) == (rarity, level)
        assert p.locator('#sheet button:not(.frame):not(.boost)').count() == 1 and p.locator('#sheet .back:focus').count()
        assert p.locator('#sheet .when').text_content()
        assert p.locator('.about').evaluate('e=>e.scrollHeight<=e.clientHeight+1 && e.scrollWidth<=e.clientWidth+1'), (width, kind)
        if i < 8:
            stats = p.locator('.specs dd').all_text_contents()
            assert len(stats) >= 4 and p.locator('.role').text_content()
            if kind == 'cruiser': assert stats == ['850','26','2','2'], stats
            if kind == 'flagship': assert stats[-1] == '3'
            if kind == 'medic': assert stats[1:] == ['0','2','1','20']
        else:
            assert p.locator('.rungs .now small').text_content() == ('Level 1' if locked else level)
            assert p.locator('.does').text_content() and p.locator('.over3d').is_visible()
        if kind in ('cruiser','bombers','shield','gravity'):
            p.wait_for_timeout(900); p.screenshot(path=f'review/fleet-codex-{width}-{kind}.png')
        if i % 2: p.keyboard.press('Escape')
        else: tap('#sheet .back')
        assert p.locator(q+':focus').count() and p.locator('#space').is_hidden(), (width, kind, 'back')
        assert abs(scroll()-y) <= 1, (width, kind, y, scroll())
    assert start == state(), 'browsing changes neither the fleet nor tutorial progress'
    # The lights that are not found yet say what it takes, and change nothing.
    for _ in range(p.locator('.lamps button').count()):
        p.keyboard.press('Tab'); assert p.locator('.lamps button:focus').count()
    p.keyboard.press('Enter'); p.wait_for_function("document.querySelector('#toast').textContent.includes('Win the war on Danger 10')", timeout=5000); assert start == state()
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
    p.wait_for_timeout(500); tap('.codex .card[data-kind=cruiser]'); twice('.crown .back', .85)
    assert p.locator('.codex .card[data-kind=cruiser]:focus').count()
    twice('.codex .back'); assert p.locator('.menu .guide:focus').count()
    tap('#sheet .guide'); twice('.codex .x')
    assert p.locator('#sheet').is_hidden() and p.locator('#menu:focus').count(), (width, p.locator('#sheet').is_hidden(), p.evaluate('document.activeElement.outerHTML.slice(0,200)'))
    # A tap outside can land on scrap above the panel, or Attack below on a tablet.
    # On a wide screen the page is as high as the screen, and only its sides are free.
    for q in (['#purse'] if small else ['left','right']):
        p.wait_for_timeout(700); tap('#menu'); tap('#sheet .guide'); p.wait_for_timeout(500)
        if small: r = p.locator(q).bounding_box(); p.touchscreen.tap(r['x']+r['width']/2, r['y']+r['height']*.25)
        else: p.touchscreen.tap(90 if q == 'left' else width-90, height/2)
        p.wait_for_timeout(300)
        assert p.locator('#sheet').is_hidden() and p.locator('#jump').is_hidden(), (width, q)
        assert p.evaluate('!fleetGame.live && !document.querySelector("#yard").inert'), (width, q)
    p.close()


def history(width, height, b, errors):
    """Both real endings, a reload and a new war, then a full history mixed with Daily."""
    small = min(width, height) < 600
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small)
    p = cx.new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    def tap(q):
        (p.tap if small else p.click)(q)
        p.wait_for_timeout(700)
    def ready(): p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    def records():
        tap('#menu'); tap('.menu .log')
        p.locator('.records h3', has_text='Recent wars').evaluate("e=>e.scrollIntoView({block:'start'})")
    def finish(won):
        battle(p); p.evaluate('fleetGame.skip()')
        p.wait_for_selector('#result.over .next:not([disabled])', timeout=60000)
        before = p.evaluate('fleetGame.state.records.history')
        assert len(before) == (1 if won else 2) and before[0]['won'] == won, before
        p.reload(); ready(); p.wait_for_selector('#result.over .next:not([disabled])')
        assert p.evaluate('fleetGame.state.records.history') == before
        tap('#result .next'); tap('#sheet.setup .over:not([disabled])')
        assert p.evaluate('fleetGame.state.records.history') == before
        records()
        assert p.locator('.recent-wars strong').all_text_contents() == (['Victory'] if won else ['Defeat', 'Victory'])
        p.keyboard.press('Escape'); p.keyboard.press('Escape')
    p.goto(GAME); ready(); records()
    assert p.locator('.records .no-wars').text_content() == 'No finished wars yet'
    p.keyboard.press('Escape'); p.keyboard.press('Escape')
    p.evaluate(JOURNEY, [27, 1300, 30]); p.evaluate("()=>{fleetGame.state.run={fights:25,wins:21,kills:60};fleetGame.to('boss',0,.2)}")
    finish(True)
    p.evaluate("""()=>{const g=fleetGame.state;g.battle=g.best=9;g.maps=1;g.run={fights:9,wins:8,kills:19};
      delete g.map;fleetGame.state=g;fleetGame.to('fight',1,60)}""")
    finish(False)
    p.evaluate("""()=>{const {state:g,R}=fleetGame, [loss,win]=g.records.history, at=Date.now();
      g.records.history=[null,{...loss,rank:99},...Array.from({length:13},(_,i)=>({
        ...(i%3?loss:win),admiral:['shadow','iron','deck','home'][i%4],danger:10-i%11,at:at-86400000*i,rank:i===3?5:9,...(i===3?{won:false,reached:20,kills:112,bosses:2}:{}),
        style:[{kind:'blueprint',key:'wall'},{kind:'synergy',key:'pack'},{kind:'card',key:'battleship'}][i%3]}))];
      fleetGame.state=g;
      const day=R.fresh({daily:'2026-12-29'});day.run={fights:12,wins:10,kills:32,score:{battleship:300}};day.maps=2;
      R.end(day,16,'Raiders',50);day.records.history[0].at=at-4000;
      localStorage.setItem('armada-fleet-daily-1',JSON.stringify({v:1,on:false,game:day,days:{}}))}""")
    p.reload(); ready(); records()
    rows = p.locator('.recent-wars li')
    assert p.locator('.recent-wars li:visible').count() == 3
    more = p.locator('.more-wars')
    assert more.text_content() == 'Show all 12'
    p.screenshot(path=f'review/fleet-recent-{width}.png')
    tap('.more-wars')
    assert p.locator('.recent-wars li:visible').count() == 12 and more.get_attribute('aria-expanded') == 'true'
    assert rows.count() == 12 and 'Nyx' in rows.first.text_content() and 'Danger 10' in rows.first.text_content()
    assert 'Shield wall blueprint' in rows.first.text_content() and 'The Devourer' in rows.first.text_content()
    assert 'Daily' in rows.nth(1).text_content() and '29 Dec 2026' in rows.nth(1).text_content() and 'Danger' not in rows.nth(1).text_content()
    assert 'Act 3' in rows.nth(1).text_content() and 'Battleship guns' in rows.nth(1).text_content()
    assert 'Wolf pack' in rows.nth(2).text_content() and 'Act 2' in rows.nth(2).text_content()
    overflow = p.evaluate("""()=>[...document.querySelectorAll('.records .pages,.recent-wars,.recent-wars *')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.outerHTML.slice(0,100))""")
    assert not overflow, (width, overflow)
    assert not p.evaluate(HIDDEN, ".records .back,.records .x,.recent-wars li:first-child .war-tally")
    p.screenshot(path=f'review/fleet-history-{width}.png')
    rows.last.scroll_into_view_if_needed()
    assert not p.evaluate(HIDDEN, '.recent-wars li:last-child .war-tally')
    more.focus(); p.keyboard.press('Enter')
    assert p.locator('.recent-wars li:visible').count() == 3 and more.get_attribute('aria-expanded') == 'false'
    cx.close()


def records(width, height, b, errors):
    """Career log and records: fresh save, played campaign, keyboard, double-tap and backdrop guards."""
    small = width < 600
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=True, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    tap = lambda q: p.locator(q).tap() if small else p.locator(q).click()
    p.goto(GAME); p.wait_for_selector('#menu')
    state = lambda: p.evaluate('JSON.stringify(fleetGame.state)')

    # 1. Fresh save: Records sits right below Codex and shows dashes cleanly.
    tap('#menu')
    order = p.locator('.menu button.line b').all_text_contents()
    assert order.index('Records') > order.index('Codex'), order
    assert p.locator('.menu .log em').text_content() == 'Rank & stats'
    tap('#sheet .log')
    p.wait_for_selector('#sheet.records .ladder')
    p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
    start = state()
    assert p.locator('.records .ladder li').count() == 10
    assert p.locator('.records .ladder li[aria-current=step] b').text_content() == 'Ensign'
    assert p.locator('.records .ladder .slot-tag').count() == 3
    slot_ranks = p.locator('.records .ladder li:has(.slot-tag) b').all_text_contents()
    assert slot_ranks == ['Commander', 'Captain', 'Vice Admiral'], slot_ranks
    assert p.locator('.records .stat-grid dd b').all_text_contents() == ['—'] * 9
    assert p.locator('.records .sec-name').text_content() == p.evaluate('({0:"The Shallows",1:"Ember Gate",6:"Amber Drift"})[fleetGame.state.route[0]]')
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
    for q in ('.save-out', '.save-copy', '.save-in', '.records .back', '.records .x'): p.keyboard.press('Tab'); assert p.locator(q+':focus').count(), (width, q)
    p.keyboard.press('Escape'); assert p.locator('.menu .log:focus').count()
    p.keyboard.press('Escape'); assert p.locator('#menu:focus').count()

    # 2. Populated campaign state with played battles and sector breakdown.
    p.evaluate("""()=>{const {state:g,R}=fleetGame;
      g.battle=11;g.best=11;g.maps=1;g.route=[0,2,4,5];g.xp=2950;g.scrap=120;
      const cruiser=R.give(g,'cruiser',5);R.place(g,cruiser.id,'front',1);
      R.fit(g,R.give(g,'lance',4).id,g.front[1]);
      R.place(g,R.give(g,'bombers',3).id,'wings',0);
      g.records={fights:14,wins:11,kills:38,streak:4,run:6,fast:16.4,hit:485,games:2,far:15};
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
        'games': '3Best: Act 3, step 2 of 7', 'battles': '14', 'victories': '1179% win rate', 'ships-destroyed': '38', 'bosses-beaten': '2',
        'win-streak': '4', 'best-streak': '6', 'fastest-win': '16.4 s', 'hardest-hit': '485'
    }, stats
    assert p.locator('.records .sec-name').text_content() == 'Jade Reach'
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
    p.goto(GAME); p.wait_for_selector('.own .seat')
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
    n = p.evaluate('fleetGame.state.front[1].id'); build(p); tap(f'#build .tile .card[data-id="{n}"]'); ready(); tap('#sheet .acts .up'); p.wait_for_timeout(100); assert p.evaluate("document.querySelector('#space').classList.contains('ready')&&!!fleetGame.theatre.world")
    out = p.evaluate("[...document.querySelectorAll('.about .acts button,.about .mod')].filter(e=>{const r=e.getBoundingClientRect(),a=document.querySelector('.about').getBoundingClientRect();return r.left<a.left||r.right>a.right+1||r.width<40}).length"); assert not out, 'the panel keeps its shape'
    assert '3' in p.locator('#sheet h2 .lv').text_content(); p.keyboard.press('Escape'); assert p.locator('#sheet').is_hidden() and p.locator('#build').is_visible(); board(p)
    # From one ship to another, a tap beside, and closing before it is built.
    tap(seats[0]); tap(seats[2]); assert p.locator('.looked').count() == 1 and p.locator('.foe .looked').count() == 1
    tap('#purse'); p.wait_for_timeout(700); assert p.locator('#build').is_visible(); board(p); assert p.locator('.looked').count() == 0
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
    if width < 700 or height < 500:
        # A finger draws the timeline too.
        t = look(p)['t']; c = p.context.new_cdp_session(p); y = track['y']+track['height']/2; x = track['x']+11+(track['width']-22)*t/most
        for k in range(9): c.send('Input.dispatchTouchEvent', {'type': 'touchMove' if k else 'touchStart', 'touchPoints': [{'x': x-(x-track['x']-30)*k/8, 'y': y, 'id': 1}]}); p.wait_for_timeout(20)
        c.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); p.wait_for_timeout(200); assert look(p)['t'] < t*.4, ('a finger on the timeline', t, look(p)['t']); to(finale*.9)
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
    p.locator('.next').click(); p.wait_for_timeout(700); p.locator('#result .card').first.click(); p.wait_for_timeout(700)
    if p.locator('#result:not([hidden]) .card:not(.taken)').count(): p.locator('#result .card').first.click()
    p.wait_for_selector('#yard:not([hidden])')
    battle(p); assert p.locator('#skip').is_visible() and p.locator('#reel').is_hidden(); p.close()


def report(width, height, b, errors):
    """Every ship has its own row, shot totals and replay, even with two identical cards."""
    small = width < 900
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda msg: errors.append(msg.text[:300]) if msg.type == 'error' else None)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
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
        assert p.locator('#result h1').inner_text() == ('Game over' if lost else 'Victory')
        before = p.evaluate(saved)
        tap(p.locator('#result summary'))
        expected = p.evaluate("""()=>{const {record,w}=fleetGame.live,side=record.sides[0];
          return side.map((u,i)=>({i,kind:u.kind,score:u.dealt+u.mended,level:u.level,row:u.row,n:u.n,
            damage:u.arms.length?Math.round(u.dealt):null,mended:u.mend||u.weld?Math.round(u.mended):null,
            fate:isFinite(u.die)?(u.broke==='breaks'?'Broke up':u.broke==='rallies'?'Rallied, fell':'Fell')+' at '+Math.floor(w.firstShot+u.die)+' s':u.broke==='rallies'?'Rallied':'Survived'})).sort((a,b)=>b.score-a.score)}""")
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
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=k=>{const c={id:++g.uid,kind:k,level:2};g.cards.push(c);return c.id},s=(k,...m)=>({id:add(k),modules:m.map(add)});
      g.battle=8;g.best=12;g.sound=false;g.front=[null,s('cruiser','shield'),s('battleship','rail','repair'),null];g.back=[s('cruiser','driver'),s('medic'),null];fleetGame.state=g;fleetGame.sail()}""")
    battle(p)
    tap = p.touchscreen.tap if small else p.mouse.click
    box = """()=>{const s=fleetGame.theatre,u=s.pilot.ship;if(!u)return null;let l=1e9,r=-1e9,t=1e9,b=-1e9;for(const i of [-.5,.5])for(const j of [-.1,.1])for(const k of [-.2,.2]){
      const q=u.pos.clone().set(i,j,k).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos).project(s.eye),x=(q.x+1)/2*innerWidth,y=(1-q.y)/2*innerHeight;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
      const q=document.querySelector('#focus').getBoundingClientRect();return {id:u.id,away:document.querySelector('#focus').classList.contains('away'),clear:r<q.left||l>q.right||b<q.top||t>q.bottom,inside:l>-3&&r<innerWidth+3&&t>40&&b<innerHeight,side:u.f.side,hull:[l,t,r,b],panel:[q.left,q.top,q.right,q.bottom]}}"""
    # Moments when the whole field is in sight.
    # Chrome gives a touch just beside a button to the button, so those points are left out.
    lines = p.evaluate("()=>{const s=fleetGame.theatre,f=fleetGame.live.w.finale,out=[];s.hold(true);for(let t=9.5;t<f-3;t+=1.5){s.show(t);if(s.mode==='line')out.push(t)}return out}")
    tried = 0
    for t in lines[::max(1, len(lines)//2)][:2]:
        for i in range(p.evaluate('fleetGame.live.w.ships.length')):
            at = p.evaluate("""([t,i])=>{const s=fleetGame.theatre;s.fly(false);s.show(t);const u=s.world.ships[i],q=u.pos.clone().project(s.eye),x=(q.x+1)/2*innerWidth,y=(1-q.y)/2*innerHeight;
              return u.die>t+1&&document.elementFromPoint(x,y)?.id==='space'&&![...document.querySelectorAll('#hud button')].some(b=>{const r=b.getBoundingClientRect();return r.width&&x>r.left-16&&x<r.right+16&&y>r.top-16&&y<r.bottom+16})?[x,y,u.id]:null}""", [t, i])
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
    # A long hull can fill a narrow screen. Then the camera backs away first. Another ship
    # may lie where it is tapped, so every tap looks for a place clear of them all.
    def beside():
        for _ in range(12):
            spot = p.evaluate(f"""()=>{{const n=({box})(),s=fleetGame.theatre;if(!n)return;const others=s.world.ships.filter(u=>u.die>s.t&&u.arrive<s.t).map(u=>u.pos.clone().project(s.eye)).filter(q=>q.z<1).map(q=>[(q.x+1)/2*innerWidth,(1-q.y)/2*innerHeight]);
              for(const wide of [110,60,0])for(const y of [.2,.3,.4,.5,.62])for(const x of [.06,.94,.3,.7,.5]){{const X=x*innerWidth,Y=y*innerHeight;if(others.every(([a,b])=>Math.hypot(a-X,b-Y)>wide)&&document.elementFromPoint(X,Y)?.id==='space'&&(X<n.hull[0]-60||X>n.hull[2]+60||Y<n.hull[1]-60||Y>n.hull[3]+60))return [X,Y]}}}}""")
            if spot: return spot
            p.evaluate("document.querySelector('#space').dispatchEvent(new WheelEvent('wheel',{deltaY:100,bubbles:true,cancelable:true}))"); p.wait_for_timeout(200)
    for _ in range(8):
        tap(*beside()); p.wait_for_timeout(100)
        if look(p)['ship'] is None: break
        p.wait_for_timeout(900)
    a = look(p); assert not a['free'] and a['ship'] is None and panel.is_hidden(), a
    p.evaluate("()=>{const s=fleetGame.theatre;s.pilot.focus(s.world.ships.find(u=>u.die===Infinity))}"); assert panel.is_visible(); p.locator('#fly').click(); assert panel.is_hidden() and not look(p)['free']
    # A ship that falls lets go of the camera, and so does Skip.
    p.evaluate("()=>{const s=fleetGame.theatre,u=s.world.kills[0];s.fly(false);s.hold(false);fleetGame.live.jumping=true;s.seek(u.die-.6);s.pilot.focus(u)}"); p.wait_for_timeout(1200)
    if p.locator('#result').is_hidden() and panel.is_visible(): assert p.locator('#focus .main span').text_content() in ('Destroyed', 'Knocked out', 'Broke up')
    p.wait_for_function('!fleetGame.theatre.pilot.ship||fleetGame.live.done', timeout=9000)
    if p.locator('#result').is_hidden():
        p.evaluate("()=>{const s=fleetGame.theatre;s.pilot.focus(s.world.ships.find(u=>u.die===Infinity))}"); p.locator('#skip').click(); assert panel.is_hidden()
    # The replay says the same thing at the same moment.
    p.wait_for_selector('#result:not([hidden])', timeout=60000); assert panel.is_hidden(); p.wait_for_timeout(750); p.locator('#result .again').click()
    p.evaluate("()=>{const s=fleetGame.theatre;s.hold(true);s.seek(14);s.pilot.focus(s.world.ships.find(u=>u.die===Infinity&&u.arrive<9))}"); p.wait_for_timeout(1100); a = panel.inner_text(); now = p.evaluate(box); assert now['clear'] and now['inside'], now
    fits(p); p.screenshot(path=f'review/fleet-follow-replay-{width}.png'); p.evaluate('fleetGame.theatre.seek(20)'); p.wait_for_timeout(200); p.evaluate('fleetGame.theatre.seek(14)'); p.wait_for_timeout(200); assert panel.inner_text() == a
    p.evaluate('fleetGame.theatre.seek(0)'); p.wait_for_timeout(200); assert panel.is_hidden() and not look(p)['free']; p.locator('#done').click(); assert panel.is_hidden(); p.close()


def brain(width, height, b, errors):
    """The battle brain makes room for more, on the board and in the hand."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    p.goto(GAME); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=4;g.best=6;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.front=[null,{id:add('battleship',3),modules:[]},{id:add('cruiser'),modules:[]},null];g.back=[null,{id:add('cruiser'),modules:[]},null];add('cruiser');add('brain');fleetGame.state=g;fleetGame.sail()}""")
    count = lambda: p.evaluate("[...document.querySelectorAll('#command em:not([hidden]),#command b')].map(e=>e.textContent)")
    assert count() == ['8/11'], count(); ship = '.own [data-seat=front][data-i="1"]'; tap(chip(p, 'brain'))
    # Held, each place says what it would do there. The flagship takes no command.
    assert '−2 command' in p.locator(ship+' .offer').inner_text() and 'No effect' in p.locator('.own [data-seat=flag] .offer').inner_text(); p.wait_for_timeout(200); p.screenshot(path=f'review/fleet-brain-{width}-held.png')
    tap(ship); p.wait_for_timeout(100); assert '2 less command' in p.locator('#title').text_content(), p.locator('#title').text_content(); p.wait_for_timeout(600); p.screenshot(path=f'review/fleet-brain-{width}.png'); assert count() == ['−2', '6/11'], count()
    tap('#hand .t-ship'); tap('.own [data-seat=back][data-i="0"]'); assert count() == ['−2', '8/11']
    # An upgrade saves one more. When the ship goes back to the hand, the module is a card again.
    details(tap, '.own [data-seat=front][data-i="1"]'); assert p.locator('#sheet .takes b').inner_text() == '2' and p.locator('#sheet .takes s').inner_text() == '4'
    p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-brain-{width}-ship.png'); tap('#sheet .x'); p.evaluate("()=>{const {R,state:g}=fleetGame;R.upgrade(g,g.cards.find(c=>c.kind==='brain'));fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(200); assert count() == ['−3', '7/11'], count(); details(tap, '.own [data-seat=front][data-i="1"]')
    tap('#sheet .off'); p.wait_for_timeout(200); assert count() == ['6/11'] and p.locator('#hand .t-ship .cost').first.text_content().strip() == '4' and p.locator('#kit .on').count() == 0
    again(p); p.wait_for_selector('.own .ship'); assert count() == ['6/11'], 'the same fleet after a reload'
    # Too much is said, the button waits, and nothing else is in the way.
    p.evaluate("()=>{const g=fleetGame.state;g.best=0;g.extra=-3;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(300); assert count() == ['6/5'], count()
    assert p.evaluate("document.querySelector('#command').classList.contains('over')") and p.locator('#go').get_attribute('aria-disabled') == 'true' and '1 command too much' in p.locator('#title').text_content(); p.screenshot(path=f'review/fleet-brain-{width}-over.png')
    tap('#go'); p.wait_for_timeout(200); assert '1 command too much' in p.locator('#toast').text_content() and p.locator('#jump').is_hidden() and p.locator('#yard').is_visible(); p.close()


def hand(width, height, b, errors):
    """A ship in the hand opens like one in the fleet. Holding still opens any ship, and a module goes on it from the page of the deck."""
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
    p.goto(GAME); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1,x={})=>{const c={id:++g.uid,kind:k,level,...x};g.cards.push(c);return c.id};g.cards=[];g.battle=4;g.best=6;g.extra=-3;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.front=[null,{id:add('cruiser'),modules:[add('shield')]},{id:add('cruiser'),modules:[]},null];g.back=[{id:add('destroyer'),modules:[]},null,null];g.wings=[null,null];
      add('destroyer');add('destroyer');add('battleship',3);add('fighters');add('rail');fleetGame.state=g;fleetGame.sail()}""")
    own = lambda: p.evaluate('[fleetGame.state.cards.length,fleetGame.state.scrap]')
    card = lambda k: f'#hand [data-id="{p.evaluate("k=>{const g=fleetGame.state,out=new Set([...g.front,...g.back,...g.wings].filter(Boolean).map(s=>s.id));return g.cards.find(c=>c.kind===k&&!out.has(c.id)).id}", k)}"]'
    reach = lambda q: p.locator(q).first.evaluate('e=>e.scrollIntoView({inline:"center",block:"nearest"})')
    sheet, more = p.locator('#sheet'), p.locator('#more'); assert more.is_hidden()
    # A ship that fits: the first tap holds it, and the button shows what it is.
    q = card('destroyer'); reach(q); tap(q); assert more.is_visible() and p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); p.screenshot(path=f'review/fleet-hand-{width}-held.png')
    tap('#more'); assert 'Destroyer' in sheet.inner_text() and p.locator('.move').inner_text() == 'Place' and more.is_hidden()
    p.wait_for_function("document.querySelector('#space').classList.contains('ready')", timeout=60000); p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-hand-{width}.png'); tap('#sheet .x')
    # One that takes more command than is left is held like the others, and its page says so. It is upgraded on the page of the deck.
    q = card('battleship'); reach(q); tap(q); assert more.is_visible() and p.locator('.own .can').count() == 7 and 'too much' in p.locator('.own .offer').first.inner_text(); p.screenshot(path=f'review/fleet-hand-{width}-dear.png')
    tap('#more'); assert 'Needs 4 command' in p.locator('.nogo').inner_text() and p.locator('.move').count() == 1
    assert p.locator('#sheet .up,#sheet .unfit').count() == 0; tap('#sheet .x'); n = own(); big = game_card(p, 'battleship'); build(p); p.locator(f'#build .tile .card[data-id="{big}"]').evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(60); tap(f'#build .tile .card[data-id="{big}"]'); p.wait_for_timeout(500); tap('.acts .up'); p.wait_for_timeout(100); assert own()[1] < n[1] and p.locator('#sheet h2 .lv').inner_text() == '4'; tap('#sheet .x'); assert sheet.is_hidden() and p.locator('#build').is_visible(); board(p)
    tap('.own [data-seat=front][data-i="1"]'); assert p.locator('.own .looked').count() == 1 and more.is_hidden(); tap('.own [data-seat=front][data-i="1"]'); assert 'Cruiser' in sheet.inner_text(); tap('#sheet .x')
    # Holding still opens every ship, and letting go presses nothing. One that can be carried opens when it is let go where it was, for until then it may be on its way.
    for q, name in ((card('fighters'), 'Fighter'), (card('battleship'), 'Battleship'), ('.own [data-seat=front][data-i="1"]', 'Cruiser'), ('.own [data-seat=flag]', 'Flagship'), ('.foe .ship', 'Enemy')):
        n = own(); reach(q); assert hold(q) == (name in ('Flagship', 'Enemy')) and sheet.is_visible() and name.lower() in sheet.inner_text().lower(), q
        assert own() == n and p.locator('.wreckit,#sheet .up').count() == 0, q; tap('#sheet .x'); assert sheet.is_hidden()
    # A module opens its own card, and a short press is a tap.
    assert p.locator('#hand .t-module').count() == 0, 'the hand is only ships'; q = chip(p, 'rail'); assert not hold(q, 700); assert p.locator('#sheet.module').count() == 1; p.wait_for_timeout(400); p.keyboard.press('Escape'); p.wait_for_timeout(60); assert p.locator('#kit .held').count() == 0; q = card('fighters'); reach(q); assert not hold(q, 200); assert p.locator('#sheet').is_hidden()
    if p.locator('#hand .held').count(): p.keyboard.press('Escape'); p.wait_for_timeout(100)
    assert p.locator('#hand .held').count() == 0
    # A ship that goes back to the hand leaves its module among the cards of this battle, and Undo puts both back.
    loose = lambda: p.evaluate('fleetGame.R.kit(fleetGame.state).length'); assert loose() == 1; q = '.own [data-seat=front][data-i="1"]'; details(tap, q); p.wait_for_timeout(500); tap('#sheet .acts .off'); p.wait_for_timeout(300); assert loose() == 2 and p.locator('#kit .chip.on').count() == 0; p.wait_for_timeout(500); tap('#undo'); p.wait_for_timeout(300); assert loose() == 1 and p.locator('#kit .chip.on').count() == 1
    q = '.own [data-seat=front][data-i="1"]'; x, y = at(q); tx, ty = at('.own [data-seat=back][data-i="1"]')
    if small:
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]})
        for k in range(1, 9): cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x+(tx-x)*k/8, 'y': y+(ty-y)*k/8}]}); p.wait_for_timeout(90)
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    else: p.mouse.move(x, y); p.mouse.down(); p.mouse.move(tx, ty, steps=6); p.wait_for_timeout(600); p.mouse.up()
    p.wait_for_timeout(200); assert p.evaluate('!!fleetGame.state.back[1]') and sheet.is_hidden(), 'a slow drag is a drag'
    n = own(); again(p); p.wait_for_selector('.own .ship'); assert own() == n
    # Holding a ship works beside an open panel, and a key that places the card in the meantime wins.
    # While the engine loads after a reload both ends of a press may reach the page at once, and that is no hold.
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(600)
    # On a small phone the panel lies over some of them, and which ones the lot decides: one that is seen is held.
    tap('#line'); assert sheet.is_visible(); seen = p.evaluate("()=>{const l=[...document.querySelectorAll('.foe .ship')],e=l.find(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});if(e)e.dataset.free=1;return !!e}"); assert seen or width == 360, width
    if seen: held = hold('.foe .ship[data-free]', 1500); assert held and 'Enemy' in sheet.inner_text(), (held, sheet.inner_text()[:80])
    tap('#sheet .x')
    if not small:
        p.evaluate('()=>{const g=fleetGame.state;g.wings=[null,null];fleetGame.state=g}'); p.wait_for_timeout(200) # the first wing went straight to its place
        q = card('fighters'); x, y = at(q); p.mouse.move(x, y); p.mouse.down(); p.locator(q).focus(); p.keyboard.press('Enter'); p.wait_for_timeout(700); p.mouse.up(); p.wait_for_timeout(400)
        assert sheet.is_hidden() and p.evaluate('fleetGame.state.wings.filter(Boolean).length') == 1
    p.close()


def swap(width, height, b, errors):
    """What each placed ship costs with what is on it, and a module for a full ship takes the place of the last one."""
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
    p.goto(GAME); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1,x={})=>{const c={id:++g.uid,kind:k,level,...x};g.cards.push(c);return c.id};g.cards=[];g.battle=8;g.best=12;g.maps=2;g.extra=4;g.scrap=100;g.seen={brain:1,upgrade:1,repair:1};
      g.flag={level:1,modules:[add('shield'),add('flak')]};g.front=[{id:add('destroyer'),modules:[]},{id:add('battleship',3),modules:[add('brain'),add('armour',2),add('repair')]},{id:add('cruiser',2,{hurt:.4,fix:9}),modules:[]},null];
      g.back=[null,{id:add('cruiser'),modules:[]},null];g.wings=[{id:add('fighters'),modules:[]},{id:add('bombers'),modules:[]}];add('rail');fleetGame.state=g;fleetGame.sail()}""")
    ship = '.own [data-seat=front][data-i="1"]'
    # Every ship and wing says what it takes, and together that is the counter.
    says = lambda: p.evaluate("[...document.querySelectorAll('.own .price')].map(e=>[+e.textContent,e.classList.contains('less')])")
    used = lambda: int(p.locator('#command b').text_content().split('/')[0])
    assert len(says()) == 7 and sum(n for n, _ in says()) == used() and says()[1][0] == 4 and p.locator('.own [data-seat=flag] .price').inner_text().strip() == '2', (says(), used())
    hits = p.evaluate("""()=>{const out=[],hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;for(const s of document.querySelectorAll('.own .ship')){const q=s.querySelector('.price');if(!q)continue;
      const r=q.getBoundingClientRect(),o=s.getBoundingClientRect();if(r.left<o.left||r.top<o.top)out.push('outside');for(const e of s.querySelectorAll('.lv,.hp,.worn,.mods s:not(.empty)'))if(hit(r,e.getBoundingClientRect()))out.push(s.ariaLabel+' '+e.className);
      const w=s.querySelector('.worn')?.getBoundingClientRect();if(w)for(const e of s.querySelectorAll('.lv,.hp,.mods s:not(.empty)'))if(hit(w,e.getBoundingClientRect()))out.push('worn '+e.className)}return out}""")
    assert not hits, (width, hits); p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-swap-{width}-board.png'); fits(p)
    fleet = lambda: p.evaluate("(g=>JSON.stringify([g.flag,g.front,g.back,g.wings,g.was??null]))(fleetGame.state)"); had = fleet()
    kind = lambda k, n=0: p.evaluate('([k,n])=>fleetGame.state.cards.filter(c=>c.kind===k)[n].id', [k, n])
    rail = chip(p, 'rail'); mods = lambda q='front', i=1: p.evaluate("([q,i])=>{const g=fleetGame.state,s=q==='flag'?g.flag:g[q][i];return s.modules.map(id=>g.cards.find(c=>c.id===id).kind)}", [q, i])
    # What the neighbours give never lies over the cost.
    tap(ship); p.wait_for_timeout(300); over = p.evaluate("()=>{const hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1,n=[...document.querySelectorAll('.own .links span')].map(e=>e.getBoundingClientRect());return [n.length,[...document.querySelectorAll('.own .price')].filter(e=>getComputedStyle(e).visibility!=='visible'||n.some(r=>hit(r,e.getBoundingClientRect()))).length]}")
    assert over[0] and not over[1], over; p.screenshot(path=f'review/fleet-swap-{width}-looked.png'); tap('#title')
    # Clearing a selection must not press the button revealed beneath it.
    assert p.locator('#sheet').is_hidden(), (width, 'a tap on the title opened a sheet')
    # On a full ship one module is crossed out, and the last one makes room. That one is a card again, and Undo puts it back.
    n = used(); tap(rail); p.wait_for_timeout(200); assert p.locator(ship+' .mods .outgoing').count() == 1 and p.evaluate("q=>{const l=[...document.querySelectorAll(q+' .mods s')].map(e=>e.getBoundingClientRect());return l.length>1&&l.every(r=>Math.abs(r.top-l[0].top)<1&&r.width>12)}", ship); p.screenshot(path=f'review/fleet-swap-{width}-held.png'); tap(ship); p.wait_for_timeout(300)
    assert mods() == ['brain', 'armour', 'rail'] and used() == n and 'for repair crew' in p.locator('#title').text_content() and p.locator('#sheet').is_hidden() and p.locator('#kit .chip:not(.on)').count() == 1, (mods(), used(), n, p.locator('#title').text_content()); p.screenshot(path=f'review/fleet-swap-{width}-done.png')
    p.wait_for_timeout(400); tap('#undo'); assert mods() == ['brain', 'armour', 'repair'] and json.loads(fleet())[:4] == json.loads(had)[:4], (mods(), had, fleet())
    # By hand it is the same, from the row and from ship to ship. The page of the ship takes one off.
    p.wait_for_timeout(300); drag(rail, ship); p.wait_for_timeout(300); assert mods() == ['brain', 'armour', 'rail']; drag(rail, '.own [data-seat=front][data-i="0"]'); p.wait_for_timeout(300); assert mods() == ['brain', 'armour'] and mods('front', 0) == ['rail'], (mods(), mods('front', 0))
    details(tap, ship); p.wait_for_timeout(700); p.locator('#sheet .unfit').last.scroll_into_view_if_needed(); p.wait_for_timeout(200); r = p.locator('#sheet .unfit').last.bounding_box(); (p.touchscreen.tap if small else p.mouse.click)(r['x']+r['width']/2, r['y']+r['height']/2); p.wait_for_timeout(400); assert mods() == ['brain'] and p.locator('#sheet').is_hidden() and 'Armour is off' in p.locator('#title').text_content(), (mods(), p.locator('#title').text_content())
    # The fleet is the same after a reload.
    had = fleet(); again(p); p.wait_for_selector('.own .ship'); assert fleet() == had, (had, fleet())
    # One ship for another in one move. It takes over what the other carried.
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.best=10;delete g.was;g.flag.modules=[];
      g.front=[null,{id:add('battleship',3),modules:[add('rail'),add('armour')]},{id:add('battleship',2),modules:[]},null];g.back=[null,{id:add('cruiser'),modules:[]},null];g.wings=[null,null];add('battleship',6);add('destroyer',4);add('fighters');delete g.extra;g.kit=[];fleetGame.state=g;g.extra=fleetGame.R.used(g)-fleetGame.R.command(g);fleetGame.state=g;fleetGame.sail()}"""); p.wait_for_timeout(600)
    level = lambda k='battleship', i=1: p.evaluate("([k,i])=>{const g=fleetGame.state,c=g.cards.find(c=>c.id===g.front[i]?.id);return [c.kind,c.level]}", ['', i]); hand = lambda n: f'#hand [data-id="{p.evaluate("([k,l])=>fleetGame.state.cards.find(c=>c.kind===k&&c.level===l).id", n)}"]'
    six, three = hand(['battleship', 6]), hand(['battleship', 3]); assert used() == 12; drag(six, ship); now = (level(), mods(), used(), p.locator(three+' .aboard s:not(.empty)').count()); assert now == (['battleship', 6], ['rail', 'armour'], 12, 0), now; assert 'back in your hand' in p.locator('#title').text_content(), p.locator('#title').text_content()
    p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-swap-{width}-traded.png'); tap('#undo'); assert level() == ['battleship', 3] and mods() == ['rail', 'armour']
    # By tapping, too. A place says what would be too much there.
    tap(six); assert p.locator(ship+' .offer .over').count() == 0 and '4 too much' in p.locator('.own [data-seat=back][data-i="0"] .offer').text_content(); p.wait_for_timeout(100); p.screenshot(path=f'review/fleet-swap-{width}-places.png'); tap(ship); assert level() == ['battleship', 6]; tap('#undo')
    # And from the page of the ship.
    details(tap, ship); p.wait_for_timeout(300); acts = p.evaluate("[...document.querySelectorAll('.acts button')].map(e=>[e.scrollWidth<=e.clientWidth+1,e.getBoundingClientRect().right<=innerWidth])"); assert len(acts) == 3 and all(a and b for a, b in acts), acts; p.screenshot(path=f'review/fleet-swap-{width}-page.png')
    tap('.trade'); p.wait_for_timeout(450); assert p.locator('.ships .buy').count() == 2; p.screenshot(path=f'review/fleet-swap-{width}-replace.png'); fits(p); tap('.ships .buy:has(.card:has-text("Destroyer"))'); p.wait_for_timeout(300)
    assert level() == ['destroyer', 4]; tap('#undo'); assert mods() == ['rail', 'armour']
    # Only ships are offered, and the second tap of a double tap on one does not start the battle behind it.
    p.wait_for_timeout(450); details(tap, ship); p.wait_for_timeout(100); tap('.trade'); p.wait_for_timeout(450); assert p.locator('.ships .buy').count() == 2
    x, y = at('.ships .buy .name'); [(p.touchscreen.tap if small else p.mouse.click)(x, y) for _ in range(2)]; p.wait_for_timeout(500); assert level() == ['battleship', 6] and p.locator('#jump').is_hidden() and p.locator('.held').count() == 0; tap('#undo')
    # The hint never points where it would be too much, and a wing can take the place of another beside a free one.
    tap(six); p.wait_for_timeout(100); assert p.locator('.own .hint .over').count() == 0 and p.locator('.own .hint').count() == 1; tap(six)
    # Over what there is: it may stand there, and it may not fight.
    drag(six, '.own [data-seat=back][data-i="0"]'); assert used() == 16 and p.locator('#command.over').count() == 1 and p.locator('#go').get_attribute('aria-disabled') == 'true'; drag('.own [data-seat=front][data-i="2"]', '#deck'); assert used() == 12 and p.locator('#go').get_attribute('aria-disabled') == 'false'; p.close()


def cloak(width, height, b, errors):
    """A cloaked ship: its card, its countdown in the panel, and out of sight in the picture."""
    small = width < 900
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=6;g.best=9;g.scrap=100;g.sound=false;g.seen={brain:1,cloak:1,upgrade:1,follow:1,fly:1,repair:1};
      g.front=[null,{id:add('battleship',2),modules:[add('driver')]},{id:add('cruiser'),modules:[]},null];g.back=[null,{id:add('medic'),modules:[]},null];g.wings=[null,null];add('cloak');delete g.foe;fleetGame.state=g;fleetGame.sail();/* The Hammer has no arc that finds it. */g.map.chief.guard.pic=0;fleetGame.state=g}""")
    p.wait_for_timeout(300); tap = p.tap if small else p.click
    n = p.evaluate('[fleetGame.state.back[1].id,fleetGame.state.front[1].id]'); fit(p, tap, 'cloak', n[0]); assert 'never fires' in p.locator('#title').text_content(), p.locator('#title').text_content()
    p.screenshot(path=f'review/fleet-cloak-{width}-held.png'); tap('#undo'); p.wait_for_timeout(200); fit(p, tap, 'cloak', n[1]); assert 'heavy gun' in p.locator('#title').text_content(), p.locator('#title').text_content()
    battle(p); p.evaluate("()=>{const t=fleetGame.theatre;t.hold(true);window.U=t.world.ships.find(u=>u.veils&&!u.f.side);t.seek(U.veils[0].until-1);t.pilot.focus(U)}"); p.wait_for_timeout(1500)
    act = p.locator('#focus .veil'); assert 'Cloaked' in act.text_content() and '1.0 s' in act.text_content(), act.text_content(); p.screenshot(path=f'review/fleet-cloak-{width}-hidden.png')
    p.evaluate("()=>fleetGame.theatre.seek(U.veils[0].until+.2)"); p.wait_for_timeout(500); assert 'In sight' in act.text_content() and '2.8 s' in act.text_content(), act.text_content(); p.screenshot(path=f'review/fleet-cloak-{width}-seen.png'); p.close()


WINGED = """()=>{const g=fleetGame.state,add=(kind,level=2)=>{const c={id:++g.uid,kind,level};g.cards.push(c);return c.id};
  Object.assign(g,{cards:[],battle:16,best:16,xp:900,scrap:300,sound:false,music:false,front:[null,null,null,null],back:[null,null,null],wings:[null,null]});delete g.map;delete g.gifts;
  g.seen={map:2,hold:true,cloak:true,brain:true,shop:true,upgrade:true,repair:true,decoys:true};g.flag={level:4,modules:[]};
  g.front[1]={id:add('cruiser',4),modules:[]};g.back[1]={id:add('cruiser',4),modules:[]};g.wings=[{id:add('fighters',4),modules:[]},{id:add('bombers',4),modules:[]}];
  g.extra=12;g.maps=2;for(const k of ['rail','seekers','busters','decoys','armour','cloak','loader'])add(k);fleetGame.state=g;fleetGame.to('fight',2)}"""


def wings(width, height, b, errors):
    """Wings carry modules: those that suit them and no others, put on, swapped and taken off as on a ship, and they work in the battle."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(WINGED); p.wait_for_timeout(500)
    def tap(q):
        e = p.locator(q).first; e.scroll_into_view_if_needed(); e.tap(force=True) if small else e.click(force=True)
        p.wait_for_timeout(120)
    card = lambda k: chip(p, k)
    ids = p.evaluate('(g=>[g.wings[0].id,g.wings[1].id,g.front[1].id,g.back[1].id,0])(fleetGame.state)'); ship = lambda i: f'.own .seat[data-card="{i}"]' if i else '.own .seat[data-seat=flag]'
    on = lambda i: p.evaluate("i=>(g=>g.wings[i].modules.map(id=>g.cards.find(c=>c.id===id).kind))(fleetGame.state)", i)
    lit = lambda: p.evaluate("[...document.querySelectorAll('.own .seat.can')].map(e=>+(e.dataset.card??0))")
    fighters, bombers = ship(ids[0]), ship(ids[1])
    for kind, want in (('seekers', ids[:1]), ('busters', ids[1:2]), ('decoys', ids[:2]), ('rail', ids[2:]), ('armour', ids)):
        tap(card(kind)); assert sorted(lit()) == sorted(want), (width, kind, lit())
        if kind == 'decoys': p.wait_for_timeout(300); p.screenshot(path=f'review/fleet-wings-{width}-held.png')
        tap(card(kind))
    # Where a card does not go, the game says why and nothing changes.
    tap(card('rail')); tap(fighters); assert on(0) == [] and 'wing' in p.locator('#toast').text_content(), p.locator('#toast').text_content()
    if p.locator('#kit .held').count(): tap(card('rail'))
    # On, and the slots are the wing's own: one for fighters, two for bombers.
    tap(card('seekers')); tap(fighters); assert on(0) == ['seekers'], on(0)
    tap(card('busters')); tap(bombers); tap(card('cloak')); tap(bombers); assert on(1) == ['busters', 'cloak'], on(1)
    p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-wings-{width}-on.png')
    # With one place there is nothing to ask: they change places. The page of the wing has room for all of it.
    tap(card('decoys')); tap(fighters); assert on(0) == ['decoys'] and p.locator('#sheet').is_hidden() and 'for seekers' in p.locator('#title').text_content() and p.locator(card('seekers')+'.on').count() == 0, on(0); tap('#undo'); assert on(0) == ['seekers'], on(0)
    tap(bombers); tap(bombers); p.wait_for_selector('#sheet .view.gone3d', state='attached', timeout=30000); assert p.locator('#sheet .mod').count() == 2; p.wait_for_timeout(900); p.screenshot(path=f'review/fleet-wings-{width}-page.png'); tap('#sheet .x')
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
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const g=fleetGame.state,add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.route=[0,2,4,5];delete g.map;g.battle=6;g.best=9;g.scrap=100;g.sound=false;g.seen={brain:1,cloak:1,upgrade:1,repair:1};
      g.flag={level:1,modules:[]};g.front=[null,{id:add('cruiser'),modules:[add('repair'),add('driver',2)]},null,null];g.back=[null,null,null];g.wings=[null,null];add('flak');add('shield');fleetGame.state=g;fleetGame.sail()}""")
    p.wait_for_timeout(200); fleet = lambda: p.evaluate("(g=>JSON.stringify([g.flag,g.front,g.back,g.cards,g.scrap]))(fleetGame.state)"); had = fleet()
    ship, flak = '.own [data-seat=front][data-i="1"]', chip(p, 'flak')
    # Beside the hand.
    hold(flak); shows('Flak', 'hand'); tap('#sheet .x'); p.wait_for_timeout(80); assert p.locator('#sheet').is_hidden() and p.locator('#kit .held,.own .can').count() == 0 and fleet() == had
    hold(flak); shows('Flak')
    # Closed and dragged at once: the rest after the hold is over, and the drag is a drag.
    tap('#sheet .x'); p.wait_for_timeout(500); r = p.locator(flak).bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2; far = p.context.new_cdp_session(p)
    if small: far.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y, 'id': 1}]}); p.wait_for_timeout(600); far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); p.wait_for_selector('#sheet.module')
    else: p.mouse.move(x, y); p.mouse.down(); p.wait_for_timeout(600); p.mouse.up(); p.wait_for_selector('#sheet.module')
    p.keyboard.press('Escape')
    if small: [(far.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': x, 'y': y+dy, 'id': 1}]}), p.wait_for_timeout(10)) for k, dy in (('touchStart', 0), ('touchMove', 11))]
    else: p.mouse.move(x, y); p.mouse.down(); p.mouse.move(x, y+8)
    lifted(p); p.wait_for_timeout(800); assert p.locator('#sheet').is_hidden() and p.locator('.carrying').count() == 1, 'a drag opens nothing'
    far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}) if small else p.mouse.up()
    landed(p); p.wait_for_timeout(100); assert fleet() == had; hold(flak); shows('Flak')
    if small:
        # Held for long enough while the page was too busy to see it: it opens all the same, and is not a tap.
        tap('#sheet .x'); p.wait_for_timeout(500); busy(p, flak, 'pointerdown', 390, 500); r = p.locator(flak).bounding_box(); t = now_()
        far.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': r['x']+r['width']/2, 'y': r['y']+r['height']/2, 'id': 1}], 'timestamp': t}); p.wait_for_timeout(600); far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [], 'timestamp': t+.6}); p.wait_for_timeout(400); shows('Flak'); assert fleet() == had
        # Dragged a little way meanwhile it was no hold.
        tap('#sheet .x'); p.wait_for_timeout(500); busy(p, flak, 'pointerdown', 390, 500); r = p.locator(flak).bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2; t = now_()
        for k, dy, d in (('touchStart', 0, 0), ('touchMove', 11, .1)): far.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': x, 'y': y+dy, 'id': 1}], 'timestamp': t+d}); p.wait_for_timeout(100)
        p.wait_for_timeout(400); far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [], 'timestamp': t+.6}); p.wait_for_timeout(700); assert p.locator('#sheet').is_hidden() and fleet() == had
        # On its way before it had been held for long enough, all of it in one movement: it goes along, and opens nothing.
        # And there and back within a few pixels.
        for way in ([(0, 11, 180), (0, 20, 470), (0, 30, 520)], [(0, 11, 180), (0, 8, 255), (0, 9, 550)]): assert batch(p, flak, (x, y), way), way; landed(p); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden() and fleet() == had, way
        landed(p); p.wait_for_timeout(500); assert p.locator('#sheet').is_hidden() and p.locator('.carrying').count() == 0 and fleet() == had, 'a module on its way'
        # Nor when the finger then stays there.
        for k, dy in (('touchStart', 0), ('touchMove', 11)): far.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': x, 'y': y+dy, 'id': 1}]}); p.wait_for_timeout(60)
        lifted(p); p.wait_for_timeout(700); assert p.locator('#sheet').is_hidden() and p.locator('.carrying').count() == 1; far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); landed(p); p.wait_for_timeout(100); assert p.locator('#sheet').is_hidden() and fleet() == had; hold(flak); shows('Flak')
    if small:
        # On a phone that is turned the camera stands as far away as when the card is opened there.
        away = lambda: p.evaluate("()=>{const T=fleetGame.theatre,u=T.world.ships.find(u=>!u.f.side&&u.pos.y>-1e3),e=T.eye;return e.position.distanceTo(u.pos)}")
        turn = lambda w, h: (p.set_viewport_size({'width': w, 'height': h}), p.wait_for_timeout(400))
        turn(height, width); turned = away(); tap('#sheet .x'); p.wait_for_timeout(100); hold(flak); shows('Flak'); fresh = away(); assert abs(turned/fresh-1) < .08, (width, turned, fresh)
        turn(width, height); shows('Flak')
    tap('#sheet .x'); p.wait_for_timeout(100); assert fleet() == had
    # On a ship, and back to it. A press on Upgrade is not a press on the module.
    tap(ship); tap(ship); hold('#sheet .mod:nth-child(2)'); shows('Mass driver'); tap('#sheet .x'); p.wait_for_timeout(80)
    assert 'Cruiser' in p.locator('#sheet h2').text_content() and card.count() == 0; p.wait_for_selector('#sheet .view.gone3d', state='attached', timeout=30000)
    hold('#sheet .mod:nth-child(2)'); shows('Mass driver', 'ship'); p.keyboard.press('Escape'); p.wait_for_timeout(80); assert 'Cruiser' in p.locator('#sheet h2').text_content() and fleet() == had; tap('#sheet .x')
    # In the refit, where it can be upgraded or scrapped too.
    build(p); rack(p); hold(f'#build .gear .card[data-id="{game_card(p, "flak")}"]'); assert card.count() == 1 and p.locator('#sheet .melt').count() == 1; tap('#sheet .x'); p.wait_for_timeout(450); assert p.locator('#build').is_visible(); board(p)
    # On an enemy ship.
    foe = '.zone.foe [data-seat=front]'; tap(foe); tap(foe); hold('#sheet .mod'); assert 'Enemy module' in p.locator('.crown').text_content(); shows('Shield'); assert p.locator('.rungs').count() == 0 and 'L1' not in p.locator('#sheet h2').text_content(); tap('#sheet .x'); p.wait_for_timeout(400); assert 'Enemy' in p.locator('.crown').text_content() and card.count() == 0; tap('#sheet .x')
    # Among the prizes: looking takes nothing, a tap still does.
    p.evaluate("()=>{const g=fleetGame.state;g.gifts={picks:[['gravity','lance','arc']],level:1,at:5};g.spent=true;delete g.seen.hold;localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}"); again(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_selector('.gifts .card')
    n = p.evaluate('fleetGame.state.cards.length'); assert 'Hold one' in p.locator('.gifts .cmdline').text_content(); p.screenshot(path=f'review/fleet-module-{width}-hint.png'); hold('.gifts .card'); shows('Black hole', 'prize'); assert p.evaluate("document.elementFromPoint(innerWidth/2,innerHeight-20).closest('#sheet,#space')!==null"); tap('#sheet .x'); p.wait_for_timeout(80)
    assert p.locator('.gifts .card').count() == 3 and p.locator('#space').is_hidden() and p.evaluate('fleetGame.state.cards.length') == n and p.evaluate("document.querySelector('#yard').inert")
    # And on a ship of the next enemy, before a card is picked.
    tap('.ahead [data-row=front]'); hold('#sheet .mod'); shows('Shield', 'next'); tap('#sheet .x'); p.wait_for_timeout(400); assert 'Enemy' in p.locator('.crown').text_content() and card.count() == 0; tap('#sheet .x'); p.wait_for_timeout(80); assert p.locator('.gifts .card').count() == 3
    tap('.gifts .card'); p.wait_for_timeout(700); assert p.evaluate('fleetGame.state.cards.length') == n+1 and p.locator('#result').is_hidden() and p.locator('#build').is_visible(), ('the refit shows the new module', p.evaluate('((g,R)=>[fleetGame.page,R.unfitted(g).map(c=>c.id),g.news,g.map?.aim,R.loose(g).length,g.uid])(fleetGame.state,fleetGame.R)'))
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
    p.wait_for_selector('#result .next:not([disabled])', timeout=60000); tap('#result .next'); p.wait_for_timeout(500); settle(p); p.evaluate("()=>{const {R,state:g}=fleetGame;if(!g.gifts){g.gifts=R.rewards(g,0);g.spent=true}if(g.gifts.picks.length<2)g.gifts.picks.push(['rail','ion','flak']);localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}"); p.reload(); p.wait_for_selector('.ahead'); p.wait_for_timeout(500); shot('pick')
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
        p.evaluate("""n=>{const g=fleetGame.state;g.battle=n;delete g.map;g.gifts={level:2,at:n,kind:'fight',won:n,picks:[['cruiser','fighters','medic'].map(kind=>({kind,level:2,mods:kind==='cruiser'?['driver','gravity']:[]})),['rail','brain','cloak']]};fleetGame.state=g}""", n)
        again(p); p.wait_for_selector('.ahead'); p.wait_for_timeout(500); shot(f'battle{n+1}')
        out = p.evaluate("""()=>[...document.querySelectorAll('.ahead .who button,.three .card,.other button')].map(b=>{const r=b.getBoundingClientRect();return [r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&r.width>=33&&r.height>=44,r.left,r.right,r.top,r.bottom]}).filter(x=>!x[0])""")
        assert not out, (n, out)
        # The wings keep the size and the colour of the enemy.
        assert p.evaluate("[...document.querySelectorAll('.ahead [data-row=wings]')].every(b=>b.querySelector('.vessel').getBoundingClientRect().width>25&&getComputedStyle(b).color!=='rgb(238, 244, 255)')"), n
    # The text of every card can be read beside the largest fleet, also on a small phone.
    kinds = 'gravity lance arc|rail driver swarm|ion torpedo prism|flak bombers armour|shield repair engines|loader hangar brain|cloak armour ion|destroyer cruiser battleship|fighters bombers medic'
    for size in [(width, height), *([(640, 360), (667, 375), (568, 320)] if height == 390 else [])]:
        p.set_viewport_size({'width': size[0], 'height': size[1]})
        for three in kinds.split('|'):
            p.evaluate("k=>{const g=fleetGame.state;g.gifts={level:1,at:9,kind:'fight',won:9,picks:k[0]==='destroyer'||k[0]==='fighters'?[k.map(kind=>({kind,level:1,mods:({battleship:['driver','busters'],bombers:['busters','cloak'],fighters:['seekers']})[kind]??['loader']})),['rail']]:[k]};localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}", three.split()); again(p); p.wait_for_selector('.ahead')
            out = p.evaluate("""()=>[...document.querySelectorAll('.three .card')].flatMap(c=>{const b=c.getBoundingClientRect(),t=c.querySelector('.text'),range=document.createRange();range.selectNodeContents(t);
              return [...range.getClientRects()].some(r=>r.bottom>b.bottom||r.right>b.right)?[c.textContent]:[]}).concat([...document.querySelectorAll('.ahead button')].filter(b=>{const r=b.getBoundingClientRect();return r.top<0||r.bottom>innerHeight||r.right>innerWidth}).map(b=>b.ariaLabel))""")
            assert not out, (size, out)
        a = p.evaluate("(e=>[e.scrollHeight,e.clientHeight])(document.querySelector('#result .panel'))"); assert a[0] <= a[1]+1, (size, a)
        p.wait_for_timeout(500); p.screenshot(path=f'review/fleet-ahead-{size[0]}x{size[1]}.png')
    p.close()


JOURNEY = """([n,xp,level])=>{const g=fleetGame.state;let id=0;g.cards=[];const c=(kind)=>{g.cards.push({id:++id,kind,level});return id};
g.front=[null,{id:c('battleship'),modules:[c('shield'),c('armour')]},{id:c('battleship'),modules:[c('driver')]},null];g.back=[null,{id:c('cruiser'),modules:[c('rail')]},null];g.wings=[null,null];g.uid=id;
const ship=i=>g.cards.some(c=>c.id===i&&c.modules!==undefined||c.id===i&&['battleship','cruiser'].includes(c.kind)),aboard=[g.front[1].id,g.front[2].id,g.back[1].id];for(const k of ['hand','pile','rest'])g[k]=(g[k]??[]).filter(i=>ship(i)&&!aboard.includes(i));delete g.kit;delete g.was;
g.route=[0,2,4,5];delete g.won;g.tour={i:Math.floor(n/7),from:n-n%7,fights:0,kills:0,fallen:0,score:{}};Object.assign(g,{battle:n,best:n,xp,scrap:0,extra:4,flag:{level,modules:[]},gifts:null,records:{fast:99,hit:3,streak:4,run:4}});g.seen={brain:1,cloak:1,install:1,repair:1,upgrade:1,fly:1,follow:1,deed:1};delete g.map;g.maps=Math.floor(n/7);delete g.spent;fleetGame.state=g;fleetGame.to(n%7===6?'boss':'fight',1,.3)}"""
HIDDEN = """q=>[...document.querySelectorAll(q)].filter(b=>{const r=b.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
return !(r.width&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&h&&(h===b||b.contains(h)||h.tagName==='BUTTON'&&h.contains(b)))}).map(b=>b.outerHTML.slice(0,90))"""


def journey(width, height, b, errors):
    """A boss falls: the summary, a new rank, the prizes and the map of the next sector."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    tap = p.tap if small else p.click; shot = lambda name: p.screenshot(path=f'review/fleet-journey-{width}-{name}.png'); text = lambda q: p.locator(q).first.text_content()
    def seen(q):
        # What is still on its way gets a moment, what stays covered does not pass.
        for _ in range(20):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        raise AssertionError((width, 'outside or covered', out))
    def outcome():
        for _ in range(3):
            if p.locator('#result .next').count(): break
            p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
        p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(1600)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.locator('#map').is_hidden(), 'a new player begins with the ship'
    p.evaluate(JOURNEY, [13, 1390, 9]); p.wait_for_timeout(500)
    # With as much to tell as there can be: three ways to play are found in the same battle.
    p.evaluate("()=>{const g=fleetGame.state,c=k=>{g.cards.push({id:++g.uid,kind:k,level:9});return g.uid};g.flag.modules=['driver','shield','ion'].map(c);g.front[2].modules.push(c('arc'));g.back[1].modules=[c('torpedo')];delete g.records.tree;fleetGame.state=g;fleetGame.home()}"); p.wait_for_timeout(300)
    assert text('#nr') == 'Act 2 of 3' and text('#foe') == 'The Warden' and 'Shield relay' in text('#deed'); shot('boss')
    tap('.where'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(400); assert 'Jade Reach' in text('#map h2') and 'Act 2 of 3' in text('#map .act') and p.locator('#map .act span').text_content() == 'The Warden sets out in 3 turns' and 'The Warden' in text('.choice'); seen('#map .menu,#map .both button'); shot('map')
    p.keyboard.press('Escape'); p.keyboard.press('Escape'); p.wait_for_selector('#map', state='hidden'); assert p.evaluate("!document.querySelector('#yard').inert"); p.evaluate("fleetGame.to('boss',0,.3)")
    tap('#menu'); tap('#sheet .chart'); p.wait_for_selector('#map:not([hidden])'); tap('#map .menu'); assert p.locator('#map').is_hidden() and p.locator('#sheet .chart').is_visible(); tap('#sheet .x'); p.evaluate("fleetGame.to('boss',0,.3)")
    big = p.evaluate("()=>{const r=q=>document.querySelector(q).getBoundingClientRect().height;return r('.foe [data-seat=flag] .vessel')/r('.foe [data-seat=front] .vessel')}"); assert big > 1.3, ('a boss is large', big)
    battle(p); size = p.evaluate("fleetGame.theatre.world.fleets.map(f=>f.ships.find(u=>u.unit.row==='flag').length)"); assert size[1] > 215 and 160 < size[0] < 180, size
    assert p.evaluate("fleetGame.theatre.world.sky.seed==='jade'"), 'the sector has its sky'
    outcome(); shot('cleared')
    assert p.locator('#result .learnt').count() == 3, text('#result')
    assert text('#result h1') == 'Act 2 won' and p.locator('#result .war .done').count() == 2 and 'Executioner' in text('#result .war .now') and 'Captain' in text('#result .rank') and '550 / 550' in text('#result .rank') and p.locator('#result .feats span').count() and '1battle' in text('.tour'), text('#result')
    if height > 600:
        seen('#result .feats span')
        # All six at once is the most a hand can bring.
        p.evaluate("()=>{const l=document.querySelector('#result .learnts');for(let i=0;i<3;i++)l.append(l.children[i].cloneNode(true))}"); shot('six'); seen('#result .feats span,#result .learnt'); p.evaluate("()=>{const l=document.querySelector('#result .learnts');for(let i=0;i<3;i++)l.lastChild.remove()}")
    seen('#result .ends button')
    fill = p.evaluate("document.querySelector('.rank .bar i').offsetWidth/document.querySelector('.rank .bar').offsetWidth"); assert fill > .98, ('the old rank is full', fill)
    tap('#result .next'); p.wait_for_selector('#result.promo .next:not([disabled])'); p.wait_for_timeout(1700); shot('promoted'); assert text('#result h1') == 'Commodore'; seen('#result .next,#result li,#result .grown .vessel')
    tap('#result .next'); p.wait_for_timeout(500); settle(p); p.wait_for_selector('.creeds,.three')
    if p.locator('.creeds').count(): p.wait_for_timeout(700); tap('.creed .pass'); p.wait_for_selector('.three')
    assert 'The Executioner' in text('.ahead'), text('.ahead')
    for _ in range(2): p.wait_for_timeout(700); tap('#result .card >> nth=0')
    p.wait_for_selector('#build:not([hidden])'); p.wait_for_timeout(700); shot('fit'); seen('#build .next,#build .menu'); tap('#build .next'); dealt(p)
    p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(2200); shot('next')
    assert 'Pale Shore' in text('#map h2') and 'The Executioner' in text('#map .act') and p.locator('.hex.ours').count() == 1 and p.locator('.hex').count() == p.evaluate('fleetGame.M.realm(fleetGame.state).cells.length'); seen('#map .menu,#map .both button')
    assert p.evaluate("getComputedStyle(document.querySelector('#fleet')).getPropertyValue('--sky').includes('sky5')")
    p.reload(); p.wait_for_selector('#map:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert 'Pale Shore' in text('#map h2'), 'the map is where the game goes on'
    p.evaluate(JOURNEY, [8, 845, 1]); p.evaluate("fleetGame.state.run={fights:8,wins:8,kills:19}"); p.evaluate("fleetGame.to('fight',1,40)"); battle(p); outcome(); shot('lost')
    # The flagship is lost: that is the end, also when the page is opened again, and only the records go on.
    assert text('#result h1') == 'Game over' and 'Your flagship is lost' in text('#result p') and '8battles won' in text('.tour'), text('#result'); seen('#result .ends button')
    p.reload(); p.wait_for_function('window.fleetGame', timeout=60000); p.wait_for_selector('#result.over'); p.wait_for_timeout(900); assert text('#result h1') == 'Game over' and p.locator('#pages').is_hidden(); shot('over'); seen('#result .ends button')
    tap('#result .next'); p.wait_for_selector('#sheet.setup .over:not([disabled])'); p.wait_for_timeout(700); tap('#sheet .over'); p.wait_for_selector('#result', state='hidden'); p.wait_for_timeout(300)
    assert p.evaluate("(g=>[g.battle,g.xp,g.scrap,g.records.games,g.records.far,fleetGame.R.deck(g).length,!!g.over])(fleetGame.state)") == [0, 0, 0, 1, 8, 10, False] and p.locator('#go').is_visible(); seen('#hand .card >> nth=0' if 0 else '#menu'); shot('anew')
    p.close()


def leaving(width, height, b, errors):
    """The ships stand ready and say what the battle will cost, a battle can be left at a price, and a loss names the choice behind it."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-leaving-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M,theatre:t,live}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, wait=450): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    boxes = lambda: p.evaluate("[...document.querySelectorAll('.tools button')].filter(b=>b.offsetWidth).map(b=>b.getBoundingClientRect()).map(r=>[r.left,r.right]).sort((a,b)=>a[0]-b[0])")
    def ready():
        l = boxes(); assert all(a[1] <= c[0] + .5 for a, c in zip(l, l[1:])) and l[0][0] >= 0 and l[-1][1] <= width, (width, 'the buttons lie side by side', l); seen('.tools button:not([hidden])') if len(l) > 5 else None
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(500)
    if p.locator('#map').is_visible(): ashore(p)
    # The board says what it costs, and more so against somebody stronger.
    p.wait_for_function("document.querySelectorAll('#yard .own .hp.fate').length===4", timeout=60000); left = lambda: p.evaluate("[...document.querySelectorAll('#yard .own .hp.fate')].map(e=>+e.style.getPropertyValue('--left'))"); easy = sum(left())
    p.evaluate("()=>{const g=fleetGame.state;g.map.cells[g.map.aim.to].guard.level=3.2;fleetGame.state=g}"); p.wait_for_function("document.querySelectorAll('#yard .own .hp.dire').length>1", timeout=60000); assert p.evaluate("[...document.querySelectorAll('#yard .own .hp.dire')].every(e=>{const a=e.getBoundingClientRect(),b=e.closest('.seat').getBoundingClientRect();return a.top>b.top+b.height*.5&&a.height<20})"), 'the number stays under its ship'; assert sum(left()) < easy - .8, (easy, left()); shot('board')
    tap('#line', 700); assert 'Likely to fall' in text('#sheet .costs') and 'of 10 battles' in text('#sheet .costs') or 'almost always' in text('#sheet .costs'); tap('#sheet .x', 600)
    # A hand that nobody has played stands on the board once, and not after it was taken off.
    p.evaluate("()=>{const {state:g,R}=fleetGame;R.clearBoard(g);fleetGame.state=g}"); p.wait_for_timeout(300); tap('#pages [data-p="1"]', 900); tap('#pages [data-p="2"]', 900); assert game('R.all(g).length') and game('g.lined'), 'the crew lines up'
    p.evaluate("()=>{const {state:g,R}=fleetGame;R.clearBoard(g);fleetGame.state=g}"); p.wait_for_timeout(300); tap('#pages [data-p="1"]', 900); tap('#pages [data-p="2"]', 900); assert not game('R.all(g).length'), 'only once'
    p.evaluate("()=>{const {state:g,R}=fleetGame;g.map.cells[g.map.aim.to].guard.level=1.2;fleetGame.state=g}"); p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(400)
    if p.locator('#map').is_visible(): ashore(p)
    # Leaving takes five seconds of the battle, can be taken back, and costs the turn.
    had = game('[M.toGo(g.map),g.scrap,g.xp,g.map.aim.to,g.map.cells[g.map.aim.to].guard.level]'); battle(p); p.wait_for_selector('#flee:not([hidden])'); ready(); assert text('#flee') == 'Retreat'
    p.wait_for_function('fleetGame.theatre.t>fleetGame.theatre.world.firstShot+1', timeout=60000); tap('#hold', 300); ready(); shot('held'); tap('#hold', 200)
    p.evaluate("()=>{const b=document.querySelector('#flee');b.click();b.click()}"); assert text('#flee') == 'Stay', 'two quick taps are one'; p.wait_for_timeout(500); tap('#flee', 500); assert text('#flee') == 'Retreat' and p.evaluate('fleetGame.live.out===undefined'); tap('#flee', 900); shot('charging')
    # Closed in the middle of it, the same battle goes on with the drive as far as it was.
    was = p.evaluate('[fleetGame.live.out,fleetGame.state.fight.seed,fleetGame.theatre.t]'); p.reload(); p.wait_for_function('window.fleetGame?.live&&fleetGame.theatre?.world', timeout=90000); assert p.evaluate('fleetGame.live.record.seed') == was[1]; p.wait_for_function('t=>fleetGame.live?.cut||fleetGame.theatre.t>=t-.1&&fleetGame.live.out!==undefined', arg=was[2], timeout=60000); assert p.evaluate('fleetGame.live.out') == was[0]
    p.wait_for_selector('#jump:not([hidden])', timeout=60000); shot('jump'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(500); assert text('#result h1') == 'Retreat' and 'from your systems' in text('#result .gain'); seen('#result .next,#result .again'); shot('away')
    now = game('[M.toGo(g.map),g.scrap,g.xp,g.map.cells[%d].guard.level,g.paid,g.spent,!!g.over]' % had[3]); assert now[1:4] == [had[1]+now[4], had[2], had[4]] and now[4] and now[5] and not now[6], (had, now)
    tap('#result .again', 1200); assert abs(float(p.locator('#reel input').get_attribute('max')) - p.evaluate('fleetGame.live.left')) < .1 and p.locator('#flee').is_hidden(); tap('#done', 900)
    tap('#result .next', 900); settle(p); assert game('!g.over&&!g.gifts')
    # Skipping while the drive loads is leaving. A boss that has come follows.
    p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(400)
    if p.locator('#map').is_visible(): ashore(p)
    # A worn flagship may fall sooner than the drive is ready, so the button is lit while the fleets close in. It goes out with the order.
    lamp = "document.querySelector('#flee').classList.contains('now')"
    battle(p); assert not p.evaluate(lamp); p.evaluate("()=>{const g=fleetGame.state;g.flag.hurt=.7;delete g.seen.flee;fleetGame.state=g}")
    battle(p); p.wait_for_function(lamp, timeout=5000); assert p.evaluate('fleetGame.theatre.t<fleetGame.theatre.world.firstShot') and 'Retreat takes 5 s' in text('#news .lasting'); tap('#flee', 600); assert not p.evaluate(lamp) and text('#news .lasting').strip().startswith('Jump in') and p.locator('#news .lasting').count() == 1 and 'Retreat takes' not in p.locator('#news').inner_text(); tap('#flee', 600); assert p.evaluate(lamp) and not p.locator('#news .lasting').count()
    tap('#flee', 200); tap('#skip', 300); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); assert text('#result h1') == 'Retreat'
    p.evaluate(JOURNEY, [13, 900, 9]); p.wait_for_timeout(300); p.evaluate("()=>{const {state:g,M}=fleetGame;const m=M.realm(g);m.chief.at=m.at;m.chief.rest=0;m.aim={to:m.at,last:true};fleetGame.state=g}"); p.evaluate("()=>{const g=fleetGame.state;fleetGame.attack()}"); p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000); assert p.locator('#flee').is_visible() == game('M.escape(g)'), 'the same rule everywhere'; p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # The loss of the graphics does not take the retreat back.
    p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(400)
    if p.locator('#map').is_visible(): ashore(p)
    battle(p); tap('#flee', 300); p.evaluate('fleetGame.theatre.renderer.forceContextLoss()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); assert text('#result h1') == 'Retreat' and game('!g.over&&!g.fight'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # Nor does a page that comes back without them, or a slow picture that passes both the jump and the shot after it.
    def again():
        p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(400)
        if p.locator('#map').is_visible(): ashore(p)
        battle(p); tap('#flee', 300)
    def home(): p.wait_for_selector('#result .next:not([disabled])', timeout=60000); assert text('#result h1') == 'Retreat' and game('!g.over&&!g.fight'), text('#result h1')
    again(); p.evaluate("()=>{const l=fleetGame.live;l.out=l.record.t-.001;fleetGame.theatre.seek(l.w.finale+.5)}"); home()
    p.add_init_script("if(sessionStorage.flat){const f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return /webgl/.test(k)?null:f.call(this,k,...a)}}")
    again(); p.evaluate('sessionStorage.flat=1'); p.reload(); home(); p.evaluate('sessionStorage.clear()'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # It is over, and the page says which choice it was. That stays.
    p.evaluate(JOURNEY, [9, 900, 3]); p.wait_for_timeout(400)
    if p.locator('#map').is_visible(): ashore(p)
    p.evaluate("()=>{const g=fleetGame.state;for(const c of g.cards)if(c.modules)c.hurt=.9;g.flag.hurt=.95;g.scrap=4000;g.could={scrap:4000,loose:[],hurt:Object.fromEntries([[0,[.95,60]],...g.cards.filter(c=>c.modules).map(c=>[c.id,[.9,30]])])};g.map.cells[g.map.aim.to].guard.level=1.6;fleetGame.state=g}"); p.wait_for_timeout(500); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_timeout(300); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result.over .next:not([disabled])', timeout=60000)
    p.evaluate("()=>{const g=fleetGame.state;if(g.over.why)g.over.kept=1}"); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.wait_for_selector('.hindsight li', timeout=60000); why = text('.hindsight'); assert 'What cost you the battle' in why and 'undefined' not in why and 'NaN' not in why and 'Repairs before the battle' in why, why; p.wait_for_timeout(300); shot('over'); seen('#result .next')
    assert p.evaluate("(()=>{const e=document.querySelector('#result .panel');return e.scrollWidth<=e.clientWidth+1})()"), 'nothing is wider than the page'
    p.reload(); p.wait_for_selector('.hindsight li', timeout=60000); assert text('.hindsight') == why
    # A battle that began under other rules could end in another way. It is not fought on: the board stands as it stood before it.
    cx.close(); cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); q = cx.new_page(); q.on('pageerror', lambda e: errors.append(str(e))); q.add_init_script("{const x=sessionStorage.plant;if(x){delete sessionStorage.plant;const k='armada-fleet-deck-1',g=JSON.parse(localStorage[k]);g.fight=JSON.parse(x);localStorage[k]=JSON.stringify(g);}}")
    q.goto(GAME); q.wait_for_function('window.fleetGame?.theatre', timeout=60000); q.evaluate(JOURNEY, [9, 900, 3]); q.wait_for_timeout(500); q.evaluate("()=>{const g=fleetGame.state;g.extra=20;fleetGame.R.auto(g);fleetGame.state=g}"); stood = q.evaluate("JSON.stringify([fleetGame.state.front,fleetGame.state.back])")
    q.evaluate("()=>{sessionStorage.plant=JSON.stringify({seed:5,rule:1,t:12})}"); q.reload(); q.wait_for_function("document.querySelector('#toast')?.textContent.includes('has been updated')", timeout=60000); q.wait_for_timeout(900); assert q.evaluate('!fleetGame.live&&!fleetGame.state.fight') and q.locator('#yard').is_visible() and q.evaluate("JSON.stringify([fleetGame.state.front,fleetGame.state.back])") == stood
    cx.close()


LOST = """()=>{const {R,M}=fleetGame,g=R.fresh();Object.assign(g,{battle:8,best:8,xp:600,scrap:86,maps:1,run:{wins:7,fights:7,kills:24}});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5,redraw:1};g.cards=[];g.hand=[];g.pile=[];g.rest=[];
for(const [k,l,m] of [['battleship',2,['armour']],['medic',2,[]],['cruiser',3,['shield']],['destroyer',2,[]],['cruiser',2,[]],['bombers',2,[]]])R.give(g,k,l,m);g.extra=9;R.deal(g);R.clearBoard(g);const id=(k,n=0)=>g.cards.filter(c=>c.kind===k)[n].id,s=x=>R.seatFor(g,x);
g.front=[s(id('medic')),s(id('destroyer')),null,s(id('cruiser'))];g.back=[s(id('battleship')),null,s(id('cruiser',1))];g.wings=[s(id('bombers')),null];const mod=R.give(g,'rail',2);
const m=handMade(g),o=M.open(m).filter(i=>m.cells[i].guard&&m.cells[i].kind!=='boss');M.aim(g,o[0]);for(const i of o){M.guardOf(g,i);m.cells[i].guard.level=2;}
const b=id('battleship'),d=id('destroyer'),c=id('cruiser'),e=id('cruiser',1),r=id('medic');
const out=[{key:'places',p:87,put:{front:[b,d,null,c],back:[null,e,r]},falls:[[b,90,60],[d,95,90],[c,97,50],[e,80,70],[r,100,30]]},{key:'target',p:91,name:m.cells[o[1]].name,to:o[1]},{key:'scrap',p:77,n:86,on:'flag',bought:[[0,1,3,44]]},{key:'mend',p:70,cost:25,ids:[0,b]},{key:'store',p:66,put:[[mod.id,d]]},{key:'away',p:0,ship:true},{key:'leave',t:41,hull:55,home:25}];
g.could={...g.could,hurt:{0:[.5,20],[b]:[.4,12]}};
g.over={n:8,by:R.enemy(g).name,left:19,best:8,maps:1,wins:7,kills:24,deck:6,xp:600,was:8,broke:[[1,2],[1,2]],why:{v:2,rule:fleetGame.rules,seed:3,had:13,out}};fleetGame.state=g;return m.cells[o[1]].name}"""

def over(width, height, b, errors):
    """Every line about a lost battle opens and explains itself, and the better places can be watched."""
    small = width < 900
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page()
    p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    text = lambda q: ' '.join(p.locator(q).first.inner_text().split())
    tap = lambda q: p.locator(q).tap() if small else p.locator(q).click()
    def back(): p.reload(); p.wait_for_selector('.advice', timeout=60000); p.wait_for_function("document.querySelector('#result .next:not([disabled])')", timeout=9000)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.R', timeout=60000); name = p.evaluate(LOST); back()
    assert text('.hindsight h3') == 'What cost you the battle Tap to see why', text('.hindsight h3')
    keys = p.evaluate("[...document.querySelectorAll('.advice details')].map(d=>d.dataset.key)"); assert len(keys) == 7 and p.locator('.advice [open]').count() == 0
    said = dict(places='The arrows show who should have moved', target=name+' is a system on the map, not a ship or a card', scrap='Flagship level 1 → 3', mend='Hull', store='Rail gun', away='boss', leave='0:46')
    for k in keys:
        row = f'.advice details[data-key={k}]'; tap(row+' summary'); p.wait_for_timeout(500)
        assert p.evaluate("[...document.querySelectorAll('.advice [open]')].map(d=>d.dataset.key).join()") == k, 'one at a time'
        words = text(row); assert said[k].lower() in words.lower() and 'Next time' in words and not any(x in words for x in ('undefined', 'NaN', 'null')), words
        wide = p.evaluate("""q=>{const d=document.querySelector(q),r=d.getBoundingClientRect(),p=document.querySelector('#result .panel');return [p.scrollWidth<=p.clientWidth+1,...[...d.querySelectorAll('*')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&!e.closest('svg')&&(b.left<r.left-1||b.right>r.right+1)}).map(e=>e.outerHTML.slice(0,90))]}""", row); assert wide == [True], (k, wide)
        # It glides there, and has to end there.
        p.wait_for_function("([q,h])=>{const t=document.querySelector(q).getBoundingClientRect().top-document.querySelector('#result .panel').getBoundingClientRect().top;return t>=-2&&t<h*.75}", arg=[row+' summary', height], timeout=5000)
        assert p.evaluate("q=>document.querySelector(q).getBoundingClientRect().height", row+' summary') >= 48
    # A double tap opens the row, and does not close it or touch what comes under the finger.
    tap('.advice details[data-key=target] summary') ; p.wait_for_timeout(700); row = p.locator('.advice details[data-key=target] summary'); row.scroll_into_view_if_needed(); p.wait_for_timeout(200); q = row.bounding_box(); x, y = q['x']+60, q['y']+q['height']/2; opened = p.locator('.advice details[data-key=target]').evaluate('d=>d.open')
    repeat(p, small, x, y, 2, 90)
    p.wait_for_timeout(300); assert p.locator('.advice details[data-key=target]').evaluate('d=>d.open') != opened, 'two quick taps are one'
    # Two boards, and an arrow for each ship that moves and only for those.
    if not p.locator('.advice details[data-key=places]').evaluate('d=>d.open'): p.wait_for_timeout(600); tap('.advice details[data-key=places] summary')
    p.wait_for_timeout(700); assert p.locator('.stand').count() == 2 and p.locator('.stand.was .head').count() == 3 and p.locator('.stand.better .post.moved').count() == 3 and p.locator('.moves li').count() == 3
    p.wait_for_function("[...document.querySelectorAll('.stand.was .vessel')].every(v=>v.hasAttribute('data-on'))", timeout=30000)
    a, c = p.locator('.stand').nth(0).bounding_box(), p.locator('.stand').nth(1).bounding_box(); assert (abs(a['y']-c['y']) < 2) == (width >= 760), 'side by side where there is room'
    # The battle is fought again that way. It is only shown.
    state = lambda: p.evaluate("JSON.stringify([fleetGame.state,localStorage.getItem('armada-fleet-deck-1')])"); before = state()
    def watch():
        p.wait_for_function("fleetGame.live&&fleetGame.theatre?.t>.3&&document.querySelector('#jump').hidden", timeout=90000); assert 'What if' in text('#whatif'); p.evaluate("fleetGame.theatre.seek(fleetGame.live.w.finale+1)"); p.wait_for_timeout(700)
    tap('.tryout'); watch(); seat = p.evaluate("(()=>{const f=fleetGame.live.record.fleets?.[0];return f?[f.front.map(s=>s?.kind??0),f.back.map(s=>s?.kind??0)]:null})()"); assert seat in (None, [['battleship', 'destroyer', 0, 'cruiser'], [0, 'cruiser', 'medic']]), seat
    tap('#done'); p.wait_for_timeout(800); assert text('#result h1') == 'Game over' and p.locator('#whatif').is_hidden() and text('.outcome').startswith('That one was ') and text('.tryout b') == 'Watch another battle', text('#result')
    assert p.locator('.advice details[data-key=places]').evaluate('d=>d.open') and not p.evaluate('!!fleetGame.live') and state() == before, 'nothing is booked'
    first = text('.outcome'); p.wait_for_timeout(700); p.locator('.tryout').focus(); p.keyboard.press('Enter'); watch(); p.keyboard.press('Escape') ; p.wait_for_timeout(300); tap('#done') if p.locator('#done').is_visible() else None; p.wait_for_timeout(600); assert text('.outcome') and state() == before, first
    # From before the lines were explained: it is looked back on again. That battle is a new one, and the page has room for three lines:
    # the retreat is left out when three others would have helped more.
    p.evaluate("()=>{const g=fleetGame.state;g.over.why={had:13,out:[{key:'places',p:87},{key:'leave',t:41,hull:55,home:25}]};fleetGame.state=g}"); back(); p.wait_for_function('fleetGame.state.over.why?.v===2', timeout=60000); keys = p.evaluate('fleetGame.state.over.why.out.map(x=>x.key)'); assert 'undefined' not in text('.hindsight') and ('leave' in keys or len(keys) == 3) and p.locator('.advice details').count() == len(keys) and p.locator('.advice details[data-key=leave]').count() == keys.count('leave'), (keys, text('.hindsight'))
    # When its battle can not be found any more, the old lines stand as they are.
    p.evaluate("()=>{const g=fleetGame.state;g.over.by='Nobody';g.over.why={had:13,out:[{key:'places',p:87},{key:'target',p:91,name:'Hollow'},{key:'leave',t:41,hull:55,home:25}]};fleetGame.state=g}"); back(); p.wait_for_timeout(1500); assert not p.evaluate('fleetGame.state.over.why.v') and p.locator('.advice details').count() == 3 and p.locator('.tryout').count() == 0
    tap('.advice details[data-key=target] summary'); p.wait_for_timeout(500); assert 'Hollow is a system on the map' in text('.advice details[data-key=target]') and 'You chose' not in text('.hindsight')
    # The graphics go while the battle is loading. The page comes back, and the next try works.
    p.evaluate(LOST); back(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); tap('.advice details[data-key=places] summary'); p.wait_for_timeout(700)
    p.evaluate("document.querySelector('.tryout').addEventListener('click',()=>setTimeout(()=>document.querySelector('#space').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(),20),{once:true})")
    tap('.tryout'); p.wait_for_function("!document.querySelector('#jump').hidden", timeout=5000); p.wait_for_function("document.querySelector('#jump').hidden", timeout=60000); assert not p.evaluate('!!fleetGame.live') and p.locator('#result').is_visible() and not p.locator('#result').evaluate('e=>e.inert')
    p.wait_for_timeout(700); tap('.tryout'); watch(); tap('#done'); p.wait_for_timeout(800); assert text('.outcome').startswith('That one was ')
    # What has the focus is never behind New game.
    p.locator('.advice summary').first.focus()
    for _ in range(p.locator('#result button, #result summary').count()-1):
        p.keyboard.press('Tab'); p.wait_for_timeout(60); bad = p.evaluate("(()=>{const e=document.activeElement,r=e.getBoundingClientRect(),f=document.querySelector('#result .ends').getBoundingClientRect();return e.closest('.advice')&&r.bottom>f.top+1?e.outerHTML.slice(0,120):''})()"); assert not bad, bad
    p.wait_for_timeout(700); tap('#result .next'); p.wait_for_timeout(900); tap('#sheet .over'); p.wait_for_timeout(900); assert not p.evaluate('!!fleetGame.state.over'); cx.close()


STAND = """([left,came,mine])=>{const {R,M}=fleetGame,g=R.fresh();Object.assign(g,{battle:5,best:5,xp:300,scrap:90,run:{wins:4,fights:4,kills:14}});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5,redraw:1};
for(const [k,l,m] of [['cruiser',1,[]],['bombers',2,['engines']],['medic',2,['loader']],['cruiser',1,[]],['destroyer',2,[]]])R.give(g,k,l,m);const m=handMade(g);for(const c of m.cells)if(!['home','boss','elite'].includes(c.kind)&&mine-->0){c.own=true;c.taken=true;delete c.guard;}
m.from=.4;m.trail=[['fight','Rook','won',.48],['fight','Mira','won',.55],['yard','Tarn','took',.57],['fight','Halo','won',.63],['event','Vesta','took',.7]].map(([kind,name,how,r])=>({kind,name,how,r}));
m.at=m.cells.findIndex(c=>c.own&&c.kind!=='home');if(m.at<0)m.at=M.home(m);m.chief.at=M.near(m,m.at).find(i=>!m.cells[i].own);m.chief.rest=0;m.chief.hunted=M.layouts[0].back+2-left;if(came){R.deal(g);M.wait(g);m.trail.pop();g.scrap=90;R.auto(g);}else R.regroup(g);localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g));fleetGame.state=g}"""


def choice(width, height, b, errors):
    """The boss is announced in the refit before it, can be left at a price that is told, and a loss shows the way there."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-choice-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, wait=600): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q):
        for _ in range(20): # the page may still be gliding in
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)", q)
    def stand(*how): p.evaluate(STAND, list(how)); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700)
    power = lambda q: p.wait_for_function("q=>/^\\d+/.test(document.querySelector(q)?.textContent??'')&&parseInt(document.querySelector(q).textContent)", arg=q, timeout=60000).json_value()
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # The refit before the boss says that it is the last one, and the number follows what is bought.
    stand(3, False, 5); assert re.search(r'takes \w+ next| strikes in ', text('.coming')), text('.coming'); stand(1, False, 5); assert 'comes for you next' in text('.coming') and 'Next turn' in text('.coming'); seen('.coming'); assert not cut('.coming b,.coming small'); was = power('.coming em'); shot('refit')
    tap('#build .raise[data-id="0"]', 300); p.wait_for_function("was=>parseInt(document.querySelector('.coming em')?.textContent)>was", arg=was, timeout=60000); assert abs(game('g.map.trail.at(-1).r')*100-power('.coming em')) < 1
    tap('.coming'); assert 'It hunts you, one system a turn, and burns every system it takes' in text('#sheet .clock'); tap('#sheet .x')
    # When it has come there are two ways on, on the map and beside the board.
    stand(1, True, 5); assert 'or retreat for' in text('.choice') and text('#map .off') == 'Retreat'; seen('#map .both button'); shot('came')
    had = game('[M.ground(g),R.deck(g).length,g.map.cells[M.ground(g)].name]'); tap('#map .off'); said = text('#sheet'); assert f'You lose {had[2]}' in said and 'You lose one ship' in said and ('comes for you there next' in said or 'can not reach you yet' in said), said; seen('#sheet .ends button'); shot('price')
    tap('#sheet .stay'); assert p.locator('#sheet').is_hidden() and game('R.deck(g).length') == had[1]; tap('#pages [data-p="2"]', 1200); seen('#away,#go'); assert 'Retreat' in text('#away') and had[2] in p.locator('#away').get_attribute('aria-label'); assert not cut('#away,#go'); shot('board')
    tap('#away'); p.keyboard.press('Escape'); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden() and not p.locator('#yard').evaluate('e=>e.inert'), (p.locator('#sheet').get_attribute('class'), p.locator('#sheet').is_hidden()); tap('#away'); tap('#sheet .next', 900)
    assert text('#result h1') == 'Retreat' and f'{had[2]} is burned' in text('#result') and ('comes for you at' in text('#result') or 'can not reach you yet' in text('#result')) and 'Covered the retreat' in text('#result'); seen('#result .next'); shot('away')
    assert game('[R.deck(g).length,!!g.map.cells[%d].gone,M.toGo(g.map)>0,!!g.map.aim,!!g.over]' % had[0]) == [had[1]-1, True, True, False, False]
    tap('#result .next', 1200); assert f'burned {had[2]}' in text('.choice'); p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(500); assert re.search('comes for you next| away| next| strikes in ', text('.coming')); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700); assert game('g.map.cells[%d].gone' % had[0]), 'burned is burned'
    # At home there is nothing left to give, and that is said.
    stand(1, True, 0); assert p.locator('#map .off').count() == 0 and 'nowhere left to retreat' in text('.choice'), text('.choice'); tap('#pages [data-p="2"]', 1200); assert p.locator('#away').is_hidden()
    # Lost to it: how ready the fleet was, turn by turn, and what would have helped.
    # That battle can be won as well. Then it is fought again.
    for _ in range(12):
        stand(1, True, 5); p.evaluate("()=>{const g=fleetGame.state;g.could={...g.could,scrap:90};const {M}=fleetGame;M.settle(g,M.boss(g.map)).level+=.5;fleetGame.state=g}"); tap('#pages [data-p="2"]', 1200); tap('#go'); p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000); assert p.locator('#flee').is_visible(); p.evaluate('fleetGame.skip()'); p.wait_for_function("document.querySelector('#result:not([hidden]) h1')", timeout=60000)
        if game('!!g.over'): break
    p.wait_for_selector('.hindsight li:not(.turn)', timeout=60000); why = text('.hindsight')
    assert 'with power ' in why and 'Turn 3, shipyard at Tarn, did the least' in why and p.locator('.turns li').count() == 5 and p.locator('.turns .least').count() == 1 and 'You could have retreated' in why and 'No other choice' not in why and 'undefined' not in why, why; p.wait_for_timeout(600); shot('over'); seen('#result .next')
    p.reload(); p.wait_for_selector('.turns li', timeout=60000); assert text('.hindsight') == why; p.close()


def war(width, height, b, errors):
    """The war: who waits at its end, the clock, what a boss does and when, and the page of the one who wins."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    tap = lambda q, ms=600: ((p.tap if small else p.click)(q), p.wait_for_timeout(ms)); shot = lambda name: p.screenshot(path=f'review/fleet-war-{width}-{name}.png'); text = lambda q: p.locator(q).first.text_content(); game = lambda q: p.evaluate(f'(g=>{q})(fleetGame.state)')
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)", q)
    def outcome(): p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    assert game('g.route.length') == 4 and game('g.route[3]') in (5, 9), 'the war is settled when it begins'
    # The map says which act it is, how long there is and who waits. A tap tells what the boss does.
    p.evaluate(JOURNEY, [2, 300, 3]); p.evaluate("()=>{const g=fleetGame.state;delete g.map;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(700)
    assert text('.act b') == 'Act 1 of 3' and p.locator('.act span').text_content() == f'The Hammer sets out in {game("g.map.chief.rest")} turns' and 'Your power' in text('.chief'); seen('.act b,.act span,.plan .chief,.plan .chief small,.plan .chief em,#map .menu'); assert not cut('.plan .chief,.plan .chief b,.act'), cut('.plan .chief,.plan .chief b,.act'); shot('map')
    for who in range(6):
        p.evaluate("w=>{const g=fleetGame.state;g.battle=[2,2,9,9,16,21][w];g.route=[w<2?w:0,w===3?3:2,4,5];delete g.map;fleetGame.state=g;fleetGame.map()}", who); p.wait_for_timeout(350); name = p.locator('.act span').text_content().split(' sets out')[0]; assert not cut('.plan .chief,.plan .chief b'), name; seen('.plan .chief small,.plan .chief em')
        tap('.plan .chief'); assert text('#chief-title') == name and p.locator('#sheet .deeds li').count() == (4 if who == 5 else 2 if who == 1 else 1) and p.locator('#sheet .war li').count() == 4 and p.locator('#sheet .war .now').count() == 1 and 'undefined' not in text('#sheet .panel') and 'NaN' not in text('#sheet .panel'), name
        assert not cut('#sheet .deeds *,#sheet .war b,#sheet .weakto i'), cut('#sheet .deeds *,#sheet .war b,#sheet .weakto i'); shot(f'boss{who}'); p.keyboard.press('Escape'); p.wait_for_timeout(150); assert p.locator('#sheet').is_hidden() and p.locator('#map').is_visible()
    # Two taps where the button is open the page once and leave it open.
    r = p.locator('.plan .chief').bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2
    repeat(p, small, x, y, 2, 110)
    p.wait_for_timeout(500); assert p.locator('#sheet').is_visible(); tap('#sheet .x')
    # It is next to the fleet, and then it is there, also for the one who closes the game.
    p.evaluate(JOURNEY, [3, 300, 4]); p.evaluate(MAP, [2, ['fight'], False, 0, 0]); p.evaluate("()=>{const g=fleetGame.state;const m=g.map,M=fleetGame.M;m.chief.at=M.near(m,m.at).find(i=>!m.cells[i].own);m.chief.rest=0;m.chief.hunted=M.layouts[0].back;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500); assert p.locator('.act span').text_content() == 'The Hammer comes for you next' and 'comes for you' in text('.choice') and 'where you are' in text('.choice'), text('.choice'); shot('last')
    p.evaluate("()=>{const g=fleetGame.state;fleetGame.M.wait(g);fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500); assert p.locator('.act span').text_content() == 'The Hammer has caught you' and 'The Hammer has caught you' in text('.ask') and text('#map .next') == 'Defend'; seen('#map .both button'); shot('came')
    p.reload(); p.wait_for_selector('#map:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(500); assert text('#map .next') == 'Defend', 'it does not go away'; tap('#pages [data-p="2"]', 1200); assert p.locator('#map').is_hidden() and not p.evaluate('!!fleetGame.live') and text('#go') == 'Defend' and game('g.map.aim.last'); tap('#pages [data-p="0"]', 900); assert text('#build .next') == 'To the map'; tap('#build .next', 900); assert text('#map .next') == 'Defend' and game('g.map.aim.last') and p.locator('#map .hex.on').count() == 1, 'nothing gets lost on the way'; tap('#pages [data-p="2"]', 1200)
    # On the board the deed has a name and the same page, and in the battle a clock.
    assert text('#foe') == 'The Hammer' and 'Hammer blow' in text('#deed'); shot('board'); seen('#deed'); tap('#deed'); assert text('#chief-title') == 'The Hammer' and 'It has caught you' in text('#sheet .clock') and 'First after 9 s' in text('#sheet .deeds') and 'It reaches the back row only when nobody is in front' in text('#sheet .deeds') and 'The win chance on the board counts all of this in' in text('#sheet .mostly') and p.evaluate("[...document.querySelectorAll('#sheet .weakto b')].every(e=>e.getClientRects().length)") and not cut('#sheet .mostly,#sheet .deeds *'); p.locator('#sheet .mostly').scroll_into_view_if_needed(); shot('advice'); tap('#sheet .x')
    p.evaluate("()=>{const g=fleetGame.state;for(const c of [g.flag,...g.cards])c.level=12;g.battle=g.best=6;fleetGame.state=g;fleetGame.to('boss',0,4)}"); battle(p); due = p.evaluate("fleetGame.live.record.deeds.find(d=>d.key==='hammer')?.t"); assert due
    p.wait_for_function("!document.querySelector('#omen').hidden&&/ s$/.test(document.querySelector('#omen').textContent)", timeout=60000); shot('omen')
    # It takes no taps, so it is only measured: inside, and clear of the bars and the buttons.
    assert p.evaluate("(()=>{const o=document.querySelector('#omen').getBoundingClientRect();return o.left>=0&&o.right<=innerWidth&&![...document.querySelectorAll('#hud .bar,#hud button')].some(e=>{const r=e.getBoundingClientRect();return r.width&&r.left<o.right&&r.right>o.left&&r.top<o.bottom&&r.bottom>o.top})})()"), 'the clock lies over something'
    p.wait_for_function("document.querySelector('#omen').classList.contains('now')", timeout=60000); shot('blow')
    outcome(); assert p.locator('#omen').is_hidden() and text('#result h1') in ('Act 1 won', 'Game over'), text('#result')
    # The last boss: the war is won, what it opens is told, and it is still won when the page is opened again.
    # The Hammer may have won, and a game that is over stays over.
    p.evaluate("()=>{const g=fleetGame.state;delete g.over;fleetGame.state=g}"); p.evaluate(JOURNEY, [27, 1300, 9]); p.evaluate("()=>{const g=fleetGame.state;g.route=[1,3,4,5];for(const c of [g.flag,...g.cards])c.level=30;g.records={fights:30,wins:24};delete g.map;fleetGame.state=g;fleetGame.to('boss',0,.2)}"); assert text('#nr') == 'The last battle' and text('#foe') == 'The Devourer'; battle(p); outcome()
    said = text('#result'); assert text('#result h1') == 'The war is won' and p.locator('#result .war .done').count() == 4 and '4 of 4' in said and 'Danger 1 is open' in said and 'Nyx joins you' in said and 'best game' not in said, said; seen('#result .ends button'); assert not cut('#result .war b,.unlocked b,.unlocked small'); shot('won')
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(900); assert text('#result h1') == 'The war is won' and game('g.records.won.home') == 0; seen('#result .ends button')
    tap('#result .next'); p.wait_for_selector('#sheet.setup .over:not([disabled])'); p.wait_for_timeout(700); assert p.locator('.captains .locked').count() == 0 and p.locator('.steps .locked').count() == 9; tap('[data-level="1"]'); tap('#sheet .over', 900)
    assert game("[g.battle,!!g.won,!!g.over,g.danger,g.route.length].join()") == '0,false,false,1,4' and p.locator('#go').is_visible(); tap('#menu'); assert p.locator('#sheet .war li').count() == 4 and p.locator('#sheet .war .now').count() == 1; shot('menu')
    p.close()


DRAWN = """q=>[...document.querySelectorAll(q)].filter(e=>{const k=fleetGame.dock?.known.get(e);return e.offsetWidth&&(!k||k.seen)}).map(e=>{
if(!e.dataset.on)return [e.dataset.kind,0,0];const d=e.getContext('2d').getImageData(0,0,e.width,e.height).data;let n=0,h=0;for(let i=3;i<d.length;i+=4)if(d[i]>200){n++;h=(h*31+d[i-1]+i)%1e9}return [e.dataset.kind,n/(e.width*e.height),h]})"""
SHIPS = """()=>{const g=fleetGame.state;let id=0;g.cards=[];const c=(kind,hurt)=>{g.cards.push({id:++id,kind,level:1,...(hurt?{hurt,fix:5}:{})});return {id,modules:[]}};
g.front=[c('battleship'),c('cruiser',.5),c('destroyer',.25),c('destroyer')];g.back=[c('medic'),null,null];g.wings=[c('fighters'),c('bombers')];for(const k of ['battleship','cruiser','medic','destroyer','fighters','bombers'])c(k);
g.uid=id;g.seen={map:2};Object.assign(g,{battle:7,best:14,scrap:99,xp:700,extra:1,gifts:null});fleetGame.state=g;fleetGame.sail()}"""


def chase(width, height, b, errors):
    """A round is your move and then the boss's, the one its arrow showed. Then there is some scrap and another hand, and nothing has moved in between."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-chase-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, wait=500): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    def on(i):
        p.wait_for_function("!document.querySelector('#map').inert"); e = p.locator(f'#map .hex[data-i="{i}"]'); e.scroll_into_view_if_needed(); was = e.bounding_box(); tap(f'#map .hex[data-i="{i}"]', 300); now = e.bounding_box(); assert abs(was['y']-now['y']) < 2 and abs(was['width']-now['width']) < 1, (width, i, was, now); assert p.locator('.hex.on').get_attribute('data-i') == str(i); seen('#map .both button,#map .choice p'); return text('.choice')
    # The ship is where the rules say, and so is the end of its way.
    def stands():
        p.wait_for_function("""()=>{const m=fleetGame.state.map,M=fleetGame.M,mid=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width]},h=mid(document.querySelector(`.hex[data-i="${M.boss(m)}"]`)),t=mid(document.querySelector('.token.chief'));return Math.abs(h[0]-t[0])<(M.cornered(m)?h[2]*.45:3)&&Math.abs(h[1]-t[1])<h[2]*.25}""", timeout=8000)
        assert p.locator('.hex.boss').count() == 1 and p.locator('.hex.boss').get_attribute('data-i') == str(game('M.boss(g.map)'))
    clock = lambda: p.locator('.act span').text_content(); told = lambda i: game(f'M.march(g.map,{i})'); turns = lambda n: f'{n} turn{"" if n == 1 else "s"}'
    name = lambda i: game(f'g.map.cells[{i}].name'); marks = lambda q: sorted(int(x) for x in p.evaluate(f"[...document.querySelectorAll('.hex{q}')].map(e=>e.dataset.i)"))
    def put(own, at, rest=0, hunted=0, chief=None):
        """These many systems closest to home are yours, and the fleet is in one of them."""
        l = p.evaluate("""([own,at,rest,hunted,chief])=>{const {M,state:g}=fleetGame;const m=handMade(g),h=M.home(m),d=M.steps(m,[h]);m.calm=99;
          const l=[h,...m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)&&i!==h).sort((a,b)=>d[a]-d[b]||b-a).slice(0,own)];for(const i of l.slice(1)){const c=m.cells[i];c.own=c.used=c.taken=true;delete c.guard}
          m.at=l[at];Object.assign(m.chief,{rest,hunted});if(chief!==null)m.chief.at=chief;g.scrap=80;fleetGame.state=g;fleetGame.map();return l}""", [own, at, rest, hunted, chief]); p.wait_for_timeout(500); stands(); return l
    # What it does next is drawn before you choose: the arrow into the system, which is marked, and where it will not come after that.
    def drawn():
        goal = game('M.goal(g.map)'); assert marks('.prey') == ([] if goal is None else [goal]) and p.locator('.trace .step').count() == (goal is not None) and p.locator('.trace i').count() == game('M.route(g.map).length'), (goal, marks('.prey'))
        assert marks('.safe') == game('M.goal(g.map)===g.map.at?M.mine(g.map).filter(i=>M.safe(g.map,i)).sort((a,b)=>a-b):[]')
        if goal is not None: assert game('M.near(g.map,M.boss(g.map)).includes(M.goal(g.map))'), 'one step'
        return goal
    # Without a finger on the map: the boss and its arrow are in the picture.
    def pictured():
        # The field rolls there softly, which takes longer on a busy machine.
        look = "(()=>{const f=document.querySelector('#map .field').getBoundingClientRect();return [...document.querySelectorAll('.trace .step,.token.chief')].every(e=>{const r=e.getBoundingClientRect(),y=r.top+r.height/2;return y>f.top+4&&y<f.bottom-4})})()"
        for _ in range(20):
            if p.evaluate(look): return
            p.wait_for_timeout(100)
        shot('arrow'); assert p.evaluate(look), (width, 'the arrow is seen')
    def about(n=None):
        way, at, hunt = game('M.route(g.map)'), game('g.map.at'), game("M.stage(g.map)==='hunt'"); togo = game('M.toGo(g.map)')
        return 'has caught you' if not togo else f"sets out in {turns(game('g.map.chief.rest'))}" if game('g.map.chief.rest') else ('comes for you next' if togo == 1 else f'is {turns(togo)} away') if way[-1] == at else f"{'burns' if hunt else 'takes'} {name(way[0])} next" if len(way) == 1 else f'strikes in {turns(min(togo, len(way)))}'
    def says(n, said):
        goal, hunt = game('M.goal(g.map)'), game("M.stage(g.map)==='hunt'")
        assert ('comes here next, and you meet it' if n['met'] else f"{'burns' if hunt else 'takes back'} {name(n['took'])}" if n['took'] is not None else 'finds nobody at Home' if n['idle'] else 'sets out' if game('g.map.chief.rest') else f'moves to {name(goal)}') in said, (n, said)
        if not game('g.map.chief.rest') and not n['met']: assert ('Then it comes for you here' if n['away'] == 1 else f"Then it has to go round: {turns(n['away'])} to you" if n['away'] >= 10 else f"Then it is {turns(n['away'])} away from you") in said, (n, said)
    picture = lambda: game('JSON.stringify([g.map.at,M.boss(g.map),M.goal(g.map),g.map.chief,g.map.cells.map(c=>[c.own,c.gone])])')
    # The rest of a round: both moves on the map, the refit, and another hand.
    def after(n):
        p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(600); assert game('!!g.spent') and [game('M.boss(g.map)'), game('M.cornered(g.map)')] == [n['at'], n['met']] and (n['met'] or [game('M.goal(g.map)'), game('M.toGo(g.map)')] == [n['next'], n['away']]); seen('#build .next'); was = picture(); coming = text('.coming b')
        assert about() in coming, (n, coming, about())
        tap('#build .next', 300); dealt(p); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500); assert picture() == was and not game('!!g.spent'), 'the next round begins as this one ended'; stands()
        if not n['met']: drawn(); pictured(); assert about() in clock(), (about(), clock())
        return n
    def wait(i, name_=''):
        n = told(i); says(n, on(i)); here = i == game('g.map.at'); assert ('Wait here' if here else 'Fly there') in text('#map .next'); drawn(); had = game('g.scrap'); size = p.locator('.hex.boss').bounding_box()['width']; tap('#map .next', 250)
        if p.locator('#pages button').count(): p.evaluate("document.querySelector('#pages button').click()") if name_ == 'moves' else None
        assert 'The enemy moves' in text('.choice') and abs(p.locator('.hex.boss').bounding_box()['width']-size) < 1, 'the map keeps its size'
        if name_: p.wait_for_timeout(950); shot(name_)
        n = after(n); assert game('g.scrap') == had+game('M.income(g)') and game('g.map.at') == i; return n
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # From the first map on it stands in its lair, and says when it sets out.
    p.evaluate(JOURNEY, [2, 300, 4]); p.evaluate(MAP, [1, ['fight', 'event'], False, 0, 0]); p.evaluate("()=>{const g=fleetGame.state;g.map.chief.rest=2;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500); stands()
    assert 'sets out in 2 turns' in clock() and 'sets out in 2 turns, and then comes for your systems' in text('.choice'), (clock(), text('.choice')); assert drawn() is None; seen('.act span'); assert p.evaluate("(()=>{const f=document.querySelector('#map .field').getBoundingClientRect();return [...document.querySelectorAll('.token')].every(e=>{const r=e.getBoundingClientRect();return r.top>=f.top&&r.bottom<=f.bottom})})()"), 'both ships are in the picture'; shot('gather')
    assert 'Sets out in 2 turns' in on(game('M.boss(g.map)')); tap('.plan .chief'); assert 'moves one system a turn and takes your closest ones back. After 3 systems it hunts you' in text('#sheet .clock') and 'shows its next move before you make yours' in text('#sheet .clock'); seen('#sheet .x'); shot('dossier'); tap('#sheet .x')
    assert wait(game('g.map.at'))['took'] is None and 'sets out in 1 turn' in clock()
    # It comes one system a turn, to what is closest to it. Behind it lies its trail, and what it did last is said.
    p.evaluate(JOURNEY, [9, 300, 4]); l = put(6, 1, 0, 1); assert about() in clock() and 'moves to' in text('.choice') and 'When it has taken 2 back it hunts you' in text('.choice'), (clock(), text('.choice')); drawn(); pictured(); shot('retake')
    for i in l: says(told(i), on(i))
    for i in game('M.open(g.map).filter(i=>i!==M.boss(g.map))'): says(told(i), on(i))
    shot('open'); far = game('M.route(g.map).length'); left = []
    for k in range(far):
        left.append(game('M.boss(g.map)')); n = wait(l[1], 'moves' if not k else ''); assert p.locator('.trace s').count() == min(4, k+1) and game('g.map.chief.path') == left[-4:], 'a dash for every step'
        assert (f"took {name(n['took'])} back" if n['took'] is not None else f"moved to {name(n['at'])}") in text('.choice'), text('.choice'); assert n['met'] or f"strikes in {turns(far-k-1)}" in clock() or k >= far-2, clock()
    assert n['took'] is not None and not game(f"g.map.cells[{n['took']}].own"); assert 'Wins the act' in on(n['took']) if p.locator('.hex.boss.open').count() else True; shot('took')
    # It comes for the fleet: the place to go to says its name, and is one.
    BESIDE = """soft=>{const {M,state:g}=fleetGame,m=g.map,free=k=>!m.cells[k].own&&m.cells[k].kind!=='boss';m.at=M.mine(m).find(i=>i!==M.home(m)&&M.near(m,i).some(free)&&M.mine(m).some(k=>k!==i&&!M.near(m,k).some(j=>M.near(m,i).filter(free)[0]===j)));m.chief.at=M.near(m,m.at).find(free);m.chief.path=[M.near(m,m.chief.at).find(free)??m.chief.at];if(soft)for(const c of m.cells)if(c.guard)Object.assign(c.guard,{level:.1});fleetGame.state=g;fleetGame.map()}"""
    l = put(6, 1, 0, 3); p.evaluate(BESIDE, False); p.wait_for_timeout(500); stands(); here = drawn(); pictured(); assert here == game('g.map.at') and 'comes for you next' in clock() and f'It comes to {name(here)} next, where you are' in text('.choice'), text('.choice')
    i = marks('.haven'); assert len(i) == 1 and text('.hex.haven .name') == name(i[0]) and f'Go to {name(i[0])}' in text('.choice'), text('.choice'); assert p.evaluate("(()=>{const e=document.querySelector('.hex.haven .name').getBoundingClientRect(),h=document.querySelector('.hex.haven').getBoundingClientRect();return e.left>=h.left-1&&e.right<=h.right+1})()"); seen('.hex.haven'); shot('haven')
    # Off in time: the boss burns the system that was left, and is as far away as was said.
    n = wait(i[0], 'dance'); assert n['took'] == here and game(f'!!g.map.cells[{here}].gone') and f'burned {name(here)}' in text('.choice'); free = n['away']-1; shot('danced')
    for k in range(free): assert not wait(i[0])['met'] and game('M.toGo(g.map)') == free-k
    assert drawn() == i[0] and 'comes for you next' in clock(); shot('last')
    if game('M.boss(g.map)') != here: assert 'It can not be taken back' in on(here); tap('#map .hex.on', 200)
    # The one who takes something new is on it when the next round begins, and the boss is where the arrow pointed.
    put(5, 1, 0, 3); p.evaluate(BESIDE, True); p.wait_for_timeout(500); stands(); here = drawn(); new = game('M.open(g.map).find(i=>i!==M.boss(g.map)&&g.map.cells[i].guard)')
    n = told(new); says(n, on(new)); assert not n['met']; tap('#map .both button:last-child', 900)
    if p.locator('#map').is_hidden() and not p.evaluate('!!fleetGame.live'): tap('#go', 300)
    p.wait_for_function('fleetGame.live', timeout=60000)
    for _ in range(3):
        if p.locator('#result .next').count() and p.locator('#result .next').is_visible(): break
        p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
    p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(700); assert f'burned {name(here)}' in text('#result .after') and 'is yours' in text('#result .after'), text('#result'); shot('told')
    # Both moves are seen on the map before the prize and the refit.
    tap('#result .next:not([disabled])', 1200)
    if p.locator('#result.promo:not([hidden])').count(): p.wait_for_selector('#result.promo .next:not([disabled])'); tap('#result .next', 1200)
    assert p.locator('#map.playing').is_visible() and p.locator('#result').is_hidden() and f'burned {name(here)}' in text('.choice'), text('.choice'); shot('after'); p.wait_for_selector('#map', state='hidden', timeout=9000); p.wait_for_timeout(500); assert p.evaluate("!document.querySelector('#build').hidden||!document.querySelector('#result').hidden"), 'and it goes on by itself'
    for _ in range(12):
        if p.locator('#build.open').is_visible(): break
        if p.locator('#result.losses:not([hidden])').count(): settle(p); continue
        if p.get_by_role('button', name='None of them').count(): p.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='None of them').click()"); p.wait_for_timeout(1000); continue
        tap('.three button.card >> nth=0' if p.locator('.three button.card').count() else '#result .next:not([disabled])', 1000)
    after({**n, 'met': False}); assert game('g.map.at') == new and game('M.boss(g.map)') == here and not game('M.pressed(g.map)') and 'has caught you' not in clock(); shot('taken')
    # No header runs into the name of the act, whoever the boss is and whatever it is about.
    for k in range(6):
        for rest, hunted in ((2, 0), (0, 1), (0, 3)):
            p.evaluate("([w,rest,hunted])=>{const g=fleetGame.state;g.battle=[2,2,9,9,16,21][w];g.route=[w<2?w:0,w===3?3:2,4,5];const m=handMade(g);Object.assign(m.chief,{rest,hunted});fleetGame.state=g;fleetGame.map()}", [k, rest, hunted]); p.wait_for_timeout(120)
            assert p.evaluate("(()=>{const r=q=>document.querySelector(q).getBoundingClientRect(),a=r('.act span'),h=r('#map h2'),m=r('#map .menu'),b=r('.act b');return a.bottom<=h.top+4&&a.right<=m.left+1&&(a.left>=b.right||a.top>=b.bottom-3)})()"), (width, clock())
    # A trader hides you as well as any other system, and still trades.
    p.evaluate(JOURNEY, [16, 300, 4]); p.evaluate("()=>{const {M,state:g}=fleetGame;const m=handMade(g);m.calm=99;m.cells.forEach((c,i)=>{if(i!==M.lair(m)&&c.kind!=='elite'){c.own=c.used=c.taken=true;delete c.guard}});m.at=m.cells.findIndex(c=>c.kind==='trade');Object.assign(m.chief,{rest:0,hunted:9});fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500); stands()
    said = on(game('g.map.at')); assert 'Wait here' in text('#map .next') and text('#map .deal') == 'Trade' and 'Trade first' in said; seen('#map .both button'); shot('trader'); tap('#map .deal', 700); assert p.locator('#map').is_hidden() or p.locator('#stop:not([hidden]),.stop:not([hidden])').count(); p.evaluate("()=>{const {state:g}=fleetGame;delete g.map.stop;fleetGame.state=g}"); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate(JOURNEY, [9, 300, 4]);
    # Whoever stays where the arrow points is caught there, and nobody else.
    l = put(6, 0, 0, 3); k = 0; far = game('M.toGo(g.map)')
    while not told(l[0])['met']: k += 1; assert k < 20; wait(l[0])
    assert k == far-1 == game('M.steps(g.map,[M.lair(g.map)])[M.home(g.map)]')-1, 'as far away as it looks'
    assert drawn() == l[0]
    # Struck first: it is met where it stands, for its own chance.
    if p.locator('.hex.boss.open').count(): said = on(game('M.boss(g.map)')); p.wait_for_function("/\\d+%/.test(document.querySelector('.ask .chance').textContent)"); assert 'The Warden' in said and 'Wins the act' in said; shot('strike'); tap('#map .both button', 900); assert text('#foe') == 'The Warden' and text('#go') == 'Attack'; tap('.where', 900)
    p.evaluate('fleetGame.map()'); p.wait_for_timeout(500); assert wait(l[0])['met'] and 'has caught you' in clock() and text('#map .both .next') in ('Defend', 'Play my hand'); seen('#map .both button'); shot('met')
    # Whoever goes for another page while the ships fly comes to what the order led to, and does not get past it.
    p.evaluate(MAP, [1, ['wreck'], False, 0, 0]); p.wait_for_timeout(400); on(game('M.open(g.map).find(i=>i!==M.boss(g.map))')); tap('#map .next', 700); p.evaluate("document.querySelector('#pages button').click()"); p.wait_for_timeout(700); assert game('g.map.stop.kind') == 'wreck' and p.locator('#map').is_hidden() and p.locator('#result.visit .search').is_visible(), 'the wreck is searched first'; shot('wreck'); p.evaluate("()=>{const {state:g,R}=fleetGame;delete g.map.stop;R.regroup(g);R.settled?.(g);fleetGame.state=g}"); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 300, 4])
    # The refit shows the map also to whoever has been caught.
    l = put(5, 1, 0, 3); p.evaluate(BESIDE, False); p.wait_for_timeout(500); on(game('g.map.at')); tap('#map .next', 700); p.mouse.click(5, 5) if not small else p.touchscreen.tap(5, 5); p.wait_for_selector('#build.open:not([hidden])', timeout=3000); p.wait_for_timeout(700); assert 'has caught you' in text('.coming')
    tap('#build .glance', 900); assert 'has caught you' in text('.choice') and text('#map .both') == 'Back to Refit'; p.wait_for_function("/\\d+%/.test(document.querySelector('.ask .chance').textContent)", timeout=40000); seen('#map .both button'); shot('caught'); tap('#map .next', 700); assert p.locator('#build.open').is_visible(); p.evaluate("()=>{const {state:g,R}=fleetGame;g.map.aim=null;R.deal(g);fleetGame.state=g}"); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 300, 4])
    # A look at the hand does not leave the arrow outside the picture.
    l = put(6, 0, 0, 1); on(l[0]); tap('#map .fleet', 900); tap('.where', 900); assert p.locator('#map').is_visible(); pictured(); shot('back')
    # The refit shows the same map, to plan ahead.
    l = put(5, 1, 0, 1); n = told(l[1]); on(l[1]); tap('#map .next', 700); p.mouse.click(5, 5) if not small else p.touchscreen.tap(5, 5); p.wait_for_selector('#build.open:not([hidden])', timeout=3000); p.wait_for_timeout(700); assert about() in text('.coming'), text('.coming')
    tap('#build .glance', 800); assert p.locator('#map .hex.boss').get_attribute('data-i') == str(n['at']); stands(); drawn(); p.wait_for_function("[...document.querySelectorAll('.hex.open.held .chance')].every(e=>/^\\d+%$/.test(e.textContent))", timeout=40000); shot('look'); tap('#map .next', 700)
    tap('#build .next', 300); dealt(p); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500); stands(); assert game('M.boss(g.map)') == n['at']
    # Closed and opened again, it is where it was, also when it has just caught you.
    p.evaluate("()=>{const {M,state:g}=fleetGame,m=g.map;Object.assign(m.chief,{from:M.near(m,m.at).find(i=>!m.cells[i].own),at:m.at,hunted:1});m.aim={to:m.at,last:true};fleetGame.state=g}"); kept = game('JSON.stringify(g.map.chief)'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert game('JSON.stringify(g.map.chief)') == kept; put(5, 1, 0, 1)
    was = game('[M.boss(g.map),g.map.at,M.toGo(g.map)]'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700)
    if p.locator('#map').is_hidden(): p.evaluate('fleetGame.map()'); p.wait_for_timeout(500)
    stands(); assert game('[M.boss(g.map),g.map.at,M.toGo(g.map)]') == was
    p.close()


def campaign(width, height, b, errors):
    """The maps that are drawn for every war: nothing jumps or is cut on any of them, and a place and its task are told on the map, on the board, in the battle and after it."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-campaign-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, wait=600): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q):
        for _ in range(12):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.className+' '+e.textContent)", q)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 600, 5]); p.evaluate('window.freshMaps=true')
    # Maps of every act. Each system is tapped: the map stays where it is, the panel keeps its height, and there is a button.
    out = p.evaluate("""async small=>{const {M}=fleetGame,bad=[],shapes=new Set();let named=0,maps=0,panels=0,least=999,far=0;const end=performance.now()+26000,wait=()=>new Promise(r=>requestAnimationFrame(r));
      for(let k=0;k<48&&(performance.now()<end||k<8);k++){const g=fleetGame.state;g.battle=[5,9,16,22][k%4];g.maps=k%4;g.route=[[0,1,6],[2,3,7],[4,8],[5,9]].map(l=>l[Math.floor(k/4)%l.length]);delete g.map;delete g.over;const m=M.realm(g),h=M.home(m);m.calm=99;
        // The fleet has been around for a while.
        for(let n=0;n<k%5*2;n++){const i=M.open(m).find(i=>i!==M.boss(m));if(i===undefined)break;const c=m.cells[i];c.own=c.used=c.taken=true;delete c.guard;m.at=i;}
        if(k%3===1){m.chief.rest=0;m.chief.hunted=k%2*M.planOf(m).back;}fleetGame.state=g;fleetGame.map();await wait();maps++;shapes.add(m.plan.shape);
        const map=document.querySelector('#map'),field=map.querySelector('.field'),panel=map.querySelector('.choice'),tall=[],where=`${m.plan.shape} in act ${k%4+1}`;
        const all=[...map.querySelectorAll('.hex')],rim=all.map(e=>e.getBoundingClientRect());least=Math.min(least,...rim.map(r=>r.width));far=Math.max(far,field.scrollHeight-field.clientHeight);
        if(rim.some(r=>r.left<-1||r.right>innerWidth+1))bad.push(`${where} is wider than the screen`);
        // Every system but the one the boss is in has its name on it, inside its six sides and clear of all else in it.
        for(const h of all){const n=h.querySelector('.name'),q=document.createRange(),b=h.getBoundingClientRect(),c=m.cells[+h.dataset.i];if(!n){if(!h.matches('.boss'))bad.push(`${where}: ${c.name} has no name`);continue;}q.selectNodeContents(n);const r=q.getBoundingClientRect(),size=parseFloat(getComputedStyle(n).fontSize);
          if(n.textContent!==c.name)bad.push(`${where}: ${c.name} is called ${n.textContent}`);if(size<9.4||r.left<b.left+1||r.right>b.right-1)bad.push(`${where}: ${c.name} is ${size} px and ${Math.round(r.width)} of ${Math.round(b.width)} wide`);named++;
          // Inside the hexagon: the narrower it gets, the less wide a thing may be.
          const wide=y=>b.width*Math.min(1,Math.min(y-b.top,b.bottom-y)/(b.height/4));
          for(const x of h.querySelectorAll('svg,.chance,.yield')){if(!x.getClientRects().length)continue;q.selectNodeContents(x);const o=x.matches('svg')?x.getBoundingClientRect():q.getBoundingClientRect(),mid=o.top+o.height/2;if(!o.width)continue;
            const over=Math.min(o.bottom,r.bottom)-Math.max(o.top,r.top),side=Math.min(o.right,r.right)-Math.max(o.left,r.left);if(over>r.height*.32&&side>1)bad.push(`${where}: ${x.className.baseVal??x.className} lies ${Math.round(over)} px over ${c.name} (${h.className})`);
            if(Math.max(b.left+b.width/2-o.left,o.right-b.left-b.width/2)*2>wide(mid)+3)bad.push(`${where}: ${x.className.baseVal??x.className} is cut at ${c.name} (${h.className})`);}}
        for(let i=0;i<all.length;i++){const hex=map.querySelector(`.hex[data-i="${i}"]`);hex.click();await wait();const e=map.querySelector('.hex[data-i="0"]').getBoundingClientRect(),r=map.querySelector('.cells').getBoundingClientRect();
          panels++;tall.push(Math.round(panel.getBoundingClientRect().height));if(Math.abs(e.width-rim[0].width)>.5)bad.push(`${where}: the map changes its size at ${i} (${m.cells[i].kind}), ${tall.at(-1)} for ${tall[0]}: ${panel.innerText}`);
          const l=[...map.querySelectorAll('.both button')].filter(b=>!b.disabled&&b.getBoundingClientRect().width>60);if(!l.length)bad.push(`${where}: no way on from ${i}`);
          for(const x of panel.querySelectorAll('p,b,span,small'))if(x.offsetWidth&&x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).display!=='inline')bad.push(`${where}: cut at ${i}: ${x.textContent}`);
          if(/undefined|NaN|\\[object/.test(map.innerText))bad.push(`${where}: ${panel.innerText}`);const foot=map.querySelector('footer').getBoundingClientRect();if(foot.bottom>innerHeight+1)bad.push(`${where}: under the edge at ${i} by ${Math.round(foot.bottom-innerHeight)}: ${panel.innerText}`);}
        if(bad.length>12)break;await new Promise(r=>setTimeout(r));}
      return {bad:[...new Set(bad)].slice(0,12),maps,named,panels,least,far,shapes:[...shapes]}}""", small)
    print('  ', width, {k: v for k, v in out.items() if k != 'bad'}); shot('map'); assert not out['bad'], (width, '\n'.join(out['bad'])); assert out['least'] >= 44 and len(out['shapes']) >= 4, out
    # Every place and every task, from the map to the end of the battle.
    grounds, tasks = ['nebula', 'belt', 'mines', 'storm', 'narrow', 'well', 'heat', 'dust'], ['escort', 'hold', 'hunt', 'chase', 'waves', 'fort']
    for k, (ground, task) in enumerate([(g, tasks[i % 6]) for i, g in enumerate(grounds)]):
        name = p.evaluate("""([ground,task])=>{const {M}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null});Object.assign(g.seen,{escort:1,hunt:1});delete g.over;delete g.map;delete g.spent;fleetGame.state=g;const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];
          c.kind='fight';c.n=g.battle;c.ground=ground;c.guard={n:c.n,kind:'fight',of:1,pic:m.pic,place:1,ground,task};delete c.perk;delete c.gate;const s=fleetGame.state;fleetGame.state=s;fleetGame.map();return i}""", [ground, task]); p.wait_for_timeout(500)
        tap(f'#map .hex[data-i="{name}"]', 300); assert p.locator('#map .site span').count() == 2; seen('#map .site,#map .both button'); assert not cut('#map .choice *'), (width, ground, task, cut('#map .choice *'))
        tap('#map .site', 700); assert p.locator('#sheet .panel').is_visible() and 'undefined' not in text('#sheet .panel') and 'NaN' not in text('#sheet .panel'); assert not cut('#sheet .panel p,#sheet .panel b,#sheet .panel h2'), cut('#sheet .panel p,#sheet .panel b,#sheet .panel h2')
        if k < 6: shot(f'brief-{task}')
        tap('#sheet .x', 700); assert p.locator('#sheet').is_hidden() and p.locator('#map').is_visible(); tap('#map .both .fleet' if p.locator('#map .both .fleet').count() else '#map .both .next', 900)
        assert p.locator('#site').is_visible(); seen('#site,#foe'); assert not cut('#site,#site *'), cut('#site,#site *'); assert p.locator('.ship.guest').count() == (2 if task == 'hunt' else 1 if task == 'escort' else 0), (task, p.locator('.ship.guest').count())
        # What the task is about is told on the ship itself.
        assert [' '.join(text(f'.ship .sink >> nth={i}').split()) for i in range(p.locator('.ship .sink').count())] == {'escort': ['Protect 30 s'], 'hunt': ['Sink · 14 s', 'Sink'], 'chase': ['Sink in 26 s']}.get(task, []); seen('.ship .sink') if p.locator('.ship .sink').count() else None
        if task in ('escort', 'hunt', 'waves') and k < 6: shot(f'board-{task}')
        tap('#site', 700); assert p.locator('#sheet .panel').is_visible(); tap('#sheet .x', 700)
        if k >= 6 and width != 390: continue
        p.evaluate("()=>{const g=fleetGame.state;for(const c of [g.flag,...g.cards])c.level=9;g.extra=30;fleetGame.R.auto(g);fleetGame.state=g}"); battle(p); p.wait_for_timeout(500)
        if task in ('escort', 'hold', 'hunt', 'chase', 'waves'): p.wait_for_function("!document.querySelector('#omen').hidden", timeout=60000); assert 'undefined' not in text('#omen') and 'NaN' not in text('#omen')
        shot(f'battle-{ground}-{task}'); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(500)
        assert 'undefined' not in text('#result') and 'NaN' not in text('#result'); seen('#result .next'); shot(f'end-{task}') if k < 6 else None
    # A battle that is nearly lost before it begins takes a second tap on the map, and no double tap will do.
    p.evaluate("""()=>{const {M,R}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null});for(const k of ['over','map','spent','fight'])delete g[k];for(const c of [g.flag,...g.cards])c.level=1;fleetGame.state=g;const s=fleetGame.state,m=M.realm(s),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight'),c=m.cells[i];c.n=s.battle;c.guard={n:c.n,kind:'fight',of:1,pic:m.pic,place:1,level:9};R.deal(s);R.clearBoard(s);R.auto(s,false);fleetGame.state=s;fleetGame.map();window.poor=i}"""); p.wait_for_timeout(500)
    tap(f"#map .hex[data-i=\"{p.evaluate('poor')}\"]", 300); p.wait_for_function("/^(Win chance|Survival) \\d+%$/.test(document.querySelector('#map .choice .chance')?.textContent)", timeout=60000); q = p.locator('#map .both .next'); assert text('#map .both .next') == 'Attack', text('#map .both .next')
    at = q.bounding_box(); at = at['x']+at['width']/2, at['y']+at['height']/2; hit = p.touchscreen.tap if small else p.mouse.click; hit(*at); hit(at[0]+40, at[1]); p.wait_for_timeout(900)
    assert re.fullmatch(r'Attack at \d%\?', text('#map .both .next')) and p.locator('#map').is_visible() and not p.evaluate('!!fleetGame.live'), text('#map .both .next'); shot('sure')
    # A tap that waits for the chance is called off when something else is done meanwhile.
    p.evaluate("()=>{const g=fleetGame.state;g.map.cells[poor].guard.level=.5;fleetGame.state=g;fleetGame.map();const next=()=>document.querySelector('#map .both .next');for(let n=0;n<2&&next()?.textContent.trim()!=='Attack';n++)document.querySelector(`#map .hex[data-i=\"${poor}\"]`).click();window.early=[next().textContent];next().click();early.push(next().getAttribute('aria-busy'));document.querySelector('#map .hex.ours').click()}"); assert p.evaluate('early') == ['Attack', 'true'], p.evaluate('early'); p.wait_for_timeout(3600); assert p.locator('#map').is_visible() and not p.evaluate('!!fleetGame.live')
    # Also when the chance is not there yet: the tap waits for it.
    p.evaluate("""()=>{const {M,R}=fleetGame,g=fleetGame.state;for(const k of ['over','spent','fight'])delete g[k];const i=M.open(g.map).find(i=>g.map.cells[i].guard?.kind==='fight'),c=g.map.cells[i];g.battle=g.best=9;c.n=9;c.guard={n:9,kind:'fight',of:2,pic:g.map.pic,place:1,level:8.5};R.deal(g);R.clearBoard(g);R.auto(g,false);window.poor=i}""")
    p.evaluate("()=>{fleetGame.state=fleetGame.state;fleetGame.map();document.querySelector(`#map .hex[data-i=\"${poor}\"]`).click();window.early=document.querySelector('#map .choice .chance').textContent;document.querySelector('#map .both .next').click()}"); p.wait_for_function("/^Attack at \\d%\\?$/.test(document.querySelector('#map .both .next').textContent)", timeout=20000); assert not re.search(r'\d', p.evaluate('early')) and not p.evaluate('!!fleetGame.live'), p.evaluate('early')
    # And when no answer comes it asks, and does not go on its own.
    p.evaluate("()=>{Worker.prototype.postMessage=()=>{};const g=fleetGame.state;g.map.cells[poor].guard.level=7.5;fleetGame.state=g;fleetGame.map();const next=()=>document.querySelector('#map .both .next');for(let n=0;n<2&&next()?.textContent.trim()!=='Attack';n++)document.querySelector(`#map .hex[data-i=\"${poor}\"]`).click();next().click()}")
    p.wait_for_timeout(1500); assert text('#map .both .next') == 'Attack' and not p.evaluate('!!fleetGame.live'); p.mouse.move(*at); p.mouse.down(); p.wait_for_function("document.querySelector('#map .both .next').textContent==='Attack now?'", timeout=10000)
    # A finger that was down already when the question came has not said yes to it.
    p.mouse.up(); p.wait_for_timeout(900); assert not p.evaluate('!!fleetGame.live') and text('#map .both .next') == 'Attack now?', text('#map .both .next')
    # Yes with the space bar, where there is one.
    if small: tap('#map .both .next', 1200)
    else: p.focus('#map .both .next'); p.keyboard.press('Space'); p.wait_for_timeout(1200)
    assert p.locator('#map').is_hidden()
    p.close()


def edges(width, height, b, errors):
    """Ember Gate from Refit. The field extends to the words, and a drag can bring every hexagon fully into view."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # Seven rows, a battle on the last one and the Eclipse five turns away.
    p.evaluate("""()=>{const {M,R}=fleetGame,g=R.fresh();let n=66;
      Object.assign(g,{battle:1,best:1,route:[1,3,4,5],scrap:20,spent:true,map:M.makeMap(0,1,()=>(n=n*16807%2147483647)/2147483647)});
      const m=g.map,i=M.open(m).find(i=>m.cells[i].kind==='fight'),c=m.cells[i];c.own=c.used=c.taken=true;delete c.guard;
      m.at=i;m.turn=1;m.chief.rest=0;m.news=['The Eclipse sets out'];fleetGame.state=g;fleetGame.build()}""")
    def press(q):
        (p.tap if small else p.click)(q); p.wait_for_timeout(550)
        p.wait_for_function("!document.querySelector('#map .cells').style.transform&&!document.querySelector('#map .zooming')")
    press('#build .glance')
    assert p.locator('#map.look .ask b').inner_text() == 'The Eclipse sets out'
    def view():
        s = p.evaluate("""()=>{const f=document.querySelector('#map .field'),r=f.getBoundingClientRect(),a=document.querySelector('#map .ask').getBoundingClientRect();
          const all=[...f.querySelectorAll('.hex')],visible=all.filter(e=>{const h=e.getBoundingClientRect();
            return h.left>=r.left-1&&h.top>=r.top-1&&h.right<=r.right+1&&h.bottom<=r.bottom+1&&e.contains(document.elementFromPoint(h.x+h.width/2,h.y+h.height/2));});
          return {gap:Math.round(a.left>=r.right?a.left-r.right:a.top-r.bottom),mask:getComputedStyle(f).maskImage,
            room:[r.x,r.y,r.width,r.height],all:all.length,visible:visible.map(e=>e.dataset.i),on:f.querySelector('.on')?.dataset.i??null,
            scope:document.querySelector('#map .scope').dataset.what}}""")
        # The footer itself always touched the field. Its first visible line was 174 px farther down.
        assert 0 <= s['gap'] <= (16 if width > height and height <= 520 else 8) and s['mask'] == 'none', (width, s)
        return s
    s = view(); assert len(s['visible']) == s['all'] and s['scope'] == 'zoomin', s
    press('#map .scope'); s = view(); assert s['scope'] == 'fit', s
    # Sweep the map with real drags. Locator.tap() alone would scroll the target into view for us.
    x, y, w, h = s['room']; seen = set(s['visible'])
    def drag(dx, dy):
        a = (x+w/2-dx/2, y+h/2-dy/2); z = (x+w/2+dx/2, y+h/2+dy/2)
        if small: stroke(p, a, z, 0, stall=0)
        else: p.mouse.move(*a); p.mouse.down(); p.mouse.move(*z, steps=8); p.mouse.up()
        s = view(); assert s['on'] is None, s
        seen.update(s['visible'])
    for _ in range(2): drag(.7*w, .7*h)
    for k in range(3):
        for _ in range(2): drag((1 if k%2 else -1)*.52*w, 0)
        if k < 2: drag(0, -.52*h)
    assert len(seen) == s['all'], (width, seen, s)
    press('#map .scope'); s = view(); assert len(s['visible']) == s['all'], s
    # The taller fleet description must not cover the system just chosen.
    last = '#map .hex.held:not(.boss) >> nth=-1'
    press(last)
    p.wait_for_function("/%$/.test(document.querySelector('#map .ask .chance').textContent)", timeout=30000)
    s = view(); assert s['on'] in s['visible'] and len(s['visible']) == s['all'] and s['scope'] == 'zoomin', s
    # Comparing it with a much shorter description does not move the map back and forth.
    home = p.locator('#map .hex.base'); was = home.bounding_box()
    for q in ('#map .hex.base', last):
        press(q); now = home.bounding_box()
        assert abs(was['y']-now['y']) < 2 and abs(was['width']-now['width']) < 1, (width, was, now)
    # And with a hand dealt, the same bottom row must clear the panel even up close.
    p.keyboard.press('Escape'); p.wait_for_timeout(350)
    p.evaluate("()=>{const {state:g,R}=fleetGame;R.deal(g);fleetGame.state=g;fleetGame.map()}")
    p.wait_for_timeout(700)
    # On a short phone the button would first zoom out to show the whole map.
    if p.locator('#map .scope').get_attribute('data-what') == 'fit': p.keyboard.press('+')
    else: press('#map .scope')
    p.wait_for_selector('#map .field.closer:not(.zooming)'); press(last)
    s = view(); assert s['on'] in s['visible'] and s['scope'] == 'fit', (width, s)
    p.close()


def lens(width, height, b, errors):
    """The map under the fingers: it starts whole, two fingers or the wheel come closer and a drag moves it, a drag chooses nothing, one button shows all of it again, and the small arrows say where the boss is going and when."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e))); c = p.context.new_cdp_session(p)
    shot = lambda name: p.screenshot(path=f'review/fleet-lens-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    # z: how much closer than at the start. out: what lies outside in all four directions.
    look = lambda: p.evaluate("""()=>{const f=document.querySelector('#map .field'),c=f.querySelector('.cells'),r=f.getBoundingClientRect(),l=[...f.querySelectorAll('.hex')].map(e=>e.getBoundingClientRect());
      return {z:+(c.style.getPropertyValue('--z')||1),w:l[0].width,room:[r.left,r.top,r.right,r.bottom],out:Math.max(r.left-Math.min(...l.map(q=>q.left)),r.top-Math.min(...l.map(q=>q.top)),Math.max(...l.map(q=>q.right))-r.right,Math.max(...l.map(q=>q.bottom))-r.bottom),on:document.querySelector('.hex.on')?.dataset.i??null,button:document.querySelector('.scope').title,tiny:c.matches('.tiny')}}""")
    mid = lambda i: p.evaluate("i=>{const r=document.querySelector(`#map .hex[data-i=\"${i}\"]`).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}", i)
    def still(a, z, by=2.5): assert max(abs(a[0]-z[0]), abs(a[1]-z[1])) < by, (width, a, z)
    # What lies in the middle.
    near_ = lambda: p.evaluate("(()=>{const f=document.querySelector('#map .field').getBoundingClientRect();let best=null,d=1e9;for(const e of document.querySelectorAll('#map .hex')){const r=e.getBoundingClientRect(),q=Math.hypot(r.x+r.width/2-f.x-f.width/2,r.y+r.height/2-f.y-f.height/2)/r.width;if(q<d){d=q;best=e.dataset.i}}return [best,d]})()")
    def touch(kind, *pts, first=0): c.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts, first)]})
    def drag(x, y, dx, dy, n=8):
        """Gives where the fleet was just before the hand let go."""
        if small: touch('touchStart', (x, y))
        else: p.mouse.move(x, y); p.mouse.down()
        for k in range(1, n+1): touch('touchMove', (x+dx*k/n, y+dy*k/n)) if small else p.mouse.move(x+dx*k/n, y+dy*k/n); p.wait_for_timeout(16)
        touch('touchEnd') if small else p.mouse.up()
    def closer(x, y, by):
        """by over 1 comes closer around that place, under 1 goes away from it."""
        if small:
            a, z = (30, 30*by) if by > 1 else (min(x, width-x)-6, (min(x, width-x)-6)*by); touch('touchStart', (x-a, y)); touch('touchStart', (x-a, y), (x+a, y))
            for k in range(1, 13): d = a+(z-a)*k/12; touch('touchMove', (x-d, y), (x+d, y)); p.wait_for_timeout(16)
            # While the fingers are down it is a picture that grows. It is laid out when they let go, and nothing jumps then.
            p.wait_for_timeout(60); p.evaluate('()=>new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)))'); i = near_()[0]; was = mid(i); wide = p.locator(f'#map .hex[data-i="{i}"]').bounding_box()['width']; touch('touchEnd'); p.wait_for_timeout(60); now = mid(i); still(now, was, 1.6); assert abs(p.locator(f'#map .hex[data-i="{i}"]').bounding_box()['width']-wide) < .4 and not p.evaluate("document.querySelector('#map .cells').style.transform||document.querySelector('#map .pin')"), (width, i, was, now)
        else:
            p.mouse.move(x, y); n = max(1, round(abs(math.log(by))/.16))
            for _ in range(n): p.mouse.wheel(0, -100 if by > 1 else 100); p.wait_for_timeout(16)
        p.wait_for_timeout(220)
    def press(x, y): p.touchscreen.tap(x, y) if small else p.mouse.click(x, y)
    def button(): e = p.locator('#map .scope').bounding_box(); press(e['x']+22, e['y']+22); p.wait_for_timeout(450); p.evaluate('()=>new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)))'); p.wait_for_function("!document.querySelector('#map .cells').style.transform&&!document.querySelector('#map .zooming')"); p.wait_for_timeout(50)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 600, 3]); p.evaluate('window.freshMaps=true')
    # Act 2 with three systems taken and the boss a long way off, as on Tobias's phone on 31 December 2026.
    fresh = """([own,long])=>{const {M}=fleetGame;for(let k=0;k<600;k++){const g=fleetGame.state;Object.assign(g,{battle:9,maps:1,route:[1,3,4,5]});for(const q of ['map','over','spent'])delete g[q];const m=M.realm(g);
      for(let n=0;n<own;n++){const i=M.open(m).find(i=>i!==M.boss(m)&&m.cells[i].kind==='fight');if(i===undefined)break;const c=m.cells[i];c.own=c.used=c.taken=true;delete c.guard;m.at=i;}
      Object.assign(m.chief,{rest:0,hunted:0});m.calm=99;if(M.route(m).length<long||m.cells.reduce((n,c)=>Math.max(n,c.r),0)<7)continue;fleetGame.state=g;fleetGame.map();return k}return null}"""
    assert p.evaluate(fresh, [3, 5]) is not None; p.wait_for_timeout(600)
    s = look(); at = game('g.map.at'); whole = s['out'] <= 0; assert whole == (width != 360) and s['w'] >= 44 and s['button'] == ('Zoom in' if whole else 'Show the whole map') and s['on'] is None, s; seen('#map .scope,#map .menu,.plan .chief,#map .both button'); shot('start')
    assert p.evaluate("(()=>{const s=document.querySelector('.scope').getBoundingClientRect();return [...document.querySelectorAll('.hex')].every(e=>{const r=e.getBoundingClientRect();return r.left>=s.right||r.right<=s.left||Math.max(r.top,document.querySelector('.field').getBoundingClientRect().top)>=s.bottom||r.bottom<=s.top})})()"), 'the button lies on no system'
    # Nothing lies outside, so there is nothing to move, and a finger that slips still presses.
    x0, y0, x1, y1 = s['room']; mx, my = (x0+x1)/2, (y0+y1)/2; was = mid(at)
    if whole: drag(mx, my, 40, 30); p.wait_for_timeout(120); still(mid(at), was, .6)
    # Closer: what is under the hand stays there.
    if not whole: p.locator(f'#map .hex[data-i="{at}"]').scroll_into_view_if_needed(); was = mid(at)
    fx = min(max(was[0], x0+90), x1-90); fy = min(max(was[1], y0+30), y1-30); closer(fx, fy, 1.7); s = look(); now = mid(at); assert 1.3 < s['z'] < 2.5 and s['out'] > 20 and s['button'] == 'Show the whole map' and s['on'] is None, s
    grew = s['z']; edge = lambda: p.evaluate("(()=>{const f=document.querySelector('#map .field');return [f.scrollLeft,f.scrollTop,f.scrollWidth-f.clientWidth,f.scrollHeight-f.clientHeight]})()"); e = edge()
    if whole and 2 < e[1] < e[3]-2 and (2 < e[0] < e[2]-2): still(now, [fx+(was[0]-fx)*grew, fy+(was[1]-fy)*grew], 4)
    shot('closer'); assert p.evaluate("(()=>{const n=[...document.querySelectorAll('.hex .name')].map(e=>parseFloat(getComputedStyle(e).fontSize));return Math.min(...n)})()") >= 9.5*min(grew, 1.3), 'the names grow'
    if height > 520: assert 0 <= p.locator('#map .ask').bounding_box()['y']-s['room'][3] <= 8, (width, 'space above the hand', s)
    # A drag moves it as far as the hand goes, and chooses nothing. The press right after it does, and moves nothing.
    e = edge(); dx = 60 if e[0] >= 62 else -60 if e[2]-e[0] >= 62 else 0; dy = 50 if e[1] >= 52 else -50; was = mid(at); drag(mx, my, dx, dy); now = mid(at); still(now, [was[0]+dx, was[1]+dy], 12); assert abs(now[1]-was[1]) > 35, (width, was, now)
    inside = lambda: p.evaluate("(()=>{const f=document.querySelector('#map .field').getBoundingClientRect();return [...document.querySelectorAll('#map .hex')].filter(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return x>f.left+20&&x<f.right-20&&y>f.top+20&&y<f.bottom-20}).map(e=>+e.dataset.i)})()")
    assert look()['on'] is None; i = inside()[0]; was = mid(i); press(*was); p.wait_for_timeout(300); s = look(); assert s['on'] == str(i) and s['z'] == grew, (width, i, s); still(mid(i), was, .6); seen('#map .both button,#map .choice p'); shot('chosen')
    # One finger that lets go of two leaves the other one moving it.
    if small:
        touch('touchStart', (mx-50, my)); touch('touchStart', (mx-50, my), (mx+50, my)); touch('touchMove', (mx-52, my), (mx+52, my)); touch('touchEnd', (mx-52, my)); p.wait_for_timeout(60); was = mid(at); down = edge()[1] > 30
        for k in range(1, 7): touch('touchMove', (mx+52, my+(5*k if down else -5*k)), first=1)
        touch('touchEnd'); still(mid(at), [was[0], was[1]+(30 if down else -30)], 3); assert look()['on'] == str(i)
    # Away again: never smaller than the whole map, however far the hand goes, and from there it is moved nowhere.
    for _ in range(3): closer(mx, my, .3)
    s = look(); assert s['out'] <= 1 and s['z'] <= 1 and s['button'] == 'Zoom in' and s['tiny'] == (s['w'] < 40), s; shot('whole'); was = mid(at); drag(mx, my, 40, -40); p.wait_for_timeout(100); still(mid(at), was, .6)
    # The button: closer to what is chosen, and back to all of it.
    button(); s = look(); assert (s['z'] > 1.2 if whole else s['z'] == 1) and s['out'] > 10 and s['button'] == 'Show the whole map' and s['on'] == str(i), s; q = mid(i); assert x0 < q[0] < x1 and y0 < q[1] < y1, (width, q); button(); s = look(); assert s['out'] <= 1 and s['button'] == 'Zoom in', s
    # Twice in a row is as good as once, also in the middle of a glide, and what the button shows is what it does when the panel has grown over the last row.
    for shows in ('Zoom in', 'Show the whole map'):
        was = look(); assert was['button'] == shows, was; e = p.locator('#map .scope').bounding_box(); press(e['x']+22, e['y']+22); p.wait_for_timeout(90); press(e['x']+22, e['y']+22); p.wait_for_timeout(700); s = look(); assert s['button'] != shows and ((s['w'] > was['w']*1.15) if shows == 'Zoom in' else s['out'] <= 1 and s['w'] >= 28), (width, 'pressed twice', shows, was, s)
    p.evaluate("document.querySelector('#map footer').style.paddingTop='17px'"); p.wait_for_timeout(120); was = look(); assert was['button'] == 'Zoom in'; button(); s = look(); assert s['w'] > was['w']*1.15, (width, was, s); p.evaluate("document.querySelector('#map footer').style.paddingTop=''"); button()
    # Whoever wants no motion gets none, and nothing jumps when the fingers let go.
    p.emulate_media(reduced_motion='reduce'); was = look(); q = inside(); q = mid(q[-1]); closer(min(max(q[0], x0+90), x1-90), min(max(q[1], y0+30), y1-30), 1.8); assert look()['w'] > was['w']*1.3, (width, was, look()); button(); assert look()['out'] <= 1; p.emulate_media(reduced_motion='no-preference')
    # Keys: closer, away, along it, and all of it. The arrow keys turn no page as long as the map goes on that way.
    if not small:
        # Nothing has the focus right after the deal.
        p.evaluate('document.activeElement.blur()'); assert p.evaluate('document.activeElement===document.body')
        for k in '+++++': p.keyboard.press(k)
        s = look(); assert s['z'] > 1.8, s; e = edge(); p.keyboard.press('ArrowUp'); p.keyboard.press('ArrowDown'); p.keyboard.press('ArrowDown'); assert edge()[1] >= e[1]; p.keyboard.press('-'); assert look()['z'] < s['z']; p.keyboard.press('0'); p.wait_for_timeout(500); assert look()['out'] <= 1 and p.locator('#map').is_visible()
        # The focus brings its system into the picture.
        for k in '+++': p.keyboard.press(k)
        for _ in range(6):
            p.keyboard.press('Tab'); i = p.evaluate("document.activeElement.closest('.hex')?.dataset.i??null")
            if i is not None: q = mid(i); assert y0-2 < q[1] < y1+2 and x0 < q[0] < x1, (i, q)
        p.keyboard.press('0'); p.wait_for_timeout(500)
    # The ships stay on their systems while the map grows under them.
    button(); off = p.evaluate("""async()=>{const {M,state:g}=fleetGame,b=document.querySelector('.scope'),h=document.querySelector(`.hex[data-i="${M.boss(g.map)}"]`),t=document.querySelector('.token.chief');let most=0;b.click();const end=performance.now()+600;
      while(performance.now()<end){await new Promise(requestAnimationFrame);const a=h.getBoundingClientRect(),c=t.getBoundingClientRect();most=Math.max(most,Math.abs(a.x+a.width/2-c.x-c.width/2)/a.width);}return most}"""); assert off < .06, (width, 'the ship lags behind', off)
    # An order from close by: all of it is seen first, then the ships fly, and the next hand begins with the whole map.
    if not look()['out'] <= 1: button()
    button(); assert look()['out'] > 10; to = game('M.home(g.map)===g.map.at?M.mine(g.map)[0]:M.home(g.map)'); p.locator(f'#map .hex[data-i="{to}"]').scroll_into_view_if_needed(); p.wait_for_timeout(100)
    if look()['on'] != str(to): press(*mid(to)); p.wait_for_timeout(300)
    assert 'Fly there' in text('#map .both .next') or 'Wait' in text('#map .both .next'), text('#map .both'); n = game('M.march(g.map,%d)' % to); (p.tap if small else p.click)('#map .both .next'); p.wait_for_timeout(900)
    if p.locator('#map.playing').count():
        s = look(); assert s['z'] <= 1 and (s['out'] <= 1 or not whole), s; shot('orders'); f = mid(game('g.map.at')); drag(mx, my, 30, 30)
    p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(700)
    # From the refit it is the same map, and its fingers.
    (p.tap if small else p.click)('#build .glance'); p.wait_for_selector('#map.look'); p.wait_for_timeout(500); s = look(); closer(mx, (s['room'][1]+s['room'][3])/2, 1.6); assert look()['z'] > s['z'] and look()['button'] == 'Show the whole map'; shot('look'); (p.tap if small else p.click)('#map .both .next'); p.wait_for_selector('#map', state='hidden'); p.wait_for_timeout(700)
    # The phone is turned while it is close by: what was in the middle still is, and nothing is lost.
    p.evaluate(fresh, [3, 5]); p.wait_for_timeout(500); at = game('g.map.at')
    if look()['out'] > 1: button()
    button()
    if small:
        was = near_(); p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(500); d = p.evaluate("i=>{const f=document.querySelector('#map .field').getBoundingClientRect(),r=document.querySelector(`#map .hex[data-i=\"${i}\"]`).getBoundingClientRect();return r.y+r.height/2>f.top&&r.y+r.height/2<f.bottom&&r.x+r.width/2>f.left&&r.x+r.width/2<f.right}", was[0]); assert d, (width, was); shot('turned'); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(400)
        # Turned right after it was opened, lying down first.
        p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(400); p.evaluate('fleetGame.map()'); p.wait_for_timeout(500); full = look()['out'] <= 1; was = near_(); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(500); s = look(); q = mid(was[0]); assert s['out'] <= 1 if full else s['room'][0] < q[0] < s['room'][2] and s['room'][1] < q[1] < s['room'][3], (width, full, s, q)
        # All of it, on a phone that is turned: still all of it.
        if look()['out'] > 1: button()
        assert look()['out'] <= 1; p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(500); s = look(); assert s['out'] <= 1 and s['button'] == 'Zoom in', (width, 'turned', s); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(500); assert look()['out'] <= 1, (width, look())
    # A mouse that is pressed at the edge and let go outside holds nothing when it comes back.
    else:
        if look()['out'] <= 1: button()
        s = look(); e = edge(); p.mouse.move(mx, s['room'][1]+2); p.mouse.down(); p.mouse.move(mx, s['room'][1]-30); p.mouse.up(); p.mouse.move(mx, my); p.mouse.move(mx+60, my+60); assert edge() == e and p.locator('#map .field.dragging').count() == 0, (e, edge())
        i = inside()[0]; press(*mid(i)); p.wait_for_timeout(200); assert look()['on'] == str(i)
    # The small arrows. There is one for every turn after the next, each lies clear of the names, and a system on the way says when.
    out = p.evaluate("""async()=>{const {M}=fleetGame,bad=[];let maps=0,arrows=0,told=0;const end=performance.now()+14000;
      for(let k=0;k<40&&(performance.now()<end||k<8);k++){const g=fleetGame.state;g.battle=[5,9,16,22][k%4];g.maps=k%4;g.route=[1,3,4,5];for(const q of ['map','over','spent'])delete g[q];const m=M.realm(g);m.calm=99;
        for(let n=0;n<k%4+1;n++){const l=M.open(m).filter(i=>i!==M.boss(m)),i=l[k%l.length];if(i===undefined)break;const c=m.cells[i];c.own=c.used=c.taken=true;delete c.guard;m.at=i;}
        Object.assign(m.chief,{rest:0,hunted:k%3});fleetGame.state=g;fleetGame.map();await new Promise(requestAnimationFrame);maps++;const map=document.querySelector('#map'),way=M.route(g.map),l=[...map.querySelectorAll('.trace i')];
        if(l.length!==way.length||l.some((e,i)=>!!e.querySelector('svg')!==i>0))bad.push([k,'arrows',l.length,way.length]);
        for(const [i,e] of l.entries()){arrows++;const a=e.getBoundingClientRect(),x=a.x+a.width/2,y=a.y+a.height/2,w=e.offsetWidth*(i?.36:.42),h=e.offsetWidth*.3;for(const n of map.querySelectorAll('.hex .name')){const q=document.createRange();q.selectNodeContents(n);const r=q.getBoundingClientRect(),over=Math.min(x+w,r.right)-Math.max(x-w,r.left),down=Math.min(y+h,r.bottom-2)-Math.max(y-h,r.top+2);if(over>2.5&&down>1.5)bad.push([k,i?'small':'next',n.textContent,+over.toFixed(1),+down.toFixed(1)]);}}
        // The same arrow stands before the words at the top, whatever the panel is about, and only when there are small ones.
        const top=map.querySelector('.act span'),r=top.getBoundingClientRect();if(!!top.querySelector('.pointer')!==way.length>1||r.right>map.querySelector('.plan .menu').getBoundingClientRect().left+1||(r.top<map.querySelector('.act b').getBoundingClientRect().bottom-3&&r.left<map.querySelector('.act b').getBoundingClientRect().right+4))bad.push([k,'the words at the top',top.textContent,way.length]);
        for(const [i,c] of way.entries()){const e=map.querySelector(`.hex[data-i="${c}"]`);if(!e.matches('.far'))continue;e.click();const said=map.querySelector('.choice').innerText;told++;if(!said.includes(i?`is due here in ${i+1} turns`:'comes here next'))bad.push([k,c,said]);}
        const off=[...map.querySelectorAll('.hex.far:not(.boss)')].find(e=>!way.includes(+e.dataset.i));if(off){off.click();if(/is due here in|comes here next/.test(map.querySelector('.choice').innerText))bad.push([k,'not on its way']);}
      }return {bad:bad.slice(0,12),maps,arrows,told}}"""); assert not out['bad'] and out['told'] > 5, (width, out); print('lens', width, out); shot('way')


def visits(width, height, b, errors):
    """The places without a battle: the button that leads on is as wide as its page and holds its words, and when it is awake one tap on it is enough, whatever was tapped before. The second of two taps never takes a page away."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-visits-{width}-{name}.png')
    p.route('**/*goatcounter*/**', lambda r: r.abort()); p.route('**/gc.zgo.at/**', lambda r: r.abort())
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 600, 5])
    # A fleet that every event has something for, and a deck that can spare a ship.
    p.evaluate("""()=>{const f=fleetGame,el=document.querySelector('#result'),rich=f.state;let id=rich.uid;const c=(kind,more)=>rich.cards.push({id:++id,kind,level:3,...more});
      for(const k of ['cruiser','cruiser','destroyer','destroyer','destroyer','medic','battleship','cruiser','destroyer'])c(k,{modules:[],hurt:.3});for(const k of ['fighters','bombers'])c(k,{modules:[]});for(const k of ['armour','shield','rail','flak','driver'])c(k);rich.uid=id;rich.scrap=300;f.state=rich;const snap=JSON.stringify({...f.state,spent:undefined});
      window.at=(kind,k,pic)=>{const g=JSON.parse(snap);if(pic){g.route=g.route.map(()=>pic);delete g.map;}g.seen.events=k===undefined?[]:[...Array(99).keys()].filter(i=>i!==k);document.querySelector('#map').hidden=document.querySelector('#build').hidden=true;f.state=g;f.to(kind);return f.state.map.stop?.event;};
      // Six of them belong to one sector each.
      window.pics={};for(let k=0;k<60;k++)for(const pic of [0,1,2,3,4,5,6,7,8,9])if(at('event',k,pic)===k){pics[k]={pic,title:el.querySelector('h1').textContent,n:el.querySelectorAll('.deals button').length};break;}
      window.ev=title=>{const k=+Object.keys(pics).find(k=>pics[k].title===title);at('event',k,pics[k].pic);};
      window.still=()=>{for(const a of el.querySelector('.panel').getAnimations())a.finish();};window.gone=()=>el.hidden||!el.classList.contains('visit');
      window.luck=Math.random;window.roll=x=>{Math.random=x===undefined?luck:()=>x;};
      window.wrong=what=>{const panel=el.querySelector('.panel'),b=el.querySelector('.next'),bad=[];still();if(!b)return [what+': no button'];
        const r=b.getBoundingClientRect(),q=panel.getBoundingClientRect(),say=x=>bad.push(`${what}: ${x}`),t=document.createRange();t.selectNodeContents(b);const w=t.getBoundingClientRect(),over=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
        if(Math.abs(r.left+r.right-q.left-q.right)>2)say(`not in the middle, ${Math.round(r.left-q.left)} px from the left and ${Math.round(q.right-r.right)} from the right`);if(r.width<q.width*.8)say(`${Math.round(r.width)} px wide of ${Math.round(q.width)}`);
        if(w.left<r.left+8||w.right>r.right-8||w.top<r.top||w.bottom>r.bottom||t.getClientRects().length>1)say('the words do not fit');if(r.top<0||r.left<0||r.right>innerWidth||r.bottom>innerHeight)say('outside the screen');
        for(const e of panel.querySelectorAll('.three .card,.stock .buy'))if(over(e.getBoundingClientRect(),r))say('over '+e.className);
        for(const c of panel.querySelectorAll('.three .card')){const a=c.querySelector('.plate'),d=c.querySelector('.gains');if(a&&d&&over(a.getBoundingClientRect(),d.getBoundingClientRect()))say('the hull is over a mark');const i=c.querySelector('.pic')?.getBoundingClientRect();if(!i||i.height<30)say(`a picture of ${Math.round(i?.height)} px`);}
        for(const [x,y] of [[.5,.5],[.03,.5],[.97,.5]]){const on=document.elementFromPoint(r.left+r.width*x,r.top+r.height*y);if(!b.contains(on))say(`covered by ${on?.className}`);}return bad;};}""")
    # Every event, both ways and with both kinds of luck, and the other places.
    got = p.evaluate("""()=>{const el=document.querySelector('#result'),bad=[];let pages=0;const look=what=>{pages++;bad.push(...wrong(what));},press=q=>{const b=el.querySelector(q);if(b.matches('.deals .improve,.deals .retire')&&!b.textContent.includes('for free'))bad.push(q+' is not offered');b.disabled=false;b.click();};
      for(const [k,{pic,title,n}] of Object.entries(pics))for(let i=0;i<n;i++)for(const x of [0,.999]){at('event',+k,pic);const o=el.querySelectorAll('.deals button')[i];roll(x);o.disabled=false;o.click();roll();if(!gone()&&el.querySelector('.next'))look(`${title} ${i} ${x?'lost':'won'}`);}
      at('trade');look('trade');at('wreck');look('wreck');roll(0);press('.search');look('wreck, one door');press('.search');look('wreck, two doors');press('.search');look('wreck, the last door');at('wreck');press('.search');roll(.999);press('.search');roll();look('wreck, trap');
      at('yard');press('.improve');look('yard, improve');at('yard');press('.retire');look('yard, retire');
      at('dock');still();for(const b of el.querySelectorAll('.deals button')){const r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.width<120)bad.push('dock: a choice is out of sight');}
      return {bad:[...new Set(bad)],events:Object.keys(pics).length,pages};}""")
    assert got['events'] == 25 and got['pages'] > 40, (width, got); assert not got['bad'], (width, len(got['bad']), got['bad'][:8])
    p.evaluate("()=>{window.log=[];for(const t of ['pointerdown','click'])addEventListener(t,e=>log.push([t,e.timeStamp]),true)}")
    press = lambda x, y: (p.touchscreen.tap if small else p.mouse.click)(x, y)
    awake = "()=>{const b=document.querySelector('#result .next');return b&&!b.disabled}"
    def box(q, i=0): p.evaluate('still()'); r = p.locator(q).nth(i).bounding_box(); return r['x'], r['y'], r['width'], r['height']
    def opened(title, luck=None):
        """The choices, awake, and how the gamble will go."""
        p.evaluate("([t,x])=>{t==='wreck'?at('wreck'):ev(t);still();log.length=0;roll(x??undefined)}", [title, luck]); p.wait_for_function("!document.querySelector('.deals button').disabled")
    def paid(): opened('Deserters'); x, y, w, h = box('.deals button'); press(x+w/2, y+h/2); p.wait_for_selector('#result .next'); return x+w/2, y+h/2
    first = paid(); p.wait_for_timeout(500); x, y, w, h = box('#result .next'); shot('deserters')
    # Anywhere on it, and just under it, where a browser takes a finger for the button.
    for what, px, py in (('middle', x+w/2, y+h/2), ('left end', x+12, y+h/2), ('right end', x+w-12, y+h/2), ('upper edge', x+w/2, y+3), *((('just under', x+w/2, y+h+2),) if small else ())):
        paid(); p.wait_for_function(awake); p.evaluate('still(),log.length=0'); press(px, py); p.wait_for_timeout(300)
        assert p.evaluate('gone()'), (width, 'one tap is not enough', what); assert p.evaluate("log.filter(l=>l[0]==='pointerdown').length") == 1; assert p.evaluate('!fleetGame.state.map.stop')
    # Nor is one lost that waits behind a page that hangs just when its buttons wake.
    p.evaluate("()=>{ev('Deserters');setTimeout(()=>{const t=performance.now();while(performance.now()-t<1000);},100)}")
    p.wait_for_timeout(600); press(*first); p.wait_for_timeout(900); assert p.locator('#result .next').count() == 1, (width, 'a busy page loses the tap')
    # Where the choice was the button may lie now. Two fast taps leave the page that came, also when the
    # second goes up to 70 px aside. As soon as the button is seen to be awake one tap at the very same place leads on.
    over = aside = 0
    for title, luck, q, i in (('Deserters', None, '.deals button', 0), ('Deserters', .999, '.deals button', 1), ('The gambler', .999, '.deals button', 0), ('The duel', .999, '.deals button', 0), ('wreck', .999, '.search', 0)):
        opened(title, luck); old = box(q, i); p.evaluate("([q,i])=>document.querySelectorAll('#result '+q)[i].click()", [q, i]); new = box('#result .next')
        # A place in the old button and one in the new: the same, and about 65 px from each other.
        cx, cy = new[0]+new[2]/2, new[1]+new[3]/2; pairs = []
        top, low = max(old[1], new[1]), min(old[1]+old[3], new[1]+new[3])
        if low-top > 8: pairs.append(((cx, (top+low)/2), (cx, (top+low)/2))); pairs.append(((cx-32, (top+low)/2), (cx+33, (top+low)/2)))
        else:
            gap = (old[1]+old[3]-4)-(new[1]+4) if old[1] < new[1] else (new[1]+new[3]-4)-(old[1]+4)
            if abs(gap) < 65: d = (65**2-gap**2)**.5; pairs.append(((cx-d/2, old[1]+old[3]-4 if old[1] < new[1] else old[1]+4), (cx+d/2, new[1]+4 if old[1] < new[1] else new[1]+new[3]-4)))
        for one, two in pairs:
            for wait in (0, 180):
                for _ in range(6):
                    opened(title, luck); press(*one); p.wait_for_timeout(wait); p.evaluate('still()') if wait else None; press(*two); t = p.evaluate("log.filter(l=>l[0]==='pointerdown').map(l=>l[1])"); p.wait_for_timeout(450)
                    if len(t) == 2 and t[1]-t[0] < 340: break
                else: raise AssertionError((width, title, 'the two taps never came soon enough', t))
                assert p.evaluate('!gone()&&!!fleetGame.state.map.stop'), (width, title, i, one, two, t[1]-t[0], 'a double tap went past what came of it'); aside += one != two
            opened(title, luck); press(*one); p.wait_for_function(awake); p.evaluate('still()'); press(*two); p.wait_for_timeout(300); assert p.evaluate('gone()'), (width, title, one, two, 'awake, and a tap does nothing'); over += one == two
    p.evaluate('roll()'); assert aside > 1 and over, (width, aside, over, 'nothing was tried')


def freight(width, height, b, errors):
    """A battle about a freighter: told before the first one, whichever way it is reached, then seen and counted down in the battle, with nothing on top of anything else."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-freight-{width}-{name}.png'); text = lambda q: ' '.join(p.locator(q).first.inner_text().split())
    def tap(q, wait=600): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    def place(task, met=False):
        p.evaluate("""([task,met])=>{const {M,R}=fleetGame,g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null,extra:30});for(const k of ['over','map','spent','fight'])delete g[k];for(const k of ['escort','hunt'])if(met)g.seen[k]=1;else delete g.seen[k];for(const c of [g.flag,...g.cards]){c.level=9;delete c.hurt;delete c.down;}
          fleetGame.state=g;const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];c.kind='fight';c.n=g.battle;delete c.perk;delete c.gate;delete c.ground;c.guard={n:c.n,kind:'fight',of:1,pic:m.pic,place:1,task,level:3};
          const s=fleetGame.state;R.deal(s);R.clearBoard(s);R.auto(s,false);fleetGame.state=s;fleetGame.map();window.there=i}""", [task, met]); p.wait_for_timeout(500); tap(f"#map .hex[data-i=\"{p.evaluate('there')}\"]", 300)
    # What lies on what, of all that is written over a battle.
    lies = lambda: p.evaluate("""()=>{const l=['.sides','#omen','#news>div','#focus','.tools button','#reel','#tear','#steer .rise','#stick'].flatMap(q=>[...document.querySelectorAll('#hud '+q)].map(e=>[q,e])).filter(([,e])=>e.getClientRects().length&&+getComputedStyle(e).opacity>.05&&getComputedStyle(e).visibility!=='hidden').map(([q,e])=>[q,e.getBoundingClientRect()]).filter(([,r])=>r.width&&r.height),bad=[];
      for(let i=0;i<l.length;i++)for(let k=0;k<i;k++){const [a,x]=l[i],[b,y]=l[k];if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>1&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>1)bad.push(a+' on '+b);}
      for(const e of document.querySelectorAll('#hud .tools button')){const r=e.getBoundingClientRect();if(r.width&&(r.left<-.5||r.right>innerWidth+.5))bad.push(e.id+' outside');}
      for(const [q,r] of l)if(r.left<-.5||r.right>innerWidth+.5||r.top<-.5||r.bottom>innerHeight+.5)bad.push(q+' outside');return bad}""")
    def clear():
        # What fades away as another view comes gets the time for it.
        for _ in range(10):
            out = lies()
            if not out: return out
            p.wait_for_timeout(100)
        return out
    say = lambda: p.evaluate("()=>{const n=document.createElement('div');n.className='bad';n.innerHTML='Your cruiser breaks up<small>It fell below half hull</small>';const l=document.querySelector('#news');while(l.children.length>1)l.lastChild.remove();l.prepend(n)}")
    where = lambda: p.evaluate("()=>{const l=fleetGame.live,u=l.record.units.find(u=>u.guest).ship,q=u.pos.clone().project(fleetGame.theatre.eye);return [(q.x+1)/2,(1-q.y)/2,q.z<1]}")
    def at(t): p.evaluate(f'fleetGame.theatre.seek({t})'); p.wait_for_timeout(260)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [9, 600, 5]); p.evaluate('window.freshMaps=true')
    # To the board: the page about it lies there, and the second tap of a double tap starts nothing.
    place('escort'); tap('#map .both .fleet', 1200); assert p.locator('#sheet.ferry .panel').is_visible(), width
    said = text('#sheet .panel'); assert 'Keep the freighter alive' in said and '30 s, then it jumps' in said and 'If it is lost' in said and 'not the game while your flagship lives' in said, said
    assert 'Bring' not in said and 'undefined' not in said; seen('#sheet .next,#sheet .x,#sheet .laden'); shot('told'); assert text('#sheet .next') == 'Got it'
    q = p.locator('#sheet .next').bounding_box(); q = q['x']+q['width']/2, q['y']+q['height']/2; hit = p.touchscreen.tap if small else p.mouse.click; p.wait_for_timeout(500); hit(*q); hit(*q); p.wait_for_timeout(900)
    assert p.locator('#sheet').is_hidden() and not p.evaluate('!!fleetGame.live') and p.locator('#map').is_hidden(), width
    assert text('.ship .sink') == 'Protect 30 s'; seen('.ship .sink'); shot('board')
    # No ship of yours is said to help guns that it does not have.
    assert p.evaluate("fleetGame.state.seen.escort") == 1
    # Told once. After that it lies behind the name of the task, with the cards that answer it.
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700); p.evaluate('window.freshMaps=true')
    if p.locator('#map').is_visible(): tap('#map .both .fleet', 1200)
    assert p.locator('#sheet').is_hidden(), text('#sheet'); tap('#site', 800); assert 'Bring' in text('#sheet .panel') and not p.locator('#sheet .next').count(); seen('#sheet .x'); shot('again'); tap('#sheet .x', 700)
    # The battle: the freighter comes into sight, and what has to be done with it is said over it.
    p.evaluate('fleetGame.theatre.rate?.(1)'); tap('#go', 100); p.wait_for_function('fleetGame.live&&document.querySelector("#jump").hidden', timeout=60000)
    at(3.6); assert p.evaluate('fleetGame.theatre.mode') == 'cargo', p.evaluate('fleetGame.theatre.mode'); x, y, near = where(); assert near and .15 < x < .85 and .1 < y < .9, (width, x, y)
    assert text('#omen') == 'Keep the freighter alive It jumps to safety in 30 s', text('#omen'); bad = clear(); assert not bad, (width, bad); shot('comes')
    # In the view of the whole field it stands beside the others, also on a narrow screen. Another view may come first.
    for t in (7.4, 8.2, 9, 10, 11, 12.5, 14, 16, 18, 20):
        at(t)
        if p.evaluate('fleetGame.theatre.mode') == 'line': break
    assert p.evaluate('fleetGame.theatre.mode') == 'line'; x, y, near = where(); assert near and .03 < x < .97 and .1 < y < .9, (width, 'the freighter is outside the wide view', t, x, y)
    assert re.fullmatch(r'Freighter jumps in \d+ s \d+%', text('#omen')), text('#omen'); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, bad); shot('begun')
    # Followed, as on Tobias's phone on 31 December 2026, where the news lay under the countdown.
    p.evaluate("()=>fleetGame.theatre.pilot.focus(fleetGame.live.record.units.find(u=>u.guest).ship)"); p.wait_for_timeout(1100); say(); p.wait_for_timeout(150); bad = clear(); assert not bad, (width, bad)
    box = text('#focus'); assert 'Your freighter' in box and re.search(r'Charging its jump \d', box) and 'Holding fire' not in box and 'damage' not in box and not re.search(r'(^|[^a]) repair ship', box.replace('mended by a repair ship', '')), box; shot('follow')
    p.evaluate("()=>{fleetGame.theatre.fly(true)}"); p.wait_for_timeout(500); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, 'free', bad)
    tap('#hold', 400); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, 'held', bad); shot('held'); tap('#hold', 300)
    p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(500); shot('end')
    # Played again it says the same, above the line of time.
    tap('#result .again' if p.locator('#result .again').count() else '#result button:has-text("Replay")', 900); p.wait_for_function("!document.querySelector('#reel').hidden", timeout=60000); at(9); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, 'replay', bad); assert 'Freighter jumps in' in text('#omen'); shot('replay')
    # Also when you fly yourself in it, or follow a ship: the news keeps below the countdown and off the bars.
    p.evaluate("()=>fleetGame.theatre.pilot.focus(fleetGame.live.record.units.find(u=>u.guest).ship)"); p.wait_for_timeout(900); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, 'followed in the replay', bad); shot('replay-follow')
    p.evaluate("()=>{fleetGame.theatre.fly(false)}"); p.wait_for_timeout(200); p.evaluate("()=>{fleetGame.theatre.fly(true)}"); p.wait_for_timeout(500); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, 'flown in the replay', bad)
    tap('#done', 900); p.evaluate('fleetGame.state=fleetGame.state')
    told = lambda k: p.evaluate(f"[fleetGame.state.seen.{k}??0,document.querySelector('#sheet').matches('.ferry')&&!document.querySelector('#sheet').hidden]")
    # Turned away from before it could be read it has not been told, and comes again. Two pages in a row, as fast as they can be pressed.
    place('hunt'); p.evaluate("()=>{const b=k=>document.querySelector(`#pages [data-p=\"${k}\"]`);b(2).click();b(1).click()}"); p.wait_for_timeout(900); assert p.locator('#map').is_visible() and told('hunt') == [0, False], (width, told('hunt'))
    p.evaluate("document.querySelector('#pages [data-p=\"2\"]').click()"); p.wait_for_timeout(1300); assert told('hunt') == [0, True], (width, told('hunt'))
    # Nor when the page is loaded again under it. Then it stands on the board, whatever page was left.
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(900); p.evaluate('window.freshMaps=true')
    if p.locator('#map').is_visible(): tap('#map .both .fleet', 1300)
    assert told('hunt') == [0, True], (width, told('hunt')); p.keyboard.press('Escape'); p.wait_for_timeout(500); assert told('hunt') == [1, False], (width, told('hunt'))
    # Two transports, loaded in two ways (t1593): seen on the board, and the same two in the battle.
    p.wait_for_function("document.querySelectorAll('#board .guest .vessel[data-on]').length===2", timeout=60000); p.wait_for_timeout(400)
    apart = p.evaluate("""()=>{const [a,b]=[...document.querySelectorAll('#board .guest .vessel')].map(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data);let n=0,d=0;for(let i=0;i<a.length;i+=4)if(a[i+3]>200||b[i+3]>200){n++;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)d++;}return a.length===b.length?d/n:1}"""); assert apart > .15, (width, 'the same transport twice', apart)
    loads = p.evaluate("[...document.querySelectorAll('#board .guest .vessel')].map(c=>+(c.dataset.load??0)).sort().join()"); shot('two')
    # The page that opens from one of them shows that one, not the other (Codex).
    for i in range(2):
        b = p.locator('#board .guest').nth(i); own = b.locator('.vessel').get_attribute('data-load'); (b.tap if small else b.click)(); p.wait_for_timeout(800); assert p.locator('#sheet .laden .vessel').get_attribute('data-load') == own, (width, i, own); tap('#sheet .x', 900)
    p.evaluate("()=>{const s=fleetGame.state;s.extra=30;for(const c of [s.flag,...s.cards])c.level=9;fleetGame.state=s}"); p.wait_for_timeout(300); tap('#go', 100); p.wait_for_function('fleetGame.live&&document.querySelector("#jump").hidden', timeout=60000)
    fought = p.evaluate("(()=>{const l=fleetGame.live;return [l.record.units.filter(u=>u.guest).map(u=>u.ship.load).sort().join(),l.e.name,JSON.stringify(l.record.at)]})()"); assert fought[0] == loads, (width, loads, fought)
    p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(300)
    # Read on the map it has been told as well.
    place('escort'); tap('#map .site', 800); assert told('escort') == [0, True]; tap('#sheet .x', 700); assert told('escort') == [1, False]; tap('#map .both .fleet', 1300); assert told('escort') == [1, False], (width, 'told twice')
    # A fleet that can not go yet is told on the way to the board, not when it goes.
    place('escort'); p.evaluate("()=>{const g=fleetGame.state;g.extra=-3;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(400); tap(f"#map .hex[data-i=\"{p.evaluate('there')}\"]", 300)
    for _ in range(2):
        if p.locator('#map').is_visible(): p.wait_for_timeout(900); tap('#map .both .next', 1300)
    assert told('escort') == [0, True] and text('#sheet .next') == 'Got it', (width, told('escort')); tap('#sheet .next', 700); assert told('escort') == [1, False] and p.locator('#map').is_hidden() and not p.evaluate('!!fleetGame.live')
    # The menu of the ships closes onto the board as well.
    place('escort'); p.evaluate("()=>{const g=fleetGame.state;g.extra=30;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(400); tap(f"#map .hex[data-i=\"{p.evaluate('there')}\"]", 300)
    tap('#pages [data-p="0"]', 1200); tap('#build .menu', 900); assert p.locator('#sheet .panel').is_visible() and not told('escort')[1]; tap('#sheet .x', 900); assert told('escort') == [0, True], (width, told('escort')); p.wait_for_timeout(500)
    # Attack lies where Got it was. A double tap that goes aside starts no battle, and a moment later one tap does.
    r = p.locator('#sheet .next').bounding_box(); p.evaluate("()=>{window.went=[];addEventListener('pointerdown',e=>went.push(e.timeStamp),true)}"); press = lambda x: (p.touchscreen.tap if small else p.mouse.click)(x, r['y']+r['height']/2); press(r['x']+r['width']/2); press(r['x']+r['width']/2+45); p.wait_for_timeout(700)
    t = p.evaluate('went'); assert t[1]-t[0] > 430 or not p.evaluate('!!fleetGame.live||!!fleetGame.state.fight'), (width, t, 'a double tap on Got it began the battle'); assert p.evaluate("!document.querySelector('#go').disabled")
    # The other one, straight from the map: the page comes first, and its button goes on.
    place('hunt'); p.wait_for_function("/\\d%$/.test(document.querySelector('#map .choice .chance')?.textContent)", timeout=60000); tap('#map .both .next', 1300)
    if not p.locator('#sheet.ferry').is_visible() and p.locator('#map').is_visible(): tap('#map .both .next', 1300)
    said = text('#sheet .panel'); assert 'Sink both transports' in said and '38 s, then they are gone' in said and text('#sheet .next') == 'Attack' and not p.evaluate('!!fleetGame.live'), said; seen('#sheet .next,#sheet .mine,#sheet .x'); shot('hunt')
    # Its other button leads to where the ships are placed, and Attack goes from there without a word.
    p.wait_for_timeout(500); tap('#sheet .mine', 900); assert told('hunt') == [1, False] and p.locator('#map').is_hidden() and not p.evaluate('!!fleetGame.live'); shot('hunt-board'); place('hunt'); p.wait_for_timeout(1500); tap('#map .both .next', 1300)
    if not p.locator('#sheet.ferry').is_visible() and p.locator('#map').is_visible(): tap('#map .both .next', 1300)
    p.wait_for_timeout(500)
    # Away and back again, for a moment and for hours: it stays as it was, and its Attack attacks.
    for hours in (0, 4):
        had = p.evaluate("""hours=>{const hide=v=>{Object.defineProperty(document,'hidden',{get:()=>v,configurable:true});document.dispatchEvent(new Event('visibilitychange'))},g=fleetGame.state;hide(true);if(hours)g.away=Date.now()-hours*3600e3;const was=g.scrap;hide(false);return [was,fleetGame.state.scrap]}""", hours); p.wait_for_timeout(500)
        assert told('hunt') == [0, True] and p.locator('#sheet .mine').is_visible() and text('#sheet .next') == 'Attack' and p.locator('#result').is_hidden(), (width, hours, told('hunt')); assert had[1] >= had[0], had
    tap('#sheet .next', 100); p.wait_for_function('fleetGame.live&&document.querySelector("#jump").hidden', timeout=60000); at(3.6); assert text('#omen') == 'Sink both transports They jump away in 38 s', text('#omen'); bad = clear(); assert not bad, (width, bad)
    at(8.2); assert re.fullmatch(r'Sink 2 transports \d+ s', text('#omen')), text('#omen'); p.evaluate("()=>fleetGame.theatre.pilot.focus(fleetGame.live.record.units.find(u=>u.guest).ship)"); p.wait_for_timeout(900); assert 'transport' in text('#focus'), text('#focus'); say(); p.wait_for_timeout(120); bad = clear(); assert not bad, (width, bad); shot('hunt-follow')
    p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000)
    # Five of theirs in the back row, and every kind of ground beside the task: its name covers no word on a ship.
    if small:
        for size in ((width, height), (390, 640)) if width < height else ((width, height),):
            p.set_viewport_size({'width': size[0], 'height': size[1]})
            bad = p.evaluate("""async()=>{const {M}=fleetGame,bad=[];for(const ground of ['','nebula','belt','mines','storm','narrow','well','heat','dust']){const g=fleetGame.state;Object.assign(g,{battle:9,best:9,maps:1,gifts:null});Object.assign(g.seen,{escort:1,hunt:1});for(const k of ['over','map','spent','fight'])delete g[k];fleetGame.state=g;const m=M.realm(fleetGame.state),i=M.open(m).find(i=>m.cells[i].guard?.kind==='fight')??M.open(m)[0],c=m.cells[i];
              c.kind='fight';c.n=9;delete c.ground;if(ground)c.ground=ground;c.guard={n:9,kind:'fight',of:5,pic:2,place:1,task:'hunt',level:3,...(ground?{ground}:{})};const s=fleetGame.state;M.aim(s,i);fleetGame.state=s;await new Promise(r=>setTimeout(r,250));
              const all=[...document.querySelectorAll('.zone.foe .sink')],a=document.querySelector('#site').getBoundingClientRect();if(all.length!==2)bad.push(ground+' '+all.length);for(const e of all){const b=e.getBoundingClientRect(),w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>.5&&h>.5)bad.push(`${ground}: ${e.textContent} by ${Math.round(w)} x ${Math.round(h)}`);if(b.left<0||b.right>innerWidth||e.scrollWidth>e.clientWidth+1)bad.push(`${ground}: ${e.textContent} is cut`);}}return bad}"""); assert not bad, (size, bad); p.screenshot(path=f'review/fleet-freight-{size[0]}x{size[1]}-five.png')
    # After Got it one tap on Attack begins the battle, at the same place too, as soon as Attack looks awake.
    p.set_viewport_size({'width': width, 'height': height}); place('escort'); tap('#map .both .mine' if p.locator('#map .both .mine').is_visible() else '#map .both .fleet', 1300)
    if not p.locator('#sheet.ferry').is_visible(): p.evaluate("fleetGame.home()"); p.wait_for_timeout(500)
    p.wait_for_function("document.querySelector('#sheet .next')&&!document.querySelector('#sheet .next').disabled"); r = p.locator('#sheet .next').bounding_box(); g = p.locator('#go').bounding_box()
    # On a standing phone the two lie over each other. Elsewhere each is hit in its own middle.
    both = [(max(r[k], g[k]), min(r[k]+r[n], g[k]+g[n])) for k, n in (('x', 'width'), ('y', 'height'))]; same = all(hi-lo > 12 for lo, hi in both); assert same or width > height, (width, r, g)
    def hit(q): (p.touchscreen.tap if small else p.mouse.click)(*([(lo+hi)/2 for lo, hi in both] if same else (q['x']+q['width']/2, q['y']+q['height']/2)))
    hit(r); p.wait_for_function("document.querySelector('#sheet').hidden&&!document.querySelector('#go').disabled", polling=10); hit(g); p.wait_for_timeout(700); assert p.evaluate("!!fleetGame.live||!!fleetGame.state.fight"), (width, 'Attack looks awake, and a tap does nothing')
    p.close()


def stuck(width, height, b, errors):
    """There is always an order to give on the map, and the button for it is seen: from Tobias's map of 29 December 2026, and on many at random."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-stuck-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, wait=800): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(JOURNEY, [5, 105, 4])
    # Home, everything next to it burned, and the boss two systems away.
    p.evaluate("""()=>{const {M,state:g}=fleetGame;const m=handMade(g),h=M.home(m),y=m.cells.findIndex(c=>c.kind==='yard');for(const i of [y,...M.near(m,h)]){Object.assign(m.cells[i],{own:false,gone:true});delete m.cells[i].guard}
      m.at=h;m.aim=null;m.calm=99;Object.assign(m.chief,{at:y,rest:0,hunted:3,path:[M.lair(m)]});fleetGame.state=g}""")
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(900)
    assert 'is 2 turns away' in p.locator('.act span').text_content() and game('M.stranded(g)')
    def told(what='comes for you here'): assert 'Wait here' in text('#map .both .next') and what in text('.choice'), (width, text('.choice'), text('#map .both')); seen('#map .both button,#map .choice p')
    told(); shot('opened'); tile = p.locator('.hex.base').bounding_box(); tall = p.locator('#map .choice').bounding_box()['height'] if width != 844 else 999
    # Whatever is tapped, and also after a look at the hand. The map stays where it is.
    for q in ('.hex.boss', '.hex.gone', '.hex.far.held:not(.boss)'):
        tap(f'#map {q}'); told('no way there now' if 'held' in q else 'burned. It is 2 turns from you' if 'boss' in q else 'comes for you here'); now = p.locator('.hex.base').bounding_box(); assert abs(now['width']-tile['width']) < 1 and p.locator('#map .choice').bounding_box()['height'] <= tall+.5, (width, q, tile, now); shot(q.split('.')[2].split(':')[0])
        if q == '.hex.boss': assert 'The way there is burned' in text('.choice') and 'first' not in text('.choice'), text('.choice')
    tap('#map .hex.on'); assert p.locator('#map .hex.on').count() == 0; told('along the arrows to you'); shot('none')
    tap('#map .hex.boss'); tap('#map .fleet', 900); tap('.where', 900); told()
    # From the refit the same map is only looked at, and closed again, also when the boss has caught you.
    n = game('M.march(g.map)'); tap('#map .both .next', 300); p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(600)
    tap('#build .glance'); tap('#map .hex.boss'); shot('look'); assert text('#map .both').endswith('ack to Refit') and ('Attack this next' in text('#map .both')) == game('M.orders(g).some(o=>o.to===M.boss(g.map)&&o.what==="attack")'), text('#map .both'); seen('#map .both button'); p.keyboard.press('Escape'); p.keyboard.press('Escape'); p.wait_for_selector('#map', state='hidden'); p.wait_for_timeout(700)
    # It was one tap, and the war goes on.
    tap('#build .next', 300); dealt(p); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(700)
    assert game('M.boss(g.map)') == n['at'] and game('M.orders(g).map(o=>o.what)') == ['attack', 'wait'] and p.locator('.hex.boss.open').count() == 1; shot('next')
    # With more to choose from, the button leads to the system where it is told what comes of it, and a second tap there does nothing yet.
    q = p.locator('#map .both .stay'); assert q.inner_text() == 'Wait a turn'; seen('#map .both button'); at = q.bounding_box(); turn = game('g.map.turn'); x, y = at['x']+at['width']/2, at['y']+at['height']/2; repeat(p, small, x, y); p.wait_for_timeout(700)
    assert game('g.map.turn') == turn and p.locator('.hex.on.base').count() == 1 and 'Wait here' in text('#map .both .next'); seen('#map .both button,#map .choice p'); shot('stay')
    # Whoever has been caught gets out of the map again as well.
    tap('#map .both .next', 300); p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(600); assert game('M.cornered(g.map)'); tap('#build .glance'); assert 'has caught you' in text('.choice'); p.keyboard.press('Escape'); p.wait_for_selector('#map', state='hidden')
    # Any map, and any system on it: a button that gives an order, or that leads to one.
    out = p.evaluate("""async()=>{const {M}=fleetGame,bad=[];let maps=0,panels=0,only=0;const now=()=>performance.now(),end=now()+12000;
      for(let k=0;k<160&&(now()<end||(maps<12||only<4)&&now()<end+45000);k++){const g=fleetGame.state;g.battle=[5,9,16,22][k%4];g.route=[0,2,4,5];g.maps=k%4;delete g.map;delete g.over;const m=M.realm(g),h=M.home(m),r=Math.random;m.calm=k%3?99:0;
        for(const [i,c] of m.cells.entries())if(i!==h&&i!==M.lair(m)){const x=r();if(x<[1,.55,.3][k%3]){c.gone=true;delete c.guard}else if(x>.8){c.own=c.used=c.taken=true;delete c.guard}}
        const mine=M.mine(m);m.at=mine[Math.floor(r()*mine.length)];const free=m.cells.map((c,i)=>i).filter(i=>!m.cells[i].own);Object.assign(m.chief,{at:k%5?free[Math.floor(r()*free.length)]:M.lair(m),rest:k%5?0:2,hunted:k%7});m.aim=null;
        if(k%11===0){m.at=h;m.chief.from=free[0];m.chief.at=h;m.aim={to:h,last:true}}
        fleetGame.state=g;fleetGame.map();const s=fleetGame.state,map=document.querySelector('#map');maps++;const lone=M.stranded(s);only+=lone;
        const ok=what=>{panels++;const l=[...map.querySelectorAll('.both button')].filter(b=>!b.disabled&&b.getBoundingClientRect().width>60);
          const go=l.find(b=>b.matches('.next')),way=l.find(b=>b.matches('.stay'));if(go)return;if(way&&!lone){way.click();const n=map.querySelector('.both .next');if(!n)bad.push([k,what,'leads nowhere']);return;}
          if(!map.querySelector('.hex.on')&&!lone&&map.querySelector('.hex.open'))return;bad.push([k,what,map.querySelector('.choice').innerText,map.querySelector('.both').innerText]);};
        ok('opened');if(M.pressed(s.map))continue;
        for(const b of map.querySelectorAll('.hex')){if(!b.matches('.on'))b.click();ok(b.className);}
        const on=map.querySelector('.hex.on');if(on)on.click();ok('none');if(k%8===0)await new Promise(requestAnimationFrame);
      }return {bad:bad.slice(0,6),maps,panels,only}}""")
    assert not out['bad'] and out['maps'] >= 12 and out['only'] > 3, (width, out); print('stuck', width, out)
    p.close()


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
    p.goto(GAME); p.wait_for_function('window.fleetGame?.dock')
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
        # The pointer leaves first: the next card would slide in under it and turn.
        q.tap() if small else q.click(); p.mouse.move(2, 2); p.wait_for_timeout(1500); assert p.evaluate(spins) == [True]
        p.evaluate("()=>{const g=fleetGame.state;window.all=g.cards;g.cards=g.cards.filter(c=>c.id!==+document.querySelector('.card.held').dataset.id);fleetGame.state=g}")
        p.wait_for_timeout(200); p.evaluate("()=>{const g=fleetGame.state;g.cards=all;fleetGame.state=g}"); p.wait_for_timeout(120)
        assert not p.locator('.card.held').count() and p.evaluate(spins) == [], (width, 'it comes back at rest', p.evaluate(spins))
    # What the change of a card brings is there in the same frame.
    assert p.evaluate("""()=>new Promise(r=>{fleetGame.home();requestAnimationFrame(()=>requestAnimationFrame(()=>r([...document.querySelectorAll('.own .vessel')].every(e=>e.dataset.on))))})"""), 'no blank frame'
    p.evaluate("document.querySelector('#hand').scrollLeft=9999"); p.wait_for_timeout(200); drawn('#hand .vessel')
    if way != 'still':
        p.evaluate("()=>{window.old=fleetGame.dock;old.renderer.forceContextLoss()}"); p.wait_for_function('fleetGame.dock!==old', timeout=20000); p.evaluate('fleetGame.home()'); drawn()
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); battle(p); p.wait_for_timeout(300)
    assert p.evaluate("[...fleetGame.dock.known].every(([e,k])=>!k.w)"), 'nothing is drawn behind a battle'
    cx.close()


# A map with everything on it: h is home, and around it what the list says. The
# fleet stands on the first system that is held.
MAP = """([own,around,raid,i=1,tier=1,sourceLevel])=>{const g=fleetGame.state,M=fleetGame.M;g.maps=tier;const m=handMade(g);m.chief.rest=9;
for(let k=0;k<own;k++){const x=M.open(m).filter(x=>x!==M.boss(m))[0],c=m.cells[x];Object.assign(c,{own:true,used:true,taken:true,kind:'fight'});delete c.guard;m.at=x}
M.open(m).filter(x=>x!==M.boss(m)).forEach((x,k)=>{const c=m.cells[x],kind=around[k%around.length];c.kind=kind;c.used=false;c.guard=['fight','elite'].includes(kind)?{n:c.n,kind,of:0}:undefined});
if(raid){const to=M.mine(m).filter(i=>i!==M.home(m)).find(i=>M.near(m,i).some(k=>m.cells[k].guard)),from=M.near(m,to).find(k=>m.cells[k].guard);m.at=M.home(m);m.raids=[{from,to,foe:{n:8,kind:'fight',of:1,level:.4,hull:.8,plain:true,raid:true}}]}
if(sourceLevel)m.cells[m.raids[0].from].guard.level=sourceLevel;
m.calm=99;g.scrap=80;fleetGame.state=g;fleetGame.map()}"""


def sky(width, height, way, b, errors):
    """The worlds behind the fleet, the map and the battle turn, and only while they are seen. way: also for one who wants no motion."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if way == 'still' else 'no-preference')
    p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text[:400]) if 'Shader Error' in m.text or 'WebGLProgram' in m.text or 'INVALID_' in m.text else None)
    p.goto(GAME); p.wait_for_function("document.querySelector('#backdrop canvas.on')", timeout=20000)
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
        # Playwright scrolls the map itself when it is still inert, which no finger does.
        p.wait_for_function("!document.querySelector('#map').inert"); e = p.locator(f'#map .hex{q}').first; e.scroll_into_view_if_needed(); was = e.bounding_box(); e.tap() if small else e.click(); p.wait_for_timeout(350); now = p.locator('#map .hex.on').first.bounding_box()
        assert abs(was['y']-now['y']) < 2 and abs(was['width']-now['width']) < 1, (width, q, was, now); seen('#map .both button,#map .menu,#map .choice p'); return text('.choice')
    def panel():
        p.wait_for_selector('#result.visit'); p.wait_for_timeout(450); p.locator('#result .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))')
        a = p.evaluate("(e=>{const r=e.getBoundingClientRect();return [r.left>=0,r.right<=innerWidth,r.top>=0,r.bottom<=innerHeight,e.scrollWidth<=e.clientWidth+1]})(document.querySelector('#result .panel'))"); assert all(a), (width, a)
    def outcome():
        for _ in range(3):
            if p.locator('#result .next').count() and p.locator('#result .next').is_visible(): break
            p.evaluate('fleetGame.skip()'); p.wait_for_timeout(900)
        p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(700)
    def onward():
        """Past the prizes and back to the map."""
        for _ in range(12):
            if p.locator('#map').is_visible(): break
            if p.locator('#result.losses:not([hidden])').count(): settle(p); continue
            if p.locator('#build').is_visible(): tap('#build .next'); dealt(p); continue
            if p.locator('.three button.card').count(): tap('.three button.card >> nth=0')
            else: tap('#result .next:not([disabled])')
            p.wait_for_timeout(1000)
        p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500)
    def refit():
        """A round is over: the refit, and another hand."""
        p.wait_for_selector('#build.open:not([hidden])', timeout=9000); p.wait_for_timeout(700); tap('#build .next'); dealt(p); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(600)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate(JOURNEY, [9, 500, 4]); p.evaluate(MAP, [2, ['fight', 'elite', 'yard'], False]); p.wait_for_timeout(300)
    # Nothing is chosen for the player, and every enemy in reach says how likely it is.
    assert p.locator('.hex.on').count() == 0 and p.locator('#map .both .next').count() == 0 and p.locator('.token.now').count() == 1 and p.locator('.token.chief').count() == 1
    p.wait_for_function("[...document.querySelectorAll('.hex.open.held .chance')].every(e=>/^\\d+%$/.test(e.textContent))", timeout=20000); shot('map')
    assert p.evaluate("[...document.querySelectorAll('.hex')].every(b=>b.scrollWidth<=b.clientWidth+1)"), 'every word fits its system'
    assert 'next to it first' in on('.far:not(.boss)') and p.locator('#map .both .next').count() == 0; assert 'next to it first. Sets out in 9 turns' in on('.boss') and 'Shield relay' in text('.choice') and p.locator('#map .both .next').count() == 0, text('.choice')
    # The map and the board name the same chance, and a double tap does not begin the battle.
    said = on('.elite.open'); assert 'A better ship and a module' in said and '% weaker' in said; p.wait_for_function("/\\d+%/.test(document.querySelector('.ask .chance').textContent)"); shot('elite')
    odds = text('.ask .chance').split()[-1]; assert odds == text('.hex.on .chance'); q = p.locator('#map .fleet').bounding_box(); at = (q['x']+q['width']/2, q['y']+q['height']/2)
    for _ in range(2): p.touchscreen.tap(*at) if small else p.mouse.click(*at)
    p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')"); p.wait_for_timeout(700); assert not p.evaluate('!!fleetGame.live') and text('.meter b') == odds, (text('.meter b'), odds)
    assert text('#nr').startswith('Elite battle for') and text('#go') == 'Attack' and p.locator('#ways').is_hidden()
    level = game('g.map.cells[g.map.aim.to].guard.level'); tap('.where'); p.wait_for_selector('#map:not([hidden])'); assert p.locator('.hex.elite.on').count() == 1 and game('g.map.cells.find(c=>c.kind===\'elite\'&&c.guard?.level).guard.level') == level, 'the enemy is settled once'
    # The yard is taken by flying there, and stays open when the game is closed in between.
    n = game('g.battle'); assert 'Nobody guards it' in on('.yard.open'); tap('#map .next'); panel(); shot('shipyard'); assert game('g.battle') == n+1
    p.reload(); panel(); tap('.improve'); panel(); shot('improve'); up = game('g.cards.reduce((n,c)=>n+(c.lent?0:c.level),g.flag.level)'); tap('.shelf .card >> nth=1'); refit(); assert game('g.cards.reduce((n,c)=>n+(c.lent?0:c.level),g.flag.level)') == up+1 and p.locator('.hex.yard.ours').count() == 1; assert 'half' in on('.yard.ours'), text('.choice')
    # It takes a ship out of the deck for nothing as well.
    p.evaluate("()=>{const {R,state:g}=fleetGame;document.querySelector('#map').hidden=true;for(let k=0;k<13;k++)R.give(g,'destroyer');fleetGame.state=g;fleetGame.to('yard')}"); panel(); n, scrap = game('[g.cards.filter(c=>c.modules&&!c.lent).length,g.scrap]'); tap('#result .retire'); panel(); shot('retire'); tap('.shelf .card >> nth=0'); refit(); assert game('[g.cards.filter(c=>c.modules&&!c.lent).length,g.scrap]') == [n-1, scrap]
    # The trader takes scrap for a card and gives some back for another. He has new goods later.
    p.evaluate("()=>{document.querySelector('#map').hidden=true;const g=fleetGame.state;for(const k of ['rail','ion'])g.cards.push({id:++g.uid,kind:k,level:1});g.scrap=400;fleetGame.to('trade')}"); panel(); shot('trade'); n, scrap = game('[g.cards.length,g.scrap]'); tap('.buy:not(.poor) >> nth=0'); p.wait_for_timeout(450); assert game('g.cards.length') > n and game('g.scrap') < scrap and p.locator('.buy.sold').count() == 1 # a ship brings its modules
    n, scrap = game('[g.cards.length,g.scrap]'); p.locator('.sell').first.scroll_into_view_if_needed(); tap('.sell >> nth=0'); p.wait_for_timeout(450); assert game('g.cards.length') == n-1 and game('g.scrap') > scrap
    p.reload(); panel(); assert p.locator('.buy.sold').count() == 1; tap('#result .next'); refit()
    assert 'trader' in on('.trade.ours'); tap('#map .next'); panel(); tap('#result .next'); p.wait_for_selector('#map:not([hidden])'); p.wait_for_timeout(500); assert 'New goods in 3 turns' in on('.trade.ours') and 'Wait here' in text('#map .next')
    # A map that is drawn anew asks for nothing more on behalf of the one before it, which may have had an enemy where there is none now.
    p.evaluate("()=>{const {M}=fleetGame;fleetGame.map();const c=fleetGame.state.map.cells[document.querySelector('.hex.open.held:not(.boss)').dataset.i];for(const k of ['guard','perk','gate','used','own'])delete c[k];c.kind='trade';fleetGame.map()}"); p.wait_for_timeout(300); assert not errors, errors
    # What a trader has is said on the map, with the prices, and that is what lies there.
    p.evaluate("()=>{document.querySelector('#map').hidden=true;const {M}=fleetGame,g=fleetGame.state,m=g.map,i=M.open(m).find(i=>i!==M.boss(m)),c=m.cells[i];for(const k of ['guard','perk','gate','used','own'])delete c[k];c.kind='trade';m.calm=99;g.scrap=30;fleetGame.state=g;fleetGame.map();window.shop=i}"); p.wait_for_timeout(400)
    said = on(f'[data-i="{p.evaluate("shop")}"]'); assert 'Sells these for scrap' in said, said; seen('.goods span'); told = p.locator('.goods b').all_text_contents(); poor = p.locator('.goods .poor').count(); box = p.evaluate("[...document.querySelectorAll('.goods span')].map(e=>[Math.round(e.getBoundingClientRect().top),e.scrollWidth<=e.clientWidth])"); assert len(told) == 5 and len({x[0] for x in box}) == 1 and all(x[1] for x in box), (width, box); shot('goods')
    tap('#map .next'); panel(); there = [x.strip() for x in p.locator('.stock .buy>b').all_text_contents()]; assert there == told and poor == p.locator('.stock .buy.poor').count(), (width, told, there, poor); tap('#result .next'); refit()
    # Every gamble says its odds and what came of it, once.
    for k in range(8):
        p.evaluate("()=>{document.querySelector('#map').hidden=true;const g=fleetGame.state;g.scrap=80;fleetGame.to('event')}"); p.evaluate("k=>{const g=fleetGame.state;g.map.stop={cell:0,kind:'event',event:k};localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}", k); p.reload(); panel()
        seen('.deals button'); assert p.locator('.deals button').count() == 2 and 'undefined' not in text('.panel') and 'NaN' not in text('.panel'); tap(f'.deals button >> nth={k%2 if k != 3 else 0}'); p.wait_for_selector('#result.visit .next:not([disabled]),#result.promo .next:not([disabled]),#build.open:not([hidden])')
        # What was promised for certain is only said, on the next page. A gamble, or a card, has a page of its own, and one tap leads on from it.
        plain = k in (1, 5); assert p.locator('#result.visit').is_visible() != plain, (width, k); assert game('!!g.map.stop') != plain
        if plain:
            if p.locator('#result.promo').is_visible(): p.wait_for_timeout(600); tap('#result .next')
            p.wait_for_selector('#toast.on'); said = text('#toast'); assert re.match(r'\+\d+ (scrap|to your rank)\. \w', said) and 'undefined' not in said, said; refit(); continue
        panel(); seen('#result .next'); assert 'undefined' not in text('.panel')
        if k == 3: done = game('JSON.stringify(g.map.stop)'); assert not game('g.map.stop.done.sure'), done; p.reload(); panel(); assert game('JSON.stringify(g.map.stop)') == done, 'a gamble is not played again'
    # A raid: the arrow, what is lost when nobody comes, and the battle for the one who does.
    p.evaluate(JOURNEY, [9, 500, 6]); p.evaluate(MAP, [3, ['fight'], True]); p.wait_for_timeout(400); name = text('.ask b'); assert 'Raiders strike' in name and p.locator('.arrow').count() == 1; shot('raid')
    to = game('g.map.raids[0].to'); lost = on(f'[data-i="{to}"]'); assert 'Fly there to meet them' in lost and 'one turn' in text('#map .next'); shot('raided'); before = game('fleetGame.M.might(g.map)'); tap('#map .next'); refit()
    assert game('g.map.at') == to and game('fleetGame.M.might(g.map)') == before; assert 'Raiders attack' in text('.ask b') and text('#map .next') in ('Defend', 'Play my hand'); seen('#map .both button'); shot('defend')
    p.reload(); p.wait_for_selector('#map:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert text('#map .next') in ('Defend', 'Play my hand'), 'a raid waits for the one who closes the game'
    # Who can not leave may still ask for the result alone.
    p.evaluate("()=>{const g=fleetGame.state;g.doctrines=['hold'];fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(400); assert p.locator('#map .off').count() == 0
    tap('.quick'); p.wait_for_selector('#result .next:not([disabled])'); p.wait_for_timeout(700); assert 'is safe' in text('.after') and 'from your systems' in text('#result .gain'); shot('safe')
    tap('#result summary')
    assert p.locator('.roster .shipline').first.is_visible() and not p.locator('#result .again,.roster button').count()
    onward(); assert game(f'g.map.cells[{to}].own') and p.locator('.arrow').count() == 0
    # Nobody comes, and it is gone. What the panel says of the boss is what it becomes.
    p.evaluate(JOURNEY, [9, 500, 6]); p.evaluate(MAP, [3, ['fight', 'event'], True]); p.wait_for_timeout(300); to, source = game('[g.map.raids[0].to,g.map.raids[0].from]'); p.evaluate("i=>{const m=fleetGame.state.map;m.at=fleetGame.M.home(m)}", to)
    said = on('.event.open'); assert 'falls to raiders. Nobody is there' in said; m = re.search(r'(\d+)% (weaker|stronger)', said); want = game('fleetGame.M.might(g.map)')*(1+(int(m[1])*(1 if m[2] == 'stronger' else -1) if m else 0)/100)
    tap('#map .next'); panel(); tap('.deals button:not([disabled]) >> nth=1'); p.wait_for_selector('#result .next:not([disabled]),#build.open:not([hidden])'); p.wait_for_timeout(400); onward(); want *= .92**game('g.map.worn??0') # some events tell that they wear the boss down
    assert not game(f'g.map.cells[{to}].own') and abs(game('fleetGame.M.might(g.map)')-want) < .012, (game('fleetGame.M.might(g.map)'), want); shot('fell')
    # Two raids: to wait for one is to lose the other, and to leave a place is said to be that.
    p.evaluate(JOURNEY, [16, 3000, 9]); p.evaluate(MAP, [5, ['fight', 'event'], False, 2, 2]); p.evaluate("""()=>{const g=fleetGame.state,M=fleetGame.M,m=g.map,to=M.mine(m).filter(i=>i!==M.home(m)&&M.near(m,i).some(k=>m.cells[k].guard)).slice(0,2);
      m.raids=to.map(t=>({to:t,from:M.near(m,t).find(k=>m.cells[k].guard),foe:{n:16,kind:'fight',of:1,level:.4,hull:.8,plain:true,raid:true}}));m.at=to[0];fleetGame.state=g;fleetGame.map()}"""); p.wait_for_timeout(400)
    one, two = game('g.map.raids.map(r=>[r.to,g.map.cells[r.to].name])'); said = on(f'[data-i="{one[0]}"]'); assert text('#map .next') == 'Wait for them' and f'{two[1]} falls to raiders. Nobody is there' in said, said; both = on('.event.open'); assert 'fall to raiders. Nobody is there' in both and one[1] in both and two[1] in both, both; shot('two')
    on(f'[data-i="{one[0]}"]'); tap('#map .next'); refit(); tap('.quick'); p.wait_for_selector('#result .next:not([disabled])'); p.wait_for_timeout(700); onward(); assert not game(f'g.map.cells[{two[0]}].own') and game(f'g.map.cells[{one[0]}].own')
    # A battle that is won: the system is ours, the fleet is there and the raid from it is off.
    # Fix the defending fleet's level here. Otherwise it scales with the player and can win.
    p.evaluate(JOURNEY, [9, 500, 9]); p.evaluate(MAP, [3, ['fight'], True, 1, 1, .4]); p.wait_for_timeout(300); source = game('g.map.raids[0].from'); assert 'A win stops the raid' in on(f'[data-i="{source}"]'); tap('#map .next')
    p.wait_for_function('fleetGame.live', timeout=60000); p.evaluate("fleetGame.live.record&&0"); outcome(); assert 'No raid on' in text('.after') and 'is yours' in text('.after'); shot('won'); onward(); assert game('g.map.at') == source and p.locator('.arrow').count() == 0
    # The largest map is whole on a phone. What the hand is shows under it.
    p.evaluate(JOURNEY, [16, 5000, 9]); p.evaluate(MAP, [6, ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(500); shot('large')
    if height == 844: assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('.field'))"), 'the largest map is whole on a phone'
    assert p.locator('.token.now').count() == 1 and p.locator('.hex').count() == game('g.map.cells.length') and p.locator('.choice .held > span:not(.lead)').count() == game('g.hand.length')
    tap('#map .fleet'); p.wait_for_selector('#map', state='hidden'); p.wait_for_timeout(300); seen('#pages button'); assert text('#pages [aria-current]') == 'Battle'; shot('board')
    p.close()


def grip(width, height, b, errors):
    """What a hand must be able to rely on: the place that is lit gets it, what cannot be seen gets nothing, and what was only held stays."""
    small = min(width, height) < 700; bad = []
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(15000); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); cdp = p.context.new_cdp_session(p); sent = []; held = []
    def finger(kind, x=0, y=0):
        # Nobody waits for an answer: on a busy page the finger would rest long enough to be a hold.
        if kind == 'up' and not held: return
        held[:] = [1] if kind != 'up' else []
        if small:
            sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': {'down': 'touchStart', 'move': 'touchMove', 'up': 'touchEnd'}[kind], 'touchPoints': [] if kind == 'up' else [{'x': x, 'y': y, 'id': 1}]}, 60000))); p.wait_for_timeout(1)
            while kind == 'up' and sent: p.wait_for_timeout(5); sent[:] = [k for k in sent if not k.done()]
        elif kind == 'up': p.mouse.up()
        else: p.mouse.move(x, y); kind == 'down' and p.mouse.down()
    def stamped(kind, x, y, t):
        # The computer is slow, the finger was not: each says itself when it happened.
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart' if kind == 'down' else 'touchEnd', 'touchPoints': [{'x': x, 'y': y, 'id': 1}] if kind == 'down' else [], 'timestamp': t})
        else: cdp.send('Input.dispatchMouseEvent', {'type': 'mousePressed' if kind == 'down' else 'mouseReleased', 'x': x, 'y': y, 'button': 'left', 'clickCount': 1, 'timestamp': t})
    def go(a, c, n=7, ms=12):
        for k in range(1, n+1): finger('move', a[0]+(c[0]-a[0])*k/n, a[1]+(c[1]-a[1])*k/n); p.wait_for_timeout(ms)
    box = lambda q: p.evaluate("q=>{const r=(typeof q==='string'?document.querySelector(q):q).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}", q)
    mid = lambda q: (lambda r: ((r[0]+r[2])/2, (r[1]+r[3])/2))(box(q))
    calm = lambda: (landed(p), p.wait_for_timeout(350))
    tap = lambda q: (p.touchscreen.tap if small else p.mouse.click)(*mid(q))
    start = p.url; p.goto('about:blank'); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    def deck(view='cards', loose=('brain', 'armour', 'loader', 'hangar', 'torpedo', 'flak', 'cloak', 'engines', 'lance', 'swarm', 'repair', 'driver', 'arc'), opened=True):
        p.evaluate("""([view,loose,opened])=>{const {R}=fleetGame,g=R.fresh();g.view=view;Object.assign(g,{battle:9,best:9,xp:900,scrap:60});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',3,['shield','rail']);R.give(g,'cruiser',2,['ion','armour']);R.give(g,'medic',2,['loader']);R.give(g,'bombers',2);for(const k of loose)R.give(g,k,1);R.deal(g);if(opened)g.spent=true;fleetGame.state=g;fleetGame.build()}""", [view, list(loose), opened]); p.wait_for_timeout(600); p.wait_for_function("!document.querySelector('#build .scroll').inert")
    def board(hand=None):
        p.evaluate("""hand=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:900,scrap:60});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',3);R.give(g,'fighters',2);R.deal(g);const of=k=>g.cards.find(c=>c.kind===k).id,l=g.cards.filter(c=>c.modules&&!['fighters','bombers'].includes(c.kind)).map(c=>c.id);
          g.hand=hand?[of(hand),l[0]]:l.slice(0,4);g.pile=[];g.rest=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id);R.clearBoard(g);R.place(g,l[0],'front',1);if(!hand){R.place(g,l[1],'back',1);}fleetGame.state=g;fleetGame.sail()}""", hand); p.wait_for_timeout(500)
    fits_ = lambda: game("JSON.stringify([g.flag.modules,...g.cards.filter(c=>c.modules).map(c=>c.modules)])")
    def check(name, f):
        try: said = f()
        except Exception as e: said = f'{type(e).__name__} {str(e)[:160]}'
        if said: bad.append((name, said)); p.screenshot(path=f'review/fleet-grip-{width}-{len(bad)}.png')
        try: finger('up')
        except Exception: pass
        p.wait_for_timeout(250); p.keyboard.press('Escape'); p.wait_for_timeout(100)
        if p.locator('#sheet').count() and p.locator('#sheet').is_visible(): p.keyboard.press('Escape')
        if p.url.split('#')[0] != GAME.split('#')[0]: p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)

    def lower():
        # The bar of the browser comes and goes while a ship is over its place.
        board(); a = mid('.own .seat[data-seat=front][data-i="1"]'); r = box('.own .seat[data-seat=front][data-i="2"]'); c = ((r[0]+r[2])/2, r[3]-4); n = game('g.front[1].id'); finger('down', *a); go(a, c); p.wait_for_selector('.own .seat.over[data-seat=front][data-i="2"]'); p.wait_for_timeout(120); p.set_viewport_size({'width': width, 'height': height-40}); p.wait_for_timeout(250)
        # What is lit is drawn a picture after the screen has changed, and a busy machine is late with it.
        p.evaluate("()=>new Promise(r=>{let n=0;const f=()=>++n>4?r():requestAnimationFrame(f);requestAnimationFrame(f)})")
        lit = p.evaluate("(e=>e?[e.dataset.seat,+e.dataset.i]:null)(document.querySelector('.own .seat.over'))"); finger('up'); calm(); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(250); got = game(f"['front','back'].flatMap(r=>g[r].map((s,i)=>s?.id==={n}?[r,i]:null)).find(Boolean)"); return (not got or got == ['front', 1] or lit != got) and f'lit {lit}, got {got}'
    def alone():
        # The only card there is, at a slant to its place.
        board('fighters'); a = mid('#hand .card'); c = mid('.own .seat[data-seat=wings][data-i="1"]'); finger('down', *a); go(a, c, 9); finger('up'); calm(); return not game('g.wings[1]') and 'the card stayed in the hand'
    def still_():
        for view in ('list', 'cards'):
            deck(view); order = "[...document.querySelectorAll('#build .scroll .tile')].map(t=>+t.dataset.id)"; q = '#build .tile[data-id="0"] .card'; p.locator(q).evaluate("e=>{const l=document.querySelector('#build .scroll');l.scrollTop+=e.getBoundingClientRect().bottom-l.getBoundingClientRect().bottom+4}"); p.wait_for_timeout(150)
            was = p.evaluate(order); top = p.evaluate("document.querySelector('#build .scroll').scrollTop"); a = mid(q); finger('down', *a); p.wait_for_timeout(1200); now_ = p.evaluate(order); y = p.evaluate("document.querySelector('#build .scroll').scrollTop"); finger('up'); p.wait_for_timeout(400)
            if now_ != was or y != top: return f'{view}: a finger that lay still moved it, {top} to {y}'
            if not p.locator('#sheet').is_visible(): return f'{view}: nothing opened'
            tap('#sheet .x'); p.wait_for_timeout(200)
            if p.evaluate(order) != was: return f'{view}: the order changed'
    def locked():
        # The modules can be looked through also when the deck is locked, and lie still under a finger that rests.
        if not small: return None
        deck(loose=['armour', 'rail', 'flak', 'ion', 'lance', 'arc']*4, opened=False); rack(p); top = "document.querySelector('#build .scroll').scrollTop"; a = mid('#build .scroll'); finger('down', *a); go(a, (a[0], a[1]-120), 10); finger('up'); p.wait_for_timeout(500)
        if p.evaluate(top) < 60: return 'the modules stand still'
        if p.locator('#sheet').is_visible(): return 'a scroll opened a module'
    def modules():
        # They lie as the player likes, as the ships do, and the ships do not move for it.
        for view in ('cards', 'list'):
            deck(view); ships_ = game('JSON.stringify(g.order??[])'); rack(p); order = "[...document.querySelectorAll('#build .gear')].map(t=>+t.dataset.id)"; was = p.evaluate(order); a, c = mid(f'#build .tile[data-id="{was[0]}"] .card'), mid(f'#build .tile[data-id="{was[1]}"] .card')
            finger('down', *a); small and p.wait_for_timeout(500); go(a, c, 12); p.wait_for_timeout(250); finger('up'); p.wait_for_timeout(500); now_ = p.evaluate(order)
            if now_[:2] != was[1::-1] or now_[2:] != was[2:]: return f'{view}: {was[:3]} became {now_[:3]}'
            if p.locator('#sheet').is_visible(): return f'{view}: it opened as well'
            if game('g.racks') != now_ or game('JSON.stringify(g.order??[])') != ships_: return f'{view}: kept as {game("g.racks")}'
            rack(p, False); rack(p)
            if p.evaluate(order) != now_: return f'{view}: forgotten on the way'
            p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_selector('#build:not([hidden])'); rack(p)
            if p.evaluate(order) != now_: return f'{view}: forgotten after a reload'
            # And with the keys.
            p.locator(f'#build .tile[data-id="{now_[1]}"] .card').focus(); p.keyboard.press('Alt+ArrowLeft'); p.wait_for_timeout(300)
            if p.evaluate(order) != was: return f'{view}: the keys did not put it back'
    def escape():
        deck()
        for q in ('#build .tile:not([data-id="0"]) .card',):
            finger('down', *mid(q)); p.wait_for_timeout(500); p.keyboard.press('Escape'); p.wait_for_timeout(60); p.wait_for_timeout(250); up = p.locator('.lifted,.ghost,.aloft,.vacant').count(); finger('up'); p.wait_for_timeout(350)
            if up or p.locator('#sheet').is_visible() or p.locator('#build .held').count(): return f'{q}: still lifted {up}, open {p.locator("#sheet").is_visible()}'
    def swap():
        # While ships are swapped Escape lets go of the one that has risen first.
        board(); game("(g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(400)
        if not p.locator('#redraw').is_visible(): return 'nothing to swap in this fleet'
        tap('#redraw'); p.wait_for_timeout(700); was = game('JSON.stringify([g.front,g.back])'); a = mid('.own .seat[data-seat=front][data-i="1"]'); c = mid('.own .seat[data-seat=front][data-i="3"]')
        finger('down', *a); p.wait_for_timeout(500); p.keyboard.press('Escape'); p.wait_for_timeout(60); go(a, c); finger('up'); calm()
        if game('JSON.stringify([g.front,g.back])') != was: return 'it went on after Escape'
        return p.locator('#sheet').is_visible() and 'its details opened after Escape'
    def corner():
        # The hand of a phone on its side can go no further: the card comes along at once.
        if width < height or not small: return None
        board('fighters'); game("(g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).sort((a,b)=>(R.card(g,a).kind==='fighters')-(R.card(g,b).kind==='fighters')),g.pile=[],g.rest=[],fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500)
        p.evaluate("(h=>{h.scrollLeft=h.scrollWidth})(document.querySelector('#hand'))"); id_ = game("g.cards.find(c=>c.kind==='fighters').id"); p.evaluate("id=>document.querySelector(`#hand [data-id=\"${id}\"]`).scrollIntoView()", id_); p.evaluate("(h=>{h.scrollLeft=h.scrollWidth})(document.querySelector('#hand'))"); p.wait_for_timeout(100)
        r = box(f'#hand [data-id="{id_}"]'); t = box('.own .seat[data-seat=wings][data-i="1"]'); c = (t[2]-4, (t[1]+t[3])/2); a = (r[2]-10, min(c[1], r[3]-8)); empty = not game('g.wings[1]'); finger('down', *a); go(a, c, 9); finger('up'); calm()
        if not empty: return 'the place was taken before'
        return not game('g.wings[1]') and f'the wing stayed in the hand, from {a} to {c}'
    def brief():
        # A press of 380 ms means the same whether the page kept up with it or not.
        if not small: return None
        said = []
        for busy in (0, 650):
            deck(); q = '#build .tile:not([data-id="0"]) .card'; a = mid(q); finger('down', *a)
            if busy: p.evaluate("n=>{const t=performance.now()+n;while(performance.now()<t);}", 0) if not busy else p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", busy)
            p.wait_for_timeout(380); finger('up'); p.wait_for_timeout(busy+500); said.append(p.locator('#sheet').is_visible())
            if said[-1]: tap('#sheet .x'); p.wait_for_timeout(300)
        return said != [True, True] and f'opened on a quick page {said[0]}, on a busy one {said[1]}'
    def cross():
        deck(); board(); finger('down', *mid('.own .seat[data-seat=front][data-i="1"]')); p.wait_for_timeout(600); finger('up'); p.wait_for_selector('#sheet .x'); p.wait_for_timeout(60)
        if not p.locator('#sheet').is_visible(): return 'closed by the finger that opened it'
        tap('#sheet .x'); p.wait_for_timeout(150); return p.locator('#sheet').is_visible() and 'the first tap on the cross did nothing'
    def twice():
        # Held for its details, and tapped once more at once: what costs may have come to lie there.
        deck('list'); game('(g.scrap=400,1)'); tap('#build .tile[data-id="0"] .card'); p.wait_for_selector('#sheet .up'); u = mid('#sheet .up'); p.wait_for_timeout(700); tap('#sheet .x'); p.wait_for_timeout(700)
        found = p.evaluate("([x,y])=>{const l=document.querySelector('#build .scroll'),b=l.getBoundingClientRect(),top=b.top;for(const t of l.querySelectorAll('.tile')){const r=t.getBoundingClientRect();if(x>r.left+4&&x<r.right-4){l.scrollTop+=r.top+r.height/2-y;const n=t.getBoundingClientRect();if(y>n.top+4&&y<n.bottom-4&&y>top&&y<b.bottom&&document.elementFromPoint(x,y)?.closest('.tile')===t&&!document.elementFromPoint(x,y).closest('.raise,.mend,.slot'))return t.dataset.id;}}return null}", list(u))
        if found is None: return None if width != 390 else 'no ship could be brought under the price'
        # It is told when the finger came down, and the page hears of it much later.
        was = game('g.scrap'); t = now_(); stamped('down', *u, t); p.wait_for_timeout(600); stamped('up', *u, t+.6); p.wait_for_selector('#sheet .up'); p.wait_for_timeout(max(0, 1500-(now_()-t)*1000)); stamped('down', *u, t+.9); stamped('up', *u, t+.95); p.wait_for_timeout(400)
        if game('g.scrap') != was: return f'the second tap spent {was-game("g.scrap")} scrap'
        p.wait_for_timeout(500); tap('#sheet .up'); p.wait_for_timeout(300); return game('g.scrap') == was and 'the price did not answer afterwards'
    def moved():
        # The page moves under a finger while ships are swapped: another ship lies there when it is let go.
        if not small or width > height: return None
        # The page has heard of the finger before it moves, or it was pressed on what comes after.
        def pressed_(x, y):
            p.evaluate("()=>{window.on_=null;addEventListener('pointerdown',e=>{window.on_=e.target.closest?.('.seat')?.dataset.seat??'none'},{capture:true,once:true})}"); finger('down', x, y); p.wait_for_function('window.on_!==null'); assert p.evaluate('window.on_') == 'front', p.evaluate('window.on_')
        board(); game("(R.clearBoard(g),R.place(g,g.hand[0],'front',1),R.place(g,g.hand[1],'back',1),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(400)
        tap('#redraw'); p.wait_for_timeout(700); hand = 'JSON.stringify(g.hand)'; was = game(hand)
        # From a ship, and from an empty place.
        for i in (1, 2):
            r, s = box(f'.own .seat[data-seat=front][data-i="{i}"]'), box('.own .seat[data-seat=back][data-i="1"]'); x = max(r[0]+6, min(r[2]-6, (s[0]+s[2])/2))
            pressed_(x, r[3]-4); p.set_viewport_size({'width': width, 'height': height-70}); p.wait_for_timeout(120); finger('up'); p.wait_for_timeout(700); hand_ = game(hand); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(250)
            if hand_ != was: return f'a ship that was not touched was swapped, from place {i}'
        # A card in hand goes to the place that was pressed, or nowhere.
        tap('#redraw'); p.wait_for_timeout(400); had = game('g.back[1].id'); tap('#hand .card'); p.wait_for_timeout(300); r, s = box('.own .seat[data-seat=front][data-i="2"]'), box('.own .seat[data-seat=back][data-i="1"]'); x = max(r[0]+6, min(r[2]-6, (s[0]+s[2])/2))
        pressed_(x, r[3]-4); p.set_viewport_size({'width': width, 'height': height-70}); p.wait_for_timeout(120); finger('up'); p.wait_for_timeout(500); at_ = game('g.back[1]?.id'); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(250)
        if at_ != had: return 'the card went to another place than the one that was pressed'
    def edge():
        # A tap near the edge of a ship is for that ship, also where Chrome takes the neighbour.
        if not small or width < height: return None
        board(); r = box('.own .seat[data-seat=front][data-i="1"]'); s = box('.own .seat[data-seat=back][data-i="1"]')
        for y in range(int(r[3])-6, int(r[3])+10, 3): # the number of its hull hangs over the edge
            for x in ((r[0]+r[2])/2-8, (r[0]+r[2])/2+6):
                board(); p.evaluate("addEventListener('pointerdown',e=>{window.on_=e.target.closest?.('.own .seat')?.dataset.card??null},{capture:true,once:true})"); p.touchscreen.tap(x, y); p.wait_for_timeout(300); want = p.evaluate('window.on_')
                if not want: continue
                got = p.evaluate("document.querySelector('.own .looked')?.dataset.card??null")
                if got != want: return f'a tap on {want} at {x},{y} chose {got}'
    def strip():
        # The hand of a phone is moved to its end, and further: ships are still being swapped.
        if not small: return None
        board(); game("(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,6),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,R.place(g,g.hand[0],'front',1),fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500)
        if not p.locator('#redraw').is_visible(): return 'nothing to swap'
        tap('#redraw'); p.wait_for_timeout(700); r = box('#hand'); y = (r[1]+r[3])/2
        for _ in range(2): finger('down', r[2]-20, y); go((r[2]-20, y), (r[0]+8, y), 12); finger('up'); p.wait_for_timeout(500)
        left_ = p.evaluate("document.querySelector('#hand').scrollLeft"); return (p.locator('#redraw').get_attribute('aria-pressed') != 'true' or left_ < 20) and f"swapping {p.locator('#redraw').get_attribute('aria-pressed')}, the hand at {left_}"
    def close():
        # The cross answers at once, also after the flagship was held.
        board(); finger('down', *mid('.own .seat[data-seat=flag]')); p.wait_for_timeout(700); finger('up'); p.wait_for_selector('#sheet .x'); p.wait_for_timeout(130); tap('#sheet .x'); p.wait_for_timeout(150); return p.locator('#sheet').is_visible() and 'the first tap on the cross did nothing'
    def trader():
        # What is for sale is read by holding it. One more tap at once neither buys nor sells it.
        p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:900,scrap:300});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'shield',1);R.give(g,'ion',1);R.give(g,'ion',1);fleetGame.state=g;fleetGame.to('trade')}"); p.wait_for_selector('.buy:not([disabled])'); p.wait_for_timeout(900)
        for q in ('.sell', '.buy'):
            if not p.locator(q+':not([disabled])').count(): return f'nothing to press: {q}'
            p.locator(q).first.evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(150); a = mid(q); was = game('g.scrap'); t = now_(); stamped('down', *a, t); p.wait_for_timeout(600); stamped('up', *a, t+.6); p.wait_for_timeout(80); stamped('down', *a, t+.7); stamped('up', *a, t+.75); p.wait_for_timeout(400)
            if game('g.scrap') != was: return f'{q} was pressed: {was} to {game("g.scrap")}'
            p.wait_for_timeout(500)
        t = mid('.buy'); tap('.buy'); p.wait_for_timeout(400); return game('g.scrap') == was and 'it does not sell at all'
    def modified():
        # The arrows hurry the enemy's move. With another key they belong to the browser.
        p.evaluate(MAP, [3, ['fight'], True, 2, 2]); p.wait_for_timeout(300); tap('#map [data-i="%s"]' % game('g.map.raids[0].to')); p.wait_for_timeout(200); tap('#map .next'); p.wait_for_selector('#map.playing', timeout=5000); p.wait_for_timeout(500)
        if not p.locator('#map.playing').count(): return None
        p.keyboard.press('Alt+ArrowUp'); p.evaluate("dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',altKey:true,bubbles:true}))"); p.wait_for_timeout(60); on = p.locator('#map.playing').count()
        p.keyboard.press('ArrowLeft'); p.wait_for_timeout(150); return (not on and 'Alt and an arrow hurried it') or (p.locator('#map.playing').count() > 0 and 'the arrow did nothing')
    def drift():
        # Tapped twice at once, and the second time the finger slides off, or a busy page hears of it late: one is bought.
        if not small: return None
        def double(at, off, busy, before):
            before(); p.locator(at).first.evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(700); was = game('g.scrap'); r = box(at); x = r[0]+4 if off[0] else (r[0]+r[2])/2; y = r[1]+4 if off[1] else (r[1]+r[3])/2
            t = now_(); stamped('down', x, y, t); stamped('up', x, y, t+.05); p.wait_for_timeout(120)
            if game('g.scrap') == was: return None
            once_ = game('g.scrap'); t0 = t; t = max(now_(), t+.17)
            if t-t0 > .3: return None # this computer was too slow for two taps at once
            if busy: p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", busy)
            stamped('down', x, y, t); cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x+off[0], 'y': y+off[1], 'id': 1}], 'timestamp': t+.03}); stamped('up', x, y, t+.05); p.wait_for_timeout(500)
            return game('g.scrap') != once_ and f'{at} was pressed twice, {off} and busy for {busy}: {was}, {once_}, {game("g.scrap")}'
        def sale(): p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:900,scrap:300});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'shield',1);R.give(g,'brain',1);R.give(g,'ion',1);fleetGame.state=g;fleetGame.to('trade')}"); p.wait_for_selector('.sell')
        def works(view): deck(view); game("(g.scrap=400,fleetGame.state=g,fleetGame.build(),1)"); p.wait_for_timeout(300)
        for off in ((-14, 0), (0, -14), (-6, 0), (0, -6)):
            for busy in (0, 430):
                for at, before in (('.sell', sale), ('.sell:nth-of-type(2)', sale), ('#build .tile:not([data-id="0"]) .raise', lambda: works('cards')), ('#build .tile:not([data-id="0"]) .raise', lambda: works('list'))):
                    said = double(at, off, busy, before)
                    if said: return said
    def foe():
        # What is pressed is an enemy ship. The page turns meanwhile, and a place of one's own lies there.
        if not small or width < height: return None
        for n in (0, 1, 2):
            board(); game("(R.clearBoard(g),fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500); q = f'.foe .ship[data-seat=front][data-i="{n}"]'
            if not p.locator(q).count(): continue
            was = game('JSON.stringify([g.front,g.back])'); r = box(q)
            # Where one's own place with the same number comes to lie, if anything of the enemy ship is there now.
            p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(300); o = box(f'.own .seat[data-seat=front][data-i="{n}"]'); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300)
            x, y = (max(r[0], o[0])+min(r[2], o[2]))/2, (max(r[1], o[1])+min(r[3], o[3]))/2
            if min(r[2], o[2])-max(r[0], o[0]) < 4 or min(r[3], o[3])-max(r[1], o[1]) < 4: continue
            # The page has heard of the finger before it turns, or it was pressed on what comes after.
            p.evaluate("()=>{window.on_=null;addEventListener('pointerdown',e=>{window.on_=e.target.closest?.('.foe')?'1':'0'},{capture:true,once:true})}"); finger('down', x, y); p.wait_for_function('window.on_!==null'); assert p.evaluate('window.on_') == '1'; p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(200); finger('up'); p.wait_for_timeout(400); got = game('JSON.stringify([g.front,g.back])'); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300)
            if got != was: return f'enemy {n} was pressed, and a ship went to the place'
    def again():
        # Two taps at once, and the first one brought something else there: the second presses nothing, held or late.
        def second(x, y, off=(0, 0), wait=200, hold=50, busy=0, first=None):
            a = first or (x, y); t = now_(); stamped('down', *a, t); stamped('up', *a, t+.05); p.wait_for_timeout(120); t = max(now_(), t+wait/1000)
            if busy: p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", busy)
            stamped('down', x+off[0], y+off[1], t); hold > 50 and p.wait_for_timeout(hold); stamped('up', x+off[0], y+off[1], t+hold/1000); p.wait_for_timeout(500)
        # A ship is opened, and its price lies where it was.
        deck('list'); game('(g.scrap=400,1)'); tap('#build .tile[data-id="0"] .card'); p.wait_for_selector('#sheet .up'); u = mid('#sheet .up'); p.wait_for_timeout(700); tap('#sheet .x'); p.wait_for_timeout(700)
        found = p.evaluate("([x,y])=>{const l=document.querySelector('#build .scroll'),b=l.getBoundingClientRect(),top=b.top;for(const t of l.querySelectorAll('.tile')){const r=t.getBoundingClientRect();if(x>r.left+4&&x<r.right-4){l.scrollTop+=r.top+r.height/2-y;const n=t.getBoundingClientRect();if(y>n.top+4&&y<n.bottom-4&&y>top&&y<b.bottom&&document.elementFromPoint(x,y)?.closest('.tile')===t&&!document.elementFromPoint(x,y).closest('.raise,.mend,.slot'))return t.dataset.id;}}return null}", list(u))
        if found is not None:
            was = game('g.scrap'); second(*u, hold=540)
            if game('g.scrap') != was: return f'the price under a ship was paid: {was-game("g.scrap")}'
        if p.locator('#sheet').is_visible(): p.keyboard.press('Escape'); p.wait_for_timeout(700)
        # Off the board, and what lies behind the view gets nothing.
        for f in ('fighters', None):
            p.keyboard.press('Escape'); board(f); p.wait_for_timeout(700); tap('.own .seat[data-seat=front][data-i="1"]'); p.wait_for_selector('.own .looked', state='attached'); p.wait_for_timeout(400); tap('.own .seat[data-seat=front][data-i="1"]'); p.wait_for_selector('#sheet .off'); p.wait_for_timeout(700); o = mid('#sheet .off'); n = game('R.all(g).length'); second(*o, wait=170)
            if game('R.all(g).length') != n-1: return f'taken off, and {game("R.all(g).length")} ships of {n} are there'
    def unsteady():
        # While ships are swapped a card is held by a finger that is not quite still: that is no swap.
        if not small: return None
        board(); game("(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,5),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500)
        if not p.locator('#redraw').is_visible(): return 'nothing to swap'
        tap('#redraw'); p.wait_for_timeout(700); was = game('g.hand.join()')
        for off in ((-13, 0), (-6, 0), (12, 0), (0, 12)):
            if p.locator('#redraw').get_attribute('aria-pressed') != 'true': tap('#redraw'); p.wait_for_timeout(700)
            x, y = mid('#hand .card'); finger('down', x, y); p.wait_for_timeout(145); finger('move', x+off[0], y+off[1]); p.wait_for_timeout(600); finger('up'); p.wait_for_timeout(500)
            if game('g.hand.join()') != was: return f'a ship was swapped after a hold that drifted {off}'
            if p.locator('#sheet').is_visible(): tap('#sheet .x'); p.wait_for_timeout(400)
        if p.locator('#redraw').get_attribute('aria-pressed') != 'true': tap('#redraw'); p.wait_for_timeout(700)
        x, y = mid('#hand .card'); p.touchscreen.tap(x, y); p.wait_for_timeout(700); return game('g.hand.join()') == was and 'a tap swaps nothing'
    def quick():
        # What is meant twice counts twice: neighbours that lay still, taps that a busy page hears of together, and a list that was rolled in between.
        if small and width < height:
            board(); game("(R.clearBoard(g),fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(900); cards_ = p.evaluate("[...document.querySelectorAll('#hand .card')].map(e=>+e.dataset.id)"); a, c = mid('#hand .card >> nth=1'.replace(' >> nth=1', ':nth-of-type(2)')), mid('.own .seat[data-seat=front][data-i="1"]')
            p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", 580); p.wait_for_timeout(20); t = now_(); told = lambda kind, at, t: sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': at[0], 'y': at[1], 'id': 1}] if kind == 'touchStart' else [], 'timestamp': t}, 60000)))
            told('touchStart', a, t); told('touchEnd', a, t+.05); told('touchStart', c, t+.21); told('touchEnd', c, t+.26); p.wait_for_timeout(1600); sent.clear(); got = game('g.front[1]?.id')
            if got not in (cards_[1], None): return f'{cards_[1]} was tapped, and {got} came'
        deck('list'); game('(g.scrap=900,fleetGame.state=g,fleetGame.build(),1)'); p.wait_for_timeout(700)
        if not small:
            r = p.evaluate("[...document.querySelectorAll('#build .tile .raise')].slice(0,2).map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})"); was = game('g.scrap'); p.mouse.click(*r[0]); p.wait_for_timeout(60); one = game('g.scrap'); p.mouse.wheel(0, r[1][1]-r[0][1]); p.wait_for_timeout(140); under = p.evaluate("([x,y])=>document.elementFromPoint(x,y)?.closest('.raise')?.dataset.id??null", r[0]); p.mouse.down(); p.mouse.up(); p.wait_for_timeout(300)
            if one < was and under not in (None, '0') and game('g.scrap') == one: return 'the list was rolled, and the next price did not answer'
    def aside():
        # A finger lies a little aside for a while, and nothing has scrolled. Then it carries.
        if not small or width > height: return None
        board(); game("(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,6),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(900)
        a, c = mid('#hand .card:nth-of-type(2)'), mid('.own .seat[data-seat=front][data-i="1"]'); finger('down', *a); p.wait_for_timeout(150); finger('move', a[0]-13, a[1]); p.wait_for_timeout(500); go((a[0]-13, a[1]), (c[0], c[1]+34), 9); p.wait_for_timeout(60); finger('up'); calm()
        if not game('R.all(g).length'): return 'the ship stayed in the hand'
        board(); game("(R.give(g,'armour',1),g.kit=[g.cards.at(-1).id],fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500); a = mid('#kit .chip'); c = mid('.own .seat[data-seat=flag]'); finger('down', *a); p.wait_for_timeout(150); finger('move', a[0]-13, a[1]); p.wait_for_timeout(500); go((a[0]-13, a[1]), (c[0], c[1]+16), 9); p.wait_for_timeout(80); finger('up'); calm()
        return not game('g.flag.modules.length') and 'the module stayed in its row'
    def spoils():
        # Continue after a victory, tapped twice: the prizes that come up are not changed for others.
        if width != 844: return None
        p.evaluate("()=>{const {R,M}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,scrap:60});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};for(let i=0;i<8;i++)R.give(g,'battleship',6);R.deal(g);R.auto(g);fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(700)
        tap('#go'); p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.1', timeout=60000); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(700)
        if 'won' not in p.locator('#result').get_attribute('class'): return None
        # On a phone on its side the other cards come to lie just above where Continue was.
        r = box('#result .next'); was = game('g.scrap'); x = 630; t = now_(); stamped('down', x, r[1]+4, t); stamped('up', x, r[1]+4, t+.05); p.wait_for_timeout(180); y = p.evaluate("()=>document.querySelector('.redraw')?.getBoundingClientRect().bottom") or 0
        if not r[0] < x < r[2] or not 0 < r[1]+4-y+3 < 18: return f'nothing to test: {r}, {y}'
        first, t = t, max(now_(), t+.24); stamped('down', x, y-3, t); stamped('up', x, y-3, t+.05); p.wait_for_timeout(500)
        # Later than that it is no double tap: on a busy machine it was meant.
        return t-first < .6 and game('g.scrap') < was and f'{was-game("g.scrap")} scrap went to other cards'
    def between():
        # A browser gives a finger to a ship nearby. Redraw swaps the one under it, and none where none lies.
        if not small: return None
        hand = "(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,5),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"
        press = lambda x, y: (p.touchscreen.tap(x, y), p.wait_for_timeout(900))
        board(); game(hand); p.wait_for_timeout(700); tap('#redraw'); p.wait_for_timeout(900); a, c = box('#hand .card:nth-of-type(1)'), box('#hand .card:nth-of-type(2)'); was = game('g.hand.join()')
        if c[0]-a[2] < 3: return f'no gap: {a}, {c}'
        for x in ((a[2]+c[0])/2, a[2]+1.5, c[0]-1.5):
            press(x, (a[1]+a[3])/2)
            if game('g.hand.join()') != was: return 'a finger between two cards swapped one'
        press((c[0]+c[2])/2, (c[1]+c[3])/2)
        if game('g.hand.join()') == was: return 'a finger on a card swapped nothing'
        # On the board, at the edge towards the row before it.
        board(); game("(R.clearBoard(g),R.place(g,g.cards.find(c=>c.kind==='cruiser').id,'front',1),R.place(g,g.cards.find(c=>c.kind==='destroyer').id,'back',1),g.pile=g.cards.filter(c=>c.modules&&!R.all(g).some(s=>s.id===c.id)).map(c=>c.id),g.hand=[],g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(700)
        if game('!g.front[1]||!g.back[1]'): return 'nobody stands there'
        if p.locator('#redraw').get_attribute('aria-pressed') != 'true': tap('#redraw'); p.wait_for_timeout(900)
        r, front, back = box('.own .seat[data-seat=back][data-i="1"]'), game('g.front[1].id'), game('g.back[1].id'); press(r[0]+11.6, r[1]+1.7)
        if game('g.front[1]?.id') != front: return 'the ship before it was swapped'
        return game('g.back[1]?.id') == back and 'the ship under the finger was not swapped'
    def queued():
        # The page stands still, and hears of two fingers together: each is for what it was on.
        def told(kind, at, t): sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': at[0], 'y': at[1], 'id': 1}], 'timestamp': t}, 60000)))
        def hang(ms): p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", ms); p.wait_for_timeout(20); return now_()
        def heard(ms=1300): p.wait_for_timeout(ms); sent.clear()
        # The names of the pages answer while a page is on its way.
        board(); p.wait_for_timeout(500); a, c = mid('#pages [data-p="1"]'), mid('#pages [data-p="2"]'); t = now_(); stamped('down', *a, t); stamped('up', *a, t+.04); p.wait_for_timeout(130); stamped('down', *c, t+.21); stamped('up', *c, t+.25); p.wait_for_timeout(900)
        if p.locator('#map').is_visible(): return 'the page stayed on the map'
        for opened, first_, then_ in ((False, 1, 2), (True, 3, 0)):
            deck('list', opened=opened); p.wait_for_timeout(400); a, c = mid(f'#pages [data-p="{first_}"]'), mid(f'#pages [data-p="{then_}"]'); t = now_(); stamped('down', *a, t); stamped('up', *a, t+.04); p.wait_for_timeout(130); stamped('down', *c, t+.21); stamped('up', *c, t+.25); p.wait_for_timeout(900)
            if p.evaluate('fleetGame.page') != then_ or p.locator('#build .scroll').count() > 1: return f'from the deck: page {p.evaluate("fleetGame.page")} and not {then_}'
        if not small: return None
        deck('list'); game('(g.scrap=400,fleetGame.state=g,fleetGame.build(),1)'); p.wait_for_timeout(700); q = '#build .tile[data-id="0"] .raise'
        if width < height:
            r = p.evaluate("()=>{const top=document.querySelector('#build .scroll').getBoundingClientRect().top,l=[...document.querySelectorAll('#build .tile .raise')].map(b=>b.getBoundingClientRect()).filter(r=>r.top>top+4&&r.bottom<innerHeight-90);return l.slice(0,2).map(r=>[r.left,r.top,r.right,r.bottom])}")
            if len(r) == 2:
                a, c = ((r[0][0]+r[0][2])/2, (r[0][1]+r[0][3])/2), (width-3, (r[1][1]+r[1][3])/2); price = game('R.price(g,g.flag)'); was = game('g.scrap'); t = hang(580); told('touchStart', a, t); told('touchEnd', a, t+.05); told('touchStart', c, t+.22); told('touchEnd', c, t+.27); heard(1800)
                if game('g.scrap') < was-price: return f'beside a ship its price was paid: {was} to {game("g.scrap")}, one costs {price}'
        # Done, and a finger on the next card before the page has heard of it.
        board(); game("(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,5),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(700)
        if not p.locator('#redraw').is_visible(): return 'nothing to swap'
        tap('#redraw'); p.wait_for_timeout(900); was = game('g.hand.join()'); a, c = mid('#redraw'), mid('#hand .card:nth-of-type(2)'); t = hang(300); told('touchStart', a, t); told('touchEnd', a, t+.05); told('touchStart', c, t+.225); p.wait_for_timeout(335); told('touchEnd', c, now_()); heard()
        if game('g.hand.join()') != was: return 'a ship was swapped after Done'
        return p.locator('#redraw').get_attribute('aria-pressed') == 'true' and 'Done was not heard'
    def doubled():
        # Two quick taps on one spot of the hand, or on one price. A hold makes the second one longer than the first.
        def two(at, gap, first=.03, second=.05, off=0):
            t0 = t = now_(); stamped('down', *at, t); p.wait_for_timeout(max(0, (t+first-now_())*1000)); stamped('up', *at, max(now_(), t+first)); p.wait_for_timeout(max(0, (t0+gap-now_())*1000)); at = (at[0]+off, at[1]); t = max(now_(), t0+gap); stamped('down', *at, t); p.wait_for_timeout(second*1000); stamped('up', *at, max(now_(), t+second)); p.wait_for_timeout(500); return t-t0
        sheds = lambda: p.keyboard.press('Escape')
        # A ship is placed by them, and the wing that comes to lie there stays in the hand.
        sheds(); game('(fleetGame.state=R.fresh(),fleetGame.sail(),1)'); p.wait_for_timeout(700); at = mid('#hand .card:nth-child(3)')
        for _ in range(2): stamped('down', *at, now_()); stamped('up', *at, now_()+.03); p.wait_for_timeout(650)
        if game('R.all(g).length') != 1: return 'the ship was not placed by two slow taps'
        stamped('down', *at, now_()); stamped('up', *at, now_()+.03); p.wait_for_timeout(600)
        took = two(at, .13)
        if took < .3 and game('g.wings.some(Boolean)'): return 'a double tap on a ship sent a wing too'
        # The last swap: what came for the ship stays in the hand.
        sheds(); game("""(()=>{const f=R.fresh(),l=[10,1,2,4,5];Object.assign(f,{battle:2,best:2,xp:900,scrap:400});f.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5,redraw:1};
          f.hand=l;f.rest=[6,7,8,9];f.redrawn=[1,2,4,5];f.pile=[3,...f.cards.filter(c=>c.modules&&![...l,3,6,7,8,9].includes(c.id)).map(c=>c.id)];for(const [id,r,i] of [[1,'front',1],[2,'front',2],[4,'front',3],[5,'back',1]])R.place(f,id,r,i);fleetGame.state=f;fleetGame.to('fight',1,.2);return 1})()"""); p.wait_for_timeout(700)
        if not p.locator('#redraw').is_visible(): return 'nothing to swap'
        tap('#redraw'); p.wait_for_timeout(700); n = game('R.all(g).length'); took = two(mid('#hand .card'), .34, .03, .18)
        if game('g.redrawn.length') != 5: return 'the last ship was not swapped'
        if took < .37 and (game('R.all(g).length') != n or p.locator('#hand .held').count()): return 'what came for the last ship was taken at once'
        # Done lies at the end of the row, where it stays whatever the numbers beside it say. What comes
        # to lie there takes no second tap, also when that finger rests longer.
        board(); game("(R.clearBoard(g),g.hand=g.cards.filter(c=>c.modules).map(c=>c.id).slice(0,5),g.pile=g.cards.filter(c=>c.modules&&!g.hand.includes(c.id)).map(c=>c.id),g.rest=[],delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(700); tap('#redraw'); p.wait_for_timeout(900); a = box('#redraw')
        if p.locator('#redraw').get_attribute('aria-pressed') != 'true': return 'Redraw did not open'
        game("(document.querySelector('#command em').hidden=false,document.querySelector('#command em').textContent='−2',1)")
        if abs(box('#redraw')[2]-a[2]) > 1: return f"Done moves: {a}, {box('#redraw')}"
        took = two(((a[0]+a[2])/2, (a[1]+a[3])/2), .33, .025, .28)
        if took < .4 and (p.locator('#redraw').get_attribute('aria-pressed') == 'true' or p.locator('#sheet').is_visible()): return 'Done tapped twice opened something'
        if p.locator('#sheet').is_visible(): p.keyboard.press('Escape')
        # A price is paid once, also when the second finger rests a little longer.
        deck('list'); game('(g.scrap=300,g.flag.level=1,fleetGame.state=g,fleetGame.build(),1)'); p.wait_for_timeout(700); price = game('R.price(g,g.flag)'); took = two(mid('#build .tile[data-id="0"] .raise'), .27, .025, .13)
        if took < .33 and game('g.scrap') != 300-price: return f'one costs {price}, and {300-game("g.scrap")} was paid'
        # What is meant counts, also when the first finger lay there a little.
        game('(g.scrap=300,g.flag.level=1,fleetGame.state=g,fleetGame.build(),1)'); p.wait_for_timeout(900); two(mid('#build .tile[data-id="0"] .raise'), .45, .2, .04)
        if game('g.flag.level') != 3: return 'the second price that was meant was not paid'
        n = game('R.starPrice(g)'); game(f'(g.scrap={n}*9,fleetGame.state=g,fleetGame.build(),1)'); p.wait_for_timeout(900); p.locator('#build .deals .star').evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(300); was = game('g.bought??0'); two(mid('#build .deals .star'), .45, .2, .04)
        if game('g.bought??0') != was+2: return f'command was asked for twice, and {game("g.bought??0")-was} came'
        if not small: return None
        # The page stands still, and hears of both taps on a held ship when it is placed already.
        board(); game("(R.clearBoard(g),g.hand=['cruiser','destroyer'].map(k=>g.cards.find(c=>c.kind===k).id),g.rest=[],fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(700); at = mid('#hand .card'); tap('#hand .card'); p.wait_for_timeout(600); n = game('R.all(g).length')
        told = lambda kind, t: sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': at[0], 'y': at[1], 'id': 1}] if kind == 'touchStart' else [], 'timestamp': t}, 60000)))
        p.evaluate("()=>{setTimeout(()=>{const t=performance.now()+260;while(performance.now()<t);},0)}"); p.wait_for_timeout(20); t = now_(); told('touchStart', t); told('touchEnd', t+.03); told('touchStart', t+.105); told('touchEnd', t+.135); p.wait_for_timeout(1000); sent.clear()
        if game('R.all(g).length') != n+1: return f'{game("R.all(g).length")-n} ships came for one'
        return p.locator('#more').is_visible() and not p.locator('#hand .held').count() and 'a ship that stands there is still held'
    for f in (lower, alone, still_, locked, modules, escape, swap, corner, brief, cross, twice, moved, edge, strip, close, trader, modified, drift, foe, again, unsteady, quick, aside, spoils, between, queued, doubled): check(f.__name__, f)
    p.close(); assert not bad, (width, bad)
def pages(width, height, b, errors):
    """The deck, the map and the battle are pages: turned by a name, a button or a key, and never by a stroke. A finger on a ship moves the ship."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-pages-{width}-{name}.png'); game = lambda js: p.evaluate(f'(g=>{js})(fleetGame.state)')
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    tap = (lambda q: p.touchscreen.tap(*at(q))) if small else (lambda q: p.mouse.click(*at(q)))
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
    page = lambda: p.evaluate("(e=>{const n=+e.dataset.p,on=q=>!document.querySelector(q).hidden;return on('#build')===(n===0||n===3)&&on('#map')===(n===1)?n:-1})(document.querySelector('#pages [aria-current]'))")
    fleet = lambda: p.evaluate("(g=>JSON.stringify([g.front,g.back,g.wings,g.hand]))(fleetGame.state)")
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.locator('#pages').is_hidden(), 'nowhere to go before the first battle'
    if small: x, y = at('#line'); swipe(x+60, y, 120); assert p.locator('#map').is_hidden()
    p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate('()=>{fleetGame.state.seen.shop=1}'); p.evaluate(MAP, [3, ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(500)
    assert page() == 1 and p.locator('#pages button').evaluate_all("l=>l.map(b=>b.querySelector('span').textContent)") == ['Ships', 'Modules', 'Map', 'Battle'] and not p.evaluate(HIDDEN, '#pages button,#map .both button,#map .fleet'); shot('map')
    (p.tap if small else p.click)('#map .hex.elite.open'); p.wait_for_timeout(200)
    if small:
        # A stroke turns no page, either way, quick or slow.
        def stays(n, *spots):
            for x, y in spots:
                for dx in (190, -190):
                    x0 = min(max(x-dx/2, 12), width-12); finger('down', x0, y); to(min(max(x0+dx, 4), width-4), y, 5); assert p.locator('#fleet.sliding').count() == 0, (n, dx); finger('up'); p.wait_for_timeout(120); assert page() == n and p.locator('#sheet').is_hidden(), ('a stroke turned the page', n, dx, page())
        f = p.locator('#map .field').bounding_box(); x, y = f['x']+f['width']*.75, f['y']+f['height']*.3; scrolled = "(e=>[e.scrollTop,e.scrollHeight-e.clientHeight])(document.querySelector('#map .field'))"; was = p.evaluate(scrolled); swipe(x, y, 0, 140 if was[0] > was[1]/2 else -140); far = abs(p.evaluate(scrolled)[0]-was[0]); assert page() == 1 and far >= min(50, was[1]/2-1), ('up and down scrolls', was, far)
        stays(1, (width/2, y), (width/2, height-20), (width/2, 24)); assert p.locator('.hex.elite.on').count() == 1, 'the target is still chosen'
        tap('#pages [data-p="0"]'); rest(); assert page() == 0 and p.locator('#build .tile').count() > 3, page(); shot('deck'); assert not p.evaluate(HIDDEN, '#pages button')
        q = at('#build .tile .card >> nth=1'); more = p.evaluate("(e=>e.scrollHeight-e.clientHeight)(document.querySelector('#build .scroll'))"); swipe(q[0], q[1], 0, -160); assert page() == 0 and p.locator('#sheet').is_hidden() and p.evaluate("document.querySelector('#build .scroll').scrollTop") >= min(60, more-1), more
        stays(0, (width/2, height*.5), (width/2, height-20)); tap('#pages [data-p="3"]'); rest(); assert page() == 3 and p.locator('#build .gear').count() == game('fleetGame.R.modules(g).length') and p.locator('#build .raise').count() == 0; shot('modules'); stays(3, (width/2, height*.5), (width/2, height-20)); tap('#pages [data-p="1"]'); rest(); assert page() == 1 and p.locator('.hex.elite.on').count() == 1, 'the target is still chosen'
        tap('#pages [data-p="2"]'); rest()
    else: p.keyboard.press('ArrowRight'); rest()
    assert page() == 2 and game('g.map.cells[g.map.aim.to].kind') == 'elite' and p.locator('#go').text_content() == 'Attack'; p.wait_for_timeout(300); fits(p); shot('fleet')
    assert not p.evaluate(HIDDEN, '#pages button,#go,#purse,#menu,#pack'), p.evaluate(HIDDEN, '#pages button,#go,#purse,#menu,#pack')
    had, first = fleet(), '.own .seat.ship:not([data-seat=flag])'
    if small:
        stays(2, at('.zone.foe'), at('#line'), (width/2, height-20)); assert fleet() == had
        # A ship goes with the finger from the first, however quick, and the page stays. The same on a page that hangs, held first or not.
        ships = p.locator('.own .seat.ship:not([data-seat=flag])').evaluate_all("l=>l.map(e=>[e.dataset.seat,e.dataset.i,e.dataset.card])"); row = [k for k, s in enumerate(ships) if s[0] == ships[0][0]]; assert len(row) > 1, ships
        here, there = (at(f'.own .seat[data-seat={s[0]}][data-i="{s[1]}"]') for s in (ships[row[0]], ships[row[-1]])); on = lambda s: p.locator(f'.own .seat[data-seat={s[0]}][data-i="{s[1]}"]').get_attribute('data-card'); left = min(here, there)
        for wait, stall in ((.02, 0), (.1, 900), (.37, 900), (.6, 900)):
            a, z = on(ships[row[0]]), on(ships[row[-1]]); let = stroke(p, here, there, wait, stall=stall, up=False); p.wait_for_selector('.ghost', state='attached'); assert not p.locator('#fleet.sliding').count(); let(); landed(p); p.wait_for_timeout(350)
            assert page() == 2 and (on(ships[row[0]]), on(ships[row[-1]])) == (z, a) and p.locator('.ghost,.carrying,.lifted,.seat.over').count() == 0 and p.locator('#sheet').is_hidden(), ('they trade places', wait, stall, page())
        now_there = fleet(); assert now_there == had
        # Let go beside the places, between them or a little off, it goes to the nearest. Far from all it goes back.
        r = p.locator(f'.own .seat[data-seat={ships[row[-1]][0]}][data-i="{ships[row[-1]][1]}"]').bounding_box(); a, z = on(ships[row[0]]), on(ships[row[-1]]); stroke(p, here, (r['x']+r['width']/2, r['y']-9), .02, stall=0); landed(p); p.wait_for_timeout(350)
        assert (on(ships[row[0]]), on(ships[row[-1]])) == (z, a) or p.evaluate("([x,y])=>!!document.elementFromPoint(x,y).closest('.own .seat')", [r['x']+r['width']/2, r['y']-9]), 'just beside the place'
        p.evaluate("(f=>{const g=fleetGame.state;Object.assign(g,{front:f[0],back:f[1],wings:f[2],hand:f[3],was:null});fleetGame.state=g})", json.loads(now_there)); p.wait_for_timeout(300)
        tap('#pages [data-p="1"]') if page() == 2 else None; rest(); tap('#pages [data-p="2"]'); rest(); assert fleet() == now_there
        stroke(p, here, at('#foe' if p.locator('#foe').is_visible() else '.zone.foe'), .02, stall=0); landed(p); p.wait_for_timeout(400); assert fleet() == now_there and p.locator('.ghost').count() == 0, 'nothing takes it there'
        # A key while it is on its way puts it back.
        let = stroke(p, here, there, .02, stall=0, up=False); p.wait_for_selector('.carrying'); p.keyboard.press('Escape'); let(); p.wait_for_timeout(350); assert fleet() == now_there and p.locator('.ghost,.carrying').count() == 0 and p.locator('#sheet').is_hidden(), 'Escape'
        # Held and let go where it was, it opens.
        finger('down', *here); p.wait_for_selector('.own .lifted'); p.wait_for_timeout(400); assert p.locator('#sheet').is_hidden(); finger('up'); p.wait_for_selector('#sheet.full'); p.wait_for_timeout(450); tap('#sheet .x'); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden()
        # A second finger beside it changes nothing for the ship that is held.
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': there[0], 'y': there[1], 'id': 1}]}); p.wait_for_selector('.own .lifted'); two = {'x': width/2, 'y': 200, 'id': 2}
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': there[0], 'y': there[1], 'id': 1}, two]}); p.wait_for_timeout(60); assert p.locator('.own .lifted').count() == 1, 'a second finger'
        for k in range(1, 6): cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': there[0]+(here[0]-there[0])*k/5, 'y': there[1], 'id': 1}, two]}); p.wait_for_timeout(20)
        assert p.locator('.ghost').count() == 1 and page() == 2; cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []}); landed(p); rest(); assert fleet() == now_there and page() == 2 and p.locator('.lifted').count() == 0
        # The bar of the browser goes while a finger rests on a ship. The ship goes along all the same, and nothing is left behind.
        finger('down', *left); p.wait_for_timeout(90); p.set_viewport_size({'width': width, 'height': height-40}); p.wait_for_timeout(600); to(left[0]+150, left[1]); finger('up'); rest(); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300); assert page() == 2 and p.locator('.ghost,.carrying,.lifted,.gone').count() == 0 and p.locator('#sheet').is_hidden(), 'the screen changed'
        p.evaluate("(f=>{const g=fleetGame.state;Object.assign(g,{front:f[0],back:f[1],wings:f[2],hand:f[3],was:null});fleetGame.home()})", json.loads(now_there)); p.wait_for_timeout(300); assert fleet() == now_there and page() == 2, page()
        # Nor does one that opened the view of a ship and moves on from there.
        q = at('.own .seat[data-seat=flag]'); finger('down', *q); p.wait_for_selector('#sheet.full'); to(q[0]+(150 if q[0] < width-170 else -150), q[1]); finger('up'); rest(); p.wait_for_timeout(400); assert page() == 2 and p.locator('#sheet').is_visible(), 'held until it opened'; tap('#sheet .x'); p.wait_for_timeout(300)
        # A ship that is loose, there and back in one: it was carried, and opens nothing.
        x, y = left; p.evaluate("addEventListener('pointerdown',e=>{window.touching=e.pointerId},{once:true,capture:true})"); finger('down', x, y); p.wait_for_selector('.own .lifted')
        p.evaluate("([x,y])=>{const at=d=>new PointerEvent('pointermove',{bubbles:true,cancelable:true,pointerId:window.touching,pointerType:'touch',isPrimary:true,clientX:x+d,clientY:y}),l=[20,40,3].map(at),e=at(3);Object.defineProperty(e,'getCoalescedEvents',{value:()=>l});document.querySelector('.own .lifted').dispatchEvent(e)}", [x, y])
        finger('up'); landed(p); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden() and fleet() == now_there and page() == 2, 'there and back'
        # Held and moved while the page hangs. The flagship opens as it would have, and ten pixels carry a ship that was held.
        q = at('.own .seat[data-seat=flag]'); stroke(p, q, (q[0]+(150 if q[0] < width-170 else -150), q[1]), .6); rest(); p.wait_for_timeout(500); assert page() == 2 and p.locator('#sheet').is_visible(), 'the flagship, held on a busy page'; tap('#sheet .x'); p.wait_for_timeout(300)
        # It shook early, came back, and was carried after it had been held.
        assert batch(p, f'.own .seat[data-seat={ships[row[0]][0]}][data-i="{ships[row[0]][1]}"]', here, [(7, 0, 90), (1, 0, 155), (10, 0, 610), (3, 0, 655)]); landed(p); p.wait_for_timeout(500); assert p.locator('#sheet').is_hidden() and page() == 2 and fleet() == now_there, 'it shook early'
        stroke(p, left, (left[0]+10, left[1]), .6); landed(p); rest(); p.wait_for_timeout(400); assert page() == 2 and p.locator('#sheet').is_hidden() and fleet() == now_there, 'ten pixels'
        # And when it hangs on the way.
        finger('down', *there); p.wait_for_selector('.own .lifted'); to((here[0]+there[0])/2, there[1], 3); p.evaluate("()=>{setTimeout(()=>{const t=performance.now();while(performance.now()-t<600);},0)}"); to(*here, 4); finger('up'); landed(p); rest()
        assert page() == 2 and on(ships[row[0]]) == ships[row[-1]][2] and p.locator('.ghost,.carrying,.lifted').count() == 0 and p.locator('#sheet').is_hidden(), ('it hangs on the way', page()); had = fleet()
        # In the view of a ship a finger turns the ship.
        tap(first); p.wait_for_timeout(150); tap(first); p.wait_for_timeout(500); shot('ship'); swipe(width*.3, height*.25, 140); assert page() == 2 and p.locator('#sheet.full').is_visible(), (page(), p.locator('#sheet').get_attribute('class')); tap('#sheet .x'); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden()
        # The tap that comes right after the turn counts, every time.
        for _ in range(5): tap(first); p.wait_for_timeout(150); tap(first); p.wait_for_selector('#sheet.full'); p.wait_for_timeout(450); swipe(width*.3, height*.25, 140); tap('#sheet .x'); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden(), 'the cross after a turn'
        # The screen is turned while a ship is held over another: nothing is moved.
        q = at(first); finger('down', *q); p.wait_for_timeout(620); to(*at('.own .seat.ship:not([data-seat=flag]) >> nth=1')); p.wait_for_timeout(100); assert p.locator('.ghost').count() == 1
        p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(200); finger('up'); p.wait_for_timeout(200); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(300)
        assert fleet() == had and p.locator('.ghost,.carrying').count() == 0
    else:
        for want in (1, 3, 0, 0): p.keyboard.press('ArrowLeft'); rest(); assert page() == want
        shot('deck')
        for want in (3, 1, 2): p.keyboard.press('ArrowRight'); rest(); assert page() == want
    tap('#pages [data-p="0"]'); rest(); assert page() == 0; tap('#build .next'); rest(); assert page() == 1 and p.locator('.hex.elite.on').count() == 1
    # Raiders at the door: the other page waits for nothing, but the battle is theirs.
    p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(MAP, [3, ['fight'], True, 2, 2]); p.evaluate("()=>{const g=fleetGame.state,m=g.map;m.at=m.raids[0].to;fleetGame.M.wait(g);fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500)
    if p.locator('#map').is_visible(): assert p.locator('#map .next').text_content() in ('Defend', 'Play my hand')
    if small:
        # When the page has come the board answers at once.
        p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(MAP, [3, ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(500); p.tap('#map .hex.elite.open'); go = at('#go')
        tap('#pages [data-p="2"]'); p.wait_for_function("!document.querySelector('#fleet').matches('.sliding')"); p.touchscreen.tap(*go)
        try: p.wait_for_function("!document.querySelector('#jump').hidden||!!fleetGame.live", timeout=8000)
        except Exception: shot('stuck'); raise AssertionError(p.evaluate("[fleetGame.page,fleetGame.state.map.aim,document.querySelector('#yard').inert,document.querySelector('#toast').textContent,document.querySelector('#go').ariaDisabled,!!fleetGame.live,document.querySelector('#result').hidden]"))
    p.close()


def title(width, height, part, b, errors, calm=False):
    """The title that a visit begins with. ways: what is on it, and that every way from it leads back. games: the game beneath is the one that was left. ?play goes past it."""
    small = min(width, height) < 700; tag = f'{width}{"-calm" if calm else ""}'
    def visit(more='', url=URL):
        cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if calm else 'no-preference'); p = cx.new_page()
        if more: p.add_init_script(more)
        p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'title' in m.text else None); p.goto(url); return p
    def up(p): p.wait_for_selector('#front nav .go'); p.wait_for_timeout(650)
    p = visit(); up(p); shot = lambda name: p.screenshot(path=f'review/fleet-title-{tag}-{name}.png'); text = lambda q: p.locator(q).first.inner_text(); game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)')
    def tap(q, ms=750): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (tag, 'outside or covered', out)
    def cut(q): out = p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.outerHTML.slice(0,90))", q); assert not out, (tag, 'cut', out)
    is_up = lambda: p.evaluate("!!fleetGame.title&&document.querySelector('#fleet').matches('.titled')"); shut = lambda: p.locator('#sheet').is_hidden()
    def gone():
        p.wait_for_timeout(600); assert not is_up() and p.locator('#front').count() == 0
        # Chrome lets a worker that is in the middle of a hull have two seconds more.
        for _ in range(40):
            if not [w for w in p.workers if 'curtain' in w.url]: return
            p.wait_for_timeout(250)
        raise AssertionError((tag, 'the scene goes on behind the game'))
    if part == 'ways':
        # A new player: the name, one thing to do first, and nothing of the game to be reached beneath.
        assert text('#front .go') == 'Play' and p.locator('#front img').get_attribute('alt') == 'Armada Fleet' and p.evaluate("(e=>e.complete&&e.naturalWidth>400)(document.querySelector('#front img'))")
        seen('#front nav button'); cut('#front nav *'); assert not p.evaluate("[...document.querySelectorAll('#front nav button')].filter(e=>e.offsetHeight<44||e.offsetWidth<60).length"), 'room for a finger'
        assert p.evaluate("getComputedStyle(document.querySelector('#yard')).visibility") == 'hidden' and p.locator('#coach').is_hidden()
        if calm: p.wait_for_timeout(2500); assert p.locator('#front canvas').count() == 0 and not p.evaluate("document.getAnimations().filter(a=>document.querySelector('#front').contains(a.effect?.target)).length"), 'less motion is the picture'
        else: p.wait_for_selector('#front canvas.on', timeout=60000); p.wait_for_function('window.fleetGame.dock', timeout=60000)
        shot('new')
        # Everything opens over it, and closing it by any way there is leads back to the button it came from.
        for to, there in (('codex', '.codex'), ('tree', '.techtree'), ('records', '.records'), ('war', '.setup'), ('daily', '.daily-sheet'), ('settings', '.menu')):
            for way in ('.x', 'Escape', *(['.back'] if to in ('codex', 'records') else []), *(['.keep'] if to in ('war', 'daily') else [])):
                tap(f'#front [data-to={to}]'); p.wait_for_selector(f'#sheet{there},#sheet {there}'); assert is_up() and p.evaluate("document.querySelector('#front nav').inert")
                if way == '.x' and to in ('war', 'settings'): shot(to)
                if way == 'Escape': p.keyboard.press('Escape'); p.wait_for_timeout(300)
                else: tap(f'#sheet {way}')
                assert shut() and is_up() and p.evaluate('document.activeElement.dataset.to') == to, (tag, to, way, p.evaluate('document.activeElement.outerHTML.slice(0,90)'))
        # A ship of the codex is turned by hand here as well: the finger reaches the picture.
        tap('#front [data-to=codex]'); tap('#sheet .card'); p.wait_for_selector('#space.ready', timeout=60000); r = p.locator('#sheet .view').bounding_box()
        assert p.evaluate("([x,y])=>!!document.elementFromPoint(x,y)?.closest('#space')", [r['x']+r['width']/2, r['y']+r['height']/2]), (tag, 'the ship can not be turned'); p.keyboard.press('Escape'); p.wait_for_timeout(400); p.keyboard.press('Escape'); p.wait_for_timeout(400); assert shut() and is_up()
        # The settings are those of the menu in the game and nothing else, and Reset all comes back to them.
        tap('#front [data-to=settings]'); assert text('#sheet h2') == 'Settings' and p.locator('#sheet .line').count() <= 6 and p.locator('#sheet :is(.chart,.again,.own,.daily)').count() == 0; was = game('g.sound'); tap('.menu .quiet'); assert game('g.sound') != was; tap('.menu .quiet')
        tap('.menu .erase'); assert text('#sheet h2') == 'Reset all?'; seen('.losing .keep'); tap('#sheet .keep'); assert text('#sheet h2') == 'Settings'
        at = set()
        for _ in range(8): p.keyboard.press('Tab'); at.add(p.evaluate('document.activeElement.className'))
        assert 'line old' in at and 'line erase' in at, (tag, 'the keyboard passes by', at); tap('#sheet .x'); assert is_up()
        # In: the hint of the first ship. Two taps in the same place are one, whatever lies beneath.
        r = p.locator('#front .go').bounding_box(); press = p.touchscreen.tap if small else p.mouse.click
        for _ in range(2): press(r['x']+r['width']/2, r['y']+r['height']/2)
        gone(); p.wait_for_selector('#coach:not([hidden])'); assert not game('g.front.some(Boolean)') and p.evaluate('!fleetGame.live') and shut(); shot('in'); p.context.close()
        # Straight in. And where no worker can draw, the picture stays and the game is built all the same.
        p = visit(url=GAME); p.wait_for_selector('#coach:not([hidden])'); assert not is_up() and p.locator('#front').count() == 0; p.context.close()
        if calm: return
        for more in ('delete HTMLCanvasElement.prototype.transferControlToOffscreen;', "const W=Worker;window.Worker=class extends W{constructor(u,o){if(/curtain/.test(u))throw new Error('no');super(u,o)}};console.warn=()=>{};"):
            p = visit(more); up(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert is_up() and p.locator('#front canvas').count() == 0; p.context.close()
        # A phone that is turned: the scene fills the page and every button is there.
        if small:
            p = visit(); up(p); p.wait_for_selector('#front canvas.on', timeout=60000); p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(900); seen('#front nav button'); cut('#front nav *'); r = p.locator('#front canvas').bounding_box(); assert (round(r['width']), round(r['height'])) == (height, width), r; shot('turned'); p.context.close()
        return
    tap('#front .go'); gone()
    # Back to it from the menu, some way into a war, and in again: the same page with the same hand.
    p.evaluate(JOURNEY, [9, 900, 4]); p.evaluate("()=>{const g=fleetGame.state;Object.assign(g.records,{fights:9,wins:8});g.danger=2;fleetGame.state=g;fleetGame.to('fight')}"); p.wait_for_timeout(300); had = game('JSON.stringify([g.hand,g.front,g.back,g.scrap,g.battle,g.map.aim])')
    tap('#menu'); tap('.menu .to-title', 900); up(p); assert is_up() and text('#front .go b') == 'Continue' and 'Danger 2' in text('#front .go small'), text('#front .go'); cut('#front nav *'); seen('#front nav button'); shot('war-on')
    tap('#front .go'); gone(); assert game('JSON.stringify([g.hand,g.front,g.back,g.scrap,g.battle,g.map.aim])') == had and p.evaluate('fleetGame.page') == 2
    # Opened again it says the same, and Enter goes in without a button being looked for.
    p.reload(); up(p); assert text('#front .go b') == 'Continue'; p.keyboard.press('Enter'); gone(); assert game('g.battle') == 9 and game('JSON.stringify(g.hand)') == json.dumps(json.loads(had)[0], separators=(',', ':'))
    # A daily run from the title. It goes on from there, and a new war is still the player's own.
    p.reload(); up(p); tap('#front [data-to=daily]'); tap('.daily-sheet .start', 900); gone(); assert game('!!g.daily'); p.reload(); up(p); assert 'Daily run' in text('#front .go small'); cut('#front nav *')
    tap('#front [data-to=war]'); tap('#sheet .keep'); assert is_up() and game('!!g.daily'), 'nothing is given up by looking'; tap('#front .go'); gone(); assert game('!!g.daily') and p.evaluate("!document.querySelector('#yard').inert")
    p.reload(); up(p); tap('#front [data-to=war]'); assert 'own war is lost, not your daily run' in text('#sheet .go'), text('#sheet .go'); tap('#sheet .over', 900); gone(); assert game('!g.daily&&g.battle===0') and p.evaluate("JSON.parse(localStorage.getItem('armada-fleet-daily-1')).game.battle") == 0
    # What the systems paid while the game was closed is there however long one stays on the title, and whatever one opens there. Also when a daily run comes first.
    p.context.add_init_script("if(sessionStorage.gone){const k='armada-fleet-deck-1',g=JSON.parse(localStorage.getItem(k));g.away=Date.now()-36e5*sessionStorage.gone;localStorage.setItem(k,JSON.stringify(g));delete sessionStorage.gone}")
    def gone_for(hours): p.evaluate(JOURNEY, [9, 900, 4]); p.evaluate(MAP, [4, ['fight'], False]); p.evaluate("h=>{const g=fleetGame.state;g.records.tree={v:2,cores:40,own:{},lit:{}};fleetGame.state=g;fleetGame.sail();sessionStorage.gone=h}", hours); p.reload(); up(p)
    gone_for(6); had = game('g.scrap'); tap('#front [data-to=settings]'); tap('.menu .quiet'); tap('.menu .quiet'); tap('#sheet .x')
    for hidden in ('true', 'false'): p.evaluate(f"()=>{{Object.defineProperty(document,'hidden',{{configurable:true,get:()=>{hidden}}});document.dispatchEvent(new Event('visibilitychange'))}}")
    assert is_up() and game('g.scrap') == had; tap('#front .go'); gone(); assert text('#result h1') == 'Welcome back' and game('g.scrap') > had, (tag, had, game('g.scrap'))
    gone_for(6); had = game('g.scrap'); tap('#front [data-to=daily]'); tap('.daily-sheet .resume', 900); gone(); tap('#menu'); tap('.menu .own', 900); assert text('#result h1') == 'Welcome back' and game('g.scrap') > had, (tag, 'after a daily run', had, game('g.scrap')); tap('#result .next')
    # A battle that the page was closed in is told of when one goes in, and so is a war that was lost.
    p.evaluate("()=>{const g=fleetGame.state;g.records.tree={v:2,cores:40,own:{},lit:{}};fleetGame.state=g}"); battle(p); p.evaluate('sessionStorage.gone=6'); p.reload(); up(p); before = game('g.scrap'); assert is_up() and not p.evaluate('!!fleetGame.live') and text('#front .go b') == 'Continue'
    # It is fought to its end with what it began with: nothing is forged while it waits.
    own = lambda: (lambda g: (g['fight'], g['records']['tree']))(json.loads(p.evaluate("localStorage.getItem('armada-fleet-deck-1')"))); had = own(); assert had[0]['seed'] is not None
    tap('#front [data-to=tree]'); tap('.s-jump'); tap('.forge'); assert 'battle is not over' in text('#toast'), text('#toast'); tap('#sheet .x'); assert own() == had, (tag, 'the battle that waits', had, own())
    # What was earned while it waited is paid as well (Codex: it was lost).
    seen = "()=>{const e=document.querySelector('#toast'),b=e.getBoundingClientRect();if(!/while you were away/.test(e.textContent)||+getComputedStyle(e).opacity<.9)return false;e.style.pointerEvents='auto';const top=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===e;e.style.pointerEvents='';return top}"
    tap('#front .go', 0); p.wait_for_function(seen, timeout=5000); shot('paid'); p.wait_for_function('fleetGame.live', timeout=60000); assert game('g.scrap') > before, (tag, before, game('g.scrap')); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000)
    p.evaluate(LOST); p.reload(); up(p); assert text('#front .go small') == 'The war is over' and p.locator('#result').is_hidden(), text('#front .go'); tap('#front .go'); gone(); p.wait_for_selector('#result:not([hidden]) .next'); shot('over'); p.context.close()


def taps(width, height, b, errors, calm=False):
    """No second tap of a double tap buys, fights or ends the game. What Codex found on 26 December 2026."""
    small = min(width, height) < 700; tag = f'{width}{"-calm" if calm else ""}'
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if calm else 'no-preference').new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); text = lambda q: p.locator(q).first.inner_text()
    at = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    hit = (lambda *q: p.touchscreen.tap(*q)) if small else (lambda *q: p.mouse.click(*q))
    def tap(q): hit(*at(q))
    # The second one is a click of its own to the page, sent gap ms after the first.
    # A panel on its way in is waited for: under load it was measured below the screen.
    def twice(q, gap): p.evaluate("Promise.all([...document.querySelectorAll('#sheet .panel,#result .panel')].flatMap(e=>e.getAnimations()).filter(a=>a.effect.getTiming().iterations<9).map(a=>a.finished.catch(()=>{})))"); x, y = at(q); t0 = now_(); [press(x, y, t0+d) for d in (0, gap/1000)]; p.wait_for_timeout(500)
    # Each tap says itself when it was made, so that a busy computer changes nothing.
    cdp = p.context.new_cdp_session(p)
    def press(x, y, t):
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y, 'id': 1}], 'timestamp': t}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': [], 'timestamp': t+.02})
        else: [cdp.send('Input.dispatchMouseEvent', {'type': k, 'x': x, 'y': y, 'button': 'left', 'clickCount': 1, 'timestamp': t+d}) for k, d in (('mousePressed', 0), ('mouseReleased', .02))]
    def go(n): p.evaluate("()=>{const g=fleetGame.state;if(!g.spent)return;delete g.spent;fleetGame.home();fleetGame.sail()}"); tap(f'#pages [data-p="{n}"]'); p.wait_for_timeout(60); p.wait_for_function("!document.querySelector('#fleet').matches('.sliding')"); p.wait_for_timeout(120)
    page = lambda: p.evaluate('fleetGame.page'); idle = lambda: p.evaluate("!fleetGame.live&&document.querySelector('#jump').hidden&&document.querySelector('#result').hidden")
    def ready(n=3, *around):
        p.evaluate(JOURNEY, [16, 2500, 6]); p.evaluate(MAP, [n, list(around) or ['fight', 'elite'], False, 2, 2]); p.wait_for_timeout(300)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    for gap in (60, 330):
        # To the map lies where Attack is, and so does Keep my fleet on a phone.
        ready(); tap('#map .hex.elite.open'); p.wait_for_timeout(100); go(0); assert page() == 0 and game('g.map.aim') is not None, 'the deck does not forget the target'
        go(2); assert page() == 2 and text('#go') == 'Attack', text('#go')
        go(0); twice('#build .next', gap); assert idle() and page() == 1, ('To the map', gap, page())
        go(2); tap('#menu'); p.wait_for_timeout(200); p.locator('#sheet .again').scroll_into_view_if_needed(); tap('#sheet .again'); p.wait_for_timeout(200); twice('#sheet .keep', gap); assert idle() and page() == 2 and p.locator('#sheet').is_hidden(), ('Keep my fleet', gap, idle(), page(), p.locator('#sheet').is_hidden(), p.locator('#sheet').inner_text()[:80])
        # One level for each price, also in the view of a ship and of a module.
        p.evaluate("()=>{const g=fleetGame.state,c=fleetGame.R.give(g,'ion',1);g.scrap=999;fleetGame.state=g}"); build(p); one = game("g.hand[0]"); p.locator(f'#build .tile[data-id="{one}"]').scroll_into_view_if_needed(); p.wait_for_timeout(150); tap(f'#build .tile .card[data-id="{one}"]'); p.wait_for_selector('#sheet .acts .up'); p.wait_for_timeout(750)
        was = game(f'R.card(g,{one}).level'); twice('#sheet .acts .up', gap if gap < 300 else 200); assert game(f'R.card(g,{one}).level') == was+1, ('one level', gap); tap('#sheet .x'); p.wait_for_timeout(750)
        # A module opens on its own page, and nothing is bought where the finger is.
        rack(p); paid = game('g.scrap'); p.locator('#build .gear .card').first.scroll_into_view_if_needed(); p.wait_for_timeout(200); twice('#build .gear .card', gap); assert game('g.scrap') == paid and p.locator('#sheet.module').is_visible(), ('looking costs nothing', gap, paid, game('g.scrap'), p.locator('#sheet').get_attribute('class'), p.locator('#sheet').is_visible(), page()); tap('#sheet .x'); p.wait_for_timeout(750)
        # The way from the hand to the deck, and the pages answer afterwards.
        go(2); tap('#pack'); p.wait_for_timeout(750); tap('#sheet .tiles .card'); p.wait_for_timeout(750); assert p.locator('#sheet .up,#sheet .unfit').count() == 0; tap('#sheet .x'); p.wait_for_timeout(300)
        if p.locator('#sheet').is_visible(): tap('#sheet .x')
        p.wait_for_timeout(750); go(1); assert page() == 1, 'the pages answer again'
        # Flying home is not to wait there as well.
        p.evaluate(MAP, [3, ['fight'], True, 2, 2]); p.wait_for_timeout(300); tap(f'#map [data-i="{game("g.map.raids[0].to")}"]'); p.wait_for_timeout(200); assert 'Fly there' in text('#map .next'), text('#map .next'); turn_ = game('g.map.turn'); twice('#map .next', gap); assert idle() and game('g.map.turn') == turn_+1 and not p.locator('.leaving').count(), ('Fly there', gap, turn_, game('JSON.stringify([g.map.turn,g.map.raids,g.map.aim])'))
        # The enemy moves first, and until then a tap only hurries that along.
        p.wait_for_function("!document.querySelector('#map.playing')", timeout=20000); p.wait_for_timeout(300)
    # The cards keep their places while the page is open.
    p.evaluate("()=>{const g=fleetGame.state;for(let k=0;k<4;k++)fleetGame.R.give(g,'destroyer',1);g.scrap=999;fleetGame.state=g}"); build(p); order = lambda: p.locator('#build .tile .card').evaluate_all('l=>l.map(b=>b.dataset.id)'); was = order(); last = p.locator('#build .raise').last; last.scroll_into_view_if_needed(); n = last.get_attribute('data-id'); tap(f'#build .raise[data-id="{n}"]'); p.wait_for_timeout(500); assert order() == was
    # Two ships right after one another are meant, and so is leaving at once.
    a, c = was[-2:]; p.locator('#build .raise').last.scroll_into_view_if_needed(); had = game(f'[R.card(g,{a}).level,R.card(g,{c}).level]'); x, y = at(f'#build .raise[data-id="{a}"]'), at(f'#build .raise[data-id="{c}"]'); hit(*x); p.wait_for_timeout(60); hit(*y); p.wait_for_timeout(60); hit(*at('#build .next')); p.wait_for_timeout(500); dealt(p)
    assert game(f'[R.card(g,{a}).level,R.card(g,{c}).level]') == [n+1 for n in had] and page() == 1 and not game('g.spent'), ('what is meant is not held back', had, game(f'[R.card(g,{a}).level,R.card(g,{c}).level]'), page(), x, y)
    # Many modules on their own page: they scroll, one tap buys one level, and each page is found again as it was left.
    p.evaluate("()=>{const g=fleetGame.state;for(let k=0;k<30;k++)fleetGame.R.give(g,'ion',1);g.scrap=999;fleetGame.state=g}"); build(p); top = lambda: p.evaluate("document.querySelector('#build .scroll').scrollTop"); p.evaluate("document.querySelector('#build .scroll').scrollTop=50"); y0 = top(); rack(p); p.screenshot(path=f'review/fleet-taps-{tag}-many.png'); assert page() == 3 and top() == 0
    if small:
        x, y = at('#build .scroll'); send = lambda kind, *q: cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': q[0], 'y': q[1], 'id': 1}] if q else []})
        send('touchStart', x, y+50)
        for k in range(1, 11): send('touchMove', x, y+50-14*k); p.wait_for_timeout(16)
        send('touchEnd'); p.wait_for_timeout(700); assert page() == 3 and top() > 60 and p.locator('#sheet').is_hidden()
    last = p.locator('#build .gear .raise').last; last.scroll_into_view_if_needed(); p.wait_for_timeout(750); n = last.get_attribute('data-id'); x = top(); lv, paid = game(f'R.card(g,{n}).level'), game('g.scrap'); cost = game(f'R.price(g,R.card(g,{n}))')
    twice(f'#build .gear .raise[data-id="{n}"]', 60); p.wait_for_timeout(500); assert game(f'R.card(g,{n}).level') == lv+1 and game('g.scrap') == paid-cost, ('one level for a double tap', game(f'R.card(g,{n}).level'), lv); assert abs(top()-x) < 2, (top(), x)
    tap(f'#build .gear .card[data-id="{n}"]'); p.wait_for_timeout(700); assert p.locator('#sheet.module').is_visible(); tap('#sheet .x'); p.wait_for_timeout(700); assert page() == 3 and abs(top()-x) < 2, (top(), x)
    rack(p, False); assert page() == 0 and abs(top()-y0) < 2, (top(), y0); rack(p); assert abs(top()-x) < 2, (top(), x)
    # The hand is dealt from there as well.
    p.wait_for_timeout(700); tap('#build .next'); p.wait_for_selector('#map:not([hidden])'); dealt(p); assert page() == 1 and not game('g.spent')
    p.close()
    # A new module is new after a reload as well, and it is dealt first.
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    def reload(): p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(400)
    ready(); p.evaluate("()=>{const g=fleetGame.state;g.taught=true;g.gifts=fleetGame.R.rewards(g,16,{kind:'elite',won:4});g.gifts.picks=g.gifts.picks.map(l=>l.filter(k=>(k.kind??k)!=='brain'));g.spent=true;g.map.aim=null;fleetGame.state=g}"); reload(); p.wait_for_selector('#result.gifts:not([hidden]) .card.big')
    while p.locator('#result.gifts:not([hidden]) .card.big').count():
        p.wait_for_timeout(700); tap('#result.gifts:not([hidden]) .card.big'); p.wait_for_timeout(700)
        if p.locator('#result.gifts:not([hidden]) .card.big.taken').count(): p.wait_for_timeout(500)
    assert page() == 0 and p.locator('#pages em').count(), 'the ships come first, and the name of the other page says how many modules are new'; won = game('[...g.fresh].filter(i=>!R.card(g,i).modules)'); assert won and p.locator('#pages em').inner_text() == str(len(won)); rack(p); assert p.locator('#build .gear .new').count() == len(won) and p.locator('#pages em').count() == 0
    reload(); p.wait_for_timeout(500); assert page() == 0 and p.locator('#pages em').inner_text() == str(len(won)), 'also after a reload'
    # Far down among many it is still new until it has been in sight. (build() leaves the deck, and then all of them have been seen.)
    lie = lambda first: p.evaluate("([won,first])=>{const {state:g,R}=fleetGame,l=R.modules(g).map(c=>c.id).filter(i=>!won.includes(i));R.rack(g,first?[...won,...l]:[...l,...won])}", [won, first]); em = lambda: p.locator('#pages em').all_inner_texts(); still_new = [str(len(won))]
    slow = lambda on: p.evaluate("on=>{const e=Element.prototype;window.quick??=e.animate;e.animate=on?function(f,o){const x=quick.call(this,f,o);if(o?.duration===280)x.playbackRate=.02;return x}:quick}", on); press_ = lambda n: p.evaluate("n=>document.querySelector(`#pages [data-p=\"${n}\"]`).click()", n)
    p.evaluate("()=>{const {state:g,R}=fleetGame;window.had=JSON.stringify(g.cards.map(c=>c.id));for(let k=0;k<120;k++)R.give(g,'ion',1)}"); lie(False); rack(p); rack(p, False); assert em() == still_new, ('it was never in sight', em())
    # Nor is it seen behind the map, or while the page is on its way.
    rack(p); p.wait_for_timeout(500); tap('#build .glance'); p.wait_for_timeout(700); tap('#map .next'); p.wait_for_timeout(700); assert page() == 3; rack(p, False); assert em() == still_new, ('not behind the map', em())
    lie(True); slow(True); press_(3); p.wait_for_timeout(500); assert p.locator('#fleet.within').count() == 1; press_(0); p.wait_for_timeout(200); assert em() == still_new, ('not on its way in', em())
    # What lies still meanwhile answers, and the page is there at once.
    tap('#build .glance'); p.wait_for_timeout(500); assert p.locator('#map').is_visible() and p.locator('#fleet.within').count() == 0 and p.locator('#build .scroll').count() == 1; tap('#map .next'); p.wait_for_timeout(700); slow(False); assert page() == 0
    lie(False); rack(p); p.locator('#build .gear').last.scroll_into_view_if_needed(); p.wait_for_timeout(400); assert p.locator('#build .gear .new').count() == len(won); rack(p, False); assert em() == [], ('they have been seen', em())
    p.evaluate("()=>{const {state:g,R}=fleetGame,had=JSON.parse(window.had);g.cards=g.cards.filter(c=>had.includes(c.id));delete g.racks;fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(700)
    tap('#build .next'); p.wait_for_selector('#map:not([hidden])'); dealt(p); board(p); assert p.locator('#undo').is_hidden() and all(i in game('g.kit') for i in won), (won, game('g.kit'))
    # Game over: the keyboard finds only what is on the screen. The next game begins like the first one.
    p.evaluate("()=>{fleetGame.to('fight',1,40);const g=fleetGame.state;if(!fleetGame.R.all(g).length)fleetGame.R.auto(g);fleetGame.state=g;fleetGame.attack()}"); p.wait_for_function('fleetGame.live', timeout=60000); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result.over'); p.wait_for_timeout(700)
    for _ in range(8): p.keyboard.press('Tab'); assert p.evaluate("(e=>e===document.body||!!e.closest('#result'))(document.activeElement)"), p.evaluate('document.activeElement.outerHTML.slice(0,90)')
    p.close()


def music(width, height, b, errors):
    """Every screen has its piece. A battle gets its layers one by one, ends with a few bars and is switched off apart from the sound."""
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=width < 700, is_mobile=width < 700); p.on('pageerror', lambda e: errors.append(str(e))); tap = p.tap if width < 700 else p.click
    p.add_init_script("window.contexts=[];const A=AudioContext;window.AudioContext=class extends A{constructor(o){super(o);contexts.push(this)}}")
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.evaluate('contexts.length') == 0, 'nothing before the first touch'
    now = lambda name: p.wait_for_function("n=>fleetGame.music.now?.name===n", arg=name, timeout=30000)
    level = lambda: p.evaluate("""async()=>{const {ctx,out}=fleetGame.music,a=ctx.createAnalyser(),d=new Float32Array(a.fftSize=8192);out.connect(a);let top=0;
      for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,60));a.getFloatTimeDomainData(d);top=Math.max(top,...d.map(Math.abs))}out.disconnect(a);return top}""")
    share = lambda: p.evaluate('fleetGame.music.now.layers.map(g=>g.gain.value)')
    tap('#hand .card'); now('yard'); p.wait_for_timeout(1500); quiet = level(); assert .01 < quiet < .8, quiet
    p.evaluate(JOURNEY, [13, 1390, 9]); p.evaluate("fleetGame.to('boss',1,.05)"); p.wait_for_timeout(300); battle(p); now("boss")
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
    """Scrap is spent on the page of the deck: more command, upgrades, a ship that retires. After a battle it buys other ships to pick from."""
    small = width < 900
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(15000)
    p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: 'program not valid' in m.text and errors.append(m.text))
    def tap(q):
        e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)()
        p.wait_for_timeout(420)
    own = lambda k: p.evaluate('k=>fleetGame.state[k]??0', k); game = lambda js: p.evaluate(f'(({{state:g,R}})=>{js})(fleetGame)')
    lit = lambda: p.evaluate("""()=>[...document.querySelectorAll('#build button')].filter(b=>b.offsetWidth).map(b=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b,'::after'),more=k=>b.closest('.as-cards,.views')&&c.content!=='none'?-parseFloat(c[k]):0;return [b.className,{left:r.left,right:r.right,bottom:r.bottom,width:r.width,height:r.height+more('top')+more('bottom')}]}).filter(([c,r])=>r.left<0||r.right>innerWidth||r.height<38||r.width<38||/next|round/.test(c)&&r.bottom>innerHeight).map(x=>x[0])""")
    p.goto(GAME); p.wait_for_selector('.own .seat')
    p.evaluate("""()=>{const g=fleetGame.R.fresh(),add=(k,level=1)=>{const c={id:++g.uid,kind:k,level};g.cards.push(c);return c.id};g.cards=[];g.battle=g.best=16;g.scrap=1108;g.seen={map:7,brain:1,cloak:1,upgrade:1,repair:1,hold:1};
      g.front=[{id:add('cruiser',6),modules:[add('shield',5)]},{id:add('destroyer',5),modules:[]},null,null];g.back=[{id:add('battleship',9),modules:[]},null,null];g.wings=[null,null];
      add('shield',5);add('rail',7);add('cruiser',8);add('medic',6);add('bombers',6);add('destroyer',2);add('fighters');add('fighters');fleetGame.state=g;fleetGame.sail()}""")
    # With a hand on the table the deck is only looked at: nothing is for sale, and it says until when.
    p.wait_for_timeout(300); assert not p.evaluate(HIDDEN, '#go'); tap('#purse'); p.wait_for_timeout(500); assert p.locator('#build .raise,#build .star.star').count() == 0 and 'Locked until' in p.locator('#build .tell').inner_text(), p.locator('#build').inner_text()[:200]; assert not lit(), lit(); p.screenshot(path=f'review/fleet-shop-{width}-locked.png')
    build(p); assert p.locator('#build').is_visible() and p.locator('#build .raise').count() == game('R.deck(g).length')+1; assert not lit(), lit(); p.screenshot(path=f'review/fleet-shop-{width}.png')
    s = own('scrap'); tap('#build .star'); assert own('scrap') == s-80 and own('extra') == 1 and '110' in p.locator('#build .star .due').inner_text()
    # An upgrade keeps the page where it was. One that costs too much says so.
    five = game("g.cards.find(c=>c.kind==='destroyer'&&c.level===5).id"); q = f'#build .raise[data-id="{five}"]'; p.locator(q).evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(100)
    y = p.locator(q).bounding_box()['y']; s = own('scrap'); at = game(f'R.price(g,R.card(g,{five}))'); tap(q); got = own('scrap') == s-at, game(f'R.card(g,{five}).level'), p.locator(q).bounding_box()['y']-y, p.locator(q+':focus').count(); assert got[0] and got[1] == 6 and abs(got[2]) < 2 and got[3] == 1, (width, got); assert not lit(), lit(); p.screenshot(path=f'review/fleet-shop-{width}-raise.png')
    p.evaluate('fleetGame.state.scrap=3;fleetGame.build()'); p.wait_for_timeout(450); tap(q); assert own('scrap') == 3 and 'more scrap' in p.locator('#toast').inner_text(); p.evaluate('fleetGame.state.scrap=900;fleetGame.build()'); p.wait_for_timeout(450)
    # To retire a ship is on its page. It asks first, and a double tap is no yes. A deck of two hands stays whole.
    p.evaluate("()=>{const g=fleetGame.state,R=fleetGame.R;while(R.deck(g).length<R.smallest(g)+2)R.give(g,'destroyer',1);fleetGame.state=g}"); build(p)
    n = game('R.deck(g).length'); tap('#build .tile .card:has-text("Destroyer")'); p.locator('.wreckit').scroll_into_view_if_needed(); p.wait_for_timeout(250); p.locator('.wreckit').dblclick(); p.wait_for_timeout(200); assert game('R.deck(g).length') == n
    p.screenshot(path=f'review/fleet-shop-{width}-retire.png'); s = own('scrap'); fee = game('R.retirePrice(g)'); p.wait_for_timeout(700)
    if not p.locator('#sheet .over').count(): tap('.wreckit'); p.wait_for_timeout(700) # the second tap may have kept it
    tap('#sheet .over'); assert game('R.deck(g).length') == n-1 and own('scrap') == s-fee and game('R.retirePrice(g)') > fee, (own('scrap'), s, fee)
    assert p.locator('#sheet').is_hidden() and p.locator('#build').is_visible() and p.locator('#build .tile').count() == n
    # It is all there when the game opens again.
    p.evaluate("()=>{delete fleetGame.state.spent;fleetGame.sail();dispatchEvent(new Event('pagehide'))}"); s = own('scrap'); p.reload(); p.wait_for_selector('.own .seat'); assert own('scrap') == s and own('extra') == 1
    p.evaluate("()=>{const g=fleetGame.state;g.scrap=5000;fleetGame.state=g;fleetGame.sail()}"); nine = game("g.cards.find(c=>c.kind==='battleship').id"); build(p)
    tap(f'#build .tile .card[data-id="{nine}"]'); assert 'level 10' in p.locator('.soon').inner_text(); p.wait_for_timeout(700); p.screenshot(path=f'review/fleet-shop-{width}-ship.png')
    # A new outfit is seen at once.
    assert p.evaluate("document.querySelector('.view .vessel').dataset.refit") == '1'; tap('.acts .up'); p.wait_for_function("document.querySelector('#space').classList.contains('ready')"); assert p.evaluate("document.querySelector('.view .vessel').dataset.refit") == '2' and p.evaluate("fleetGame.theatre?.world?.ships.some(s=>s.unit.level===10&&s.refit===2)??false"); tap('#sheet .x')
    p.evaluate("""()=>{const {R,state:g}=fleetGame;g.gifts=R.rewards(g,16,{won:16});g.spent=true;localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}"""); p.reload()
    p.wait_for_selector('#result.gifts .card.big'); p.wait_for_timeout(500); s = own('scrap'); was = p.locator('.three').inner_text(); p.screenshot(path=f'review/fleet-shop-{width}-cards.png'); tap('.redraw')
    assert own('scrap') < s and p.locator('.three').inner_text() != was and p.locator('.three .card').count() == 3; q = own('scrap'); tap('.redraw'); assert q-own('scrap') == 2*(s-q), 'twice as dear'
    assert not p.evaluate(HIDDEN, '.redraw,.pass'); n, s = game('g.cards.length'), own('scrap'); tap('.pass'); p.wait_for_timeout(400); assert game('g.cards.length') == n and own('scrap') > s, 'none of them is a choice too'; p.close()


def rows(width, height, b, errors):
    """In Refit a ship and its price lie in one panel, with air to the next one, and nothing is cut."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(20000); p.on('pageerror', lambda e: errors.append(str(e)))
    tap = lambda q, ms=450: ((p.locator(q).first.tap if small else p.locator(q).first.click)(), p.wait_for_timeout(ms)); shot = lambda n: p.screenshot(path=f'review/fleet-rows-{width}-{n}.png')
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=90000)
    state = p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:2600,scrap:60});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',12,['shield','brain','torpedo']);R.give(g,'medic',2,['loader']);R.give(g,'bombers',12);for(const k of ['armour','hangar'])R.give(g,k,1);R.move(g,R.give(g,'brain',1),g.flag);R.deal(g);g.spent=true;g.news=g.cards.filter(c=>c.kind==='battleship'||c.kind==='bombers').map(c=>c.id);g.pin=g.cards.find(c=>c.kind==='battleship').id;g.view='list';return JSON.stringify(g)}""")
    p.add_init_script(f"localStorage.setItem('armada-fleet-deck-1',{json.dumps(state)})"); p.reload(); p.wait_for_selector('#build.open .tile', timeout=60000); p.wait_for_timeout(700); shot('open')
    bad = """()=>{const box=e=>e.getBoundingClientRect(),out=[],tiles=[...document.querySelectorAll('#build .tile')],hit=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
      for(const t of tiles){const a=box(t),name=t.innerText.replace(/\\s+/g,' ');
        const parts=[...t.querySelectorAll('.card,.raise,.new,.pinned,.name,.lv,.cost')].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!=='hidden');
        for(const e of parts){const r=box(e);if(r.left<a.left-1||r.right>a.right+1||r.top<a.top-1||r.bottom>a.bottom+1)out.push([name,e.className,'outside its panel']);if(e.matches('.raise')?[...e.children].some(c=>box(c).right>r.right-3||box(c).left<r.left+3):e.scrollWidth>e.clientWidth+1&&e.matches('.name'))out.push([name,e.className,'is cut']);}
        const flat=parts.filter(e=>!e.matches('.card'));for(let i=0;i<flat.length;i++)for(let j=i+1;j<flat.length;j++)if(hit(box(flat[i]),box(flat[j])))out.push([name,flat[i].className,'on',flat[j].className]);
        for(const u of tiles)if(u!==t){const c=box(u),dx=Math.max(c.left-a.right,a.left-c.right),dy=Math.max(c.top-a.bottom,a.top-c.bottom);if(Math.max(dx,dy)<6)out.push([name,'no air to the next',dx,dy]);}}
      return out}"""
    assert not p.evaluate(bad), (width, p.evaluate(bad)); assert p.locator('#build .tile .new').count() == 2
    # Beside the card it is still that ship.
    t = p.locator('#build .tile:has-text("Destroyer")').first; t.scroll_into_view_if_needed(); r, u = t.locator('.card').bounding_box(), t.locator('.raise').bounding_box(); x, y = (r['x']+r['width']+u['x'])/2, r['y']+r['height']/2; (p.touchscreen.tap if small else p.mouse.click)(x, y); p.wait_for_timeout(600)
    assert 'Destroyer' in p.locator('#sheet h2').inner_text(), width; tap('#sheet .x', 700)
    # A flagship with four places and a high price: beside the price is no part of it.
    p.evaluate("()=>{const {R}=fleetGame,g=fleetGame.state;g.xp=3100;g.flag.level=8;g.scrap=1600;for(const k of ['shield','torpedo','rail','loader','brain'])R.give(g,k,2);g.news=[];fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(600); shot('four'); assert p.locator('#build .tile[data-id="0"] .aboard s').count() == 4 and not p.evaluate(bad), (width, p.evaluate(bad))
    r, u = p.locator('#build .tile[data-id="0"] .card').bounding_box(), p.locator('#build .tile[data-id="0"] .raise').bounding_box()
    for x in (r['x']+r['width']-2, (r['x']+r['width']+u['x'])/2, u['x']+u['width']+14, u['x']+u['width']+18):
        (p.touchscreen.tap if small else p.mouse.click)(x, r['y']+r['height']/2); p.wait_for_timeout(700); assert p.evaluate('[fleetGame.state.flag.level,fleetGame.state.scrap]') == [8, 1600], (width, x, r, u)
        if p.locator('#sheet').is_visible(): tap('#sheet .x', 700)
    p.close()

COVERED = """()=>(l=>l.flatMap(c=>{const a=c.querySelector('.roll').getBoundingClientRect();return [...c.querySelectorAll('.new,.lv,.aboard>*,.cost,.name,.n,.pinned')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.left<a.right-1&&r.right>a.left+1&&r.top<a.bottom-1&&r.bottom>a.top+1}).map(e=>{const r=e.getBoundingClientRect(),c=e.closest('.card').getBoundingClientRect();return [e.className+' '+e.textContent,r.left-c.left,r.top-c.top,r.width,r.height].join(' ')})}))([...document.querySelectorAll('#hand .card:has(.roll)')])"""


def roll(width, height, b, errors):
    """A ship in the hand is swapped with one tap, and it shows. What is out has a tick, and a frame says what it means."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(15000); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); shot = lambda n: p.screenshot(path=f'review/fleet-roll-{width}-{n}.png'); title = lambda: p.locator('#title').inner_text(); on = lambda: 'rolling' in p.locator('#deck').get_attribute('class')
    tap = lambda q, ms=450: ((p.locator(q).first.tap if small else p.locator(q).first.click)(), p.wait_for_timeout(ms))
    start = """n=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:500,scrap:60,extra:20});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',2,['shield','torpedo']);R.give(g,'medic',2,['cloak']);R.give(g,'bombers',2);R.deal(g);if(n)g.pin=g.hand[0];fleetGame.state=g;fleetGame.to('fight',1,.2)}"""
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.evaluate(start, 0); p.wait_for_timeout(700); had = game('[...g.hand]')
    # What it costs is told before the first tap. Then one tap for each ship, and nothing to confirm.
    assert 'free' in p.locator('#redraw').get_attribute('aria-label'); tap('#redraw'); assert on() and p.locator('#hand .roll').count() == 5 and {t.strip() for t in p.locator('#hand .roll').all_text_contents()} == {'Free'} and 'Free' in title() and p.locator('#sheet').is_hidden() and p.locator('#coach').is_hidden(), (width, title()); shot('on')
    lie = lambda: p.locator('#hand .card').evaluate_all('l=>l.map(e=>+e.dataset.id)'); was = lie(); old = was[1]; box = p.locator(f'#hand [data-id="{old}"]').bounding_box(); tap(f'#hand [data-id="{old}"]', 60)
    assert p.locator('.leaving').count() == 1 and p.locator('.turned').count() == 1, 'the one that goes is seen leaving'; p.wait_for_timeout(700); shot('one')
    new = game('g.redrawn[0]'); now = lie(); assert p.locator('.leaving').count() == 0 and old not in now and now.index(new) == 1 and [x for x in now if x != new] == [x for x in was if x != old], (width, was, now)
    card = p.locator(f'#hand [data-id="{new}"]'); assert card.locator('.new').inner_text().lower() == 'new' and card.evaluate('e=>+getComputedStyle(e).opacity') == 1 and '→' in title() and abs(card.bounding_box()['x']-box['x']) < 2, (width, title())
    # It came just now, so it stays.
    tap(f'#hand [data-id="{new}"]'); assert game('g.redrawn.length') == 1 and new in game('g.hand') and 'goes back once' in p.locator('#toast').inner_text()
    p.keyboard.press('Escape'); p.wait_for_timeout(100); assert not on() and p.locator('#hand .roll').count() == 0 and p.locator('#redraw').is_visible() and p.locator(f'#hand [data-id="{new}"] .new').count() == 1
    # One that is placed is on the board and nowhere else. The hand holds those that are left.
    first = lie()[0]; tap(f'#hand [data-id="{first}"]'); tap('.own .seat.can'); out = f'.own .seat[data-card="{first}"]'; p.wait_for_timeout(300)
    inside = lambda q: p.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.width>=44&&r.height>=44&&!!document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest(q)}", q)
    assert first not in lie() and p.locator('#hand button').count() == len(lie()) and p.locator('.own .roll').count() == 0; shot('placed')
    tap(out); assert p.locator('.own .seat.looked').count() == 1; tap(out, 700); assert p.locator('#sheet').is_visible(); tap('#sheet .frame', 250); assert 'how rare' in p.locator('#toast').inner_text(); shot('frame'); p.keyboard.press('Escape'); p.wait_for_timeout(400)
    tap('#pack'); assert p.locator('.pack .card[data-id].on .tick').count() == 1 and 'Uncommon' in p.locator('.pack .legend').inner_text(); shot('deck'); tap('.pack .x', 750)
    # The one on the board can go back too, and its place is free again. The last one ends it, and a double tap does not pick up what came.
    p.evaluate("document.querySelector('#hand').scrollLeft=0"); tap('#redraw'); assert p.locator(out+' .roll').inner_text().strip() == 'Free' and '. Swap it for another, free' in p.locator(out).get_attribute('aria-label'); shot('board'); at = game("['front','back'].flatMap(r=>g[r].map((s,i)=>s&&[r,i])).find(Boolean)"); tap(out, 900); came = game('g.redrawn.at(-1)'); stands = game(f"g['{at[0]}'][{at[1]}]?.id") == came; assert stands == game(f"R.rowsFor(R.card(g,{came}).kind).includes('{at[0]}')") and first not in game('g.hand') and on()
    # The one that comes stands where the other stood and is marked there. A wing cannot, and lies in the hand.
    q = p.locator(f'.own .seat[data-card="{came}"] .new' if stands else f'#hand [data-id="{came}"] .new'); assert q.count() == 1 and (stands or 'in your hand' in title()) and p.locator('.own .roll').count() == 0, (width, title())
    for _ in range(3):
        left = game('R.redrawable(g)'); q = p.locator(f'#hand [data-id="{left[0]}"]'); q.scroll_into_view_if_needed(); r = q.bounding_box(); x, y = max(r['x'], 0)+20, r['y']+r['height']/2
        for _ in range(1+(len(left) == 1)): (p.touchscreen.tap if small else p.mouse.click)(x, y); p.wait_for_timeout(110)
        p.wait_for_timeout(400)
    assert game('R.redrawable(g).length') == 0 and not on() and p.locator('#redraw').is_hidden() and p.locator('.held').count() == 0 and '→' in title() and not set(had) & set(game('g.hand')), (width, title()); shot('all')
    # A double tap on one that is out takes that one and no other, a press opens it, and Undo is there after a look at the mode.
    p.evaluate(start, 0); p.wait_for_timeout(500); tap('#auto', 700); assert p.locator('#undo').is_visible(); tap('#redraw', 550); assert p.locator('#undo').is_hidden(); assert p.locator('#redraw span').is_visible() and p.locator('#redraw').inner_text() == 'Done', width; tap('#redraw', 550); assert not on() and p.locator('#undo').is_visible(); tap('#redraw', 550)
    # Every one on the board says it is free, and no boost covers that.
    out = game('R.all(g).map(s=>s.id)'); shot('out'); assert len(out) >= 4 and p.locator('.own .seat.frees .roll').count() == len(out) and all(inside(f'.own .seat[data-card="{i}"]') for i in out), (width, out)
    assert p.locator('.own .roll').evaluate_all("l=>l.every(e=>{e.style.pointerEvents='auto';const r=e.getBoundingClientRect(),ok=[.1,.5,.9].every(k=>document.elementFromPoint(r.left+r.width*k,r.top+r.height/2)?.closest('.roll')===e);e.style.pointerEvents='';return ok})"), (width, 'something covers Free')
    n = game('R.all(g).length'); r = p.locator('.own .seat.frees').first.bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']-6
    repeat(p, small, x, y, 2, 90)
    p.wait_for_timeout(700); new = game('g.redrawn[0]'); stands = game(f'R.all(g).some(s=>s.id==={new})'); assert game('g.redrawn.length') == 1 and game('R.all(g).length') == n-(not stands), (width, game('g.redrawn'))
    # What came in is in sight, and the name is read out.
    r = p.locator(f'.own .seat[data-card="{new}"]' if stands else f'#hand [data-id="{new}"]').bounding_box(); edge = width; assert r['x'] >= 0 and r['x']+r['width'] <= edge+12, (width, r, edge); assert ', swapped for ' in p.locator('#told').text_content(); shot('two')
    b_ = p.locator('.own .seat.frees').first; assert 'free' in b_.get_attribute('aria-label'); r = b_.bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2
    if small: c = p.context.new_cdp_session(p); c.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y}]}); p.wait_for_timeout(750); c.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    else: p.mouse.move(x, y); p.mouse.down(); p.wait_for_timeout(750); p.mouse.up()
    p.wait_for_timeout(500); assert p.locator('#sheet').is_visible() and game('g.redrawn.length') == 1; p.keyboard.press('Escape'); p.wait_for_timeout(500); tap('#redraw') if on() else None
    # With nine places taken a card that is left can be seen whole. A tap on an empty place only ends the mode, and what stays says so.
    p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:500,extra:40});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};for(let i=0;i<4;i++){R.give(g,'destroyer');R.give(g,'fighters')}R.deal(g);const all=g.cards.filter(c=>R.deck(g).includes(c)),w=all.filter(c=>c.kind==='fighters'),d=all.filter(c=>c.kind==='destroyer'||c.kind==='cruiser'),use=[...d.slice(0,7),...w.slice(0,2)].map(c=>({id:c.id,modules:[]})),left=[...d.slice(7),...w.slice(2)].slice(0,2);g.front=use.slice(0,4);g.back=use.slice(4,7);g.wings=use.slice(7);g.hand=[...use.map(s=>s.id),...left.map(c=>c.id)];g.pile=all.map(c=>c.id).filter(id=>!g.hand.includes(id));g.rest=[];fleetGame.state=g;fleetGame.to('fight',1,.2)}"); p.wait_for_timeout(500)
    assert p.locator('#hand button').count() == p.locator('#hand .card').count() <= 2; q = p.locator('#hand .card').first; q.scroll_into_view_if_needed(); p.wait_for_timeout(150); shot('nine'); r = q.bounding_box()
    assert p.evaluate("([x,y,w,h])=>[.1,.5,.9].every(k=>document.elementFromPoint(x+w*k,y+h/2)?.closest('#hand .card'))", [r['x'], r['y'], r['width'], r['height']]), (width, 'a card that is left is covered')
    p.evaluate(start, 0); p.wait_for_timeout(500); tap('#redraw'); tap('.own .seat.empty'); assert not on() and game('R.all(g).length') == 0, (width, 'an empty place')
    # The pinned one stays, and taking ships by another way ends it.
    p.evaluate(start, 1); p.wait_for_timeout(500); pin = game('g.pin'); tap('#redraw'); assert 'pinned. It stays' in p.locator(f'#hand [data-id="{pin}"]').get_attribute('aria-label')
    # What is free to swap covers nothing else on the card.
    over = p.evaluate(COVERED); assert not over, (width, over)
    assert p.locator('#hand .roll').count() == 4; tap(f'#hand [data-id="{pin}"]'); assert pin in game('g.hand') and 'pinned' in p.locator('#toast').inner_text(); tap('.own .seat[data-seat=flag]'); assert not on()
    p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:500,extra:20});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',4,['shield','armour','brain']);R.deal(g);g.news=[...g.hand];fleetGame.state=g;fleetGame.to('fight',1,.2)}"); p.wait_for_timeout(500); tap('#redraw'); shot('many'); assert not p.evaluate(COVERED), (width, p.evaluate(COVERED)); tap('#redraw', 550)
    # The prizes turn over as well, and say what they cost before and after.
    p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:900,scrap:500});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2};R.deal(g);g.spent=true;g.gifts={...R.rewards(g,8,{kind:'fight',won:true}),at:8,kind:'fight',won:true};localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g));fleetGame.state=g}"); p.reload(); p.wait_for_selector('#result.gifts .card'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(500)
    cost = game('R.redrawPrice(g)'); assert str(cost) in p.locator('.redraw').inner_text(); lay = [p.locator('.three .card').nth(i).bounding_box() for i in range(3)]; went = p.evaluate("()=>{document.querySelector('.redraw').click();return [...document.querySelectorAll('.leaving')].map(e=>[parseFloat(e.style.left),parseFloat(e.style.width)])}")
    assert len(went) == 3 and all(abs(a[0]-l['x']) < 1 and abs(a[1]-l['width']) < 1 for a, l in zip(went, lay)), (width, 'each leaves from its own place', went, lay); p.wait_for_timeout(900); shot('prizes'); assert p.locator('.three .new').count() == 3 and p.locator('.leaving').count() == 0 and game('g.scrap') == 500-cost and str(2*cost) in p.locator('.redraw').inner_text(); p.close()
def lay(width, height, b, errors, calm=False):
    """The ships of the refit lie as cards or as a list, in the order the player likes. The shuffle turns them all and deals a hand."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if calm else 'no-preference').new_page(); p.set_default_timeout(20000); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); shot = lambda n: p.screenshot(path=f'review/fleet-lay-{width}-{n}.png'); tap = lambda q, ms=450: ((p.locator(q).first.tap if small else p.locator(q).first.click)(), p.wait_for_timeout(ms))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=90000)
    fleet = """()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:3100,scrap:200});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',12,['shield','brain','torpedo']);R.give(g,'cruiser',4,['repair']);R.give(g,'medic',3,['cloak']);R.give(g,'bombers',12);for(const k of ['shield','torpedo','rail'])R.move(g,R.give(g,k,2),g.flag);R.give(g,'armour',1);R.give(g,'brain',2);R.deal(g);g.spent=true;g.news=[];g.pin=g.cards.find(c=>c.kind==='medic').id;fleetGame.state=g;fleetGame.build()}"""
    p.evaluate(fleet); p.wait_for_timeout(700); assert p.locator('.tiles.as-cards').count() == 1 and p.locator('[data-view=cards][aria-pressed=true]').count() == 1; shot('cards')
    bad = """()=>{const box=e=>e.getBoundingClientRect(),out=[],tiles=[...document.querySelectorAll('#build .tiles .tile')];
      for(const t of tiles){const a=box(t),parts=[...t.querySelectorAll('.raise,.pinned,.name,.lv,.cost')].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!=='hidden'),said=t.innerText.replace(/\\s+/g,' ');
        for(const e of parts){const r=box(e);if(r.left<a.left-1||r.right>a.right+1||r.top<a.top-1||r.bottom>a.bottom+1)out.push([said,e.className,'outside its card']);if(e.matches('.raise')?[...e.children].some(c=>box(c).right>r.right-1||box(c).left<r.left+1):e.matches('.name')&&e.scrollWidth>e.clientWidth+1)out.push([said,e.className,'is cut']);}
        const low=parts.filter(e=>e.matches('.raise,.name'));for(const e of low)for(const f of low)if(e!==f){const q=box(e),r=box(f);if(q.left<r.right-1&&q.right>r.left+1&&q.top<r.bottom-1&&q.bottom>r.top+1)out.push([said,e.className,'on',f.className]);}}
      return out}"""
    assert not p.evaluate(bad), (width, p.evaluate(bad))
    pass
    # The flagship is the largest of them, on a card as wide as two, and a ship dropped on either half of it stays on that side.
    wide = p.evaluate("[...document.querySelectorAll('#build .tiles .tile')].map(t=>[t.dataset.id==='0',t.offsetWidth,t.querySelector('.pic').clientWidth,t.querySelector('.pic').clientHeight])"); flag = [x for x in wide if x[0]][0]; rest = [x for x in wide if not x[0]]
    assert flag[1] > 2*rest[0][1] and flag[2] > 2*max(x[2] for x in rest)-12 and flag[3] >= max(x[3] for x in rest), (width, flag, rest[0])
    # The price is on the card, and the card opens the ship.
    lv = game('g.flag.level'); tap('#build .raise[data-id="0"]'); assert game('g.flag.level') == lv+1; tap('#build .tile:has-text("Battleship") .card'); assert 'Battleship' in p.locator('#sheet h2').inner_text(); tap('#sheet .x', 600)
    cdp = p.context.new_cdp_session(p) if small else None
    def finger(kind, x=0, y=0):
        if small: cdp.send('Input.dispatchTouchEvent', {'type': {'down': 'touchStart', 'move': 'touchMove', 'up': 'touchEnd'}[kind], 'touchPoints': [] if kind == 'up' else [{'x': x, 'y': y, 'id': 1}]})
        elif kind == 'move': p.mouse.move(x, y)
        elif kind == 'down': p.mouse.move(x, y); p.mouse.down()
        else: p.mouse.up()
    ids = lambda: p.locator('#build .tiles:not(.aloft) .tile').evaluate_all('l=>l.map(t=>+t.dataset.id)'); sheet = lambda: p.locator('#sheet').is_visible()
    def spot(i): q = p.locator('#build .tiles .tile .card').nth(i); reach(q); p.wait_for_timeout(60); r = q.bounding_box(); return r['x']+r['width']/2, r['y']+min(24, r['height']/2)
    def carry(i, j, end='up', hold=420):
        spot(j); (x, y), (X, Y) = spot(i), spot(j); (x, y) = spot(i); finger('down', x, y); p.wait_for_timeout(hold if small else 20)
        if small and hold > 400: lifted(p)
        for k in range(1, 8): finger('move', x+(X-x)*k/7, y+(Y-y)*k/7); p.wait_for_timeout(24)
        if end == 'up': finger('up'); p.wait_for_timeout(300); landed(p)
    top = lambda: p.evaluate("document.querySelector('#build .scroll').scrollTop")
    for view in ('cards', 'list'):
        tap(f'[data-view={view}]'); assert p.locator(f'.tiles.as-{view}').count() == 1 and game('g.view') in (view, None)
        p.evaluate("document.querySelector('#build .scroll').scrollTop=0"); p.wait_for_timeout(120)
        if view == 'cards':
            for half, k in ((.25, 3), (.75, 0)):
                was = ids(); x, y = spot(k); r = p.locator('#build .tiles .tile[data-id="0"]').bounding_box(); X, Y = r['x']+r['width']*half, r['y']+30; finger('down', x, y); p.wait_for_timeout(420 if small else 20)
                if small: lifted(p)
                for i in range(1, 8): finger('move', x+(X-x)*i/7, y+(Y-y)*i/7); p.wait_for_timeout(24)
                for i in range(6): finger('move', X+i%2, Y); p.wait_for_timeout(24)
                seen_ = ids(); finger('move', X, Y); p.wait_for_timeout(40); assert ids() == seen_, 'it settles'; finger('up'); p.wait_for_timeout(300); landed(p); assert sorted(ids()) == sorted(was) and ids() != was, (width, half, was, ids())
        was = ids(); carry(0, 1); now = ids(); assert now == [was[1], was[0]]+was[2:] and game('g.order') == now and not sheet() and p.locator('.aloft,.vacant,.hauling').count() == 0, (width, view, was, now)
        # Escape puts it back, and so does nothing else than a drop.
        carry(1, 0, 'stay'); shot('lift-'+view); assert p.locator('.aloft').count() == 1 and ids() == was; p.keyboard.press('Escape'); finger('up'); p.wait_for_timeout(300); landed(p); assert (ids() == now, p.locator('.aloft').count(), sheet(), game('g.order') == now) == (True, 0, False, True), (width, view, ids(), now, sheet())
        if small:
            # The browser may take the finger away after that. Then the next tap is a tap.
            carry(1, 0, 'stay'); p.keyboard.press('Escape'); cdp.send('Input.dispatchTouchEvent', {'type': 'touchCancel', 'touchPoints': []}); landed(p); p.wait_for_timeout(100); other = 'list' if view == 'cards' else 'cards'
            tap(f'[data-view={other}]'); assert p.locator(f'.tiles.as-{other}').count() == 1, 'the tap after a finger that was taken away'; tap(f'[data-view={view}]'); assert ids() == now
        # A finger that is not held first scrolls.
        if small: y0 = top(); (x, y) = spot(1); stroke(p, (x, y), (x, y-96), .01, stall=0); p.wait_for_timeout(300); assert ids() == now and top() > y0+20 and not sheet(), (width, view, y0, top())
        if small:
            # The same on a page that hangs: a quick stroke takes nothing along, and a ship that was held goes to the next place, from where it was taken.
            p.evaluate("document.querySelector('#build .scroll').scrollTop=0"); x, y = spot(0); y0 = top(); p.evaluate("()=>{window.hauled=0;const f=document.querySelector('#fleet');new MutationObserver(()=>{if(f.matches('.hauling'))window.hauled++}).observe(f,{attributes:true,attributeFilter:['class']})}"); stroke(p, (x, y), (x, y-100), .1); p.wait_for_timeout(400); assert top() > y0+20 and not p.evaluate('window.hauled') and ids() == now and p.locator('.aloft').count() == 0 and not sheet(), (width, view, 'a quick stroke')
            spot(1); here, there = spot(0), spot(1); there = there[0]+p.locator('#build .tiles .tile .card').nth(1).bounding_box()['width']*.25, there[1]; y0 = top(); let = stroke(p, here, there, .45, up=False); lifted(p); assert height > 500 or top() == y0 > 60, ('the list stays when they trade places', view, y0, top()); p.wait_for_function("x=>{const r=document.querySelector('.aloft .card').getBoundingClientRect();return Math.abs(r.x+r.width/2-x)<14}", arg=there[0]); r = p.locator('.aloft .card').bounding_box(); assert abs(r['x']+r['width']/2-there[0]) < 14 and r['y'] < there[1] < r['y']+r['height'], ('it hangs under the finger', r, there); let(); landed(p); assert ids() == [now[1], now[0]]+now[2:] and not sheet(), (width, view, ids(), now)
            p.evaluate("(ids=>{const g=fleetGame.state;fleetGame.R.lay(g,ids);fleetGame.home();fleetGame.build()})", now); p.wait_for_timeout(500); assert ids() == now
        q = p.locator('#build .tiles .tile .card').nth(2); one = int(q.get_attribute('data-id')); q.focus(); p.keyboard.press('Alt+ArrowLeft'); p.wait_for_timeout(250); assert ids()[1] == one and game('g.order') == ids() and p.evaluate("+document.activeElement.dataset.id") == one
    was = ids(); p.reload(); p.wait_for_selector('#build.open .tiles.as-list'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert ids() == was; p.wait_for_timeout(700)
    game("R.give(g,'destroyer',1)"); p.evaluate('fleetGame.home();fleetGame.build()'); p.wait_for_timeout(600); assert ids()[:-1] == was and len(ids()) == len(was)+1, 'a new ship comes last'
    # Every card shows its back, then the hand is held up and lies on the page that comes.
    tap('[data-view=cards]'); n = game('R.deck(g).length+R.modules(g).length')
    p.evaluate("""()=>{const $=q=>document.querySelector(q),shown=q=>!!$(q)?.offsetWidth,begin=()=>{const l=document.querySelectorAll('.flyer .back').length;if(!l)return requestAnimationFrame(begin);window.backs=[l,shown('#build'),!fleetGame.state.spent];};begin();
      // How long the hand is held up, from when it says so until it comes down.
      window.held=new Promise(ok=>{let from=0;const o=new MutationObserver(()=>{const e=$('.shuffling');if(!from&&e?.querySelector('small')?.textContent==='Tap to go on')from=performance.now();if(from&&(!e||e.matches('.lands'))){o.disconnect();ok([shown('#map'),performance.now()-from]);}});
        o.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});setTimeout(()=>ok([false,0]),30000);});}"""); tap('#build .next', 60)
    if calm: assert p.locator('.shuffling').count() == 0 and p.locator('#map').is_visible() and not game('g.spent')
    else:
        p.wait_for_function('window.backs'); assert p.evaluate('window.backs') == [n, True, True]; there, long = p.evaluate('window.held'); assert there and long >= 1500, ('the hand stays up to be read', there, long); dealt(p); assert p.locator('#map .choice .held > span:not(.lead)').count() == game('g.hand.length') and p.locator('#map .choice .bits s').evaluate_all('l=>l.map(e=>+e.dataset.gear)') == game('g.kit')
        # The page hangs before the first picture. It says that the hand is there when the last card has come to rest, not before.
        p.evaluate(fleet); p.wait_for_timeout(900)
        p.evaluate("""()=>{window.turning=null;let hung=false;const o=new MutationObserver(()=>{const e=document.querySelector('.shuffling');if(!e)return;if(!hung){hung=true;requestAnimationFrame(()=>{const t=performance.now();while(performance.now()-t<1300);});}
          if(e.querySelector('small')?.textContent==='Tap to go on'){o.disconnect();requestAnimationFrame(()=>{const a=document.querySelector('.flyer').getAnimations()[0];window.turning=a.effect.getTiming().duration-2400-a.currentTime;});}});o.observe(document.body,{subtree:true,childList:true,characterData:true});}"""); tap('#build .next', 60)
        p.wait_for_function('window.turning!==null'); assert p.evaluate('window.turning') < 60, ('cards still turn, ms', p.evaluate('window.turning')); dealt(p)
        # A tap soon after such a hang goes past it all the same: what counts is how long ago it was asked for.
        p.evaluate(fleet); p.wait_for_timeout(900)
        p.evaluate("""()=>{window.gone=null;const o=new MutationObserver(()=>{const e=document.querySelector('.shuffling');if(!e)return;o.disconnect();requestAnimationFrame(()=>{const t=performance.now();while(performance.now()-t<1300);});document.querySelector('.flyer').getAnimations()[0].ready.then(()=>setTimeout(()=>{e.click();window.gone=e.getAnimations().length>0;},60));});o.observe(document.body,{subtree:true,childList:true});}"""); tap('#build .next', 60)
        p.wait_for_function('window.gone!==null'); assert p.evaluate('window.gone'), 'a tap after a hang'; dealt(p)
        # Half a second after the button is no double tap, however long the page took to begin. By itself it ends after five seconds.
        p.evaluate(fleet); p.wait_for_timeout(900); r = p.locator('#build .next').bounding_box()
        p.evaluate("()=>{window.took=0;addEventListener('click',()=>{const t=performance.now();while(performance.now()-t<300);const o=new MutationObserver(()=>{if(!document.querySelector('.shuffling')){o.disconnect();window.took=performance.now()-t;}});setTimeout(()=>o.observe(document.body,{subtree:true,childList:true}),0);},{once:true,capture:true});}")
        repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2, 2, 500); dealt(p); p.wait_for_function('window.took'); assert p.evaluate('window.took') < 4000, ('the second tap goes past it', p.evaluate('window.took'))
        # One tap goes past it, and is no tap on what lies below. The second tap of a double tap is not that tap.
        p.evaluate(fleet); p.wait_for_timeout(900); r = p.locator('#build .next').bounding_box(); hit = lambda: (p.touchscreen.tap if small else p.mouse.click)(r['x']+r['width']/2, r['y']+r['height']/2); busy(p, '#build .next', 'click', 0, 600); repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2, 2, 120); p.wait_for_timeout(500); assert p.locator('.shuffling').count() == 1, 'the second tap of two skips nothing'
        p.wait_for_timeout(200); skips(p, hit); assert p.locator('#map').is_visible() and not game('g.spent') and not sheet() and not p.evaluate("document.querySelector('#pages').inert||document.querySelector('#build').inert"), width
        # While the hand is held up a tap puts it down.
        p.evaluate(fleet); p.wait_for_timeout(900); hit(); p.wait_for_function("document.querySelector('.shuffling small')?.textContent==='Tap to go on'"); p.wait_for_timeout(100); t = skips(p, hit); assert t['lands']-t['at'] < 1000, t; assert p.locator('#map').is_visible() and not sheet(), width
        p.evaluate(fleet); p.wait_for_timeout(900); p.locator('#build .next').focus(); p.keyboard.press('Enter'); p.wait_for_timeout(700); assert p.locator('.shuffling').count() == 1; skips(p, lambda: p.keyboard.press('Escape')); assert p.locator('#map').is_visible()
        # Pictures take a while, so they have a shuffle of their own each.
        p.evaluate(fleet); p.wait_for_timeout(900); hit(); p.wait_for_timeout(700); shot('backs'); dealt(p)
        p.evaluate(fleet); p.wait_for_timeout(900); hit(); p.wait_for_function("document.querySelector('.shuffling small')?.textContent==='Tap to go on'"); shot('hand'); dealt(p)
    p.close()


def hands(width, height, b, errors):
    """Two decks are shuffled, the ships and the modules, and dealt as two hands. Each card is whole and seen, and comes to lie where it belongs."""
    small = min(width, height) < 700
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e))); game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); tap = lambda q, ms=450: ((p.locator(q).first.tap if small else p.locator(q).first.click)(), p.wait_for_timeout(ms))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=90000)
    def refit(mods, maps=2, rack=False, view='cards', more=''):
        p.evaluate("""([mods,maps,view,more])=>{const {R,M}=fleetGame,g=R.fresh();Object.assign(g,{battle:maps?18:4,best:maps?18:4,maps,xp:3100,scrap:200,view});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.give(g,'battleship',4,[]);R.give(g,'bombers',2);for(const [i,k] of mods.entries())R.give(g,k,1+i%4);
          if(more==='full'){g.doctrines=['full'];for(const k of ['cruiser','medic','fighters'])R.give(g,k,10,[]);}if(more==='none')for(const c of R.deck(g))R.letGo(g,c);R.deal(g);g.spent=true;g.news=[];
          // What is new is dealt first, so these are the ones that come.
          g.fresh=g.cards.filter(c=>mods.slice(0,6).includes(c.kind)).map(c=>c.id);fleetGame.state=g;const s=fleetGame.state,m=M.realm(s);if(more==='full')m.cells.filter(c=>!c.own).slice(0,2).forEach((c,i)=>{c.own=true;c.perk=['camp','arsenal'][i];});if(more==='aim')s.map.wish=[m.turn??0,M.open(m)[0]];fleetGame.state=s;fleetGame.build()}""", [mods, maps, view, more]); p.wait_for_timeout(950)
        if rack: tap('#pages [data-p="3"]', 700); assert p.locator('#build .tile.gear').count() == len(mods)
    def begin(): tap('#build .next', 60); p.wait_for_selector('.shuffling')
    def held(): p.wait_for_function("document.querySelector('.shuffling small')?.textContent==='Tap to go on'")
    # Both hands are up: all of it on the screen, nothing over anything, and no name cut. What is there is seen as well.
    up = """()=>{const box=e=>e.getBoundingClientRect(),g=fleetGame.state,all=[...g.hand,...g.kit].map(id=>document.querySelector(`[data-flyer="${id}"]`)),out=[],mods=all.filter(f=>f?.matches('.short')),ships=all.filter(f=>f&&!f.matches('.short'));
      if(ships.length!==g.hand.length||mods.length!==g.kit.length)return [['dealt',ships.length,mods.length]];
      const two=mods.length>0,names=[...document.querySelectorAll('.whose')],line=document.querySelector('.shuffling small');
      for(const e of [...all.map(f=>f.querySelector('.card')),...names,line]){let o=1;for(let x=e;x;x=x.parentElement)o*=+getComputedStyle(x).opacity;if(o<.99||!e.checkVisibility({visibilityProperty:true}))out.push([e.innerText,'is not seen',o]);}
      const l=[...all.map(f=>[f.innerText.replace(/\\s+/g,' '),box(f)]),...[...names,line].map(e=>{const r=document.createRange();r.selectNodeContents(e);return [e.textContent,r.getBoundingClientRect()];})];
      for(const [i,[a,q]] of l.entries()){if(q.left<0||q.top<0||q.right>innerWidth||q.bottom>innerHeight)out.push([a,'outside']);for(const [b,r] of l.slice(i+1))if(Math.min(q.right,r.right)-Math.max(q.left,r.left)>1&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>1)out.push([a,'on',b]);}
      for(const f of all){const n=f.querySelector('.name');if(n.scrollWidth>n.clientWidth+1)out.push([n.textContent,'is cut']);if(box(n).height<9)out.push([n.textContent,'is small']);if(!f.querySelector('.card').contains(document.elementFromPoint(box(n).left+box(n).width/2,box(n).top+box(n).height/2)))out.push([n.textContent,'is covered']);}
      if(two&&Math.max(...ships.map(f=>box(f).bottom))>Math.min(...mods.map(f=>box(f).top)))out.push('the ships lie over the modules');if(names.map(e=>e.textContent).join()!==(two?'Ships,Modules':''))out.push('no names');return out;}"""
    # They come down, each card to its own place: on the map, or on the page they lie on where the map has something else to tell.
    down = """()=>new Promise(ok=>{const look=()=>{const e=document.querySelector('.shuffling.lands');if(!e)return requestAnimationFrame(look);const mid=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2];},g=fleetGame.state,out=[],ids=[...g.hand,...g.kit],ship=[...document.querySelectorAll('#map .choice .held>span:not(.lead)')],there=ids.map((id,i)=>i<g.hand.length?ship[i]:document.querySelector(`#map .choice .bits [data-gear="${id}"]`));
      const list=ids.map(id=>document.querySelector(`[data-flyer="${id}"]`).getAnimations().at(-1));for(const a of list){a.pause();a.currentTime=289;}
      for(const [i,id] of ids.entries()){const to=mid(there[i]??document.querySelector('#pages [data-p="2"]')),at=mid(document.querySelector(`[data-flyer="${id}"]`));if(Math.hypot(to[0]-at[0],to[1]-at[1])>5)out.push([id,to,at]);}
      ok([there.filter(Boolean).length,ids.length,out]);for(const a of list)a.play();};look();})"""
    def deal(what, mapped=True): held(); bad = p.evaluate(up); assert not bad, (width, what, bad); tap('.shuffling', 0); far = p.evaluate(down); assert far[0] == (far[1] if mapped else 0) and not far[2], (width, what, far); dealt(p); assert p.locator('#map').is_visible()
    names = re.findall(r"^  (\w+):\{[^\n]*?type:'module'", (Path(__file__).parent.parent/'src/fleet/cards.js').read_text(), re.M); assert len(names) > 15, names
    for k in range(0, len(names), 6):
        batch = names[k:k+6]; refit(batch+[x for x in names if x not in batch][:3], rack=k % 12 > 0, view='list' if k % 18 == 6 else 'cards'); begin()
        if not k: held(); p.screenshot(path=f'review/fleet-hands-{width}x{height}.png')
        deal(batch); assert p.evaluate("[...document.querySelectorAll('#map .choice .bits s')].map(e=>+e.dataset.gear)") == game('g.kit')
    # The modules on the map take no room from it.
    tall = p.evaluate("()=>{const e=document.querySelector('#map .choice'),b=e.querySelector('.bits'),a=e.offsetHeight;b.remove();const n=e.offsetHeight;return [a,n]}"); assert tall[0]-tall[1] <= 1, (width, 'the map gives way', tall)
    # After the modules the ships come first again, and one tap goes past both decks.
    tap('#pages [data-p="0"]', 900); assert p.locator('#build .tile[data-id="0"]').count() == 1 and p.locator('#build .gear').count() == 0
    refit(names[:5], maps=0, rack=True); begin(); p.wait_for_timeout(600); skips(p, lambda: (p.locator('.shuffling').tap if small else p.locator('.shuffling').click)()); assert p.locator('#map').is_visible() and len(game('g.kit')) == 4 and not p.evaluate("document.querySelector('#pages').inert||document.querySelector('#build').inert")
    # Without modules there is one deck, and it has no name. With a single one there are two all the same.
    for mods in ([], names[:1]):
        refit(mods, maps=0); begin(); assert p.locator('.whose').count() == (2 if mods else 0) and p.locator('.flyer.short').count() == len(mods) and p.locator('.flyer').count() == game('R.deck(g).length')+len(mods), (width, mods); deal(mods); assert p.locator('#map .choice .bits').count() == len(mods)
    # When the map has a system to tell about, both hands go to the page they lie on.
    refit(names[:5], maps=0, more='aim'); begin(); deal('a system', mapped=False)
    # Nobody left but the flagship: the reserves are dealt, whichever page is open.
    for rack in (False, True): refit(names[:4], more='none', rack=rack); begin(); assert game('g.hand.every(id=>R.card(g,id).lent)'); deal('reserves')
    # The largest hands there are, and a phone that keeps some of its lower edge to itself. No card lies over the line there, at any time.
    cdp = p.context.new_cdp_session(p)
    for edge in (0, 21):
        cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets': {'bottom': edge, 'bottomMax': edge}}); refit(names[:9], more='full'); begin(); assert game('[g.hand.length,g.kit.length]') == [9, 7], (width, game('[g.hand.length,g.kit.length]'))
        over = p.evaluate("""()=>new Promise(ok=>{const out=[];const look=()=>{const line=document.querySelector('.shuffling small');if(!line||line.textContent!=='Tap to skip')return ok(out);const r=document.createRange();r.selectNodeContents(line);const q=r.getBoundingClientRect();for(const k of [.1,.3,.5,.7,.9]){const on=document.elementFromPoint(q.left+q.width*k,q.top+q.height/2);if(on?.closest('.flyer'))out.push(k);}requestAnimationFrame(look);};look();})"""); assert not over, (width, edge, 'a card over the line', over); deal(('the largest', edge))
    cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets': {}}); cdp.detach()
    # The keys that turn a page wait, and on a screen that is turned the cards lie on the page at once.
    refit(names[:6]); begin(); held(); p.keyboard.press('ArrowRight'); p.keyboard.press('ArrowLeft'); p.wait_for_timeout(100); assert p.locator('.shuffling:not(.lands)').count() == 1 and p.evaluate('fleetGame.page') == 1, (width, p.evaluate('fleetGame.page')); tap('.shuffling', 0); dealt(p)
    refit(names[:6]); begin(); p.wait_for_timeout(500); p.set_viewport_size({'width': height, 'height': width}); p.wait_for_selector('.shuffling', state='detached', timeout=1200); assert p.locator('#map').is_visible() and game('g.hand.length') == 6
    p.close()


def haul(width, height, b, errors):
    """Module cards go by hand from their row to a ship, on to another and back, many in a row, and nothing is asked. What does nothing says so."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.set_default_timeout(15000); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); shot = lambda n: p.screenshot(path=f'review/fleet-haul-{width}-{n}.png'); title = lambda: p.locator('#title').inner_text().replace('\n', ' ')
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    def table(extra=20):
        p.evaluate("""extra=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:9,best:9,xp:900,scrap:60,extra,maps:2});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};g.cards=[];g.flag.modules=[];const l=[R.give(g,'battleship',3),R.give(g,'cruiser',2),R.give(g,'medic',2),R.give(g,'bombers',2),R.give(g,'destroyer',1)].map(c=>c.id);
          for(const k of ['rail','brain','armour','loader','cloak','seekers'])R.give(g,k,1+(k==='armour'));g.hand=l;g.pile=[];g.rest=[];g.kit=g.cards.filter(c=>!c.modules).map(c=>c.id);delete g.fresh;g.news=[];R.clearBoard(g);R.place(g,l[0],'front',1);R.place(g,l[1],'front',2);R.place(g,l[2],'back',1);R.place(g,l[3],'wings',0);fleetGame.state=g;fleetGame.sail()}""", extra); p.wait_for_timeout(700)
    table(); cdp = p.context.new_cdp_session(p) if small else None; sent = []
    def finger(kind, x=0, y=0):
        # Nobody waits for an answer: on a busy computer the finger would rest long enough to be a hold.
        if small:
            sent.append(p._loop.create_task(cdp._impl_obj.send('Input.dispatchTouchEvent', {'type': {'down': 'touchStart', 'move': 'touchMove', 'up': 'touchEnd', 'gone': 'touchCancel'}[kind], 'touchPoints': [] if kind in ('up', 'gone') else [{'x': x, 'y': y, 'id': 1}]}, 60000))); p.wait_for_timeout(1)
            while kind in ('up', 'gone') and sent: p.wait_for_timeout(5); sent[:] = [k for k in sent if not k.done()]
        elif kind == 'up': p.mouse.up()
        else: p.mouse.move(x, y); kind == 'down' and p.mouse.down()
    ids = dict(zip(('battleship', 'cruiser', 'medic', 'bombers'), game('R.all(g).map(s=>s.id)'))); ids = {k: game(f"g.cards.find(c=>c.kind==='{k}').id") for k in ids} | {'flag': 0}
    seat = lambda k: '.own .seat[data-seat=flag]' if k == 'flag' else f'.own .seat[data-card="{ids[k]}"]'; m = {k: game(f"g.cards.find(c=>c.kind==='{k}').id") for k in ('rail', 'brain', 'armour', 'loader', 'cloak', 'seekers')}; card = lambda k: f'#kit [data-kit="{m[k]}"]'
    on = lambda k: game(f"({ids[k]}?R.card(g,{ids[k]}):g.flag).modules.map(i=>R.card(g,i).kind)"); mid = lambda q: (lambda r: (r['x']+r['width']/2, r['y']+r['height']/2))(p.locator(q).first.bounding_box())
    said = lambda k: p.locator(seat(k)+' .offer').inner_text().replace('\n', ' ') if p.locator(seat(k)+' .offer').count() else ''
    def carry(k, to, look=None, end='up', steps=6, wait=12, busy_=0):
        q = card(k) if k in m else k; p.locator(q).first.evaluate("e=>e.scrollIntoView({block:'nearest',inline:'nearest'})"); a, z = mid(q), mid(to) if isinstance(to, str) else to; finger('down', *a)
        if busy_: p.evaluate("n=>{setTimeout(()=>{const t=performance.now()+n;while(performance.now()<t);},0)}", busy_)
        for i in range(1, steps+1): finger('move', a[0]+(z[0]-a[0])*i/steps, a[1]+(z[1]-a[1])*i/steps); wait and p.wait_for_timeout(wait)
        out = None
        if look: lifted(p); p.wait_for_timeout(90); out = look()
        finger(end); p.wait_for_timeout(20); landed(p); p.wait_for_timeout(100); return out
    shot('table'); top = p.locator('#deck').bounding_box()['y']
    # Every card to every ship, slowly and in one quick stroke, from wherever it is. It lands where it suits, and otherwise it stays.
    bad = []
    for n, k in enumerate(m):
        for i, s in enumerate(ids):
            was = game(f'R.holder(g,{m[k]})?.id??null'); can = game(f"R.carries(g,{ids[s]}?R.seatFor(g,{ids[s]}):g.flag,'{k}')"); carry(k, seat(s), steps=3 if (n+i) % 2 else 6, wait=0 if (n+i) % 2 else 12)
            if (k in on(s)) != can: bad.append((k, s, on(s), can))
    assert not bad, (width, bad); assert abs(p.locator('#deck').bounding_box()['y']-top) < 1.5, 'the cards lie still'
    # What it would do is said before it lands. Then it is said once more, and nothing is asked.
    table(); assert carry('brain', seat('flag'), lambda: (said('flag'), said('battleship'), p.locator('.own .seat.over').count())) == ('No effect', '−2 command', 1) and on('flag') == ['brain'] and 'he flagship takes no command' in title(), (width, title()); shot('dull')
    # The card on its way says so itself, clear of the finger and inside the screen, and the line under the ships has room for why.
    spoken = lambda: p.evaluate("()=>{const e=document.querySelector('.ghost.haul em'),r=e.getBoundingClientRect(),b=e.previousElementSibling.getBoundingClientRect(),o=document.querySelector('.own .seat.over .offer');return [e.innerText.replace(/\\n/g,' '),[e,...e.querySelectorAll('*')].every(x=>{const q=x.getBoundingClientRect(),i=x.closest('i')?.getBoundingClientRect()??q;return q.left>=0&&q.right<=innerWidth&&q.top>=0&&q.left>=i.left-1&&q.right<=i.right+1&&q.width<200&&q.height<60}),r.bottom<=b.top+1,o&&+getComputedStyle(o).opacity>.2?1:0]}")
    whole = lambda: p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#title'))"); assert whole(), (width, 'the line is cut', title())
    table(); told = carry('brain', seat('flag'), lambda: (shot('told'), spoken())[1]); assert told == ['No effect', True, True, 0], (width, told)
    for k in ('battleship', 'cruiser', 'bombers'): table(); told = carry('armour', seat(k), spoken); assert 'hull' in told[0] and told[1:] == [True, True, 0], (width, k, told)
    table(); carry('loader', seat('medic')); assert 'he repair ship has nothing to fire' in title() and whole(), (width, title()); shot('idle')
    # With Redraw beside it the line is shorter, and still whole. At the right edge the words come in.
    table(); game("(g.front=[g.front[0],g.front[2],null,g.front[1]],g.pile=[1,2].map(()=>R.give(g,'destroyer',1).id),delete g.redrawn,fleetGame.state=g,fleetGame.sail(),1)"); p.wait_for_timeout(500)
    assert p.locator('#redraw').is_visible()
    for k in ('flag', 'medic'): carry('brain' if k == 'flag' else 'loader', seat(k)); assert whole() and ('no command' if k == 'flag' else 'nothing to fire') in title(), (width, k, title())
    shot('narrow')
    for k in ('brain', 'cloak'): told = carry(k, seat('battleship'), lambda: (shot('edge-'+k), spoken())[1]); assert told[0] and told[1:] == [True, True, 0], (width, k, told)
    # The one that would be crossed out is seen beside the card, with a mouse too.
    table(); [carry(k, seat('battleship')) for k in ('rail', 'armour', 'cloak')]
    seen_ = "()=>{const o=document.querySelector('.own .mods .outgoing')?.getBoundingClientRect(),b=document.querySelector('.ghost.haul b').getBoundingClientRect();return o&&Math.max(0,Math.min(o.right,b.right)-Math.max(o.left,b.left))*Math.max(0,Math.min(o.bottom,b.bottom)-Math.max(o.top,b.top))/(o.width*o.height)}"
    hid = carry('loader', seat('battleship'), lambda: (shot('cross'), p.evaluate(seen_))[1]); assert hid is not None and hid < .3, (width, 'the crossed out module is hidden', hid)
    # The places for modules lie where a wing has its name.
    table(); (p.tap if small else p.click)(card('armour')); p.wait_for_timeout(250); assert p.evaluate("[...document.querySelectorAll('.own .seat.can .wn')].every(e=>getComputedStyle(e).visibility==='hidden')"); shot('wing'); p.keyboard.press('Escape'); p.wait_for_timeout(200); table()
    carry('brain', seat('battleship')); assert on('flag') == [] and on('battleship') == ['brain'] and '2 less command' in title() and p.locator(card('brain')+'.on').count() == 1, (width, title())
    # Full: the last one makes room and is a card again.
    for k in ('rail', 'armour'): carry(k, seat('battleship'))
    assert on('battleship') == ['brain', 'rail', 'armour']; assert carry('loader', seat('battleship'), lambda: (shot('swap'), p.locator(seat('battleship')+' .mods .outgoing').count())[1]) == 1 and on('battleship') == ['brain', 'rail', 'loader'] and 'for armour' in title() and p.locator('#sheet').is_hidden(), (width, on('battleship'), title())
    # Back to the row. Beside everything, on an empty place, with Escape or let go by the system it stays where it was.
    carry('loader', '#hand'); assert on('battleship') == ['brain', 'rail'] and 'off the battleship' in title(), (width, title())
    state = lambda: game('JSON.stringify([g.flag,g.cards,g.kit])'); was = state(); carry('rail', '.own .seat.empty'); assert state() == was, width
    a, z = mid(card('rail')), mid(seat('cruiser')); finger('down', *a); [(finger('move', a[0]+(z[0]-a[0])*i/6, a[1]+(z[1]-a[1])*i/6), p.wait_for_timeout(12)) for i in range(1, 7)]; lifted(p); p.keyboard.press('Escape'); p.wait_for_timeout(40); finger('up'); landed(p); p.wait_for_timeout(300); assert state() == was and p.locator('#kit .held,.own .can,.lifted').count() == 0 and p.locator('#sheet').is_hidden(), width
    if small: carry('rail', seat('cruiser'), end='gone'); assert state() == was, width
    # On a page that hangs, and a little above the ship.
    carry('rail', seat('cruiser'), busy_=500); assert on('cruiser') == ['rail']; r = p.locator(seat('battleship')).bounding_box(); carry('rail', (r['x']+r['width']/2, r['y']-10)); assert 'rail' in on('battleship'), (width, on('battleship'))
    # A tap does the same: held, onto a ship, and with one more tap on it off again. A ship it does not suit says why.
    press = lambda q: ((p.touchscreen.tap if small else p.mouse.click)(*mid(q)), p.wait_for_timeout(420)); press(card('seekers')); assert p.locator('#kit .held').count() == 1; press(seat('battleship')); assert 'Seekers' in p.locator('#toast').inner_text() and 'seekers' not in on('battleship')
    if p.locator('#kit .held').count(): press(card('seekers'))
    press(card('cloak')); press(seat('cruiser')); assert on('cruiser') == ['cloak'] and p.locator('#kit .held,.own .can').count() == 0; press(card('cloak')); press(card('cloak')); assert on('cruiser') == [] and 'off the cruiser' in title(), (width, title())
    # One card is held at a time, in the row or in the hand, and Escape lets go of it.
    held = '#kit .held,#hand .held'; press(card('cloak')); p.locator('#hand .card').first.scroll_into_view_if_needed(); press('#hand .card'); assert p.locator(held).count() == 1 and p.locator('#hand .held').count() == 1, width
    press(card('cloak')); assert p.locator(held).count() == 1 and p.locator('#kit .held').count() == 1, width; p.keyboard.press('Escape'); p.wait_for_timeout(150); assert p.locator(held+',.own .can').count() == 0, width
    # A mouse takes a module by its sign on the ship, and the ship stays.
    if not small:
        press(card('cloak')); press(seat('cruiser')); carry(seat('cruiser')+' .mods s:not(.empty)', seat('flag')); assert on('cruiser') == [] and 'cloak' in on('flag'), (width, on('flag'), on('cruiser')); carry(seat('flag')+' .mods s:not(.empty)', '#hand'); assert on('flag') == [], width
    # A double tap takes nothing off that was just put on, and Undo and Redo go one step.
    x, y = mid(seat('cruiser')); press(card('cloak')); repeat(p, small, x, y, 2, 90); p.wait_for_timeout(700); assert on('cruiser') == ['cloak'], width; p.keyboard.press('Escape'); p.wait_for_timeout(200)
    if p.locator('#sheet').is_visible(): press('#sheet .x')
    press('#undo'); assert on('cruiser') == []; press('#undo'); assert on('cruiser') == ['cloak']
    # A ship that leaves the board leaves its modules, and nothing is lost on the way or by a reload.
    p.evaluate("()=>{}"); a, z = mid(seat('cruiser')), mid('#hand'); finger('down', *a); [(finger('move', a[0]+(z[0]-a[0])*i/6, a[1]+(z[1]-a[1])*i/6), p.wait_for_timeout(12)) for i in range(1, 7)]; lifted(p); finger('up'); landed(p); p.wait_for_timeout(200); assert p.locator(card('cloak')+'.on').count() == 0 and game(f"R.holder(g,{m['cloak']})") is None and len(game('g.kit')) == 6; now = state(); again(p); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert state() == now, width
    # The command is one for ships and modules. What it is not enough for says so, and can still be moved about.
    table(0); game('(g.extra=R.used(g)-R.command(g),fleetGame.state=g,fleetGame.sail(),1)'); p.wait_for_timeout(400); assert p.locator(card('rail')+'.dear').count() == 1 and p.locator(card('brain')+'.dear').count() == 0, (width, p.locator('#kit').inner_html()[:400]); carry('rail', seat('cruiser')); assert p.locator('#command.over').count() == 1 and '1 command too much' in title() and p.locator('#go').get_attribute('aria-disabled') == 'true', (width, title()); shot('over'); carry('brain', seat('battleship')); assert p.locator('#command.over').count() == 0 and p.locator('#go').get_attribute('aria-disabled') == 'false'
    # Six cards lie side by side with their names whole: the row never rolls, so any stroke takes the card along.
    cut = p.evaluate("[document.querySelector('#kit').scrollWidth-document.querySelector('#kit').clientWidth,...[...document.querySelectorAll('#kit .chip b')].map(b=>b.scrollWidth-b.clientWidth)]"); assert max(cut) <= 0 and len(cut) == 7, (width, cut)
    # In the battle they are there, and afterwards the pile has them all and no ship has any.
    battle(p); assert p.evaluate("(l=>l.map(u=>u.modules.map(m=>m.kind)))(fleetGame.theatre.world.ships.filter(u=>!u.f.side).map(u=>u.unit.spec)).flat().sort()") == ['brain', 'rail'], width
    p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result:not([hidden])', timeout=60000); p.wait_for_timeout(600); assert game('R.modules(g).length') == 6 and not p.locator('.ghost').count(), width
    # A game that is lost keeps its last battle as it stood.
    assert game('!!g.over') or not game('[g.flag,...g.cards].some(c=>c.modules?.length)'), width; p.close()


HABIT = """()=>{const {R}=fleetGame,g=fleetGame.state;let id=0;Object.assign(g,{battle:5,best:5,scrap:60,extra:4,gifts:null,cards:[],hand:[],pile:[],rest:[],fresh:[]});g.run.wins=5;
for(const k of ['battleship','cruiser','cruiser','destroyer','destroyer'])g.cards.push({id:++id,kind:k,level:2,modules:[]});for(const k of ['shield','loader','gravity','armour'])g.cards.push({id:++id,kind:k,level:1});
g.pile=[1,2,3,4,5];g.uid=id;g.flag.modules=[];g.seen={brain:1,cloak:1,install:1,repair:1,upgrade:1,fly:1,follow:1,deed:1,kit:1,map:2};g.habits={6:[1,'battleship front'],7:[2,'cruiser front'],8:[0,'flagship flag']};
delete g.spent;R.clearBoard(g);R.deal(g);R.auto(g,false);g.lined=true;fleetGame.state=g;fleetGame.sail()}"""


def habit(width, height, b, errors):
    """The work between two battles: the modules go back with one tap, a target can be chosen before the hand is dealt, and what is bought or won says what it is for."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); shot = lambda n: p.screenshot(path=f'review/fleet-habit-{width}-{n}.png'); text = lambda q: ' '.join(p.locator(q).first.inner_text().split())
    def tap(q, wait=700): e = p.locator(q).first; (e.tap if small else e.click)(); p.wait_for_timeout(wait)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    aboard = lambda: game("[g.flag,...R.all(g)].flatMap(s=>s.modules.map(m=>[R.card(g,m).kind,s===g.flag?'flagship':R.card(g,s.id).kind])).sort()")
    back = [['gravity', 'flagship'], ['loader', 'cruiser'], ['shield', 'battleship']]
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # The first victory says what is won, and what it is for. The core waits.
    for _ in range(2): tap('#hand .card', 250); tap('#hand .card', 250)
    battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900)
    won = text('#result .firsts'); assert 'scrap Repairs and upgrades ships' in won and 'command Room for more ships' in won and 'core' not in won and 'Lieutenant: +5% flagship hull' in text('#result .rank'), won; seen('#result .firsts span,#result .firsts b,#result .tonext,#result .next'); shot('first')
    # The hand stands on the board, and the modules lie in their row.
    p.evaluate(HABIT); p.wait_for_timeout(900); assert aboard() == [] and game('R.all(g).length') == 5, (aboard(), game('R.all(g).length'))
    seen('#again,#auto,#go'); assert p.evaluate("document.querySelector('#again').classList.contains('hint')"), 'it glows until it was used'; shot('before')
    # A double tap puts them there, and nothing else happens.
    r = p.locator('#again').bounding_box(); repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2); p.wait_for_timeout(700)
    assert aboard() == back and p.locator('#again').is_hidden() and p.locator('#jump').is_hidden() and not p.locator('.rolling').count() and '3 modules are back where you had them. 1 left to place' in p.locator('#title').text_content(), (width, aboard(), p.locator('#title').text_content()); shot('after')
    tap('#undo'); assert aboard() == [] and p.locator('#again').is_visible(); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(900); assert p.locator('#again').is_visible() and not p.evaluate("document.querySelector('#again').classList.contains('hint')")
    # While a ship is held, or swapped, it is out of the way.
    if p.locator('#redraw').is_visible(): tap('#redraw'); assert p.locator('#again').is_hidden(); tap('#redraw')
    tap('#again'); assert aboard() == back
    # What fights is what is kept, for the next time.
    game("(R.move(g,R.kit(g)[0],g.front.find(s=>s&&R.card(g,s.id).kind==='cruiser')??g.back.find(s=>s&&R.card(g,s.id).kind==='cruiser')),0)"); p.evaluate('fleetGame.state=fleetGame.state'); p.wait_for_timeout(300)
    assert game('g.habits[9]') is None; battle(p); assert game('g.habits[9][1]').startswith('cruiser ') and game('g.habits[6]') == [1, 'battleship front'], game('g.habits'); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000)
    # In the refit: what a level gives is said when it is bought.
    p.evaluate("()=>{const {R,M}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,scrap:200});g.seen={install:1,shop:1,hold:1,map:2};R.deal(g);fleetGame.state=g;g.map=null;fleetGame.sail();M.realm(g).chief.rest=6;g.map.aim=null}"); p.wait_for_timeout(300); build(p)
    lies = lambda: p.evaluate("()=>{const {state:g,R}=fleetGame;return [g.flag.level,...g.cards.filter(c=>c.modules).slice(0,1).map(c=>c.level)]}")
    first = game('g.cards.find(c=>c.modules).id'); name = game(f"g.cards.find(c=>c.id==={first}).kind"); tap(f'#build .raise[data-id="{first}"]', 300); said = p.locator('#toast').text_content().replace('\u00a0', ' '); assert said.lower().startswith(f'{name} level 2: ') and ' → ' in said and 'hull, ' in said and 'damage a second' in said and lies()[1] == 2, said; shot('bought'); p.wait_for_timeout(2800)
    # The next target is chosen on the map there, and kept through the deal.
    def deal():
        p.evaluate("()=>{window.took=null;const o=new MutationObserver(()=>{const on=document.querySelector('.shuffling');if(on&&!window.since)window.since=performance.now();if(!on&&window.since){window.took=performance.now()-window.since;window.since=0;o.disconnect()}});window.since=0;o.observe(document.body,{childList:true,subtree:true})}")
        tap('#build .next', 0); p.wait_for_function('window.took', timeout=30000); p.wait_for_timeout(700); return p.evaluate('window.took')
    tap('#build .glance', 900); to = game("M.orders(g).filter(o=>o.what==='attack'||o.what==='land').at(-1).to"); was = game('JSON.stringify(g.map.cells.map(c=>[c.own,c.gone]))'); tap(f'#map .hex[data-i="{to}"]'); assert text('#map .both').endswith('next back to Refit'), text('#map .both'); seen('#map .both .next'); shot('look')
    tap('#map .both .next', 250); assert p.locator('#build').is_visible() and p.locator('#toast').text_content() == f"Next: {game(f'g.map.cells[{to}].name')}. Shuffle first, for a new hand." and game('!!g.spent') and game('JSON.stringify(g.map.cells.map(c=>[c.own,c.gone]))') == was; shot('planned'); p.wait_for_timeout(600)
    long = deal(); p.wait_for_selector('#map:not([hidden])'); assert p.evaluate("+document.querySelector('#map .hex.on')?.dataset.i") == to, (to, p.evaluate("document.querySelector('#map .hex.on')?.dataset.i")); shot('kept')
    # A round without a battle: the cards come sooner, since the last hand was never played.
    tap(f"""#map .hex[data-i="{game('g.map.at')}"]"""); assert 'Wait here' in text('#map .both'); tap('#map .both .next'); p.wait_for_selector('#build .next', timeout=20000); p.wait_for_timeout(1500); short = deal(); assert short < long-1200, (width, long, short)
    # A hand that is too weak for all there is in reach is told of the other choice, and that is no turn yet. The chance to hold out has a name of its own.
    p.evaluate(HABIT); p.evaluate("()=>{const {M}=fleetGame,g=fleetGame.state;for(const c of g.cards)if(c.modules)c.level=1;g.map=null;const m=M.realm(g);m.chief.rest=6;m.raids=[];const like=m.cells.find(c=>c.kind==='fight'&&c.guard).guard;for(const i of M.open(m)){M.guardOf(g,i);m.cells[i].kind='fight';m.cells[i].guard={...like,task:'hold',level:60};}fleetGame.state=g;fleetGame.map()}")
    p.wait_for_function("/Too strong for this hand/.test(document.querySelector('#map .choice').textContent)", timeout=40000); seen('#map .both button,#map .choice .ask b'); assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1)(document.querySelector('#map .choice'))"); shot('weak'); tap('#map .hex.open'); assert text('#map .choice .chance').startswith('Survival '), text('#map .choice'); tap('#map .hex.open'); turn = game('g.map.turn'); tap('#map .stay'); assert game('g.map.turn') == turn and 'Wait here' in text('#map .both'), text('#map .both')
    # Cores are spoken of when there is something to do with them, and only once.
    p.evaluate(HABIT); p.evaluate("()=>{const g=fleetGame.state;g.records.tree={v:2,cores:40,own:{},lit:{}};delete g.habits;g.flag.level=30;fleetGame.state=g}"); p.wait_for_timeout(300); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900)
    call = p.locator('#result .harvest'); assert call.count() == 1 and 'for the tech tree' in text('#result .harvest') and game('g.seen.cores') == 1, p.locator('#result').inner_text(); call.scroll_into_view_if_needed(); shot('cores'); tap('#result .harvest', 900); assert p.locator('.techtree').is_visible(); tap('.techtree .x'); assert p.locator('#result .next').is_visible()
    p.context.close()


def refit(width, height, b, errors, calm=False):
    """Between two battles scrap is spent on ships and module cards. Then both piles are shuffled, and locked until the hand has been fought."""
    small = min(width, height) < 700
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, reduced_motion='reduce' if calm else 'no-preference').new_page(); p.set_default_timeout(15000); p.on('pageerror', lambda e: errors.append(str(e)))
    game = lambda js: p.evaluate(f'((g,R)=>{js})(fleetGame.state,fleetGame.R)'); shot = lambda n: p.screenshot(path=f'review/fleet-refit-{width}-{n}.png')
    def tap(q): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(120)
    def seen(q): assert not p.evaluate(HIDDEN, q), (width, q, p.evaluate(HIDDEN, q))
    text = lambda q: p.locator(q).first.inner_text()
    ship = lambda i: f'#build .tile .card[data-id="{i}"]'; mods = lambda i: game(f'R.card(g,{i}).modules.map(m=>R.card(g,m).kind)')
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:500,scrap:200});g.seen={install:1,shop:1,hold:1,map:2};R.give(g,'battleship',2,['shield','torpedo']);R.give(g,'cruiser',2,['rail','armour']);R.give(g,'flak',1);R.deal(g);fleetGame.state=g;fleetGame.to('fight',1,.2)}"""); p.wait_for_timeout(500)
    # A real battle, and what comes after it, ends in the refit.
    tap('#auto'); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900); tap('#result .next')
    for _ in range(12):
        if p.locator('#build').is_visible(): break
        p.wait_for_timeout(700); settle(p)
        if p.locator('#result.gifts:not([hidden]) .three:not(.taken) .card').count(): tap('.gifts .three .card')
        elif p.locator('#result:not([hidden]):not(.gifts):not(.losses) .next:not([disabled])').count(): tap('#result .next')
    p.wait_for_timeout(600); assert game('!!g.spent') and p.locator('#build h2').inner_text() == 'Refit' and p.locator('#pages button').evaluate_all('l=>l.map(b=>b.dataset.p)') == ['0', '3'], p.locator('#build').inner_text()[:80]
    assert 'Flagship: ' in p.locator('#build .tell').inner_text() and ' hull, ' in p.locator('#build .tell').inner_text().replace('\u00a0', ' ') and p.locator('#build .raise.hint').count() == 1, p.locator('#build').inner_html()[:1800]; seen('#build .next,#build .menu'); shot('open')
    # A ship that is looked at by its picture leaves the cards as they lie.
    p.locator('#build .tile .vessel').nth(1).click() if not small else p.locator('#build .tile .vessel').nth(1).tap(); p.wait_for_timeout(900); tap('#sheet .x'); p.wait_for_timeout(700)
    assert game("g.view??'cards'") == 'cards' and p.locator('#build .tiles.as-cards').count() == 1 and p.locator('#build .views [aria-pressed=true]').count() == 1, game('g.view')
    # Nothing else is a way out: no swipe, no arrow, no reload, no menu.
    [p.keyboard.press('ArrowRight') or p.wait_for_timeout(500) for _ in range(2)]; assert p.evaluate('fleetGame.page') == 3 and p.locator('#build').is_visible() and game('!!g.spent'), 'the arrows go to the modules and no further'; p.keyboard.press('ArrowLeft'); p.wait_for_timeout(500); assert p.evaluate('fleetGame.page') == 0
    # The map can be looked at to plan ahead (t1420). Nothing is ordered, and the refit is as it was.
    p.wait_for_function("/\\d/.test(document.querySelector('#build .coming em').textContent)", timeout=30000)
    p.evaluate("()=>{document.querySelector('#build .scroll').scrollTop=90}"); same = lambda: p.evaluate("()=>{const {away,news,could,map,...g}=fleetGame.state,{trail,from,of,wish,...m}=map;return JSON.stringify([g,m,document.querySelector('#build .scroll').scrollTop,document.querySelectorAll('#build .held').length],(k,v)=>k==='guard'?{...v,level:0}:v)}"); was = same(); seen('#build .glance,#build .next')
    coming = p.locator('.coming b').text_content().removeprefix('The '); tap('#build .glance'); p.wait_for_timeout(700); assert p.locator('#map .hex').count() == game('g.map.cells.length') and p.locator('#build').is_hidden() and p.locator('#pages').is_hidden(); seen('#map .next,#map .menu,#map .plan .chief'); shot('look')
    assert text('#map .both') == 'Back to Refit' and p.locator('#map .both button').count() == 1 and p.locator('#map .choice .held').count() == 0 and coming in p.locator('#map .act span').text_content(), text('#map .act')
    p.wait_for_function("/^\\d+$/.test(document.querySelector('#map .chief em').textContent)", timeout=30000)
    for i in range(p.locator('#map .hex').count()):
        tap(f'#map .hex[data-i="{i}"]'); goes = game(f'fleetGame.M.orders(g).find(o=>o.to==={i}&&o.to!==g.map.at)?.what'); assert ' '.join(text('#map .both').split()) == ({'attack': 'Attack this next back to Refit', None: 'Back to Refit'}.get(goes, 'Go here next back to Refit')) and p.locator('#map .both button').count() == 1 and len(text('#map .choice')) > 8 and (p.locator('#map .crowd').count() == 1) == (p.locator('#map .threat').count() == 1) == (p.locator('#map [data-chance]').count() == 1) and 'undefined' not in text('#map .choice'), text('#map .choice')
        if p.locator('#map .threat').count(): p.wait_for_function("/\\d%$/.test(document.querySelector('#map [data-chance]').textContent)", timeout=30000); shot('look-boss' if p.locator('#map .hex.boss.on').count() else 'look-system'); seen('#map .next'); assert p.evaluate("(e=>e.scrollHeight<=e.clientHeight+1&&(innerWidth>innerHeight&&innerHeight<=500||e.getBoundingClientRect().top>=document.querySelector('#map .field').getBoundingClientRect().bottom-1))(document.querySelector('#map .choice'))"), (width, text('#map .choice'))
    p.wait_for_function("(l=>l.length&&l.every(e=>/%$/.test(e.textContent)))([...document.querySelectorAll('#map .hex.open.held .chance')])", timeout=30000); shot('look-all')
    tap('#map .plan .chief'); assert p.locator('#sheet.chieftain').is_visible(); tap('#sheet .x'); assert p.locator('#map').is_visible() and game('!!g.spent')
    p.wait_for_timeout(700); tap('#map .next'); assert p.locator('#map').is_hidden() and p.locator('#build').is_visible() and p.locator('#build').evaluate('e=>!e.inert'); now = same(); assert now == was, (next(now[max(0,i-150):i+60]+' <> '+was[max(0,i-20):i+60] for i in range(len(now)) if now[:i+1] != was[:i+1]), 'the refit is as it was left')
    # A double tap on Map does not close it again, and one on Back does not shuffle.
    for q, closed in (('#build .glance', False), ('#map .next', True)):
        p.wait_for_timeout(800); r = p.locator(q).bounding_box()
        repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2, 2, 110)
        p.wait_for_timeout(300); assert p.locator('#map').is_hidden() == closed and game('!!g.spent'), (width, q)
    p.wait_for_timeout(700); assert p.evaluate("document.activeElement.matches('#build .glance')"), (width, p.evaluate("([x,y])=>[document.activeElement.outerHTML.slice(0,200),document.elementFromPoint(x,y)?.outerHTML.slice(0,200)]", [r['x']+r['width']/2, r['y']+r['height']/2])); p.keyboard.press('Enter'); p.wait_for_timeout(300); assert p.locator('#map').is_visible(), 'Enter opens the map'; p.keyboard.press('Escape'); p.wait_for_timeout(200); assert p.locator('#map').is_hidden() and p.evaluate("document.activeElement.matches('#build .glance')") and game('!!g.spent')
    p.reload(); p.wait_for_selector('#build:not([hidden])'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(600)
    tap('#build .menu'); assert p.locator('#sheet .menu').is_visible() and p.locator('#sheet .chart').count() == 0; p.wait_for_timeout(300); shot('menu'); tap('#sheet .x'); assert p.locator('#build').is_visible() and p.evaluate("document.activeElement.matches('#build .menu')")
    for q in ('.guide', '.log'):
        tap('#build .menu'); tap('#sheet '+q); p.wait_for_timeout(400); p.keyboard.press('Escape'); p.wait_for_timeout(300)
        if p.locator('#sheet').is_visible(): p.keyboard.press('Escape'); p.wait_for_timeout(300)
        assert p.locator('#build').is_visible() and p.locator('#sheet').is_hidden(), q
    # No ship carries anything between the battles: the modules lie in their own pile, each with what it takes.
    mid = game("R.deck(g).find(c=>c.kind==='cruiser').id"); paid = game('g.scrap'); assert not game("[g.flag,...R.deck(g)].some(c=>c.modules.length)") and p.locator('#build .gear').count() == 0, width
    tap(ship(mid)); p.wait_for_timeout(700); assert 'in a battle' in p.locator('#sheet .spare').inner_text() and p.locator('#sheet .unfit').count() == 0; shot('ship'); tap('#sheet .x'); p.wait_for_timeout(300); rack(p); assert p.locator('#build .gear').count() == game('R.modules(g).length') == p.locator('#build .gear :is(.cost.mod,.cost.less)').count() and p.locator('#build .tile:not(.gear)').count() == 0, width; shot('modules')
    # A module nobody needs is scrap, when that is said twice.
    p.wait_for_timeout(300); spare = p.locator('#build .gear .card').first; spare.evaluate("e=>e.scrollIntoView({block:'center',inline:'nearest'})"); p.wait_for_timeout(200); r = spare.bounding_box(); n = int(spare.get_attribute('data-id')); gain = game(f'R.partsOf(R.card(g,{n}))')
    if small:
        cdp = p.context.new_cdp_session(p); cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': r['x']+30, 'y': r['y']+30}]}); p.wait_for_timeout(800); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    else: p.mouse.move(r['x']+30, r['y']+30); p.mouse.down(); p.wait_for_timeout(800); p.mouse.up()
    p.wait_for_selector('#sheet .melt'); p.wait_for_timeout(500); shot('module'); tap('#sheet .melt'); assert game('g.scrap') == paid and 'again' in p.locator('.melt').inner_text(); p.wait_for_timeout(700); tap('#sheet .melt'); p.wait_for_timeout(300)
    assert game('g.scrap') == paid+gain and game(f'R.card(g,{n})===undefined') and p.locator('#sheet').is_hidden() and p.locator('#build').is_visible(), (game('g.scrap'), paid, gain)
    # An upgrade of a module shows on its card behind the page.
    p.evaluate("()=>{const {R,state:g}=fleetGame;g.scrap=500;for(let k=0;k<14;k++)R.give(g,k%2?'ion':'rail',1);fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(700); rack(p)
    purse = lambda: int(p.locator('#build .purse').inner_text()); ion = game("R.loose(g).filter(c=>c.kind==='ion').at(-1).id"); tap(f'#build .gear .card[data-id="{ion}"]'); p.wait_for_selector('#sheet.module .acts .up'); p.wait_for_timeout(700); tap('#sheet .acts .up'); assert game('g.scrap') < 500; p.wait_for_timeout(700); tap('#sheet .x'); p.wait_for_timeout(500); assert purse() == game('g.scrap') and p.locator(f'#build .gear .card[data-id="{ion}"] .lv').inner_text() == '2', (purse(), game('g.scrap'))
    assert p.locator('#build .views p').inner_text().startswith(f"{game('R.kitSize(g)')} of {game('R.modules(g).length')} come with each hand"), p.locator('#build .views p').inner_text(); shot('pile')
    # A key that is held down says it once.
    if not small:
        r = p.locator('#build .gear .card').first.bounding_box(); p.mouse.move(r['x']+30, r['y']+30); p.mouse.down(); p.wait_for_timeout(800); p.mouse.up(); p.wait_for_selector('#sheet .melt'); p.wait_for_timeout(700); p.keyboard.press('Escape'); p.wait_for_timeout(200); assert p.evaluate("!!document.activeElement.closest('#build')"), 'the keyboard goes on'; p.mouse.down(); p.wait_for_timeout(800); p.mouse.up(); p.wait_for_selector('#sheet .melt'); p.wait_for_timeout(700); n_ = game('g.cards.length'); p.locator('.melt').focus(); p.keyboard.down('Enter')
        for _ in range(12): p.wait_for_timeout(100); p.keyboard.down('Enter')
        p.keyboard.up('Enter'); assert game('g.cards.length') == n_ and p.locator('.melt.sure').count() == 1; tap('#sheet .x')
    # The second tap of a double tap on Continue does not shuffle.
    p.evaluate("()=>{const g=fleetGame.state;fleetGame.build()}"); r = p.locator('#build .next').bounding_box(); (p.touchscreen.tap if small else p.mouse.click)(r['x']+r['width']/2, r['y']+r['height']/2); p.wait_for_timeout(300); assert game('!!g.spent'); p.wait_for_timeout(500)
    # What is won or paid is spent here, and only here.
    p.evaluate('fleetGame.state.scrap=300;fleetGame.build()'); p.wait_for_timeout(500); lv = game('g.flag.level'); tap('#build .raise[data-id="0"]'); assert game('g.flag.level') == lv+1
    p.evaluate('delete fleetGame.state.map.wish')
    new = game('(g.fresh??[]).filter(id=>R.card(g,id).modules)'); n = game('R.deck(g).length'); p.wait_for_timeout(400); r = p.locator('#build .next').bounding_box(); [(p.touchscreen.tap if small else p.mouse.click)(r['x']+r['width']/2, r['y']+r['height']/2) for _ in range(2)]
    p.wait_for_timeout(1100); shot('deal'); p.wait_for_selector('#map:not([hidden])'); dealt(p); p.wait_for_timeout(300)
    assert not game('g.spent') and game('g.hand.length+g.pile.length') == n and not game('g.rest.length') and p.locator('#map .choice .held > span:not(.lead)').count() == 5 and p.locator('#pages').is_visible(), (game('[g.spent,g.hand.length,g.pile.length,g.rest.length]'), n, p.locator('.choice').inner_html()[:600]); assert all(i in game('g.hand') for i in new[:5]), 'the new ship is in the hand'; shot('map')
    tap('#pages [data-p="0"]'); p.wait_for_timeout(700); assert 'Locked' in p.locator('#build .tell').inner_text() and p.locator('#build :is(.raise,.star)').count() == 0; seen('#build .next,#build .menu'); shot('locked'); kit = game('[...g.kit]'); assert len(kit) == game('R.kitSize(g)') and all(i in kit for i in new if game(f'!R.card(g,{i}).modules')), (kit, new)
    if game('R.modules(g).length'): rack(p); assert p.locator('#build .raise').count() == 0 and p.locator('#build .tiles').first.locator('.gear').count() == len(kit); shot('locked-modules'); tap('#build .gear .card'); p.wait_for_timeout(300); assert p.locator('#sheet.module').is_visible() and p.locator('#sheet :is(.up,.melt)').count() == 0; tap('#sheet .x'); p.wait_for_timeout(700); rack(p, False)
    tap(ship(mid)); p.wait_for_timeout(400); assert p.locator('#sheet :is(.up,.unfit,.pinit,.wreckit)').count() == 0; tap('#sheet .x'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert not game('g.spent'); p.close()


def modules(width, height, b, errors):
    """The page of the modules: with every sign a card can have, none lies on another or on the words, and every name is whole."""
    small = min(width, height) < 700; p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small).new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    for level in (1, 2):
        p.evaluate("""level=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:12,best:12,xp:900,scrap:200});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5};R.deal(g);
          for(const k of ['shield','armour','plating','engines','loader','repair','hangar','cloak','brain','rail','ion','torpedo','flak','seekers','lance','driver','arc','swarm','prism','vortex','shard','gravity','busters','decoys','stasis','packlink','pathfinder','reflector','longshot','control','scope','gundeck'])R.give(g,k,level);
          g.kit=R.modules(g).slice(0,6).map(c=>c.id);fleetGame.state=g;fleetGame.build()}""", level); p.wait_for_timeout(600)
        for name, opened, view in (('locked', False, None), ('cards', True, 'cards'), ('list', True, 'list')):
            p.evaluate("([o,v])=>{const g=fleetGame.state;if(o)g.spent=true;else delete g.spent;if(v)g.view=v;fleetGame.build()}", [opened, view]); p.wait_for_timeout(600); rack(p)
            wrong = p.evaluate("""()=>{const out=[],signs=['.new','.lv','.marks .combo','.glyph','.cost'],hit=(x,d)=>x&&x.width&&x.right>d.left+.5&&x.left<d.right-.5&&x.bottom>d.top+1&&x.top<d.bottom-1;
              for(const t of document.querySelectorAll('#build .gear')){
                const card=t.querySelector('.card'),n=card.getAttribute('aria-label').split(',')[0],at=s=>t.querySelector(s)?.getBoundingClientRect(),words=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect();};
                if(!card.querySelector('.new'))card.insertAdjacentHTML('beforeend','<span class="new">new</span>');
                const c=card.getBoundingClientRect();for(const e of t.querySelectorAll('.does,.name'))if(e.offsetParent){const d=words(e);for(const s of signs)if(hit(at(s),d))out.push(`${n}: ${s} on ${e.className}`);if(d.right>c.right||d.left<c.left||d.bottom>c.bottom)out.push(`${n}: ${e.className} runs out`);}
                signs.forEach((a,i)=>signs.slice(i+1).forEach(b=>{const x=at(a),y=at(b);if(y&&hit(x,y))out.push(`${n}: ${a} on ${b}`);}));
                for(const e of t.querySelectorAll(':scope>p>*'))if(e.offsetParent&&e.scrollWidth>e.clientWidth+1)out.push(`${n}: ${e.textContent} is cut off`);
              }return out;}""")
            assert p.locator('#build .gear').count() == 32 and not wrong, (width, level, name, wrong[:8]); p.screenshot(path=f'review/fleet-modules-{width}-{name}-{level}.png')
    # When the last one is scrapped there is no page of them, and the names go with it.
    p.evaluate("()=>{const g=fleetGame.state;let kept=false;g.cards=g.cards.filter(c=>c.modules||!kept&&(kept=true));g.view='cards';fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(700); rack(p); tap = lambda q: (p.locator(q).first.tap if small else p.locator(q).first.click)()
    tap('#build .gear .card'); p.wait_for_selector('#sheet .melt'); p.wait_for_timeout(700); tap('#sheet .melt'); p.wait_for_timeout(700); tap('#sheet .melt'); p.wait_for_timeout(500)
    assert p.evaluate('fleetGame.page') == 0 and p.locator('#pages').is_hidden() and p.locator('#build .tile').count() > 3 and p.locator('#build .gear').count() == 0 and p.locator('#build .next').is_visible()
    p.close()


def deck(width, height, b, errors):
    """The deck: a hand of it for each battle, some of the hand for others, ships that fell, a ship that is pinned, and the first version of the game."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-deck-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R}})=>{js})(fleetGame)')
    def tap(q): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(420)
    def seen(q):
        for _ in range(20):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    # A save from the first version stays as it is, and the new game says where it went.
    p.goto(URL+'v1/'); p.wait_for_function('window.fleetGame', timeout=60000); p.evaluate("()=>{const g=fleetGame.state;g.battle=g.best=9;fleetGame.state=g;const old=localStorage.getItem('armada-fleet-1');localStorage.clear();localStorage.setItem('armada-fleet-1',old)}"); p.goto(GAME); p.wait_for_selector('.own .seat'); p.wait_for_timeout(600); shot('hello')
    assert game('g.battle') == 0 and p.evaluate("JSON.parse(localStorage.getItem('armada-fleet-1')).battle") == 9
    p.wait_for_timeout(500); shot('old'); seen('#sheet .old,#sheet .next'); assert 'gradient' in p.evaluate("getComputedStyle(document.querySelector('#sheet .next')).backgroundImage"), (width, 'Play must look like the way on')
    for _ in range(3):
        if p.locator('#sheet').is_hidden(): break
        p.keyboard.press('Escape'); p.wait_for_timeout(200)
    # A new player holds five of ten. Nothing about the deck shows before the first battle is won.
    assert game('[g.hand.length,R.deck(g).length]') == [5, 10] and p.locator('#pack,#redraw,#auto').evaluate_all('l=>l.every(e=>!e.offsetWidth)')
    p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:500,scrap:60});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2};R.give(g,'battleship',2,['shield','torpedo']);R.give(g,'medic',2,['cloak']);R.give(g,'bombers',2);R.deal(g);fleetGame.state=g;fleetGame.to('fight',1,.2)}"""); p.wait_for_timeout(500)
    seen('#redraw,#pack,#auto,#go'); shot('hand'); had = game('[...g.hand]')
    # Some of the hand goes back, each once and in its place.
    ids = had[1], had[3]; tap('#redraw')
    for i in ids: tap(f'#hand [data-id="{i}"]')
    now = game('[...g.hand]'); assert len(now) == 5 and not set(ids) & set(now) and [a for a, b in zip(had, now) if a != b] == list(ids), (had, now); tap('#redraw'); shot('redraw')
    # The whole deck is one tap away, and each ship opens from there and goes back there.
    tap('#pack'); assert p.locator('.pack .tiles .card').count() == 16 and [int(x) for x in p.locator('.pack h3 b').all_text_contents()] == [5, 8, 3]; shot('all'); seen('.pack .x')
    out = p.evaluate("[...document.querySelectorAll('.pack .card .name')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)"); assert not out, (width, out)
    tap('.pack .tiles .card:has-text("Battleship")'); assert 'Battleship' in p.locator('#sheet h2').inner_text() and p.locator('.pinit').count() == 0; p.keyboard.press('Escape'); p.wait_for_timeout(300); assert p.locator('#sheet.pack').is_visible(); tap('.pack .x'); assert p.locator('#sheet').is_hidden()
    # Pinned on the page of the deck, where everything about it is changed.
    build(p); pin = game("g.cards.find(c=>c.kind==='battleship').id"); tap(f'#build .tile .card[data-id="{pin}"]'); tap('.pinit'); assert game('g.pin') == pin; shot('pinned'); p.keyboard.press('Escape'); p.wait_for_timeout(300); assert p.locator('#build').is_visible(); board(p)
    # Auto plays the hand and the battle is won. What fell is shown and settled, a ship is picked, and the next hand has it and the one that is pinned.
    tap('#auto'); assert game('R.all(g).length&&!R.over(g)') and p.locator('#go').get_attribute('aria-disabled') == 'false'; p.wait_for_timeout(500); shot('auto')
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900); shot('won')
    p.evaluate("""()=>{const {R,state:g}=fleetGame,l=R.deck(g).filter(c=>c.id!==g.pin&&!c.down).slice(0,2);for(const c of R.down(g))delete c.down;for(const c of l){c.down=true;for(const k of ['hand','pile','rest'])g[k]=g[k].filter(i=>i!==c.id)}g.scrap=40;R.mend(g);localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}"""); p.reload(); p.wait_for_selector('#result.losses'); p.wait_for_timeout(700)
    assert p.locator('.fallen>div').count() == 2; seen('.fallen button' if height > 500 else '.losses .next'); shot('losses'); n = game('R.deck(g).length'); keep = p.evaluate('JSON.stringify(fleetGame.state)')
    # All of them can be let go at once, for what each of them brings, and a second tap in the same place does nothing more.
    assert p.locator('.ends button').count() == 2; seen('.losses .ends button'); s, sum_ = game('[g.scrap,R.down(g).reduce((n,c)=>n+R.worth(c),0)]'); assert p.locator('.losses .none').inner_text().split() == ['Let', 'all', 'go', f'+{sum_}'], p.locator('.losses .none').inner_text()
    r = p.locator('.losses .none').bounding_box(); repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2); p.wait_for_selector('#result.gifts'); p.wait_for_timeout(600); assert game('[R.down(g).length,R.deck(g).length,g.scrap]') == [0, n, s+sum_] and p.locator('.gifts .three .card').count() == 3, game('[R.down(g).length,R.deck(g).length,g.scrap]')
    p.evaluate("g=>{fleetGame.state=JSON.parse(g)}", keep); p.reload(); p.wait_for_selector('#result.losses'); p.wait_for_timeout(700)
    tap('.fallen .rebuild'); assert game('R.deck(g).length') == n+1 and game('g.scrap') < 40; s = game('g.scrap'); tap('.fallen .leave'); assert game('[R.down(g).length,R.deck(g).length]') == [0, n+1] and game('g.scrap') > s
    p.wait_for_selector('#result.gifts .card'); p.wait_for_timeout(500); shot('gifts'); seen('.gifts .pass,.gifts .three .card'); uid = game('g.uid'); one = p.locator('.gifts .three .card').nth(2); r = one.bounding_box(); p.evaluate('()=>{const g=fleetGame.state;if(g.gifts.picks.length<2)g.gifts.picks.push(["rail","ion","flak"])}')
    # What the deck has is told beside the prizes, and all of it is a tap away.
    seen('.gifts .census'); told = [int(x) for x in p.locator('.census span i').all_text_contents()]; assert sum(told) == n+1 and f'{n+1} ships' in p.locator('.census').inner_text(), (width, told, n)
    room = p.evaluate("(e=>e.scrollHeight-e.clientHeight)(document.querySelector('.gifts .panel'))"); assert room <= 1, (width, 'the prizes fit', room)
    tap('.census'); assert p.locator('#sheet.pack .tiles .card:not([data-mod])').count() == n+1 and p.locator('#sheet.pack h3').all_text_contents() == [f"Module cards{game('g.cards.filter(c=>!c.modules).length')}"]; seen('.pack .x'); shot('census'); tap('.pack .tiles .card'); assert p.locator('#sheet .acts,#sheet .pinit,#sheet .wreckit').count() == 0; p.keyboard.press('Escape'); p.wait_for_timeout(300)
    assert p.locator('#sheet.pack').is_visible(); tap('.pack .x'); assert p.locator('#sheet').is_hidden() and p.locator('#result.gifts .three .card').count() == 3 and p.locator('.census:focus').count(); p.wait_for_timeout(400)
    # The first tap of two beside the deck closes it. The second must not take the prize behind it.
    tap('.census'); p.wait_for_timeout(700); r = p.locator('.gifts .three .card').first.bounding_box(); x, y = r['x']+r['width']/2, r['y']+24
    if p.evaluate("([x,y])=>document.elementFromPoint(x,y)?.id==='sheet'", [x, y]):
        repeat(p, small, x, y, 2, 110)
        p.wait_for_timeout(500); assert p.locator('#sheet').is_hidden() and p.locator('#result.gifts .three:not(.taken) .card').count() == 3 and p.evaluate('fleetGame.R.deck(fleetGame.state).length') == n+1, (width, 'a double tap beside the deck')
    else: tap('.pack .x')
    p.wait_for_timeout(700)
    # A double tap takes the ship and not the module that comes after it.
    repeat(p, small, r['x']+r['width']/2, r['y']+r['height']/2, 3, 230)
    p.wait_for_timeout(500); p.wait_for_function("document.querySelector('#result.gifts h1')?.textContent==='Pick a module'"); p.wait_for_timeout(300); assert game('g.gifts?.picks.length') == 1; p.wait_for_timeout(700)
    if p.locator('#result.gifts:not([hidden]) .card').count(): tap('.gifts .three .card >> nth=0'); p.wait_for_timeout(700)
    if p.locator('#build').is_visible(): rack(p); shot('module'); assert p.locator('#build .gear .new').count() == game('g.cards.filter(c=>!c.modules&&c.id>UID).length'.replace('UID', str(uid))) > 0, p.locator('#build .scroll').inner_text(); tap('#build .next'); dealt(p)
    p.wait_for_selector('#map:not([hidden])'); assert game('g.hand[0]===g.pin&&g.cards.filter(c=>c.modules&&c.id>UID).some(c=>g.hand.includes(c.id))'.replace('UID', str(uid))) and game('g.hand.length') == 5 and p.locator('#map .choice .held > span:not(.lead)').count() == 5; shot('map')
    # A deck smaller than a hand is filled up with reserves, which are no part of it.
    p.evaluate("()=>{const {R,state:g}=fleetGame;for(const c of R.deck(g).slice(3))R.scrapped(g,c);R.deal(g);fleetGame.state=g;fleetGame.to('fight',1,.2)}"); p.wait_for_timeout(500); assert p.locator('#hand .new.lent').count() == 2 and game('R.deck(g).length') == 3; shot('reserves')
    # The way to the first version, and that it is still played there with the old save.
    tap('#menu'); link = p.locator('.menu a.old'); assert link.is_visible(); shot('menu'); link.click(); p.wait_for_url('**/v1/'); p.wait_for_function('window.fleetGame', timeout=60000); shot('v1'); assert p.evaluate('fleetGame.state.battle') >= 9 and p.locator('#mend').count() == 1, p.evaluate('[fleetGame.state.battle,fleetGame.state.cards.length]'); p.go_back(); p.wait_for_function('window.fleetGame?.R', timeout=60000); assert game('R.deck(g).length') == 3; cx.close()


ADMIRAL = """()=>{const g=fleetGame.state;Object.assign(g,{cards:[],uid:0,battle:51,best:51,xp:3000,scrap:737,extra:60,front:[null,null,null,null],back:[null,null,null],wings:[null,null],map:undefined});
  delete g.map;delete g.gifts;delete g.was;delete g.redo;g.seen={map:2,hold:true,cloak:true,brain:true,shop:true,upgrade:true,repair:true};
  const add=(kind,level,x={})=>{const c={id:++g.uid,kind,level,...x};g.cards.push(c);return c.id},ship=(kind,level,mods=[],x)=>({id:add(kind,level,x),modules:mods.map(m=>add(...m))});
  g.flag={level:5,modules:[['armour',5],['driver',8],['cloak',7],['driver',8]].map(m=>add(...m))};
  g.front=[ship('battleship',7,[['brain',2],['armour',7],['cloak',7]]),ship('battleship',10,[['arc',8],['rail',8],['swarm',8]]),ship('battleship',11,[['shield',10],['prism',8],['swarm',8]]),ship('battleship',9,[['hangar',8],['torpedo',8],['prism',8]])];
  g.back=[ship('battleship',8,[['brain',2],['loader',8],['driver',8]]),ship('medic',11,[['repair',8]]),ship('battleship',8,[['loader',8],['brain',2],['driver',8]])];
  g.wings=[ship('bombers',9),ship('fighters',6)];add('fighters',10);fleetGame.state=g;fleetGame.to('fight',2,LEVEL)}"""


FAIR = {}


SLOW = """(()=>{const W=Worker;window.Worker=class extends W{constructor(u,o){super(u,o);this.odds=String(u).includes('odds');}
postMessage(d,...r){if(this.odds)setTimeout(()=>super.postMessage(d,...r),window.lag??0);else super.postMessage(d,...r);}}})()"""


def chance(width, height, b, errors):
    """The number of one enemy never stands there for another, the risk is a tap away, and a lost game says how likely it was."""
    small = width < 600 or height < 500
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e))); p.add_init_script(SLOW)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    tap = (lambda q: p.locator(q).first.tap()) if small else (lambda q: p.locator(q).first.click())
    number = lambda: p.locator('.meter b').text_content()

    def rest(): p.wait_for_function("!document.querySelector('.meter').matches('.counting')", timeout=60000); p.wait_for_timeout(500); return int(number()[:-1])
    p.evaluate("()=>{const g=fleetGame.state;g.battle=g.best=3;g.xp=300;fleetGame.R.auto(g);fleetGame.state=g;fleetGame.to('fight',1,.5)}"); good = rest(); assert good > 80, good
    p.evaluate("window.lag=700;fleetGame.to('fight',2,9)"); p.wait_for_timeout(100)
    assert number() == '…' and not p.locator('#go').get_attribute('data-mood'), ('the chance against another enemy', number())
    p.screenshot(path=f'review/fleet-chance-{width}-wait.png')
    # A rough number comes first, near the real one.
    p.wait_for_function("document.querySelector('.meter b').textContent.startsWith('~')", timeout=30000); rough = int(number()[1:-1]); bad = rest(); assert abs(rough-bad) < 9 and bad < 20, (rough, bad)
    # The number of the fleet before last does not come back with Undo either, also when only that one was ready.
    p.evaluate("()=>{const {R}=fleetGame,g=R.fresh();g.battle=g.best=3;g.xp=300;g.front[1]=R.seatFor(g,g.hand[0]);fleetGame.state=g;fleetGame.to('fight',1,1.05)}"); one = rest(); assert one < 40, one
    p.evaluate("window.lag=500"); tap('#auto'); p.wait_for_function("document.querySelector('.meter b').textContent.startsWith('~')", timeout=30000); assert int(number()[1:-1]) > one+30
    tap('#undo'); p.wait_for_timeout(60); assert number() == f'{one}%' and p.locator('.meter').get_attribute('data-mood') == ('bad' if one < 35 else 'even') and not p.locator('.meter em.plus').count(), (one, number())
    # The same with the sheet open.
    p.evaluate("window.lag=0;fleetGame.to('fight',1,1.2)"); now = rest(); tap('#line'); p.wait_for_selector('#sheet .risk em')
    assert p.locator('#sheet .risk em').text_content() == f'{100-now}%', (now, p.locator('#sheet .risk').text_content()); p.wait_for_timeout(400); p.screenshot(path=f'review/fleet-chance-{width}-risk.png'); tap('#sheet .x')
    # Lost. The chance is there also when only the result was asked for.
    p.evaluate("fleetGame.to('fight',2,30)"); p.wait_for_timeout(100); p.evaluate("fleetGame.map()"); p.wait_for_timeout(600)
    tall = "document.querySelector('#map .field').offsetHeight"; h = p.evaluate(tall); p.locator('#map').press('Escape'); p.wait_for_timeout(200); assert abs(p.evaluate(tall)-h) < 3, (width, h, p.evaluate(tall))
    assert p.locator('.chief small').inner_text() == '/ 100' and p.locator('.basis').inner_text().strip() == '% Chance with your board as it stands'; out = p.evaluate(HIDDEN, '#map .basis,#map .both button,#map .chief small'); assert not out, out; p.screenshot(path=f'review/fleet-chance-{width}-map.png')
    p.evaluate("(m=>document.querySelector(`#map .hex:not(.on)[data-i=\"${m.cells.findIndex(c=>c.guard?.level===30)}\"]`)?.click())(fleetGame.state.map)"); p.wait_for_timeout(300)
    # Under 10 % the button asks first, and only a tap that began a while after that is a yes.
    p.evaluate("document.querySelector('#map .both .next').click()"); p.wait_for_function("/^Attack (now|at 1%)\\?$/.test(document.querySelector('#map .both .next').textContent.trim())", timeout=20000); p.wait_for_timeout(900); tap('#map .both .next'); p.wait_for_function('fleetGame.live', timeout=90000); p.wait_for_timeout(500)
    p.wait_for_function("()=>{if(document.querySelector('#result.over:not([hidden])'))return true;fleetGame.skip();return false}", polling=700, timeout=60000)
    p.wait_for_function("document.querySelector('.verdict').textContent.startsWith('Your win chance was 1%.')", timeout=30000)
    # A raid, only the result, and the page is closed before the chance is there.
    p.evaluate("addEventListener('visibilitychange',e=>e.stopImmediatePropagation(),true)")
    p.evaluate(JOURNEY, [9, 500, 1]); p.evaluate(MAP, [3, ['fight'], True]); p.evaluate("()=>{const g=fleetGame.state,m=g.map;m.at=m.raids[0].to;m.raids[0].foe.level=30;fleetGame.M.wait(g);g.doctrines=['hold'];window.lag=8000;g.over=null;fleetGame.state=g;fleetGame.map()}"); p.wait_for_timeout(500)
    p.evaluate("document.querySelector('#map .quick').click()"); p.wait_for_function('fleetGame.state.over', timeout=20000); assert not p.evaluate('fleetGame.state.over.chance'); p.reload()
    p.wait_for_function("document.querySelector('#result.over .verdict')?.textContent.startsWith('Your win chance was 1%.')", timeout=30000); assert p.evaluate("(o=>o.chance===1&&!('asked' in o))(fleetGame.state.over)")
    p.evaluate("()=>{Object.assign(fleetGame.state.over,{chance:89,broke:[[2,0],[1,3]]});localStorage.setItem('armada-fleet-deck-1',JSON.stringify(fleetGame.state))}"); p.evaluate("addEventListener('visibilitychange',e=>e.stopImmediatePropagation(),true)"); p.reload(); p.wait_for_selector('#result.over .verdict')
    said = p.locator('.verdict').text_content(); assert said == 'Your win chance was 89%, so 11 in 100 battles like this end the game. Below half hull 2 of your ships broke up and none rallied. Of theirs 1 broke up and 3 rallied.', said
    p.wait_for_timeout(900); p.screenshot(path=f'review/fleet-chance-{width}-over.png'); out = p.evaluate(HIDDEN, '#result .ends button'); assert not out, out; p.close()


def point(width, height, b, errors):
    """At half hull a ship breaks up, rallies or fights on: told on the board, seen in the battle, and counted afterwards."""
    small = width < 600 or height < 500
    p = b.new_page(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); tap = p.tap if small else p.click
    shot = lambda name: p.screenshot(path=f'review/fleet-point-{width}-{name}.png')
    fleet = JOURNEY.replace('fleetGame.to(', 'g.cards[0].hurt=.4;fleetGame.state=g;fleetGame.to(')
    p.evaluate(fleet, [9, 500, 3]); p.wait_for_timeout(400); tap('#line'); p.wait_for_selector('#sheet .point'); p.wait_for_timeout(300)
    assert p.locator('#sheet .point').inner_text() == 'Breaking point Once, below half of its starting hull, a ship breaks up, gets that hull back or fights on. A third each. A damaged ship breaks up more often. Flagships and wings never do.'
    r = p.locator('#sheet .point').bounding_box(); assert r['x'] >= 0 and r['x']+r['width'] <= width, r; shot('why'); tap('#sheet .x')
    # The battle until both have happened to ships of yours and of theirs.
    for _ in range(12):
        p.evaluate(fleet, [9, 500, 3]); p.evaluate("fleetGame.to('fight',2,2.6)"); battle(p)
        # Each of them with nothing else right after it, which would be the newer news.
        p.evaluate("window.lone=k=>{const l=fleetGame.live.w.marks;return l.find(m=>m[k]&&!l.some(x=>x!==m&&(x.breaks||x.rallies||x.dead)&&Math.abs(x.t-m.t)<.15))}")
        if p.evaluate("['breaks','rallies'].every(k=>lone(k))"): break
        p.evaluate('fleetGame.home()'); p.wait_for_timeout(200)
    else: raise AssertionError('nobody broke up or rallied in twelve battles')
    p.evaluate('fleetGame.theatre.hold(true)')
    for key, word in (('breaks', 'breaks up'), ('rallies', 'rallies')):
        m = p.evaluate("k=>{const m=lone(k);return {t:m.t,side:m.u.side,name:m.u.kind,hp:m.hp,hp0:m.u.hp0}}", key)
        p.evaluate('t=>{fleetGame.theatre.seek(t-.4)}', m['t']); p.wait_for_timeout(200)
        p.evaluate('t=>{fleetGame.theatre.seek(t+.05)}', m['t']); p.wait_for_function("w=>document.querySelector('#news').textContent.includes(w)", arg=word, timeout=5000)
        said = p.locator('#news div:not(.lasting)').first.inner_text(); assert said.startswith(('Your ', 'Enemy ')[m['side']]), (said, m); shot(key)
        assert m['hp'] == (0 if key == 'breaks' else m['hp0']), m
    # The jump that is counted down and called off takes no news of a ship away.
    p.evaluate('t=>{fleetGame.theatre.seek(t-.9)}', p.evaluate("lone('breaks').t")); p.wait_for_timeout(200); assert p.evaluate("(()=>{const b=document.querySelector('#flee');if(b.hidden)return false;b.click();return true})()")
    both = p.wait_for_function("()=>{const e=document.querySelector('#news'),n=e.textContent;if(fleetGame.live.t<lone('breaks').t||!/breaks up/.test(n)||!/Jump in/.test(n))return false;const first=[...e.children].map(x=>x.className);document.querySelector('#flee').click();return {n:e.textContent,first}}", polling=30, timeout=20000).json_value()
    assert 'breaks up' in both['n'] and 'Jump in' not in both['n'] and both['first'][-1] == 'lasting', both; p.evaluate('fleetGame.theatre.hold(true)')
    p.evaluate("()=>{fleetGame.theatre.hold(false);fleetGame.skip();fleetGame.skip()}"); p.wait_for_function("()=>{if(document.querySelector('#result:not([hidden]) details'))return true;const l=document.querySelector('#result.losses:not([hidden]) .leave');l?.click();return false}", polling=700, timeout=60000)
    p.evaluate("document.querySelector('#result details').open=true"); want = p.evaluate("fleetGame.live.record.sides[0].map(u=>u.broke==='breaks'?'Broke up':u.die<Infinity?u.broke==='rallies'?'Rallied, fell':'Fell':u.broke==='rallies'?'Rallied':'Survived').sort()")
    got = sorted(re.sub(r' at \d+ s$', '', x) for x in p.locator('#result .shipline > :nth-child(3)').all_text_contents()); assert got == want, (got, want); p.close()


def fair(width, height, b, errors, way='workers'):
    """Better fighters do not cost a chance, the same fleet always shows the same one, and the page says why they did not help."""
    small = width < 600 or height < 500
    p = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, device_scale_factor=2).new_page()
    p.on('pageerror', lambda e: errors.append(str(e)))
    if way == 'alone': p.route('**/odds-*.js*', lambda r: r.abort())
    p.goto(GAME); p.wait_for_selector('#coach:not([hidden])')
    tap = (lambda q: p.locator(q).first.tap(force=True)) if small else (lambda q: p.locator(q).first.click(force=True))
    numbers = []

    def odds():
        p.wait_for_function("!document.querySelector('.meter').classList.contains('counting')", timeout=60000); p.wait_for_timeout(500)
        return int(p.locator('.meter b').text_content()[:-1])
    title = lambda: p.locator('#title').text_content()
    level = lambda: p.evaluate("(g=>g.cards.find(c=>c.id===g.wings[1].id).level)(fleetGame.state)")
    for foe in (12.08, 12.09, 12.2, 14.5):
        p.evaluate(ADMIRAL.replace('LEVEL', str(foe))); worse = odds(); assert level() == 6
        assert p.locator('#foe').text_content() == 'The Plague'
        tap('#hand .t-wing'); tap('.own [data-seat=wings][data-i="1"]'); better = odds(); assert level() == 10
        assert better >= worse, (width, foe, worse, better)
        if better == worse:
            assert title().startswith(('Flak downs your fighters in ', 'Fighters down your fighters in ', 'Hardly makes a difference')), (width, foe, worse, title())
            p.screenshot(path=f'review/fleet-fair-{width}.png')
            box = p.evaluate("(e=>[e.scrollHeight,e.clientHeight])(document.querySelector('#title'))"); assert box[0] <= box[1]+1, box
        for want, at in ((worse, 6), (better, 10)): tap('#undo'); assert (odds(), level()) == (want, at), (width, foe, want, at)
        numbers.append((worse, better)); print(width, way, foe, worse, better, title())
    # With and without workers, on every screen.
    assert FAIR.setdefault('all', numbers) == numbers, (FAIR, numbers)
    if way == 'alone': return p.close()
    # The wing itself and the sheet behind the chance say it as well.
    details(tap, '.own [data-seat=wings][data-i="1"]'); p.wait_for_selector('#sheet .end .rival'); assert 'them down' in p.locator('#sheet .end').text_content()
    p.wait_for_timeout(600); p.screenshot(path=f'review/fleet-fair-{width}-wing.png'); was = p.locator('.meter b').text_content()
    tap('#sheet .x'); build(p); tap(f'#build .raise[data-id="{p.evaluate("fleetGame.state.wings[1].id")}"]'); assert level() == 11; board(p)
    assert odds() >= int(was[:-1]); p.wait_for_timeout(300)
    # The sheet behind the chance may be open while the battles are fought.
    note = lambda: [t for t in p.locator('#sheet .rival.bad em').all_text_contents() if t.endswith(' s')]
    tap('#undo'); tap('#line'); p.wait_for_selector('#sheet .rival')
    early = p.evaluate("[document.querySelector('.meter').classList.contains('counting'),[...document.querySelectorAll('#sheet .rival.bad em')].some(e=>e.textContent.endsWith(' s'))]"); assert early != [True, True], 'the times of another fleet'
    odds(); lost = p.evaluate("document.querySelector('#title').textContent"); assert note() or 'Their flak shoots down' in p.locator('#sheet').inner_text(), lost
    p.locator('#sheet .rival.bad').last.scroll_into_view_if_needed()
    p.wait_for_timeout(400); p.screenshot(path=f'review/fleet-fair-{width}-why.png'); p.close()


# The parts write their fleets by hand: cards, and places with modules in them. This puts
# such a fleet in the deck as well: every ship in the hand, with its modules on its card.
DEALT = """(()=>{const SHIPS=['destroyer','cruiser','battleship','medic','fighters','bombers'],ROWS=['front','back','wings'];
function dealt(g){
  if(!g.hand)return; // the first version of the game has no deck
  const by=new Map(g.cards.map(c=>[c.id,c]));
  for(const r of ROWS)for(const s of g[r])if(s&&by.has(s.id)&&s.modules&&s.modules!==by.get(s.id).modules)by.get(s.id).modules=[...s.modules];
  for(const c of g.cards)if(SHIPS.includes(c.kind)){c.modules??=[];c.modules=c.modules.filter(id=>by.has(id));}
  for(const r of ROWS)g[r]=g[r].map(s=>s&&by.has(s.id)?{id:s.id,modules:by.get(s.id).modules}:null);
  const on=ROWS.flatMap(r=>g[r].filter(Boolean).map(s=>s.id)),up=id=>!!by.get(id)?.modules&&!by.get(id).down;
  for(const k of ['hand','pile','rest'])g[k]=g[k].filter(id=>up(id)&&(k==='hand'||!on.includes(id)));
  const has=new Set([...g.hand,...g.pile,...g.rest]);
  for(const c of g.cards)if(c.modules&&!c.down&&!has.has(c.id))g.hand.push(c.id);
  // What sits on a ship of the board was dealt, and then the others as far as they go.
  if(g.spent)return;
  const worn=[g.flag,...ROWS.flatMap(r=>g[r]).filter(Boolean)].flatMap(s=>s.modules),all=[...worn,...(g.kit??[]),...g.cards.filter(c=>!c.modules).map(c=>c.id)].filter((id,i,l)=>by.has(id)&&l.indexOf(id)===i);
  g.kit=all.slice(0,Math.max(worn.length,4+Math.min(2,g.maps??0)));
  for(const c of g.cards)if(c.modules&&!on.includes(c.id))c.modules.splice(0);
}
// The four maps that were drawn by hand, before every war had its own (charts.js). A
// check that needs to know what lies where gets one of them, and a player who had one
// saved still has it. `freshMaps=true` leaves the map to the game.
const ROW=[['.B.','fe','?fd','sfy','wH.'],['.eB.','fwf','tf.d','ef.','?fyf','fH.'],['.eB.','fef','tfd.','.ff','?fy','fHw.'],['.B.','dey','tH.']],KIND={H:'home',B:'boss',f:'fight',s:'fight',e:'elite',y:'yard',d:'dock',t:'trade',w:'wreck','?':'event'},CALL='Mira Tarn Rook Halo Orin Vesta Kolm Nadir Pell Dune Ivo Skarn Lumen Oxide Brim Cass'.split(' ');
window.handMade=g=>{
  const {M}=game,i=Math.min(3,Math.floor(g.battle/7)),pic=(g.route??=[0,2,4,5])[i],cells=[],flip=i>0&&Math.random()<.5,wide=Math.max(...ROW[i].map((row,r)=>row.length-1+r%2));
  ROW[i].forEach((row,r)=>[...row].forEach((k,x)=>{if(k!=='.')cells.push({r,c:flip?wide-r%2-x:x,kind:KIND[k],first:k==='s'});}));cells.sort((a,b)=>a.r-b.r||a.c-b.c);
  const {rest}=M.layouts[i],m={i,pic,turn:0,cells,calm:1,raids:[],aim:null,news:[]},home=cells.findIndex(c=>c.kind==='home'),boss=cells.findIndex(c=>c.kind==='boss'),far=M.steps(m,[home]),of={fight:0,elite:0};
  cells.forEach((c,k)=>{c.name=c.kind==='home'?'Home':CALL[k];c.own=c.kind==='home';c.n=i*7+(k===boss?6:c.first||c.own?0:Math.min(5,Math.max(1,Math.round(1+4*(far[k]-1)/Math.max(1,far[boss]-2)))));
    if(c.kind in of)c.guard={n:c.n,kind:c.kind,of:c.first?0:c.kind==='fight'?1+of.fight++%3:of.elite++%2,pic};delete c.first;});
  m.chief={at:boss,rest,hunted:0,free:true,guard:{n:cells[boss].n,kind:'boss',of:0,pic}};M.placed(m);m.at=home;
  if(!g.battle)m.aim={to:cells.findIndex(c=>c.guard?.n===0)};g.map=m;return m;
};
let game;Object.defineProperty(window,'fleetGame',{configurable:true,get:()=>game,set(v){const d=Object.getOwnPropertyDescriptor(v,'state');
  Object.defineProperty(v,'state',{get:()=>d.get.call(v),set(g){dealt(g);if(!g.map&&g.route&&!g.daily&&!g.won&&!window.freshMaps)handMade(g);d.set.call(v,g);}});game=v;}});})()"""


def combos(width, height, b, errors):
    """What a deck is built towards: a doctrine is chosen, the cards say what they add to, the board counts, and all of it is explained."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-combos-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R}})=>{js})(fleetGame)')
    def tap(q): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(420)
    def seen(q):
        for _ in range(20):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)", q)
    p.goto(GAME); p.wait_for_function('window.fleetGame', timeout=60000)
    p.evaluate("""()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:10,best:10,maps:1,xp:900,scrap:300,run:{fights:12,wins:11,kills:30}});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5,brain:1,cloak:1,decoys:1};
      g.cards=[];g.hand=[];g.pile=[];g.rest=[];
      for(const [k,m] of [['cruiser',['ion','shield']],['cruiser',['arc','armour']],['fighters',['seekers']],['bombers',['busters']],['destroyer',[]],['destroyer',[]],['medic',['repair']]])R.give(g,k,2,m);
      g.flag.modules.push(R.give(g,'hangar',2).id);R.deal(g);g.spent=true;
      g.gifts={level:2,at:9,kind:'boss',won:9,doctrines:['wings','hunters','strike'],picks:[[{kind:'cruiser',level:2,mods:['ion','shield']},{kind:'bombers',level:2,mods:['busters']},{kind:'medic',level:2,mods:[]}],['rail','ion','shield']]};
      localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g));fleetGame.state=g}"""); p.reload()
    # The doctrine comes first, says both sides, and is still offered after a reload.
    p.wait_for_selector('.creeds button:not([disabled])'); p.wait_for_timeout(300); shot('doctrine'); seen('.creeds button,.creed .pass'); assert p.locator('.creeds .good').count() == p.locator('.creeds .bad').count() == 3
    assert not cut('.creeds span')
    tap('.creeds button[data-k=wings]'); p.wait_for_selector('#result .three .card.big'); assert game('g.doctrines.join()+!g.gifts.doctrines') == 'wingstrue'
    # The signs on a card say what it is a part of, and the words stand once below, clear of the pictures.
    p.wait_for_timeout(700); shot('ship'); said = lambda i: p.locator('.gifts .three .card').nth(i).locator('.gains').get_attribute('aria-label'); legend = p.locator('.sums').text_content(); assert 'Ion storm cards: ' in legend and '2 in deck' in legend, legend
    assert not p.evaluate("()=>[...document.querySelectorAll('.gifts .card')].some(c=>{const a=c.querySelector('.gains')?.getBoundingClientRect(),b=c.querySelector('.pic').getBoundingClientRect();return a&&a.top<b.bottom-1})"), 'signs lie on the picture'
    assert not p.evaluate("()=>[...document.querySelectorAll('.gifts .card')].flatMap(c=>{const a=c.querySelector('.gains')?.getBoundingClientRect();return a?[...c.querySelectorAll('.with,.text')].filter(e=>{const r=document.createRange();r.selectNodeContents(e);const b=r.getBoundingClientRect();return a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1}):[]}).length"), 'signs lie on words'
    assert not p.evaluate("()=>{const r=[...document.querySelectorAll('.sums>*')].map(e=>e.getBoundingClientRect()),o=document.querySelector('.sums').getBoundingClientRect();return r.some((a,i)=>a.right>o.right+1||a.bottom>o.bottom+1||r.some((b,k)=>k>i&&a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1))}"), (width, 'the rows lie on each other')
    assert 'Ion storm' in said(0) and 'Shield wall' in said(0) and 'Carriers' in said(1) and 'Engineers' in said(2), [said(i) for i in range(3)]
    assert not cut('.sums,.sums .syn,.sums em'), (width, cut('.sums,.sums .syn,.sums em')); seen('.sums'); assert p.locator('.gifts .three .card').nth(1).locator('.cost').inner_text().strip() == '0'
    tap('.gifts .three .card'); p.wait_for_timeout(500); shot('module'); assert p.locator('.gifts .three .card').first.locator('.gains').count() == 0 and 'Ion storm' in p.locator('.gifts .three .card').nth(1).locator('.gains').get_attribute('aria-label') and '3 in deck' in p.locator('.sums').text_content()
    p.wait_for_timeout(400); tap('.gifts .three .card >> nth=1')
    # In the refit: the row above the modules, the marks on the cards, and the page behind it.
    p.wait_for_selector('#build .builds'); p.wait_for_timeout(500); shot('refit'); row = p.locator('#build .builds'); assert 'Doctrine Carrier command' in row.get_attribute('aria-label') and 'Ion storm, 4 cards' in row.get_attribute('aria-label') and row.locator('.law').count() == 1 and row.bounding_box()['height'] == 44, (row.get_attribute('aria-label'), row.bounding_box()); assert not cut('#build .builds .all')
    assert p.locator('#build .tile .marks .combo.on').count() > 1; seen('#build .builds')
    clash = p.evaluate("""()=>[...document.querySelectorAll('#build .tile .card')].flatMap(c=>{const m=c.querySelector('.marks')?.getBoundingClientRect();return m?[...c.querySelectorAll('.cost,.lv,.name,.new,.pinned,.aboard')].filter(e=>e.offsetWidth).filter(e=>{const r=e.getBoundingClientRect();return r.left<m.right-1&&r.right>m.left+1&&r.top<m.bottom-1&&r.bottom>m.top+1}).map(e=>e.className):[]})"""); assert not clash, (width, 'marks lie on', clash)
    tap('#build .builds'); shot('sheet'); assert p.locator('#sheet.combos .sets section').count() == 6 and 'Wings have 30% less hull' in p.locator('#sheet').inner_text(); seen('#sheet .x')
    assert p.evaluate("()=>{const e=document.querySelector('#sheet .pages');return e.scrollWidth<=e.clientWidth+1}"); tap('#sheet .x'); assert p.locator('#sheet').is_hidden() and p.evaluate("document.activeElement.matches('.builds')")
    # On the board they count what is played, and the row says so when nothing has just changed.
    game("(g.scrap=0,R.deal(g),localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g)))"); p.evaluate("()=>{const g=fleetGame.state;fleetGame.state=g;fleetGame.to('fight',1,.6)}"); p.wait_for_timeout(400)
    game("(R.adopt(g,'full'),R.clearBoard(g))"); p.evaluate("""()=>{const {R,state:g}=fleetGame,l=k=>g.cards.filter(c=>c.kind===k).map(c=>c.id),of=k=>l(k)[0],[a,b]=l('cruiser');
      g.hand=[a,b,...['fighters','bombers','medic','destroyer'].map(of)];g.pile=R.deck(g).map(c=>c.id).filter(id=>!g.hand.includes(id));g.rest=[];g.extra=20;g.kit=['ion','shield','seekers','hangar','arc'].map(of);R.place(g,a,'front',1);R.place(g,of('fighters'),'wings',0);
      for(const [k,s] of [['ion',g.front[1]],['shield',g.front[1]],['seekers',g.wings[0]],['hangar',g.flag]])R.fit(g,of(k),s);fleetGame.state=g}"""); p.wait_for_timeout(4000)
    strip = lambda: p.locator('#why').inner_text().split(); shot('board'); assert p.locator('#why .law').count() == 2 and '/' not in ' '.join(strip()) and 'Carriers' in p.locator('#why').inner_text(), strip()
    # The second ion card makes it a storm, and that is told.
    tap(f"#hand [data-id='{game('g.hand[1]')}']"); place = p.locator('.own .seat.empty.can[data-seat=front]').first; (place.tap if small else place.click)(); p.wait_for_timeout(500)
    tap(f"#kit [data-kit='{game('g.kit[4]')}']"); shot('offer'); tap(f".own .seat[data-card='{game('g.hand[1]')}']"); assert 'Ion storm' in p.locator('#title').inner_text(), p.locator('#title').inner_text()
    shot('storm'); p.wait_for_timeout(3700); assert 'Ion storm' in p.locator('#why').inner_text(), strip(); shot('strip')
    assert not cut('#why') and 'Ion storm 2 of 3' in p.locator('#line').get_attribute('aria-label')
    tap('#line'); shot('why'); text = p.locator('#sheet').inner_text(); assert 'Your doctrines' in text and 'Ion storm' in text and 'ion hit slows guns' in text; tap('#sheet .x')
    # From the menu as well, and back to it.
    tap('#menu'); p.locator('#sheet .combine').evaluate("e=>e.scrollIntoView({block:'center'})"); p.wait_for_timeout(200); seen('#sheet .combine'); tap('#sheet .combine'); assert p.locator('#sheet.combos').count(); tap('#sheet .x'); assert p.locator('#sheet .combine').is_visible(); tap('#sheet .x'); assert not p.locator('#yard').evaluate('e=>e.inert') and not p.locator('#pages').evaluate('e=>e.inert')
    # The ship that is looked at says what it is a part of.
    p.evaluate("document.querySelector('.own .seat[data-seat=front][data-i=\"1\"]').click()"); p.wait_for_timeout(200); p.evaluate("document.querySelector('.own .seat[data-seat=front][data-i=\"1\"]').click()"); p.wait_for_timeout(500)
    shot('part'); assert 'Part of Ion storm' in p.locator('#sheet').inner_text().replace('\n', ' ') and '3 on the board: ' in p.locator('#sheet').inner_text(); tap('#sheet .x')
    # In the battle only what holds is seen, under the bar of the flagship.
    p.wait_for_function('window.fleetGame.theatre', timeout=60000); p.evaluate('fleetGame.attack()'); p.wait_for_function('fleetGame.live&&fleetGame.theatre.t>.2&&document.querySelector("#jump").hidden', timeout=90000)
    p.wait_for_timeout(600); shot('battle'); assert p.locator('#hud .laws .law').count() == 2 and p.locator('#hud .laws .combo').count() == 2; cx.close()


def wear(width, height, b, errors):
    """Damage stays: it is seen on the cards, the board and the map, mended for scrap one by one or all at once, or at a dock. The map says what kind of fleet waits, and a wreck can be searched."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-wear-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)')
    def tap(q, ms=420): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q):
        for _ in range(20):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)", q)
    clash = lambda box, q: p.evaluate("""([box,q])=>[...document.querySelectorAll(box)].flatMap(c=>{const l=[...c.querySelectorAll(q)].filter(e=>e.offsetWidth&&getComputedStyle(e).visibility!=='hidden').map(e=>[e.className,e.getBoundingClientRect()]);
      return l.flatMap(([n,a],i)=>l.slice(i+1).filter(([m,b])=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1).map(([m])=>`${c.dataset.id}: ${n} on ${m}`))})""", [box, q])
    p.goto(GAME); p.wait_for_function('window.fleetGame', timeout=60000)
    setup = """()=>{const {R}=fleetGame,g=R.fresh();Object.assign(g,{battle:4,best:4,xp:3100,scrap:61});g.seen={install:1,shop:1,upgrade:1,hold:1,map:2,refit:5,brain:1,cloak:1,decoys:1};
      R.give(g,'battleship',2,['shield','torpedo','hangar']).hurt=.62;R.give(g,'cruiser',4,['repair']).hurt=.4;R.give(g,'medic',3,['cloak']).hurt=.12;R.give(g,'cruiser',2,['ion','shield']);g.flag.hurt=.31;R.deal(g);fleetGame.state=g}"""
    p.evaluate(setup); game('g.spent=true'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
    for view in ('cards', 'list'):
        tap(f'[data-view={view}]'); shot(view); assert p.locator('#build .tile .plate').count() == 4 == p.locator('#build .mend').count(), view
        over = clash('#build .tile', '.plate,.marks,.cost,.lv,.new,.pinned,.slot,.mend,.raise,.name'); assert not over, (width, view, over); assert not cut('#build .mend,.damage p,.mendall'), cut('#build .mend,.damage p,.mendall')
    tap('[data-view=cards]'); seen('.mendall')
    # Upgrade comes to lie where Repair was. A double tap mends and buys nothing more, and a tap beside the button is no tap on it.
    press = p.touchscreen.tap if small else p.mouse.click; at = lambda q: p.evaluate("q=>{const e=document.querySelector(q);e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height]}", q)
    for view in ('cards', 'list'):
        p.evaluate(setup); game('(g.spent=true,g.view="'+view+'",g.scrap=100,g.pin=g.cards.find(c=>c.kind==="battleship").id)'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
        over = clash('#build .tile', '.plate,.pinned,.mend'); assert not over, (width, view, over)
        for ship in (game("g.cards.find(c=>c.hurt&&c.kind==='cruiser').id"), 0):
            left = game(f'[g.scrap,R.repairPrice(g,{ship}?R.card(g,{ship}):g.flag),{ship}?R.card(g,{ship}).level:g.flag.level]'); x, y, w, h = at(f'.mend[data-id="{ship}"]'); p.wait_for_timeout(80); press(x+w/2, y+h/2); p.wait_for_timeout(65); press(x+w/2, y+h/2); p.wait_for_timeout(500)
            assert game(f'[g.scrap,{ship}?R.card(g,{ship}).level:g.flag.level]') == [left[0]-left[1], left[2]], (view, ship, left, game('g.scrap')); p.wait_for_timeout(400)
        if view == 'cards':
            p.evaluate(setup); game('(g.spent=true,g.view="cards")'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900); left = game('g.scrap'); x, y, w, h = at('.mend[data-id="0"]'); p.wait_for_timeout(80); press(x-11, y+h/2); p.wait_for_timeout(500); assert game('g.scrap') == left and game('g.flag.hurt') > 0, 'a tap beside the button'
            if p.locator('#sheet .x').count() and p.locator('#sheet .x').first.is_visible(): tap('#sheet .x', 600)
    p.evaluate(setup); game('(g.spent=true,g.view="cards")'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
    # What is paid or cannot be taken back wants a finger on the button, and a price that has just moved waits.
    beside = lambda q, dx=8: (lambda r: press(r[0]+r[2]+dx if dx > 0 else r[0]+dx, r[1]+r[3]/2))(at(q))
    p.evaluate(setup); game('(g.spent=true,g.view="list",g.scrap=100)'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
    second = game("g.cards.find(c=>c.kind==='battleship').id"); at(f'.mend[data-id="{second}"]'); p.wait_for_timeout(80); spots = [p.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}", f'.mend[data-id="{i}"]') for i in (0, second)]
    had, cost = game('[g.scrap,R.repairPrice(g,g.flag)+R.repairPrice(g,g.cards.find(c=>c.kind==="battleship"))]'); level = game(f'R.card(g,{second}).level'); press(*spots[0]); p.wait_for_timeout(120); press(*spots[1]); p.wait_for_timeout(500)
    assert game(f'[g.scrap,R.card(g,{second}).level,!!R.card(g,{second}).hurt]') == [had-cost, level, False], ('one ship and then the next', game('g.scrap'), had, cost)
    if small: beside('#build footer .next'); p.wait_for_timeout(500); assert game('g.spent') and p.locator('#build').is_visible(), 'beside Shuffle'
    if small: had = game('g.scrap'); beside('#build button.star'); p.wait_for_timeout(300); assert game('g.scrap') == had, 'beside one more command'
    p.evaluate(setup); game('(g.spent=true,g.view="cards",g.scrap=100)'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900); tap('.tile[data-id="0"] .card', 900); had = game('g.scrap')
    if small: beside('#sheet .fix'); p.wait_for_timeout(300); assert game('g.scrap') == had, 'beside Repair'; beside('#sheet .acts .up'); p.wait_for_timeout(300); assert game('g.scrap') == had, 'beside Upgrade'
    cost = game('R.repairPrice(g,g.flag)'); x, y, w, h = at('#sheet .fix'); p.wait_for_timeout(80); repeat(p, small, x+w/2, y+h/2, 2, 450); p.wait_for_timeout(500); assert game('[g.scrap,g.flag.level]') == [had-cost, 1], ('a slow double tap', had, cost, game('g.scrap')); tap('#sheet .x', 600)
    p.evaluate(setup); game("(g.spent=true,g.scrap=100,(c=>{c.down=true;c.hurt=.5;for(const k of ['hand','pile','rest'])g[k]=g[k].filter(i=>i!==c.id)})(g.cards.find(c=>c.kind==='battleship')))"); p.evaluate("fleetGame.state=fleetGame.state"); p.reload(); p.wait_for_function('window.fleetGame', timeout=60000)
    p.wait_for_selector('#result.losses .leave:not([disabled])', timeout=20000); shot('losses')
    if small:
        for q in ('.leave', '.rebuild'): beside('#result.losses '+q); p.wait_for_timeout(300); assert game('R.down(g).length') == 1 and game('g.scrap') == 100, q
    tap('#result.losses .rebuild', 700); assert game('R.down(g).length') == 0 and game('g.scrap') < 100
    p.evaluate(setup); p.evaluate("()=>{const g=fleetGame.state;g.scrap=300;fleetGame.R.give(g,'shield',1);fleetGame.state=g;fleetGame.to('trade')}"); p.wait_for_selector('.buy:not([disabled])'); p.wait_for_timeout(600); shot('trade')
    if small:
        for q in ('.buy', '.sell'): had = game('g.scrap'); beside(q, -8); p.wait_for_timeout(300); assert game('g.scrap') == had, q
    had = game('g.scrap'); tap('.buy', 700); assert game('g.scrap') < had; tap('.visit .next', 900)
    p.evaluate(setup); game('(g.spent=true,g.view="cards")'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
    if small and height > width:
        # Turned, the notice breaks its lines anew and nothing below it jumps at the next repair.
        p.set_viewport_size({'width': height, 'height': width}); p.wait_for_timeout(400); game('(g.view="list")'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(500); p.set_viewport_size({'width': width, 'height': height}); p.wait_for_timeout(500)
        top = lambda: p.evaluate("()=>document.querySelector('#build .tile[data-id=\"0\"]').getBoundingClientRect().top+document.querySelector('#build .scroll').scrollTop"); was = top(); tap('.mend[data-id="0"]'); assert abs(top()-was) < 3, (was, top()); p.evaluate(setup); game('(g.spent=true,g.view="cards")'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(900)
    # One is mended for its price, and what it costs is taken.
    sid = game("g.cards.find(c=>c.kind==='battleship').id"); price = game(f'R.repairPrice(g,R.card(g,{sid}))'); had = game('g.scrap'); tap(f'.mend[data-id="{sid}"]')
    assert game(f'!R.card(g,{sid}).hurt') and game('g.scrap') == had-price and p.locator('#build .mend').count() == 3, (had, price, game('g.scrap'))
    # On its own page the flagship says how much is left, and can be mended there.
    tap('.tile[data-id="0"] .card', 700); shot('ship'); assert '69% of its hull is left' in p.locator('#sheet').inner_text() and ' of ' in p.locator('#sheet .stats').inner_text(); tap('#sheet .fix'); assert game('!g.flag.hurt') and p.locator('#sheet .worn').count() == 0; tap('#sheet .x', 600)
    # Too little scrap: nothing happens, and it says so. Then all at once.
    game('(g.scrap=1)'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(500); assert p.locator('.mendall.poor').count(); tap('.mendall'); assert game('R.hurts(g).length') == 2 and game('g.scrap') == 1
    game('(g.scrap=90)'); p.evaluate('fleetGame.build()'); p.wait_for_timeout(500); cost = game('R.repairSum(g)'); high = "document.querySelector('#build .tiles .tile').getBoundingClientRect().top"; lay = p.evaluate(high); tap('.mendall'); assert game('R.hurts(g).length') == 0 and game('g.scrap') == 90-cost and p.locator('#build :is(.damage:not(.allwell),.mend,.plate)').count() == 0
    assert abs(p.evaluate(high)-lay) < 1, ('the ships moved', lay, p.evaluate(high))
    # The map: every enemy has its type, and the panel says what it is and what to bring.
    p.evaluate(setup); p.evaluate("()=>{fleetGame.M.realm(fleetGame.state);fleetGame.map()}"); p.wait_for_selector('.hex'); p.wait_for_timeout(1200); shot('map')
    assert p.evaluate("()=>{const M=fleetGame.M,m=M.realm(fleetGame.state);return document.querySelectorAll('.hex .type').length===m.cells.filter((c,i)=>M.guardAt(m,i)&&(!c.own||i===M.boss(m))).length}"); assert '69%' in p.locator('#map .state').inner_text(); assert p.locator('.choice .held .plate').count() >= 1 or small and height < 700
    assert not cut('#map .state')
    # Skull, type and chance are whole in the smallest system, and so is every word.
    p.evaluate("()=>{const {R,M}=fleetGame,g=fleetGame.state,m=M.realm(g);let k=0;for(const i of M.open(m))if(m.cells[i].guard){if(k++%2){m.cells[i].kind='dock';m.cells[i].used=true;}else{m.cells[i].kind='elite';Object.assign(m.cells[i].guard,{kind:'elite',of:m.cells[i].guard.of%2});}}fleetGame.state=g;fleetGame.map()}"); p.wait_for_function("[...document.querySelectorAll('.hex.open .chance')].every(e=>e.textContent!=='…')", timeout=60000); shot('elite')
    out = p.evaluate("()=>[...document.querySelectorAll('.hex.open')].flatMap(h=>{const a=h.getBoundingClientRect();return [...h.querySelectorAll('.i,b')].map(e=>[e.className?.baseVal??e.className,e.textContent,e.getBoundingClientRect()]).filter(([c,t,b])=>b.top<a.top+a.height*.08||b.bottom>a.bottom-a.height*.08||b.left<a.left||b.right>a.right).map(([c,t])=>h.dataset.i+' '+t)})"); assert not out, (width, out)
    p.evaluate(setup); p.evaluate("()=>{fleetGame.M.realm(fleetGame.state);fleetGame.map()}"); p.wait_for_selector('.hex'); p.wait_for_timeout(900)
    for q in ('.hex.boss', '.hex.elite', '.hex.open.held'):
        if not p.locator(q).count(): continue
        p.locator(q).first.dispatch_event('click'); p.wait_for_timeout(500); shot('map'+q.replace('.', '-')); assert p.locator('.choice .threat p > b').count() == 1, q
        assert not cut('.choice .threat p'); assert p.evaluate("()=>{const a=document.querySelector('.choice .threat').getBoundingClientRect();return a.right<=innerWidth&&a.left>=0&&a.bottom<=innerHeight}"), (width, q)
    # What the damage costs in a battle.
    p.evaluate("()=>{const {R}=fleetGame,g=fleetGame.state;fleetGame.to('fight',1,2.4);R.auto(g);fleetGame.state=g}"); p.wait_for_timeout(1200); shot('board'); assert p.locator('.own .hp[data-hurt]').count() >= 1
    left = game("Math.round(100*(1-g.flag.hurt))"); full = p.evaluate("()=>{const e=document.querySelector('.own .seat[data-seat=flag] .hp');return [parseInt(e.textContent),getComputedStyle(e).getPropertyValue('--p').trim()]}"); assert full[1] == f'{left}%', full
    tap('#line', 600); p.wait_for_function("()=>/\\d%/.test(document.querySelector('.mendable em')?.textContent)", timeout=15000); shot('why'); tap('#sheet .x')
    # A dock mends all of them for nothing.
    if small and height > 600:
        # With many ships to mend the page is long, and a finger scrolls it.
        keep = p.evaluate("()=>{const g=fleetGame.state,was=JSON.stringify(g);for(let i=0;i<13;i++){const id=fleetGame.R.give(g,'cruiser',2);Object.assign(g.cards.find(c=>c.id===(id?.id??id)),{hurt:.5,fix:10});}return was}"); p.evaluate("fleetGame.to('dock')"); p.wait_for_timeout(700)
        far = p.context.new_cdp_session(p); long = "[...document.querySelectorAll('.visit .panel,.visit')].find(e=>e.scrollHeight>e.clientHeight+20)"; assert p.evaluate('!!'+long), 'the page is long'
        for k in range(9): far.send('Input.dispatchTouchEvent', {'type': 'touchMove' if k else 'touchStart', 'touchPoints': [{'x': width/2, 'y': height*.6-20*k, 'id': 1}]}); p.wait_for_timeout(16)
        far.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); p.wait_for_timeout(300); assert p.evaluate(long+'.scrollTop') > 60, 'the dock scrolls'
        p.evaluate("was=>{fleetGame.state=JSON.parse(was);fleetGame.home()}", keep); p.wait_for_timeout(300)
    p.evaluate("fleetGame.to('dock')"); p.wait_for_timeout(700); shot('dock'); seen('.visit .deals button'); assert p.locator('.visit .shelf .plate').count() == game('R.hurts(g).length'); tap('.visit .mendall', 900); assert game('R.hurts(g).length') == 0
    # A wreck, door by door, until it goes off. What was found stays.
    p.evaluate("()=>{fleetGame.to('wreck');window.was=Math.random;Math.random=()=>.3}"); p.wait_for_timeout(700); shot('wreck'); n = game('g.cards.length'); seen('.visit .search,.visit .next'); tap('.visit .search', 700); tap('.visit .search', 700); shot('wreck-found'); assert game('g.cards.length') == n+1; seen('.visit .next')
    p.evaluate("()=>{Math.random=()=>.99}"); tap('.visit .search', 700); shot('trap'); assert 'A trap' in p.locator('.visit h1').inner_text() and game('g.flag.hurt') == .2 and game('g.cards.length') == n+1 and p.locator('.visit .search').count() == 0
    p.evaluate("()=>{Math.random=was}"); tap('.visit .next', 700); assert p.locator('#result').is_hidden(); cx.close()


def admirals(width, height, b, errors):
    """A boss opens the next danger. Who leads the next fleet and at which danger is chosen before it begins, and can be read all the time."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e)))
    shot = lambda name: p.screenshot(path=f'review/fleet-admirals-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, ms=420): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q):
        for _ in range(20):
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(100)
        assert not out, (width, 'outside or covered', out)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)", q)
    ready = lambda: (p.wait_for_selector('#sheet.setup .over'), p.wait_for_timeout(750))
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # A new player begins at once, with the plain fleet, and nothing is said of dangers.
    assert p.locator('#sheet').is_hidden() and game('g.admiral===undefined&&g.danger===undefined') and p.locator('#go').is_visible()
    # The first boss brings an admiral, and the page after the battle says so. A danger takes a whole war.
    p.evaluate(JOURNEY, [6, 300, 9]); p.wait_for_timeout(400); assert p.evaluate("fleetGame.M.target(fleetGame.state).kind") == 'boss'
    for _ in range(4):
        p.evaluate("()=>{const g=fleetGame.state;for(const c of [g.flag,...g.cards])c.level=30;fleetGame.state=g;fleetGame.to('boss',0,.2)}"); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(1200)
        if p.locator('.unlocked').count(): break
    assert 'Danger' not in text('.unlocked') and 'Korr joins you' in text('.unlocked') and 'Nyx' not in text('.unlocked'); shot('unlocked'); seen('#result .ends button'); assert not cut('.unlocked span,.unlocked b')
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert game('g.records.beat.home') == 0 and not game('g.records.won'), 'it is saved'
    p.evaluate("()=>{const g=fleetGame.state;g.records.open=1;fleetGame.state=g}")
    # The next game is chosen: those who are locked say what it takes, and do not start.
    p.evaluate("()=>{const g=fleetGame.R.anew(fleetGame.state);fleetGame.state=g}"); p.wait_for_timeout(300); before = game('JSON.stringify(g.cards)')
    tap('#menu'); tap('#sheet .again', 0); ready(); shot('new'); seen('#sheet .go button'); assert text('.briefing:not([inert]) .motto').startswith('Home fleet') and p.locator('.captains .locked').count() == 1 and p.locator('.steps .locked').count() == 9
    top = lambda: p.evaluate("document.querySelector('.setup .steps').getBoundingClientRect().top+document.querySelector('.setup .pages').scrollTop"); at = top()
    for who, rule in (('deck', 'Flight deck'), ('iron', 'Iron wall'), ('shadow', 'Silent running'), ('home', 'No special rule')):
        tap(f'[data-who={who}]', 250); assert rule in text('.briefing:not([inert]) .law-card'), who; assert p.locator(f'[data-who={who}]').get_attribute('aria-pressed') == 'true'; assert not cut('.setup .briefing *,.setup .captains b,.setup .captains small'), cut('.setup .briefing *,.setup .captains b,.setup .captains small')
        assert abs(top()-at) < 1, (width, who, 'the danger stays where it is', top()-at); assert p.locator('#sheet .over').is_disabled() == (who == 'shadow'); assert ('Win the war' in text('.briefing:not([inert])')) == (who == 'shadow')
        assert p.evaluate("[...document.querySelectorAll('.briefing:not([inert]) .starters b')].reduce((n,e)=>n+ +e.textContent,0)") == 10
    for n in range(11):
        tap(f'[data-level="{n}"]', 200); assert p.locator('.perils .on').count() == n and p.locator('#sheet .over').is_disabled() == (n > 1), n
    shot('locked'); assert 'Win the war on Danger 9' in text('.setup .steps~.unlocks'); assert not cut('.perils small,.perils b')
    # Nothing has happened yet, and the way back keeps the fleet, also with a double tap.
    tap('#sheet .keep', 100); p.wait_for_timeout(700); assert game('JSON.stringify(g.cards)') == before and p.locator('#sheet').is_hidden() and p.evaluate("!document.querySelector('#yard').inert")
    tap('#menu'); p.locator('#sheet .again').scroll_into_view_if_needed(); p.wait_for_timeout(200); r = p.locator('#sheet .again').bounding_box(); x, y = r['x']+r['width']*.7, r['y']+r['height']/2
    repeat(p, small, x, y, 2, 120)
    ready(); assert p.locator('#sheet.setup').count() and game('JSON.stringify(g.cards)') == before, 'the second tap starts nothing'
    p.keyboard.press('Escape'); assert p.locator('#sheet').is_hidden()
    # A choice does not lift the wait before Start.
    p.evaluate("()=>{document.querySelector('#menu').click();document.querySelector('#sheet .again').click();document.querySelector('[data-who=deck]').click()}"); assert p.locator('#sheet .over').is_disabled(); p.wait_for_timeout(800); assert p.locator('#sheet .over').is_enabled(); p.keyboard.press('Escape')
    # Korr on Danger 1. The map and the menu go on telling it.
    tap('#menu'); tap('#sheet .again', 0); ready(); tap('[data-who=iron]'); tap('[data-level="1"]'); tap('#sheet .over', 900)
    assert p.locator('#sheet').is_hidden() and game("[g.admiral,g.danger,g.battle,g.doctrines.join(),g.records.beat.home].join()") == 'iron,1,0,iron,0' and p.locator('#go').is_visible(); shot('korr')
    assert p.evaluate("(({state:g,R})=>R.hand(g).filter(c=>c.kind==='battleship').every(c=>R.priceOf(g,c)===3))(fleetGame)")
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert game("[g.admiral,g.danger].join()") == 'iron,1'
    p.evaluate("()=>{const g=fleetGame.state;g.battle=g.best=3;g.danger=5;g.records.beat.home=4;g.records.won={home:4};g.seen.map=2;delete g.map;fleetGame.state=g;fleetGame.map()}"); p.wait_for_function("!document.querySelector('#map').inert"); p.wait_for_timeout(500); shot('map'); assert text('#map .peril').strip() == 'Danger 5'; seen('#map .peril,#map .menu,#map h2')
    assert p.evaluate("(()=>{const a=document.querySelector('.peril').getBoundingClientRect(),m=document.querySelector('#map .menu').getBoundingClientRect();return a.right<=m.left||a.top>=m.bottom})()")
    r = p.locator('#map .peril').bounding_box(); x, y = r['x']+r['width']/2, r['y']+r['height']/2
    for _ in range(4):
        t = monotonic()
        repeat(p, small, x, y, 2, 120)
        slow = monotonic()-t > .6; p.wait_for_timeout(500)
        # On a loaded machine they come too far apart to be one double tap.
        if not slow or p.locator('#sheet.orders').is_visible(): break
        p.wait_for_timeout(700)
    assert p.locator('#sheet.orders').is_visible(), 'a double tap leaves it open'; shot('orders'); assert 'Korr' in text('#sheet h2') and p.locator('#sheet .perils .on').count() == 5 and 'Iron wall' in text('#sheet .law-card'); tap('#sheet .x'); assert p.locator('#map').is_visible() and p.evaluate("!document.querySelector('#pages').inert")
    tap('#map .menu'); assert 'Admiral Korr' in text('#sheet .helm') and 'Danger 5' in text('#sheet .helm'); tap('#sheet .helm'); assert p.locator('#sheet.orders').count(); tap('#sheet .x', 600); assert p.locator('#sheet .helm').is_visible(); tap('#sheet .log'); assert p.locator('.honours li').count() == 4 and 'Danger 4' in text('.honours li') and p.locator('.honours .locked').count() == 0; p.locator('.honours').scroll_into_view_if_needed(); p.wait_for_timeout(300); shot('records'); assert not cut('.honours *')
    tap('#sheet .x')
    # A lost game leads to the same page, and back to what it said.
    p.evaluate("()=>{const g=fleetGame.state;fleetGame.R.end(g,5,'Nobody',50);fleetGame.state=g}"); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_selector('#result.over'); p.wait_for_timeout(900); assert 'Danger 5' in text('#result small')
    tap('#result .next', 0); ready(); assert p.locator('#sheet .go p').count() == 0 and p.locator('[data-who=iron]').get_attribute('aria-pressed') == 'true' and p.locator('#sheet .over').is_enabled(); shot('after')
    tap('#sheet .keep', 700); assert p.locator('#result.over').is_visible() and game('!!g.over'); tap('#result .next', 0); ready(); tap('[data-level="0"]'); tap('[data-who=deck]'); tap('#sheet .over', 900)
    assert game("[g.admiral,g.danger??0,!!g.over,g.battle].join()") == 'deck,0,false,0' and p.locator('#go').is_visible() and p.locator('#result').is_hidden() and p.evaluate("!document.querySelector('#yard').inert"); shot('wren')
    # And the first battle can be fought.
    battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); assert text('#result h1') == 'Victory'
    # Where nothing mends, Refit does not say that it does. The cards to choose from keep all their modules, and nothing lies over the buttons.
    p.evaluate("()=>{const {R}=fleetGame,g=fleetGame.state;g.gifts=null;g.records.beat={home:4};g.records.won={home:4};for(const c of g.cards)delete c.down;g.danger=2;g.battle=g.best=19;g.maps=2;delete g.map;const c=g.cards.find(c=>c.kind==='cruiser');c.hurt=.4;g.spent=true;fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(700)
    assert 'mend 10%' in text('#build .damage') and '20%' not in text('#build .damage')
    p.evaluate("()=>{const g=fleetGame.state;g.gifts={level:3,at:19,kind:'boss',won:19,picks:[[{kind:'battleship',level:3,mods:['shield','rail','armour']},{kind:'cruiser',level:3,mods:['ion','shield']}],['rail','ion']]};localStorage.setItem('armada-fleet-deck-1',JSON.stringify(g))}"); p.reload(); p.wait_for_selector('.gifts .three .card'); p.wait_for_timeout(900); shot('gifts')
    assert not p.evaluate("[...document.querySelectorAll('.three .card')].flatMap(c=>{const r=c.getBoundingClientRect();return [...c.querySelectorAll('.with')].filter(w=>{const q=w.getBoundingClientRect();return q.bottom>r.bottom+1||q.right>r.right+1||q.height<8}).map(w=>w.textContent)})"), 'a module is cut off'
    assert not p.evaluate("(()=>{const o=document.querySelector('.other').getBoundingClientRect(),b=[...document.querySelectorAll('.other button')].map(e=>e.getBoundingClientRect());return [...document.querySelectorAll('.ahead button,.ahead .vessel')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&b.some(q=>q.left<r.right&&q.right>r.left&&q.top<r.bottom-1&&q.bottom>r.top+1)}).length})()"), 'something lies over Take none'
    # A lost battle can still be seen again after a look at the next game.
    p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;fleetGame.state=g;fleetGame.to('fight',1,60)}"); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result.over .next:not([disabled])', timeout=60000); p.wait_for_timeout(700)
    tap('#result .next', 0); ready(); tap('#sheet .keep', 700); tap('#result .again', 900); assert p.evaluate('!!fleetGame.live') and p.locator('#result').is_hidden(); cx.close()


def finds(width, height, b, errors):
    """What the wars open: a boss gives a card at once, the Codex tells what is left to find, and the lights are chosen there."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    shot = lambda name: p.screenshot(path=f'review/fleet-finds-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, ms=500): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    cut = lambda q: p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).display!=='inline').map(e=>e.textContent)", q)
    p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # Nothing is found: the Hammer gives its plating, and it lies among the prizes.
    p.evaluate(JOURNEY, [6, 300, 9]); p.evaluate("()=>{const g=fleetGame.state;g.route=[0,2,4,5];for(const c of [g.flag,...g.cards])c.level=30;delete g.map;fleetGame.state=g;fleetGame.to('boss',0,.2)}")
    battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900)
    for _ in range(3):
        if p.locator('.unlocked').count(): break
        tap('#result .next', 900)
    assert 'Plating found' in text('.unlocked') and not cut('.unlocked b,.unlocked small'); shot('boss')
    assert game('g.records.felled.hammer') == 1 and game("g.gifts.picks.at(-1).filter(k=>k==='plating').length") == 1
    # The Codex counts, and says of each thing what it takes.
    p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;g.records.won={home:3};g.records.beat={home:3};fleetGame.state=g}"); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700)
    p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;delete g.map;fleetGame.state=g;document.querySelector('#menu').click()}"); p.wait_for_timeout(500); assert text('#sheet .guide em') == '4 of 20 found'; tap('#sheet .guide', 900)
    counts = [p.locator(q).count() for q in ('.codex .card.unfound', '.all-laws .unfound', '.trophies li', '.trophies .beaten', '.lamps .unfound')]; assert counts == [11, 12, 10, 1, 9], counts  # with the two modules and the two doctrines that the tech tree opens
    assert text('[data-hue=steel] small') == 'Regent' and 'undefined' not in p.locator('.codex').inner_text()
    assert not cut('.codex .name,.codex .rarity,.all-laws *,.trophies *,.lamps *,.honours *'), cut('.codex .name,.codex .rarity,.all-laws *,.trophies *,.lamps *,.honours *')
    assert not p.evaluate("[...document.querySelectorAll('div.unfound')].filter(e=>{const a=e.querySelector('em').getBoundingClientRect(),b=e.querySelector('.law-card').getBoundingClientRect(),c=e.querySelector('.bad').getBoundingClientRect();return a.bottom>b.bottom||a.top<c.bottom-1}).length")
    tap('.codex .card[data-kind=vortex]', 1200); assert text('.crown small') == 'Beat The Eclipse to find it' and p.locator('.does').count(); shot('locked'); tap('.crown .back', 700)
    # A light that is won is put on at once, and stays. One that is not says why.
    tap('[data-hue=gold]'); assert game('g.records.light') is None and 'Danger 10' in p.locator('#toast').text_content()
    tap('[data-hue=jade]', 800); assert game('g.records.light') == 'jade' and p.locator('[data-hue=jade]').get_attribute('aria-pressed') == 'true' and p.locator('[data-hue=jade]:focus').count(); shot('lights')
    lit = lambda: p.evaluate("getComputedStyle(document.querySelector('#fleet')).getPropertyValue('--me').trim()+fleetGame.R.me.light"); assert lit() == '#6fe6b4'*2, lit()
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700); assert lit() == '#6fe6b4'*2, lit()
    # All of it in a battle, and with Hold the line there is no way out of it.
    for law in ('hold', 'quarter'):
        p.evaluate("""law=>{const g=fleetGame.state,{R}=fleetGame;Object.assign(g,{battle:9,best:9,doctrines:[law],gifts:null});g.records.felled={hammer:1,eclipse:1,warden:1,leviathan:1,executioner:1,devourer:1};delete g.map;g.cards=[];let id=0;const c=(kind,level=6)=>{g.cards.push({id:++id,kind,level,modules:[]});return id;};
          const ship=(kind,...mods)=>{const n=c(kind);g.cards.at(-1).modules=mods.map(k=>c(k));return {id:n,modules:[...g.cards.find(x=>x.id===n).modules]};};
          g.front=[null,ship('battleship','shard','plating'),ship('carrier','plating','vortex'),null];g.back=[null,ship('cruiser','vortex'),null];g.wings=[ship('fighters'),ship('bombers')];g.uid=id;g.extra=40;g.hand=[...g.front,...g.back,...g.wings].filter(Boolean).map(s=>s.id);g.flag={level:6,modules:[]};delete g.kit;g.fight={};R.mend(g);delete g.fight;fleetGame.state=g;fleetGame.to('elite',0,4);
          // In open space: elsewhere the ship with the needles may come late, or fall before they fly.
          const s=fleetGame.state,x=s.map.cells[s.map.aim.to];for(const o of [x,x.guard]){delete o.ground;delete o.task;}fleetGame.state=s;}""", law)
        p.wait_for_timeout(500); shot(f'{law}-board'); battle(p); p.wait_for_function('fleetGame.theatre.t>13', timeout=60000); shot(law)
        assert p.locator('#flee').is_visible() == (law == 'quarter'), law
        fired = p.evaluate("[...new Set(fleetGame.live.record.events.filter(e=>!e.u.side).map(e=>e.kind))]"); assert 'vortex' in fired and 'shard' in fired, fired
        p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); assert 'NaN' not in text('#result') and 'undefined' not in text('#result')
        p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    cx.close()


def daily(width, height, part, b, errors):
    """The war of the day. begin: the same for two players, and each game waits while the other is played. end: a result to copy, and another try. days: the war is won, and what the next days bring."""
    small = min(width, height) < 700; DAY = '2026-12-29'
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); cx.grant_permissions(['clipboard-read', 'clipboard-write'])
    p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    shot = lambda name: p.screenshot(path=f'review/fleet-daily-{width}-{name}.png'); game = lambda js, p=p: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    kept = lambda key: p.evaluate('k=>JSON.parse(localStorage.getItem(k))', key); OWN, RUN = 'armada-fleet-deck-1', 'armada-fleet-daily-1'
    def tap(q, ms=750): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q):
        for _ in range(8): # the page may still be gliding in
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(250)
        p.screenshot(path=f'review/fleet-daily-{width}-hidden.png'); raise AssertionError((width, 'outside or covered', out))
    def cut(q): out = p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.outerHTML.slice(0,90))", q); assert not out, (width, 'cut', out)
    def back(day=DAY): p.clock.set_fixed_time(day+'T10:00:00Z'); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700)
    def outcome(): p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900)
    def menu():
        if p.locator('#map').is_visible(): p.evaluate('fleetGame.sail()'); p.wait_for_timeout(200)
        tap('#menu')
    p.clock.set_fixed_time(DAY+'T10:00:00Z'); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    # A war of the player's own, some way in, with its own lights and without sound.
    p.evaluate(JOURNEY, [6, 300, 9]); p.evaluate("()=>{const g=fleetGame.state;g.records.won={home:3};g.records.light='jade';g.sound=false;fleetGame.state=g;fleetGame.to('fight')}"); back()
    mine = lambda: {k: v for k, v in kept(OWN).items() if k not in ('away', 'news', 'seen')}
    was = mine(); assert not was['sound'] and was['battle'] == 6
    who = '[g.admiral,g.twists,g.route,g.hand.map(i=>R.card(g,i).kind),g.cards.map(c=>c.kind)]'
    if part == 'begin':
        # From the menu, and from the page of a new game.
        menu(); assert 'Daily run' in text('.menu .daily') and text('.menu .daily em') == 'New'; p.locator('.menu .daily').scroll_into_view_if_needed(); shot('menu'); seen('.menu .daily'); cut('.menu .line *')
        tap('.menu .again'); seen('.setup .daily,.setup .go button'); cut('.setup .daily *'); shot('new-game'); tap('.setup .daily')
        assert text('#daily-title') == 'Daily run' and 'Tuesday 29 December' in text('.setup .top span').replace(',', '') and p.locator('.perils li').count() == 2 and not p.locator('.copy').count()
        seen('.daily-sheet .go button,.daily-sheet .x'); cut('.daily-sheet *'); shot('sheet'); tap('.daily-sheet .start', 1200)
        assert game('g.daily') == DAY and game('g.battle') == 0 and game('g.records.light') == 'jade' and not game('g.sound') and mine() == was and kept(RUN)['on']
        first = game(who); shot('board')
        # Closed in the middle of the lesson, it goes on. The first battle is won.
        back(); assert game('g.daily') == DAY; battle(p); seed = game('g.fight.seed'); outcome(); shot('won')
        # Somebody else, somewhere else, who has nothing.
        cy = b.new_context(viewport={'width': 390, 'height': 844}, timezone_id='Pacific/Kiritimati'); q = cy.new_page(); q.clock.set_fixed_time(DAY+'T12:00:00Z'); q.goto(GAME); q.wait_for_function('window.fleetGame?.theatre', timeout=60000)
        q.click('#menu'); q.wait_for_timeout(700); q.click('.menu .daily'); q.wait_for_timeout(900); q.click('.daily-sheet .start'); q.wait_for_timeout(900)
        assert game(who, q) == first; q.evaluate("()=>{const g=fleetGame.state,s=g.cards.find(c=>c.kind==='cruiser'||c.kind==='destroyer');if(!g.front.some(Boolean))g.front[1]={id:s.id,modules:[]};fleetGame.state=g;fleetGame.attack()}"); q.wait_for_function('fleetGame.state.fight')
        assert game('g.fight.seed', q) == seed; cy.close()
        # Away to the player's own war and back again: each waits as it was left.
        back(); at = kept(RUN)['game']; p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;delete g.spent;for(const c of fleetGame.R.down(g))fleetGame.R.letGo(g,c);fleetGame.state=g;}"); at = game('g.battle')
        menu(); assert text('.menu .daily em') == 'Under way' and text('.menu h2') == 'Daily run, 29 Dec'; tap('.menu .own', 1200)
        assert not game('!!g.daily') and game('g.battle') == 6 and mine()['cards'] == was['cards'] and mine()['route'] == was['route'] and mine()['records'] == was['records'] and not kept(RUN)['on']; back(); assert not game('!!g.daily')
        menu(); tap('.menu .daily'); assert text('.daily-sheet .next') == 'Continue'; seen('.daily-sheet .go button'); shot('under-way'); tap('.daily-sheet .next', 1200); assert game('g.daily') == DAY and game('g.battle') == at
        # On the map it says which war this is.
        p.evaluate('fleetGame.map()'); p.wait_for_timeout(700); seen('#map .peril.today'); shot('map'); tap('#map .peril.today'); assert p.locator('.orders .perils li').count() == 2 and 'Daily run' in text('.orders h3'); cut('.orders *'); shot('orders'); tap('.orders .x')
        cx.close(); return
    if part == 'end':
        p.evaluate('document.querySelector("#menu").click()'); p.wait_for_timeout(750); tap('.menu .daily'); tap('.daily-sheet .start', 1200); first = game(who)
        # The flagship is lost: the result is kept, and can be copied.
        lose = """()=>{const g=fleetGame.state,{R}=fleetGame;g.gifts=null;delete g.spent;g.best=g.battle=9;g.maps=1;delete g.map;g.run={fights:9,wins:8,kills:30,score:{ion:300,cruiser:200}};fleetGame.state=g;fleetGame.to('fight',1,60)}"""
        p.evaluate(lose); battle(p); outcome(); p.wait_for_selector('.daily-end .copy'); assert text('#result h1') == 'Game over' and text('#result .next') == 'Continue'
        seen('.daily-end .copy,#result .ends .next'); cut('.daily-end,.daily-end *'); shot('over'); tap('.daily-end .copy', 300); assert text('.daily-end .copy') == 'Copied'; words = p.evaluate('navigator.clipboard.readText()'); shot('copied')
        assert words.startswith('Armada Fleet Daily 2026-12-29\n🟩🟥⬛⬛ Act 2, step 3 of 7\n') and '8 battles won, 1 boss beaten' in words and 'Key cards: ' in words and '/fleet/' in words, words
        log = game('g.records.history')
        assert len(log) == 1 and log[0]['daily'] == DAY and not log[0]['won']
        assert mine()['records'] == was['records'] and kept(RUN)['days'][DAY]['best']['best'] == 9
        # Where the clipboard is shut the words lie marked on the page.
        back(); p.evaluate("()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('no'))}"); tap('.daily-end .copy', 400); seen('.by-hand')
        assert p.evaluate("(()=>{const t=document.querySelector('.by-hand');return document.activeElement===t&&t.value.slice(t.selectionStart,t.selectionEnd)})()") == words; shot('by-hand')
        # Another try the same day. A poorer one does not take the place of the best.
        tap('#result .next'); assert 'Act 2, step 3' in text('.besttoday') and text('.daily-sheet .next') == 'Play again' and text('.daily-sheet .own') == 'Your own war'; seen('.daily-sheet .go button'); cut('.daily-sheet *'); shot('again')
        tap('.daily-sheet .next', 1200); assert game(who) == first and game('g.try') == 2
        p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;delete g.spent;g.battle=g.best=1;delete g.map;fleetGame.state=g;fleetGame.sail()}"); menu(); tap('.menu .daily'); tap('.restart'); assert 'ends here' in text('.daily-sheet .go') and text('.daily-sheet .next') == 'Start over'; seen('.daily-sheet .go button'); shot('sure')
        tap('.daily-sheet .keep'); assert text('.daily-sheet .next') == 'Continue'; tap('.restart'); tap('.daily-sheet .next', 1200); assert game('g.try') == 3 and game('g.battle') == 0 and kept(RUN)['days'][DAY]['best']['best'] == 9
        assert game('g.records.history') == log, 'a restart carries the finished attempt and adds nothing'
        cx.close(); return
    press = lambda: (p.evaluate("(document.querySelector('#build:not([hidden]) .menu')??document.querySelector('#menu')).click()"), p.wait_for_timeout(750))
    if part == 'broken':
        tap('#menu'); tap('.menu .daily'); tap('.daily-sheet .start', 1200)
        # A run that can not be shown is put aside, at the start and when it is taken up. The own war and the days stay.
        whole = p.evaluate(f"localStorage.getItem('{RUN}')")
        x = json.loads(whole); torn = {**x['game']['map']} if x['game'].get('map') else p.evaluate("()=>{const {R,M}=fleetGame,g=structuredClone(fleetGame.state);g.battle=g.best=1;delete g.map;return M.realm(g)}"); torn.pop('raids')
        for bad, on in (({'map': {'i': 0}}, True), ({'battle': 1, 'best': 1, 'map': torn, 'gifts': {'picks': [['armour', 'shield']], 'level': 1}}, True), ({'over': {}}, True), ({'map': {'i': 0}}, False)):
            x = json.loads(whole); x['game'].update(bad); x['on'] = on; x['days'][DAY]['best'] = None
            p.evaluate("([k,v])=>{localStorage.setItem(k,v);Storage.prototype.setItem=()=>{}}", [RUN, json.dumps(x)]); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(500)
            if not on: press(); tap('.menu .daily'); tap('.daily-sheet .next', 1500); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
            assert not game('!!g.daily') and game('g.battle') == 6 and kept(RUN)['game'] is None and DAY in kept(RUN)['days'], bad
        p.evaluate("([k,v])=>{localStorage.setItem(k,v);Storage.prototype.setItem=()=>{}}", [RUN, whole]); back(); assert game('g.daily') == DAY
        cx.close(); return
    if part == 'swap':
        lie = lambda: p.evaluate("[...document.querySelectorAll('#hand [data-id]')].map(b=>b.dataset.id)")
        # A module was just fitted on a ship of the player's own war, and can be taken off again.
        p.evaluate("()=>{const g=fleetGame.state,{R}=fleetGame;g.gifts=null;g.spent=true;g.scrap=50;g.order=null;const c=R.give(g,'shield',1),s=g.cards.find(c=>c.kind==='cruiser');R.remember(g);g.was.fit=true;R.fit(g,c.id,{id:s.id,modules:s.modules});fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(500)
        assert mine()['was']['fit']; press(); tap('.menu .daily'); tap('.daily-sheet .start', 1200); assert game('g.daily') == DAY
        # Begun again before the first battle it is still the first try, and there is no result to speak of.
        press(); tap('.menu .daily'); tap('.restart'); assert 'counts' not in text('.daily-sheet .go')
        p.keyboard.press('Enter'); assert p.evaluate("document.activeElement.matches('.restart')"), 'focus is lost'; tap('.restart'); tap('.daily-sheet .start', 1200); assert game('g.try') == 1
        # Six hours in the deck of the daily run take nothing from the other war.
        p.evaluate("()=>{const g=fleetGame.state;g.spent=true;fleetGame.state=g;fleetGame.build()}"); p.wait_for_timeout(500); p.clock.set_fixed_time(DAY+'T16:00:00Z')
        press(); tap('.menu .daily'); tap('.daily-sheet .own', 1200); assert not game('!!g.daily') and game('g.was?.fit') and game('g.scrap') > 50, (game('g.was'), game('g.scrap')); shot('refit-waited')
        # What was dealt anew in one war does not move the cards of the other.
        p.evaluate("()=>{const g=fleetGame.state,{R}=fleetGame;delete g.was;for(const k of ['destroyer','destroyer','medic','cruiser','bombers','fighters'])R.give(g,k,2);R.deal(g);g.redrawn=[];for(const r of ['front','back','wings'])g[r]=g[r].map(()=>null);g.map=null;delete g.map;fleetGame.state=g;fleetGame.sail()}"); p.wait_for_timeout(500); tap('#redraw')
        for _ in range(9):
            if not p.locator('#hand .roll').count(): break
            p.locator('#hand .roll').first.click(); p.wait_for_timeout(600)
        assert game('g.redrawn.length') > 2
        press(); tap('.menu .daily'); tap('.daily-sheet .next', 1200); there = lie(); assert len(there) > 2; back(); assert lie() == there
        # Past midnight the page shows the new day before anything begins.
        p.clock.set_fixed_time(DAY+'T23:59:58Z'); press(); tap('.menu .daily'); tap('.restart'); p.clock.set_fixed_time('2026-12-30T00:00:02Z')
        tap('.daily-sheet .start'); assert 'Wednesday 30 December' in text('.setup .top span').replace(',', '') and game('g.daily') == DAY; shot('midnight')
        # Where nothing can be kept, that is said.
        p.evaluate("()=>{const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='armada-fleet-daily-1')throw new DOMException('full','QuotaExceededError');return set.call(this,k,v);}}")
        tap('.daily-sheet .start', 500); assert game('g.daily') == '2026-12-30' and 'can not save' in text('#toast')
        press(); tap('.menu .own', 1200); assert not game('!!g.daily'); p.locator('#result .next').is_visible() and tap('#result .next'); press(); tap('.menu .daily'); tap('.daily-sheet .next', 500); assert game('g.daily') and 'can not save' in text('#toast')
        cx.close(); return
    # days: the war is won, in a third try.
    p.evaluate("()=>{const g=fleetGame.state,{R}=fleetGame;localStorage.setItem('armada-fleet-daily-1',JSON.stringify({v:1,on:false,game:null,days:{'2026-12-29':{tries:2,best:{won:false,best:9,maps:1,wins:8,kills:30,ship:'cruiser',module:'ion',try:1,admiral:'home',twists:[]}}}}))}"); back()
    p.evaluate('document.querySelector("#menu").click()'); p.wait_for_timeout(750); tap('.menu .daily'); tap('.daily-sheet .start', 1200); assert game('g.try') == 3
    p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;g.best=g.battle=27;g.maps=3;delete g.map;for(const c of [g.flag,...g.cards])c.level=60;fleetGame.R.deal(g);fleetGame.R.auto(g);fleetGame.state=g;fleetGame.to('boss',0,.05)}"); battle(p); outcome()
    assert text('#result h1') == 'The war is won' and not p.locator('.unlocked').count(), text('#result'); seen('.daily-end .copy,#result .ends .next'); cut('.daily-end *'); shot('triumph')
    tap('.daily-end .copy', 300); assert 'The war is won' in p.evaluate('navigator.clipboard.readText()') and 'Try 3' in p.evaluate('navigator.clipboard.readText()')
    assert mine()['records'] == was['records'] and kept(RUN)['days'][DAY]['best']['won']
    # The next day there is another one, and the records know of both.
    back('2026-12-30'); tap('#result .next'); assert '30 December' in text('.daily-sheet .top span') and not p.locator('.besttoday').count(); tap('.daily-sheet .start', 1200); assert game('g.daily') == '2026-12-30' and game('g.try') == 1
    p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;delete g.spent;g.battle=g.best=1;delete g.map;fleetGame.state=g;fleetGame.sail()}"); back('2026-12-31'); assert game('g.daily') == '2026-12-30', 'a run may be finished the day after'
    menu(); tap('.menu .daily'); assert 'ends here' in text('.daily-sheet .go') and '31 December' in text('.daily-sheet .top span'); shot('day-after'); tap('.daily-sheet .own', 1200); shot('own-waited')
    # The systems of the player's own war have paid while it waited.
    assert text('#result h1') == 'Welcome back'; tap('#result .next', 900); menu(); tap('.menu .daily')
    assert text('.daily-sheet .resume') == 'Finish 30 Dec'; tap('.daily-sheet .keep,.daily-sheet .x'); menu(); tap('.menu .log'); assert text('[data-daily] dd') == '1'; p.locator('[data-daily]').scroll_into_view_if_needed(); cut('[data-daily] *'); shot('records'); tap('.records .x')
    assert mine()['cards'] == was['cards'] and mine()['records'] == was['records']


def erase(width, height, b, errors):
    """Reset all in the menu: it shows what goes, asks once more, and then the game is as on a device that never had it. Nothing else at the address is touched."""
    small = min(width, height) < 700; ours = ['armada-fleet-before-1', 'armada-fleet-daily-1', 'armada-fleet-daily-1-broken', 'armada-fleet-deck-1', 'armada-fleet-deck-1-broken']; others = {'armada-fleet-1': '{"v":1,"fleet":"of the first version"}', 'armada-look': 'classic', 'wreckage': '{"n":3}'}
    def device(first={}):
        cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        # What lies there before the game is opened for the first time.
        p.route('**/blank', lambda r: r.fulfill(content_type='text/html', body='<p>')); p.goto(URL+'blank'); p.evaluate('l=>{for(const [k,v] of Object.entries(l))localStorage.setItem(k,v)}', first); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700); return p
    # A device that never had the game, but the same other things, and nothing of the first version to be told of.
    new = device({k: v for k, v in others.items() if k != 'armada-fleet-1'}); shelf = lambda p: p.evaluate('()=>Object.fromEntries(Object.entries(localStorage))')
    # The war and the cards are drawn by lot, so what is compared is all that is not.
    plain = """()=>{const g=fleetGame.state,r=structuredClone(g.records);r.shapes=r.shapes?.length;return JSON.stringify({battle:g.battle,best:g.best,scrap:g.scrap,xp:g.xp,cards:g.cards.map(c=>c.kind+c.level).sort(),seen:g.seen,records:r,doctrines:g.doctrines,sound:g.sound,music:g.music,view:g.view,admiral:g.admiral,danger:g.danger,daily:g.daily,over:g.over,bought:g.bought,order:g.order,
      sheet:document.querySelector('#sheet').hidden?'':document.querySelector('#sheet').innerText,keys:Object.keys(localStorage).sort()})}"""
    first = json.loads(new.evaluate(plain)); assert not first['sheet'] and not first['seen'], first; first['seen'] = {'old': True}; first['keys'] = sorted(first['keys']+['armada-fleet-1']); new.context.close()
    p = device(others); shot = lambda name: p.screenshot(path=f'review/fleet-erase-{width}-{name}.png'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, ms=750): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q): out = p.evaluate(HIDDEN, q); assert not out, (width, 'outside or covered', out)
    def cut(q): out = p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1&&!e.matches('.sr')&&getComputedStyle(e).display!=='inline').map(e=>e.outerHTML.slice(0,90))", q); assert not out, (width, 'cut', out)
    # Whoever has the first version is told so once, and all of it is on the screen.
    assert 'Your old fleet is safe' in text('#sheet'); seen('#sheet h2,#sheet .x,#sheet .acts>*'); cut('#sheet *'); shot('old')
    # The browser of an installed app can take the page for 56 px higher than what is seen: nothing of the game lies below that.
    if small:
        size = p.context.new_cdp_session(p); size.send('Emulation.setSmallViewportHeightDifferenceOverride', {'difference': 56}); p.wait_for_timeout(300)
        low = p.evaluate("()=>['#fleet','#sheet .acts','#sheet .panel','#go','#toast'].map(q=>[q,document.querySelector(q).getBoundingClientRect().bottom])"); assert all(y <= height-56+1 for _, y in low), (width, 'below the screen', low)
        size.send('Emulation.setSmallViewportHeightDifferenceOverride', {'difference': 0}); size.detach(); p.wait_for_timeout(200)
    tap('#sheet .next')
    # A player with a war, a tree, a rank, a daily run and what a restore and a broken save left behind.
    p.evaluate("""()=>{const g=fleetGame.state;g.battle=g.best=9;g.xp=2400;g.scrap=75;g.sound=false;g.records={...g.records,fights:21,wins:16,games:2,run:3,kills:60,tree:{v:2,cores:31,own:{'pack.G':1},lit:{}}};delete g.map;fleetGame.state=g;fleetGame.sail();for(const k of ['armada-fleet-deck-1-broken','armada-fleet-daily-1-broken'])localStorage.setItem(k,'{');localStorage.setItem('armada-fleet-before-1',JSON.stringify({v:1,at:1,campaign:localStorage['armada-fleet-deck-1'],daily:null}))}""")
    def menu():
        if p.locator('#map').is_visible(): p.evaluate('fleetGame.sail()'); p.wait_for_timeout(200)
        p.evaluate("(document.querySelector('#build:not([hidden]) .menu')??document.querySelector('#menu')).click()"); p.wait_for_timeout(750)
    menu(); tap('.menu .daily'); tap('.daily-sheet .start', 1200); assert p.evaluate('fleetGame.state.daily'); keep = lambda: {k: (json.loads(v)['records'], json.loads(v)['cards']) if k == 'armada-fleet-deck-1' else (json.loads(v)['days'], json.loads(v)['game']['cards']) if k == 'armada-fleet-daily-1' else v for k, v in shelf(p).items()}
    had = keep(); assert sorted(had) == sorted(ours+list(others)), sorted(had)
    def untouched(why): assert keep() == had, (width, why, sorted(shelf(p)))
    # The line in the menu, and what the page says goes: the player's own war, also from the daily run.
    menu(); p.locator('.menu .erase').scroll_into_view_if_needed(); shot('menu'); seen('.menu .erase'); cut('.menu .line *'); tap('.menu .erase'); shot('what'); cut('#sheet *')
    said = text('.losing table'); assert all(x in said for x in ('16 of 21', '1 of 104', '31', '1 open', 'Act 2')), said; assert text('#sheet h2') == 'Reset all?' and 'just installed' in text('.losing'); p.locator('.losing .acts').scroll_into_view_if_needed(); seen('.losing .acts button'); untouched('the first page')
    # No, in every way there is.
    tap('#sheet .keep'); assert p.locator('.menu .erase').count(); untouched('Cancel'); tap('.menu .erase'); tap('#sheet .over'); assert text('#sheet h2') == 'Delete everything?' and 'can not be undone' in text('#sheet'); shot('sure'); seen('#sheet .acts button'); cut('#sheet *'); untouched('the first yes')
    tap('#sheet .keep'); assert p.locator('.menu .erase').count(); untouched('Keep my game'); tap('.menu .erase'); tap('#sheet .over'); tap('#sheet .x'); assert p.locator('.menu .erase').count(); tap('.menu .erase'); tap('#sheet .over'); p.keyboard.press('Escape'); p.wait_for_timeout(300); assert p.locator('#sheet').is_hidden(); untouched('Escape')
    # Four taps in a row, straight after each other, are one yes, and Enter on the button that has the keyboard is a no.
    menu(); tap('.menu .erase'); p.locator('#sheet .over').scroll_into_view_if_needed(); r = p.locator('#sheet .over').bounding_box(); at = r['x']+r['width']/2, r['y']+r['height']/2; cdp = p.context.new_cdp_session(p)
    for n in range(1, 5):
        if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': at[0], 'y': at[1]}]}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:
            for kind in ('mousePressed', 'mouseReleased'): cdp.send('Input.dispatchMouseEvent', {'type': kind, 'x': at[0], 'y': at[1], 'button': 'left', 'buttons': 1 if kind == 'mousePressed' else 0, 'clickCount': n})
    p.wait_for_timeout(200); assert p.locator('#sheet h2').inner_text() == 'Delete everything?'; untouched('a double tap')
    assert p.evaluate("document.activeElement.className") == 'keep'; p.wait_for_timeout(600); p.keyboard.press('Enter'); p.wait_for_timeout(700); assert p.locator('.menu .erase').count(); untouched('Enter')
    # However slowly one taps the same spot again: there it says no in the second step.
    tap('.menu .erase'); p.locator('#sheet .over').scroll_into_view_if_needed(); r = p.locator('#sheet .over').bounding_box(); spot = r['x']+r['width']/2, r['y']+r['height']/2; press = p.touchscreen.tap if small else p.mouse.click; press(*spot); p.wait_for_timeout(1000); assert text('#sheet h2') == 'Delete everything?'
    lies = p.locator('#sheet .over').bounding_box(); assert lies['x']+lies['width'] < spot[0], (width, 'the second yes lies under the first', lies, spot); press(*spot); p.wait_for_timeout(750); assert p.locator('.menu .erase').count(), text('#sheet'); untouched('the same spot twice')
    # A browser that stops half-way: it is said, and both games are there. Only what the restore replaced is gone.
    tap('.menu .erase'); assert 'the game your last restore replaced' in text('.losing'); tap('#sheet .over'); p.evaluate("()=>{const real=window.real=Storage.prototype.removeItem;Storage.prototype.removeItem=function(k){if(k==='armada-fleet-daily-1')throw new Error('no');return real.call(this,k)}}"); had.pop('armada-fleet-before-1'); tap('#sheet .acts .over'); assert 'Your game is still here' in text('.erase-no'); shot('refused'); p.evaluate("()=>{Storage.prototype.removeItem=real}"); untouched('refused')
    # Yes and yes.
    with p.expect_navigation(): tap('#sheet .acts .over', 0)
    p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(900); shot('new'); now = json.loads(p.evaluate(plain)); assert now == first, (width, now, first)
    left = shelf(p); assert {k: left.get(k) for k in others} == others and not [k for k in left if k in ours and k != 'armada-fleet-deck-1' and k != 'armada-fleet-daily-1'], sorted(left)
    # And it is a game: it saves, and is there again.
    assert 'first ship' in text('#coach'); seen('#go'); p.evaluate("()=>{const g=fleetGame.state;g.scrap=12;fleetGame.state=g}"); p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.evaluate('[fleetGame.state.scrap,fleetGame.state.battle,fleetGame.state.records.fights??0]') == [12, 0, 0]; p.context.close()


def backup(width, height, b, errors):
    """Save backup in Records: everything goes out of one browser as a file and as text, into another one, and back again. What is damaged changes nothing."""
    small = min(width, height) < 700; DAY = '2026-12-29'; OWN, RUN, V1, OLD = 'armada-fleet-deck-1', 'armada-fleet-daily-1', 'armada-fleet-1', '{"v":1,"fleet":"of the first version"}'
    def device(zone=None):
        cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, accept_downloads=True, **({'timezone_id': zone} if zone else {})); cx.grant_permissions(['clipboard-read', 'clipboard-write'])
        p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        # Restore lies where Attack is on the page that follows. A second tap sent from here can not be timed across the two pages (and one
        # sent to a page that is going never comes back), so Attack is pressed by the page itself, the moment it settles after a restore.
        p.add_init_script("""new MutationObserver((l,o)=>{const f=document.querySelector('#fleet.settling'),go=document.querySelector('#go');if(!f||!go)return;o.disconnect();
          window.early=[go.getAttribute('aria-disabled'),!!JSON.parse(localStorage.getItem('armada-fleet-before-1')??'{}').fresh];go.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));go.click();}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});""")
        p.clock.set_fixed_time(DAY+'T10:00:00Z'); p.goto(GAME); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
        # The saved game of the first version lies beside the two, and nobody touches it.
        p.evaluate('([k,v])=>localStorage.setItem(k,v)', [V1, OLD]); return p
    p = device(); loads = []; gaps = []; SLOT = 'armada-fleet-before-1'
    def use(page):
        nonlocal p; p = page
    shot = lambda name: p.screenshot(path=f'review/fleet-backup-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    kept = lambda key: p.evaluate('k=>localStorage.getItem(k)', key); own = lambda: {k: v for k, v in json.loads(kept(OWN)).items() if k not in ('away', 'news', 'seen')}
    def tap(q, ms=750): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def seen(q):
        for _ in range(8): # the page may still be gliding in
            out = p.evaluate(HIDDEN, q)
            if not out: return
            p.wait_for_timeout(250)
        shot('hidden'); raise AssertionError((width, 'outside or covered', out))
    def cut(q): out = p.evaluate("q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1&&!e.matches('textarea,.sr')&&getComputedStyle(e).display!=='inline').map(e=>e.outerHTML.slice(0,90))", q); assert not out, (width, 'cut', out)
    def back(): p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(700)
    def twice(q, wait=750):
        """Two taps in the same place, straight after each other. How far apart the page saw them is kept (gaps): on a busy machine they can come half a second apart, and then they are two wishes."""
        e = p.locator(q).first; e.scroll_into_view_if_needed(); r = e.bounding_box(); at = r['x']+r['width']/2, r['y']+r['height']/2
        assert e.evaluate('(b,xy)=>b.contains(document.elementFromPoint(...xy))', at), (width, q)
        p.evaluate("()=>{window.downs=[];window.downed??=(addEventListener('pointerdown',e=>downs.push(e.timeStamp),true),1)}")
        cdp = p.context.new_cdp_session(p); gap = None
        try:
            for n in (1, 2):
                if small: cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': at[0], 'y': at[1]}]}); cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
                else:
                    for kind in ('mousePressed', 'mouseReleased'): cdp.send('Input.dispatchMouseEvent', {'type': kind, 'x': at[0], 'y': at[1], 'button': 'left', 'buttons': 1 if kind == 'mousePressed' else 0, 'clickCount': n})
            gap = p.evaluate('downs.length>1?Math.round(downs.at(-1)-downs[0]):null')
        except Exception: pass # the page it was sent to is gone, as after Restore
        gaps.append(gap)
        try: cdp.detach()
        except Exception: pass
        p.wait_for_timeout(wait); return gap is not None and gap < 300
    def calm():
        """The section as it is before anything is asked of it, for another try."""
        p.wait_for_timeout(800)
        if p.locator('.backup-ask').count(): p.locator('.save-no').focus(); p.keyboard.press('Escape'); p.wait_for_timeout(300)
        if p.locator('.backup-in').is_visible(): tap('.save-in')
        assert p.locator('.backup-in').is_hidden() and not p.locator('.backup-ask').count(); p.wait_for_timeout(700)
    def close(q, ready=lambda: None):
        """A double tap that the page saw as one: tried again while the machine pulls the two apart."""
        for _ in range(5):
            ready()
            if twice(q): return
            calm()
        raise AssertionError((width, q, 'the machine is too busy for a double tap', gaps))
    def records():
        if p.locator('#map').is_visible(): p.evaluate('fleetGame.sail()'); p.wait_for_timeout(200)
        p.evaluate("(document.querySelector('#build:not([hidden]) .menu')??document.querySelector('#menu')).click()"); p.wait_for_timeout(750); tap('#sheet .log'); p.wait_for_selector('.records .backup')
        p.locator('#sheet .panel').evaluate('e=>Promise.all(e.getAnimations().map(a=>a.finished))'); p.locator('.records .backup').scroll_into_view_if_needed(); p.wait_for_timeout(250)
    alert = lambda: text('.backup-no') if p.locator('.backup-no:not([hidden])').count() else ''
    def offer(words, by='text'):
        """A backup is handed over, as a file or as text."""
        if p.locator('.backup-in').is_hidden(): tap('.save-in')
        if by == 'file':
            path = Path(f'review/fleet-backup-{width}-in.json'); path.write_text(words)
            with p.expect_file_chooser() as fc: tap('.save-file', 100)
            fc.value.set_files(str(path)); p.wait_for_timeout(700)
        elif by == 'paste':
            # Pasted whole, it is read without another press.
            p.evaluate('t=>navigator.clipboard.writeText(t)', words); p.locator('.save-text').focus(); p.keyboard.press('Control+V'); p.wait_for_timeout(700)
        else: p.locator('.save-text').fill(words); p.wait_for_timeout(700); assert p.locator('.save-read').is_enabled(); tap('.save-read')
    table = lambda: p.locator('.backup-ask tbody tr').evaluate_all("l=>l.map(r=>[...r.children].map(c=>c.textContent))")
    WAR, AWAY, RUNNING = 'Your war is under way. End it first: New game, in the menu.', 'Your own war is under way. Go back to it and end it first: New game, in the menu.', 'A daily run is under way. Finish it or start it over first: Daily run, in the menu.'
    EARLIER = 'A daily run of an earlier day is under way. Finish it, or start today’s, first: Daily run, in the menu.'
    menu = lambda: (p.evaluate("(document.querySelector('#build:not([hidden]) .menu')??document.querySelector('#menu')).click()"), p.wait_for_timeout(750))
    def is_held(why):
        """No backup is read in the middle of a war (Tobias, 30 December 2026): Import save says how the war is ended, and nothing opens."""
        assert p.locator('.save-in').get_attribute('aria-disabled') == 'true' and not alert(), (width, 'Import save is not held', why)
        # A screen reader is told why before anything is pressed.
        assert p.locator('.save-in').get_attribute('aria-describedby') == 'backup-held' and p.locator('#backup-held').text_content() == why, (width, p.locator('#backup-held').text_content())
        e = p.locator('.save-in'); e.scroll_into_view_if_needed(); (e.tap if small else e.click)(force=True); p.wait_for_timeout(300) # held is not gone: a finger still gets its answer
        assert alert() == why and p.locator('.backup-in').is_hidden() and p.locator('.save-in').get_attribute('aria-expanded') == 'false' and not p.locator('.backup-ask').count(), (width, alert())
        assert p.locator('.backup-no').get_attribute('role') == 'alert'; seen('.backup-no,.save-in'); cut('.backup-no')
    def new_game():
        """The war under way is ended as the message says: New game, in the menu."""
        if p.locator('#sheet.records').count(): tap('.records .x')
        if p.locator('#map').is_visible(): p.evaluate('fleetGame.sail()'); p.wait_for_timeout(200)
        menu(); tap('.menu .again'); p.wait_for_selector('#sheet.setup .over:not([disabled])'); assert 'The fleet you have now is lost. Your records stay.' in text('#sheet.setup .go'); p.wait_for_timeout(800); tap('#sheet.setup .over', 1500)
        p.wait_for_function('fleetGame.state.battle===0&&!fleetGame.state.over&&!document.querySelector("#sheet.setup")'); p.wait_for_timeout(800)
    # ---- the first device: a career in the player's own war, and two days of daily runs ----
    p.evaluate(JOURNEY, [9, 1200, 3])
    p.evaluate("""()=>{const g=fleetGame.state;Object.assign(g.records,{fights:31,wins:24,kills:80,games:3,far:16,won:{home:3},beat:{home:3},felled:{hammer:2,eclipse:1},light:'jade',tree:{cores:37,at:{pack:3,wall:2}},someday:{kept:[1,2],word:'yes'}});fleetGame.state=g;fleetGame.to('fight')}""")
    best = lambda won, at: {'won': won, 'best': at, 'maps': at//7, 'wins': at+1, 'kills': 3*at, 'ship': 'cruiser', 'module': 'rail', 'try': 1, 'admiral': 'home', 'twists': []}
    p.evaluate('([k,v])=>localStorage.setItem(k,v)', [RUN, json.dumps({'v': 1, 'on': False, 'game': None, 'days': {'2026-12-27': {'tries': 2, 'best': best(False, 9)}, '2026-12-28': {'tries': 1, 'best': best(True, 27)}}})]); back()
    was, days = own(), kept(RUN); rank = p.evaluate("getComputedStyle(document.querySelector('#fleet')).getPropertyValue('--me')")
    assert was['battle'] == 9 and was['records']['tree'] == {'v': 2, 'cores': 37, 'own': {'pack.G': 1, 'pack.B': 1, 'pack.D': 1, 'wall.G': 1, 'wall.B': 1}, 'lit': {}} and was['records']['someday'] == {'kept': [1, 2], 'word': 'yes'} and rank.strip() == '#6fe6b4', (was['records'], rank)
    records(); rank = text('.records .ladder li[aria-current=step] b')
    # It is the last thing in the records, whole and within reach.
    assert p.evaluate("document.querySelector('.records .pages').lastElementChild.matches('.backup')") and text('.backup h3') == 'Save backup'
    assert [text(q) for q in ('.save-out', '.save-copy', '.save-in')] == ['Export save', 'Copy save', 'Import save'] and p.locator('.backup-in').is_hidden() and not alert()
    seen('.backup h3,.backup .backup-say,.save-out,.save-copy,.save-in'); cut('.backup,.backup *'); shot('section')
    assert not p.locator('.save-undo').count() and not kept(SLOT), 'nothing was restored here yet'
    sizes = p.locator('.backup-acts button').evaluate_all('l=>l.map(b=>{const r=b.getBoundingClientRect();return [r.width,r.height]})'); assert all(w >= 90 and h >= 44 for w, h in sizes), (width, sizes)
    # ---- out: a file named after the day, with both saved games as they are ----
    p.on('download', lambda d: loads.append(d))
    with p.expect_download() as d: tap('.save-out', 300)
    assert d.value.suggested_filename == f'armada-fleet-backup-{DAY}.json' and 'Downloading armada-fleet-backup-' in text('#toast')
    file1 = Path(d.value.path()).read_text(); one = json.loads(file1)
    assert list(one) == ['format', 'v', 'exportedAt', 'campaign', 'daily'] and one['format'] == 'armada-fleet-backup' and one['v'] == 1 and one['exportedAt'] == DAY+'T10:00:00.000Z', list(one)
    assert one['campaign'] == json.loads(kept(OWN)) and one['daily'] == json.loads(kept(RUN)) and own() == was and kept(RUN) == days and kept(V1) == OLD
    # Two taps are one file.
    def mark(): nonlocal n; p.wait_for_timeout(800); n = len(loads)
    n = 0; close('.save-out', mark); assert len(loads) == n+1, (width, 'downloads', len(loads)-n, gaps)
    # As text: the same, on the clipboard.
    p.wait_for_timeout(800); tap('.save-copy', 300); assert text('.save-copy') == 'Copied' and 'Copied' in text('#toast'); assert json.loads(p.evaluate('navigator.clipboard.readText()')) == one; shot('copied')
    # Where the clipboard is shut the text lies marked on the page.
    p.wait_for_timeout(2400); assert text('.save-copy') == 'Copy save'
    p.evaluate("()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('no'))}"); tap('.save-copy', 400); seen('.backup>.by-hand')
    assert p.evaluate("(()=>{const t=document.querySelector('.backup>.by-hand');return document.activeElement===t&&t.readOnly&&t.value.slice(t.selectionStart,t.selectionEnd)})()") == file1; shot('by-hand')
    # ---- the keyboard: Tab through the buttons, arrows between them, and the text keeps its own keys ----
    p.locator('.records .x').focus(); order = []
    for _ in range(6): p.keyboard.press('Tab'); order.append(p.evaluate("document.activeElement.className.split(' ').find(c=>/^(pages|save-|by-hand|back|x$)/.test(c))"))
    assert order == ['pages', 'save-out', 'save-copy', 'save-in', 'by-hand', 'back'], order
    p.locator('.save-out').focus(); seen('.save-out'); steps = []
    for k in ('ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft'): p.keyboard.press(k); steps.append(p.evaluate('document.activeElement.classList[0]'))
    assert steps == ['save-copy', 'save-in', 'save-out', 'save-in'], steps
    # ---- no backup is read in the middle of a war: with the keys as with a finger ----
    p.keyboard.press('Enter'); p.wait_for_timeout(300); assert alert() == WAR and p.locator('.backup-in').is_hidden() and p.locator('.save-in:focus').count() and p.locator('.save-in').get_attribute('aria-disabled') == 'true', (width, alert())
    shot('held'); tap('.save-copy', 300); is_held(WAR)
    # ---- the daily run is the game that is played: that comes along too, beside the war that is under way ----
    tap('.records .back'); tap('.menu .daily'); tap('.daily-sheet .start', 1200); assert game('g.daily') == DAY and json.loads(kept(RUN))['on']
    records(); tap('.save-copy', 300); text2 = p.evaluate('navigator.clipboard.readText()'); two = json.loads(text2)
    assert two['daily']['on'] and two['daily']['game']['daily'] == DAY and len(two['daily']['days']) == 3 and {k: v for k, v in two['campaign'].items() if k not in ('away', 'news', 'seen')} == was
    # The player's own war holds from here as well, and the words say where it is.
    is_held(AWAY); shot('held-away'); tap('.records .x'); menu(); tap('.menu .own', 1200); assert not game('!!g.daily') and game('g.battle') == 9
    # Ended as it says, the records stay and so does everything else that is kept. From here on this device is between two wars.
    new_game(); here = own(); assert here['battle'] == 0 and here['records']['games'] == was['records']['games']+1 and here['records']['tree'] == was['records']['tree'] and kept(V1) == OLD, here['records']
    records(); assert p.locator('.save-in').get_attribute('aria-disabled') is None and not p.locator('#backup-held').count()
    # The text that could not be copied lies marked above the rows that open: both have room.
    p.evaluate("()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('no'))}"); tap('.save-copy', 400); seen('.backup>.by-hand'); p.locator('.save-in').focus()
    p.keyboard.press('Enter'); p.wait_for_timeout(300); assert p.locator('.save-file:focus').count() and p.locator('.save-in').get_attribute('aria-expanded') == 'true' and p.locator('.save-read').is_disabled()
    seen('.save-file,.save-text,.save-read'); cut('.backup,.backup *:not(textarea)'); shot('import')
    p.keyboard.press('Tab'); assert p.locator('.save-text:focus').count(); p.keyboard.type('ab c'); p.wait_for_timeout(250); y = p.locator('.records .pages').evaluate('e=>e.scrollTop')
    # Home in the records goes to the top of the page. In the text it goes to the start of the line, and the page only follows the caret.
    # (Not PageUp: in a text that has nothing to scroll the browser itself turns the page, when it gets the time to.)
    for k in ('ArrowUp', 'Home'): p.keyboard.press(k)
    assert y < 100 or p.locator('.records .pages').evaluate('e=>e.scrollTop') > y-100, (width, 'the page took the keys of the text', y, p.locator('.records .pages').evaluate('e=>e.scrollTop'))
    for k in ('ArrowDown', 'End', 'ArrowLeft'): p.keyboard.press(k)
    p.keyboard.type('!'); assert p.locator('.save-text').input_value() == 'ab !c' and p.locator('#sheet.records').count(), (width, p.locator('.save-text').input_value())
    p.keyboard.press('Tab'); assert p.locator('.save-read:focus').count(); p.keyboard.press('Shift+Tab'); p.keyboard.press('Shift+Tab'); assert p.locator('.save-file:focus').count()
    p.keyboard.press('Escape'); assert p.locator('.menu .log:focus').count(); p.keyboard.press('Escape'); assert p.locator('#menu:focus').count(); p.wait_for_timeout(700)
    # ---- in: what is damaged, or something else, is refused in plain words and nothing is written ----
    records(); choosers = []; p.on('filechooser', lambda c: choosers.append(c)); here, beside = own(), kept(RUN) # the new war as it lies there once its first hand is dealt, and the run beside it
    close('.save-in'); assert p.locator('.backup-in').is_visible() and not choosers, (width, 'a double tap went on to the file', len(choosers))
    def spoilt(f): x = json.loads(file1); f(x); return json.dumps(x)
    def put(x, path, v):
        for k in path[:-1]: x = x[k]
        x[path[-1]] = v
    for words, why, by in ((file1[:len(file1)//2], 'This can not be read. The backup may be cut off or changed.', 'file'), ('{"nonsense":1}', 'This is not an Armada Fleet backup.', 'text'),
                           (kept(OWN), 'This is not an Armada Fleet backup.', 'file'), (spoilt(lambda x: put(x, ['v'], 2)), 'This backup is from a newer version of the game. Update the game, then try again.', 'text'),
                           (spoilt(lambda x: put(x, ['campaign', 'over'], {'by': '<img src=x onerror=alert(1)>'})), 'This backup has been changed by hand and can not be used.', 'file'),
                           (spoilt(lambda x: put(x, ['campaign', 'cards'], 'none')), 'The saved game in this backup is damaged.', 'text'),
                           # It looks like a saved game but could never be opened: the map has no systems, or the cards no counter.
                           (spoilt(lambda x: x['campaign']['map'].pop('cells')), 'The saved game in this backup is damaged.', 'file'), (spoilt(lambda x: x['campaign'].pop('uid')), 'The saved game in this backup is damaged.', 'text'),
                           (spoilt(lambda x: x['daily']['days']['2026-12-28']['best'].pop('try')), 'The daily runs in this backup are damaged.', 'text'), (spoilt(lambda x: put(x, ['daily', 'days', 'some day'], {'tries': 1})), 'The daily runs in this backup are damaged.', 'file')):
        offer(words, by); assert alert() == why+' Your game is untouched.', (width, by, alert()); assert not p.locator('.backup-ask').count() and own() == here and kept(RUN) == beside and kept(V1) == OLD
    assert p.locator('.backup-no').get_attribute('role') == 'alert'; seen('.backup-no'); cut('.backup-no'); shot('refused')
    # The next press takes the words away.
    p.locator('.save-text').fill(''); assert p.locator('.save-read').is_disabled(); tap('.save-in'); assert not alert() and p.locator('.backup-in').is_hidden()
    first = p
    # ---- another device, a day ahead by its own clock, where nothing has been played ----
    use(device('Pacific/Kiritimati')); assert game('g.battle') == 0 and not kept(RUN); new = own()
    records(); offer(file1, 'file')
    # Nothing is written before the player has seen what it holds beside what is here.
    assert text('.backup-ask h4') == 'Restore this backup?' and text('.backup-when') == 'Saved 30 Dec 2026, 00:00' and 'replaces the game in this browser' in text('.backup-warn')
    assert table() == [['Games', '4', '0'], ['Battles won', '24 of 31', '0 of 0'], ['Rank', rank, 'Ensign'], ['Codex', '5 of 20', '0 of 20'], ['Tech tree', '5 of 104', '0 of 104'], ['Cores', '37', '0'], ['Daily runs', '2', '0'], ['War', 'Act 2, step 3 of 7', 'A new war']], table()
    assert not p.locator('.backup-ask .fewer').count() and p.locator('.save-no:focus').count() and [text('.save-no'), text('.save-yes')] == ['Cancel', 'Restore this backup'] and own() == new and not kept(RUN)
    seen('.save-no,.save-yes'); cut('.backup-ask,.backup-ask *'); shot('ask')
    box = p.locator('.backup-ask').bounding_box(); room = p.locator('.records .pages').bounding_box(); assert box['height'] <= room['height'] or height < 500, (width, 'the question does not fit', box['height'], room['height'])
    # Escape is no, and so is Cancel, also twice.
    p.keyboard.press('Escape'); assert p.locator('#sheet.records').count() and not p.locator('.backup-ask').count() and p.locator('.save-in:focus').count() and p.locator('.backup-in').is_hidden() and own() == new
    close('.save-no', lambda: (offer(file1, 'file'), p.wait_for_timeout(700))); assert not p.locator('.backup-ask').count() and p.locator('.backup-in').is_hidden() and not alert() and own() == new, (width, 'Cancel twice')
    # The question comes up under the finger: a second tap is not a yes.
    p.wait_for_timeout(700); close('.save-read', lambda: (tap('.save-in'), p.locator('.save-text').fill(file1), p.wait_for_timeout(700))); assert p.locator('.backup-ask').count() and own() == new and not kept(RUN), (width, 'a double tap answered the question', p.locator('.backup-ask').count(), alert(), kept(RUN))
    # Wherever the second tap lands: the no lies where the button was on some screens, the yes on others.
    for q in ('.save-no', '.save-yes'):
        p.locator('.save-no').focus(); p.keyboard.press('Escape'); p.wait_for_timeout(700); tap('.save-in'); p.locator('.save-text').fill(file1); p.wait_for_timeout(700)
        p.evaluate("q=>{document.querySelector('.save-read').click();const b=document.querySelector(q),r=b.getBoundingClientRect();b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:r.x+9,clientY:r.y+9}))}", q); p.wait_for_timeout(600)
        assert p.locator('.backup-ask').count() and own() == new and not kept(RUN), (width, q, 'a tap right after the question answered it')
    p.wait_for_function("!document.querySelector('.save-yes').disabled"); p.locator('.save-no').focus(); p.keyboard.press('ArrowRight'); assert p.locator('.save-yes:focus').count(); p.keyboard.press('ArrowLeft'); assert p.locator('.save-no:focus').count()
    # Yes: the page begins again with everything the first device had.
    # Restore lies where Attack is on the page that follows: the second tap of two is no order to the game that comes back.
    def restored(ready=None, words='Backup restored.'):
        p.evaluate('window.before=1'); p.wait_for_function("!document.querySelector('.save-yes').disabled"); p.wait_for_timeout(300)
        # The second press on Restore itself, before the page has gone, is not a second restore.
        if ready is None: tap('.save-yes', 0)
        else:
            try: p.evaluate("()=>{const b=document.querySelector('.save-yes'),was=Storage.prototype.setItem;let n=0;Storage.prototype.setItem=function(k,v){if(this===localStorage)n++;return was.call(this,k,v)};b.click();b.click();if(n!==4)throw new Error('written '+n+' times')}")
            except Exception as e: assert 'written' not in str(e), (width, str(e))
        try: p.wait_for_function("!window.before&&document.querySelector('#toast.on')?.textContent===%s" % json.dumps(words), timeout=30000)
        except Exception: shot('lost'); raise AssertionError((width, 'no word of the restore', p.evaluate("[window.before,document.querySelector('#toast')?.outerHTML,sessionStorage.getItem('armada-fleet-restored')?.slice(0,80),!!document.querySelector('.backup-ask'),document.querySelector('.backup-no')?.textContent]")))
        p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
        p.wait_for_function("!document.querySelector('#fleet.settling')"); early = p.evaluate('window.early')
        assert early and early[1] is False and (ready is None or early[0] == ready), (width, 'Attack was not pressed while the page settled', early)
        if not (p.locator('#hud').is_hidden() and not game('!!g.fight') and not p.evaluate('fleetGame.live')): shot('began'); raise AssertionError((width, 'a battle began', p.locator('#hud').is_hidden(), game('!!g.fight'), early))
    restored('false'); shot('restored'); p.wait_for_timeout(500)
    assert own() == was and json.loads(kept(RUN)) == json.loads(days) and kept(V1) == OLD and game('g.battle') == 9 and not game('!!g.daily'), {k: (v, was.get(k)) for k, v in own().items() if v != was.get(k)}
    assert game('g.records.someday') == {'kept': [1, 2], 'word': 'yes'} and game('g.records.tree') == {'v': 2, 'cores': 37, 'own': {'pack.G': 1, 'pack.B': 1, 'pack.D': 1, 'wall.G': 1, 'wall.B': 1}, 'lit': {}} and game('g.records.felled') == {'hammer': 2, 'eclipse': 1}
    assert p.evaluate("getComputedStyle(document.querySelector('#fleet')).getPropertyValue('--me')").strip() == '#6fe6b4' and p.locator('#go[aria-disabled=false]').count()
    # It was said once.
    back(); assert not p.locator('#toast.on').count() and own() == was
    # What the restore replaced is kept, and can be had back from the same place: asked about like any backup.
    slot = json.loads(kept(SLOT)); assert {k: v for k, v in json.loads(slot['campaign']).items() if k not in ('away', 'news', 'seen')} == new and 'fresh' not in slot and slot['at'] == 1798538400000, slot.keys()
    records(); seen('.save-undo'); cut('.backup,.backup *'); assert text('.save-undo') == 'Undo the last restore'; shot('undo')
    p.locator('.save-in').focus(); p.keyboard.press('Tab'); assert p.locator('.save-undo:focus').count(); p.keyboard.press('Tab'); assert p.locator('.records .back:focus').count()
    close('.save-undo'); assert text('.backup-ask h4') == 'Undo the last restore?' and text('.backup-when') == 'Replaced 30 Dec 2026, 00:00' and p.locator('.backup-ask thead th').all_text_contents() == ['Before', 'Here now'], text('.backup-ask')
    assert table()[0] == ['Games', '0', '4'] and table()[7] == ['War', 'A new war', 'Act 2, step 3 of 7'] and len(p.locator('.backup-ask .fewer').all()) >= 5 and [text('.save-no'), text('.save-yes')] == ['Cancel', 'Bring it back'] and own() == was
    seen('.save-no,.save-yes'); cut('.backup-ask,.backup-ask *'); shot('undo-ask'); p.locator('.save-no').focus(); p.keyboard.press('Escape'); assert p.locator('.save-undo').count() and own() == was
    tap('.records .x')
    # ---- the war that came with the backup is under way here now: it holds the next backup, not the way back (above) ----
    records(); is_held(WAR); new_game()
    # ---- played on, and then an older backup: what would be lost is marked ----
    p.evaluate("()=>{const g=fleetGame.state;g.xp=1200;g.records.wins=30;g.records.fights=40;g.records.tree.cores=50;fleetGame.state=g}"); ahead = own()
    records()
    with p.expect_download() as d: tap('.save-out', 300)
    assert d.value.suggested_filename == 'armada-fleet-backup-2026-12-30.json', d.value.suggested_filename
    offer(text2, 'text' if small else 'paste'); assert p.locator('.backup-ask').count(), alert()
    # The words about the file are gone: they lay over the numbers.
    assert not p.locator('#toast.on').count(), (width, 'the toast covers the question')
    # The war that was given up here is a game the backup does not have.
    assert p.locator('.backup-ask tr:has(.fewer) th').all_text_contents() == ['Games', 'Battles won', 'Cores'] and table()[0] == ['Games', '4', '5'] and table()[1] == ['Battles won', '24 of 31', '30 of 40'] and table()[5] == ['Cores', '37', '50'], table()
    # The same rank is no loss, and today's run, which is in no result yet, is told apart.
    assert table()[2] == ['Rank', rank, rank] and table()[6] == ['Daily runs', '2, 1 open', '2'], table()
    seen('.save-no,.save-yes'); shot('fewer')
    # A browser that keeps nothing says so, and the game goes on as it was.
    p.evaluate("()=>{window.before=1;window.put=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}}"); p.wait_for_timeout(700); tap('.save-yes')
    assert p.evaluate('window.before') == 1 and alert() == 'This browser can not save here, so the backup was not restored.' and not p.locator('.backup-ask').count() and p.locator('.save-in:focus').count() and own() == ahead
    seen('.backup-no'); shot('full'); p.evaluate('()=>{Storage.prototype.setItem=window.put}')
    # The browser stops taking anything in the middle: that is said, and the half of it is taken back before this page
    # saves again. What is played on after that stays (Codex: it was taken back with the restore at the next page).
    offer(text2, 'text'); p.wait_for_timeout(700)
    p.evaluate("()=>{let n=0;Storage.prototype.setItem=function(k,v){if(++n>2)throw new DOMException('full','QuotaExceededError');return window.put.call(this,k,v)}}"); tap('.save-yes')
    assert alert() == 'This browser stopped saving half-way. Export your game before you close this page.' and 'older' in json.loads(kept(SLOT)) and not p.locator('.backup-ask').count(), (alert(), kept(SLOT)[:200])
    p.evaluate('()=>{Storage.prototype.setItem=window.put}'); tap('.records .x')
    p.evaluate("()=>{const g=fleetGame.state;g.scrap+=7;fleetGame.state=g}")
    assert 'older' not in json.loads(kept(SLOT)) and own() == ahead | {'scrap': ahead['scrap']+7} and json.loads(kept(RUN))['game'] is None, 'the half restore was not taken back before the next save'
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(600)
    assert game('g.scrap') == ahead['scrap']+7 and own()['scrap'] == ahead['scrap']+7 and not p.locator('#toast.on').count() and not p.locator('#rescue').count(), 'what was played after a failed restore is gone'
    p.evaluate("()=>{const g=fleetGame.state;g.scrap-=7;fleetGame.state=g}"); assert own() == ahead; records()
    # With room for it, the daily run that was played there is the game here as well.
    offer(text2, 'text'); restored(); p.wait_for_timeout(500)
    assert game('g.daily') == DAY and json.loads(kept(RUN)) == two['daily'] | {'game': json.loads(kept(RUN))['game']} and own() == was and kept(V1) == OLD, 'the daily run'
    assert {k: v for k, v in json.loads(kept(RUN))['game'].items() if k not in ('away', 'news', 'seen')} == {k: v for k, v in two['daily']['game'].items() if k not in ('away', 'news', 'seen')}
    # ---- and back to the own war, from a file, with a run under way here: that is what would be lost ----
    # The war that came with that backup is under way, though the daily run is the page: it is ended where it is.
    # Then the run, which has not been fought in, is the page again: taking the restore back leads straight to it.
    records(); is_held(AWAY); tap('.records .x'); menu(); tap('.menu .own', 1200); new_game()
    menu(); tap('.menu .daily'); tap('.daily-sheet .resume', 1200); assert game('g.daily') == DAY and game('g.battle') == 0; records(); mid = own()
    offer(file1, 'file'); assert table()[6] == ['Daily runs', '2', '2, 1 open'] and 'Daily runs' in p.locator('.backup-ask tr:has(.fewer) th').all_text_contents(), table()
    restored('false')
    assert own() == was and not game('!!g.daily') and kept(V1) == OLD
    # ---- the player takes the last restore back: the daily run is the game again, and that can be taken back too ----
    records(); tap('.save-undo'); assert text('.backup-ask h4') == 'Undo the last restore?' and table()[6] == ['Daily runs', '2, 1 open', '2'], table()
    restored(); assert game('g.daily') == DAY and own() == mid and kept(V1) == OLD
    records(); tap('.save-undo'); assert table()[6] == ['Daily runs', '2', '2, 1 open'], table()
    restored('false'); assert own() == was and not game('!!g.daily') and kept(V1) == OLD and json.loads(kept(SLOT))['campaign']
    # ---- a game that still can not be shown gives way to the one that was here ----
    assert not errors, errors
    good, run = kept(OWN), kept(RUN); bad = json.loads(good); bad['map'].pop('cells')
    # One that fails with the screen half drawn: a wreck with nothing in it, whose layer lies over the board by then (Codex).
    half = json.loads(good); half['map']['stop'] = {'kind': 'wreck', 'cell': game('M.home(g.map)'), 'room': 1}
    # Put there as the page begins, after the page before it has saved its own on the way out. to: what the restore
    # is noted to have written, letter for letter what lies there (True) or something else ('other').
    MARK = "const mark=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),0x01000193);return t.length+':'+(h>>>0)};"
    def plant(name, save, to=None, older=False):
        slot = {'v': 1, 'at': 1798538400000, 'campaign': good, 'daily': run} | ({'fresh': True} if to else {}) | ({'older': None} if older else {})
        p.add_init_script("if(!sessionStorage.getItem(%s)){sessionStorage.setItem(%s,'1');%sconst own=%s,x=%s;localStorage.setItem(%s,own);%slocalStorage.setItem(%s,JSON.stringify(x));}" % (
            json.dumps(name), json.dumps(name), MARK, json.dumps(json.dumps(save)), json.dumps(slot), json.dumps(OWN),
            "x.to=[mark(%s),mark(localStorage.getItem(%s))];" % ('own' if to is True else json.dumps(good), json.dumps(RUN)) if to else '', json.dumps(SLOT)))
    # Every word the page says is written down: one that is soon taken away again is missed by looking for it now and then.
    p.add_init_script("addEventListener('DOMContentLoaded',()=>{window.said=[];new MutationObserver(()=>{const t=document.querySelector('#toast.on')?.textContent;if(t&&window.said.at(-1)!==t)window.said.push(t);}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});});")
    def back_again():
        try: p.wait_for_function("window.said?.includes('That backup can not be opened here. Your game is as it was.')", timeout=60000)
        except Exception: raise AssertionError((width, 'the game did not come back', p.evaluate("[document.querySelector('#rescue')?.innerText,document.querySelector('#toast')?.className+' '+document.querySelector('#toast')?.textContent,(localStorage.getItem('armada-fleet-before-1')??'').slice(0,90),document.activeElement?.className]"), errors))
    def is_back(): assert kept(OWN) == good and kept(RUN) == run and kept(V1) == OLD and game('g.battle') == 9 and p.locator('#go[aria-disabled=false]').count() and not kept(SLOT) and not p.locator('#rescue').count(), (width, 'the game that was is not back')
    # On a later day, when it may have been played on: nothing is taken back unasked. Records can not be reached
    # behind a screen that is not there, so the way back is offered at once, over everything, and nothing else can be pressed.
    plant('later', half); p.reload(); p.wait_for_selector('#rescue .save-yes:focus', timeout=60000)
    assert json.loads(kept(OWN))['map'].get('stop') and json.loads(kept(SLOT))['campaign'] == good and not p.locator('#toast.on').count(), (width, 'a game that may have been played on was taken back')
    assert text('#rescue-title') == 'This game can not be shown' and text('#rescue-say') == 'The game that your last restore replaced on 30 Dec 2026 is still kept in this browser.' and p.evaluate("document.querySelector('#fleet').inert"), text('#rescue')
    seen('#rescue-title,#rescue-say,#rescue .save-out,#rescue .save-yes'); cut('#rescue,#rescue *'); shot('rescue')
    p.keyboard.press('Escape'); assert p.locator('#rescue .save-yes:focus').count(); p.keyboard.press('Shift+Tab'); assert p.locator('#rescue .save-out:focus').count(); p.keyboard.press('Tab'); assert p.locator('#rescue .save-yes:focus').count()
    # The one that can not be shown can still be taken along, and this page saves nothing over what is kept.
    with p.expect_download() as d: tap('#rescue .save-out', 300)
    assert json.loads(open(d.value.path()).read())['campaign']['battle'] == 9 and json.loads(kept(OWN))['map'].get('stop')
    p.evaluate("()=>{document.dispatchEvent(new Event('visibilitychange'));dispatchEvent(new Event('pagehide'))}"); assert json.loads(kept(OWN))['map'].get('stop') and json.loads(kept(SLOT))['campaign'] == good
    # A browser that takes nothing just then says so, and it can be asked again.
    p.evaluate("()=>{window.put=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}}"); tap('#rescue .save-yes', 300)
    assert text('#rescue .backup-no') == 'This browser can not save here right now. Try once more.' and json.loads(kept(SLOT))['campaign'] == good; p.evaluate('()=>{Storage.prototype.setItem=window.put}')
    seen('#rescue .backup-no,#rescue .save-yes'); p.locator('#rescue .save-yes').click(); back_again(); is_back()
    assert not errors, errors
    # A note that still says "just restored", but something has been saved since: it may have been played, so it is asked.
    plant('saved since', bad, 'other'); p.reload(); p.wait_for_selector('#rescue .save-yes:focus', timeout=60000)
    assert 'cells' not in json.loads(kept(OWN))['map'] and json.loads(kept(SLOT))['campaign'] == good
    # The second tap of a double tap on Restore is not an answer here either: the page takes nothing in its first 0.7 s.
    # (On a busy machine those 0.7 s may be gone before the key is pressed: then the first press is the answer, and the page is on its way.)
    p.keyboard.press('Enter'); p.wait_for_timeout(900)
    try:
        if p.locator('#rescue').count(): p.keyboard.press('Enter')
    except Exception: pass
    back_again(); is_back()
    # A restore that the page before began and did not finish is taken back before anything is shown, by the page that
    # has the game, which then begins again.
    plant('unfinished', bad, True, older=True); p.reload(); p.wait_for_timeout(2500)
    p.wait_for_function('!localStorage.getItem(%s)&&window.fleetGame?.theatre' % json.dumps(SLOT), timeout=60000); p.wait_for_timeout(800)
    assert kept(OWN) == good and kept(RUN) == run and not kept(SLOT) and game('g.battle') == 9 and not p.locator('#toast.on').count() and not p.locator('#rescue').count(), (width, 'a restore left half-way')
    # And when the browser takes nothing as that page begins, nothing of the half game is shown or played: it could
    # be saved over the one that is put back (Codex). There is one thing to do, and it is said when it can not be done.
    plant('stranded', bad, True, older=True)
    p.add_init_script("if(!sessionStorage.getItem('stuck')){sessionStorage.setItem('stuck','1');const put=Storage.prototype.setItem,del=Storage.prototype.removeItem;Storage.prototype.setItem=function(k,v){if(this===localStorage&&!window.ok)throw new DOMException('full','QuotaExceededError');return put.call(this,k,v)};Storage.prototype.removeItem=function(k){if(this===localStorage&&!window.ok)throw new DOMException('no','SecurityError');return del.call(this,k)};}")
    p.reload(); p.wait_for_selector('#rescue .save-yes:focus', timeout=60000); p.wait_for_timeout(800)
    assert text('#rescue-title') == 'A restore was left half-way' and text('#rescue-say') == 'This browser is not saving right now, so your game can not be put back yet. Nothing is lost.' and [b.inner_text() for b in p.locator('#rescue button').all()] == ['Try again'] and p.evaluate("document.querySelector('#fleet').inert"), text('#rescue')
    assert 'cells' not in json.loads(kept(OWN))['map'] and 'older' in json.loads(kept(SLOT)) and json.loads(kept(SLOT))['campaign'] == good
    seen('#rescue-title,#rescue-say,#rescue .save-yes'); cut('#rescue,#rescue *'); shot('stranded')
    p.evaluate("()=>{document.dispatchEvent(new Event('visibilitychange'));dispatchEvent(new Event('pagehide'))}"); tap('#rescue .save-yes', 300)
    assert text('#rescue .backup-no') == 'Not yet. Make room in this browser, or try again later.' and 'cells' not in json.loads(kept(OWN))['map'] and 'older' in json.loads(kept(SLOT))
    p.evaluate('()=>{window.ok=true}'); p.keyboard.press('Enter'); p.wait_for_timeout(2500)
    p.wait_for_function('!localStorage.getItem(%s)&&window.fleetGame?.theatre' % json.dumps(SLOT), timeout=60000); p.wait_for_timeout(800)
    assert kept(OWN) == good and kept(RUN) == run and not kept(SLOT) and game('g.battle') == 9 and not p.locator('#rescue').count(), (width, 'a restore left half-way, with a browser that took nothing')
    # Nothing saved since the restore, so nothing can have been played: the game that was here is back by itself.
    plant('at once', bad, True); p.reload(); back_again(); is_back()
    shot('back'); assert not errors, errors
    records(); assert not p.locator('.save-undo').count(); tap('.records .x')
    # A browser with its storage switched off, or one that throws when it is asked, keeps nothing and has nothing
    # under way: the game starts as it always did (Codex: it said a restore was left half-way, and would not go on).
    for off in ("Object.defineProperty(window,'localStorage',{get(){throw new DOMException('off','SecurityError')}})",
                "for(const k of ['getItem','setItem','removeItem'])Storage.prototype[k]=function(){throw new DOMException('off','SecurityError')}"):
        cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); q = cx.new_page(); q.add_init_script(off); late = []; q.on('pageerror', lambda e: late.append(str(e)))
        # Only the game is asked: on the public address the visitor counter reads the storage too, and says so in its own way.
        cx.route('**/*', lambda r: r.continue_() if r.request.url.split('/')[2] == URL.split('/')[2] else r.abort())
        q.goto(GAME); q.wait_for_function('window.fleetGame?.theatre', timeout=60000); q.wait_for_timeout(600)
        assert not q.locator('#rescue,#elsewhere').count() and q.locator('#hand .card').count() and not q.evaluate("document.querySelector('#fleet').inert") and not late, (width, 'no game without storage', off[:40], late)
        cx.close()
    # Now Attack is an order again.
    p.wait_for_timeout(800); tap('#go', 0); p.wait_for_function("!document.querySelector('#hud').hidden", timeout=60000)
    p.context.close(); use(first)
    # ---- the first device again: a daily run that has been fought in holds as well ----
    menu(); tap('.menu .daily'); tap('.daily-sheet .resume', 1200); assert game('g.daily') == DAY and game('g.battle') == 0; records(); assert p.locator('.save-in').get_attribute('aria-disabled') is None; tap('.records .x')
    p.evaluate("()=>{const g=fleetGame.state;g.battle=1;fleetGame.state=g}"); records(); is_held(RUNNING); shot('held-daily'); tap('.records .x')
    # A day later it is the run of an earlier day, which has no Start over: today's run ends it, and that is what is said.
    records(); p.clock.set_fixed_time('2026-12-30T10:00:00Z'); e = p.locator('.save-in'); (e.tap if small else e.click)(force=True); p.wait_for_timeout(300)
    assert alert() == EARLIER and p.locator('#backup-held').text_content() == EARLIER, (width, 'Records open over midnight', alert(), p.locator('#backup-held').text_content())
    back(); records(); is_held(EARLIER)
    assert not errors, errors
    first.context.close()


def techtree(width, height, part, b, errors):
    """The tech tree. pages: each way to play is explained and leads to its steps. forge: cores are earned in battle, and what is forged is there in the next war. over: from Game over and back. daily: a daily run has none of it."""
    small = min(width, height) < 700
    cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small); p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    shot = lambda name: p.screenshot(path=f'review/fleet-tree-{width}-{name}.png'); game = lambda js: p.evaluate(f'(({{state:g,R,M}})=>{js})(fleetGame)'); text = lambda q: p.locator(q).first.inner_text()
    def tap(q, ms=720): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    def tidy(q):
        out = p.evaluate("""q=>[...document.querySelectorAll(q)].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.className+' '+e.textContent.slice(0,60))""", q); assert not out, (width, 'cut off', out)
        out = p.evaluate("""()=>{const e=document.querySelector('#sheet .pages');return e.scrollWidth-e.clientWidth}"""); assert out <= 1, (width, 'sideways', out)
        out = p.evaluate("""q=>[...document.querySelectorAll(q)].filter(e=>e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<13).map(e=>e.textContent)""", q); assert not out, (width, 'small text', out)
        out = p.evaluate("""()=>{const t=document.querySelector('#sheet .top'),l=[...t.children].map(e=>e.getBoundingClientRect()).sort((a,b)=>a.left-b.left);return l.some((r,i)=>i&&r.left<l[i-1].right-1)}"""); assert not out, (width, 'the bar overlaps')
    ready = lambda: (p.wait_for_function('window.fleetGame?.theatre', timeout=60000), p.wait_for_timeout(500))
    cdp = cx.new_cdp_session(p) if small else None
    room = lambda: p.locator('.starmap').bounding_box()
    zoom = lambda: float(p.locator('.starmap').get_attribute('data-k'))
    where = lambda id: p.evaluate("""id=>{const r=document.querySelector(`.s-star[data-id="${id}"] .s-hit`).getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,m=document.querySelector('.starmap').getBoundingClientRect();
      const at=document.elementFromPoint(x,y);return {x,y,clear:x>m.left+24&&x<m.right-24&&y>m.top+24&&y<m.bottom-24&&!!at?.closest('.s-chart')}}""", id)
    def press(x, y, ms=260): (p.touchscreen.tap if small else p.mouse.click)(x, y); p.wait_for_timeout(ms)
    def inward():
        # The buttons rest for 0,45 s after a press on a gate, as the button for Home comes up under the finger there.
        p.wait_for_timeout(480)
        if not p.locator('.z-home').is_visible(): tap('.z-in', 450)
        tap('.z-home', 500)
    def fingers(pts, kind='touchMove'): cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]})
    def drag(dx, dy, at=None):
        # A real drag, from a place in the room where no button lies.
        r = room(); x, y = at or (r['x']+r['width']/2, r['y']+r['height']*.42)
        if small:
            fingers([(x, y)], 'touchStart')
            for i in range(1, 7): fingers([(x+dx*i/6, y+dy*i/6)])
            fingers([], 'touchEnd')
        else:
            p.mouse.move(x, y); p.mouse.down(); p.mouse.move(x+dx/2, y+dy/2, steps=3); p.mouse.move(x+dx, y+dy, steps=3); p.mouse.up()
        p.wait_for_timeout(90)
    def reach(id):
        # Drags the chart until the star lies free, as a hand would.
        for _ in range(14):
            at = where(id)
            if at['clear']: return at
            r = room(); cx_, cy_ = r['x']+r['width']/2, r['y']+r['height']*.45; lim = min(r['width'], r['height'])*.4
            dx, dy = max(-lim, min(lim, cx_-at['x'])), max(-lim, min(lim, cy_-at['y'])); drag(dx, dy); p.wait_for_timeout(380)
        raise AssertionError((width, id, 'the star can not be reached', where(id)))
    def star(id):
        at = reach(id); press(at['x'], at['y']); assert p.locator(f'.starcard[data-id="{id}"]').count(), (width, id, 'pressed, and the card is', p.locator('.starcard').first.get_attribute('data-id'))
        # The keys are with the star that was chosen, however it was pressed: Enter forged the star whose name had been pressed (Codex).
        has = p.evaluate("()=>document.activeElement?.closest?.('.s-star')?.dataset.id??null"); assert has == id, (width, id, 'chosen, and the keys are with', has)
    def chart():
        # The chart fills its room, the card never lies over it, and nothing is cut off or too small to read.
        # The sheet may still be on its way in on a busy machine, and the chart still gliding: wait for them to stand still, not for a time.
        try: p.wait_for_function("()=>{const b=document.querySelector('.s-below')?.getBoundingClientRect();if(!b)return false;const was=window.__still;window.__still=[b.top,b.bottom];return b.bottom<=innerHeight+1&&was&&was[0]===b.top&&was[1]===b.bottom&&!document.querySelector('.s-world.gliding,.s-heads.gliding')}", timeout=6000, polling=120)
        except Exception: pass
        said = p.evaluate("""()=>{const out=[],q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect(),m=r('.starmap'),c=r('.s-below'),t=r('#sheet .top'),w=innerWidth,h=innerHeight;
          if(m.width<280||m.height<200)out.push('the room is '+Math.round(m.width)+'x'+Math.round(m.height));
          if(Math.min(m.right,c.right)-Math.max(m.left,c.left)>1&&Math.min(m.bottom,c.bottom)-Math.max(m.top,c.top)>1)out.push('the card lies over the chart');
          if(m.top<t.bottom-1)out.push('the bar lies over the chart');
          for(const e of [q('.starmap'),q('.s-below'),q('#sheet .top'),...[...document.querySelectorAll('.zoom button,.minimap,.s-jump:not([hidden])')].filter(e=>e.getClientRects().length)]){const b=e.getBoundingClientRect();if(b.left<-1||b.top<-1||b.right>w+1||b.bottom>h+1)out.push('outside: '+e.className);}
          for(const e of [...document.querySelectorAll('.zoom button,.minimap,.s-jump:not([hidden]),#sheet .x')].filter(e=>e.getClientRects().length)){const b=e.getBoundingClientRect();if(b.width<40||b.height<40)out.push('small button: '+e.className+' '+Math.round(b.width)+'x'+Math.round(b.height));}
          const card=q('.s-below');if(card.scrollWidth>card.clientWidth+1)out.push('the card goes sideways');
          for(const e of card.querySelectorAll('*'))if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<13)out.push('small text: '+e.textContent);
          for(const e of card.querySelectorAll('button')){const b=e.getBoundingClientRect(),f=e.closest('.sc-more')?.getBoundingClientRect()??c;if(b.bottom>Math.min(c.bottom,f.bottom)+1||b.top<f.top-1)out.push('a button is cut off: '+e.textContent);if(b.height<36)out.push('a low button: '+e.textContent);}
          // What is written on the chart is never smaller than 13 px on the screen, at any zoom.
          for(const e of document.querySelectorAll('.s-name,.s-ort,.s-cost text,.s-ringt')){const b=e.getBoundingClientRect();if(!b.width||b.right<m.left||b.left>m.right||b.bottom<m.top||b.top>m.bottom)continue;const px=parseFloat(getComputedStyle(e).fontSize)*b.width/e.getBBox().width;if(px<12.9)out.push('text of '+px.toFixed(1)+' px: '+e.textContent);}
          // The names of the lanes: each over its own lane, readable, none over another, and at the top of the room when the crowns are out of sight.
          {const l=[...document.querySelectorAll('.s-title')],g=k=>{const b=q(`.s-star[data-id="${k}.G"] .s-body`).getBoundingClientRect();return b.x+b.width/2},top=q('.s-star[data-id="pack.C"] .s-body').getBoundingClientRect().top;
           if(l.length!==8)out.push(l.length+' lane names');
           l.forEach((e,i)=>{const b=e.getBoundingClientRect();if(parseFloat(getComputedStyle(e).fontSize)<13)out.push('small lane name: '+e.textContent);if(Math.abs(b.x+b.width/2-g(e.dataset.style))>1.5)out.push('a lane name is not over its lane: '+e.textContent);
             if(b.bottom>top+1&&!q('.s-heads').matches('.pinned'))out.push('a lane name is below the crowns: '+e.textContent);if(q('.s-heads').matches('.pinned')&&b.bottom>m.top+64)out.push('a held lane name is far down: '+e.textContent);if(b.top<m.top-1)out.push('a lane name is above the room: '+e.textContent);
             for(const o of l.slice(0,i)){const c=o.getBoundingClientRect();if(Math.min(b.right,c.right)-Math.max(b.left,c.left)>1&&Math.min(b.bottom,c.bottom)-Math.max(b.top,c.top)>1)out.push('two lane names lie over each other: '+e.textContent+' and '+o.textContent);}});
           const j=q('.s-jump');if(j.getClientRects().length&&!j.hidden)for(const e of l){const b=e.getBoundingClientRect(),c=j.getBoundingClientRect();if(b.right>m.left&&b.left<m.right&&Math.min(b.right,c.right)-Math.max(b.left,c.left)>1&&Math.min(b.bottom,c.bottom)-Math.max(b.top,c.top)>1)out.push('«to forge» lies over a lane name: '+e.textContent);}}
          // Close up every star in sight has its name, and no two names lie over each other when the chart is further out.
          {const l=[...document.querySelectorAll('.s-name')].map(e=>e.getBoundingClientRect()).filter(b=>b.width&&b.right>m.left&&b.left<m.right&&b.bottom>m.top&&b.top<m.bottom);
           if(+q('.starmap').dataset.k>=.995&&!l.length)out.push('no names in sight');
           if(+q('.starmap').dataset.k<.995)for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)if(Math.min(l[i].right,l[j].right)-Math.max(l[i].left,l[j].left)>4&&Math.min(l[i].bottom,l[j].bottom)-Math.max(l[i].top,l[j].top)>5)out.push('two names lie over each other');}
          if(!q('.starmap').matches('.far-out')){let n=0;for(const e of document.querySelectorAll('.s-star:not(.is-far) .s-name')){const b=e.getBoundingClientRect();if(b.right<m.left||b.left>m.right||b.bottom<m.top||b.top>m.bottom)continue;n++;if(b.height<9.5)out.push('a name is '+b.height.toFixed(1)+' px high');}if(!n)out.push('no name is seen');}
          if(document.documentElement.scrollWidth>w+1)out.push('the page goes sideways');return [...new Set(out)]}"""); assert not said, (width, height, said)
    forged = lambda *ids, cores=0, lit=None: {'v': 2, 'cores': cores, 'own': {i: 1 for i in ids}, 'lit': lit or {}}
    put = lambda tree: p.evaluate("t=>{fleetGame.state.records.tree=t}", tree)
    p.goto(GAME); ready()
    if part == 'pages':
        # A new player: nothing forged, nothing to reset, and a chart that says what cores are.
        tap('#menu'); assert '0 of 104' in text('.menu .grow') and not p.locator('.menu .wipe').count(); tap('.menu .grow'); shot('tree')
        assert p.locator('.s-star').count() == 105 and p.locator('.s-star.is-own').count() == 1 and not p.locator('.s-star.is-able').count() and p.locator('.s-star.is-near').count() == 8, 'the eight first stars are within reach'
        assert 'Cores forge' in text('.starcard') and p.locator('.s-jump').is_hidden() and p.locator('.s-title').count() == 8; chart()
        # A star too dear says so and takes nothing.
        star('pack.G'); assert text('.starcard b') == 'Target link' and 'prizes' in text('.starcard p') and p.locator('.forge.poor').count(); chart(); tap('.forge', 200)
        assert 'more cores' in p.locator('#toast').text_content() and not game('g.records.tree?.cores') and not game('g.records.tree?.own?.["pack.G"]')
        assert p.locator('.s-lane.is-trail').count() == 1 and p.locator('.s-star.is-picked').count() == 1
        # A star far away says what it needs, and that leads there.
        star('pack.B'); assert 'Needs' in text('.sc-why') and not p.locator('.forge').count(); tap('.sc-why [data-go]', 500); assert p.locator('.starcard[data-id="pack.G"]').count()
        # A drag moves the chart and chooses nothing, a press beside a star takes it, and one in empty space lets go.
        was = where('home'); drag(-90, 60); now = where('home'); assert abs(now['x']-was['x']+90) < 3 and abs(now['y']-was['y']-60) < 3, (was, now); assert p.locator('.starcard[data-id="pack.G"]').count(), 'a drag chose something'
        at = reach('carrier.G'); press(at['x']+13, at['y']+9); assert p.locator('.starcard[data-id="carrier.G"]').count(), 'a press just beside a star'
        # A press straight after a drag is a press of its own (Codex: five of five were lost).
        reach('siege.G'); drag(-35, 0); at = where('siege.G'); press(at['x'], at['y']); assert p.locator('.starcard[data-id="siege.G"]').count(), (width, 'the press after a drag was lost')
        # It can not be dragged away: after any number of drags Home is the same distance from the middle at most.
        for _ in range(9): drag(room()['width']*.45, room()['height']*.4)
        p.wait_for_timeout(200); r = room(); lost = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect();return [...document.querySelectorAll('.s-star .s-hit')].filter(e=>{const b=e.getBoundingClientRect();return b.right>m.left&&b.left<m.right&&b.bottom>m.top&&b.top<m.bottom}).length}"); assert lost >= 2, (width, 'the chart is lost', lost)   # in a corner of the smallest phone: a crown and its mastery
        # Nearer and farther: two fingers or the wheel, around the place they are at, and within bounds.
        tap('.z-home', 500); at = reach('ghost.G'); k = zoom()   # a star near the middle, so that both fingers are in the room
        if small:
            x, y = at['x'], at['y']; fingers([(x-40, y), (x+40, y)], 'touchStart')
            for d in (50, 60, 70, 80): fingers([(x-d, y), (x+d, y)])
            fingers([], 'touchEnd'); p.wait_for_timeout(200)
        else: p.mouse.move(at['x'], at['y']); p.mouse.wheel(0, -420); p.wait_for_timeout(200)
        assert zoom() > k*1.3, (width, k, zoom()); now = where('ghost.G'); assert abs(now['x']-at['x']) < 6 and abs(now['y']-at['y']) < 6, (width, 'the zoom slid away', at, now); assert p.locator('.starcard[data-id="siege.G"]').count(), 'a pinch chose something'; chart()
        for _ in range(8): tap('.z-in', 60)
        assert zoom() <= 1.7; p.wait_for_timeout(400); chart()
        for _ in range(14): p.locator('.z-out').is_visible() and tap('.z-out', 60)
        # As far out as it goes: on a phone only the stars and the names of the lanes are left, on a wide screen the whole chart is in sight before that.
        p.wait_for_timeout(400); assert .08 < zoom() <= .5 and (p.locator('.starmap.far-out').count() or zoom() >= .42 and not small), (width, zoom()); chart(); shot('far')
        # The small chart shows all of it: every star and every name of a constellation is in the room.
        inward(); tap('.minimap', 600); out = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect();return [...document.querySelectorAll('.s-star .s-body,.s-title')].filter(e=>{const b=e.getBoundingClientRect();return b.left<m.left-1||b.right>m.right+1||b.top<m.top-1||b.bottom>m.bottom+1}).map(e=>e.closest('[data-id]')?.dataset.id??e.textContent)}"); assert not out, (width, 'outside the whole view', out); shot('whole')
        # No button of the chart lies over the name of a constellation there (Codex pressed Broadside and got «to forge»).
        under = p.evaluate("()=>[...document.querySelectorAll('.s-title')].filter(e=>{const r=e.getBoundingClientRect();return [...document.querySelectorAll('.zoom button,.minimap,.s-jump:not([hidden])')].some(c=>{const q=c.getBoundingClientRect();return q.width&&Math.min(q.right,r.right)-Math.max(q.left,r.left)>2&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>2})}).map(e=>e.textContent)"); assert not under, (width, 'a button lies over', under)
        # The whole chart stays the whole chart when the phone is turned, and when it is turned back (Codex: the crowns were behind the names).
        if small:
            for size in ((height, width), (width, height)):
                p.set_viewport_size({'width': size[0], 'height': size[1]}); p.wait_for_timeout(700)
                out = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect(),band=document.querySelector('.s-heads.pinned')?m.top+60:m.top;return [...document.querySelectorAll('.s-star .s-body,.s-title')].filter(e=>{const b=e.getBoundingClientRect();return b.left<m.left-1||b.right>m.right+1||b.top<(e.matches('.s-title')?m.top:band)-1||b.bottom>m.bottom+1}).map(e=>e.closest('[data-id]')?.dataset.id??e.textContent)}"); assert not out and not p.locator('.s-heads.pinned').count(), (width, size, 'turned, outside the whole view', out)
        # There a gate stands 12 px from the star beside it: a press in the middle of the gate goes through it (Codex: Chrome gave the press to the star).
        # Also on the side of its ring that is towards the star (Codex: 6 px from the middle chose the star).
        gate = p.evaluate("()=>{const b=document.querySelector('.s-gate[data-go=\"x7\"] circle:not(.s-hit)').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}"); press(gate[0]+6, gate[1]+2, 400)
        for _ in range(25):
            if p.locator('.starcard[data-id="x7"]').count() and where('x7')['clear']: break
            p.wait_for_timeout(200)
        assert p.locator('.starcard[data-id="x7"]').count() and where('x7')['clear'], (width, 'through the gate in the whole view', p.locator('.starcard').first.get_attribute('data-id'))
        # The button for Home is not in the whole view and comes up under the finger there: the second press of two does not press it,
        # and does not get the keys (Codex: the chart went on to Home, or Enter did). Made by the page, right after the first.
        tap('.minimap', 900)
        two = p.evaluate("""()=>{const fire=(t,type,o,M=PointerEvent)=>{const e=new M(type,o);t.dispatchEvent(e);return e.defaultPrevented};const b=document.querySelector('.s-gate[data-go="x7"] circle:not(.s-hit)').getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2,o={clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:7,isPrimary:true,pointerType:'touch'},t=document.elementFromPoint(x,y);
          fire(t,'pointerdown',o);fire(t,'pointerup',o);fire(t,'click',{...o,detail:1},MouseEvent);
          const h=document.querySelector('.z-home'),q=h.getBoundingClientRect();if(!q.width)return 'no button for Home';const c={clientX:q.x+q.width/2,clientY:q.y+q.height/2,bubbles:true,cancelable:true,pointerId:8,isPrimary:true,pointerType:'touch'};
          fire(h,'pointerdown',c);const kept=fire(h,'mousedown',{...c,detail:1},MouseEvent);fire(h,'pointerup',c);fire(h,'click',{...c,detail:1},MouseEvent);return [kept,document.querySelector('.starcard')?.dataset.id]}""")
        assert two == [True, 'x7'], (width, 'the second press of two on a gate, on the button for Home', two)
        for _ in range(25):
            if where('x7')['clear']: break
            p.wait_for_timeout(200)
        assert p.locator('.starcard[data-id="x7"]').count() and where('x7')['clear'], (width, 'the second press on a gate went on to Home', where('x7'))
        p.wait_for_timeout(500); inward(); assert where('home')['clear'] and zoom() >= .8, (width, 'back to Home', where('home'), zoom())
        # Levels from the top down: Home at the foot, every star above what it needs, and the eight lanes side by side in their order.
        levels = p.evaluate("()=>{const at=id=>{const b=document.querySelector(`.s-star[data-id=\"${id}\"] .s-body`).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]},T=fleetGame.T,bad=[];for(const s of T.stars)for(const id of [...s.needs??[],...s.any??[]])if(at(id)[1]<=at(s.id)[1]+10)bad.push(s.id+' is not above '+id);const l=T.order.map(k=>at(k+'.G')[0]);if(l.some((x,i)=>i&&x<=l[i-1]+40))bad.push('the lanes are not side by side');if(Math.abs(at('home')[0]-(l[0]+l[7])/2)>2)bad.push('Home is not in the middle');for(const e of document.querySelectorAll('.s-lane'))if(/[LCQAlcqa]/.test(e.getAttribute('d')))bad.push('a line is aslant');return bad}"); assert not levels, (width, levels[:5])
        # A press on a name chooses the star of that name, also when another star is nearer (Codex: the H of Heavy warheads chose Bomb racks).
        names = p.evaluate("""()=>{const m=document.querySelector('.starmap').getBoundingClientRect(),out=[];for(const e of document.querySelectorAll('.s-star:not(.no-name) .s-name')){const b=e.getBoundingClientRect(),x=b.left+5,y=b.top+b.height/2,id=e.closest('.s-star').dataset.id;
          if(x>m.left+8&&x<m.right-8&&y>m.top+70&&y<m.bottom-70&&document.elementFromPoint(x,y)===e)out.push({id,x,y})}return out}""")
        assert len(names) >= (2 if min(width, height) < 400 else 3), (width, 'names to press', names)
        for t in names[:6]:
            press(t['x'], t['y'], 300); assert p.locator(f'.starcard[data-id="{t["id"]}"]').count(), (width, 'the name of', t['id'], 'chose', p.locator('.starcard').first.get_attribute('data-id'))
            has = p.evaluate("()=>document.activeElement?.closest?.('.s-star')?.dataset.id??null"); assert has == t['id'], (width, t['id'], 'chosen by its name, and the keys are with', has)
        # A drag that begins on another star chooses nothing and gives it no keys (Codex: Enter then forged the star the drag began on).
        was = names[0]['id']; press(names[0]['x'], names[0]['y'], 300); other = p.evaluate("""id=>{const m=document.querySelector('.starmap').getBoundingClientRect();for(const e of document.querySelectorAll('.s-star')){if(e.dataset.id===id||e.dataset.id==='home')continue;const b=e.querySelector('.s-body').getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;
          if(x>m.left+70&&x<m.right-70&&y>m.top+90&&y<m.bottom-90&&document.elementFromPoint(x,y)?.closest('.s-star')===e)return [x,y,e.dataset.id]}return null}""", was)
        if other:
            drag(34, -22, (other[0], other[1])); p.wait_for_timeout(200)
            has = p.evaluate("()=>document.activeElement?.closest?.('.s-star')?.dataset.id??null"); assert p.locator(f'.starcard[data-id="{was}"]').count() and has in (None, was), (width, 'a drag from', other[2], 'left the card at', p.locator('.starcard').first.get_attribute('data-id'), 'and the keys with', has)
        # The name of a chosen star at the edge of the room is moved in, and lies over no other name (Codex: two names on each other, and a press on the one chose the other).
        clash = """()=>{const m=document.querySelector('.starmap').getBoundingClientRect(),n=document.querySelector('.s-star.is-picked .s-name').getBoundingClientRect(),out=[];if(n.left<m.left-1||n.right>m.right+1)out.push('cut off');
          for(const e of document.querySelectorAll('.s-star:not(.is-picked) .s-name')){const b=e.getBoundingClientRect();if(b.width&&Math.min(b.right,n.right)-Math.max(b.left,n.left)>1&&Math.min(b.bottom,n.bottom)-Math.max(b.top,n.top)>1)out.push(e.closest('.s-star').dataset.id)}return out}"""
        star('ghost.G')
        for edge in (lambda r: r['x']+16, lambda r: r['x']+r['width']-16):
            for _ in range(6):
                x = where('ghost.G')['x']; to = edge(room())
                if abs(x-to) < 6: break
                drag(max(-260, min(260, to-x)), 0); p.wait_for_timeout(300)
            at = where('ghost.G'); bad = p.evaluate(clash); assert (abs(at['x']-edge(room())) < 30 or not small) and not bad, (width, 'the chosen name at the edge of the room', at, bad)   # a wide room ends before the star is at its edge
        # After Tab away and back the chart itself has the keys: Enter there is Enter on the chosen star (Codex: nothing happened).
        if not small:
            p.evaluate("()=>document.querySelector('.starmap').focus()"); p.keyboard.press('Enter'); p.wait_for_timeout(250)
            assert p.evaluate("()=>!!document.activeElement?.closest?.('.starcard')") and p.locator('.starcard[data-id="ghost.G"]').count(), (width, 'Enter on the chart', p.evaluate("()=>document.activeElement?.className"))
        # What is pressed in the card is gone with it: the keys go to the star the new card shows (Codex: they fell to the page).
        lead = p.locator('.sc-leads [data-go]').first.get_attribute('data-go'); tap('.sc-leads [data-go]', 700)
        has = p.evaluate("()=>document.activeElement?.closest?.('.s-star')?.dataset.id??document.activeElement?.tagName"); assert p.locator(f'.starcard[data-id="{lead}"]').count() and has == lead, (width, 'after Leads to', lead, 'the keys are with', has)
        # The gap between the round buttons is the chart's, not theirs (Codex: a star in it could not be pressed).
        gap = p.evaluate("()=>{const a=document.querySelector('.z-home').getBoundingClientRect(),b=document.querySelector('.z-in').getBoundingClientRect();if(!a.width||!b.width)return null;const e=document.elementFromPoint(a.x+a.width/2,(a.bottom+b.top)/2);return !!e?.closest('.starmap')}"); assert gap in (None, True), (width, 'the gap between the buttons')
        # A press while the chart glides chooses what is under the finger then, not what the glide brings there (Codex). Made by the page, as the glide is 0,38 s.
        glid = p.evaluate("""async()=>{document.querySelector('.s-jump').click();await new Promise(r=>setTimeout(r,90));const m=document.querySelector('.starmap').getBoundingClientRect();
          const s=[...document.querySelectorAll('.s-star')].map(e=>({id:e.dataset.id,b:e.querySelector('.s-body').getBoundingClientRect()})).filter(q=>{const x=q.b.x+q.b.width/2,y=q.b.y+q.b.height/2;return q.id!=='home'&&x>m.left+60&&x<m.right-60&&y>m.top+90&&y<m.bottom-90&&document.elementFromPoint(x,y)?.closest('.s-star')?.dataset.id===q.id})[0];if(!s)return null;
          const x=s.b.x+s.b.width/2,y=s.b.y+s.b.height/2,o={clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:9,isPrimary:true,pointerType:'touch'},t=document.elementFromPoint(x,y),on=!!document.querySelector('.s-world.gliding');
          t.dispatchEvent(new PointerEvent('pointerdown',o));t.dispatchEvent(new PointerEvent('pointerup',o));t.dispatchEvent(new MouseEvent('click',{...o,detail:1}));return [s.id,document.querySelector('.starcard')?.dataset.id,on]}""")
        assert glid is None or glid[0] == glid[1], (width, 'pressed while it glides', glid); p.wait_for_timeout(450)
        # The lanes are a ring: a press on the gate beyond the first lane goes through it to the bridge beyond the last, and back.
        star('pack.L'); gate = p.evaluate("()=>{const b=document.querySelector('.s-gate[data-go=\"x7\"] circle:not(.s-hit)').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}"); r = room()
        if not (r['x']+12 < gate[0] < r['x']+r['width']-12): drag(max(-r['width']*.4, min(r['width']*.4, r['x']+r['width']*.3-gate[0])), 0); p.wait_for_timeout(300); gate = p.evaluate("()=>{const b=document.querySelector('.s-gate[data-go=\"x7\"] circle:not(.s-hit)').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}")
        press(gate[0], gate[1], 0)
        # The second press of two in a row lands where the chart has glided away to: it is no press of its own (Codex: it closed the card, or chose another star).
        # Made by the page itself, at once: from here the time between two presses can not be kept on a busy machine.
        p.evaluate("([x,y])=>{const m=document.querySelector('.starmap'),o={clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:7,isPrimary:true,pointerType:'touch'};m.dispatchEvent(new PointerEvent('pointerdown',o));m.dispatchEvent(new PointerEvent('pointerup',o));m.dispatchEvent(new MouseEvent('click',{...o,detail:1}))}", gate)
        for _ in range(25):
            if where('x7')['clear']: break
            p.wait_for_timeout(200)
        assert p.locator('.starcard[data-id="x7"]').count() and where('x7')['clear'], (width, 'through the gate', p.locator('.starcard').first.get_attribute('data-id') if p.locator('.starcard[data-id]').count() else None, where('x7'))
        assert p.evaluate("()=>{const a=document.querySelector('.s-gate[data-go=\"pack.L\"]');return !!a}"); inward()
        # The names of the lanes wait at the top of the room when the crowns are out of sight. A drag that begins on one moves the chart, and a press on it opens that way to play.
        if small and height > width:
            heads = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect();return [...document.querySelectorAll('.s-title')].map(e=>{const b=e.getBoundingClientRect();return {k:e.dataset.style,name:e.textContent,x:b.x+b.width/2,y:b.y+b.height/2,top:b.top-m.top,seen:b.left>m.left+4&&b.right<m.right-4}}).filter(t=>t.seen)}")
            assert heads and all(t['top'] < 12 for t in heads) and p.locator('.s-heads.pinned').count(), (width, 'the names of the lanes are not held at the top', heads)
            was = where('home'); card = p.locator('.starcard').first.get_attribute('data-id'); drag(-40, 30, (heads[0]['x'], heads[0]['y'])); now = where('home')
            assert abs(now['x']-was['x']+40) < 3 and abs(now['y']-was['y']-30) < 3 and p.locator('.starmap').count() and p.locator('.starcard').first.get_attribute('data-id') == card, (width, 'a drag from the name of a lane', was, now)
            t = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect();return [...document.querySelectorAll('.s-title')].map(e=>{const b=e.getBoundingClientRect();return {name:e.textContent,x:b.x+b.width/2,y:b.y+b.height/2,seen:b.left>m.left+4&&b.right<m.right-4}}).filter(t=>t.seen)[0]}")
            # A star behind the names is not there to be pressed: a press on the sky just under them chooses nothing (Codex).
            for _ in range(8):
                y = where('ghost.D')['y']; top = room()['y']
                if abs(y-top-14) < 5: break
                drag(0, max(-200, min(200, top+14-y))); p.wait_for_timeout(350)
            at = where('ghost.D'); assert abs(at['y']-room()['y']-14) < 6 and p.locator('.s-heads.pinned').count(), (width, 'ghost.D behind the names', at, room())
            press(at['x'], room()['y']+int(p.evaluate("()=>parseFloat(getComputedStyle(document.querySelector('.skyroom')).getPropertyValue('--band'))"))+9, 350); assert not p.locator('.starcard[data-id="ghost.D"]').count(), (width, 'a star behind the names was chosen')
            # And a press on the band of the names, between two of them, chooses nothing and changes nothing (Codex: a name behind it took the press).
            card = p.locator('.starcard').first.get_attribute('data-id'); free = p.evaluate("()=>{const m=document.querySelector('.starmap').getBoundingClientRect(),y=m.top+9;for(let x=m.left+12;x<m.right-12;x+=6)if(!document.elementFromPoint(x,y)?.closest('.s-title'))return [x,y];return null}")
            if free: press(free[0], free[1], 300); assert p.locator('.starcard').first.get_attribute('data-id') == card, (width, 'a press on the band of the names', card, p.locator('.starcard').first.get_attribute('data-id'))
            seat = p.evaluate("()=>document.querySelector('.s-world').style.transform")
            p.wait_for_timeout(500); press(t['x'], t['y'], 700); assert text('.techtree h2').strip().upper() == t['name'], (width, 'the name of a lane leads to', text('.techtree h2'))
            tap('.techtree .back'); assert p.locator('.starmap').count()
            # Back shows the part of the chart that was read, with or without a chosen star (Codex: it began again at what can be forged).
            assert p.evaluate("()=>document.querySelector('.s-world').style.transform") == seat, (width, 'back from a way to play', seat, p.evaluate("()=>document.querySelector('.s-world').style.transform")); inward()
        # From a star to how its way to play works, and back to the same star.
        star('ion.G'); tap('.starcard .to-style'); assert text('.techtree h2').strip() == 'Ion storm'; tidy('.techtree .pages *'); shot('ion')
        assert not p.locator('.tiers .on').count() and '0 on the board now' in text('.techtree .note') and p.locator('.tiers li').count() == 3 and p.locator('.tiers .later').count() == 1
        assert p.locator('.path li').count() == 11 and p.locator('.how li').count() == 3 and p.locator('.example .nr').count() >= 2
        tap('.techtree .back'); assert p.locator('.starcard[data-id="ion.G"]').count() and p.locator('.starmap').count(), 'back at the star'
        # A phone that is turned on that page comes back to the star in sight, under no name or button (Codex).
        if small:
            for size in ((height, width), (width, height)):
                tap('.starcard .to-style'); p.set_viewport_size({'width': size[0], 'height': size[1]}); p.wait_for_timeout(500); tap('.techtree .back', 900)
                under = p.evaluate("""()=>{const e=document.querySelector('.s-star[data-id="ion.G"]'),b=e.querySelector('.s-body').getBoundingClientRect(),n=e.querySelector('.s-name').getBoundingClientRect(),m=document.querySelector('.starmap').getBoundingClientRect(),band=document.querySelector('.s-heads.pinned')?parseFloat(getComputedStyle(document.querySelector('.skyroom')).getPropertyValue('--band')):0,out=[];
                  if(n.top<m.top+band||b.bottom>m.bottom||n.left<m.left||n.right>m.right)out.push('out of the room');for(const c of document.querySelectorAll('.s-jump:not([hidden]):not(.shy),.minimap,.zoom button')){const q=c.getBoundingClientRect();if(q.width&&getComputedStyle(c).display!=='none'&&Math.min(q.right,Math.max(b.right,n.right))-Math.max(q.left,Math.min(b.left,n.left))>0&&Math.min(q.bottom,b.bottom)-Math.max(q.top,n.top)>0)out.push('under '+c.className)}return out}""")
                assert p.locator('.starcard[data-id="ion.G"]').count() and not under, (width, size, 'turned on the page of a way to play', under)
        tap('.starcard .to-style'); tap('.path [data-star="ion.M"]'); assert p.locator('.starcard[data-id="ion.M"]').count() and where('ion.M')['clear']; tap('.techtree .x'); assert text('.techtree h2').strip() == 'Ion storm'; tap('.to-chart'); assert p.locator('.starmap').count(); tap('.techtree .x'); tap('.techtree .back'); tap('.techtree .x')
        assert p.locator('.menu .grow').is_visible()
        # The two ways to play that the tree opens say so.
        tap('.menu .grow'); star('ghost.G'); tap('.starcard .to-style'); assert 'tech tree opens' in text('.sealed'); tidy('.techtree .pages *'); tap('.techtree .back'); tap('.techtree .x')
        # What was forged in the first tree is there, with its cores.
        p.evaluate("()=>{const g=fleetGame.state;g.records.tree={cores:37,at:{pack:3,carrier:3,ion:3,crew:1,siege:1,toaster:4}};fleetGame.state=g}"); p.reload(); ready()
        assert game('g.records.tree') == forged('pack.G', 'pack.B', 'pack.D', 'carrier.G', 'carrier.B', 'carrier.D', 'ion.G', 'ion.B', 'ion.D', 'crew.G', 'siege.G', cores=37), game('g.records.tree')
        tap('#menu'); assert '37' in text('.menu .grow .able') and p.evaluate('fleetGame.T.taken(fleetGame.state.records)') == 11; tap('.menu .grow'); assert text('.techtree .taken') == '11 of 104'; assert p.locator('.s-star.is-own').count() == 12 and p.locator('.s-star.is-able').count() > 12; chart(); shot('carried')
        # The stars to forge are one tap away, one after the other, and each comes to the middle.
        n = int(text('.s-jump b')); seen = set()
        for _ in range(3): tap('.s-jump', 520); id = p.locator('.starcard').get_attribute('data-id'); seen.add(id); assert p.locator('.forge:not(.poor)').count() and where(id)['clear'], (width, id)
        assert len(seen) == 3 and n == p.locator('.s-star.is-able').count()
        # One of two: both can be forged, the first is in use, and the other is lit before a war begins.
        p.evaluate("()=>{fleetGame.state.records.tree.cores=60}"); star('pack.FA'); assert 'One of two' in text('.starcard p'); tap('.forge'); assert 'In use' not in text('.sc-have') and 'Yours' in text('.sc-have')
        star('pack.FB'); tap('.forge'); assert game('g.records.tree.lit') == {'pack.fork': 'pack.FA'} and p.locator('.s-star.is-dark[data-id="pack.FB"]').count() and 'Use this instead of Bared teeth' in text('.light'); chart()
        tap('.light'); assert game('g.records.tree.lit') == {'pack.fork': 'pack.FB'} and 'In use' in text('.sc-have') and p.locator('.s-star.is-dark[data-id="pack.FA"]').count(); assert game('g.records.tree.cores') == 36
        p.reload(); ready(); assert game('g.records.tree.lit') == {'pack.fork': 'pack.FB'}
        # In a war it stays as it is.
        p.evaluate("()=>{const g=fleetGame.state;g.battle=3;g.best=3;fleetGame.state=g}"); tap('#menu'); tap('.menu .grow'); star('pack.FA'); assert not p.locator('.light').count() and 'before your next war' in text('.sc-why'); tap('.techtree .x'); tap('.menu .x')
        # A press on the star that is needed brings its card, with Forge where the finger was: a second press there forges nothing (Codex lost 12 cores so).
        put(forged('pack.G', 'pack.B', cores=500)); tap('#menu'); tap('.menu .grow')
        for gap, dx in ((90, 20), (400, 0), (137, 32)):
            star('pack.LA'); assert 'Needs' in text('.sc-why'); b2 = p.locator('.sc-why [data-go="pack.FA"]').bounding_box(); x, y = b2['x']+b2['width']/2, b2['y']+b2['height']/2
            press(x, y, gap); press(x+dx, y, 500); assert game('g.records.tree.cores') == 500 and p.locator('.starcard[data-id="pack.FA"]').count() and p.locator('.forge').count(), (width, gap, 'a double tap forged', game('g.records.tree'))
        # A finger that rests on the name before it lets go: Forge is counted from when it came up, and the whole of it answers
        # at the same time (Codex: 300 ms held and 280 ms more, 32 px aside forged and the same spot did not).
        def held(x, y, ms):
            if small: fingers([(x, y)], 'touchStart'); p.wait_for_timeout(ms); fingers([], 'touchEnd')
            else: p.mouse.move(x, y); p.mouse.down(); p.wait_for_timeout(ms); p.mouse.up()
        for dx in (0, 32):
            star('pack.LA'); b2 = p.locator('.sc-why [data-go="pack.FA"]').bounding_box(); x, y = b2['x']+b2['width']/2, b2['y']+b2['height']/2
            held(x, y, 300); p.wait_for_timeout(250); press(x+dx, y, 700); assert game('g.records.tree.cores') == 500 and p.locator('.starcard[data-id="pack.FA"]').count() and p.locator('.forge').count(), (width, dx, 'a press after a held one forged', game('g.records.tree'))
        # And a second press on Forge does not go on to use the star in place of the other.
        # After that wait the whole button answers, and not only the part away from the finger (Codex: 500 ms and 32 px forged, the same spot did not).
        star('pack.LA'); b2 = p.locator('.sc-why [data-go="pack.FA"]').bounding_box(); x, y = b2['x']+b2['width']/2, b2['y']+b2['height']/2; press(x, y, 700); press(x, y, 500)
        assert game('g.records.tree.cores') == 488 and game('g.records.tree.own["pack.FA"]') == 1, (width, 'Forge did not answer after the wait', game('g.records.tree'))
        # «to forge» is aside exactly while it lies over the name of the chosen star, also after a forge has made it wider or narrower,
        # and it is then out of the way of Tab (Codex: «10 to forge» took the press on a name that «8 to forge» left free).
        aside = lambda: p.evaluate("""()=>{const j=document.querySelector('.s-jump'),n=document.querySelector('.s-star.is-picked:not(.no-name) .s-name');if(!j||j.hidden)return null;const q=j.getBoundingClientRect(),r=n?.getBoundingClientRect();
          const over=!!r&&r.width>0&&q.width>0&&Math.min(q.right,r.right)>Math.max(q.left,r.left)&&Math.min(q.bottom,r.bottom)>Math.max(q.top,r.top);return [over,j.classList.contains('shy'),j.inert]}""")
        a = aside(); assert a is None or a[0] == a[1] == a[2], (width, 'to forge and the name of the chosen star', a)
        # Nor one a little beside it: the whole button waits (Codex got through 32 px away).
        for dx in (0, 32):
            star('pack.FB'); b2 = p.locator('.forge').bounding_box(); x, y = b2['x']+b2['width']/2, b2['y']+b2['height']/2; press(x, y, 420); press(x+dx, y, 500)
            assert game('g.records.tree.lit') == {'pack.fork': 'pack.FA'} and game('g.records.tree.own["pack.FB"]') == 1, (width, dx, 'a double tap on Forge lit the other one', game('g.records.tree'))
            if not dx: p.evaluate("()=>{const t=fleetGame.state.records.tree;delete t.own['pack.FB'];t.cores=500}"); tap('.techtree .x'); tap('.menu .grow')
        # What follows one of the two waits while the other is in use, and says so.
        star('pack.RB'); tap('.forge'); assert p.locator('.s-star.is-dark[data-id="pack.RB"]').count() and 'waits for' in text('.sc-why') and 'Slippery' in text('.sc-why'); chart()
        # A long text, the way onward and Forge in one card: every button is whole (Codex saw half of «Siege masters»), and the crown it leads to is not under a button of the chart.
        put(forged('siege.G', 'siege.B', cores=500)); tap('.techtree .x'); tap('.menu .grow'); star('siege.D'); chart(); assert p.locator('.forge:not(.poor)').count(); tap('.sc-leads [data-go="siege.M"]', 600); assert p.locator('.starcard[data-id="siege.M"]').count() and 'and either' in text('.sc-why')
        put(forged('siege.G', 'siege.B', 'siege.D', 'siege.FA', 'siege.LA', 'siege.M', cores=500)); tap('.techtree .x'); tap('.menu .grow'); star('siege.M'); tap('.sc-leads [data-go="siege.C"]', 600); assert where('siege.C')['clear'], (width, 'the crown is under something', where('siege.C')); chart()
        # The way round through a page and back: the chart is read again, and says what was forged on the way (Codex saw the old cores and an old Forge).
        put(forged(cores=10)); tap('.techtree .x'); tap('.menu .grow'); star('pack.G'); assert p.locator('.forge:not(.poor)').count(); tap('.starcard .to-style'); tap('.path [data-star="pack.G"]'); tap('.forge')
        assert game('g.records.tree') == forged('pack.G', lit={}) or game('g.records.tree') == forged('pack.G'); tap('.techtree .x'); assert text('.techtree h2').strip() == 'Wolf pack' and p.locator('.path li.own').count() == 1; tap('.techtree .x')
        assert p.locator('.starmap').count() and text('.techtree .taken') == '1 of 104' and text('.techtree .cores b') == '0' and not p.locator('.forge').count() and 'Yours' in text('.sc-have') and p.locator('.s-star.is-own[data-id="pack.G"]').count(), (width, 'the chart is an old one')
        tap('.techtree .x'); assert p.locator('.menu .grow').is_visible()
        # From a page to the chart, Forge comes up where «Show in the star chart» was: a second press there, or beside it, forges nothing (Codex: 420 ms and 32 px).
        # The press that brought the chart is guarded for 650 ms near its point, and the card for 550 ms from when it is there: between
        # the two a press 32 px aside went through (Codex, 640 ms). A machine at work cannot time a press, so the gap is read from the
        # page, and a try that came too late to tell is made again.
        told = hit = False
        for dx, gap in ((0, 420), (32, 420), (32, 565), (32, 565), (32, 565), (32, 565)):
            if gap > 500 and (told or not hit): continue
            put(forged(cores=37)); p.evaluate("()=>{window.__d=[];window.__dl??=(addEventListener('pointerdown',e=>window.__d.push(e.timeStamp),true),1)}"); tap('.menu .grow'); star('pack.G'); fb = p.locator('.forge').bounding_box(); tap('.starcard .to-style'); p.wait_for_timeout(300); b2 = p.locator('.to-chart').bounding_box()
            # A point that is on both buttons, where there is one.
            l, r, t, u = max(fb['x'], b2['x']), min(fb['x']+fb['width'], b2['x']+b2['width']), max(fb['y'], b2['y']), min(fb['y']+fb['height'], b2['y']+b2['height'])
            x, y = ((l+r)/2-dx/2, (t+u)/2) if r-l > 40 and u > t else (b2['x']+b2['width']/2, b2['y']+b2['height']/2)
            press(x, y, gap)
            if gap < 500: hit = p.evaluate("([x,y])=>!!document.elementFromPoint(x,y)?.closest('.forge')", [x+dx, y]); assert hit or width not in (390, 360), (width, dx, 'Forge is not where Show in the star chart was', fb, b2)
            press(x+dx, y, 600); went = p.evaluate("()=>window.__d.at(-1)-window.__d.at(-2)"); assert p.locator('.starmap').count(), (width, dx)
            late = gap > 500 and went > 635; told = told or gap > 500 and 590 < went <= 635
            assert late or game('g.records.tree.cores') == 37, (width, dx, round(went), 'a double tap on the way to the chart forged', game('g.records.tree'))
            if dx and hit and not late: press(x+dx, y, 700); assert game('g.records.tree.cores') == 27, (width, 'Forge did not answer after the wait by the way of the page', game('g.records.tree'))
            # Back the way it came: the chart, the page, the chart, the menu.
            for _ in range(4):
                if p.locator('.menu .grow').is_visible(): break
                tap('.techtree .x')
            assert p.locator('.menu .grow').is_visible(), (width, dx)
        tap('.menu .x')
        # All of it forged: every star is lit or waits, and nothing is left to buy.
        p.evaluate("()=>{const {T}=fleetGame,rec={tree:{v:2,cores:9,own:Object.fromEntries(T.stars.filter(s=>s.id!=='home').map(s=>[s.id,1])),lit:{}}};T.tidy(rec);fleetGame.state.records.tree=rec.tree}")
        tap('#menu'); assert '104 of 104' in text('.menu .grow'); tap('.menu .grow'); assert p.locator('.s-star.is-own').count() == 105-8-7-8 and p.locator('.s-star.is-dark').count() == 15+8 and p.locator('.s-jump').is_hidden(); tap('.minimap', 600); shot('all'); inward()
        if not small:
            # With keys: the arrows go from star to star, Enter goes to what the star offers, Escape back, and Tab stays in the sheet.
            tap('.z-home', 500); p.locator('.starmap').focus(); p.keyboard.press('ArrowUp'); first = p.evaluate("document.activeElement.dataset.id"); assert first and p.locator(f'.starcard[data-id="{first}"]').count(), first
            walked = {first}
            for key in ('ArrowUp', 'ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowUp', 'ArrowUp'):
                p.keyboard.press(key); p.wait_for_timeout(420); id = p.evaluate("document.activeElement.dataset.id"); assert id and where(id)['clear'], (key, id); walked.add(id)
            assert len(walked) >= 5, walked; p.keyboard.press('Enter'); assert p.evaluate("!!document.activeElement.closest('.starcard')"); p.keyboard.press('Escape'); assert p.evaluate("document.activeElement.dataset.id") == id and p.locator('.starmap').count()
            k = zoom(); p.keyboard.press('-'); p.wait_for_timeout(450); assert zoom() < k; p.keyboard.press('Home'); p.wait_for_timeout(450); assert p.evaluate("document.activeElement.dataset.id") == 'home'
            stops = set()
            for _ in range(12): p.keyboard.press('Tab'); assert p.evaluate("!!document.activeElement.closest('#sheet')"), 'Tab left the sheet'; stops.add(p.evaluate("document.activeElement.className.baseVal??document.activeElement.className"))
            assert {'starmap', 'minimap', 'z-home', 'z-in', 'z-out'} <= {c.split(' ')[0] for c in stops} and any('x' in c.split(' ') for c in stops), stops
            p.keyboard.press('Escape'); p.wait_for_timeout(400); assert p.locator('.menu .grow').is_visible()
            # A crown forged with the keys: the card has no button left, and the keys go on from the star (Codex: they were lost on the page).
            p.evaluate("()=>{const {T}=fleetGame,rec={tree:{v:2,cores:45,own:Object.fromEntries(T.stars.filter(s=>s.style==='pack'&&s.slot!=='C').map(s=>[s.id,1])),lit:{}}};T.tidy(rec);fleetGame.state.records.tree=rec.tree}")
            tap('.menu .grow'); star('pack.C'); p.locator('.forge').focus(); p.keyboard.press('Enter'); p.wait_for_timeout(300); assert game('g.records.tree.own["pack.C"]') == 1 and p.evaluate("document.activeElement.dataset.id") == 'pack.C', p.evaluate("document.activeElement.outerHTML.slice(0,80)")
            p.keyboard.press('ArrowDown'); p.wait_for_timeout(420); assert p.evaluate("document.activeElement.dataset.id") not in (None, 'pack.C'); p.keyboard.press('Escape'); p.wait_for_timeout(400); assert p.locator('.menu .grow').is_visible()
            p.evaluate("()=>{const {T}=fleetGame,rec={tree:{v:2,cores:9,own:Object.fromEntries(T.stars.filter(s=>s.id!=='home').map(s=>[s.id,1])),lit:{}}};T.tidy(rec);fleetGame.state.records.tree=rec.tree}"); tap('.menu .grow')
        # Other sizes than those of the parts, and a phone that is turned with the chart open.
        star('wall.D'); sizes = {360: ((320, 568), (600, 900), (640, 360)), 844: ((667, 375), (740, 360), (915, 412), (390, 844)), 390: ((412, 915), (844, 390)), 1440: ((1024, 768), (1920, 1080), (800, 600))}.get(width, ())
        for size in sizes:
            p.set_viewport_size(dict(width=size[0], height=size[1])); p.wait_for_timeout(450); chart(); assert p.locator('.starcard[data-id="wall.D"]').count() and where('wall.D')['clear'], (width, size, 'the star went away')
            if size == sizes[-1]: shot(f'{size[0]}x{size[1]}')
        tap('.techtree .x'); tap('.menu .x')
    if part == 'forge':
        # A battle that is won with a synergy at work finds its module, once, and pays.
        p.evaluate(JOURNEY, [3, 300, 9]); p.evaluate("""()=>{const g=fleetGame.state,{R}=fleetGame;let id=0;const c=(kind,...modules)=>{g.cards.push({id:++id,kind,level:9,modules});return id;};g.cards=[];delete g.records.tree;
          const l=[c('destroyer'),c('destroyer'),c('destroyer'),c('battleship')];g.uid=id;g.flag={level:9,modules:[]};g.front=[...l.map(id=>({id,modules:[]}))];g.back=[null,null,null];g.wings=[null,null];g.hand=l;g.pile=[];g.rest=[];R.mend(g);fleetGame.state=g;fleetGame.to('elite',1,.2)}""")
        battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(900); shot('found')
        assert 'Wolf pack worked' in text('.learnt') and '+3 cores' in text('.mint'); assert game("g.records.tree") == forged('pack.G', cores=3) and game("g.cards.filter(c=>c.kind==='packlink').length") == 1
        assert p.locator('.learnt').bounding_box()['height'] < 90; tap('.learnt'); assert 'Wolf pack' in text('.techtree h2') and p.locator('.path li.own').count() == 1; tap('.techtree .x'); assert p.locator('#result .next').is_visible()
        # Forged along the lanes, and a second tap buys nothing more.
        p.evaluate("()=>{const g=fleetGame.state;g.gifts=null;delete g.spent;delete g.map;g.records.tree.cores=41;fleetGame.state=g}"); p.reload(); ready(); p.evaluate("()=>{const g=fleetGame.state;delete g.map;fleetGame.state=g;document.querySelector('#menu').click()}"); p.wait_for_timeout(700); assert '41' in text('.menu .grow em'); tap('.menu .grow')
        star('pack.G'); tap('.sc-leads [data-go="pack.B"]', 600); assert where('pack.B')['clear']; tap('.forge'); assert game('g.records.tree') == forged('pack.G', 'pack.B', cores=26); assert p.locator('.techtree .taken').inner_text() == '2 of 104' and p.locator('.techtree .cores b').inner_text() == '26'; shot('forged')
        tap('.sc-leads [data-go="pack.D"]', 800); b2 = p.locator('.forge').bounding_box(); x, y = b2['x']+b2['width']/2, b2['y']+b2['height']/2
        p.evaluate("()=>{const g=fleetGame.state;g.records.tree.cores=90}")
        if small: p.touchscreen.tap(x, y); p.touchscreen.tap(x, y)
        else: p.mouse.dblclick(x, y)
        p.wait_for_timeout(600); assert game('g.records.tree') == forged('pack.G', 'pack.B', 'pack.D', cores=65), game('g.records.tree'); assert 'Yours' in text('.sc-have')
        # What is forged works at once: the board counts again when the chart is closed.
        star('x7'); assert 'Needs' in text('.sc-why'); p.evaluate("()=>{fleetGame.state.records.tree.own['line.G']=1;fleetGame.state.records.tree.own['line.R']=1;fleetGame.state.records.tree.own['pack.L']=1}"); was = game('R.command(g)')
        tap('.techtree .x'); tap('.menu .grow'); star('x7'); tap('.forge'); assert game('R.command(g)') == was+1; tap('.techtree .x'); tap('.menu .x'); assert text('#command b').endswith(f'/{was+1}'), text('#command b')
        # Prices in Refit are read again when the tree changes them: what a button says is what it takes (Codex paid 150 for what said 141).
        before = game('({tree:g.records.tree,level:g.flag.level,scrap:g.scrap})')
        said = lambda: int(re.search(r'for (\d+) scrap', p.locator('#build .raise[data-id="0"]').get_attribute('aria-label')).group(1)); takes = lambda: game('R.price(g,g.flag)')
        p.evaluate("()=>{const g=fleetGame.state;g.flag.level=6;g.scrap=5000;g.records.tree={v:2,cores:10,own:{'ion.G':1,'ion.R':1,'wall.G':1,'wall.L':1},lit:{}};fleetGame.state=g}"); build(p); dear = takes(); assert said() == dear
        tap('#build .menu'); tap('.menu .grow'); star('x4'); tap('.forge'); tap('.techtree .x'); tap('.menu .x'); assert takes() < dear and said() == takes(), (width, 'Refit says', said(), 'and takes', takes())
        tap('#build .menu'); tap('.menu .wipe'); tap('.menu .wipe'); tap('.menu .x'); assert takes() == dear and said() == dear, (width, 'after the reset Refit says', said(), 'and takes', takes())
        was = game('g.scrap'); tap('#build .raise[data-id="0"]'); assert game('g.scrap') == was-dear; board(p)
        p.evaluate("b=>{const g=fleetGame.state;g.records.tree=b.tree;g.flag.level=b.level;g.scrap=b.scrap;fleetGame.state=g}", before)
        # A new war may begin with a blueprint, and the chart is one tap from there and back.
        tap('#menu'); tap('.menu .again'); assert p.locator('[data-plan]').count() == 2; tap('[data-plan=pack]'); assert 'Target link' in text('.plans p'); tidy('.plans *'); shot('setup')
        tap('.to-tree'); assert p.locator('.starmap').count(); tap('.techtree .x'); assert p.locator('[data-plan=pack][aria-pressed=true]').count() == 1; p.wait_for_timeout(700); tap('.setup .over', 900)
        assert game('g.blueprint') == 'pack' and game("g.cards.filter(c=>c.kind==='packlink').length") == 1 and game('g.records.tree.cores') == 55 and game('R.command(g)') == game('R.command({...g,records:{}})')+1
        # From the synergies to the page and back to where one was.
        tap('#menu'); tap('.menu .combine'); assert p.locator('.combos section').count() == 7 and 'Broadside' in text('.combos .sets') and 'Ghost fleet' not in text('.combos .sets'), 'a way to play that is not open is not listed'
        p.evaluate("document.querySelector('#sheet .pages').scrollTop=150"); q = '.combos section:nth-child(2) .to-style'; name = text(q); tap(q); assert text('.techtree h2') in name; shot('from'); tap('.techtree .x')
        assert p.locator('#sheet.combos').count() and p.locator(f'{q}:focus').count(); tap('.combos .x'); assert p.locator('.menu .grow').is_visible()
        # Reset asks once, and then it is empty. What the deck has stays.
        tap('.menu .wipe'); assert 'gone for good' in text('.menu .wipe') and game('g.records.tree.cores') == 55; tap('.menu .wipe', 900); assert game('g.records.tree') == forged() and not p.locator('.menu .wipe').count() and game("g.cards.some(c=>c.kind==='packlink')")
        p.reload(); ready(); assert game('g.records.tree') == forged()
    if part == 'over':
        # When the war is lost, the chart is one tap away and leads back.
        p.evaluate("""()=>{const g=fleetGame.state,{R}=fleetGame;Object.assign(g,{battle:4,best:4});g.run.cores=12;g.records.tree={v:2,cores:12,own:{'pack.G':1},lit:{}};R.end(g,4,'Storm coven',35);fleetGame.state=g}"""); p.reload(); p.wait_for_selector('#result.over', timeout=60000); p.wait_for_timeout(1000); shot('over')
        assert '+12 cores' in text('.harvest'); tap('.harvest'); assert p.locator('.s-star').count() == 105; chart(); star('ion.G'); tap('.forge'); tap('.techtree .x'); assert p.locator('#result.over .next').is_visible() and not p.locator('#sheet').is_visible()
        assert 'You have 2.' in text('.harvest') and not p.locator('.harvest.ready').count() and p.locator('.harvest:focus').count(), text('.harvest')
        # The war is over, so one of two may be changed.
        p.evaluate("()=>{const t=fleetGame.state.records.tree;t.own['pack.FA']=t.own['pack.FB']=1;t.lit={'pack.fork':'pack.FA'}}"); tap('.harvest'); star('pack.FB'); tap('.light'); assert game('g.records.tree.lit') == {'pack.fork': 'pack.FB'}; tap('.techtree .x')
    if part == 'daily':
        # A daily run brings nothing home. The chart in its menu is the player's own.
        p.evaluate("()=>{const g=fleetGame.R.fresh();g.records.tree={v:2,cores:12,own:{'pack.G':1},lit:{}};fleetGame.state=g}"); p.reload(); ready(); tap('#menu')
        p.locator('.menu .grow').scroll_into_view_if_needed(); box = p.locator('.menu .grow').bounding_box(); x, y = box['x']+box['width']/2, box['y']+box['height']/2
        if small: p.touchscreen.tap(x, y); p.wait_for_timeout(220); p.touchscreen.tap(x, y)
        else: p.mouse.click(x, y); p.wait_for_timeout(220); p.mouse.click(x, y)
        p.wait_for_timeout(600); assert p.locator('.starmap').count() and p.locator('.starcard.sc-idle').count(), 'a second tap went on to a star'; tap('.techtree .x'); tap('.menu .daily'); tap('.daily-sheet .start', 1500); ready()
        assert game('g.daily') and not game('g.records.tree'); tap('#menu'); assert '12' in text('.menu .grow em') and not p.locator('.menu .wipe').count(); tap('.menu .grow'); assert 'your own war' in text('.starcard.sc-idle') and p.locator('.s-star.is-own').count() == 2
        star('ion.G'); tap('.forge')
        assert not game('g.records.tree') and p.evaluate("JSON.parse(localStorage.getItem('armada-fleet-deck-1')).records.tree") == forged('pack.G', 'ion.G', cores=2)
        tap('.techtree .x'); tap('.menu .x'); battle(p); p.evaluate('fleetGame.skip()'); p.wait_for_selector('#result .next:not([disabled])', timeout=60000); p.wait_for_timeout(700); assert not p.locator('.mint,.learnt').count() and not game('g.run.cores') and not game('g.records.tree')
    cx.close()


COUNTER = """window.GC=[];window.GCCALLS=0;window.goatcounter={count(v){window.GCCALLS++;if(window.GCTHROWS)throw new DOMException('The operation is insecure.','SecurityError');window.GC.push(v)}};"""


def count(width, height, b, errors):
    """What GoatCounter is told beside the visit: one fleet-again when a new war is begun after one that ended, once for a page. Its script is kept out and a stand-in notes what the game hands it, so nothing is sent."""
    small = min(width, height) < 700
    def page(counter=True, more=''):
        # No service worker: what it fetches goes past the route, and at the public address the script must stay out.
        cx = b.new_context(viewport={'width': width, 'height': height}, has_touch=small, is_mobile=small, service_workers='block'); cx.route(lambda u: 'zgo.at' in u or 'goatcounter.com' in u, lambda r: r.abort())
        if counter: cx.add_init_script(COUNTER+more)
        p = cx.new_page(); p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'zgo.at' not in m.location.get('url', '') else None)
        p.goto(GAME); p.wait_for_function('window.fleetGame?.R', timeout=60000)
        return cx, p
    def tap(p, q, ms=720): e = p.locator(q).first; e.scroll_into_view_if_needed(); (e.tap if small else e.click)(); p.wait_for_timeout(ms)
    sent = lambda p: p.evaluate('window.GC??null')
    end = lambda won: """()=>{const g=fleetGame.state,{R}=fleetGame;Object.assign(g,{battle:4,best:4});R.end(g,4,'Storm coven',35,WON);fleetGame.state=g}""".replace('WON', 'true' if won else 'false')
    def ended(p, won=False): p.evaluate(end(won)); p.reload(); p.wait_for_selector('#result .next', timeout=60000); p.wait_for_function("document.querySelector('#result .next:not([disabled])')", timeout=9000)
    def setup(p, q): tap(p, q); p.wait_for_selector('.setup .over'); p.wait_for_timeout(700)
    def anew(p, q='#result .next'): setup(p, q); tap(p, '.setup .over', 900); assert not p.evaluate('!!fleetGame.state.over') and p.evaluate('fleetGame.state.battle') == 0, 'no new war'
    def today(p, confirm=False):
        """Begin today's war from its sheet, which is open. With a run of today in flight the sheet asks first."""
        if confirm: tap(p, '.daily-sheet .restart'); p.wait_for_timeout(300)
        tap(p, '.daily-sheet .start', 1500); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); assert p.evaluate('!!fleetGame.state.daily&&!fleetGame.state.over'), 'no daily run'
    one = [{'path': 'fleet-again', 'title': 'Armada Fleet: a new war after one that ended', 'event': True}]
    # A war that was lost, and a new one: told once, as an event under its own name. The war after that one, on the same page, adds nothing.
    cx, p = page(); assert sent(p) == [], sent(p); ended(p); assert sent(p) == []; anew(p); assert sent(p) == one, sent(p)
    p.evaluate(end(False)); p.wait_for_timeout(300); tap(p, '#menu'); anew(p, '.menu .again'); assert sent(p) == one, sent(p); cx.close()
    # A war that was won is one that ended.
    cx, p = page(); ended(p, True); anew(p); assert sent(p) == one, sent(p); cx.close()
    # A fleet that still flies and is given up for a new one is no war that ended.
    cx, p = page(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(500); tap(p, '#menu'); anew(p, '.menu .again'); assert sent(p) == [], sent(p); cx.close()
    # Today's war begun from a war that ended is one too. Given up while it flies and begun again it is not, on a page of its own; ended and begun again it is.
    cx, p = page(); ended(p); setup(p, '#result .next'); tap(p, '.setup .daily'); p.wait_for_selector('.daily-sheet .start'); p.wait_for_timeout(700); today(p); assert sent(p) == one, sent(p)
    p.reload(); p.wait_for_function('window.fleetGame?.theatre', timeout=60000); p.wait_for_timeout(500); assert sent(p) == [] and p.evaluate('!!fleetGame.state.daily')
    tap(p, '#menu'); tap(p, '.menu .daily'); p.wait_for_selector('.daily-sheet .restart'); p.wait_for_timeout(700); today(p, confirm=True); assert sent(p) == [], sent(p)
    p.evaluate(end(False)); p.reload(); p.wait_for_selector('#result .next', timeout=60000); p.wait_for_function("document.querySelector('#result .next:not([disabled])')", timeout=9000); assert p.evaluate('!!fleetGame.state.daily&&!!fleetGame.state.over')
    tap(p, '#result .next'); p.wait_for_selector('.daily-sheet .start'); p.wait_for_timeout(700); today(p); assert sent(p) == one, sent(p); cx.close()
    # A counter that throws is asked once and the new war begins all the same. So it does with none at all.
    cx, p = page(more='window.GCTHROWS=1;'); ended(p); anew(p); assert sent(p) == [] and p.evaluate('GCCALLS') == 1, (sent(p), p.evaluate('GCCALLS')); cx.close()
    cx, p = page(counter=False); ended(p); anew(p); assert sent(p) is None
    # A counter that comes late is told of the next war that is begun after one that ended.
    p.evaluate(COUNTER); p.evaluate(end(False)); p.wait_for_timeout(300); tap(p, '#menu'); anew(p, '.menu .again'); assert sent(p) == one, sent(p); cx.close()


class Browser:
    """A browser whose pages know the deck."""
    def __init__(self, b): self.b = b
    def new_context(self, **how): c = self.b.new_context(**how); c.set_default_timeout(15000); c.add_init_script(DEALT); return c
    def new_page(self, **how): p = self.b.new_page(**how); p.set_default_timeout(15000); p.add_init_script(DEALT); return p


def run(part):
    errors = []
    with sync_playwright() as pw:
        b = launch(pw); part(Browser(b), errors); b.close()
    assert not errors, errors


if __name__ == '__main__':
    Path('review').mkdir(exist_ok=True)
    phone_, desk_ = (390, 844), (1440, 900)
    parts = dict(hands=[partial(hands, *size) for size in (phone_, (360, 640), (411, 857), (640, 360), (844, 390), desk_)], visits=[partial(visits, *size) for size in (phone_, (360, 640), (411, 923), (844, 390), desk_)], freight=[partial(freight, *size) for size in (phone_, (360, 640), (844, 390), desk_)], count=[partial(count, *size) for size in (phone_, desk_)], over=[partial(over, *size) for size in (phone_, (360, 640), (844, 390), desk_)], first=[first], tree=[partial(techtree, *size, part) for size in (phone_, (360, 640), (844, 390), desk_) for part in ('pages', 'forge', 'over', 'daily')], daily=[partial(daily, *size, part) for size in (phone_, (360, 640), (844, 390), desk_) for part in ('begin', 'end', 'days', 'swap', 'broken')], point=[partial(point, *size) for size in (phone_, (360, 640), (844, 390), desk_)], finds=[partial(finds, *size) for size in (phone_, (360, 640), (844, 390), desk_)], admirals=[partial(admirals, *size) for size in (phone_, (360, 640), (844, 390), desk_)], wear=[partial(wear, *size) for size in (phone_, (360, 640), (844, 390), desk_)], combos=[partial(combos, *size) for size in (phone_, (360, 640), (844, 390), desk_)], rows=[partial(rows, *size) for size in (phone_, (360, 640), (844, 390), desk_)], roll=[partial(roll, *size) for size in (phone_, (360, 640), (844, 390), desk_)], haul=[partial(haul, *size) for size in (phone_, (360, 640), (844, 390), desk_)], lay=[partial(lay, *size) for size in (phone_, (360, 640), (844, 390), desk_)]+[partial(lay, *phone_, calm=True)], chance=[partial(chance, *size) for size in (phone_, (360, 640), (844, 390), desk_)], fair=[partial(fair, *size) for size in (phone_, (360, 640), (844, 390), desk_)]+[partial(fair, *phone_, way='alone')], undo=[partial(undo, *size) for size in (phone_, (360, 640), desk_)], app=[partial(app, *size) for size in (phone_, desk_)],
                 modules=[partial(modules, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 deck=[partial(deck, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 refit=[partial(refit, *size) for size in (phone_, (360, 640), (844, 390), desk_)]+[partial(refit, 391, 844, calm=True)],
                 habit=[partial(habit, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 codex=[partial(codex, *size) for size in (phone_, (360, 640), desk_)],
                 history=[partial(history, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 records=[partial(records, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 erase=[partial(erase, *size) for size in (phone_, (360, 640), (844, 390), desk_)], backup=[partial(backup, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 ships=[partial(ships, *size) for size in (phone_, desk_)], replay=[partial(replay, *size) for size in (phone_, (844, 390), desk_)], fly=[desk, phone],
                 report=[partial(report, *size) for size in (phone_, desk_)],
                 follow=[partial(follow, *size) for size in (phone_, (844, 390), desk_)], swap=[partial(swap, *size) for size in (phone_, (360, 640), (844, 390), desk_)], brain=[partial(brain, *size) for size in (phone_, (844, 390), desk_)],
                 grip=[partial(grip, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 hand=[partial(hand, *size) for size in (phone_, (360, 640), (844, 390), desk_)], cloak=[partial(cloak, *size) for size in (phone_, (844, 390), desk_)],
                 shop=[partial(shop, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 wings=[partial(wings, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 module=[partial(module, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 ahead=[partial(ahead, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 journey=[partial(journey, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 war=[partial(war, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 chase=[partial(chase, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 campaign=[partial(campaign, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 lens=[partial(lens, *size) for size in (phone_, (411, 857), (360, 640), (844, 390), desk_)],
                 edges=[partial(edges, *size) for size in (phone_, (360, 800), (360, 640), (411, 834), (844, 390), (800, 360), desk_)],
                 stuck=[partial(stuck, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 choice=[partial(choice, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 leaving=[partial(leaving, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 atlas=[partial(atlas, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 pages=[partial(pages, *size) for size in (phone_, (360, 640), (844, 390), desk_)],
                 taps=[partial(taps, *size) for size in (phone_, (360, 640), (844, 390), desk_)]+[partial(taps, *phone_, calm=True), partial(taps, *desk_, calm=True)],
                 dock=[partial(dock, *phone_, 'worker'), partial(dock, 844, 390, 'worker'), partial(dock, *desk_, 'worker'), partial(dock, *phone_, 'alone'), partial(dock, *phone_, 'still'), partial(dock, *phone_, 'flaky'), partial(dock, *phone_, 'blocked'), partial(dock, *desk_, 'blocked')],
                 sky=[partial(sky, *phone_, 'live'), partial(sky, *desk_, 'live'), partial(sky, *phone_, 'still')],
                 title=[partial(title, *size, part) for size in (phone_, (360, 640), (844, 390), desk_) for part in ('ways', 'games')]+[partial(title, 391, 844, 'ways', calm=True)],
                 music=[partial(music, *size) for size in (phone_, (360, 640), desk_)])
    chosen = sys.argv[2:] or list(parts)
    with ThreadPoolExecutor(int(os.environ.get('BROWSERS', 4))) as ex: list(ex.map(run, [f for name in chosen for part, _, width in [name.partition(':')] for f in parts[part] if not width or f.args[0] == int(width)]))
    print(', '.join(chosen), 'passed on desktop and phone.')

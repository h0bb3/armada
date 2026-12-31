"""Plays the real game with taps, from the first ship: the best chance on the map,
the cards where they fit, raids as they come.
   uv run --with playwright python tools/atlas_play.py <address> [turns] [seed name for the pictures]"""
import sys, time
from capture import launch, sync_playwright
URL = sys.argv[1]; TURNS = int(sys.argv[2]) if len(sys.argv) > 2 else 12; TAG = sys.argv[3] if len(sys.argv) > 3 else 'a'
# Every card of the hand into the first place it fits.
FILL = """()=>{const g=fleetGame.state,R=fleetGame.R;for(const c of R.hand(g)){const t=R.typeOf(c.kind);if(t==='module'){const s=[g.flag,...R.all(g)].find(s=>R.room(g,s,c.kind));if(s)R.fit(g,c.id,s)}else if(R.affordable(g,c)){const s=R.firstSeat(g,c.kind);if(s)R.place(g,c.id,s.row,s.i)}}fleetGame.state=g}"""
with sync_playwright() as pw:
    b = launch(pw); p = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True).new_page(); errors = []; shots = 0; said = []
    p.on('pageerror', lambda e: errors.append(str(e))); p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    def tap(q, **k): p.locator(q).first.tap(timeout=8000, **k)
    def shot(name): p.screenshot(path=f'review/play-{TAG}-{name}.png')
    def text(q): return p.locator(q).first.inner_text().replace('\n', ' | ')
    p.goto(URL+'?play'); p.wait_for_function('window.fleetGame?.theatre', timeout=60000)
    def cards():
        """From the end of a battle to the map."""
        p.wait_for_selector('#result:not([hidden])', timeout=30000); p.wait_for_timeout(750)
        for _ in range(12):
            if p.locator('#map').is_visible() or p.locator('#result.over').is_visible(): return
            if p.locator('#build').is_visible():
                # The refit: a loose module goes on the first ship that has room for it, and then the deck is shuffled.
                shot('deck')
                if p.locator('#build [data-loose]').count():
                    tap('#build [data-loose]'); p.wait_for_timeout(300)
                    if p.locator('#build .tile.can:not(:has(.full)) .card').count(): tap('#build .tile.can:not(:has(.full)) .card'); p.wait_for_timeout(500)
                p.wait_for_timeout(450); tap('#build .next'); p.wait_for_timeout(1400); return
            if p.locator('#result .three button.card').count(): tap('#result .three button.card'); p.wait_for_timeout(650); continue
            for q in ['#result .all:not(.poor)','#result .rebuild:not(.poor)','#result .leave','#result .shelf button.card','#result .deals button:not([disabled])', '#result .next:not([disabled])']:
                if p.locator(q).count(): tap(q); break
            p.wait_for_timeout(700)
    def fight(name):
        p.wait_for_selector('#hud:not([hidden]) #skip', timeout=30000); p.wait_for_timeout(200); tap('#skip'); p.wait_for_selector('#result:not([hidden])', timeout=30000); p.wait_for_timeout(700); shot(name); said.append(text('#result .panel')[:150])
    p.evaluate(FILL); p.wait_for_timeout(400); tap('#go'); fight('0-result'); cards(); p.wait_for_timeout(900); shot('0-map')
    for n in range(1, TURNS+1):
        if p.locator('#result.over').is_visible(): said.append('GAME OVER '+text('#result .panel')[:160]); shot(f'{n}-over'); break
        if not p.locator('#map').is_visible(): said.append('no map: '+text('#fleet')[:80]); shot(f'{n}-lost'); break
        p.wait_for_timeout(500)
        if p.evaluate('!!fleetGame.state.map.aim?.raid'): said.append('RAID '+text('.choice')); shot(f'{n}-raid'); tap('.both .next'); fight(f'{n}-raid-result'); cards(); continue
        p.wait_for_function("()=>[...document.querySelectorAll('.hex.open.held .chance')].every(e=>e.textContent!=='…')", timeout=20000)
        best = p.evaluate("()=>[...document.querySelectorAll('.hex.open')].map(b=>[b.classList.contains('held')?parseInt(b.querySelector('.chance').textContent):70,b.dataset.i]).sort((a,b)=>b[0]-a[0])[0]")
        shot(f'{n}-map'); tap(f'.hex[data-i="{best[1]}"]'); p.wait_for_timeout(500); said.append(f'{n} {best[0]}%: '+text('.choice')); shot(f'{n}-pick')
        held = p.evaluate(f"document.querySelector('.hex[data-i=\"{best[1]}\"]').classList.contains('held')"); tap('.both .next'); p.wait_for_timeout(500)
        if held and p.locator('#auto').is_visible(): tap('#auto'); p.wait_for_timeout(800); shot(f'{n}-board'); tap('#go')
        if held: fight(f'{n}-result')
        cards()
    print('\n'.join(said)); print('scrap, battle, maps:', p.evaluate('[fleetGame.state.scrap,fleetGame.state.battle,fleetGame.state.maps]')); print('errors', errors); b.close()

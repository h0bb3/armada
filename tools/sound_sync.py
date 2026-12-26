"""Cross-check rendered frames against individual voice PCM, including seeks."""
from pathlib import Path
import argparse
from capture import launch, sync_playwright


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:8765/')
    parser.add_argument('--only', choices=('mobile', 'seeks', 'glass', 'full'))
    parser.add_argument('--window', help='from,to: repeat one passage three times')
    parser.add_argument('--seed', default='arcturus', help='the battle for --window')
    parser.add_argument('--speed', type=float, choices=(.5, 1, 2), default=1)
    args = parser.parse_args()
    url = args.url
    run = Path(__file__).with_suffix('.js').read_text(encoding='utf-8')
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 820, 'height': 460})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.add_init_script("""window.AudioContext=class extends AudioContext {
            constructor(opts){super(opts);window.audioClock=this;}
        }""")
        for seed, width, mode in [
                ('vesper', 390, 'mobile'),
                ('vesper', 820, 'seeks'),
                ('2-0002', 820, 'glass'),
                ('arcturus', 820, 'full')]:
            if mode != ('full' if args.window else args.only or mode):
                continue
            if args.window:
                seed = args.seed
            page.set_viewport_size({'width': width, 'height': 844 if width == 390 else 460})
            page.goto(url+'?bench&seed='+seed)
            page.wait_for_function('window.armada?.stats.mode !== undefined')
            page.keyboard.press('Space')
            for _ in range((1, 2, .5).index(args.speed)):
                page.locator('#speed').click()
            page.keyboard.press('m')
            page.wait_for_function('armada.stats.paused && armada.audio.status()==="suspended"')
            meta = page.evaluate("""()=>{
              const w=armada.world;
              const lance=w.events.find(e=>e.kind==='lance'&&e.hit&&!e.blocked&&e.end-e.t>.5&&e.t>w.firstShot+4);
              const capKill=w.kills.find(u=>u.rank>=3&&u.die<w.finale-2)||w.kills.at(-1);
              const well=w.wells.find(f=>f.weapon);
              const strike=kind=>w.heavy.find(e=>e.kind===kind&&e.hit&&!e.blocked&&e.gun.die>e.t&&e.target.die>e.end+1&&e.t>12);
              const maxArr=Math.max(...w.ships.map(u=>u.arrive));
              return {
                ships:w.ships.length, fighters:w.fighters.length, maxArr,
                lanceT:lance?lance.t+.25:null,
                strikes:['prism','shard'].map(strike).filter(Boolean).map(e=>[e.t,e.end]),
                capDie:capKill.die, finale:w.finale, end:w.end,
                wellT:well?well.t:null, hasBreach:!!(well&&!well.miss&&well.source.breach)
              };
            }""")
            def q(x): return round(x, 1)
            if mode == 'mobile':
                sections = [(0, q(meta['maxArr']+1.2)), (q(meta['capDie']-.1), q(meta['capDie']+1.0))]
            elif mode == 'seeks':
                sections = [(0, q(meta['maxArr']+1.2)),
                            (q(meta['capDie']-.1), q(meta['capDie']+.8)),
                            (q(meta['capDie']+.5), q(meta['capDie']+1.7))]
                if meta['lanceT']:
                    lt = q(meta['lanceT'])
                    sections.insert(1, (lt, q(lt+2.2)))
            elif mode == 'glass':
                assert len(meta['strikes']) == 2
                sections = [(q(t-1.8), q(end+1.6)) for t, end in meta['strikes']]
            else:
                sections = [(q(meta['finale']+.5), q(meta['finale']+2.0)),
                            (q(meta['wellT']+1.0), q(meta['wellT']+5.0)),
                            (0, q(meta['end']-1))]
            if args.window:
                mode, sections = 'window', [tuple(map(float, args.window.split(',')))]*3
                window_errors = []
            for start, end in sections:
                result = page.evaluate(run, dict(start=start, end=end, seek=start > 0))
                print(seed, width, start, end, result, flush=True)
                if mode == 'window':
                    window_errors.extend(result['errors'])
                    page.wait_for_function('armada.stats.paused && armada.audio.status()==="suspended"')
                    continue
                assert not errors and not result['errors'], (errors, result)
                if mode == 'seeks' and meta['lanceT'] and abs(start - q(meta['lanceT'])) < 1e-6:
                    assert any(x.startswith('shot ') for x in result['resumed']), 'lost the live beam on seek'
                if (mode == 'seeks' and abs(start - q(meta['capDie']+.5)) < 1e-6) or (mode == 'full' and abs(start - q(meta['finale']+.5)) < 1e-6):
                    assert any(x.startswith('blast ') for x in result['resumed'])
                if start == 0 and end < 30:
                    assert result['counts']['warp'] == meta['ships'] and result['maxByKind']['warp'] <= 50
                if mode == 'glass':
                    counts = result['counts']
                    assert counts['charge'] or counts['embed'] >= 12 and counts['splinter'] >= 11
                if mode == 'mobile' and abs(start - q(meta['capDie']-.1)) < 1e-6:
                    assert result['counts']['fireball'] >= 14
                if mode == 'full' and start == 0:
                    kinds = ('fireball', 'tear', 'vent', 'aftershock', 'rack', 'front', 'shock') + (('rim',) if meta['hasBreach'] else ())
                    for kind in kinds:
                        assert result['counts'][kind] > 0 and result['maxByKind'][kind] <= 50
                    assert result['counts']['front'] == result['counts']['blast']
                    assert result['counts']['fireball'] >= 14 * result['counts']['blast']
                    assert result['counts']['shot'] > 1000
                    assert result['counts']['thrust'] == meta['fighters']
                    assert result['counts']['projectilePass'] > 0 and result['counts']['shipPass'] > 0
                page.wait_for_function('armada.stats.paused && armada.audio.status()==="suspended"')
            if mode == 'window':
                assert not errors and not window_errors, (errors, window_errors)
        browser.close()


if __name__ == '__main__':
    main()

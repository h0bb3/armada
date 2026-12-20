"""Cross-check rendered frames against individual voice PCM, including seeks."""
from pathlib import Path
import sys
from capture import launch, sync_playwright


def main():
    url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
    run = Path(__file__).with_suffix('.js').read_text(encoding='utf-8')
    with sync_playwright() as pw:
        browser = launch(pw)
        page = browser.new_page(viewport={'width': 820, 'height': 460})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.add_init_script("""window.AudioContext=class extends AudioContext {
            constructor(opts){super(opts);window.audioClock=this;}
        }""")
        for seed, width, sections in [
                ('vesper', 390, [(1.4, 10.4), (106.9, 108)]),
                ('vesper', 820, [(1.4, 10.4), (18.3, 22.2), (106.9, 107.8), (107.8, 109), (11.9, 13)]),
                ('arcturus', 820, [(157.5, 159), (55, 59), (69.8, 70.3), (87.8, 88.3),
                                   (66.1, 66.8), (72.4, 73.1), (0, 170)])]:
            page.set_viewport_size({'width': width, 'height': 844 if width == 390 else 460})
            page.goto(url+'?bench&seed='+seed)
            page.wait_for_function('window.armada?.stats.mode !== undefined')
            page.keyboard.press('Space')
            page.keyboard.press('m')
            page.wait_for_function('armada.stats.paused && armada.audio.status()==="suspended"')
            for start, end in sections:
                result = page.evaluate(run, dict(start=start, end=end, seek=start > 0))
                print(seed, width, result, flush=True)
                assert not errors and not result['errors'], (errors, result)
                if seed == 'vesper' and start == 18.3:
                    assert any(x.startswith('shot ') for x in result['resumed']), 'lost the live beam on seek'
                if start in (107.8, 157.5):
                    assert any(x.startswith('blast ') for x in result['resumed'])
                if start in (0, 1.4):
                    assert result['counts']['warp'] == 50 and result['maxByKind']['warp'] <= 50
                if width == 390 and start == 106.9:
                    assert result['counts']['fireball'] == 14
                if start == 0:
                    for kind in ('fireball', 'tear', 'vent', 'aftershock', 'rack', 'rim', 'front', 'shock'):
                        assert result['counts'][kind] > 0 and result['maxByKind'][kind] <= 50
                    assert result['counts']['front'] == result['counts']['blast']
                    assert result['counts']['fireball'] >= 14 * result['counts']['blast']
                    assert result['counts']['shot'] > 1400
                    assert result['counts']['thrust'] == 400
                    assert result['counts']['projectilePass'] > 0 and result['counts']['shipPass'] > 0
                page.wait_for_function('armada.stats.paused && armada.audio.status()==="suspended"')
        browser.close()


if __name__ == '__main__':
    main()

"""Check Three.js resource counts across twelve battle changes in one tab."""
import argparse
import json
from pathlib import Path

from capture import launch, sync_playwright
from check import inspect
from battle_bench import FLEET_PAIRS


SEEDS = ('arcturus', 'vesper', 'rhea')
TIMES = (2, 60, 170)  # Arrival, combat, start of the final fade.

SAMPLE = """([seed, t]) => {
  armada.frame(t);
  const {renderer, stats} = armada;
  if (renderer.getContext().isContextLost()) throw Error('WebGL context lost');
  if (stats.seed !== seed || stats.t !== t || !stats.draws)
    throw Error(`Expected a rendered frame for ${seed} at ${t}s`);
  const {geometries, textures} = renderer.info.memory;
  if (![geometries, textures].every(n => Number.isInteger(n) && n > 0))
    throw Error('Invalid renderer.info.memory counters');
  return {seed, t, geometries, textures};
}"""


def growth(samples, seeds=SEEDS):
    # A full pass warms shared resources. A single high frame can be transient.
    for seed in seeds:
        for t in TIMES:
            frames = [s for s in samples if s['seed'] == seed and s['t'] == t and s['round'] > 1]
            for key in ('geometries', 'textures'):
                baseline, third, fourth = (s[key] for s in frames)
                if min(third, fourth) > baseline:
                    yield f'{seed} at {t}s: {key} in rounds 2–4: {baseline}, {third}, {fourth}'


def measure(page, url, report, seeds=SEEDS):
    # inspect collects console errors in Python, even if restoration reloads the page.
    page.add_init_script("""addEventListener('webglcontextlost',
        () => console.error('WebGL context lost'), true)""")
    inspect(page, url + '?test&seed=rhea', report['errors'])
    report['script'] = page.locator('script[type=module]').get_attribute('src')
    for cycle in range(1, 5):
        for seed in seeds:
            page.evaluate('seed => armada.next(seed)', seed)
            for t in TIMES:
                frame = page.evaluate(SAMPLE, [seed, t])
                report['samples'].append({'round': cycle, **frame})
                if report['errors']:
                    return
            print(f'Round {cycle}, {seed} complete', flush=True)
    if page.locator('#error').is_visible():
        report['errors'].append(page.locator('#error').inner_text())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:8765/')
    parser.add_argument('--fleets', action='store_true', help='cycle all three current fleet pairs')
    args = parser.parse_args()
    seeds = FLEET_PAIRS if args.fleets else SEEDS
    out = Path('review/webgl-fleets.json' if args.fleets else 'review/webgl-soak.json')
    out.parent.mkdir(exist_ok=True)
    report = {'samples': [], 'errors': []}
    try:
        with sync_playwright() as pw:
            browser = launch(pw)
            page = browser.new_page(viewport={'width': 1280, 'height': 720}, locale='sv-SE')
            measure(page, args.url, report, seeds)
            browser.close()
        if not report['errors']:
            report['errors'].extend(growth(report['samples'], seeds))
    except Exception as exc:
        report['errors'].append(str(exc))
        raise
    finally:
        out.write_text(json.dumps(report, indent=2) + '\n')
        print(f"Saved {len(report['samples'])} samples to {out}")
    if report['errors']:
        raise SystemExit('\n'.join(report['errors']))


if __name__ == '__main__':
    main()

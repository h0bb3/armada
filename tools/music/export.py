"""Makes the files the game plays, src/fleet/music, from the rendered pieces.

python tools/music/export.py WAVS STYLE

A loop gets a quarter of a second of its own end in front and a second of its beginning
behind, so the codec has nothing to spoil where the loop meets. The player
loops between them (lead in src/fleet/music.js).
"""
import pathlib, subprocess, sys, tempfile
import numpy as np
import soundfile as sf

LEAD, RATE = .25, dict(win='64k', lose='64k')

def export(folder, style):
    out = pathlib.Path(__file__).parents[2]/'src/fleet/music'; out.mkdir(exist_ok=True)
    for path in sorted(pathlib.Path(folder).glob(f'{style}-*.wav')):
        name = path.stem.split('-')[1]; x, sr = sf.read(path); n = int(LEAD*sr)
        if name not in ('win', 'lose'): x = np.concatenate([x[-n:], x, x[:5*n]])
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            sf.write(f.name, x, sr, subtype='PCM_24')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f.name, '-map_metadata', '-1', '-c:a', 'libopus', '-b:a', RATE.get(name, '56k'), str(out/f'{name}.ogg')], check=True)
        print(name, (out/f'{name}.ogg').stat().st_size // 1024, 'KiB')

if __name__ == '__main__': export(*sys.argv[1:3])

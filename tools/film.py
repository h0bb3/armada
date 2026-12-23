"""Film a passage with its real sound: python tools/film.py jobs.json

Each job is {out, url, seed, from, to, size?, pick?}. The first pass plays
the passage live at a small size, records the mixed output and notes the
battle time against the audio clock. The second renders each video frame at
the battle time that was heard, including the director's slow motion. Pass
ship {id, from, to, at?, fov?} to ride along with one hull (camera offsets
in ship lengths, moving from one to the other over the clip). Pass
pick (see showcase.py) to pin the camera to one event. from and to are then
relative to it.
"""
import json
from pathlib import Path
import subprocess
import sys

from capture import launch, sync_playwright
from showcase import PICK

TAP = """async([to])=>{
  const ctx=window.audioClock,log=[],pcm=[[],[]];
  await ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([`registerProcessor('tape',class extends AudioWorkletProcessor{
    process([i]){if(i.length)this.port.postMessage([currentTime,i[0].slice(),(i[1]??i[0]).slice()]);return true;}})`],{type:'text/javascript'})));
  const tape=new AudioWorkletNode(ctx,'tape',{numberOfOutputs:0});
  let first;
  tape.port.onmessage=({data:[at,l,r]})=>{first??=at;pcm[0].push(l);pcm[1].push(r);};
  ctx.createMediaStreamSource(armada.audio.record()).connect(tape);
  const real=armada.audio.update;
  const done=new Promise(resolve=>{armada.audio.update=(old,t,...rest)=>{
    real(old,t,...rest);
    if(ctx.state==='running')log.push([ctx.currentTime,t]);
    if(t>=to){armada.audio.update=real;resolve();}
  };});
  document.querySelector('#pause').click();
  await done;await new Promise(r=>setTimeout(r,120));
  tape.disconnect();
  const n=pcm[0].length*128,data=new Int16Array(n*2);
  pcm[0].forEach((b,i)=>b.forEach((v,j)=>{data[(i*128+j)*2]=v*32767;data[(i*128+j)*2+1]=pcm[1][i][j]*32767;}));
  const bytes=new Uint8Array(data.buffer);let s='';
  for(let i=0;i<bytes.length;i+=32768)s+=String.fromCharCode(...bytes.subarray(i,i+32768));
  return {rate:ctx.sampleRate,first,log,pcm:btoa(s)};
}"""


RIDE = """({ship:s,from:a,to:b})=>{
  const u=armada.world.ships.find(u=>u.id===s.id),V=u.pos.constructor,p=new V(),q=new V();
  armada.pin((eye,t)=>{
    const k=Math.min(1,Math.max(0,(t-a)/(b-a)));
    p.fromArray(s.from).lerp(q.fromArray(s.to),k).multiplyScalar(u.length).applyQuaternion(u.rot);
    eye.position.copy(u.pos).add(p);
    eye.up.set(0,1,0).applyQuaternion(u.rot);
    eye.lookAt(q.fromArray(s.at??[0,0,0]).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos));
    eye.fov=s.fov??46;eye.updateProjectionMatrix();
  });
}"""


def open_page(browser, url, seed, mode, size):
    page = browser.new_page(viewport={'width': size[0], 'height': size[1]})
    page.on('pageerror', lambda e: print('ERROR', e, flush=True))
    page.add_init_script("window.AudioContext=class extends AudioContext{constructor(o){super(o);window.audioClock=this;}}")
    page.goto(f'{url}?{mode}&seed={seed}')
    page.wait_for_function('window.armada?.stats.mode!==undefined' if mode == 'bench' else '!!window.armada')
    page.add_style_tag(content='#hud,#toast,#splash{display:none!important}')
    return page


def film(browser, job):
    import base64
    width, height = job.get('size', [960, 540])
    fps, out = 30, Path(job['out'])
    out.parent.mkdir(parents=True, exist_ok=True)
    live = open_page(browser, job['url'], job['seed'], 'bench', (320, round(320*height/width)))
    live.keyboard.press('Space')
    base = 0
    if 'pick' in job:
        info = live.evaluate(PICK, job['pick'])
        base = info['t']
        print(out.name, info, flush=True)
    start, end = base+job['from'], base+job['to']
    if 'ship' in job:
        live.evaluate(RIDE, job)
    live.keyboard.press('m')
    live.wait_for_function('armada.stats.paused&&armada.audio.status()==="suspended"')
    live.evaluate("""t=>{const s=document.querySelector('#seek');s.step='any';s.value=t;s.dispatchEvent(new Event('input'));}""", start)
    live.wait_for_timeout(250)
    tape = live.evaluate(TAP, [end])
    live.close()
    log, first = tape['log'], tape['first']
    begin, stop = log[0][0], log[-1][0]
    still = open_page(browser, job['url'], job['seed'], 'test', (width, height))
    still.evaluate('armada.frame(0)')
    if 'pick' in job:
        still.evaluate(PICK, job['pick'])
    if 'ship' in job:
        still.evaluate(RIDE, job)
    raw = out.with_suffix('.pcm')
    raw.write_bytes(base64.b64decode(tape['pcm']))
    skip = max(0, begin-first)
    video = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-i', '-',
                              '-ss', f'{skip:.4f}', '-f', 's16le', '-ar', str(int(tape['rate'])), '-ac', '2', '-i', str(raw),
                              '-c:v', 'libx264', '-crf', str(job.get('crf', 25)), '-preset', 'slow', '-pix_fmt', 'yuv420p',
                              '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', str(out)], stdin=subprocess.PIPE)
    k = 0
    for i in range(int((stop-begin)*fps)):
        at = begin+i/fps
        while k < len(log)-2 and log[k+1][0] <= at:
            k += 1
        (a, x), (b, y) = log[k], log[k+1]
        still.evaluate('t=>armada.frame(t)', x+(y-x)*min(1, (at-a)/max(1e-6, b-a)))
        video.stdin.write(still.screenshot(type='jpeg', quality=93))
    video.stdin.close()
    assert video.wait() == 0
    raw.unlink()
    still.close()
    print(out, f'{stop-begin:.1f} s, {len(log)/(stop-begin):.0f} live fps', out.stat().st_size//1024, 'KiB', flush=True)


if __name__ == '__main__':
    with sync_playwright() as pw:
        chrome = launch(pw)
        for item in json.loads(Path(sys.argv[1]).read_text()):
            film(chrome, item)
        chrome.close()

"""Deterministic stills. Pass --video SECONDS to record a scripted flight."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import argparse, subprocess, time, sys

def launch(pw,extra_args=()):
    return pw.chromium.launch(channel='chrome',headless=True,args=['--ignore-gpu-blocklist','--enable-gpu','--force-color-profile=srgb','--disable-background-timer-throttling','--disable-renderer-backgrounding',*extra_args])

def handle(page):
    page.on('console',lambda msg: print(msg.type,msg.text[:1200],flush=True) if msg.type in ('warning','error') else None)
    page.on('pageerror',lambda exc: print('ERROR',exc,flush=True))

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--seed',default='vesper')
    parser.add_argument('--size',default='1440x810')
    parser.add_argument('--url',default='http://127.0.0.1:8765/')
    parser.add_argument('--label',default='shot')
    parser.add_argument('--times',default='0,5,14,23,33,45,115,157.5')
    parser.add_argument('--clean',action='store_true')
    parser.add_argument('--video',type=float,default=0)
    parser.add_argument('--fps',type=int,default=24)
    args=parser.parse_args()
    out=Path('review');out.mkdir(exist_ok=True)
    width,height=map(int,args.size.split('x'))
    times=list(map(float,args.times.split(',')))
    with sync_playwright() as pw:
        browser=launch(pw)
        page=browser.new_page(viewport={'width':width,'height':height},has_touch=width<600,is_mobile=width<600)
        handle(page)
        now=time.monotonic()
        page.goto(args.url+'?test&seed='+args.seed)
        page.wait_for_function('!!window.armada || !!document.querySelector("#error").textContent')
        err=page.locator('#error').text_content()
        if err: raise RuntimeError(err)
        print(page.evaluate("""()=>{const gl=document.querySelector('canvas').getContext('webgl2');
          return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}"""),flush=True)
        page.add_style_tag(content='#hud{opacity:'+('0' if args.clean else '1')+'!important;transition:none!important} #toast{display:none!important}')
        print('Ready',round(time.monotonic()-now,2),flush=True)
        for t in times:
            page.evaluate('(t)=>armada.frame(t)',t)
            page.screenshot(path=out/(args.label+str(t)+'.png'))
            print(page.evaluate('armada.stats'),flush=True)
        if args.video:
            proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',str(args.fps),'-i','-','-pix_fmt','yuv420p','-crf','17','-preset','veryfast','-movflags','+faststart',str(out/(args.label+'.mp4'))],stdin=subprocess.PIPE)
            for i in range(round(args.fps*args.video)):
                page.evaluate('(t)=>armada.frame(t)',times[0]+i/args.fps)
                proc.stdin.write(page.screenshot(type='jpeg',quality=94))
            proc.stdin.close()
            assert proc.wait()==0
        browser.close()
if __name__=='__main__':main()

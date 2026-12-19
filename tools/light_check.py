"""Measure light reflected off the planet in the final, tone-mapped image."""
import argparse
from capture import launch,handle,sync_playwright

probe="""t=>{
  const {world,renderer,frame}=armada;
  const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  const bounce=world.light.bounce, saved=bounce.clone();
  function sample(){
    frame(t);
    const bytes=new Uint8Array(w*h*4);
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
    return bytes;
  }
  const lit=sample();
  bounce.setRGB(0,0,0);
  const dark=sample();
  bounce.copy(saved);
  const restored=sample();
  let active=0,changed=0;
  const sum=[0,0,0];
  for(let i=0;i<lit.length;i+=4){
    let delta=0;
    for(let c=0;c<3;c++){
      const d=lit[i+c]-dark[i+c];
      sum[c]+=d;
      delta=Math.max(delta,d);
      if(Math.abs(lit[i+c]-restored[i+c])>2)changed++;
    }
    if(delta>=3)active++;
  }
  return {sum,active,changed,pixels:w*h};
}"""

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--url',default='http://127.0.0.1:8765/')
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=launch(pw)
        for width,height in [(1080,608),(390,844)]:
            p=browser.new_page(viewport=dict(width=width,height=height),is_mobile=width<600,has_touch=width<600)
            handle(p)
            p.goto(args.url+'?test&seed=vega')
            p.wait_for_function('!!window.armada')
            # At 18 s the portrait crop shows mostly the sunlit deck. At 95 s
            # the shadowed flank faces the planet and isolates the bounce.
            for seed,t,channel in [('vega',95 if width<600 else 18.3,0),('kepler',60.9,2)]:
                if seed!='vega':p.evaluate('s=>armada.next(s)',seed)
                data=p.evaluate(probe,t)
                print(width,seed,t,data,flush=True)
                assert data['active']>data['pixels']*.005
                assert data['sum'][channel]>data['sum'][1]>data['sum'][2-channel]
                assert data['changed']<data['pixels']*.001
            p.close()
        browser.close()

if __name__=='__main__':main()

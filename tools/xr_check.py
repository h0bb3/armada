"""Exercise Three.js' real two-view WebGL path using a synthetic XR session.

Covers transforms, render targets, controller motion, rollover and exit. It
does not measure performance, comfort or input compatibility on a headset.
"""
from capture import launch,handle,sync_playwright,Path
import sys
MOCK="""
(()=>{
  class Layer{
    constructor(session,gl){this.framebuffer=null;this.framebufferWidth=1200;this.framebufferHeight=600;}
    getViewport(v){return {x:v.eye==='left'?0:600,y:0,width:600,height:600}}
  }
  class Session extends EventTarget{
    environmentBlendMode='opaque';
    renderState={};
    enabledFeatures=[];
    inputSources=[{handedness:'left',gamepad:{axes:[0,0,0,-.8]}}];
    updateRenderState(state){Object.assign(this.renderState,state)}
    requestReferenceSpace(){return Promise.resolve(new EventTarget())}
    requestAnimationFrame(fn){
      return requestAnimationFrame(time=>{
        const views=[-.032,.032].map(x=>({
          eye:x<0?'left':'right',
          transform:{matrix:new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,0,0,1])},
          projectionMatrix:new Float32Array([1.13,0,0,0,0,1.13,0,0,0,0,-1.000036,-1,0,0,-.320006,0])
        }));
        fn(time,{session:this,getViewerPose:()=>({views})});
      })
    }
    cancelAnimationFrame(id){cancelAnimationFrame(id)}
    async end(){this.dispatchEvent(new Event('end'))}
  }
  WebGL2RenderingContext.prototype.makeXRCompatible=async()=>{};
  Object.defineProperty(navigator,'xr',{value:{
    isSessionSupported:async k=>k==='immersive-vr',
    requestSession:async()=>window.session=new Session()
  }});
  delete window.XRWebGLBinding;
  window.XRWebGLLayer=Layer;
})();
"""
def main():
    url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/'
    with sync_playwright() as pw:
        browser=launch(pw)
        p=browser.new_page(viewport={'width':1200,'height':600})
        errors=[]
        handle(p)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        p.add_init_script(MOCK)
        p.goto(url+'?bench&seed=sol')
        p.wait_for_function('window.armada?.stats.mode==="dawn"')
        p.locator('#xr').click()
        p.wait_for_function('armada.stats.mode==="xr"',timeout=10000)
        before=p.evaluate('armada.stats.camera')
        p.wait_for_timeout(600)
        frames=p.evaluate('armada.renderer.xr.getCamera().cameras.map(c=>c.matrixWorld.elements)')
        assert len(frames)==2 and frames[0]!=frames[1]
        assert p.evaluate('armada.stats.camera')!=before
        p.add_style_tag(content='#hud,#splash{display:none!important}')
        Path('review').mkdir(exist_ok=True)
        p.screenshot(path='review/stereo.png')
        p.evaluate('armada.next("lyra")')
        p.wait_for_function('armada.stats.mode==="xr"&&armada.stats.seed==="lyra"')
        p.evaluate('session.end()')
        p.wait_for_function('armada.stats.mode==="dawn"')
        assert not errors,errors
        print('Two distinct eye transforms, stick motion, new battle and desktop return passed.')
        browser.close()

if __name__=='__main__':main()

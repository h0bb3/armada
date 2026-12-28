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
    inputSources=['left','right'].map(handedness=>({handedness,gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>({pressed:false}))}}));
    updateRenderState(state){Object.assign(this.renderState,state)}
    requestReferenceSpace(){return Promise.resolve(new EventTarget())}
    requestAnimationFrame(fn){
      return requestAnimationFrame(time=>{
        // A visitor who sits off centre, with the head turned by window.turn.
        const a=window.turn||0,c=Math.cos(a),s=Math.sin(a);
        const views=[-.032,.032].map(x=>({
          eye:x<0?'left':'right',
          transform:{matrix:new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,.3+x*c,.1,-.2-x*s-(window.step||0),1])},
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
        p=browser.new_page(viewport={'width':1200,'height':600},locale='sv-SE')
        errors=[]
        handle(p)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        p.add_init_script(MOCK)
        p.add_init_script("""(()=>{
          const ctx=CanvasRenderingContext2D.prototype,draw=ctx.fillText;
          window.signs=[];
          ctx.fillText=function(text,...args){
            signs.push(text);
            return draw.call(this,text,...args);
          };
        })()""")
        p.goto(url+'?bench&seed=sol')
        p.wait_for_function('window.armada?.stats.mode==="dawn"')
        p.keyboard.press('r')
        p.locator('#tactical').wait_for(state='visible')
        p.keyboard.press('l')
        p.locator('#combatLog').wait_for(state='visible')
        p.locator('#ships').click()
        p.locator('#fleet0 li button').first.click()
        p.locator('#followHistory').click()
        assert p.locator('#shipHistory').is_visible()
        p.locator('#xr').click()
        p.wait_for_function('armada.stats.mode==="xr"',timeout=10000)
        assert p.locator('#tactical').is_hidden() and p.locator('#combatLog').is_hidden()
        assert p.locator('#followCard').is_hidden() and p.locator('#shipHistory').is_hidden()
        frames=p.evaluate('armada.renderer.xr.getCamera().cameras.map(c=>c.matrixWorld.elements)')
        assert len(frames)==2 and frames[0]!=frames[1]
        p.evaluate('''()=>{const pose=()=>{const e=armada.renderer.xr.getCamera().matrixWorld.elements;return {p:[e[12],e[13],e[14]],f:[-e[8],-e[9],-e[10]]}};
          window.probe=()=>({...armada.ui.voyage.state(),...pose(),t:armada.stats.t});
          window.press=(hand,i,on)=>{session.inputSources[hand].gamepad.buttons[i].pressed=on};
          window.stick=(hand,x,y)=>{session.inputSources[hand].gamepad.axes=[0,0,x,y]};}''')
        look=lambda:p.evaluate('probe()')
        def tap(hand,button):
            p.evaluate(f'press({hand},{button},true)');p.wait_for_timeout(90);p.evaluate(f'press({hand},{button},false)');p.wait_for_timeout(90)
        far=lambda a,b:sum((x-y)**2 for x,y in zip(a['p'],b['p']))**.5
        # The tour is the default. It drifts slowly and never turns the view.
        p.wait_for_function('probe().stops>7&&probe().veil===0');a=look()
        assert a['guided'] and a['sign']
        assert 'Guided tour' in p.evaluate('signs')
        Path('review').mkdir(exist_ok=True)
        p.add_style_tag(content='#hud,#splash{display:none!important}')
        p.screenshot(path='review/stereo.png')
        p.wait_for_timeout(1500);c=look()
        assert far(a,c)<9*(c['t']-a['t']) and max(abs(x-y) for x,y in zip(a['f'],c['f']))<1e-4,(a,c)
        # The event is straight ahead, also for a visitor who looks aside.
        aim='''()=>{const s=armada.ui.voyage.stop(),q=probe(),d=[s.focus.x-q.p[0],s.focus.y-q.p[1],s.focus.z-q.p[2]],l=Math.hypot(...d);
          return (d[0]*q.f[0]+d[1]*q.f[1]+d[2]*q.f[2])/l}'''
        assert p.evaluate(aim)>.9,p.evaluate(aim)
        # The trigger goes to the next stop behind a dark blink.
        p.evaluate('window.turn=.5');p.wait_for_timeout(80)
        p.evaluate('''()=>{const old=armada.stats.t;window.leap=null;(function watch(){
          const s=probe();if(armada.stats.t-old>2){leap=s.veil;return}requestAnimationFrame(watch)})();session.dispatchEvent(new Event('select'))}''')
        p.wait_for_function('probe().veil===1');p.wait_for_function('probe().veil===0');c=look()
        assert c['current']==a['current']+1 and far(a,c)>20 and p.evaluate(aim)>.9,(c,p.evaluate(aim))
        assert p.evaluate('leap')>=.9,'time jumped in full view'
        # A turn in place keeps the step the visitor took in the room.
        p.evaluate('window.step=.5');p.wait_for_timeout(120);a=look()
        p.evaluate('stick(1,1,0)');p.wait_for_timeout(120);p.evaluate('stick(1,0,0)');p.wait_for_timeout(60);c=look()
        # The clock can be read a frame apart from the pose.
        assert abs(a['yaw']-c['yaw'])>.5 and far(a,c)<4.5*(c['t']-a['t']+1/60)+.03,(a,c)
        p.evaluate('window.step=0')
        # Pause and go on.
        tap(1,4);a=look();p.wait_for_timeout(300);assert look()['t']==a['t']
        assert p.locator('#savePng').is_hidden() and p.locator('#shareTime').is_hidden()
        tap(1,4)
        # The left stick takes over. The right stick turns in steps, on the spot.
        p.evaluate('stick(0,0,-1)');p.wait_for_timeout(150);a=look();p.wait_for_timeout(1000);c=look();p.evaluate('stick(0,0,0)')
        assert not c['guided'] and 9<far(a,c)<25,far(a,c)
        assert 'Free flight' in p.evaluate('signs')
        p.wait_for_timeout(60);a=look();p.evaluate('stick(1,1,0)');p.wait_for_timeout(300);p.evaluate('stick(1,0,0)');p.wait_for_timeout(60);c=look()
        assert far(a,c)<.02 and abs(a['yaw']-c['yaw']-3.14159/6)<1e-3,(a,c)
        p.evaluate('stick(1,0,-1)');p.wait_for_timeout(500);p.evaluate('stick(1,0,0)');assert look()['p'][1]>c['p'][1]+3
        tap(1,5);p.wait_for_function('probe().guided&&probe().veil===0')
        p.evaluate('armada.next("lyra")')
        p.wait_for_function('armada.stats.mode==="xr"&&armada.stats.seed==="lyra"&&probe().stops>7&&probe().veil===0')
        assert p.evaluate(aim)>.9
        # Take the headset off in the middle of a blink, then come back.
        p.evaluate("session.dispatchEvent(new Event('select'))");p.wait_for_timeout(80)
        p.evaluate('session.end()')
        p.wait_for_function('!["xr","free"].includes(armada.stats.mode)')
        assert p.locator('#tactical').is_visible() and p.locator('#combatLog').is_visible()
        p.evaluate("document.querySelector('#xr').click()")
        p.wait_for_function('armada.stats.mode==="xr"&&probe().current>=0&&probe().veil===0',timeout=15000)
        assert look()['guided'] and p.evaluate(aim)>.9
        p.evaluate('session.end()')
        p.wait_for_function('!["xr","free"].includes(armada.stats.mode)')
        assert not errors,errors
        print('Two eyes, guided tour, blink, skip, pause, flight, snap turn, new battle and desktop return passed.')
        browser.close()

if __name__=='__main__':main()

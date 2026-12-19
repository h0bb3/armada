"""Measure the live Web Audio output in Chrome with other weapons isolated."""
from capture import launch, handle, sync_playwright
import sys

def main():
    url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/'
    with sync_playwright() as pw:
        browser=launch(pw)
        page=browser.new_page()
        handle(page)
        page.goto(url+'?test&seed=arcturus')
        page.wait_for_function('!!window.armada')
        page.locator('#sound').click()
        page.wait_for_function('armada.audio.status()==="running"')
        levels=page.evaluate("""async()=>{
          const {audio,world,eye}=armada;
          const field=world.wells.find(f=>!f.weapon);
          armada.frame(field.source.die-.13);
          const ctx=new AudioContext(),meter=ctx.createAnalyser();
          meter.fftSize=8192;meter.smoothingTimeConstant=0;
          const signal=ctx.createMediaStreamSource(audio.record());
          signal.connect(meter);await ctx.resume();
          const data=new Float32Array(meter.frequencyBinCount),samples={};
          async function measure(name,ms){
            await new Promise(resolve=>setTimeout(resolve,ms));
            meter.getFloatFrequencyData(data);
            const peak=Math.max(...data);
            samples[name]={db:Math.max(-160,peak),hz:data.indexOf(peak)*ctx.sampleRate/meter.fftSize};
          }
          // Sit right on the hull. Even at this range the background is silent.
          eye.position.copy(field.source.pos);
          audio.battle({...world,events:[],ships:[field.source],fighters:[],collisions:[],wells:[field]});
          const start=field.source.die;
          let last=start-.5;
          function advance(seconds){
            audio.update(last,start+seconds,eye,.016,'free');last=start+seconds;
          }
          advance(-.1);await measure('quiet',450);
          advance(.43);await measure('intake',360);
          advance(1.09);await measure('rise',370);
          advance(1.31);await measure('gap',310);
          advance(1.34);await measure('impact',390);
          advance(1.72);await measure('decay',1180);
          await measure('silence',5300);
          await ctx.close();
          return samples;
        }""")
        print(levels)
        assert levels['quiet']['db'] < -95 and levels['silence']['db'] < -65
        # The intake grows in level, with no requirement for rising pitch.
        assert levels['rise']['db'] > levels['intake']['db']+3
        assert levels['rise']['db'] > levels['gap']['db']+12
        assert 32 < levels['impact']['hz'] < 180
        assert levels['impact']['db'] > levels['gap']['db']+12
        assert levels['silence']['db']+12 < levels['decay']['db'] < levels['impact']['db']-6
        browser.close()

if __name__=='__main__':main()

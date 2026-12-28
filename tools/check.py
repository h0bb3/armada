"""Exercise the actual page in Chrome, including audio, navigation and touch."""
import argparse, base64, json, statistics, struct, time, zlib
from urllib.parse import quote
from capture import launch,handle,sync_playwright,Path

def watch(page, errors):
    handle(page)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda msg: errors.append(msg.text) if msg.type=='error' else None)

def inspect(page, url, errors):
    watch(page, errors)
    page.goto(url,timeout=90000)
    page.wait_for_function('window.armada?.stats.mode!==undefined')
    page.wait_for_timeout(650)
    assert page.locator('#error').is_hidden()
    assert page.locator('html').get_attribute('lang')=='en'
    assert page.locator('#help').get_attribute('aria-label')=='Controls and audio'
    assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
    assert page.evaluate('!!new URL(location.href).searchParams.get("seed")')

def stats(p):return p.evaluate('armada.stats')

def audio_contexts(p):
    audio=[]
    cdp=p.context.new_cdp_session(p)
    cdp.on('WebAudio.contextCreated',lambda e:audio.append(e))
    cdp.send('WebAudio.enable')
    return audio

def check_label_clear(p):
    box=p.locator('#callout').bounding_box()
    radar=p.locator('#tactical').bounding_box()
    assert box and radar and (box['x']+box['width']<=radar['x'] or
                              box['y']>=radar['y']+radar['height']), (box,radar)
    pin=p.locator('#intel circle').bounding_box()
    if pin:
        assert box['y']+box['height']<pin['y'], (box,pin)
        assert pin['x']+pin['width']<=radar['x'] or pin['y']>=radar['y']+radar['height'], (pin,radar)

def check_director(browser,url,errors):
    for width,height,locale,seed in [(390,844,'sv-SE','vesper'),(1280,720,'en-GB','arcturus'),(320,568,'en-GB','kepler')]:
        p=browser.new_page(viewport={'width':width,'height':height},locale=locale,is_mobile=width<600)
        inspect(p,url+'?test&seed='+seed,errors)
        # Query actual event-driven highlight raids for this seed (avoiding gravity/kill overrides).
        info=p.evaluate("""()=>{
          const w=armada.world;
          const well=w.wells.find(f=>f.weapon);
          const clear=t=>!(well&&t>well.t-2.5&&t<well.t+7.5)&&
            !w.kills.some(m=>m.rank>=3&&t>m.die-3&&t<m.die+(m.failure==='core'?5.2:3.7));
          const times=w.highlights.map(h=>h.end+.5).filter(clear);
          const cmd=w.highlights.find(h=>h.system==='command'&&h.target.rank===4);
          return {times,cmd:cmd&&clear(cmd.end+.8)?cmd.end+.8:null};
        }""")
        assert info['times'], f'No clear highlight raids on {seed}'
        for t in info['times']:
            p.evaluate('t=>armada.frame(t)',t)
            assert stats(p)['mode']=='system' and p.locator('#intel').is_visible(), (seed,t,stats(p)['mode'])
            label=p.locator('#action').bounding_box()
            assert label and label['x']>=0 and label['x']+label['width']<width
            assert label['y']>50 and label['y']+label['height']<height-90
            pin=p.locator('#intel circle').bounding_box()
            p.keyboard.press('r')
            p.evaluate('t=>armada.frame(t)',t)
            check_label_clear(p)
            assert p.locator('#intel circle').bounding_box()==pin
            p.keyboard.press('r')
        t_check=info['cmd'] or info['times'][0]
        p.evaluate('t=>armada.frame(t)',t_check)
        if info['cmd']:
            assert p.locator('#action').text_content()=='Fleet link lost'
        p.keyboard.press('h')
        p.evaluate('t=>armada.frame(t)',t_check)
        assert p.locator('#intel').is_hidden()
        p.keyboard.press('h')
        p.keyboard.press('c')
        p.evaluate('t=>armada.frame(t)',t_check)
        assert p.locator('#intel').is_hidden()
        p.close()

def check_look(browser, url, errors):
    # Both looks: every fleet, a wreck that strikes a ship, and a link that keeps the classic one.
    for width,height in ((390,844),(1280,720)):
        p=browser.new_page(viewport={'width':width,'height':height},has_touch=width<600,is_mobile=width<600)
        for seed,look in (('4-0000',''),('4-0001',''),('4-0001','&look=classic')):
            inspect(p,url+'?test&seed='+seed+look,errors)
            for t in (20,60,100):p.evaluate('t=>armada.frame(t)',t)
            hit=p.evaluate("()=>armada.world.impacts.find(e=>e.debris&&e.size>8)?.t")
            assert hit, seed
            p.evaluate('t=>armada.frame(t)',hit+.1)
            assert p.locator('#error').is_hidden()
            assert p.evaluate('armada.renderer.getContext().getError()')==0
        link=p.evaluate('location.href')
        assert 'look=classic' in link, link
        p.close()

def check_links(browser, url, errors):
    # The URL limit would bisect the final surrogate pair. Gamepads and
    # clipboard access can both be denied for embedded viewers.
    seed='3-'+'x'*61
    p=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='sv-SE')
    p.add_init_script("""navigator.getGamepads=()=>{throw new DOMException('Denied','SecurityError')};
        Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(Error('Denied'))}});
        window.prompt=(_,value)=>{window.shared=value};""")
    inspect(p,url+'?test&bench&seed='+quote(seed+'🪐')+'&seed=wrong#help',errors)
    p.evaluate('armada.frame(100)')
    assert stats(p)['seed']==seed
    before=p.title()
    p.locator('#share').tap()
    p.wait_for_function('!!window.shared')
    link=p.evaluate('window.shared')
    assert link==url+'?seed='+seed, link
    p.goto(link)
    p.locator('#splash').wait_for(state='hidden')
    assert p.locator('#error').is_hidden() and p.title()==before
    assert p.evaluate('!window.armada') and p.locator('#sound').get_attribute('aria-pressed')=='false'

    moment=url+'?seed=arcturus&t=22.4'
    p.goto(moment+'&test&bench')
    p.wait_for_function('window.armada?.stats.mode!==undefined')
    first=stats(p)
    assert first['seed']=='arcturus' and first['t']==22.4 and first['paused']
    assert first['audio']=='off' and first['mode'] not in ('free','xr')
    assert p.locator('#clock').text_content()=='0:22.4'
    p.get_by_role('button',name='Playback speed 1×').tap()
    p.get_by_role('button',name='Playback speed 2×').tap()
    p.get_by_role('button',name='Copy link to this moment').tap()
    p.wait_for_function('!!window.shared')
    assert p.evaluate('window.shared')==moment
    for width,height in ((390,844),(844,390)):
        p.set_viewport_size({'width':width,'height':height})
        # Resize clears the canvas. Wait for the resize handler before the manual frame.
        p.evaluate('new Promise(done=>requestAnimationFrame(()=>{armada.frame(22.4);done()}))')
        # A pair of ones can be kerned even with tabular digits.
        bar=p.locator('#seek').bounding_box()
        p.evaluate('armada.frame(71)')
        assert p.locator('#clock').text_content()=='1:11.0'
        assert p.locator('#seek').bounding_box()==bar
        p.evaluate('armada.frame(22.4)')
        modes,clock,button,png=[p.locator(sel).bounding_box() for sel in ('#modes','#clock','#shareTime','#savePng')]
        assert modes['y']+modes['height']+6<=button['y'] and button['y']+button['height']+6<=height
        assert modes['y']+modes['height']+6<=png['y'] and png['y']+png['height']+6<=height
        assert clock['x']+clock['width']<=button['x'] and button['x']+button['width']<=png['x'] and png['x']+png['width']<=width
        p.screenshot(path=f'review/moment-{width}.png')
    p.close()

def check_speed(p,touch):
    """Measure battle time between real frames, including the director's own slow motion."""
    press=lambda button:button.tap() if touch else button.click()
    speed=p.locator('#speed')
    def layout():
        return [p.locator(s).bounding_box() for s in ('footer','#seek','#speed','#clock','#shareTime','#savePng')]
    def cycle(rate):
        fixed=layout()
        press(speed)
        assert speed.text_content()==f'{rate}×'
        assert speed.get_attribute('aria-label')==f'Playback speed {rate}×'
        assert layout()==fixed
    assert speed.text_content()=='1×'
    if touch:
        # A tap on the view reveals the controls. Only a second tap on
        # the now visible button may change the playback speed.
        box=speed.bounding_box()
        p.keyboard.press('h')
        p.wait_for_function('getComputedStyle(document.querySelector("#hud")).opacity==="0"')
        p.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
        assert p.evaluate('!document.body.matches(".idle")') and speed.text_content()=='1×'
    for rate in (2,0.5,1):
        cycle(rate)
        assert stats(p)['paused'] and stats(p)['t']==22.4 and stats(p)['audio']=='off'
    press(p.locator('#pause'))
    p.wait_for_function('armada.stats.t>22.4')
    for rate in (2,0.5,1):
        if rate==0.5:press(p.locator('#free'))
        if rate==1:press(p.locator('#director'))
        cycle(rate)
        if rate==0.5:
            p.locator('#seek').evaluate("""s=>{
              s.value=armada.world.kills.find(u=>u.rank>=3).die+.5;
              s.dispatchEvent(new Event('input'));
            }""")
        samples=p.evaluate("""async()=>{
          const frame=()=>new Promise(requestAnimationFrame),a=armada,ratios=[];
          let last=await frame(),t=a.stats.t;
          for(let i=0;i<5;i++){
            const now=await frame(),dt=Math.min(.25,(now-last)/1000);
            if(dt>0)ratios.push((a.stats.t-t)/(dt*a.director.speed(t)));
            last=now;t=a.stats.t;
          }
          return ratios;
        }""")
        assert samples and all(abs(r-rate)<1e-6 for r in samples), (rate,samples)
        assert (stats(p)['mode']=='free')==(rate==0.5)
    press(p.locator('#pause'))
    p.wait_for_function('armada.stats.paused')

def check_scrubbing(browser, url, errors):
    for locale in ('sv-SE','en-GB'):
        for touch, sizes in [(True,[(390,844),(320,667),(844,390)]),(False,[(1440,900)])]:
            p=browser.new_page(locale=locale,has_touch=touch,is_mobile=touch)
            p.set_viewport_size(dict(zip(('width','height'),sizes[0])))
            inspect(p,url+'?bench&seed=arcturus&t=22.4',errors)
            check_speed(p,touch)
            cdp=p.context.new_cdp_session(p)
            bar=p.locator('#seek')
            def footer():
                return [p.locator(s).bounding_box() for s in ('#sector','#modes','#pause')]
            for width,height in sizes:
                p.set_viewport_size({'width':width,'height':height})
                p.get_by_role('button',name='Copy link to this moment').wait_for()
                fixed=footer()
                rail=bar.bounding_box()
                for paused in (True,False):
                    box=bar.bounding_box()
                    assert box==rail
                    assert box['width']>=width*(.4 if touch else .62), (width,box)
                    y=box['y']+box['height']/2
                    for i,fraction in enumerate((.26,.68,.39)):
                        x=box['x']+4+(box['width']-8)*fraction
                        if touch:
                            cdp.send('Input.dispatchTouchEvent',{'type':'touchMove' if i else 'touchStart',
                                     'touchPoints':[{'x':x,'y':y,'id':1}]})
                        else:
                            p.mouse.move(x,y)
                            if not i:p.mouse.down()
                        p.wait_for_function('''f=>{const b=document.querySelector('#seek');
                            return armada.stats.paused && Math.abs(b.value/b.max-f)<.025 &&
                                Math.abs(armada.stats.t-b.value)<.001}''',arg=fraction,timeout=3000)
                        filled=bar.evaluate("""b=>parseFloat(b.style.getPropertyValue('--elapsed'))/100-b.value/b.max""")
                        assert abs(filled)<1e-6 and bar.bounding_box()==box and footer()==fixed
                        assert p.locator('#shareTime').is_visible()==paused
                        assert p.locator('#savePng').is_visible()==paused
                    if touch:cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
                    else:p.mouse.up()
                    p.wait_for_function('paused=>armada.stats.paused===paused',arg=paused)
                    assert bar.bounding_box()==box and footer()==fixed
                    p.keyboard.press('Space')
                    p.wait_for_function('paused=>armada.stats.paused!==paused',arg=paused)
                    assert footer()==fixed
            p.close()

def check_markers(browser,url,errors):
    """Keep simultaneous events individually usable, including after a battle change."""
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        touch=width<600
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        audio=audio_contexts(p)
        inspect(p,url+'?bench&seed=5-0001&t=0',errors)
        press=lambda b:b.tap() if touch else b.click()
        bar=p.locator('#seek')
        buttons=p.get_by_role('group',name='Battle events').get_by_role('button')
        label=p.locator('#eventLabel')
        def events():
            return p.evaluate("""()=>{
              const w=armada.world;
              return [...w.wells.map(f=>f.t-1),...w.highlights.filter(h=>h.hit).map(h=>h.end-1),
                ...w.ships.filter(u=>u.rank>=3&&u.die<w.end&&!w.wells.some(f=>!f.weapon&&f.source===u))
                  .map(u=>u.die-1)].sort((a,b)=>a-b);
            }""")
        def layout():
            return [p.locator(s).bounding_box() for s in ('footer','#seek','#speed')]+buttons.evaluate_all(
                'bs=>bs.map(b=>b.getBoundingClientRect().toJSON())')
        times=events()
        assert buttons.count()==len(times)
        for w,h in ([(320,667),(844,390),(390,844)] if touch else [(width,height)]):
            p.set_viewport_size(dict(width=w,height=h))
            p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
            rects=layout()[3:]
            for i,r in enumerate(rects):
                assert 0<=r['left']<r['right']<=w and 0<=r['top']<r['bottom']<=h
                assert all(a['right']<=r['left'] or r['right']<=a['left'] or a['bottom']<=r['top']
                           or r['bottom']<=a['top'] for a in rects[:i]), (w,rects)
        fixed=layout()
        bar.focus()
        for i in range(len(times)):
            p.keyboard.press('Tab')
            b=buttons.nth(i)
            assert b.evaluate('e=>e===document.activeElement')
            assert label.is_visible() and label.text_content()==b.get_attribute('aria-label')
            box=label.bounding_box()
            assert box['x']>=0 and box['x']+box['width']<=width
        p.keyboard.press('Enter')
        def landed(i,keyboard=False):
            p.wait_for_function('t=>armada.stats.t===t && armada.stats.paused',arg=times[i])
            assert buttons.nth(i).get_attribute('aria-label').startswith(p.locator('#clock').text_content()+' · ')
            assert abs(float(bar.input_value())-times[i])<=.051
            focus=buttons.nth(i) if keyboard else p.locator('#pause')
            assert focus.evaluate('b=>document.activeElement===b') and layout()==fixed
        landed(len(times)-1,keyboard=True)
        assert 'Carrier lost' in buttons.last.get_attribute('aria-label')
        p.keyboard.press('ArrowLeft')
        p.keyboard.press('Enter')
        landed(len(times)-2,keyboard=True)
        # Starting playback with Space lets the panel fade. A fresh Tab
        # stop on a neighbouring marker must keep it visible.
        p.keyboard.press('Space')
        p.wait_for_function('!armada.stats.paused')
        p.keyboard.press('?')
        p.keyboard.press('Escape')
        p.wait_for_function('getComputedStyle(document.querySelector("#hud")).opacity==="0"',timeout=11000)
        assert p.evaluate('document.activeElement.id==="space"') and label.is_hidden()
        p.keyboard.press('Space')
        p.wait_for_function('armada.stats.paused')
        assert buttons.nth(len(times)-2).evaluate('b=>document.activeElement===b')
        assert stats(p)['t']>times[-2] and label.is_visible()
        p.keyboard.press('Space')
        p.keyboard.press('Shift+Tab')
        p.wait_for_timeout(6800)
        assert buttons.nth(len(times)-3).evaluate('b=>document.activeElement===b')
        assert not stats(p)['paused'] and p.evaluate('!document.body.matches(".idle")') and label.is_visible()
        p.keyboard.press('Space')
        p.wait_for_function('armada.stats.paused')
        # A core collapse and a gravity torpedo only 1.14 seconds apart.
        for kind in ('Core collapse','Gravity torpedo'):
            i=next(i for i in range(len(times)) if kind in buttons.nth(i).get_attribute('aria-label'))
            b=buttons.nth(i)
            if not touch:
                b.hover()
                assert label.is_visible() and label.text_content()==b.get_attribute('aria-label')
            press(b)
            landed(i)
            assert label.is_visible() and label.text_content()==b.get_attribute('aria-label')
            assert stats(p)['mode']==('fall' if kind=='Core collapse' else 'gravity')
        # A ram between two other ships would normally take this shot.
        i=next(i for i,t in enumerate(times) if round(t,1)==94.6)
        press(buttons.nth(i))
        landed(i)
        assert p.evaluate("""()=>{
          const a=armada,u=a.world.ships.find(s=>s.die===a.stats.t+1);
          const {x,y,z}=u.pos.clone().project(a.eye);
          return a.stats.mode==='fall' && Math.abs(x)<.5 && Math.abs(y)<.5 && z<1;
        }""")
        # Even starting on the button instead of the rail, a drag is a scrub.
        box=buttons.first.bounding_box()
        x,y=box['x']+box['width']/2,box['y']+box['height']/2
        rail=bar.bounding_box()
        dest=rail['x']+4+(rail['width']-8)*.72
        if touch:
            cdp=p.context.new_cdp_session(p)
            # Chrome drops the next tap if the finger leaps there in one move.
            for kind,at in [('touchStart',x),*(('touchMove',x+(dest-x)*i/8) for i in range(1,9))]:
                cdp.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=at,y=y,id=1)]))
            cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        else:
            p.mouse.move(x,y);p.mouse.down();p.mouse.move(dest,y,steps=4);p.mouse.up()
        p.wait_for_function('Math.abs(armada.stats.t/armada.world.end-.72)<.01')
        # On desktop the release point hovers another loss at 1:53.0.
        # It may show its own label until the pointer leaves for the rail.
        if not touch:
            hovered=p.locator('#markers button:hover')
            if hovered.count():
                assert label.is_visible() and label.text_content()==hovered.get_attribute('aria-label')
            p.mouse.move(dest,rail['y']+rail['height']/2)
        assert stats(p)['paused'] and layout()==fixed and label.is_hidden()
        press(p.locator('#pause'))
        press(buttons.first)
        p.wait_for_function('t=>!armada.stats.paused && armada.stats.t>t && armada.stats.t<t+3',arg=times[0])
        assert layout()==fixed and not audio
        p.evaluate('armada.next("kepler",0)')
        p.wait_for_function('armada.stats.seed==="kepler"')
        times=events()
        assert buttons.count()==len(times)
        fixed=layout()
        press(p.locator('#free'))
        press(p.locator('#markers .hit').last)
        end=p.evaluate('armada.world.highlights.at(-1).end')
        landed(times.index(end-1))
        assert p.locator('#intel.aside').is_visible() and 'Meanwhile' in p.locator('#unit').text_content()
        assert p.locator('#director').get_attribute('aria-pressed')=='true'
        # The previous marker is a loss during that same attack. Its jump
        # must release the selected hit even though the attack is still live.
        i=times.index(end-1)-1
        assert 'Battleship lost' in buttons.nth(i).get_attribute('aria-label')
        press(buttons.nth(i))
        landed(i)
        assert p.locator('#intel.aside').is_hidden() and not audio
        p.close()

def check_moment(browser, url, errors):
    start=url+'?seed=arcturus'
    ctx=browser.new_context(viewport={'width':1440,'height':900},locale='en-GB',
                            permissions=['clipboard-read','clipboard-write'])
    p=ctx.new_page()
    inspect(p,start+'&test&bench#help',errors)
    assert p.locator('#shareTime').is_hidden() and p.locator('#savePng').is_hidden()
    p.locator('#pause').click()
    p.locator('#free').click()
    p.locator('#speed').press('Enter')
    assert p.locator('#speed').text_content()=='2×'
    p.evaluate('armada.frame(22.4)')
    assert stats(p)['paused'] and stats(p)['mode']=='free'
    p.get_by_role('button',name='Copy link to this moment').click()
    p.locator('#toast.show').filter(has_text='0:22.4').wait_for()
    link=p.evaluate('navigator.clipboard.readText()')
    assert link==start+'&t=22.4', link

    # Open the actual clipboard URL with no test hooks or user gesture.
    tab=ctx.new_page()
    watch(tab,errors)
    audio=audio_contexts(tab)
    tab.goto(link,timeout=90000)
    tab.locator('#splash').wait_for(state='hidden')
    assert tab.url==link and tab.title()==p.title() and tab.evaluate('!window.armada')
    assert tab.locator('#director').get_attribute('aria-pressed')=='true'
    assert tab.locator('#speed').text_content()=='1×'
    assert tab.locator('#pause').get_attribute('aria-label')=='Play'
    assert tab.locator('#sound').get_attribute('aria-pressed')=='false' and not audio
    assert tab.locator('#clock').text_content()=='0:22.4'
    tab.screenshot(path='review/moment.png')
    tab.keyboard.press('h')
    tab.wait_for_function('getComputedStyle(document.querySelector("#hud")).opacity==="0"')
    assert tab.locator('#shareTime').evaluate('el=>getComputedStyle(el).pointerEvents')=='none'
    assert tab.locator('#savePng').evaluate('el=>getComputedStyle(el).pointerEvents')=='none'
    tab.keyboard.press('h')
    assert tab.locator('#seek').input_value()=='22.4'
    tab.locator('#share').click()
    tab.locator('#toast.show').filter(has_text='Battle link copied').wait_for()
    plain=tab.evaluate('navigator.clipboard.readText()')
    assert plain==start, plain
    tab.locator('#pause').click()
    tab.wait_for_function('document.querySelector("#seek").valueAsNumber>22.4')
    assert tab.locator('#shareTime').is_hidden() and tab.locator('#savePng').is_hidden() and not audio
    tab.locator('#next').click()
    tab.wait_for_function('document.querySelector("#seek").valueAsNumber<5')
    assert tab.evaluate('new URL(location.href).searchParams.get("seed")!=="arcturus"')
    assert tab.evaluate('!new URL(location.href).searchParams.has("t")')
    assert tab.locator('#pause').get_attribute('aria-label')=='Pause'
    tab.goto(plain,timeout=90000)
    tab.locator('#splash').wait_for(state='hidden')
    tab.wait_for_function('document.querySelector("#seek").valueAsNumber>0')
    assert float(tab.locator('#seek').input_value())<5 and tab.title()==p.title()
    assert tab.locator('#shareTime').is_hidden() and tab.locator('#savePng').is_hidden() and not audio
    bar=tab.locator('#seek')
    end=float(bar.get_attribute('max'))
    box=bar.bounding_box()
    tab.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2)
    tab.mouse.down()
    tab.wait_for_function('document.querySelector("#seek").valueAsNumber>5')
    assert tab.locator('#shareTime').is_hidden() and tab.locator('#savePng').is_hidden() and bar.bounding_box()==box
    tab.mouse.up()
    tab.close()
    # A moment after this battle's own end opens on its last view, not on the next battle.
    p.goto(start+'&test&t='+str(round(end+1,1)))
    p.wait_for_function('window.armada?.stats.mode!==undefined')
    assert stats(p)['seed']=='arcturus' and abs(stats(p)['t']-(end-2.2))<.01 and stats(p)['paused'], stats(p)
    for t in (-1,172):
        p.goto(start+'&test&t='+str(t))
        p.wait_for_function('window.armada?.stats.mode!==undefined')
        assert stats(p)['seed']=='arcturus' and stats(p)['t']==0 and not stats(p)['paused']
    ctx.close()

def check_return(browser,url,errors,sizes=((1440,900),(390,844),(360,640),(844,390))):
    """Back to the battle that was just left, with the button, the key and the browser."""
    for width,height in sizes:
        small=width<900
        ctx=browser.new_context(viewport={'width':width,'height':height},has_touch=small,is_mobile=small,
                                permissions=['clipboard-read','clipboard-write'])
        p=ctx.new_page();watch(p,errors);p.set_default_timeout(20000)
        p.goto(url+'?seed=arcturus&t=41.5',timeout=90000)
        p.locator('#splash').wait_for(state='hidden')
        previous,following,clock=p.locator('#previous'),p.locator('#next'),p.locator('#clock')
        press=lambda b:b.tap() if small else b.click()
        seed=lambda:p.evaluate('new URL(location.href).searchParams.get("seed")')
        def shows(name,time):
            p.wait_for_function('n=>document.title.startsWith(n)',arg=name)
            assert clock.text_content()==time and p.locator('#pause').get_attribute('aria-label')=='Play', clock.text_content()
        assert previous.is_hidden()
        where=following.bounding_box()
        press(following);previous.wait_for()
        other=seed();title=p.title();assert other!='arcturus' and '&t=' not in p.url
        assert following.bounding_box()==where
        p.wait_for_function('document.querySelector("#seek").valueAsNumber>.3')
        # Nothing is cut or pushed out of the window by the extra button.
        assert p.evaluate("""()=>[...document.querySelectorAll('#modes,#modes button')].every(e=>{
            const r=e.getBoundingClientRect();return e.scrollWidth<=e.clientWidth+1&&r.left>=0&&r.right<=innerWidth})"""),width
        p.screenshot(path=f'review/return-{width}.png')
        press(previous);shows('Cygnus IV','0:41.5')
        assert previous.is_hidden() and seed()=='arcturus'
        press(p.locator('#shareTime'));p.locator('#toast.show').filter(has_text='0:41.5').wait_for()
        assert p.evaluate('navigator.clipboard.readText()')==url+'?seed=arcturus&t=41.5'
        # The rest does not depend on the size. Each part runs once.
        if width==390:
            # The browser goes both ways, and a reload keeps the place.
            p.go_forward();p.wait_for_function('t=>document.title===t',arg=title)
            assert seed()==other and previous.is_visible() and p.locator('#pause').get_attribute('aria-label')=='Play'
            assert not clock.text_content().startswith('0:00.0')
            p.reload(timeout=90000);p.locator('#splash').wait_for(state='hidden');assert previous.is_visible()
            p.go_back();p.locator('#splash').wait_for(state='hidden');shows('Cygnus IV','0:41.5')
            # A battle that played to its end is returned to before the fade.
            end=float(p.locator('#seek').get_attribute('max'))
            p.locator('#seek').evaluate("(e,t)=>{e.value=t;e.dispatchEvent(new Event('input'))}",round(end-.3,1))
            press(p.locator('#pause'));previous.wait_for(timeout=60000)
            p.go_back();p.wait_for_function('document.title.startsWith("Cygnus IV")')
            assert abs(p.locator('#seek').evaluate('e=>e.valueAsNumber')-(end-2.2))<.11
            assert p.evaluate('history.state.place')==0
        if not small:
            p.keyboard.press('p');p.wait_for_timeout(200);assert seed()=='arcturus'
            p.keyboard.press('n');previous.wait_for();p.keyboard.press('p');shows('Cygnus IV','0:41.5')
            p.keyboard.press('n');previous.focus();p.keyboard.press('Enter');shows('Cygnus IV','0:41.5')
            assert p.evaluate('document.activeElement.id')=='next'
        ctx.close()

def check_battles(browser,url,errors):
    """Choose a battle with touch or mouse and return to the exact visit."""
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        touch=width<600
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch,
                           permissions=['clipboard-read','clipboard-write'])
        audio=audio_contexts(p)
        inspect(p,url+'?test&seed=arcturus&t=41.5',errors)
        press=lambda b:b.tap() if touch else b.click()
        opener=p.get_by_role('button',name='Battles',exact=True)
        dialog=p.get_by_role('dialog',name='Battles',exact=True)
        custom=dialog.get_by_role('textbox',name='Custom seed')
        recent=p.locator('#recent bdi')
        def opened():
            press(opener)
            assert dialog.is_visible() and p.locator('#featured button').first.evaluate('b=>b===document.activeElement')
        def started():
            dialog.wait_for(state='hidden')
            p.evaluate('armada.frame(0)')
            data=stats(p)
            assert dialog.is_hidden() and not data['paused'] and data['mode']!='free'
            assert p.evaluate("!new URL(location.href).searchParams.has('t') && armada.world.seed===new URL(location.href).searchParams.get('seed')")
            assert p.locator('#markers .hit').count()==p.evaluate('armada.world.highlights.filter(h=>h.hit).length')
            assert not audio
            return data['seed']

        press(p.locator('#free'))
        for w,h in ([(360,640),(844,390),(390,844)] if touch else [(width,height)]):
            p.set_viewport_size(dict(width=w,height=h))
            for vr in (False,True):
                p.locator('#xr').evaluate('(e,vr)=>e.hidden=!vr',vr)
                assert p.evaluate("""()=>{
                    let edge=0;
                    return [...document.querySelectorAll('.brand,.tools button')].every(e=>{
                      const r=e.getBoundingClientRect();
                      if(!r.width)return true;
                      const fits=r.left>=edge&&r.right<=innerWidth&&e.scrollWidth<=e.clientWidth+1;
                      edge=r.right;return fits;
                    });
                }"""),(w,vr)
            opened()
            assert dialog.evaluate("""d=>{
                const r=d.getBoundingClientRect(),list=d.querySelector('.battleChoices');
                return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&
                  list.scrollWidth<=list.clientWidth+1&&[...d.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+1);
            }"""),w
            p.keyboard.press('Escape')
            assert dialog.is_hidden() and p.locator('#free').get_attribute('aria-pressed')=='true'
        opened()
        assert p.locator('#featured bdi').all_text_contents()==['arcturus','vesper','kepler','vega','rhea','4-0005']
        custom.press_sequentially('mn phw?')
        assert dialog.is_visible() and p.evaluate('armada.world.seed')=='arcturus' and not audio
        p.mouse.click(2,2)
        assert dialog.is_hidden()
        opened()
        glass=p.locator('#featured button').filter(has_text='4-0005')
        assert glass.locator('.pair').inner_text().split()==['Glass','vs','Kinetic']
        glass.evaluate("""button=>button.addEventListener('click',()=>requestAnimationFrame(()=>{
            const box=document.querySelector('#launching');
            window.feedback=[armada.world.seed,box.offsetHeight>0,box.textContent];
        }),{once:true})""")
        press(glass)
        assert started()=='4-0005' and p.locator('#sector').inner_text()=='Nysa Veil'
        assert p.evaluate('window.feedback')==['arcturus',True,'Launching Nysa Veil…']
        opened()
        press(dialog.get_by_role('button',name='Kinetic vs Glass'))
        seed=started()
        assert seed.startswith('4-') and p.evaluate('armada.world.fleets.map(f=>f.family).sort()')==[0,2]
        p.evaluate('armada.frame(33.7)')
        opened()
        assert recent.all_text_contents()==[seed,'4-0005','arcturus']
        custom.fill('   ')
        assert p.locator('#launch').is_disabled()
        word='5-0001' if touch else 'A + Ö & #? 🪐'
        custom.fill(word)
        if touch:press(dialog.get_by_role('button',name='Launch'))
        else:custom.press('Enter')
        assert started()==word
        press(p.locator('#share'))
        p.locator('#toast.show').filter(has_text='Battle link copied').wait_for()
        assert p.evaluate("async()=>new URL(await navigator.clipboard.readText()).searchParams.get('seed')")==word
        press(p.locator('#ships'))
        assert p.locator('#roster').is_visible()
        p.keyboard.press('Escape')
        opened()
        assert recent.all_text_contents()==[word,seed,'4-0005']
        press(p.locator('#recent button').nth(1))
        assert started()==seed
        p.evaluate('armada.frame(7.5)')
        for expected,clock in [(word,'0:00.0'),(seed,'0:33.7')]:
            press(p.locator('#previous'))
            p.wait_for_function('s=>armada.world.seed===s',arg=expected)
            assert p.locator('#clock').text_content()==clock and p.locator('#pause').get_attribute('aria-label')=='Play'
        p.close()

def check_history(browser,url,errors):
    """The moment follows each battle, however it is left and found again."""
    p=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);watch(p,errors);p.set_default_timeout(20000)
    p.goto(url+'?test&seed=arcturus&t=41.5',timeout=90000)
    p.wait_for_function('window.armada?.stats.mode!==undefined')
    def at(name,time):
        p.wait_for_function('n=>armada.world.seed===n',arg=name)
        assert p.locator('#clock').text_content()==time and p.locator('#pause').get_attribute('aria-label')=='Play',(name,p.locator('#clock').text_content())
    def leave(name,time):
        p.evaluate('([n,t])=>{armada.frame(t);armada.next(n)}',[name,time])
        p.wait_for_function('n=>armada.world.seed===n',arg=name)
    leave('vega',41.5);p.go_back();at('arcturus','0:41.5')
    # Left again at another moment, by going forward.
    p.evaluate('armada.frame(66.3)');p.go_forward();p.wait_for_function('armada.world.seed==="vega"')
    leave('kepler',23.4);p.evaluate('armada.frame(54.3)')
    p.keyboard.press('p');at('vega','0:23.4');p.keyboard.press('p');at('arcturus','1:06.3')
    # A reload forgets nothing.
    p.go_forward();at('vega','0:23.4');p.reload(timeout=90000);p.wait_for_function('window.armada?.stats.mode!==undefined')
    p.go_forward();at('kepler','0:54.3')
    # A fragment is no battle of its own, also after a reload.
    p.evaluate('location.hash="one"');p.evaluate('location.hash="two"');p.wait_for_function('history.state?.place===2')
    p.reload(timeout=90000);p.wait_for_function('window.armada?.stats.mode!==undefined')
    p.locator('#previous').tap();at('vega','0:23.4')
    # The guide of a paused battle goes away with it.
    p.locator('#help').tap();assert p.locator('#hits').is_visible()
    p.go_back();at('arcturus','1:06.3');assert p.locator('#guide').is_hidden() and p.locator('#previous').is_hidden()
    p.locator('#help').tap();assert 'Nadir' in p.locator('#remaining').text_content()
    p.close()

def assert_fleet_counts(p):
    table=p.get_by_role('table',name='Remaining',exact=True)
    assert table.is_visible() and table.locator('caption').is_visible()
    expected=p.evaluate("""()=>armada.world.fleets.map(f=>[f.name,
        f.ships.filter(u=>u.die>armada.stats.t).length,
        f.wings.filter(u=>u.die>armada.stats.t).length])""")
    rows=table.evaluate('el=>Array.from(el.rows,r=>Array.from(r.cells,c=>c.innerText))')
    totals=p.locator('.names b').all_text_contents()
    assert len(rows)==len(totals)==len(expected)==2
    for row,total,(name,ships,fighters) in zip(rows,totals,expected):
        assert row==[name,'1 ship' if ships==1 else f'{ships} ships',
                    '1 fighter' if fighters==1 else f'{fighters} fighters'], (stats(p),row,expected)
        assert int(total)==ships+fighters, (stats(p),row,total)

def assert_fleet_columns(p):
    # The glyphs, not just the cells, share both edges with the text and the first column of shortcuts.
    left,right=p.evaluate("""()=>{
        const edges=el=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect()};
        const table=document.querySelector('#remaining'),row=document.querySelector('#shortcuts>div');
        return [[document.querySelector('#info'),table.caption,...Array.from(table.rows,r=>r.cells[0]),row.firstChild].map(el=>edges(el).left),
                [...Array.from(table.rows,r=>r.cells[2]),row.lastChild].map(el=>edges(el).right)];
    }""")
    assert max(left)-min(left)<.5 and max(right)-min(right)<.5, (p.viewport_size,left,right)

def check_fleet_counts(browser,url,errors):
    for width,height,locale in [(390,844,'sv-SE'),(412,915,'en-GB'),(844,390,'en-GB'),(1440,900,'en-GB')]:
        touch=width<1000
        p=browser.new_page(viewport={'width':width,'height':height},locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+'?test&seed=arcturus&t=0',errors)
        guide=p.locator('#guide')
        for seed in ('arcturus','kepler'):
            if seed=='kepler':
                p.evaluate('armada.prepare("kepler")')
                p.locator('#next').click()
                p.evaluate('armada.frame(0)')
                assert not stats(p)['paused']
                p.locator('#help').click()
                assert guide.is_visible() and p.locator('#remaining').is_hidden()
                p.keyboard.press('Escape')
                p.locator('#pause').click()
            # The first ship is lost within one displayed tenth. Rewind after the finale.
            loss=p.evaluate('armada.world.kills[0].die')
            finale,end=p.evaluate('[armada.world.finale,armada.world.end]')
            for t in (0,loss-.0001,loss,66.3,finale+1,end-.1,41.5):
                p.evaluate('t=>armada.frame(t)',t)
                s=stats(p)
                assert s['seed']==seed and s['paused'] and s['t']==t, s
                clock=p.locator('#clock').text_content()
                assert p.locator('#remaining').is_hidden()
                if touch:p.locator('#help').tap()
                else:p.keyboard.press('?')
                assert_fleet_counts(p)
                assert_fleet_columns(p)
                assert guide.evaluate('g=>g.scrollWidth<=g.clientWidth')
                if t==66.3:
                    button=guide.get_by_role('button',name='Next hit',exact=True)
                    button.click(trial=True)
                    p.screenshot(path=f'review/fleets-{seed}-{width}.png')
                p.keyboard.press('Escape')
                assert guide.is_hidden() and p.locator('#pause').get_attribute('aria-label')=='Play'
                assert p.locator('#clock').text_content()==clock
        p.close()

def check_ships(browser,url,errors):
    """Follow a ship, rewind a loss and watch it change status in the open list."""
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        touch=width<600
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+'?bench&seed=arcturus&t=106.2',errors)
        press=lambda b:b.tap() if touch else b.click()
        ships=p.get_by_role('button',name='Ships',exact=True)
        dialog=p.get_by_role('dialog',name='Ships',exact=True)
        pause=p.locator('#pause')
        fixed=p.locator('footer').bounding_box()
        press(ships)
        assert dialog.is_visible()
        assert p.locator('#fleet0 li button').first.evaluate('b=>document.activeElement===b')
        p.screenshot(path=f'review/ships-{width}.png')
        p.keyboard.press('ArrowDown')
        assert p.locator('#fleet0 li button').nth(1).evaluate('b=>document.activeElement===b')
        for side in (0,1):
            fleet=p.locator(f'#fleet{side}')
            name,ships_left,fighters,bombers,rows=p.evaluate("""side=>{
              const {t}=armada.stats,f=armada.world.fleets[side],live=u=>u.die>t;
              const groups=new Set(f.wings.filter(live).map(u=>u.row));
              const bombers=[...groups].filter(r=>r.members[0].bomber).length;
              return [f.name,f.ships.filter(live).length,groups.size-bombers,bombers,
                f.ships.map(u=>[u.rank,live(u)?null:u.die,
                  live(u)&&Object.values(u.systems||{}).some(s=>s.down<=t)])];
            }""",side)
            if touch:press(dialog.get_by_role('button',name=name,exact=True))
            assert fleet.is_visible() and fleet.get_attribute('aria-label')==name
            assert fleet.locator('.summary span').all_text_contents()==[
                f'{ships_left} / {len(rows)} ships',f'{fighters} fighter · {bombers} bomber squadrons']
            names=fleet.locator('li button').evaluate_all("bs=>bs.map(b=>b.getAttribute('aria-label'))")
            assert len(set(names))==len(names)==len(rows)
            for label,(rank,loss,down) in zip(names,rows):
                assert name in label and ['','Destroyer','Cruiser','Battleship','Flagship'][rank] in label
                tenth=round(loss*10) if loss else 0
                state=f'Lost {tenth//600}:{tenth//10%60:02}.{tenth%10}' if loss else 'Active'
                assert state in label and ('offline' in label)==down, label
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth')
            assert fleet.locator('ol').evaluate('l=>l.scrollWidth<=l.clientWidth && l.scrollHeight>l.clientHeight')
        nadir=p.locator('#fleet1 li button')
        nadir.first.focus()
        p.keyboard.press('End')
        assert nadir.last.evaluate('b=>document.activeElement===b && b.closest("ol").scrollTop>0')
        p.keyboard.press('Home')
        p.keyboard.press('ArrowLeft')
        p.keyboard.press('ArrowDown')
        assert p.locator('#fleet0 li button').nth(1).evaluate('b=>document.activeElement===b')
        p.keyboard.press('n')
        p.keyboard.press('Escape')
        assert dialog.is_hidden() and ships.evaluate('b=>document.activeElement===b')
        assert stats(p)['seed']=='arcturus' and stats(p)['mode']!='free'
        press(ships)
        if touch:press(dialog.get_by_role('button',name='Nadir'))
        press(nadir.first)
        def following(index,t):
            p.wait_for_function("""([i,t])=>{
              const a=armada,u=a.world.fleets[1].ships[i],v=u.pos.clone().project(a.eye);
              return a.stats.mode==='free' && a.stats.paused && a.stats.t===t && a.ui.pilot.ship===u &&
                Math.abs(v.x)+Math.abs(v.y)<.001 && v.z<1;
            }""",arg=[index,t])
            assert dialog.is_hidden() and pause.evaluate('b=>document.activeElement===b')
            assert p.locator('footer').bounding_box()==fixed
        following(0,106.2)
        assert 'Following Nadir' in p.locator('#toast').text_content()
        press(ships)
        assert nadir.first.get_attribute('aria-current')=='true'
        press(dialog.get_by_role('button',name='Close'))
        following_ship=p.evaluate('armada.ui.pilot.ship===armada.world.fleets[1].ships[0]')
        assert following_ship
        press(ships)
        loss=p.evaluate('armada.world.fleets[1].ships[4].die')
        assert 'Lost 0:36.4' in nadir.nth(4).text_content()
        if touch:press(nadir.nth(4))
        else:nadir.nth(4).press('Enter')
        following(4,loss-3)
        press(pause)
        press(ships)
        assert nadir.nth(4).evaluate('b=>document.activeElement===b')
        assert 'Active' in nadir.nth(4).text_content()
        p.wait_for_function('t=>armada.stats.t>=t',arg=loss)
        assert nadir.nth(4).evaluate('b=>document.activeElement===b && b.textContent.includes("Lost 0:36.4")')
        assert p.evaluate('armada.ui.pilot.ship===armada.world.fleets[1].ships[4] && !armada.stats.paused')
        p.keyboard.press('Escape')
        p.wait_for_function('t=>armada.stats.t>=t+6 && !armada.ui.pilot.ship',arg=loss)
        assert 'Free flight' in p.locator('#toast.show').text_content()
        press(p.locator('#director'))
        p.wait_for_function("armada.stats.mode!=='free' && !armada.ui.pilot.ship")
        # A ship can be alive yet still be in hyperspace.
        press(pause)
        for moment,expr in [(0,'u.arrive'),(167,'u.depart-3')]:
            p.locator('#seek').evaluate('''(s,t)=>{s.value=t;s.dispatchEvent(new Event('input'))}''',moment)
            p.wait_for_function('t=>armada.stats.t===t',arg=moment)
            press(ships)
            press(p.locator('#fleet0 li button').first)
            p.wait_for_function("""()=>{const u=armada.world.fleets[0].ships[0];
                return armada.ui.pilot.ship===u && armada.stats.t==="""+expr+"}")
        press(ships)
        p.evaluate("armada.next('kepler')")
        assert dialog.is_hidden() and p.evaluate('!armada.ui.pilot.ship')
        press(ships)
        assert p.locator('#shipList li').count()==p.evaluate('armada.world.ships.length')
        p.close()

def check_ships_filter(browser,url,errors):
    """Filter both fleets by status, live, without moving the dialog or losing focus."""
    keys=['all','active','damaged','lost']
    for width,height,locale in [(1440,900,'en-GB'),(390,844,'sv-SE'),(844,390,'sv-SE'),(320,568,'en-GB'),(740,360,'en-GB')]:
        touch,single=width<1000,width<760
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+'?bench&seed=arcturus&t=0',errors)
        press=lambda b:b.tap() if touch else b.click()
        dialog,ships=p.locator('#roster'),p.locator('#ships')
        button=lambda key:dialog.locator(f'[data-filter={key}]')
        def seek(t):
            p.evaluate("""t=>{const s=document.querySelector('#seek');s.value=t;s.dispatchEvent(new Event('input'))}""",t)
            p.wait_for_function('t=>Math.abs(armada.stats.t-t)<.06',arg=t)
        # The visitor's own measure, from the battle rather than the list.
        expected="""()=>{
          const {t}=armada.stats,hp=z=>z.hits.reduce((n,h)=>n-(h.end<=t?h.damage:0),100);
          const is={all:u=>true,active:u=>u.die>t,lost:u=>u.die<=t,
            damaged:u=>u.die>t&&Object.values(u.systems||{}).some(z=>hp(z)<100)};
          return armada.world.fleets.map(f=>{
            const seen=[0,0,0,0,0],rows=[...f.ships].sort((a,b)=>b.rank-a.rank).map(u=>
              [['','Destroyer','Cruiser','Battleship','Flagship'][u.rank]+(u.rank<4?' '+String(++seen[u.rank]).padStart(2,'0'):''),u]);
            return Object.fromEntries(Object.entries(is).map(([k,ok])=>[k,rows.filter(([,u])=>ok(u)).map(([name])=>name)]));
          });
        }"""
        def names(side):
            return p.locator(f'#fleet{side} li:not([hidden]) button>span:first-of-type').all_text_contents()
        def assert_filter(key,box):
            want=p.evaluate(expected)
            for side in (0,1):
                assert names(side)==want[side][key],(width,key,names(side),want[side][key])
                none=p.locator(f'#fleet{side} .none')
                assert none.evaluate('n=>!n.hidden')==(not want[side][key])
                if not want[side][key]:
                    assert none.text_content()=={'active':'No active ships','damaged':'No damaged ships','lost':'No lost ships yet'}[key]
            view=[want[p.evaluate("+document.querySelector('.fleets .chosen').id.at(-1)")]] if single else want
            for k in keys:
                assert button(k).text_content().split()==[k.capitalize(),str(sum(len(f[k]) for f in view))],(width,k)
                assert button(k).get_attribute('aria-pressed')==str(k==key).lower()
            assert dialog.bounding_box()==box and p.locator('.sift').bounding_box()==bar
        press(ships)
        box,bar=dialog.bounding_box(),p.locator('.sift').bounding_box()
        # Nothing is cut off and the list keeps its room.
        assert dialog.evaluate("d=>[d,...d.querySelectorAll('.sift,.sift .metric,.sift button')].every(e=>e.scrollWidth<=e.clientWidth+1)")
        edges=dialog.locator('.sift button').evaluate_all('bs=>bs.map(b=>{const r=b.getBoundingClientRect();return [r.left,r.right,r.top]})')
        assert all(a[1]<=b[0] and a[2]==b[2] for a,b in zip(edges,edges[1:])) and edges[-1][1]<=box['x']+box['width']
        assert p.locator('#fleet0 ol').bounding_box()['height']>=100,(width,p.locator('#fleet0 ol').bounding_box())
        for key in keys:
            press(button(key));assert_filter(key,box)
        # The filter stays when the list is reopened, and an empty list still takes focus.
        p.screenshot(path=f'review/filter-empty-{width}.png')
        p.keyboard.press('Escape')
        press(ships)
        assert button('lost').evaluate('b=>document.activeElement===b')
        assert_filter('lost',box)
        p.keyboard.press('Escape')
        for t in (36.3,62,106.2,p.evaluate('armada.world.end')-3):
            seek(t)
            press(ships)
            for key in keys:
                press(button(key));assert_filter(key,box)
                if single:
                    press(dialog.locator('.fleetSwitch button').nth(1));assert_filter(key,box)
                    press(dialog.locator('.fleetSwitch button').nth(0))
                if t==106.2:p.screenshot(path=f'review/filter-{key}-{width}.png')
            p.keyboard.press('Escape')
        # A focused ship leaves the list as it is lost. Focus goes to the next one.
        lost=p.evaluate("""()=>{const f=armada.world.fleets[1],u=f.ships[4];return [u.die,[...f.ships].sort((a,b)=>b.rank-a.rank).indexOf(u)]}""")
        seek(lost[0]-1.5)
        press(ships);press(button('active'))
        if single:press(dialog.locator('.fleetSwitch button').nth(1))
        row=p.locator('#fleet1 li button').nth(lost[1])
        row.focus()
        after=p.evaluate("i=>[...document.querySelectorAll('#fleet1 li')].slice(i+1).find(l=>!l.hidden).textContent",lost[1])
        p.evaluate("document.querySelector('#pause').click()")
        p.wait_for_function('t=>armada.stats.t>t+.2',arg=lost[0])
        assert row.is_hidden() and p.evaluate("document.activeElement.closest('#fleet1 li')?.textContent")==after
        p.evaluate("document.querySelector('#pause').click()")
        # Arrows walk the visible rows only.
        press(button('lost'))
        shown=p.locator('#fleet1 li:not([hidden]) button')
        shown.first.focus()
        for i in range(1,shown.count()):
            p.keyboard.press('ArrowDown')
            assert shown.nth(i).evaluate('b=>document.activeElement===b')
        p.keyboard.press('ArrowLeft')
        assert p.evaluate("document.activeElement!==document.body && !!document.activeElement.closest('#roster')")
        # Under a finger the list keeps still.
        p.keyboard.press('Escape')
        seek(lost[0]-1)
        press(ships);press(button('active'))
        if single:press(dialog.locator('.fleetSwitch button').nth(1))
        row.scroll_into_view_if_needed()
        row.dispatch_event('pointerdown')
        p.evaluate("document.querySelector('#pause').click()")
        p.wait_for_function('t=>armada.stats.t>t+.2',arg=lost[0])
        assert row.is_visible() and 'Active' in row.text_content()
        row.dispatch_event('pointerup')
        p.wait_for_timeout(700)
        assert row.is_hidden()
        p.evaluate("document.querySelector('#pause').click()")
        # Follow from a filtered list. Next still steps through the whole fleet.
        press(button('lost'))
        press(row)
        p.wait_for_function('armada.ui.pilot.ship===armada.world.fleets[1].ships[4]')
        assert dialog.is_hidden()
        p.locator('#followNext').evaluate('b=>b.click()')
        p.wait_for_function("""i=>armada.ui.pilot.ship===[...armada.world.fleets[1].ships].sort((a,b)=>b.rank-a.rank)[i+1]""",arg=lost[1])
        # Turning the screen keeps the focus on the ship, and off the hidden tabs.
        if (width,height)==(844,390):
            seek(106.2)
            press(ships);press(button('lost'))
            shown.first.focus()
            p.set_viewport_size(dict(width=390,height=844))
            p.wait_for_timeout(200)
            assert shown.first.is_visible() and shown.first.evaluate('b=>document.activeElement===b')
            # Arrows also work from the tab of the other fleet.
            dialog.locator('.fleetSwitch button').first.focus()
            p.keyboard.press('End')
            assert p.locator('#fleet0 li:not([hidden]) button').last.evaluate('b=>document.activeElement===b')
            dialog.locator('.fleetSwitch button').first.focus()
            p.set_viewport_size(dict(width=844,height=390))
            p.wait_for_timeout(200)
            visible="""()=>{const b=document.activeElement,l=b.closest('.fleets ol')?.getBoundingClientRect(),r=b.getBoundingClientRect();
              return !!l&&r.top>=l.top-1&&r.bottom<=l.bottom+1}"""
            assert p.evaluate(visible)
            # A ship far down the list is still in view on the shorter screen.
            p.set_viewport_size(dict(width=390,height=844))
            p.wait_for_timeout(200)
            dialog.locator('.fleetSwitch button').nth(1).focus()
            p.keyboard.press('End')
            p.set_viewport_size(dict(width=844,height=390))
            p.wait_for_timeout(200)
            assert p.evaluate(visible) and shown.last.evaluate('b=>document.activeElement===b')
            p.keyboard.press('Escape')
            # Left towards an empty list stays on the ship, and so does a turn.
            seek(36.5)
            press(ships);press(button('lost'))
            shown.first.focus()
            p.keyboard.press('ArrowLeft')
            p.set_viewport_size(dict(width=390,height=844))
            p.wait_for_timeout(200)
            assert shown.first.is_visible() and shown.first.evaluate('b=>document.activeElement===b')
            p.keyboard.press('Escape')
            # A finger held while the dialog is closed and reopened picks nothing.
            press(ships);press(button('all'))
            b=p.locator('#fleet0 li button').nth(3).bounding_box()
            following=p.evaluate('armada.ui.pilot.ship?.id??null')
            cdp=p.context.new_cdp_session(p)
            cdp.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=b['x']+60,y=b['y']+20)]))
            p.keyboard.press('Escape')
            ships.focus();p.keyboard.press('Enter')
            assert dialog.is_visible()
            cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
            p.wait_for_timeout(600)
            assert dialog.is_visible() and p.evaluate('armada.ui.pilot.ship?.id??null')==following
            press(p.locator('#fleet0 li button').nth(3))
            assert dialog.is_hidden()
            p.set_viewport_size(dict(width=844,height=390))
        # A new battle starts from All.
        p.evaluate("armada.next('kepler')")
        press(ships)
        assert button('all').get_attribute('aria-pressed')=='true'
        assert p.locator('#shipList li:not([hidden])').count()==p.evaluate('armada.world.ships.length')
        p.close()

def check_ships_press(browser,url,errors):
    """A note that wraps during a press must not hand the tap to the row above."""
    for width,height in [(390,844),(844,390),(1440,900)]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),is_mobile=touch,has_touch=touch)
        inspect(p,url+'?test&seed=5-0009&t=122.3',errors)
        press=lambda b:b.tap() if touch else b.click()
        press(p.locator('#ships'));press(p.locator('[data-filter=active]'))
        if width<760:press(p.locator('.fleetSwitch button').filter(has_text='Nova'))
        row=p.locator('.fleets section[aria-label=Nova] button',has_text='Battleship 02')
        flag=p.locator('.fleets section[aria-label=Nova] button',has_text='Flagship')
        row.scroll_into_view_if_needed()
        b=row.bounding_box();x,y=b['x']+b['width']/2,b['y']+7;before=flag.text_content()
        if touch:
            cdp=p.context.new_cdp_session(p)
            cdp.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=x,y=y)]))
        else:p.mouse.move(x,y);p.mouse.down()
        p.evaluate('armada.frame(122.55)')
        assert flag.text_content()==before and row.bounding_box()==b
        if touch:cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
        else:p.mouse.up()
        p.wait_for_function('armada.ui.pilot.ship')
        assert p.evaluate("(u=>[u.f.name,u.rank])(armada.ui.pilot.ship)")==['Nova',3]
        # The note does change at that moment, so the press was a real one.
        press(p.locator('#ships'))
        assert flag.text_content()!=before
        p.close()

def check_stats(browser,url,errors):
    """The curve agrees with the battle, and a chosen moment is the one shown."""
    for seed,width,height,locale in [('arcturus',1440,900,'en-GB'),('5-0001',390,844,'sv-SE'),('arcturus',844,390,'sv-SE'),('5-0001',360,640,'en-GB')]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+f'?bench&seed={seed}&t=66.3',errors)
        press=lambda b:b.tap() if touch else b.click()
        dialog,chart,pause=p.locator('#roster'),p.locator('.chart'),p.locator('#pause')
        ships=p.locator('#ships')
        # The visitor's own measure: how many are left at a time.
        left="""([t,squads])=>armada.world.fleets.map(f=>
          (squads?f.squadrons.map(r=>Math.max(...r.members.map(u=>u.die))):f.ships.map(u=>u.die)).filter(d=>d>t).length)"""
        shown=lambda:[int(x) for x in p.locator('.keys b').all_text_contents()]
        def open_stats():
            press(ships)
            size=dialog.bounding_box()
            assert p.locator('#shipList').is_visible() and p.locator('#stats').is_hidden()
            press(p.get_by_role('tab',name='Battle stats'))
            assert p.get_by_role('dialog',name='Battle stats',exact=True).is_visible()
            assert p.locator('#shipList').is_hidden() and dialog.bounding_box()==size
            p.locator('.chart .curve').first.wait_for()
        fixed=p.locator('footer').bounding_box()
        open_stats()
        p.screenshot(path=f'review/stats-{width}.png')
        assert shown()==p.evaluate(left,[66.3,False]) and p.locator('.chart .curve').count()==2
        # Inside the screen, with nothing cut off sideways and every row in reach.
        box=dialog.bounding_box()
        assert box['x']>=0 and box['y']>=0 and box['x']+box['width']<=width and box['y']+box['height']<=height
        assert dialog.evaluate("""d=>[d,d.querySelector('#stats'),...d.querySelectorAll('#stats th,#stats td')].every(e=>e.scrollWidth<=e.clientWidth+1)""")
        assert chart.bounding_box()['height']>=130
        p.locator('#stats tbody tr').last.scroll_into_view_if_needed()
        assert p.locator('#stats tbody tr').last.is_visible()
        rows=p.locator('#classes tbody').first.locator('tr').evaluate_all('rs=>rs.map(r=>[...r.cells].map(c=>c.textContent))')
        expected=p.evaluate("""()=>{
          const {t}=armada.stats,w=armada.world,names=['Flagship','Battleships','Cruisers','Destroyers','Fighter squadrons','Bomber squadrons'];
          return names.map((name,i)=>[name,...w.fleets.flatMap(f=>{
            const all=i<4?f.ships.filter(u=>u.rank===4-i).map(u=>u.die):
              f.squadrons.filter(r=>(r.mission==='strike')===(i===5)).map(r=>Math.max(...r.members.map(u=>u.die)));
            return [all.filter(d=>d>t).length+' / '+all.length,String(all.filter(d=>d<=w.end).length)];
          })]);
        }""")
        assert rows==expected, (rows,expected)
        press(p.get_by_role('button',name='Squadrons',exact=True))
        assert shown()==p.evaluate(left,[66.3,True])
        press(p.locator('[data-metric=ships]'))
        chart.scroll_into_view_if_needed()
        # Keys step through the battle with the chart still open.
        chart.focus()
        p.keyboard.press('ArrowRight')
        p.wait_for_function('Math.abs(armada.stats.t-67.3)<1e-6')
        p.keyboard.press('PageDown')
        p.wait_for_function('Math.abs(armada.stats.t-57.3)<1e-6')
        assert dialog.is_visible() and shown()==p.evaluate(left,[57.3,False])
        assert '0:57.3' in chart.get_attribute('aria-valuetext')
        end=p.evaluate('armada.world.end')
        p.keyboard.press('End')
        p.wait_for_function('t=>armada.stats.t>t-2.4&&armada.stats.t<=t-2.2+1e-6',arg=end)
        assert stats(p)['seed']==seed
        def spot(time):
            # Half a pixel is a fraction of a second. The jump is checked below.
            b=chart.bounding_box()
            return b['x']+26+4+(b['width']-26-22-8)*time/end,b['y']+24+(b['height']-60)*.45
        def tap(x,y):
            if touch:p.touchscreen.tap(x,y)
            else:p.mouse.click(x,y)
        pixel=end/(chart.bounding_box()['width']-56)
        tap(*spot(100))
        p.wait_for_function('([t,near])=>Math.abs(armada.stats.t-t)<=near+.06',arg=[100,pixel])
        assert dialog.is_hidden() and stats(p)['paused'] and stats(p)['mode']!='free'
        assert pause.evaluate('b=>document.activeElement===b') and p.locator('footer').bounding_box()==fixed
        landed=stats(p)['t']
        assert abs(landed*10-round(landed*10))<1e-6
        # The late click of a tap must not reach the controls behind.
        p.wait_for_timeout(350)
        assert stats(p)['t']==landed and stats(p)['paused'] and stats(p)['seed']==seed
        # A drag previews the moment and lands where it is let go.
        open_stats()
        chart.scroll_into_view_if_needed()
        (x0,y),(x1,_)=spot(20),spot(130)
        if touch:
            cdp=p.context.new_cdp_session(p)
            move=lambda kind,x:cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y}] if x else []})
            move('touchStart',x0)
            for i in range(1,9):move('touchMove',x0+(x1-x0)*i/8)
        else:
            p.mouse.move(x0,y);p.mouse.down();p.mouse.move(x1,y,steps=8)
            assert p.evaluate('getSelection().toString()')==''
        p.wait_for_function("document.querySelector('.at').textContent.startsWith('2:')")
        assert stats(p)['t']==landed and dialog.is_visible()
        if touch:move('touchEnd',None)
        else:p.mouse.up()
        p.wait_for_function('([t,near])=>Math.abs(armada.stats.t-t)<=near+.06',arg=[130,pixel])
        assert dialog.is_hidden() and stats(p)['paused']
        # Chrome drops a tap within a few dozen ms of a flick. No hand is that fast.
        p.wait_for_timeout(400)
        # A ring is the event itself, so it jumps as the timeline's marker does.
        open_stats()
        chart.scroll_into_view_if_needed()
        ring=p.locator('.chart .well .glyph').first.bounding_box()
        tap(ring['x']+ring['width']/2,ring['y']+ring['height']/2)
        first=p.evaluate('Math.min(...armada.world.wells.map(f=>f.t))-1')
        p.wait_for_function('t=>armada.stats.t===t',arg=first)
        assert dialog.is_hidden() and stats(p)['paused']
        # Playback goes on: the counts follow and a jump does not pause it.
        press(pause)
        open_stats()
        p.wait_for_function('armada.stats.t>'+str(first+.6))
        assert not stats(p)['paused']
        tap(*spot(40))
        p.wait_for_function('armada.stats.t>=38&&armada.stats.t<44')
        assert dialog.is_hidden() and not stats(p)['paused']
        # The far edge shows the last view instead of starting the next battle.
        press(pause)
        open_stats()
        chart.scroll_into_view_if_needed()
        tap(spot(end)[0]+12,spot(end)[1])
        p.wait_for_function('t=>armada.stats.t>t-2.4&&armada.stats.t<=t-2.2+1e-6',arg=end)
        assert stats(p)['seed']==seed
        open_stats()
        p.evaluate("armada.next('kepler')")
        assert dialog.is_hidden()
        p.close()

def check_stats_fit(browser,url,errors):
    """Every event's preview and both headers fit, also on small and short screens."""
    p=browser.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True)
    inspect(p,url+'?bench&seed=kepler&t=95.3',errors)
    for seed in ('kepler','5-0013'):
        p.evaluate("s=>{armada.next(s,95.3)}",seed)
        for width,height in [(320,568),(360,640),(390,844),(640,360),(667,375),(740,360),(844,390),(1440,900)]:
            p.set_viewport_size(dict(width=width,height=height))
            p.locator('#ships').tap()
            p.locator('#statsTab').tap()
            p.locator('.chart .curve').first.wait_for()
            box,close=p.locator('#roster').bounding_box(),p.locator('#closeShips').bounding_box()
            assert close['x']+close['width']<=box['x']+box['width'], (width,close,box)
            assert p.evaluate("""()=>[...document.querySelectorAll('#stats th,#stats td')].every(e=>e.scrollWidth<=e.clientWidth+1)"""), (seed,width)
            for metric in ('ships','squadrons'):
                p.locator(f'[data-metric={metric}]').tap()
                seen=p.evaluate("""()=>{
                  const chart=document.querySelector('.chart'),at=document.querySelector('.at'),out=[];
                  for(const g of chart.querySelectorAll('.glyph')){
                    const b=g.getBoundingClientRect();
                    chart.dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:b.x+b.width/2,clientY:b.y+b.height/2}));
                    out.push([at.textContent,at.scrollWidth<=at.clientWidth]);
                  }
                  chart.dispatchEvent(new PointerEvent('pointerleave'));
                  return [...out,[at.textContent,at.scrollWidth<=at.clientWidth]];
                }""")
                assert len(seen)>=3 and all(fits for _,fits in seen), (seed,width,seen)
                assert any('Flagship lost' in text for text,_ in seen) and seen[-1][0]=='Now', seen
            if seed=='kepler':p.screenshot(path=f'review/fit-{width}.png')
            p.locator('#closeShips').tap()
    p.close()

honour_views=(('arcturus',1440,900,'sv-SE'),('5-0001',390,844,'en-GB'),('5-0013',844,390,'en-GB'),('vesper',320,568,'sv-SE'))
def check_honours(browser,url,errors,views=honour_views):
    """Top ships follow and jump, the scope matches the clock and the summary is copied."""
    for seed,width,height,locale in views:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+f'?bench&seed={seed}&t=66.3',errors)
        press=lambda b:b.tap() if touch else b.click()
        dialog,rows=p.locator('#roster'),p.locator('.honours li')
        def open_stats():
            press(p.locator('#ships'));press(p.locator('#statsTab'))
            rows.first.scroll_into_view_if_needed()
        def lost(t):
            return p.evaluate("t=>armada.world.fleets.map(f=>f.ships.filter(u=>u.die<=(t??armada.world.end)).length)",t)
        def table():
            return p.locator('#weapons tbody tr').evaluate_all('rs=>rs.map(r=>[...r.cells].slice(1).map(c=>+c.textContent))')
        open_stats()
        full=table()
        assert rows.count()==5 and [sum(r[0] for r in full),sum(r[2] for r in full)]==lost(None)
        p.screenshot(path=f'review/honours-{width}.png')
        fits="""()=>[...document.querySelectorAll('#roster,#stats,.honours,.honours *')].filter(e=>e.clientWidth&&!e.matches('.copied')&&e.scrollWidth>e.clientWidth+1).map(e=>(e.id||e.className||e.tagName)+' '+e.scrollWidth+'>'+e.clientWidth)"""
        assert p.evaluate(fits)==[], (width,p.evaluate(fits))
        for b in rows.locator('button').all():assert b.bounding_box()['height']>=44
        press(p.get_by_role('button',name='So far',exact=True))
        now=table()
        assert len(now)==len(full) and [sum(r[0] for r in now),sum(r[2] for r in now)]==lost(66.3)
        p.locator('#weapons').scroll_into_view_if_needed()
        p.screenshot(path=f'review/honours-now-{width}.png')
        press(p.get_by_role('button',name='Full battle',exact=True))
        # The exact text on the clipboard, with a link that opens this battle.
        p.evaluate("""()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>{window.copied=s;}}})}""")
        copy=p.locator('#copySummary')
        press(copy)
        p.wait_for_function("document.querySelector('#copySummary').textContent==='Copied'")
        text=p.evaluate('copied').split('\n')
        assert text[0].startswith('Armada · ') and 'victorious' in text[1] and text[-1].endswith('/?seed='+seed) and len(text)==8, text
        p.wait_for_function("document.querySelector('#copySummary').textContent==='Copy summary'")
        p.evaluate("()=>{navigator.clipboard.writeText=async()=>{throw Error('blocked')}}")
        press(copy)
        assert dialog.locator('textarea').input_value().split('\n')==text
        # Every time leads to a second before the deed, with its target in view.
        for i in range(5):
            deed=rows.nth(i).locator('.deed')
            label=deed.get_attribute('aria-label')
            press(deed)
            p.wait_for_function('l=>!document.querySelector("#roster").open&&l.startsWith(document.querySelector("#clock").textContent)',arg=label)
            assert stats(p)['paused'] and p.locator('#pause').evaluate('b=>document.activeElement===b')
            if stats(p)['mode']=='free':
                assert p.evaluate("""l=>{const a=armada,u=a.ui.pilot.ship,v=u.pos.clone().project(a.eye);
                  return Math.abs(v.x)<.5&&Math.abs(v.y)<.5&&v.z<1&&(l.endsWith('Flagship')?u.rank===4:u.rank<4)}""",label), (seed,label)
            open_stats()
        name=rows.first.locator('.who span').first.text_content()
        press(rows.first.locator('.who'))
        p.wait_for_function('n=>armada.ui.pilot.ship&&n.startsWith(armada.ui.pilot.ship.f.name)',arg=name)
        assert dialog.is_hidden() and name in p.locator('#toast').text_content().replace(' · ',' ',1)
        # The list keeps up with playback without taking the keyboard away.
        press(p.locator('#director'))
        p.locator('#seek').evaluate("(s,t)=>{s.value=t;s.dispatchEvent(new Event('input'))}",0)
        open_empty=lambda:(press(p.locator('#ships')),press(p.locator('#statsTab')),press(p.get_by_role('button',name='So far',exact=True)))
        open_empty()
        assert rows.count()==0 and p.locator('.honours .none').is_visible()
        p.keyboard.press('Escape')
        p.locator('#seek').evaluate("(s,t)=>{s.value=t;s.dispatchEvent(new Event('input'))}",60)
        press(p.locator('#pause'));open_empty()
        rows.first.locator('.who').focus()
        before=p.evaluate("document.querySelector('.honours ol').textContent")
        p.wait_for_function("b=>document.querySelector('.honours ol').textContent!==b",arg=before,timeout=20000)
        assert p.evaluate("document.activeElement.matches('.honours .who')")
        p.keyboard.press('Escape')
        if p.evaluate('!armada.stats.paused'):press(p.locator('#pause'))
        # A hit between press and release must neither eat the click nor move
        # another ship under the finger.
        go="(t=>{const s=document.querySelector('#seek');s.value=t;s.dispatchEvent(new Event('input'))})"
        p.evaluate(go+'(20)');open_empty()
        order="[...document.querySelectorAll('.honours .who>span')].map(e=>e.textContent)"
        swap=None
        for i in range(40,300):
            p.evaluate(go+f'({i/2})');p.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
            now=p.evaluate(order)
            if swap and now[0]!=swap[1]:break
            if now:swap=(i/2,now[0])
        assert now[0]!=swap[1]
        p.evaluate(go+f'({swap[0]})')
        p.wait_for_function('n=>'+order+'[0]===n',arg=swap[1])
        who=rows.first.locator('.who');who.scroll_into_view_if_needed();b=who.bounding_box()
        x,y=b['x']+60,b['y']+b['height']/2
        if touch:
            cdp=p.context.new_cdp_session(p)
            cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        else:p.mouse.move(x,y);p.mouse.down()
        p.evaluate(go+f'({swap[0]+.5})');p.wait_for_timeout(120)
        assert p.evaluate(order)[0]==swap[1]
        if touch:cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        else:p.mouse.up()
        p.wait_for_function("!document.querySelector('#roster').open&&armada.ui.pilot.ship")
        assert swap[1] in p.locator('#toast').text_content().replace(' · ',' ',1)
        p.evaluate("armada.next('kepler')")
        assert dialog.is_hidden()
        p.close()

def check_next_hit(browser,url,errors):
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        touch=width<600
        p=browser.new_page(viewport={'width':width,'height':height},locale=locale,is_mobile=touch,has_touch=touch)
        audio=audio_contexts(p)
        # The first missile is still approaching, but its jump time has passed. Two jumps remain.
        inspect(p,url+'?bench&seed=arcturus&t=41.5',errors)
        hits='armada.world.highlights.filter(h=>h.hit).map(h=>h.end)'
        first,second,last=p.evaluate(hits)
        guide=p.locator('#guide')
        button=guide.get_by_role('button',name='Next hit',exact=True)
        hint=guide.locator('#hitHint')
        assert 'Pause in Director mode' in hint.text_content() and 'next hit' in hint.text_content()
        assert p.locator('#next').get_attribute('aria-label')=='Next battle'
        assert p.locator('#nextHit path').get_attribute('d')!=p.locator('#next path').get_attribute('d')
        def unavailable(expect_hint=False):
            p.locator('#help').click()
            assert guide.is_visible() and guide.locator('#nextHit').is_hidden()
            if stats(p)['paused']:assert_fleet_counts(p)
            else:assert guide.locator('#remaining').is_hidden()
            assert hint.is_visible()==expect_hint
            p.keyboard.press('Escape')
        def jump(end,clock):
            slider=p.locator('#seek').bounding_box()
            if touch:p.locator('#help').tap()
            else:p.keyboard.press('?')
            assert button.is_visible() and hint.is_hidden()
            assert_fleet_counts(p)
            assert guide.evaluate('g=>g.scrollWidth<=g.clientWidth && g.scrollHeight<=g.clientHeight')
            if touch:
                button.tap()
            else:
                p.keyboard.press('Tab')
                assert button.evaluate('b=>b===document.activeElement')
                p.keyboard.press('Enter')
            p.wait_for_function('t=>armada.stats.t===t',arg=end-1)
            assert guide.is_hidden() and p.locator('#pause').evaluate('b=>b===document.activeElement')
            assert p.locator('#pause').get_attribute('aria-label')=='Play'
            assert p.locator('#clock').text_content()==clock
            assert p.locator('#seek').bounding_box()==slider
            s=stats(p)
            assert s['paused'] and s['mode']=='system' and s['audio']=='off' and not audio, s
            assert p.locator('#intel circle').is_visible()
            assert not p.locator('#unit').text_content().startswith('Meanwhile')

        p.locator('#free').click()
        unavailable()
        p.locator('#director').click()
        jump(second,'1:06.3')
        jump(last,'1:36.5')
        unavailable()
        assert stats(p)['t']==last-1
        p.locator('#seek').press('Home')
        p.wait_for_function('armada.stats.t===0')
        jump(first,'0:41.3')
        p.keyboard.press('Space')
        p.wait_for_function("""()=>{const h=armada.world.highlights[0];
            return h.target.strikes.includes(h) && armada.stats.mode==='system'}""")
        assert not stats(p)['paused'] and p.locator('#action').text_content()=='Fleet link lost'
        # A jump focuses Play. Once activated, it mustn't pin the controls on
        # screen or leave an invisible button listening for the next key.
        p.keyboard.press('?')
        p.keyboard.press('Escape')
        p.wait_for_function('getComputedStyle(document.querySelector("#hud")).opacity==="0"',timeout=11000)
        assert p.evaluate('document.activeElement.id==="space" && !armada.stats.paused')
        p.keyboard.press('?')
        p.keyboard.press('Escape')
        assert p.evaluate('document.activeElement.id==="space" && getComputedStyle(document.activeElement).outlineStyle==="none"')
        p.keyboard.press('Enter' if touch else 'Space')
        p.wait_for_function('armada.stats.paused && document.activeElement.id==="pause"')
        p.keyboard.press('h')
        p.wait_for_function('document.body.matches(".idle") && document.activeElement.id==="space"')
        p.keyboard.press('h')
        assert p.evaluate('!document.body.matches(".idle") && document.activeElement.id==="pause"')
        p.keyboard.press('h')
        p.keyboard.press('Tab')
        assert p.evaluate('!document.body.matches(".idle") && document.activeElement.id==="seek"')
        p.keyboard.press('Shift+Tab')
        assert p.evaluate('document.activeElement.id==="pause"')
        p.keyboard.press('Enter')
        p.wait_for_function('!armada.stats.paused')
        unavailable(expect_hint=True)
        p.locator('#free').click()
        unavailable()
        p.locator('#director').click()
        p.evaluate('armada.prepare("kepler")')
        p.locator('#next').click()
        p.wait_for_function('armada.stats.seed==="kepler"')
        p.locator('#pause').click()
        jump(p.evaluate(hits)[0],'0:40.9')
        # What is left of it, not the damage. The longest label has to fit.
        assert ' '.join(p.locator('#action').text_content().split())=='Shield generator · 64% left'
        box=p.locator('#callout').bounding_box()
        assert box['x']>=0 and box['x']+box['width']<=p.viewport_size['width']
        p.close()

def check_hit_list(browser,url,errors):
    """Every marked hit can be chosen, also one already seen, and gives the same paused picture again."""
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        touch=width<600
        p=browser.new_page(viewport={'width':width,'height':height},locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+'?test&seed=arcturus&t=0',errors)
        # The controls fade in and out. Only the battle and its marking are compared.
        p.add_style_tag(content='#hud{opacity:0!important;transition:none!important}')
        rows=p.locator('#hits li button')
        jumps=p.evaluate('armada.world.highlights.filter(h=>h.hit).map(h=>h.end-1)')
        def choose(button,t):
            p.locator('#help').click()
            button.tap() if touch else button.click()
            p.evaluate('t=>armada.frame(t)',t)
            s=stats(p)
            assert p.locator('#guide').is_hidden() and p.locator('#pause').evaluate('b=>b===document.activeElement')
            assert s['paused'] and s['audio']=='off'
            return s['mode'],s['camera'],p.locator('#clock').text_content(),p.locator('#intel').evaluate('e=>e.outerHTML'),p.locator('#space').screenshot()
        following=p.get_by_role('button',name='Next hit',exact=True)
        first=choose(following,jumps[0])
        second=choose(following,jumps[1])
        p.locator('#help').click()
        assert [' '.join(x.split()) for x in rows.all_inner_texts()]==['0:41.3 Pavo / Battleship Command','1:06.3 Nadir / Flagship Command','1:36.5 Pavo / Flagship Gunnery']
        assert rows.evaluate_all('l=>l.map(b=>b.ariaCurrent)')==[None,'true',None]
        assert p.locator('#hits').evaluate('e=>[...e.querySelectorAll("span")].every(s=>s.scrollWidth<=s.clientWidth)')
        p.screenshot(path=f'review/hits-{width}.png')
        p.keyboard.press('Escape')
        again=choose(rows.nth(0),jumps[0])
        assert again==first, (width,first[:4],again[:4])
        choose(rows.nth(2),jumps[2])
        # Past the last jump only the list is left. The marking there is the same as before too.
        p.locator('#help').click()
        assert following.is_hidden() and rows.count()==3 and rows.nth(2).get_attribute('aria-current')=='true'
        p.keyboard.press('Escape')
        assert choose(rows.nth(1),jumps[1])==second
        # Dragging the time lets go of the choice. Playing and free flight have no list.
        p.locator('#seek').press('ArrowRight');p.locator('#help').click()
        assert rows.count()==3 and p.locator('#hits [aria-current]').count()==0
        p.keyboard.press('Escape')
        for off,on in (('#free','#director'),('#pause','#pause')):
            p.locator(off).click();p.keyboard.press('?')
            assert p.locator('#guide').is_visible() and p.locator('#hits').is_hidden()
            p.keyboard.press('Escape');p.locator(on).click()
        # With the clock running by itself a row goes to the exact moment, both ways.
        p.goto(url+'?bench&seed=arcturus&t=80')
        p.wait_for_function('window.armada?.stats.paused')
        for i in (2,0,1):
            p.locator('#help').click()
            rows.nth(i).tap() if touch else rows.nth(i).click()
            p.wait_for_function('t=>armada.stats.t===t && armada.stats.paused',arg=jumps[i])
        p.close()

def check_hit_note(browser,url,errors):
    # Kepler's last hit lands during another ship's breakup. Keep the shot and
    # identify the selected ship. In vega the director cuts back in time for the ring.
    for width,height,locale in [(390,844,'sv-SE'),(1440,900,'en-GB')]:
        p=browser.new_page(viewport={'width':width,'height':height},locale=locale,is_mobile=width<600,has_touch=width<600)
        inspect(p,url+'?test&seed=kepler&t=65',errors)
        def frame(t):
            return p.evaluate('t=>{armada.frame(t);return armada.stats.mode}',t)
        def note():
            assert p.locator('#intel.aside').is_visible()
            assert p.locator('#leader').is_hidden() and p.locator('#intel circle').is_hidden()
            assert ' '.join(p.locator('#unit').text_content().split())=='Meanwhile · Cygnus / Flagship'
            box=p.locator('#callout').bounding_box()
            logo=p.locator('.brand').bounding_box()
            assert box['x']>=0 and box['x']+box['width']<=width and box['y']>logo['y']+logo['height']
        end=p.evaluate('armada.world.highlights.at(-1).end')
        # Watching normally does not opt into an extra annotation.
        assert frame(end-1)=='fall' and p.locator('#intel').is_hidden()
        frame(65)
        p.locator('#help').click()
        p.get_by_role('button',name='Next hit',exact=True).click()
        assert frame(end-1)=='fall'
        assert p.locator('#clock').text_content()=='1:31.9'
        note()
        assert p.locator('#action').text_content().startswith('Command')
        for key in ('h','c'):
            p.keyboard.press(key)
            frame(end)
            assert p.locator('#intel').is_hidden()
            p.keyboard.press(key)
            assert frame(end)=='fall'
            note()
        assert p.locator('#action').text_content()=='Fleet link lost'
        assert frame(95.5)=='fall'
        note()
        frame(end+3.5)
        assert p.locator('#intel').is_hidden()
        p.goto(url+'?test&seed=vega&t=128.8')
        p.wait_for_function('window.armada?.stats.paused')
        assert 'Meanwhile' in p.locator('#unit').text_content() and p.locator('#intel circle').is_hidden()
        assert frame(132.2)=='system' and p.locator('#intel circle').is_visible()
        assert p.locator('#leader').is_visible() and 'Meanwhile' not in p.locator('#unit').text_content()
        # A rounded link selects the same raid. A manual scrub releases it.
        p.goto(url+'?test&seed=kepler&t=91.9')
        p.wait_for_function('window.armada?.stats.paused')
        note()
        p.keyboard.press('r')
        frame(91.9)
        note()
        check_label_clear(p)
        p.keyboard.press('r')
        frame(91.9)
        note()
        p.locator('#seek').press('ArrowRight')
        frame(92)
        assert p.locator('#intel').is_hidden()
        p.keyboard.press('Space')
        frame(end-1.1)
        p.keyboard.press('?')
        assert p.locator('#hitHint').is_visible() and p.locator('#nextHit').is_hidden()
        frame(end-1)
        assert p.locator('#hitHint').is_hidden() and p.locator('#nextHit').is_hidden()
        p.close()

def check_hit_links(browser,url,errors):
    p=browser.new_page(locale='en-GB',permissions=['clipboard-read','clipboard-write'])
    watch(p,errors)
    def open_link(link):
        p.goto(link+'&bench')
        p.wait_for_function('window.armada?.stats.paused')
        assert stats(p)['audio']=='off'
    def check_jump(dest):
        p.keyboard.press('?')
        button=p.locator('#nextHit')
        assert button.is_visible()==(dest is not None)
        if dest is None:
            p.keyboard.press('Escape')
        else:
            button.click()
            p.wait_for_function('t=>armada.stats.t===t && armada.stats.paused',arg=dest)
    for seed,at,index in [('arcturus',90,2),('4-0000',0,0)]:
        # The last Arcturus and first 4-0000 jumps both round down.
        start=url+'?seed='+seed+'&t='
        open_link(start+str(at))
        jumps=p.evaluate('armada.world.highlights.filter(h=>h.hit).map(h=>h.end-1)')
        exact=jumps[index]
        rounded=round(exact,1)
        assert rounded<exact
        check_jump(exact)
        p.locator('#shareTime').click()
        p.locator('#toast.show').wait_for()
        link=p.evaluate('navigator.clipboard.readText()')
        assert link==start+f'{rounded:.1f}'
        open_link(link)
        assert stats(p)['t']==rounded
        following=jumps[index+1] if index+1<len(jumps) else None
        check_jump(following)
        if following is not None:
            check_jump(jumps[index+2])
            continue
        # Manual input at the very same tenth is still strictly before the
        # jump. Once there, neither exact equality nor a later time repeats it.
        bar=p.locator('#seek')
        bar.press('ArrowLeft')
        bar.press('ArrowRight')
        p.wait_for_function('t=>armada.stats.t===t',arg=rounded)
        check_jump(exact)
        check_jump(None)
        bar.press('ArrowRight')
        p.wait_for_function('t=>armada.stats.t>t',arg=exact)
        check_jump(None)
        open_link(start+str(exact-.0001))
        check_jump(exact)
    p.close()

def inspect_png(path, expected_size):
    data=path.read_bytes()
    assert data[:8]==b'\x89PNG\r\n\x1a\n', f'Not a PNG: {path}'
    pos=8;width=height=color_type=0;idat=bytearray()
    while pos<len(data):
        length,ctype=struct.unpack('>I4s',data[pos:pos+8])
        chunk=data[pos+8:pos+8+length]
        if ctype==b'IHDR':
            width,height,depth,color_type=struct.unpack('>IIBB',chunk[:10])
            assert depth==8 and color_type in (2,6), (depth,color_type)
        elif ctype==b'IDAT':
            idat.extend(chunk)
        elif ctype==b'IEND':
            break
        pos+=12+length
    assert (width,height)==expected_size, ((width,height),expected_size)
    raw=zlib.decompress(bytes(idat))
    bpp=4 if color_type==6 else 3
    stride=width*bpp
    # Reconstruct scanlines (PNG filters 0..4) and check that the image is not blank/black.
    prev=bytes(stride);bright=0;peak=0;samples=0;distinct=set()
    for y in range(0,height):
        ftype=raw[y*(stride+1)]
        row=bytearray(raw[y*(stride+1)+1:(y+1)*(stride+1)])
        if ftype==1:
            for i in range(bpp,stride):row[i]=(row[i]+row[i-bpp])&255
        elif ftype==2:
            for i in range(stride):row[i]=(row[i]+prev[i])&255
        elif ftype==3:
            for i in range(stride):
                a=row[i-bpp] if i>=bpp else 0
                row[i]=(row[i]+((a+prev[i])>>1))&255
        elif ftype==4:
            for i in range(stride):
                a=row[i-bpp] if i>=bpp else 0
                b=prev[i]
                c=prev[i-bpp] if i>=bpp else 0
                p=a+b-c
                pa,pb,pc=abs(p-a),abs(p-b),abs(p-c)
                pr=a if pa<=pb and pa<=pc else (b if pb<=pc else c)
                row[i]=(row[i]+pr)&255
        prev=bytes(row)
        if y%16==0:
            for x in range(0,width,16):
                o=x*bpp
                r,g,b=row[o],row[o+1],row[o+2]
                if bpp==4:assert row[o+3]==255
                lum=max(r,g,b)
                if lum>peak:peak=lum
                if lum>28:bright+=1
                samples+=1
                distinct.add((r>>3,g>>3,b>>3))
    assert peak>=90 and bright>=max(10,samples//40) and len(distinct)>=12, (peak,bright,samples,len(distinct))
    return data

def check_save_png(browser,url,errors):
    """Save a clean HUD-free PNG of the paused frame in Director and Free flight."""
    out=Path('review');out.mkdir(exist_ok=True)
    for width,height,locale,sizes in [
        (1440,900,'en-GB',[(1440,900)]),
        (390,844,'sv-SE',[(360,640),(844,390),(390,844)])
    ]:
        touch=width<600
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch,accept_downloads=True)
        inspect(p,url+'?bench&seed=arcturus&t=22.4',errors)
        press=lambda b:b.tap() if touch else b.click()
        button=p.get_by_role('button',name='Save PNG',exact=True)
        share=p.get_by_role('button',name='Copy link to this moment',exact=True)
        def boxes():
            return [p.locator(s).bounding_box() for s in ('footer','#seek','#clock')]
        for w,h in sizes:
            p.set_viewport_size(dict(width=w,height=h))
            p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
            assert button.is_visible() and share.is_visible()
            assert button.get_attribute('aria-label')=='Save PNG'
            assert p.locator('#savePng span').is_visible()==(w>650)
            paused_boxes=boxes()
            modes,clock,sbox,pbox=[p.locator(s).bounding_box() for s in ('#modes','#clock','#shareTime','#savePng')]
            assert modes['y']+modes['height']+6<=pbox['y'] and pbox['y']+pbox['height']+6<=h, (w,h,modes,pbox)
            assert clock['x']+clock['width']<=sbox['x'] and sbox['x']+sbox['width']<=pbox['x'] and pbox['x']+pbox['width']<=w, (w,h,clock,sbox,pbox)
            assert p.evaluate("""()=>['#shareTime','#savePng'].every(s=>{const e=document.querySelector(s);return e.scrollWidth<=e.clientWidth+1})"""), (w,h)
            # Playing hides both buttons without moving the footer or slider.
            press(p.locator('#pause'))
            p.wait_for_function('!armada.stats.paused')
            assert button.is_hidden() and share.is_hidden()
            assert boxes()==paused_boxes, (w,h,boxes(),paused_boxes)
            press(p.locator('#pause'))
            p.wait_for_function('armada.stats.paused')
            assert button.is_visible() and boxes()==paused_boxes, (w,h)
        # Re-seek to exact 22.4 so filenames and frames are deterministic.
        p.locator('#seek').evaluate("""s=>{s.value=22.4;s.dispatchEvent(new Event('input'));}""")
        p.wait_for_function('armada.stats.t===22.4 && armada.stats.paused')
        full_size=tuple(p.evaluate("""()=>{
          const small=matchMedia('(pointer:coarse)').matches||innerWidth<700;
          const base=Math.min(devicePixelRatio,small?1.5:1.55,Math.sqrt((small?1.22e6:3.74e6)/(innerWidth*innerHeight)));
          return [Math.max(2,Math.round(innerWidth*base)),Math.max(2,Math.round(innerHeight*base))];
        }"""))
        # Force adaptive quality down to 0.5: Save PNG must still export full resolution
        # and restore the adaptive scale once encoding finishes.
        p.evaluate('armada.scale(0.5)')
        p.wait_for_function('armada.stats.scale===0.5')
        half_canvas=tuple(p.evaluate('[document.querySelector("#space").width,document.querySelector("#space").height]'))
        assert half_canvas[0]<full_size[0] and half_canvas[1]<full_size[1], (half_canvas,full_size)
        before=stats(p)
        with p.expect_download() as dl:
            press(button)
        download=dl.value
        assert download.suggested_filename=='armada-arcturus-22.4s.png', download.suggested_filename
        director_path=out/f'saved-{width}-director.png'
        download.save_as(director_path)
        p.locator('#toast.show').filter(has_text='Saved PNG').wait_for()
        director_png=inspect_png(director_path,full_size)
        p.wait_for_function('w=>document.querySelector("#space").width===w',arg=half_canvas[0])
        after=stats(p)
        assert after['scale']==0.5 and after['t']==before['t']==22.4 and after['paused'] and after['mode']==before['mode'] and after['camera']==before['camera']
        # Free flight: move camera while paused (still at scale=0.5) and verify full-res PNG captures moved view.
        press(p.locator('#free'))
        p.wait_for_function('armada.stats.mode==="free" && armada.stats.paused')
        if touch:
            p.mouse.move(180,300);p.mouse.down();p.mouse.move(320,240,steps=6);p.mouse.up()
        else:
            p.mouse.move(400,320);p.mouse.down();p.mouse.move(740,260,steps=8);p.mouse.up()
            p.keyboard.down('w');p.wait_for_timeout(350);p.keyboard.up('w')
            # Wait for free-flight inertia to settle before checking camera invariance.
            p.wait_for_function("""()=>{
              const c=armada.stats.camera,prev=window._cam;window._cam=c;
              return !!prev&&Math.hypot(c[0]-prev[0],c[1]-prev[1],c[2]-prev[2])<1e-3;
            }""")
        p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        free_before=stats(p)
        assert free_before['mode']=='free' and free_before['t']==22.4 and free_before['paused']
        with p.expect_download() as dl:
            press(button)
        download=dl.value
        assert download.suggested_filename=='armada-arcturus-22.4s.png', download.suggested_filename
        free_path=out/f'saved-{width}-free.png'
        download.save_as(free_path)
        p.locator('#toast.show').filter(has_text='Saved PNG').wait_for()
        free_png=inspect_png(free_path,full_size)
        assert free_png!=director_png
        free_after=stats(p)
        assert free_after['t']==22.4 and free_after['paused'] and free_after['mode']=='free'
        assert sum((a-b)**2 for a,b in zip(free_after['camera'],free_before['camera']))<1e-4
        p.close()

def check_follow_card(browser,url,errors):
    """Live follow card updates across hits, reboots, losses, rewinds and Prev/Next without overlap."""
    out=Path('review');out.mkdir(exist_ok=True)
    for width,height,locale in [(1440,900,'en-GB'),(390,844,'sv-SE'),(844,390,'sv-SE')]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),locale=locale,is_mobile=touch,has_touch=touch)
        inspect(p,url+'?bench&seed=arcturus&t=15',errors)
        press=lambda b:b.tap() if touch else b.click()
        card=p.locator('#followCard')
        assert card.is_hidden()
        # Plain free flight without a followed ship keeps the card hidden.
        press(p.locator('#free'))
        p.wait_for_function('armada.stats.mode==="free"')
        assert card.is_hidden()
        press(p.locator('#director'))
        p.wait_for_function('armada.stats.mode!=="free"')

        def assert_layout():
            info=p.evaluate("""()=>{
              const r=el=>{const b=el.getBoundingClientRect();return b.width>0&&b.height>0?b:null;};
              const overlap=(a,b)=>a&&b&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;
              const card=document.querySelector('#followCard'),cb=r(card);
              const bad=[];
              if(!cb)return {cb:null,bad:['missing']};
              if(cb.left<0||cb.top<0||cb.right>innerWidth+1||cb.bottom>innerHeight+1)bad.push(['viewport',cb]);
              if(card.scrollWidth>card.clientWidth+1)bad.push(['overflow',card.scrollWidth,card.clientWidth]);
              for(const el of card.querySelectorAll('.followSystems span, .followActions button')){
                if(el.offsetWidth>0&&el.scrollWidth>el.clientWidth+1)bad.push(['clip',el.textContent,el.scrollWidth,el.clientWidth]);
              }
              const checks=[...document.querySelectorAll('header .brand, header .tools button, #location, #modes, .scrub, #stick, .rise')];
              const toast=document.querySelector('#toast.show');
              if(toast)checks.push(toast);
              for(const el of checks){
                const eb=r(el);
                if(overlap(cb,eb))bad.push([el.id||el.className,cb,eb]);
              }
              return {cb,bad};
            }""")
            assert not info['bad'], (width,height,info)

        def seek_to(sec):
            p.locator('#seek').evaluate('(s,t)=>{s.value=t;s.dispatchEvent(new Event("input"));}',sec)
            p.wait_for_function('t=>Math.abs(armada.stats.t-t)<0.06',arg=sec)

        # Follow Nadir Flagship from Ships dialog at t=15.
        press(p.locator('#ships'))
        if width<760:press(p.locator('#roster').get_by_role('button',name='Nadir',exact=True))
        press(p.locator('#fleet1 li button').first)
        p.wait_for_function('armada.ui.pilot.ship===armada.world.fleets[1].ships[0]')
        assert card.is_visible()
        assert 'Nadir' in card.locator('.followFleet').text_content()
        assert card.locator('.followName').text_content()=='Flagship'
        assert 'Carrier' in card.locator('.followClass').text_content()
        assert card.locator('.followStatus').text_content()=='Active'
        assert card.locator('.shieldVal').text_content()=='100%'
        assert card.locator('.followSystems').is_visible()
        assert card.locator('.followSystems li').evaluate_all('ls=>ls.map(l=>l.dataset.state)')==['ok','ok','ok','ok']
        assert_layout()

        # Scrub forward across partial drain (20), collapse (23.39), reboot (33.64), damaged systems (62), offline (68) and loss (156.8).
        seek_to(20)
        assert card.locator('.shieldVal').text_content()=='88%'
        seek_to(25)
        assert card.locator('.shieldVal').text_content()=='Down'
        assert card.locator('.shieldBar').get_attribute('data-state')=='down'
        seek_to(34)
        assert card.locator('.shieldBar').get_attribute('data-state')=='rebooting'
        assert card.locator('.shieldVal').text_content().startswith('Reboot ')
        seek_to(62)
        assert card.locator('[data-sys=shield]').get_attribute('data-state')=='damaged'
        assert card.locator('[data-sys=command]').get_attribute('data-state')=='damaged'
        seek_to(68)
        assert card.locator('.shieldVal').text_content()=='Offline'
        assert card.locator('[data-sys=shield]').get_attribute('data-state')=='down'
        assert card.locator('[data-sys=command]').get_attribute('data-state')=='down'
        assert card.locator('[data-sys=guns]').get_attribute('data-state')=='ok'
        assert card.locator('[data-sys=drive]').get_attribute('data-state')=='ok'
        assert_layout()
        p.screenshot(path=out/f'follow-card-{width}.png')

        # Rewind back to t=15: shield and systems cleanly restore.
        seek_to(15)
        assert card.locator('.shieldVal').text_content()=='100%'
        assert card.locator('.followSystems li').evaluate_all('ls=>ls.map(l=>l.dataset.state)')==['ok','ok','ok','ok']

        # Scrub to just after Nadir Flagship loss (156.8 -> still within 6s follow window).
        loss_t=p.evaluate('armada.world.fleets[1].ships[0].die')
        seek_to(round(loss_t+0.4,1))
        assert 'Lost ' in card.locator('.followStatus').text_content()
        assert card.evaluate('el=>el.classList.contains("lost")')
        assert card.locator('.shieldVal').text_content()=='—'
        assert card.locator('.followActions svg').evaluate_all('ss=>ss.every(s=>getComputedStyle(s).opacity==="1")')
        if width==844:
            # Short landscape viewports with browser chrome must keep stick, rise, footer and toast clear.
            for lw,lh in [(844,340),(740,360),(568,320)]:
                p.set_viewport_size(dict(width=lw,height=lh))
                p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
                assert_layout()
                p.screenshot(path=out/f'follow-card-{lw}x{lh}.png')
            p.set_viewport_size(dict(width=width,height=height))
            p.evaluate('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
        seek_to(106.2)
        assert card.locator('.followStatus').text_content()=='Active'
        assert not card.evaluate('el=>el.classList.contains("lost")')

        # Dragging past die+6 and back in one continuous scrub keeps the followed ship.
        if width==1440:
            bar=p.locator('#seek')
            end=p.evaluate('armada.world.end')
            box=bar.bounding_box()
            y=box['y']+box['height']/2
            at_x=lambda sec:box['x']+4+(box['width']-8)*sec/end
            p.mouse.move(at_x(106.2),y);p.mouse.down()
            p.mouse.move(at_x(min(end-0.5,loss_t+8)),y,steps=6)
            p.wait_for_function('t=>armada.stats.t>t',arg=loss_t+6)
            assert card.is_visible()
            p.mouse.move(at_x(106.2),y,steps=6);p.mouse.up()
            p.wait_for_function('Math.abs(armada.stats.t-106.2)<1.5')
            assert card.is_visible() and p.evaluate('armada.ui.pilot.ship===armada.world.fleets[1].ships[0]')
            seek_to(106.2)

        # Next ship: Nadir Battleship 01 died at ~76.0 -> lands at die-3 and keeps paused.
        b1_die=p.evaluate('armada.world.fleets[1].ships[1].die')
        press(p.locator('#followNext'))
        p.wait_for_function('([u,t])=>armada.ui.pilot.ship===armada.world.fleets[1].ships[u]&&Math.abs(armada.stats.t-t)<0.05',arg=[1,b1_die-3])
        assert stats(p)['paused']
        assert card.locator('.followName').text_content()=='Battleship 01'
        assert card.locator('.followStatus').text_content()=='Active'
        assert_layout()

        # Prev returns to Flagship (alive at current t) and Prev again wraps to last Destroyer (no systems row).
        press(p.locator('#followPrev'))
        p.wait_for_function('armada.ui.pilot.ship===armada.world.fleets[1].ships[0]')
        assert card.locator('.followName').text_content()=='Flagship' and stats(p)['paused']
        press(p.locator('#followPrev'))
        p.wait_for_function('armada.ui.pilot.ship===armada.world.fleets[1].ships.at(-1)')
        assert 'Destroyer' in card.locator('.followName').text_content()
        assert card.locator('.followSystems').is_hidden()
        assert_layout()

        # Playback state is preserved when stepping with Next.
        press(p.locator('#pause'))
        p.wait_for_function('!armada.stats.paused')
        press(p.locator('#followNext'))
        p.wait_for_function('armada.ui.pilot.ship===armada.world.fleets[1].ships[0]&&!armada.stats.paused')

        # H hides HUD including the follow card; H again restores it.
        p.keyboard.press('h')
        assert card.is_hidden()
        p.keyboard.press('h')
        assert card.is_visible()

        # Director button exits follow mode and hides the card.
        press(p.locator('#followDirector'))
        p.wait_for_function('armada.stats.mode!=="free"&&!armada.ui.pilot.ship')
        assert card.is_hidden()

        # On desktop, F follows a ship and Escape releases follow mode cleanly.
        if not touch:
            p.keyboard.press('f')
            p.wait_for_function('!!armada.ui.pilot.ship')
            assert card.is_visible()
            p.keyboard.press('Escape')
            p.wait_for_function('!armada.ui.pilot.ship')
            assert card.is_hidden()
        p.close()

def check_ship_history(browser,url,errors):
    """Replay the followed ship's own events, with the other overlays in use."""
    for width,height in [(1440,900),(390,844),(844,390)]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),is_mobile=touch,has_touch=touch)
        inspect(p,url+'?bench&seed=arcturus&t=62',errors)
        press=lambda el:el.tap() if touch else el.click()
        toggle=p.locator('#followHistory')
        history=p.locator('#shipHistory')
        rows=history.locator('li')
        def row(kind):
            return history.locator(f'[data-kind="{kind}"] button').first
        def at(t):
            p.wait_for_function('t=>armada.stats.paused && Math.abs(armada.stats.t-t)<1e-6',arg=t)
            assert history.is_visible() and p.evaluate('armada.ui.pilot.ship===window.followed')
        def layout():
            bad=p.evaluate("""()=>{
              const rect=e=>e.getBoundingClientRect(),card=document.querySelector('#followCard'),a=rect(card);
              const overlaps=(b,c=a)=>b.width&&b.height&&c.width&&c.height&&c.left<b.right&&b.left<c.right&&c.top<b.bottom&&b.top<c.bottom;
              const list=document.querySelector('#shipHistory'),bad=[];
              const log=rect(document.querySelector('#combatLog')),radar=rect(document.querySelector('#tactical'));
              if(overlaps(log,radar))bad.push('log/radar');
              if(a.left<0||a.top<0||a.right>innerWidth||a.bottom>innerHeight)bad.push('bounds');
              if(!list.hidden&&list.clientHeight<45)bad.push('list height '+list.clientHeight);
              for(const e of [card,list,...card.querySelectorAll('button')])
                if(e.offsetWidth&&e.scrollWidth>e.clientWidth+1)bad.push('overflow '+(e.id||e.textContent));
              for(const e of document.querySelectorAll('.brand,.tools button,#stick,.rise,#modes,#location,.scrub,#tactical,#combatLog,#loopEdit,#toast.show'))
                if(overlaps(rect(e)))bad.push(e.id||e.className);
              for(const e of document.querySelectorAll('#victory.show span,#victory.show strong')){
                const r=document.createRange();r.selectNodeContents(e);
                if([a,log,radar].some(b=>overlaps(r.getBoundingClientRect(),b)))bad.push('victory');
              }
              return bad;
            }""")
            assert not bad,(p.viewport_size,bad)

        press(p.locator('#ships'))
        if width<760:press(p.locator('.fleetSwitch button').nth(1))
        press(p.locator('#fleet1 li button').first)
        assert toggle.get_attribute('aria-expanded')=='false' and history.is_hidden()
        data=p.evaluate("""()=>{
          const u=window.followed=armada.ui.pilot.ship;
          return {arrival:u.arrive,loss:u.die,collapse:u.shieldLog.find(h=>h.collapse).at,
                  reboot:u.reboots[0],generator:u.systems.shield.down};
        }""")
        press(toggle)
        assert toggle.inner_text()==f'History ({rows.count()})' and rows.count()>10
        assert history.evaluate('l=>l.scrollHeight>l.clientHeight')
        assert rows.first.inner_text().endswith('Arrived') and rows.last.inner_text().endswith('Lost')
        assert 'By Pavo' in rows.filter(has_text='Generator damaged').inner_text()
        assert history.locator('[aria-current=time]').count()==1
        assert 0<history.locator('li.past').count()<rows.count()
        layout()
        p.screenshot(path=f'review/ship-history-{width}.png')
        # Changing the width wraps the text. Keep the same moment in view.
        if width==390:
            for _ in range(2):
                p.keyboard.press('r')
                p.wait_for_function("""()=>{
                    const box=e=>e.getBoundingClientRect(),l=document.querySelector('#shipHistory');
                    const a=box(l),b=box(l.querySelector('[aria-current]'));
                    return b.bottom>a.top+10&&b.top<a.bottom-10;
                }""")
        if touch:
            box=history.bounding_box()
            start=history.evaluate('l=>l.scrollTop')
            cdp=p.context.new_cdp_session(p)
            for i in range(9):
                point={'id':1,'x':box['x']+75,'y':box['y']+box['height']*(.9-i*.1)}
                cdp.send('Input.dispatchTouchEvent',{'type':'touchMove' if i else 'touchStart','touchPoints':[point]})
            cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
            p.wait_for_function('t=>document.querySelector("#shipHistory").scrollTop>t',arg=start)
            assert stats(p)['t']==62
        for key in ['r','l']:
            p.keyboard.press(key)
            layout()
        assert p.locator('#tactical').is_visible() and p.locator('#combatLog').is_visible()
        if width==844:
            for w,h in [(920,415),(844,340),(568,320),(320,568),(390,844),(844,390)]:
                p.set_viewport_size(dict(width=w,height=h))
                layout()
        p.screenshot(path=f'review/ship-history-panels-{width}.png')
        p.keyboard.press('Shift+l')
        layout()
        # A narrow desktop window gets the same panels without the stick.
        if width in (1440,844):
            for w,h in [(390,844),(844,390),(1024,600),(360,740),(width,height)]:
                p.set_viewport_size(dict(width=w,height=h))
                layout()
        # A jump outside the loop clears it without handing the camera to Director.
        press(row('loss'))
        at(data['loss']-3)
        assert row('loss').get_attribute('aria-current')=='true'
        assert not p.evaluate('armada.ui.loop.active')
        press(row('collapse'))
        at(data['collapse']-1)
        assert history.locator('li.past').count()==1
        press(rows.filter(has_text='Generator offline').locator('button'))
        at(data['generator']-1)
        assert p.locator('[data-sys=shield]').get_attribute('data-state')=='damaged'
        # Even the second before arrival must keep the focus and orbit.
        row('reboot').focus()
        p.keyboard.press('Home')
        p.keyboard.press('Enter')
        at(max(0,data['arrival']-1))
        assert history.locator('li.past').count()==0
        p.keyboard.press('h')
        assert history.is_hidden()
        p.keyboard.press('h')
        assert history.is_visible() and row('arrival').evaluate('e=>e===document.activeElement')
        p.locator('#seek').press('ArrowRight')
        p.wait_for_function('t=>armada.stats.t>t-1 && armada.stats.t<t',arg=data['arrival'])
        assert history.is_visible() and p.evaluate('armada.ui.pilot.ship===followed')
        row('arrival').focus()
        p.keyboard.press('ArrowDown')
        assert row('collapse').evaluate('e=>e===document.activeElement')
        press(p.locator('#pause'))
        p.wait_for_function('t=>armada.stats.t>=t',arg=data['arrival'])
        assert p.evaluate('armada.ui.pilot.ship===followed && !armada.stats.paused')
        row('reboot').focus()
        p.evaluate('window.chosen=document.activeElement')
        p.keyboard.press('Enter')
        p.wait_for_function('t=>armada.stats.t>=t && armada.stats.t<t+3',arg=data['reboot'])
        assert p.evaluate('chosen===document.activeElement && chosen.closest(".past")!==null && !armada.stats.paused')
        assert p.evaluate('armada.ui.pilot.ship===followed')
        press(p.locator('#pause'))
        press(p.locator('#followNext'))
        assert history.is_hidden() and toggle.get_attribute('aria-expanded')=='false'
        press(toggle)
        assert rows.count()>0 and row('well').inner_text().endswith('Gravity well')
        press(row('well'))
        p.wait_for_function('Math.abs(armada.stats.t-armada.world.gravity.t+1)<1e-6')
        assert p.evaluate('armada.ui.pilot.ship===armada.world.gravity.target && armada.stats.paused')
        press(p.locator('#followPrev'))
        assert history.is_hidden() and p.evaluate('armada.ui.pilot.ship===followed')
        press(toggle)
        assert history.locator('[data-kind=well]').count()==0
        # A survivor's departure can coincide with the victory announcement.
        press(p.locator('#ships'))
        if width<760:press(p.locator('.fleetSwitch button').first)
        press(p.locator('#fleet0 li button').first)
        press(toggle)
        depart=p.evaluate('()=>{window.followed=armada.ui.pilot.ship;return followed.depart}')
        press(row('departure'))
        at(depart-1)
        p.locator('#victory.show').wait_for()
        layout()
        press(toggle)
        layout()
        if not touch:
            for w,h in [(390,844),(500,800),(width,height)]:
                p.set_viewport_size(dict(width=w,height=h))
                layout()
        press(toggle)
        press(row('sunk'))
        p.wait_for_function('armada.stats.t<armada.world.finale && armada.ui.pilot.ship===followed')
        assert stats(p)['paused']
        if not touch:
            # The card and its scrolled list are DOM overlays, never part of a saved frame.
            images=[]
            for _ in range(2):
                with p.expect_download() as dl:press(p.locator('#savePng'))
                images.append(dl.value.path().read_bytes())
                press(toggle)
            assert images[0]==images[1]
            p.evaluate('armada.next("vesper",60)')
            p.wait_for_function('armada.stats.seed==="vesper"')
            assert toggle.is_hidden()
            press(p.locator('#ships'))
            press(p.locator('#fleet0 li button').first)
            assert history.is_hidden()
            press(toggle)
            assert 'Hyperion' in p.locator('.followFleet').text_content()
            assert not history.locator('li').filter(has_text='Pavo').count()
            press(row('departure'))
            p.wait_for_function('Math.abs(armada.stats.t-armada.ui.pilot.ship.depart+1)<1e-6')
        p.close()

def check_radar(browser,url,errors):
    """Select the actual plotted symbols, including on high-DPI touch screens."""
    for width,height in [(1440,900),(390,844),(844,390),(320,568)]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=touch,is_mobile=touch,
                           device_scale_factor=2 if touch else 1,locale='sv-SE' if touch else 'en-GB')
        inspect(p,url+'?bench&seed=5-0001&t=67',errors)
        panel=p.locator('#tactical')
        toggle=p.get_by_role('button',name='Radar',exact=True)
        press=lambda el:el.tap() if touch else el.click()
        card=p.locator('#followCard')
        assert panel.is_hidden() and toggle.get_attribute('aria-pressed')=='false'
        press(p.locator('#help'))
        assert 'R' in p.locator('#shortcuts>div').filter(has_text='Radar').inner_text().replace('Radar','')
        p.keyboard.press('r')
        assert panel.is_hidden()
        p.keyboard.press('Escape')
        press(toggle)
        p.wait_for_function('armada.ui.radar?.holes.length===2')
        assert panel.is_visible() and toggle.get_attribute('aria-pressed')=='true'

        def layout():
            bad=p.evaluate("""()=>{
              const box=e=>e.getBoundingClientRect(),map=document.querySelector('#tactical'),b=box(map),bad=[];
              const card=box(document.querySelector('#followCard'));
              if(b.left<0||b.top<0||b.right>innerWidth||b.bottom>innerHeight||map.scrollWidth>map.clientWidth+1)bad.push('map');
              for(const e of document.querySelectorAll('.brand,.tools button,#followCard,#stick,.rise,#modes,#location,#markers button,.scrub,#toast.show')){
                const a=box(e);
                if(a.width&&a.height&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push(e.id||e.className);
                if(e.matches('#stick,.rise')&&a.width&&a.left<card.right&&a.right>card.left&&a.top<card.bottom&&a.bottom>card.top)
                  bad.push('followCard + '+(e.id||e.className));
              }
              const c=map.querySelector('canvas'),m=armada.ui.radar;
              if(Math.abs(c.width-box(c).width*devicePixelRatio)>1||Math.abs(c.height-box(c).height*devicePixelRatio)>1)bad.push('resolution');
              for(const p of [m.camera,...m.holes,...m.contacts.filter(c=>!c.lost)]){
                if(!(p.x>=0&&p.x<=m.width&&p.y>=0&&p.y<=m.height))bad.push('bounds');
              }
              return bad;
            }""")
            assert not bad,(width,height,bad)

        def seek(t):
            p.locator('#seek').evaluate('(s,t)=>{s.value=t;s.dispatchEvent(new Event("input"));}',t)
            p.wait_for_function('t=>armada.stats.t===t',arg=t)

        def point(side=None,rank=4,index=0):
            return p.evaluate("""([side,rank,index])=>{
              const m=armada.ui.radar,c=side===null?m.holes[0]:
                m.contacts.filter(c=>c.u.f.side===side&&c.u.rank===rank)[index];
              const b=document.querySelector('#tactical canvas').getBoundingClientRect();
              return [b.left+c.x,b.top+c.y];
            }""",[side,rank,index])
        def select(side):
            x,y=point(side)
            if touch:p.touchscreen.tap(x,y)
            else:
                p.mouse.move(x,y)
                assert p.locator('.radarLabel').inner_text()==('Aquila' if side else 'Hyperion')+' · Flagship · Carrier'
                p.mouse.click(x,y)
                p.mouse.move(1,1)
            p.wait_for_function('side=>armada.ui.radar.followed===armada.world.fleets[side].ships[0]',arg=side)
            assert card.is_visible() and card.locator('.followName').inner_text()=='Flagship'
            assert stats(p)['mode']=='free'

        layout()
        # Tapping a black hole must not pick a neighbouring ship.
        (p.touchscreen.tap if touch else p.mouse.click)(*point())
        assert not card.is_visible() and stats(p)['mode']!='free'
        # Compare exact locations, then sample the actual symbols. Reading the
        # canvas can switch Chrome to software rasterisation and change edges.
        def plot():
            return panel.locator('canvas').evaluate("""c=>{
              const {contacts,camera,holes,ox,oy,scale}=armada.ui.radar;
              const {width:w,height:h}=c,data=c.getContext('2d').getImageData(0,0,w,h).data;
              function painted({x,y},colour){
                const rgb=colour.slice(1).match(/../g).map(s=>parseInt(s,16));
                const a=Math.round(x*devicePixelRatio),b=Math.round(y*devicePixelRatio);
                for(let j=b-4;j<=b+4;j++)for(let i=a-4;i<=a+4;i++){
                  const p=4*(j*w+i);
                  if(data[p+3]>200&&rgb.every((v,k)=>Math.abs(data[p+k]-v)<24))return true;
                }
                return false;
              }
              for(const p of contacts)if(!p.lost&&!painted(p,p.u.f.light))throw Error('Missing ship '+p.u.id);
              for(const p of holes)if(!painted({x:p.x+5,y:p.y},'#d1adff'))throw Error('Missing black hole');
              if(!painted(camera,'#ffffff'))throw Error('Missing camera');
              return [ox,oy,scale,camera,holes,contacts.map(p=>[p.u.id,p.x,p.y,p.angle,p.lost])];
            }""")
        before=plot()
        if width==320:
            # The label fit beside the map but the ring itself was half covered.
            press(p.locator('#markers button[aria-label^="1:44.2"]'))
            p.locator('#intel circle').wait_for(state='visible')
            check_label_clear(p)
        seek(16)
        assert not p.evaluate('armada.ui.radar.holes.length') and plot()!=before
        seek(105)
        assert p.evaluate('armada.ui.radar.contacts.some(c=>c.lost)')
        seek(67)
        assert plot()==before
        select(0)
        assert stats(p)['paused'] and stats(p)['t']==67
        layout()
        p.wait_for_timeout(240)
        p.screenshot(path=f'review/radar-{width}.png')
        p.keyboard.press('h')
        assert panel.is_hidden() and card.is_hidden()
        p.keyboard.press('h')
        p.wait_for_function('armada.ui.radar?.followed')
        assert panel.is_visible() and card.is_visible()
        p.keyboard.press('h')
        p.keyboard.press('r')
        p.wait_for_function('armada.ui.radar?.followed')
        assert panel.is_visible() and toggle.get_attribute('aria-pressed')=='true'
        p.keyboard.press('r')
        assert panel.is_hidden() and card.is_visible()
        p.keyboard.press('r')
        p.wait_for_function('armada.ui.radar?.followed')
        # A ship falling and coming back when rewound must change its target status.
        loss=p.evaluate('Math.ceil(armada.world.kills[0].die*10)/10')
        for t,lost in [(loss,True),(loss-.2,False)]:
            seek(round(t,1))
            assert p.evaluate('armada.ui.radar.contacts.find(c=>c.u===armada.world.kills[0]).lost')==lost
        seek(67)
        press(p.locator('#pause'))
        p.wait_for_function('armada.stats.t>67')
        select(1)
        assert not stats(p)['paused']
        layout()
        if not touch:
            p.locator('#space').focus()
            p.wait_for_function('document.body.classList.contains("idle")',timeout=12000)
            assert panel.is_visible() and card.is_visible()
            p.keyboard.press('h')
            assert panel.is_hidden()
            p.keyboard.press('h')
        p.evaluate('armada.next("arcturus",33.7)')
        p.wait_for_function('armada.stats.seed==="arcturus"')
        assert p.evaluate('armada.ui.radar.contacts.every(c=>armada.world.ships.includes(c.u))')
        assert not card.is_visible() and panel.locator('.radarKey span').all_text_contents()==['Pavo','Nadir']
        if touch:
            # Preview a different class under the finger before lifting it.
            cdp=p.context.new_cdp_session(p)
            a,b=point(0),point(1,2,1)
            for i in range(7):
                x,y=[v+(w-v)*i/6 for v,w in zip(a,b)]
                cdp.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
                    touchPoints=[dict(x=x,y=y,id=1)]))
            # Chrome can deliver the final pointermove on the next animation frame.
            p.wait_for_function('document.querySelector(".radarLabel:not([hidden])")?.textContent==="Nadir · Cruiser 02"')
            cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
            p.wait_for_function('armada.ui.radar.followed===armada.world.fleets[1].ships.filter(u=>u.rank===2)[1]')
            assert card.locator('.followName').inner_text()=='Cruiser 02'
            seek(36.4)
            assert card.locator('.followStatus').inner_text().startswith('Lost')
            seek(33.7)
            assert card.locator('.followStatus').inner_text()=='Active'
            seek(43)
            assert card.is_hidden() and p.locator('#toast.show').is_visible()
            layout()
        press(toggle)
        assert panel.is_hidden()
        p.close()

def check_log(browser,url,errors):
    """Toggle the live combat log, filter events, jump/follow and verify zero HUD collisions."""
    for width,height in [(1440,900),(390,844),(844,390),(320,568)]:
        touch=width<1000
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=touch,is_mobile=touch,
                           device_scale_factor=2 if touch else 1,locale='sv-SE' if touch else 'en-GB')
        inspect(p,url+'?bench&seed=5-0001&t=70',errors)
        panel=p.locator('#combatLog')
        toggle=p.get_by_role('button',name='Log',exact=True)
        press=lambda el:el.tap() if touch else el.click()
        card=p.locator('#followCard')
        assert panel.is_hidden() and toggle.get_attribute('aria-pressed')=='false'
        # Shortcut listed in help and ignored while a dialog is open.
        press(p.locator('#help'))
        assert 'L' in p.locator('#shortcuts>div').filter(has_text='Combat log').inner_text()
        p.keyboard.press('l')
        assert panel.is_hidden()
        p.keyboard.press('Escape')
        press(toggle)
        panel.wait_for(state='visible')
        assert toggle.get_attribute('aria-pressed')=='true'

        def layout(check_radar_too=False):
            bad=p.evaluate("""(checkRadar)=>{
              const box=e=>e.getBoundingClientRect(),el=document.querySelector('#combatLog'),b=box(el),bad=[];
              if(!b.width||!b.height)return bad;
              if(b.left<0||b.top<0||b.right>innerWidth+1||b.bottom>innerHeight+1||el.scrollWidth>el.clientWidth+1)bad.push('log-bounds');
              const sel='.brand,.tools button,#tactical,#followCard,#stick,.rise,#modes,#location,#markers button,.scrub,#toast.show,#return:not([hidden])';
              for(const e of document.querySelectorAll(sel)){
                const a=box(e);
                if(a.width&&a.height&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push(e.id||e.className||e.tagName);
              }
              for(const e of document.querySelectorAll('#victory.show strong,#victory.show span')){
                const r=document.createRange();r.selectNodeContents(e);const a=r.getBoundingClientRect();
                if(a.width&&a.height&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push('victory-'+e.tagName);
              }
              const callout=document.querySelector('#intel:not([hidden]) #callout rect');
              if(callout){
                const a=box(callout);
                if(a.width&&a.height&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push('intel-callout');
              }
              if(checkRadar){
                const map=box(document.querySelector('#tactical'));
                if(map.width&&map.left<b.right&&map.right>b.left&&map.top<b.bottom&&map.bottom>b.top)bad.push('radar-overlap');
              }
              return bad;
            }""",check_radar_too)
            assert not bad,(width,height,bad)

        def seek(t):
            p.locator('#seek').evaluate('(s,t)=>{s.value=t;s.dispatchEvent(new Event("input"));}',t)
            p.wait_for_function('t=>armada.stats.t===t',arg=t)

        # At t=70 in 5-0001: 5 events have actually occurred (loss 40.1, hit 41.1, hit 62.7, core 65.8, torp 66.9).
        p.wait_for_function('armada.ui.log.count===5')
        assert panel.locator('.logList li:not([hidden])').count()==5
        assert panel.locator('.logList li:not([hidden])').first.evaluate('li=>li.classList.contains("latest")')
        assert 'Gravity torpedo' in panel.locator('.logList li.latest').inner_text()
        layout()

        # Never report a flagship loss before it actually happens (5-0001 flagship dies at 145.38, marker at 144.4).
        seek(144.8)
        assert 'Flagship lost' not in panel.locator('.logList li.latest').inner_text()
        seek(145.5)
        assert 'Flagship lost' in panel.locator('.logList li.latest').inner_text()

        # Victory banner must stay completely clear of the combat log.
        fin=p.evaluate('armada.world.finale + 5')
        seek(round(fin,1))
        p.locator('#victory.show').wait_for(state='visible')
        layout()
        seek(70)

        # Filter pills: Losses, Wells, Hits, All.
        press(panel.locator('.logFilters button[data-filter="loss"]'))
        p.wait_for_function('armada.ui.log.filter==="loss" && armada.ui.log.count===2')
        press(panel.locator('.logFilters button[data-filter="well"]'))
        p.wait_for_function('armada.ui.log.filter==="well" && armada.ui.log.count===2')
        press(panel.locator('.logFilters button[data-filter="hit"]'))
        p.wait_for_function('armada.ui.log.filter==="hit" && armada.ui.log.count===2')
        press(panel.locator('.logFilters button[data-filter="all"]'))
        p.wait_for_function('armada.ui.log.filter==="all" && armada.ui.log.count===5')

        # Scrubbing backward to t=0 clears visible entries and shows empty state; scrubbing to 70 restores them.
        seek(0)
        p.wait_for_function('armada.ui.log.count===0')
        assert panel.locator('.logEmpty').is_visible()
        seek(70)
        p.wait_for_function('armada.ui.log.count===5')
        assert panel.locator('.logEmpty').is_hidden()

        # Open Radar simultaneously and check zero collisions!
        press(p.get_by_role('button',name='Radar',exact=True))
        p.locator('#tactical').wait_for(state='visible')
        layout(True)
        p.wait_for_timeout(180)
        p.screenshot(path=f'review/log-radar-{width}.png')

        # Click a hit row -> jumps to the hit moment (at - 1) in Director, stays visible and marks current row.
        hit_row=panel.locator('.logList li[data-kind="hit"]:not([hidden]) .logJump').first
        press(hit_row)
        p.wait_for_function('Math.abs(armada.stats.t-61.7)<0.2')
        assert stats(p)['paused'] and stats(p)['mode']!='free'
        assert hit_row.is_visible() and hit_row.get_attribute('aria-current')=='true'
        layout(True)
        seek(70)

        # Keyboard Enter on follow button of a lost ship rewinds to die-3 and must not drop focus onto BODY.
        if not touch:
            lost_follow=panel.locator('.logList li[data-kind="loss"]:not([hidden]) .logFollow').first
            lost_follow.focus()
            p.keyboard.press('Enter')
            card.wait_for(state='visible')
            p.wait_for_function('armada.stats.mode==="free"')
            assert p.evaluate('document.activeElement!==document.body && document.activeElement.tagName==="BUTTON"')
            press(p.locator('#followDirector'))
            seek(70)

        # Click the follow button on a row -> locks follow camera and opens Follow Card without colliding!
        follow_btn=panel.locator('.logList li:not([hidden]) .logFollow').first
        press(follow_btn)
        card.wait_for(state='visible')
        p.wait_for_function('armada.stats.mode==="free"')
        layout(True)
        p.wait_for_timeout(180)
        p.screenshot(path=f'review/log-follow-{width}.png')

        # On 320x568 portrait, followCard + touch stick fill the height so return to Director before testing H/L restore.
        if width==320:
            press(p.locator('#followDirector'))
            panel.wait_for(state='visible')
            layout(True)

        # H hides log with HUD; H restores it; L after H also restores it.
        p.keyboard.press('h')
        assert panel.is_hidden() and card.is_hidden() and p.locator('#tactical').is_hidden()
        p.keyboard.press('h')
        panel.wait_for(state='visible')
        assert p.locator('#tactical').is_visible() and (width==320 or card.is_visible())
        p.keyboard.press('h')
        p.keyboard.press('l')
        panel.wait_for(state='visible')
        assert toggle.get_attribute('aria-pressed')=='true'

        # Persists across battle switches and rebuilds rows for the new battle.
        p.evaluate('armada.next("arcturus", 77)')
        p.wait_for_function('armada.stats.seed==="arcturus" && armada.ui.log.count===4')
        assert panel.is_visible() and 'Nadir' in panel.locator('.logList li.latest').inner_text()

        # On 844x390 landscape, verify Meanwhile (#intel.aside) stays clear of the log (with & without Radar).
        if width==844:
            p.evaluate('armada.next("kepler", 91.9)')
            p.wait_for_function('armada.stats.seed==="kepler"')
            p.locator('#intel.aside #callout').wait_for(state='visible')
            layout(True)
            press(p.get_by_role('button',name='Radar',exact=True))
            p.locator('#tactical').wait_for(state='hidden')
            p.evaluate('armada.seek?.(91.9)');p.wait_for_timeout(120)
            layout(False)

        # Toggle off cleanly.
        press(toggle)
        assert panel.is_hidden() and toggle.get_attribute('aria-pressed')=='false'
        p.close()

    # Touch tablets, compact portrait phones (320x568..360x780), and short landscape phones (844x340..568x320):
    # verify touch stick, victory banner, Return to battle, free-flight toast, and follow card stay clear of #combatLog.
    for width,height in [(768,1024),(1024,768),(844,390),(844,340),(740,360),(568,320),(320,568),(360,640),(375,667),(360,740),(360,780)]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,
                           device_scale_factor=2,locale='sv-SE')
        inspect(p,url+'?bench&seed=5-0001&t=100',errors)
        p.locator('#log').tap()
        p.locator('#combatLog').wait_for(state='visible')
        # Check Victory banner clear of log and radar on tablet & short landscape sizes.
        fin=p.evaluate('armada.world.finale + 5')
        p.locator('#seek').evaluate('(s,t)=>{s.value=t;s.dispatchEvent(new Event("input"));}',round(fin,1))
        p.locator('#victory.show').wait_for(state='visible')
        for radar_on in (False,True):
            if radar_on:
                p.locator('#radar').tap()
                p.locator('#tactical').wait_for(state='visible')
            bad=p.evaluate("""()=>{
              const box=e=>e.getBoundingClientRect(),bad=[];
              const panels=['#combatLog','#tactical'].map(s=>document.querySelector(s)).filter(Boolean).map(e=>[e.id,box(e)]).filter(([,r])=>r.width&&r.height);
              for(const e of document.querySelectorAll('#victory.show strong,#victory.show span')){
                const rg=document.createRange();rg.selectNodeContents(e);const a=rg.getBoundingClientRect();
                if(!a.width||!a.height)continue;
                if(a.left<0||a.right>innerWidth+1)bad.push('victory-clip');
                for(const [id,b] of panels)if(a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push('victory+'+id);
              }
              return bad;
            }""")
            assert not bad,(width,height,'victory',radar_on,bad)
        p.locator('#radar').tap()
        p.locator('#tactical').wait_for(state='hidden')
        p.locator('#seek').evaluate('(s,t)=>{s.value=t;s.dispatchEvent(new Event("input"));}',100)
        p.wait_for_function('armada.stats.t===100')
        # Enter free flight far from the battle while the toast is showing, with & without Radar.
        for radar_on in (False,True):
            if radar_on:
                p.locator('#radar').tap()
                p.locator('#tactical').wait_for(state='visible')
            p.locator('#free').tap()
            p.locator('#stick').wait_for(state='visible')
            p.evaluate('armada.eye.position.set(0,0,700)')
            p.locator('#return').wait_for(state='visible')
            p.wait_for_timeout(80)
            bad=p.evaluate("""()=>{
              const box=e=>e.getBoundingClientRect(),bad=[];
              const pairs=[];
              const log=document.querySelector('#combatLog'),lb=box(log);
              if(lb.width&&lb.height){
                if(lb.left<0||lb.top<0||lb.right>innerWidth+1||lb.bottom>innerHeight+1)bad.push('bounds');
                for(const e of document.querySelectorAll('#stick,.rise,#tactical,#followCard,#return:not([hidden]),#toast.show,#location,#modes,.scrub')){
                  const a=box(e);
                  if(a.width&&a.height&&a.left<lb.right&&a.right>lb.left&&a.top<lb.bottom&&a.bottom>lb.top)bad.push('log+'+(e.id||e.className));
                }
              }
              const ret=document.querySelector('#return:not([hidden])'),toast=document.querySelector('#toast.show');
              if(ret&&toast){
                const a=box(ret),b=box(toast);
                if(a.width&&b.width&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push('return+toast');
              }
              const map=document.querySelector('#tactical'),mb=box(map);
              if(mb.width&&mb.height&&toast){
                const b=box(toast);
                if(b.width&&b.left<mb.right&&b.right>mb.left&&b.top<mb.bottom&&b.bottom>mb.top)bad.push('radar+toast');
              }
              return bad;
            }""")
            assert not bad,(width,height,'free',radar_on,bad)
            p.locator('#director').tap()
        # Follow a ship and confirm followCard is never covered by #combatLog (with & without Radar).
        p.locator('#combatLog li:not([hidden]) .logFollow').first.tap()
        p.locator('#followCard').wait_for(state='visible')
        for radar_on in (True,False):
            if not radar_on:
                p.locator('#radar').tap()
                p.locator('#tactical').wait_for(state='hidden')
            bad=p.evaluate("""()=>{
              const box=e=>e.getBoundingClientRect(),el=document.querySelector('#combatLog'),b=box(el),bad=[];
              if(!b.width||!b.height)return bad;
              for(const e of document.querySelectorAll('#stick,.rise,#tactical,#followCard,#location,#modes,.scrub')){
                const a=box(e);
                if(a.width&&a.height&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top)bad.push(e.id||e.className);
              }
              return bad;
            }""")
            assert not bad,(width,height,'follow',radar_on,bad)
        p.close()

def check_loop(browser,url,errors):
    """A–B timeline loop: shortcuts, one-click ±4s, wrap with speed/modes/audio, URL sharing, battle switch and layout."""
    # 1. Desktop: shortcuts (A, B, Shift+L vs L, WASD in free flight), URL sharing, help docs and layout.
    ctx=browser.new_context(viewport={'width':1440,'height':900},locale='en-GB',
                            permissions=['clipboard-read','clipboard-write'])
    p=ctx.new_page()
    inspect(p,url+'?test&bench&seed=arcturus&t=40.0',errors)
    assert p.locator('#loop').is_visible() and p.locator('#loop').get_attribute('aria-pressed')=='false'
    assert p.locator('#loopEdit').is_hidden() and p.locator('#loopTrack').is_hidden()
    footer0=p.locator('footer').bounding_box()
    # Pressing A in Director mode marks pending start A without switching to free flight.
    p.keyboard.press('a')
    assert stats(p)['mode']!='free'
    assert p.evaluate('armada.ui.loop')=={'a':40,'b':None,'active':False}
    assert p.locator('#loopBar').evaluate('e=>e.classList.contains("pending")')
    assert p.locator('#loopEdit').is_visible() and p.locator('#loopTrack').is_visible()
    assert p.locator('#loopTrack .markA').is_visible() and p.locator('#loopTrack .markB').is_hidden()
    assert p.locator('#loopTrack .loopSpan').is_hidden()
    assert p.locator('footer').bounding_box()==footer0
    # Scrub to 46.5 and press B -> active [40, 46.5].
    p.evaluate('armada.frame(46.5)')
    p.keyboard.press('b')
    assert p.evaluate('armada.ui.loop')=={'a':40,'b':46.5,'active':True}
    assert p.locator('#loop').get_attribute('aria-pressed')=='true'
    assert p.locator('#loopTrack .loopSpan').is_visible() and p.locator('#loopTrack .markB').is_visible()
    assert p.locator('footer').bounding_box()==footer0
    # Plain L opens Combat log without disturbing the loop; Shift+L clears the loop without closing Combat log.
    p.keyboard.press('l')
    assert p.locator('#combatLog').is_visible() and p.evaluate('armada.ui.loop.active')
    p.keyboard.press('Shift+L')
    assert p.locator('#combatLog').is_visible() and not p.evaluate('armada.ui.loop.active')
    assert p.locator('#loopTrack').is_hidden() and p.locator('#loopEdit').is_hidden()
    p.keyboard.press('l')
    assert p.locator('#combatLog').is_hidden()
    # One-click Loop from off proposes ±4s around current t (40 -> [36, 44]).
    p.evaluate('armada.frame(40)')
    p.locator('#loop').click()
    assert p.evaluate('armada.ui.loop')=={'a':36,'b':44,'active':True}
    assert p.locator('#loop .loopRange').text_content()=='0:36–0:44'
    # Clicking × with mouse must not leave focus on #loop (Space must resume playback, not re-enable loop).
    p.locator('#loopClear').click()
    assert not p.evaluate('armada.ui.loop.active')
    assert p.evaluate('document.activeElement!==document.querySelector("#loop")')
    p.keyboard.press('Space')
    p.evaluate('armada.frame(40)')
    assert not stats(p)['paused'] and not p.evaluate('armada.ui.loop.active')
    p.keyboard.press('Space')
    p.evaluate('armada.frame(40)')
    assert stats(p)['paused']
    # Re-enable loop [36, 44] via one-click Loop.
    p.locator('#loop').click()
    assert p.evaluate('armada.ui.loop')=={'a':36,'b':44,'active':True}
    # Copy link to this moment includes &a=36&b=44; title link stays plain ?seed=arcturus.
    p.evaluate('armada.frame(38.2)')
    p.locator('#shareTime').click()
    p.locator('#toast.show').filter(has_text='0:38.2').wait_for()
    moment_loop=p.evaluate('navigator.clipboard.readText()')
    assert moment_loop==url+'?seed=arcturus&t=38.2&a=36&b=44', moment_loop
    p.locator('#share').click()
    assert p.evaluate('navigator.clipboard.readText()')==url+'?seed=arcturus'
    # Pressing A past B starts a fresh pending A rather than flipping old B into A.
    p.evaluate('armada.frame(60)')
    p.keyboard.press('a')
    assert p.evaluate('armada.ui.loop')=={'a':60,'b':None,'active':False}
    # Setting B earlier than A normalizes cleanly (scrub to 52, click B -> [52, 60]).
    p.evaluate('armada.frame(52)')
    p.locator('#loopB').click()
    assert p.evaluate('armada.ui.loop')=={'a':52,'b':60,'active':True}
    # Help dialog documents A–B loop shortcuts.
    p.keyboard.press('?')
    row=p.locator('#shortcuts>div').filter(has_text='A–B loop').inner_text()
    assert 'A' in row and 'B' in row and 'Shift+L' in row, row
    p.keyboard.press('Escape')
    # Free flight: A still strafes left (WASD intact), while Shift+L and B still work.
    p.locator('#loopClear').click()
    assert not p.evaluate('armada.ui.loop.active')
    p.keyboard.press('c')
    p.evaluate('armada.frame(32)')
    assert stats(p)['mode']=='free'
    p.keyboard.press('a')
    assert p.evaluate('armada.ui.loop')=={'a':None,'b':None,'active':False}
    p.keyboard.press('b')
    assert p.evaluate('armada.ui.loop')=={'a':24,'b':32,'active':True}
    p.keyboard.press('Shift+L')
    assert not p.evaluate('armada.ui.loop.active')
    p.keyboard.press('c')
    # Open the shared paused moment+loop link in a fresh tab (no test hooks).
    tab=ctx.new_page()
    watch(tab,errors)
    tab.goto(moment_loop,timeout=90000)
    tab.locator('#splash').wait_for(state='hidden')
    assert tab.locator('#pause').get_attribute('aria-label')=='Play'
    assert tab.locator('#clock').text_content()=='0:38.2'
    assert tab.locator('#loop').get_attribute('aria-pressed')=='true'
    assert tab.locator('#loop .loopRange').text_content()=='0:36–0:44'
    assert tab.locator('#loopTrack .loopSpan').is_visible()
    tab.close()
    p.close()

    # 2. Real playback wrap: ?seed=arcturus&a=36&b=37.4 opens playing from 36, wraps seamlessly across 1×/2×/0.5×,
    #    works with Follow ship (including a ship arriving inside the loop!), scrubbing outside clears loop, and Next battle clears URL.
    p=ctx.new_page()
    inspect(p,url+'?bench&seed=arcturus&a=36&b=37.4',errors)
    assert not stats(p)['paused'] and 36<=stats(p)['t']<37.6, stats(p)
    assert p.evaluate('armada.ui.loop')=={'a':36,'b':37.4,'active':True}
    # Enable sound and verify clean wraps at 2× speed with zero audio/console errors.
    p.locator('#sound').click()
    p.wait_for_function('armada.stats.audio==="running"')
    p.locator('#speed').click()
    assert p.locator('#speed').text_content()=='2×'
    wraps=p.evaluate("""()=>new Promise(resolve=>{
      let prev=armada.stats.t,count=0,maxT=prev,minT=prev;
      const start=performance.now();
      (function tick(){
        const cur=armada.stats.t;
        if(cur<prev-.4)count++;
        maxT=Math.max(maxT,cur);minT=Math.min(minT,cur);
        prev=cur;
        if(count>=2||performance.now()-start>6000)resolve({count,minT,maxT,audio:armada.stats.audio});
        else requestAnimationFrame(tick);
      })();
    })""")
    assert wraps['count']>=2 and wraps['minT']>=35.9 and wraps['maxT']<=37.5 and wraps['audio']=='running', wraps
    # Follow a ship alive through [36, 37.4] and confirm wrap keeps following it in slow motion (0.5×) and 2×.
    p.locator('#speed').click()
    assert p.locator('#speed').text_content()=='0.5×'
    p.locator('#ships').click()
    p.locator('#shipList .fleets li:not(.lost) button').first.click()
    p.locator('#followCard').wait_for(state='visible')
    ship_id=p.evaluate('armada.ui.pilot.ship?.id')
    assert ship_id is not None and p.evaluate('armada.ui.loop.active')
    p.locator('#speed').click();p.locator('#speed').click()
    assert p.locator('#speed').text_content()=='2×'
    p.wait_for_timeout(1200)
    assert p.evaluate('armada.ui.pilot.ship?.id')==ship_id and 36<=stats(p)['t']<37.5
    p.locator('#sound').click()
    # Scrubbing outside [a, b) during playback clears the loop cleanly instead of snapping back.
    bar=p.locator('#seek')
    box=bar.bounding_box()
    dest=box['x']+4+(box['width']-8)*.55
    p.mouse.move(dest,box['y']+box['height']/2);p.mouse.down();p.mouse.up()
    p.wait_for_function('!armada.ui.loop.active && armada.stats.t>60')
    # Followed ship whose arrival falls inside [a, b) stays followed across the loop wrap.
    p.goto(url+'?bench&seed=arcturus&t=10',timeout=90000)
    p.wait_for_function('window.armada?.stats.mode!==undefined')
    arr_id=p.evaluate("""()=>{
      const u=armada.world.ships.find(s=>s.arrive>20&&s.arrive<30&&s.die>40);
      return u?{id:u.id,arrive:u.arrive}:null;
    }""")
    assert arr_id
    p.evaluate('t=>{const s=document.querySelector("#seek");s.value=t;s.dispatchEvent(new Event("input"));}',round(arr_id['arrive']+.4,1))
    p.evaluate("""id=>{
      const u=armada.world.ships.find(s=>s.id===id);
      armada.ui.pilot.focus(u,true);
    }""",arr_id['id'])
    p.locator('#followCard').wait_for(state='visible')
    p.keyboard.press('Shift+L')
    p.evaluate('t=>{const s=document.querySelector("#seek");s.value=t;s.dispatchEvent(new Event("input"));}',round(arr_id['arrive']+.6,1))
    p.keyboard.press('b')
    # Loop is [arrive-3.6, arrive+0.6] at 2× speed -> wraps below u.arrive within ~0.5s.
    p.locator('#speed').click()
    p.keyboard.press('Space')
    p.wait_for_function('a=>armada.stats.t<a',arg=arr_id['arrive']-1,timeout=6000)
    assert p.evaluate('armada.ui.pilot.ship?.id')==arr_id['id'] and p.locator('#followCard').is_visible()
    p.keyboard.press('Space')
    # Jumping to a timeline marker outside loop clears the loop; Next battle clears loop & URL.
    p.locator('#markers button').last.click()
    p.wait_for_function('!armada.ui.loop.active && armada.stats.t>50')
    p.locator('#loop').click()
    assert p.evaluate('armada.ui.loop.active')
    p.locator('#next').click()
    p.wait_for_function('armada.stats.seed!=="arcturus"')
    assert not p.evaluate('armada.ui.loop.active')
    assert p.evaluate('!new URL(location.href).searchParams.has("a") && !new URL(location.href).searchParams.has("b")')
    p.close()
    ctx.close()

    # 3. Multi-viewport collision, footer stability, fleet-count clearance & touch target checks
    #    including long system/fleet names (5-0d38 Andromeda Expanse, 5-03fa Andromeda Terminus) and tenths >1:40.
    for width,height,touch,seed,at in [
        (1440,900,False,'5-03fa',107.3),(1024,768,False,'5-03fa',107.3),(820,1180,True,'5-0d38',107.3),
        (768,1024,True,'5-0d38',107.3),(700,900,False,'5-0d38',107.3),(660,900,False,'5-0d38',107.3),
        (390,844,True,'5-0d38',107.3),(360,740,True,'5-0d38',107.3),(320,568,True,'5-0d38',107.3),
        (844,390,True,'5-0d38',107.3),(740,360,True,'5-0d38',107.3),(667,375,True,'5-0d38',107.3),(568,320,True,'5-0d38',107.3)
    ]:
        p=browser.new_page(viewport={'width':width,'height':height},has_touch=touch,is_mobile=width<700,locale='en-GB')
        inspect(p,f'{url}?test&seed={seed}&t={at}',errors)
        press=lambda loc:loc.tap() if touch else loc.click()
        foot0=p.locator('footer').bounding_box()
        modes0=p.locator('#modes').bounding_box()
        press(p.locator('#loop'))
        assert p.evaluate('armada.ui.loop.active')
        # Toast must stay clear of #loopEdit both when active and when pending A.
        toast_hit=p.evaluate("""()=>{
          const b=e=>e.getBoundingClientRect(),t=b(document.querySelector('#toast.show')),le=b(document.querySelector('#loopEdit'));
          return t.width&&t.height&&le.width&&le.height&&t.left<le.right-1&&t.right>le.left+1&&t.top<le.bottom-1&&t.bottom>le.top+1;
        }""")
        assert not toast_hit,(width,height,seed,'toast+loopEdit(active)')
        if width in (1440,390,844,320):
            p.screenshot(path=f'review/loop-{width}.png')
        # Also verify pending A toast (e.g. pressing A past B) clears #loopEdit.
        p.evaluate('armada.frame(115)')
        press(p.locator('#loopA'))
        toast_hit_a=p.evaluate("""()=>{
          const b=e=>e.getBoundingClientRect(),t=b(document.querySelector('#toast.show')),le=b(document.querySelector('#loopEdit'));
          return t.width&&t.height&&le.width&&le.height&&t.left<le.right-1&&t.right>le.left+1&&t.top<le.bottom-1&&t.bottom>le.top+1;
        }""")
        assert not toast_hit_a,(width,height,seed,'toast+loopEdit(pending)')
        if width in (320,568):
            p.screenshot(path=f'review/loop-toast-{width}.png')
        p.evaluate('t=>armada.frame(t)',at)
        press(p.locator('#loopB'))
        assert p.evaluate('armada.ui.loop.active')
        # Footer and #modes must never jump when activating Loop.
        foot1=p.locator('footer').bounding_box()
        modes1=p.locator('#modes').bounding_box()
        assert abs(foot1['height']-foot0['height'])<=2,(width,height,seed,foot0,foot1)
        assert abs(modes1['x']-modes0['x'])<=2 and abs(modes1['y']-modes0['y'])<=2,(width,height,seed,modes0,modes1)
        # Open Radar + Combat Log to verify zero overlap anywhere with active Loop bar & floating edit capsule.
        press(p.locator('#radar'))
        press(p.locator('#log'))
        bad=p.evaluate("""()=>{
          const box=e=>e.getBoundingClientRect(),bad=[];
          const lb=box(document.querySelector('#loop')),le=box(document.querySelector('#loopEdit'));
          if(!lb.width||!lb.height||!le.width||!le.height)return ['missing'];
          if(document.documentElement.scrollWidth>innerWidth)bad.push('overflow');
          for(const [name,r] of [['loop',lb],['edit',le]]){
            if(r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1)bad.push(name+':bounds');
            for(const sel of ['#one','#two','#sector','#modes','.scrub','#tactical','#combatLog','#followCard','#stick','.rise']){
              const e=document.querySelector(sel);
              if(!e||e.hidden)continue;
              const a=box(e);
              if(a.width&&a.height&&a.left<r.right-1&&a.right>r.left+1&&a.top<r.bottom-1&&a.bottom>r.top+1)
                bad.push(name+'+'+sel);
            }
          }
          for(const id of ['loopA','loopB','loopClear']){
            const b=box(document.getElementById(id));
            if(b.width<24||b.height<24)bad.push(id+':small:'+Math.round(b.width)+'x'+Math.round(b.height));
          }
          const track=box(document.querySelector('#loopTrack .loopSpan'));
          if(!track.width||!track.height)bad.push('span');
          return bad;
        }""")
        assert not bad,(width,height,seed,bad)
        # Hover/focus a marker and verify #eventLabel never overlaps #loop or #loopEdit.
        p.locator('#markers button').first.focus()
        lbl_hit=p.evaluate("""()=>{
          const b=e=>e.getBoundingClientRect(),l=b(document.querySelector('#eventLabel'));
          for(const s of ['#loop','#loopEdit']){
            const r=b(document.querySelector(s));
            if(l.width&&l.height&&r.width&&r.height&&l.left<r.right-1&&l.right>r.left+1&&l.top<r.bottom-1&&l.bottom>r.top+1)return s;
          }
          return '';
        }""")
        assert not lbl_hit,(width,height,seed,'eventLabel+'+lbl_hit)
        p.close()

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--url',default='http://127.0.0.1:8765/')
    parser.add_argument('--secs',type=int,default=10)
    parser.add_argument('--size',default='1920x1080')
    parser.add_argument('--only',help='comma-separated parts, e.g. main,stats,ships')
    args=parser.parse_args()
    parts=[check_director,check_look,check_links,check_moment,check_save_png,check_return,check_battles,check_history,
        check_fleet_counts,check_ships,check_ships_filter,check_ships_press,check_follow_card,check_ship_history,check_radar,check_log,check_loop,check_stats,check_stats_fit,check_honours,check_next_hit,check_hit_list,check_hit_note,check_hit_links,check_markers,check_scrubbing]
    names=[f.__name__.removeprefix('check_') for f in parts]
    chosen=args.only.split(',') if args.only else ['main',*names]
    assert set(chosen)<={'main',*names}, 'Parts: main,'+','.join(names)
    errors=[]
    Path('review').mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser=launch(pw)
        if 'main' in chosen:check_main(browser,args,errors)
        for name,part in zip(names,parts):
            if name in chosen:
                part(browser,args.url,errors)
                print('Passed',name,flush=True)
        browser.close()
        print('errors',errors,flush=True)
        assert not errors

def check_main(browser,args,errors):
    width,height=map(int,args.size.split('x'))
    out=Path('review');out.mkdir(exist_ok=True)
    p=browser.new_page(viewport={'width':width,'height':height},locale='sv-SE',permissions=['clipboard-read','clipboard-write'])
    inspect(p,args.url+'?bench&seed=rhea',errors)
    print('Start',stats(p),flush=True)
    assert stats(p)['audio']=='off'
    p.mouse.move(400,300);p.mouse.move(420,300) # the controls hide after a while
    p.locator('#sound').click()
    p.wait_for_function('armada.stats.audio==="running"')
    p.get_by_role('button',name='Sound on').wait_for()
    p.evaluate("""()=>{
      const chunks=[];
      const r=window.rec=new MediaRecorder(armada.audio.record());
      r.ondataavailable=e=>chunks.push(e.data);
      window.clip=new Promise(resolve=>r.onstop=()=>{
        const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(new Blob(chunks,{type:'audio/webm'}));
      });
      r.start();armada.metrics.length=0;
    }""")
    p.wait_for_timeout(args.secs*1000)
    data=p.evaluate('()=>{rec.stop();return clip}')
    (out/'sound.webm').write_bytes(base64.b64decode(data))
    frames=p.evaluate('armada.metrics.slice(5)')
    frames.sort()
    gpu=p.evaluate('armada.gpu.slice(10)')
    if gpu:print('GPU ms',round(statistics.mean(gpu),2),'p99',round(sorted(gpu)[int(.99*len(gpu))],2),flush=True)
    print('Performance',len(frames),round(1000/statistics.mean(frames),1),'fps. p50/95/99/max (ms)',[round(frames[int((len(frames)-1)*i)],1) for i in (.5,.95,.99,1)],stats(p),flush=True)
    p.mouse.move(90,60)
    p.locator('#free').click()
    p.keyboard.press('Space')
    p.wait_for_timeout(200)
    assert stats(p)['paused'] and stats(p)['mode']=='free'
    frozen=stats(p)['t']
    p.wait_for_timeout(400)
    assert frozen==stats(p)['t']
    p.keyboard.press('h')
    assert p.evaluate("document.body.classList.contains('idle')")
    p.keyboard.press('h')
    assert not p.evaluate("document.body.classList.contains('idle')")
    original=stats(p)['camera']
    p.mouse.move(300,300);p.mouse.down();p.mouse.move(560,330,steps=8);p.mouse.up()
    p.keyboard.down('w');p.wait_for_timeout(850);p.keyboard.up('w')
    assert stats(p)['mode']=='free' and stats(p)['camera']!=original
    assert stats(p)['t']==frozen
    p.screenshot(path=out/'free.png')
    p.keyboard.down('Shift');p.keyboard.down('s');p.wait_for_timeout(2900)
    p.keyboard.up('s');p.keyboard.up('Shift')
    p.keyboard.press('g');p.wait_for_timeout(150)
    assert stats(p)['mode']=='free' and stats(p)['t']==frozen
    assert p.locator('#return').is_hidden()
    p.locator('#help').click()
    assert p.locator('#guide').is_visible()
    p.keyboard.press('Escape')
    p.locator('#guide').wait_for(state='hidden')
    assert stats(p)['mode']=='free' and stats(p)['t']==frozen
    p.locator('#director').click();p.locator('#share').click()
    assert p.evaluate('navigator.clipboard.readText()')==args.url+'?seed=rhea'
    p.locator('#help').click()
    assert p.locator('#guide').is_visible()
    p.locator('#close').click()
    p.locator('#pause').click()
    p.locator('#sound').click()
    p.wait_for_function('armada.stats.audio==="off"')
    # Prepare in the outgoing battle, then skip the remaining fade.
    scrub="""t=>{const bar=document.querySelector('#seek');bar.value=t;bar.dispatchEvent(new Event('input'))}"""
    end=p.evaluate('armada.world.end')
    assert float(p.locator('#seek').get_attribute('max'))==end
    # A visitor typing during the finale can finish in the next battle.
    p.locator('#openBattles').click()
    p.locator('#seed').fill('my-own-battle')
    p.evaluate(scrub,round(end-11.5,1))
    p.wait_for_function('armada.preparation==="ready"')
    assert stats(p)['seed']=='rhea'
    p.evaluate(scrub,round(end-.45,1))
    p.wait_for_function('armada.stats.seed!=="rhea"')
    seed=stats(p)['seed']
    assert p.evaluate('armada.load.prepared')
    assert p.locator('#battles').is_visible() and p.locator('#seed').input_value()=='my-own-battle'
    assert p.locator('#seed').evaluate('e=>document.activeElement===e')
    assert p.locator('#recent bdi').all_text_contents()==[seed,'rhea']
    p.keyboard.press('Escape')
    print('Auto transition',seed,flush=True)
    p.evaluate('armada.prepare("vesper")')
    p.locator('#next').click()
    p.wait_for_function('(seed)=>armada.stats.seed!==seed',arg=seed)
    assert stats(p)['mode']=='dawn' and stats(p)['seed']=='vesper'
    # A tab can outlive a deployment. Even a matching seed is unsafe
    # if the server responds with a different simulation version.
    p.route('**/planner.js*',lambda route:route.fulfill(content_type='application/javascript',
        body="onmessage=({data:seed})=>postMessage({world:{seed},version:'old'})"))
    p.evaluate('armada.prepare("sol")')
    p.wait_for_function('armada.preparation==="failed"')
    p.evaluate('armada.next()')
    assert p.evaluate('!armada.load.prepared && armada.world.seed==="sol"')
    p.unroute('**/planner.js*')
    p.evaluate("""()=>{window.Worker=class{constructor(){throw new DOMException('Denied','SecurityError')}};
                armada.prepare('sol');armada.next('arcturus')}""")
    p.wait_for_function('armada.stats.seed==="arcturus"')
    assert p.evaluate('!armada.load.prepared')
    p.close()
    p=browser.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='sv-SE',device_scale_factor=2)
    inspect(p,args.url+'?bench&seed=sol',errors)
    p.screenshot(path=out/'touch.png')
    p.locator('#free').tap()
    p.wait_for_timeout(150)
    assert p.locator('#stick').is_visible() and p.locator('#toast.show').is_visible()
    assert 'Double-tap a ship' in p.locator('#toast').text_content()
    gap=p.evaluate("""()=>{
      const rect=id=>document.getElementById(id).getBoundingClientRect();
      return Math.min(rect('stick').top,rect('up').top)-rect('toast').bottom;
    }""")
    assert gap>=12, f'Free-flight hint too close to controls ({gap:.1f}px)'
    p.screenshot(path=out/'touch-fly.png')
    xy=p.locator('#stick').bounding_box()
    assert xy['y']>0
    pos=stats(p)['camera']
    cdp=p.context.new_cdp_session(p)
    point={'x':xy['x']+51,'y':xy['y']+14,'id':1}
    cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[point]})
    cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[point,{'x':230,'y':280,'id':2}]})
    p.wait_for_timeout(510)
    cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    assert stats(p)['camera']!=pos
    p.locator('#director').tap()
    p.locator('#next').tap()
    p.wait_for_function('armada.stats.seed!=="sol"')
    p.locator('#help').tap();p.screenshot(path=out/'help.png')
    p.close()

if __name__=='__main__':main()

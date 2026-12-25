"""Play the case in The Wreckage Remembers from start to finish, with mouse,
touch and keyboard. Pass --url for the published page."""
import argparse,json
from concurrent.futures import ProcessPoolExecutor
from capture import launch,sync_playwright,Path

state='armada.desk.state'
def start(browser,url,width,height,locale,errors):
    c=browser.new_context(viewport={'width':width,'height':height},locale=locale,has_touch=width<600,is_mobile=width<600,device_scale_factor=2 if width<600 else 1)
    p=c.new_page();p.set_default_timeout(15000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
    p.goto(url+'?test',wait_until='commit',timeout=60000)
    p.wait_for_function('!!window.armada&&document.querySelector("#splash").hidden',timeout=90000)
    assert p.locator('html').get_attribute('lang')=='en'
    assert p.locator('#inquest .intro h1').text_content()=='The Wreckage Remembers'
    assert p.locator('#hud').is_hidden()
    return p
def get(p,key):return p.evaluate(state+'.'+key)
def until(p,test,ms=15000):p.wait_for_function(test.replace('$',state),timeout=ms)
def press(p,x,y,touch):
    p.touchscreen.tap(x,y) if touch else p.mouse.click(x,y)
def inside(p,selector,width,height):
    for el in p.locator(selector).all():
        if not el.is_visible():continue
        b=el.bounding_box()
        assert b['x']>=-1 and b['y']>=-1 and b['x']+b['width']<=width+1 and b['y']+b['height']<=height+1,(selector,el.text_content(),b)
def line(p):return p.locator('.line').text_content()
def hold(p,touch,cdp,done,ms=20000):
    """Press the button that turns back time until something has happened."""
    b=p.locator('.back').bounding_box();x,y=b['x']+b['width']/2,b['y']+b['height']/2
    if touch:cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    else:p.mouse.move(x,y);p.mouse.down()
    until(p,done,ms)
    if touch:cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:p.mouse.up()
def point(p,u,part,touch,seconds=14):
    """Tap the answer while it moves, where it can be seen, as a player would."""
    for _ in range(int(seconds/.12)):
        at=p.evaluate("""([u,part])=>{const [x,y,z]=armada.desk.screen(u,part);if(z<1)
          for(const [a,b] of [[0,0],[0,10],[10,0],[-10,0],[0,-10],[20,8],[-20,8],[30,-14],[-30,-14],[45,0],[-45,0]]){
            const h=armada.desk.target(x+a,y+b,3);
            if(h&&h[0]===u&&(part==null||h[1]===part)&&document.elementFromPoint(x+a,y+b)?.tagName==='CANVAS')return [x+a,y+b];}}""",[u,part])
        if at:
            press(p,*at,touch);p.wait_for_timeout(60)
            if get(p,'state')=='found':return
        p.wait_for_timeout(60)
    raise AssertionError(f'Ship {u} cannot be pointed at from here')
def still(p,seconds=.5):
    """Time stands still, to the last digit."""
    assert get(p,'halted');t=get(p,'t');p.wait_for_timeout(seconds*1000);assert get(p,'t')==t;return t
def drag(p,width,height,touch,cdp):
    """Turn the view with a finger or the mouse."""
    x,y=width*.3,height*.35
    if touch:
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
        for i in range(1,9):cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+i*6,'y':y+i*2}]});p.wait_for_timeout(16)
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:
        p.mouse.move(x,y);p.mouse.down()
        for i in range(1,9):p.mouse.move(x+i*6,y+i*2);p.wait_for_timeout(16)
        p.mouse.up()
def empty(p,x,y):return p.evaluate('([x,y])=>[0,9,22,30,45,60].every(r=>!armada.desk.target(x,y,r))',[x,y])
def tap_empty(p,width,height,touch):
    for x in (.5,.3,.7,.2,.8):
        for y in range(int(height*.2),int(height*.6),24):
            if empty(p,width*x,y):press(p,width*x,y,touch);return
    raise AssertionError('No empty sky')
def found(p,text):
    until(p,'$.state==="found"');assert text in p.locator('.found').text_content(),p.locator('.found').text_content()

def play(args):
    """The whole case with a pointer, with nothing but what is on the screen."""
    url,width,height,locale=args;touch=width<600;errors=[];out=Path('review');out.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw);p=start(b,url,width,height,locale,errors);cdp=p.context.new_cdp_session(p)
        shot=lambda name:p.screenshot(path=out/f'inquest-{width}-{name}.png')
        verb='Tap' if touch else 'Click'
        inside(p,'#inquest button,#inquest .card',width,height);shot('intro')
        # Every tap on the picture leaves a mark and points out what to do.
        def tapped(selector):
            p.evaluate("document.querySelector('.ripple').classList.remove('on')")
            press(p,width/2,height*.3,touch);p.wait_for_timeout(60)
            assert p.evaluate("s=>document.querySelector('.ripple').classList.contains('on')&&document.querySelector(s).classList.contains('nudge')",selector),selector
        assert p.locator('.intro p').text_content()=='Watch the Lark die, then turn back time to find out what killed it.'
        tapped('.intro .go')
        p.locator('.intro .go').click();until(p,'$.state==="loss"');assert line(p)=='This is the Lark.'
        tapped('.line');assert line(p)=='Just watch for now.'
        p.wait_for_timeout(1300);assert p.evaluate('armada.audio.status()')in('running','loading')
        until(p,'$.state==="after"',12000);until(p,'$.state==="rewind"',12000)
        # One thing to do, and time stands still until it is done.
        assert p.locator('#inquest footer button:visible').count()==1
        inside(p,'#inquest .back,#inquest .line,#inquest .goal,#inquest .when',width,height);shot('field')
        tapped('.back')
        t=get(p,'t');assert t==162;p.wait_for_timeout(400);assert get(p,'t')==t
        # A short press says what to do instead.
        b1=p.locator('.back').bounding_box();press(p,b1['x']+40,b1['y']+30,touch);p.wait_for_timeout(120);assert line(p)=='Hold it down.'
        hold(p,touch,cdp,'$.t<150');p.wait_for_timeout(700);t=get(p,'t');p.wait_for_timeout(300);assert get(p,'t')==t>140
        # Once the ship is whole the player may let go.
        hold(p,touch,cdp,'$.t<121.7');until(p,'$.state==="watch"');assert line(p)==f'Something big hits the Lark. {verb} what hits it.'
        # Time can be stopped to look around, and runs on from the same moment.
        assert p.locator('#inquest footer button:visible').count()==1 and p.locator('.stop').text_content()=='Pause'
        inside(p,'#inquest .stop,#inquest .line,#inquest .goal,#inquest .when',width,height)
        until(p,'$.t>121.5&&$.t<121.66');p.locator('.stop').click();t=still(p);assert line(p)=='Time stands still. Drag to look around.' and p.locator('.stop').text_content()=='Play on'
        eye=p.evaluate('armada.eye.position.toArray()');drag(p,width,height,touch,cdp);p.wait_for_timeout(1500)
        moved=p.evaluate('e=>Math.hypot(...armada.eye.position.toArray().map((x,i)=>x-e[i]))',eye);assert moved>5,moved
        assert get(p,'t')==t and get(p,'state')=='watch';inside(p,'#inquest .stop,#inquest .line',width,height);shot('still')
        tap_empty(p,width,height,touch)
        p.wait_for_timeout(80);assert line(p)=='Not there. Turn the view, or play on.' and get(p,'misses')==0,line(p)
        p.locator('.stop').click();p.wait_for_timeout(150);now=get(p,'t');assert not get(p,'halted') and t<now<t+.15,(t,now)
        # Nothing under the finger is no mistake. The wrong ship explains itself.
        tap_empty(p,width,height,touch)
        p.wait_for_timeout(80);assert 'Not there' in line(p) and get(p,'misses')==0,line(p)
        p.evaluate('armada.desk.answer(186)');assert '1.7 km from the Lark' in line(p) and get(p,'misses')==1
        p.evaluate('armada.desk.answer(9,17)');assert 'another piece of the Halberd' in line(p) and get(p,'misses')==2 and get(p,'state')=='watch'
        p.wait_for_timeout(200);assert get(p,'hinted') and p.locator('.marks .ring:not([hidden])').count()==1;shot('ring')
        # Turned and zoomed away, the ring comes back into the picture.
        p.evaluate('armada.desk.view(1.3,-1.2,.3)');p.wait_for_timeout(3000)
        p.wait_for_function("([w,h])=>{const b=document.querySelector('.marks .ring:not([hidden])')?.getBoundingClientRect();return b&&b.x>0&&b.x<w&&b.y>0&&b.y<h*.8;}",arg=[width,height])
        # On its way up the answer is never behind the button.
        until(p,'$.t<121.4');low=p.evaluate("()=>{const r=document.querySelector('.marks .ring:not([hidden])').getBoundingClientRect();return [r.y+r.height/2,document.querySelector('.stop').getBoundingClientRect().y]}");assert low[0]<low[1],low
        point(p,9,18,touch);p.wait_for_timeout(700);shot('lark');found(p,'It broke off the Halberd');tapped('.found .go')
        inside(p,'#inquest .found,#inquest .found button',width,height)
        p.locator('.found .go').click();until(p,'$.step===1&&$.state==="rewind"');assert p.locator('.stop').is_hidden()
        hold(p,touch,cdp,'$.state==="watch"');p.wait_for_timeout(200);assert not get(p,'halted'),'Letting go stopped time';p.wait_for_timeout(1200);shot('crash')
        p.evaluate('armada.desk.answer(177)');assert 'the hull held together' in line(p)
        # The answer can be given while time stands still.
        until(p,'$.t>104&&$.t<104.4');p.locator('.stop').click();still(p,.2);point(p,186,None,touch);p.wait_for_timeout(700);found(p,'the Briar')
        p.locator('.found .go').click();until(p,'$.step===2&&$.state==="rewind"');assert 'lost control' in line(p)
        hold(p,touch,cdp,'$.state==="watch"');p.wait_for_timeout(200);assert not get(p,'halted'),'Letting go stopped time';p.wait_for_timeout(1500);shot('beam')
        p.evaluate('armada.desk.answer(186)');assert 'already gone' in line(p)
        # The gun is far outside the picture. A tap on its beam is enough.
        for _ in range(60):
            ray=p.evaluate("""([w,h])=>{for(let y=h*.12;y<h*.66;y+=5)for(let x=w-12;x>w*.4;x-=5){
                const c=armada.desk.target(x,y,0);if(c&&c[0]===177&&document.elementFromPoint(x,y)?.tagName==='CANVAS')return [x,y];}}""",[width,height])
            if ray:press(p,*ray,touch);p.wait_for_timeout(80)
            if get(p,'state')=='found':break
            p.wait_for_timeout(100)
        p.wait_for_timeout(1800);shot('found');found(p,'the enemy flagship')
        p.locator('.found .go').click();until(p,'$.state==="film"');p.wait_for_timeout(1500);shot('verdict');tapped('.caption button')
        p.locator('.caption button').click();until(p,'$.state==="end"');p.wait_for_timeout(800);shot('end')
        inside(p,'#inquest .end,#inquest .end button,#inquest .end a',width,height)
        assert p.locator('.end li').count()==3 and p.locator('.whole').get_attribute('href')==url+'?seed=4-038d'
        assert p.locator('.score').text_content()=='You made 4 wrong guesses.';tapped('.again')
        # The phone's own list of places to share to is out of reach here.
        p.evaluate("Object.defineProperty(navigator,'share',{value:async d=>{window.shared=d;},configurable:true})")
        p.evaluate("Object.defineProperty(navigator.clipboard,'writeText',{value:async s=>{window.shared={url:s};}})")
        p.locator('.share').click();p.wait_for_timeout(200)
        assert p.evaluate('shared.url').endswith('/wreckage/'),p.evaluate('shared')
        if touch:assert p.evaluate('shared.text')=='I found out what killed the Lark. Can you?'
        else:assert 'Link copied' in p.locator('.note').text_content()
        text=p.evaluate('document.body.innerText');assert not set(text.lower())&set('åäö'),text
        p.locator('.again').click();until(p,'$.state==="loss"&&$.step===0&&$.misses===0')
        b.close()
    return f'{width}x{height} {locale}',errors

def keys(args):
    """The same with the keyboard, the ring as a target and the verdict to its last frame."""
    url,*_=args;errors=[]
    with sync_playwright() as pw:
        b=launch(pw);p=start(b,url,960,600,'en-GB',errors)
        p.locator('.intro .go').focus();p.keyboard.press('Enter');until(p,'$.state==="rewind"',24000)
        def back():
            # Space may be held a little too long. That does not stop time.
            p.keyboard.down('Space');until(p,'$.state==="watch"',20000);p.keyboard.down('Space');p.keyboard.up('Space');p.wait_for_timeout(60);assert not get(p,'halted')
        def back_with_arrow():
            p.keyboard.down('ArrowLeft');until(p,'$.state==="watch"',20000)
            for _ in range(3):p.keyboard.down('ArrowLeft')
            p.keyboard.up('ArrowLeft');p.wait_for_timeout(60);assert not get(p,'halted') and get(p,'suspect') is None
        def choose(u):
            for _ in range(24):
                if get(p,'suspect')==u:break
                p.keyboard.press('ArrowRight')
            assert get(p,'suspect')==u;assert 'Press Enter' in line(p)
            still(p,.2);p.keyboard.press('Enter');until(p,'$.state==="found"');p.keyboard.press('Enter')
        back()
        # Anything inside the ring counts, also right beside the piece.
        for _ in range(2):p.evaluate('armada.desk.answer(186)')
        x,y,_=p.evaluate('armada.desk.screen(9,18)');p.mouse.click(x+30,y+18);until(p,'$.state==="found"')
        p.keyboard.press('Enter');until(p,'$.step===1&&$.state==="rewind"');back_with_arrow()
        # Enter answers, also when another button had the focus.
        p.locator('.sound').focus();choose(186)
        # The gun in the third question is outside the picture.
        until(p,'$.step===2&&$.state==="rewind"');back()
        until(p,'$.t>94.45&&$.t<94.7');p.keyboard.press('ArrowRight');t=still(p);assert 'Press Enter' in line(p)
        # Space lets time run on from there, and the name is gone with its moment.
        p.keyboard.press('Space');p.wait_for_timeout(150);assert not get(p,'halted') and t<get(p,'t')<t+.15
        assert get(p,'suspect') is None and 'Press Enter' not in line(p)
        p.keyboard.press('Space');still(p);choose(177)
        until(p,'$.state==="film"');until(p,'$.state==="end"',40000)
        b.close()
    return 'keyboard',errors

def main():
    a=argparse.ArgumentParser();a.add_argument('--url',default='http://127.0.0.1:8765/wreckage/')
    a.add_argument('--only',choices=['wide','phone','keys'],help='one of the three playthroughs');o=a.parse_args();url=o.url
    runs={'wide':(play,(url,1280,720,'sv-SE')),'phone':(play,(url,390,844,'en-GB')),'keys':(keys,(url,))}
    failed=False
    with ProcessPoolExecutor(3) as pool:
        jobs={k:pool.submit(*v) for k,v in runs.items() if o.only in(None,k)}
        for k,j in jobs.items():
            try:name,errors=j.result();print(name,'errors',errors,flush=True);failed|=bool(errors)
            except Exception as e:failed=True;print(k,'FAILED',getattr(e.__cause__,'tb',None) or repr(e),flush=True)
    raise SystemExit(failed)
if __name__=='__main__':main()

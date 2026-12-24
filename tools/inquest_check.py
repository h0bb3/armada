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
    p.goto(url+'?case=1&test',wait_until='commit',timeout=60000)
    p.wait_for_function('!!window.armada&&document.querySelector("#splash").hidden',timeout=90000)
    assert p.locator('html').get_attribute('lang')=='en'
    assert p.locator('#inquest .intro h1').text_content()=='The Wreckage Remembers'
    assert p.locator('#hud').is_hidden()
    return p
def get(p,key):return p.evaluate(state+'.'+key)
def until(p,test,ms=6000):p.wait_for_function(test.replace('$',state),timeout=ms)
def press(p,x,y,touch):
    p.touchscreen.tap(x,y) if touch else p.mouse.click(x,y)
def inside(p,selector,width,height):
    for el in p.locator(selector).all():
        if not el.is_visible():continue
        b=el.bounding_box()
        assert b['x']>=-1 and b['y']>=-1 and b['x']+b['width']<=width+1 and b['y']+b['height']<=height+1,(selector,el.text_content(),b)
def drag(p,dx,touch,cdp):
    box=p.locator('.strip canvas').bounding_box();y=box['y']+box['height']/2;x=box['x']+box['width']/2-dx/2
    send=lambda kind,at:cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if at is None else [{'x':at,'y':y}]})
    if touch:send('touchStart',x)
    else:p.mouse.move(x,y);p.mouse.down()
    for i in range(10):
        at=x+dx*(i+1)/10
        if touch:send('touchMove',at)
        else:p.mouse.move(at,y)
        p.wait_for_timeout(16)
    p.wait_for_timeout(120)
    if touch:send('touchEnd',None)
    else:p.mouse.up()
def point(p,u,part,touch):
    """Tap a hull where it can be seen, as a player would."""
    x,y,z=p.evaluate(f'armada.desk.screen({u},{json.dumps(part)})')
    for dx,dy in [(0,0),(0,14),(14,0),(-14,0),(0,-14),(24,10),(-24,10),(0,28),(30,-16),(-30,-16),(45,0),(-45,0)]:
        hit=p.evaluate(f'(()=>{{const h=armada.desk.choose({x+dx},{y+dy});return h&&h.u.id}})()')
        if hit==u:
            press(p,x+dx,y+dy,touch);until(p,f'$.suspect==={u}');return
    raise AssertionError(f'Ship {u} cannot be pointed at from here')

def play(args):
    url,width,height,locale=args;touch=width<600;errors=[];out=Path('review');out.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        b=launch(pw);p=start(b,url,width,height,locale,errors);cdp=p.context.new_cdp_session(p)
        shot=lambda name:p.screenshot(path=out/f'inquest-{width}-{name}.png')
        inside(p,'#inquest button,#inquest .card',width,height);shot('intro')
        p.locator('.intro .go').click();p.wait_for_timeout(1300);until(p,'$.state==="field"')
        assert p.evaluate('armada.audio.status()')in('running','loading')
        rings=p.locator('.marks button.piece:not([hidden]) i');assert rings.count()>=3
        shot('field')
        # A marker under the question can not be reached. Take one that can.
        for i in range(rings.count()):
            box=rings.nth(i).bounding_box();x,y=box['x']+box['width']/2,box['y']+box['height']/2
            if p.evaluate(f'!!document.elementFromPoint({x},{y})?.closest(".piece")'):break
        press(p,x,y,touch);until(p,'$.held');assert get(p,'held')[0]==22
        inside(p,'#inquest .deck button,#inquest .strip',width,height)
        # Letting go shows the markers again, on any screen.
        p.wait_for_timeout(1200);p.locator('.acts button').first.click();p.wait_for_timeout(3000);assert rings.count()>=3,rings.count()
        for i in range(rings.count()):
            box=rings.nth(i).bounding_box();x,y=box['x']+box['width']/2,box['y']+box['height']/2
            if p.evaluate(f'!!document.elementFromPoint({x},{y})?.closest(".piece")'):break
        press(p,x,y,touch);until(p,'$.held')
        # The rest of the field stands still while one piece goes back.
        for _ in range(30):
            if get(p,'memory'):break
            drag(p,min(220,width*.5) if get(p,'goal')>130 else 90,touch,cdp)
        assert get(p,'memory') and 35<180-get(p,'left')<48,(get(p,'left'),get(p,'goal'))
        for _ in range(30):
            if get(p,'goal')<121.85:break
            drag(p,34,touch,cdp)
        assert 120<get(p,'goal')<121.86,get(p,'goal')
        p.evaluate('armada.desk.pull(121.7)');p.wait_for_timeout(2600);shot('lark')
        assert not p.locator('.accuse').is_enabled()
        # The right ship is not enough. It has to be the piece that did it.
        p.evaluate('armada.desk.accuse(9,17)');assert 'wrong piece' in p.locator('.note').text_content() and get(p,'state')=='hold' and get(p,'misses')==0
        point(p,9,18,touch);shot('halberd');p.locator('.accuse').click();until(p,'$.state==="found"')
        assert 'Halberd' in p.locator('.found p').text_content()
        p.locator('.found .go').click();until(p,'$.step===1&&$.state==="field"');p.wait_for_timeout(1500);shot('field-2')
        p.evaluate('armada.desk.hold(9,18)');p.evaluate('armada.desk.pull(104.3)');until(p,'$.memory');p.wait_for_timeout(2600);shot('crash')
        # A wrong answer explains itself and costs tape.
        left=get(p,'left');p.evaluate('armada.desk.accuse(177)')
        assert abs(left-15-get(p,'left'))<1e-6 and get(p,'misses')==1
        assert 'the hull held together' in p.locator('.note').text_content()
        point(p,186,None,touch);p.locator('.accuse').click();until(p,'$.state==="found"')
        p.locator('.found .go').click();until(p,'$.step===2&&$.state==="hold"')
        p.evaluate('armada.desk.pull(94.6)');p.wait_for_timeout(2600);shot('beam')
        p.evaluate('armada.desk.accuse(186)');assert 'already gone' in p.locator('.note').text_content()
        # A tap on the beam turns the picture until its gun stands behind the hull.
        ray=p.evaluate('''([w,h])=>{for(let y=h*.2;y<h*.66;y+=6)for(let x=w-20;x>20;x-=6){
            const s=armada.desk.shot(x,y),hull=armada.desk.choose(x,y);
            if(s&&s[0]===177&&s[1]===9&&!hull&&document.elementFromPoint(x,y)?.tagName==='CANVAS')return [x,y];}}''',[width,height])
        assert ray,'The beam cannot be tapped';press(p,*ray,touch);p.wait_for_timeout(2600);shot('along')
        point(p,177,None,touch);p.locator('.accuse').click();until(p,'$.state==="found"');shot('found')
        p.locator('.found .go').click();until(p,'$.state==="film"');p.wait_for_timeout(1500);shot('verdict')
        p.locator('.caption button').click();until(p,'$.state==="end"');p.wait_for_timeout(800);shot('end')
        inside(p,'#inquest .end,#inquest .end button,#inquest .end a',width,height)
        assert 'wrong answers' in p.locator('.score').text_content()
        assert p.locator('.whole').get_attribute('href')=='?seed=4-038d'
        p.locator('.again').click();until(p,'$.state==="field"&&$.step===0&&$.left===180&&$.misses===0')
        text=p.evaluate('document.body.innerText')
        assert not set(text.lower())&set('åäö'),text
        b.close()
    return f'{width}x{height} {locale}',errors

def keys(args):
    """The keyboard, the end of the tape and the verdict to its last frame."""
    url,*_=args;errors=[]
    with sync_playwright() as pw:
        b=launch(pw);p=start(b,url,960,600,'en-GB',errors)
        p.keyboard.press('Tab');p.locator('.intro .go').focus();p.keyboard.press('Enter');until(p,'$.state==="field"')
        # An answer needs a piece of the right ship, in its own time.
        p.evaluate('armada.desk.hold(9,18)');assert not p.locator('.accuse').is_enabled()
        p.evaluate('armada.desk.accuse(9)');assert get(p,'state')=='hold' and get(p,'left')==180
        p.evaluate('armada.desk.hold(22,0)');p.keyboard.press('Enter');assert get(p,'misses')==0
        p.keyboard.down('ArrowLeft');until(p,'$.memory',20000);p.wait_for_timeout(1500);p.keyboard.up('ArrowLeft')
        assert get(p,'goal')<124.6,get(p,'goal')
        here=get(p,'goal');p.keyboard.press('Space');assert get(p,'playing');p.wait_for_timeout(500);p.keyboard.press('Space')
        assert not get(p,'playing') and get(p,'goal')>here
        # A tap on the tape is free: it goes to what has been seen, and nowhere else.
        box=p.locator('.strip canvas').bounding_box();left,here=get(p,'left'),get(p,'goal');y=box['y']+box['height']/2
        p.mouse.click(box['x']+box['width']/2+90,y);assert get(p,'goal')>here+.5 and get(p,'left')==left
        p.mouse.click(box['x']+20,y);assert get(p,'left')==left
        p.keyboard.press('Escape');assert get(p,'held') is None and get(p,'state')=='field'
        # Seen seconds are free. New ones run out, and the piece stops there.
        left=get(p,'left');p.evaluate('armada.desk.hold(22,0)');p.evaluate('armada.desk.pull(124)');assert get(p,'left')==left
        for part in (5,9,10,11,18):p.evaluate(f'armada.desk.hold(22,{part})');p.evaluate('armada.desk.pull(108)')
        assert get(p,'left')<1e-6 and get(p,'goal')>108
        p.wait_for_timeout(100);assert 'used up' in p.locator('.note').text_content()
        p.evaluate('armada.desk.hold(22,0)');p.evaluate('armada.desk.pull(124)');assert abs(get(p,'goal')-124)<.01
        until(p,'$.memory')
        # With nothing left to lose, a wrong answer does not claim to cost.
        p.evaluate('armada.desk.accuse(186)');assert 'tape lost' not in p.locator('.note').text_content() and get(p,'misses')==1
        # One press of Enter answers. It must not also dismiss the explanation.
        # Without tape any piece of the right ship will do.
        for _ in range(20):
            if get(p,'suspect')==9:break
            p.keyboard.press('ArrowUp')
        assert get(p,'suspect')==9
        p.locator('body').press('Enter');p.wait_for_timeout(500);assert get(p,'state')=='found',(p.evaluate(state),p.locator('.note').text_content())
        # The gun in the third question is outside the picture. Arrow keys find it.
        p.evaluate('armada.desk.roll()');until(p,'$.state==="end"',40000);p.locator('.again').click();until(p,'$.state==="field"&&$.left===180')
        p.evaluate('armada.desk.hold(22,0)');p.evaluate('armada.desk.pull(121.7)');until(p,'$.memory')
        p.evaluate('armada.desk.accuse(9,18)');until(p,'$.state==="found"');p.locator('.found .go').press('Enter');until(p,'$.step===1&&$.state==="field"')
        p.evaluate('armada.desk.hold(9,18)');p.evaluate('armada.desk.pull(104.3)');until(p,'$.memory')
        p.evaluate('armada.desk.accuse(186)');until(p,'$.state==="found"');p.locator('.found .go').press('Enter');until(p,'$.step===2&&$.state==="hold"')
        p.evaluate('armada.desk.pull(94.6)');p.wait_for_timeout(2000)
        for _ in range(20):
            if get(p,'suspect')==177:break
            p.keyboard.press('ArrowUp')
        p.wait_for_timeout(1200);assert get(p,'suspect')==177
        p.locator('body').press('Enter');until(p,'$.state==="found"')
        b.close()
    return 'keyboard',errors

def main():
    a=argparse.ArgumentParser();a.add_argument('--url',default='http://127.0.0.1:8765/');url=a.parse_args().url
    with ProcessPoolExecutor(3) as pool:
        jobs=[pool.submit(play,(url,1280,720,'sv-SE')),pool.submit(play,(url,390,844,'en-GB')),pool.submit(keys,(url,))]
        for j in jobs:
            name,errors=j.result();print(name,'errors',errors,flush=True);assert not errors
if __name__=='__main__':main()

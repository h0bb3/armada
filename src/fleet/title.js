import {icon} from './icons.js';

// The title: the name of the game in space, and where to go from there. The
// picture is a part of the page itself (index.html), so it is what is seen first.
// The living scene takes its place when a worker has built it (curtain.js), and
// until then, or where it can not be drawn, the picture is the title.
// words: {go,where,daily,able}. fleet: what flies on show. on: what each button does.
export function title(root,{poster,still,words,fleet,on,ready}){
  let worker=null,canvas=null,held=false;
  poster.className='';poster.querySelector('nav')?.remove();
  const nav=document.createElement('nav');nav.setAttribute('aria-label','Main menu');
  const small=(k,pic,text)=>`<button data-to="${k}">${icon(pic)}<span>${text}</span></button>`;
  nav.innerHTML=`<button class="go" data-to="play"><b></b><small></small></button><button data-to="war">New game</button><button data-to="daily">Daily run<em></em></button>
    <div>${small('codex','book','Codex')}${small('tree','branch','Tech tree')}${small('records','trophy','Records')}${small('settings','menu','Settings')}</div>`;
  poster.append(nav);root.append(poster);root.classList.add('titled');
  function tell(w=words()){
    nav.querySelector('.go b').textContent=w.go;const s=nav.querySelector('.go small');s.textContent=w.where;s.hidden=!w.where;
    nav.querySelector('[data-to=daily] em').textContent=w.daily;const t=nav.querySelector('[data-to=tree]');t.classList.toggle('able',!!w.able);if(w.able)t.dataset.n=w.able;else delete t.dataset.n;
    t.setAttribute('aria-label',w.able?`Tech tree, ${w.able} cores to spend`:'Tech tree');
  }
  nav.onclick=e=>{const b=e.target.closest('button');if(!b)return;api.from=b;on[b.dataset.to](b,e);};
  // The arrows go through the buttons, as in any menu.
  nav.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;const l=[...nav.querySelectorAll('button')],i=l.indexOf(document.activeElement);e.preventDefault();e.stopPropagation();l[(i+d+l.length)%l.length].focus();};
  // Enter goes in at once. Nothing has the focus yet, as that would draw a ring around a button nobody has gone to.
  const enter=e=>{if(document.activeElement!==document.body||nav.inert||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)nav.querySelector('.go').click();}else if(/^Arrow/.test(e.key)){e.preventDefault();nav.querySelector('.go').focus();}};
  // Where the buttons are, without the little way they rise.
  const menu=()=>{const l=[...nav.children],{offsetTop:y,offsetLeft:x}=nav;return {left:x+Math.min(...l.map(e=>e.offsetLeft)),right:x+Math.max(...l.map(e=>e.offsetLeft+e.offsetWidth)),top:y+l[0].offsetTop};};
  const size=()=>({menu:menu(),width:root.clientWidth,height:root.clientHeight,ratio:devicePixelRatio,small:matchMedia('(pointer:coarse)').matches||innerWidth<700});
  const resize=()=>worker?.postMessage({kind:'size',...size()});
  const rest=()=>worker?.postMessage({kind:'hold',on:document.hidden||held});
  function lower(){worker?.terminate();worker=null;canvas?.remove();canvas=null;}
  function raise(){
    // Whoever has asked for less motion has the picture.
    if(still||!HTMLCanvasElement.prototype.transferControlToOffscreen)return ready();
    try{
      canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');poster.querySelector('picture').after(canvas);
      worker=new Worker(new URL(CURTAIN,import.meta.url),{type:'module'});
      worker.onerror=()=>{lower();ready();};
      worker.onmessage=({data})=>{if(data==='ready')canvas.classList.add('on');else lower();ready();};
      const off=canvas.transferControlToOffscreen();worker.postMessage({kind:'begin',canvas:off,fleet:fleet(),...size()},[off]);rest();
    }catch(e){console.warn(e);lower();ready();}
  }
  addEventListener('keydown',enter);addEventListener('resize',resize);document.addEventListener('visibilitychange',rest);
  tell();raise();
  const api={tell,from:nav.querySelector('.go'),
    focus(){(this.from.isConnected?this.from:nav.querySelector('.go')).focus({preventScroll:true});},
    // A page lies over it. whole: over all of it, and nobody sees it move.
    cover(on,whole=false){nav.inert=on;held=whole;rest();},
    leave(){
      removeEventListener('keydown',enter);removeEventListener('resize',resize);document.removeEventListener('visibilitychange',rest);
      root.classList.remove('titled');nav.inert=true;worker?.postMessage({kind:'hold',on:true});poster.classList.add('gone');
      // It may be on its way back already.
      const end=()=>{lower();if(poster.classList.contains('gone')){nav.remove();poster.remove();}};
      if(still)end();else setTimeout(end,420);
    }};
  return api;
}

// One finger, and what it does. A finger that moves carries, one that stays taps,
// and one that stays for long asks for everything about the thing. How far it went
// and how long it was there decide that, by its own clock (stroke.js), never a
// timer: on a page that hangs the timers are late, and then a drag was something
// else. Timers here only show what is going on.
import {off} from './stroke.js';
const HOLD=450,soft=230;
const slop=touch=>touch?10:5;
// How far above a finger the picture floats.
export const above=touch=>touch?34:0;
// id: the finger that has hold of something. dragged: what comes next is no tap.
// stop() puts back what is on its way. The rest is set by the game. ended() is
// told when the hand is empty again, shown(e) where the finger was that opened something.
// meant: a click that was put right.
export const hand={id:null,meant:null,dragged:false,stop:null,root:null,still:false,away:()=>false,opening(){},ended(){},shown(){}};
const buzz=ms=>navigator.vibrate?.(ms);

// What a hold opens takes nothing while the finger is still down.
const rested=()=>{hand.dragged=false;hand.root.classList.remove('landing');};
// It comes up under the finger, which must not press anything there when it lets go.
function show(open){hand.opening();hand.dragged=true;hand.root.classList.add('landing');open();}
function bring(open,e){hand.opening();pressOf(e).after=true;open();hand.shown(e);}
// Every press by its own number: a busy page hears of the next one before the
// click of the first. from: what it came down on, at x and y and the time t.
// after: its click goes nowhere, and only that one: a quick tap on the cross did
// nothing. The page may also move under a finger that rests, and the click then
// goes to what lies there now, which nobody pressed.
const presses=new Map();
let latest={t:0,x:0,y:0,from:null,at:null,on:false,after:false};
export const pressOf=e=>presses.get(e?.pointerId)??latest;
// Drawn again since, a button is the same one when it stands for the same thing.
export const stands=({id,dataset:d})=>[id,d.side,d.seat,d.i,d.id,d.loose,d.mod].join();
// Nothing has moved, and still the click went a few points beside the finger: Chrome
// takes whole points, and guesses that a neighbour was meant. on: when
// the finger was lifted, it was where it came down, and so was what lay there.
const lies=el=>el.closest?.('button')?middle(el.getBoundingClientRect()):null;
const aside=(e,down)=>down.on&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<16;
const other=(e,down)=>{
  const was=down.from?.closest?.('button'),b=e.target.closest?.('button');if(!was||was===b||b?.contains(was))return null;
  if(!b)return aside(e,down)?was:null;
  return was.isConnected||stands(was)!==stands(b)?was:null;
};
const early=(k,f)=>globalThis.addEventListener?.(k,f,true);
early('pointerdown',e=>{
  latest={t:e.timeStamp,x:e.clientX,y:e.clientY,from:e.target,at:lies(e.target),on:false,after:false};
  presses.delete(e.pointerId);presses.set(e.pointerId,latest);if(presses.size>6)presses.delete(presses.keys().next().value);
});
early('pointerup',e=>{const down=pressOf(e),at=e.pointerType==='touch'&&down.at&&down.from.isConnected&&lies(down.from);down.on=!!at&&Math.hypot(at.x-down.at.x,at.y-down.at.y)<8&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<8;});
early('click',e=>{
  if(!e.detail||e===hand.meant)return;
  const down=pressOf(e),was=other(e,down);if(!down.after&&!was)return;
  const stays=!down.after&&aside(e,down);
  down.after=false;e.stopImmediatePropagation();e.preventDefault();
  // The one under the finger gets it, as far as it takes any. It is the same tap,
  // from the same moment, to whoever counts how long ago the last one was.
  if(!stays||was.disabled)return;
  hand.meant=new MouseEvent('click',{bubbles:true,cancelable:true,detail:e.detail,clientX:down.x,clientY:down.y});
  for(const k of ['timeStamp','pointerId'])Object.defineProperty(hand.meant,k,{value:e[k]});was.dispatchEvent(hand.meant);hand.meant=null;
});
// The end of a drag is no tap. Let go by a key, the button is still down, and
// what comes when it is let up is no tap either.
function spent(e){const ends=['pointerup','pointercancel'],over=e=>{for(const k of ends)removeEventListener(k,over);pressOf(e).after=true;setTimeout(()=>{hand.dragged=false;},0);};if(e)over(e);else for(const k of ends)addEventListener(k,over);}
const noTap=el=>{el.addEventListener('contextmenu',e=>e.preventDefault());el.addEventListener('click',e=>{if(hand.dragged){e.stopImmediatePropagation();e.preventDefault();}},true);};
// Another button inside it answers for itself.
const inside=(el,e)=>{const b=e.target.closest('button');return b&&b!==el&&el.contains(b);};

// Something that cannot be carried: it opens while the finger is still there.
export function press(el,open){
  el.addEventListener('pointerdown',e=>{
    if(e.button||!e.isPrimary||hand.away(el)||inside(el,e))return;
    rested();const id=e.pointerId,x=e.clientX,y=e.clientY,t0=e.timeStamp;let on=false,over=false,due=performance.now()+HOLD;
    const up=()=>{clearTimeout(timer);on=true;show(open);};
    // Late means that the page was busy, and that the finger may have moved
    // without anyone knowing yet. Then it gets a moment to tell, but only one:
    // on a page that is always a little late the hold must still open.
    const held=()=>{
      if(performance.now()-due>40){due=Infinity;timer=setTimeout(held,50);return;}
      if(hand.dragged||hand.away(el))return end();
      up();
    };
    let timer=setTimeout(held,HOLD);
    const move=e=>{
      if(on||e.pointerId!==id)return;
      const far=off(id,12);if(!far)return;
      if(e.pointerType==='mouse'||far.rest<HOLD||hand.dragged||hand.away(el))return end();
      up();
    };
    // A finger whose end was never told must not leave the sheet dead. A second
    // finger beside it says nothing about the first.
    const again=e=>{if(e.isPrimary)end();};
    const end=e=>{
      if(over||e&&e.pointerId!==id)return;over=true;
      if(!on&&!hand.dragged&&e?.type==='pointerup'&&e.timeStamp-t0>=HOLD&&Math.hypot(e.clientX-x,e.clientY-y)<12&&!hand.away(el))up();
      clearTimeout(timer);removeEventListener('pointerdown',again,true);removeEventListener('pointermove',move);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);
      // The click of that finger may come yet, and goes nowhere. The next press counts at once.
      if(on){rested();if(e?.type==='pointerup'){pressOf(e).after=true;hand.shown(e);}}
    };
    addEventListener('pointerdown',again,true);addEventListener('pointermove',move);addEventListener('pointerup',end);addEventListener('pointercancel',end);
  });
  noTap(el);
}

// Something that goes by hand. take(e) is asked when a finger comes down, and
// gives nothing, or what the game makes of it:
//   lift()      it leaves its place: gives the picture that follows the finger,
//               or nothing when it cannot go after all. dx and dy are where the
//               picture lies from the finger.
//   over(at)    what lies under it. Gives the place that would take it, if any.
//   drop(at)    it was let go there, or put back when there is no at.
//   along(went,e)  true as long as the finger scrolls instead, 'stop' when the
//               browser does. Asked only of a finger that did not rest first.
//   list,roll(at)  what scrolls by itself near its edges, and how fast,
//               in pixels for a sixtieth of a second.
// open: everything about it, for a finger that stayed. hold: in a list that
// scrolls it is picked up after so long, and a finger that moves before scrolls.
export function carry(el,take,{open,hold=0}={}){
  el.addEventListener('pointerdown',e=>{
    if(e.button||hand.id!==null||!e.isPrimary)return;
    const g=take(e);if(!g)return;
    rested();hand.dragged=false;
    const id=hand.id=e.pointerId,touch=e.pointerType!=='mouse',far=slop(touch),x=e.clientX,y=e.clientY,t0=e.timeStamp;
    let at={x,y},ghost=null,over=null,went=false,stirred=null,fresh=false,frame=0,last=0,edge=0,way=0,swung=0,rolls=false,loose=false,timer=0,due=performance.now()+hold;
    const place=()=>{ghost.style.transform=`translate(${at.x+(g.dx??0)}px,${at.y+(g.dy??-above(touch))}px)`;};
    const stale=e=>{if(e.target===g.list)fresh=true;};
    const under=()=>{fresh=false;const now=g.over(at)??null;if(now!==over&&now&&touch)buzz(6);over=now;};
    // Looking for the place costs more than moving the picture, so that is done
    // once a picture and the ship never lags behind the finger.
    const tick=now=>{
      const long=Math.min(4,(now-(last||now))/16.7);last=now;
      frame=requestAnimationFrame(tick);if(fresh&&stirred)under();
      // Held near the edge and not moved yet, it is not on its way there.
      // On its way from the edge it only passes: on a slow page the list went back
      // to its top meanwhile, and the ship was gone from under the finger.
      const v=stirred&&g.roll?.(at)||0;if(!v||way*v<0&&performance.now()-swung<250){edge=0;return;}
      if((edge||=performance.now())+160<performance.now()){g.list.scrollTop+=v*long;under();}
    };
    addEventListener('scroll',stale,{capture:true,passive:true});
    // The bar of the browser came or went: other places lie under the finger now.
    const moved=()=>{fresh=true;};addEventListener('resize',moved);
    const lift=()=>{
      clearTimeout(timer);
      hand.dragged=true;const now=g.lift();if(!now){hand.dragged=went=false;return end();}
      ghost=now;el.classList.remove('lifted');if(touch)buzz(12);
      // What it was taken from may go. The finger stays with the game.
      try{hand.root.setPointerCapture(id);}catch{}
      place();if(stirred)under();frame=requestAnimationFrame(tick);
    };
    // It lay a little aside and nothing scrolled. Now it goes out of the row after all.
    const leaves=e=>{const dx=e.clientX-x,dy=e.clientY-y;if(Math.hypot(dx,dy)<far||g.along({...stirred,dx,dy},e))return false;rolls=false;return loose=true;};
    const move=e=>{
      if(e.pointerId!==id)return;
      if(rolls&&!leaves(e))return;
      // The same point again is no news: what is lit stays.
      const same=e.clientX===at.x&&e.clientY===at.y,dy=e.clientY-at.y;if(dy){way=dy;swung=performance.now();}at={x:e.clientX,y:e.clientY};
      const set=stirred??=off(id,far)??null;
      if(!ghost){
        if(!set)return;went=true;
        if(hold&&touch?set.rest<hold:false)return end();
        if(touch&&set.rest<HOLD&&g.along&&!loose){const a=g.along(set,e);if(a==='stop'){clearTimeout(timer);el.classList.remove('lifted');if(!leaves(e)){rolls=true;return;}}else if(a){clearTimeout(timer);el.classList.remove('lifted');hand.dragged=true;return;}}
        lift();if(!ghost)return;
      }
      e.preventDefault();if(!same){place();fresh=true;}
    };
    // A page that may be scrolled is not while something is on its way.
    const keep=e=>{if(ghost&&e.cancelable)e.preventDefault();};
    const end=e=>{
      if(e&&e.pointerId!==id||hand.stop!==halt)return;
      hand.id=hand.stop=null;clearTimeout(timer);cancelAnimationFrame(frame);el.classList.remove('lifted');
      removeEventListener('pointermove',move);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);el.removeEventListener('touchmove',keep);removeEventListener('scroll',stale,{capture:true});removeEventListener('resize',moved);
      const up=e?.type==='pointerup',long=up&&open&&e.timeStamp-t0>=HOLD&&Math.hypot(e.clientX-x,e.clientY-y)<far&&!hand.away(el);
      if(!ghost){
        // The browser scrolls by itself, or it was too little for that. After a
        // long while it was a hold on a hand that is not quite still.
        if(rolls){hand.ended();if(hand.dragged){spent(e);return;}if(up&&open&&e.timeStamp-t0>=HOLD&&Math.hypot(e.clientX-x,e.clientY-y)<18&&!hand.away(el))bring(open,e);return;}
        hand.ended();if(went){g.rest?.(up?e:null);if(hand.dragged)spent(e);return;}
        // It was held, and stayed where it was.
        if(long)bring(open,e);
        return;
      }
      spent(e);
      // Picked up in a list and never moved: it lies where it lay, and opens. Whether
      // it had time to rise first says how busy the page was, not what was meant.
      if(!stirred&&!(up&&Math.hypot(e.clientX-x,e.clientY-y)>=far)){g.drop(null);hand.ended();if(up&&open&&!hand.away(el))bring(open,e);return;}
      // Where it was let go counts, not where it was a moment before.
      // Let go without another move it is the place that was lit.
      if(up){if(fresh||e.clientX!==at.x||e.clientY!==at.y){at={x:e.clientX,y:e.clientY};under();}if(touch&&over)buzz(16);}
      g.drop(up?at:null);hand.ended();
    };
    // Put back by a key, also one that has only risen: no tap and no details follow.
    const halt=()=>{if(!ghost)went=hand.dragged=true;end();};hand.stop=halt;
    // It rises a little under a finger that stays, so that one sees it can go.
    const rise=()=>{
      if(!hold){el.classList.add('lifted');return;}
      if(performance.now()-due>60){due=Infinity;timer=setTimeout(rise,50);return;}
      lift();
    };
    if(touch)timer=setTimeout(rise,hold||soft);
    addEventListener('pointermove',move,{passive:false});addEventListener('pointerup',end);addEventListener('pointercancel',end);el.addEventListener('touchmove',keep,{passive:false});
  });
  noTap(el);
}

// The place a finger means: the one it is on, or the nearest within reach, for
// there are gaps between them. The one it had it keeps a little longer, so that
// a finger that trembles on the border changes nothing. within is what can be
// seen of a list: a place outside it is none, and of one at its edge only that part.
export function nearest(list,at,had=null,within=null,reach=22,keep=10){
  let best=null,least=reach;
  for(const el of list){
    let r=el.getBoundingClientRect();
    if(within){r={left:r.left,right:r.right,top:Math.max(r.top,within.top),bottom:Math.min(r.bottom,within.bottom)};if(r.bottom-r.top<2)continue;}
    const far=Math.hypot(Math.max(r.left-at.x,0,at.x-r.right),Math.max(r.top-at.y,0,at.y-r.bottom)),d=far-(el===had?keep:0);
    if(far<reach&&d<least){least=d;best=el;}
  }
  return best;
}
const middle=r=>({x:r.left+r.width/2,y:r.top+r.height/2});
// Where the picture is now.
export const seen=ghost=>middle((ghost.firstElementChild??ghost).getBoundingClientRect());
// Dropped where it fits: it settles from there into its place.
export function settle(el,from){
  if(!el||!from||hand.still)return;
  const to=middle(el.getBoundingClientRect());
  el.animate([{translate:`${from.x-to.x}px ${from.y-to.y}px`,scale:1.18},{translate:'0 0',scale:.95,offset:.72},{translate:'0 0',scale:1}],{duration:230,easing:'cubic-bezier(.2,.8,.3,1)'});
}
// Dropped where nothing takes it: it glides back to where it was.
export function back(ghost,el){
  const go=()=>ghost.remove();if(hand.still||!el?.isConnected)return go();
  const to=middle(el.getBoundingClientRect());
  ghost.animate([{transform:ghost.style.transform},{transform:`translate(${to.x}px,${to.y}px) scale(.75)`}],{duration:190,easing:'cubic-bezier(.3,.7,.3,1)',fill:'forwards'}).onfinish=go;
}
// Whether a row still has something on the side that a finger draws it from.
export const canRoll=(el,dx)=>dx>0?el.scrollLeft>1:el.scrollLeft<el.scrollWidth-el.clientWidth-1;
// A stroke where nothing scrolls is no throw for the browser either. Chrome then
// swallowed the next tap, about every third time: a name of a page did nothing
// after a swipe, nor the cross in the view of a ship that had been turned.
export function noThrow(root){
  let from=null,mine=false;
  const rolls=(el,way,dx)=>{
    // A slider follows the finger by itself.
    if(el.closest('input'))return true;
    for(;el&&el!==root;el=el.parentElement){
      // Sideways only as far as there is something: past the end Chrome went back
      // to the page before the game.
      const more=way==='x'?canRoll(el,dx)?2:0:el.scrollHeight-el.clientHeight;
      if(more>1&&/auto|scroll/.test(getComputedStyle(el)[way==='x'?'overflowX':'overflowY']))return true;
    }
    return false;
  };
  root.addEventListener('touchstart',e=>{const t=e.touches[0];from=e.touches.length===1?{x:t.clientX,y:t.clientY}:null;mine=false;},{passive:true});
  root.addEventListener('touchmove',e=>{
    if(from){
      const t=e.touches[0],way=t.clientX-from.x,dx=Math.abs(way),dy=Math.abs(t.clientY-from.y);if(Math.max(dx,dy)<6)return;
      from=null;mine=!rolls(e.target,dx>dy?'x':'y',way);
    }
    if(mine&&e.cancelable)e.preventDefault();
  },{passive:false});
}

import {clamp} from '../world.js';
import {gauge,wake} from './recall.js';

// Time as a strip that runs under a fixed needle. Pulling it to the right
// brings the past in from the left.
export const stamp=(t,fine=false)=>{
  const tenths=fine?Math.floor(t*10+1e-6):Math.floor(t+1e-6)*10,s=Math.floor(tenths/10);
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+(fine?'.'+tenths%10:'');
};
export function tape(canvas,{onpull,ongrab}){
  const g=canvas.getContext('2d');
  let map=null,span=null,target=0,wide=0,high=0,ratio=1,drag=null,speed=0,last='',seen=Infinity;
  function fit(){
    const box=canvas.getBoundingClientRect();
    ratio=Math.min(3,devicePixelRatio||1);wide=box.width;high=box.height;
    canvas.width=Math.max(1,Math.round(wide*ratio));canvas.height=Math.max(1,Math.round(high*ratio));last='';
  }
  addEventListener('resize',fit);
  const roll=dx=>{if(map)onpull(target=map.t(map.x(target)-dx));};
  // A tap goes there, but only where it costs nothing.
  function tap(x){
    const box=canvas.getBoundingClientRect(),to=clamp(map.t(map.x(target)+x-box.left-wide/2),span.from,span.still);
    if(to>=seen)onpull(target=to);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button||!map)return;
    drag={id:e.pointerId,x:e.clientX,at:performance.now(),from:e.clientX,since:performance.now(),far:0};speed=0;canvas.setPointerCapture(e.pointerId);ongrab();
  });
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const now=performance.now(),dx=e.clientX-drag.x,dt=Math.max(1,now-drag.at)/1000;
    speed+=(dx/dt-speed)*Math.min(1,dt*18);drag.x=e.clientX;drag.at=now;drag.far=Math.max(drag.far,Math.abs(e.clientX-drag.from));roll(dx);
  });
  const free=e=>{if(drag?.id===e.pointerId){
    if(e.type==='pointerup'&&drag.far<4&&performance.now()-drag.since<400)tap(e.clientX);
    if(performance.now()-drag.at>70)speed=0;speed=clamp(speed,-1300,1300);drag=null;
  }};
  canvas.addEventListener('pointerup',free);canvas.addEventListener('lostpointercapture',free);
  return {
    fit,roll,
    get held(){return !!drag;},get moving(){return !!drag||Math.abs(speed)>8;},
    load(s){span=s;map=s&&gauge(s.die,s.from,s.still);speed=0;last='';if(s)target=s.still;},
    // The case may stop the pull short, or move the time itself.
    set(t){target=t;},stop(){speed=0;},
    step(dt){
      if(drag||Math.abs(speed)<=8){if(!drag)speed=0;return;}
      // Tape costs. Let it run on just enough to feel like a weight, and never
      // past the loss, which is what everyone pulls for.
      const to=map.t(map.x(target)-speed*dt),{die}=span;
      if((target-die)*(to-die)<0){speed=0;onpull(target=die);return;}
      onpull(target=to);speed*=Math.exp(-9*dt);
    },
    draw(t,{known,marks,labels,limit}){
      seen=known;
      if(!map||!wide)return;
      const key=[t.toFixed(3),known.toFixed(2),marks.length,limit.toFixed(2),wide].join();
      if(key===last)return;
      last=key;
      g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,wide,high);
      const mid=wide/2,o=map.x(t),X=s=>mid+map.x(s)-o,top=16,base=high-15;
      const a=map.t(o-mid-20),b=map.t(o+mid+20);
      const x0=X(span.from),x1=X(span.still),xd=X(span.die),xw=X(Math.min(span.still,span.die+wake)),xk=X(Math.min(span.still,known)),xl=X(Math.max(span.from,limit));
      const band=(p,q,c)=>{p=Math.max(p,-4);q=Math.min(q,wide+4);if(q>p){g.fillStyle=c;g.fillRect(p,top,q-p,base-top);}};
      band(x0,x1,'rgba(160,190,220,.10)');
      band(x0,xw,'rgba(255,176,98,.13)');
      band(xk,x1,'rgba(214,233,255,.17)');
      if(xk<xw)band(xk,xw,'rgba(255,184,110,.26)');
      if(limit>span.from+.05)band(x0,xl,'rgba(3,7,18,.62)');
      g.textAlign='center';g.font='500 11px "Segoe UI",Arial,sans-serif';
      for(let s=Math.ceil(Math.max(a,span.from));s<=Math.min(b,span.still);s++){
        const x=X(s),gap=X(s+1)-x,five=s%5===0,ten=s%10===0,label=gap>30||(gap>13?five:ten);
        g.fillStyle=five?'rgba(235,244,255,.85)':'rgba(214,230,248,.36)';
        g.fillRect(Math.round(x)-.5,base-(five?15:8),1,five?15:8);
        if(gap>30){g.fillStyle='rgba(214,230,248,.2)';for(let j=1;j<5;j++)g.fillRect(x+gap*j/5-.5,base-4,1,4);}
        if(label){g.fillStyle='rgba(224,236,250,.74)';g.fillText(stamp(s),x,base+12);}
      }
      const flag=(s,c,text)=>{
        const x=X(s);if(x<-90||x>wide+90)return;
        g.fillStyle=c;g.fillRect(x-1,top-4,2,base-top+4);
        g.beginPath();g.moveTo(x-5,top-4);g.lineTo(x+5,top-4);g.lineTo(x,top+3);g.fill();
        if(text){g.font='600 12px "Segoe UI",Arial,sans-serif';g.textAlign='left';g.fillText(text,x+8,top+14);g.textAlign='center';}
      };
      for(const m of marks)flag(m.t,'#ffd7a0',m.text);
      flag(span.die,'#ff8a5e',labels.loss);
      if(x1<wide+60){g.fillStyle='rgba(235,244,255,.7)';g.fillRect(x1-1,top,2,base-top);g.textAlign='left';g.font='600 11px "Segoe UI",Arial,sans-serif';if(Math.abs(x1-mid)>50)g.fillText(labels.now,x1+8,top+15);}
      g.fillStyle='#fff';g.shadowColor='#000a';g.shadowBlur=5;g.fillRect(mid-1,top-9,2,base-top+13);
      g.beginPath();g.moveTo(mid-6,top-11);g.lineTo(mid+6,top-11);g.lineTo(mid,top-3);g.fill();g.shadowBlur=0;
    }
  };
}

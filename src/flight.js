import * as T from 'three';
import {clamp,vec} from './world.js';
import {styleOf} from './styles.js';

// Free flight outside VR, with the conventions of common 3D editors and
// games. Mouse, touch and gamepad all drive the same few variables.
const least=8,most=400;
const curve=x=>!Number.isFinite(x)||Math.abs(x)<.14?0:Math.sign(x)*((Math.abs(x)-.14)/.86)**1.6;
export function flight({eye,canvas,joystick,rise,isFree,release,actions,say}){
  const keys=new Set(),angles=new T.Euler(0,0,0,'YXZ'),pointers=new Map();
  const vel=vec(),intent=vec(),dir=vec(),slide=vec(),offset=vec();
  let speed=49,joy=-1,jx=0,jy=0,boost=false,gx=0,gy=0,gz=0,fast=false,moved=0,tapped=null,pinch=0,middle=null;
  let ship=null,range=0,fit=0,room={left:0,right:0,top:0,bottom:0},farthest=900,arrive=1,start=vec(),turned=new T.Quaternion(),world;
  const rising=new Map();
  const held=code=>keys.has(code)?1:0;
  // A drag that started under the director carries on in free flight.
  function clear(all=true){
    if(all){pointers.clear();pinch=0;middle=null;}
    joy=-1;jx=jy=gx=gy=gz=0;boost=fast=false;keys.clear();rising.clear();vel.setScalar(0);
    joystick.firstChild.style.transform='';
  }
  // Let go where the camera is, also halfway through the glide to a ship.
  function leave(){if(ship&&arrive<1)take();ship=null;}
  function take(){angles.setFromQuaternion(eye.quaternion,'YXZ');angles.z=0;ship=null;}
  const live=u=>u.arrive<now&&now<Math.min(u.depart??Infinity,u.die+6);
  let now=0;
  const aim=new T.Quaternion(),back=new T.Quaternion();
  // The ship under a point on the screen, or the one nearest to its middle.
  function find(x=0,y=0,wide=false){
    let best=null,least=Infinity;
    const tan=Math.tan(eye.fov*Math.PI/360);
    for(const u of world.ships){
      if(!live(u)||u.die<now)continue;
      // The hull is long and thin, so look for the nearest place along it.
      const far=eye.position.distanceTo(u.pos),size=Math.max(.07,u.length*.16/(far*tan));
      let miss=Infinity;
      for(let i=-2;i<=2;i++){
        offset.set(i*.23*u.length,0,0).applyQuaternion(u.rot).add(u.pos).project(eye);
        if(offset.z<1&&Math.abs(offset.x)<1.1&&Math.abs(offset.y)<1.1)miss=Math.min(miss,Math.hypot((offset.x-x)*eye.aspect,offset.y-y)/size);
      }
      if(miss===Infinity)continue;
      if(miss>1&&!wide)continue;
      const score=far*(.4+Math.min(miss,9));
      if(score<least){least=score;best=u;}
    }
    return best;
  }
  // Hold on to a ship: drag to orbit, wheel or pinch for distance.
  function focus(u,view){
    if(!u)return false;
    release();ship=u;
    // A cut into a replay has no previous view to glide from.
    if(view){arrive=1;angles.set(-view.pitch,view.yaw,0);}
    else{
      arrive=0;start.copy(eye.position).sub(u.pos);turned.copy(eye.quaternion);
      const l=start.length()||1;
      angles.set(clamp(-Math.asin(start.y/l),-1.2,1.2),Math.atan2(start.x,start.z),0);
    }
    fit=1;vel.setScalar(0);
    say('focus',u);
    return true;
  }
  // How far away the whole hull fits in the part of the screen that is free,
  // whichever way it is seen.
  const side=vec(),half=vec();
  const girth=()=>half.set(.5,.17,styleOf(ship).half).multiplyScalar(ship.length);
  // Does the hull reach into this part of the screen, in fractions of it?
  function reaches({left,right,top,bottom}){
    girth();let l=9,r=-9,t=9,b=-9;
    for(let i=0;i<8;i++){
      side.set(i&1?1:-1,i&2?1:-1,i&4?1:-1).multiply(half).applyQuaternion(ship.rot).add(ship.pos).applyMatrix4(eye.matrixWorldInverse);
      if(side.z>-1)return true;
      side.applyMatrix4(eye.projectionMatrix);
      l=Math.min(l,side.x);r=Math.max(r,side.x);t=Math.min(t,-side.y);b=Math.max(b,-side.y);
    }
    return l<right*2-1&&r>left*2-1&&t<bottom*2-1&&b>top*2-1;
  }
  function fitted(){
    const tan=Math.tan(eye.fov*Math.PI/360),span=(x,y,z)=>{
      side.set(x,y,z).applyQuaternion(aim).applyQuaternion(back.copy(ship.rot).invert());
      return Math.abs(side.x)*half.x+Math.abs(side.y)*half.y+Math.abs(side.z)*half.z;
    };
    girth();
    return Math.max(span(1,0,0)/(tan*eye.aspect*(1-room.left-room.right)),span(0,1,0)/(tan*(1-room.top-room.bottom)))/.88+span(0,0,1);
  }
  const look=(dx,dy,k)=>{angles.y-=dx*k;angles.x=clamp(angles.x-dy*k,-1.555,1.555);};
  // To look at one ship and nothing else: from there, at that distance.
  function orbit(u,far,yaw,pitch){release();ship=u;arrive=1;fit=0;range=far;angles.set(-pitch,yaw,0);farthest=far*2.2;}
  // The picture has another shape: as far away in relation to it as before.
  const reframe=k=>{range*=k;farthest*=k;};
  const zoom=k=>{if(fit)fit=clamp(fit*k,.35,3);else range=clamp(range*k,ship.length*.55+5,farthest);};
  function faster(k){speed=clamp(speed*k,least,most);say('speed',Math.round(speed));}

  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointerdown',e=>{
    // A second button joins the drag that is already going on.
    if(e.button>2)return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
    moved=pointers.size>1?99:0;pinch=0;middle=null;
    // What is under the finger now. By the time it lifts the view may have cut.
    // By the picture, as it is drawn: the window can be another size than it is.
    tapped=world&&moved<9?find(e.clientX/(canvas.clientWidth||innerWidth)*2-1,1-e.clientY/(canvas.clientHeight||innerHeight)*2):null;
  });
  canvas.addEventListener('pointermove',e=>{
    const p=pointers.get(e.pointerId);
    if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(moved+Math.hypot(dx,dy)<4){return;}
    moved+=Math.hypot(dx,dy);p.x=e.clientX;p.y=e.clientY;
    if(!isFree())release();
    if(pointers.size>1){
      const [a,b]=[...pointers.values()],gap=Math.hypot(a.x-b.x,a.y-b.y),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
      if(pinch){
        if(ship)zoom(clamp(pinch/Math.max(20,gap),.8,1.25));
        else{
          eye.position.addScaledVector(eye.getWorldDirection(dir),(gap-pinch)*speed/90);
          slide.set(middle.x-mid.x,mid.y-middle.y,0).multiplyScalar(speed/190).applyQuaternion(eye.quaternion);
          eye.position.add(slide);
        }
      }
      pinch=gap;middle=mid;
      return;
    }
    look(dx,dy,e.pointerType==='touch'?.0048:.0034);
  });
  canvas.addEventListener('pointerup',e=>{
    if(!pointers.has(e.pointerId)||moved>9||e.button)return;
    actions.tap?.(tapped);
  });
  canvas.addEventListener('lostpointercapture',e=>{pointers.delete(e.pointerId);pinch=0;middle=null;});
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    const n=clamp(e.deltaY*(e.deltaMode?16:1)/100,-3,3);
    if(ship)return zoom(1.13**n);
    if(pointers.size&&isFree())return faster(1.18**-n);
    release();vel.addScaledVector(eye.getWorldDirection(dir),-n*speed*1.1);
  },{passive:false});
  function stick(e){
    if(e.pointerId!==joy)return;
    const box=joystick.getBoundingClientRect(),R=box.width*.34;
    const dx=e.clientX-box.x-box.width*.5,dy=e.clientY-box.y-box.height*.5,len=Math.hypot(dx,dy);
    jx=dx/Math.max(R,len);jy=dy/Math.max(R,len);boost=len>R*1.52;
    joystick.firstChild.style.transform='translate('+jx*36+'px,'+jy*36+'px)';
  }
  joystick.onpointerdown=e=>{leave();joy=e.pointerId;joystick.setPointerCapture(joy);stick(e);};
  joystick.onpointermove=stick;
  joystick.onlostpointercapture=()=>{joy=-1;jx=jy=0;boost=false;joystick.firstChild.style.transform='';};
  for(const [el,val] of rise){
    el.onpointerdown=e=>{leave();el.setPointerCapture(e.pointerId);rising.set(el,val);};
    el.onlostpointercapture=()=>{rising.delete(el);};
  }
  const motion=new Set(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
  function key(e){
    if(motion.has(e.code)){
      if(e.code.startsWith('Arrow')){
        if(document.activeElement?.matches('input'))return;
        e.preventDefault();
      }
      release();leave();
    }
    if(e.code==='KeyF'&&!e.repeat)focus(find(0,0,true));
    keys.add(e.code);
  }
  // The standard mapping, as on Xbox and PlayStation pads.
  const down=new Set();
  // A permissions policy can disable gamepads in an embedded viewer.
  let blocked=false;
  function standardPad(){
    if(blocked||!navigator.getGamepads)return;
    try{
      for(const pad of navigator.getGamepads())if(pad?.connected&&pad.mapping==='standard')return pad;
    }catch(error){
      if(error.name!=='SecurityError')throw error;
      blocked=true;
    }
  }
  function pad(dt){
    gx=gy=gz=0;fast=false;
    const g=standardPad();
    if(!g){down.clear();return;}
    const hit=i=>{
      const on=g.buttons[i]?.pressed,was=down.has(i);
      if(on)down.add(i);else down.delete(i);
      return on&&!was;
    };
    gx=curve(g.axes[0]);gy=curve(g.axes[1]);gz=curve(g.buttons[7]?.value??0)-curve(g.buttons[6]?.value??0);
    const rx=curve(g.axes[2]),ry=curve(g.axes[3]);
    if((gx||gy||gz||rx||ry)&&!isFree())release();
    if((gx||gy||gz)&&ship)leave();
    look(rx,ry,2.3*dt);
    fast=g.buttons[4]?.pressed||g.buttons[5]?.pressed;
    if(hit(0)){if(ship)leave();else focus(find(0,0,true));}
    if(hit(1)){if(ship)leave();else actions.director();}
    if(hit(2))actions.next();
    if(hit(3))actions.swap();
    if(hit(9))actions.pause();
    if(ship){if(g.buttons[12]?.pressed)zoom(1-dt);if(g.buttons[13]?.pressed)zoom(1+dt);}
    else{if(hit(12))faster(1.4);if(hit(13))faster(1/1.4);}
  }
  function fly(dt){
    aim.setFromEuler(angles);
    if(ship&&!live(ship))leave();
    if(ship){
      if(fit)range=fitted()*fit;
      // In the middle of what is free, not of the screen.
      const tan=Math.tan(eye.fov*Math.PI/360)*range;
      offset.set((room.right-room.left)*tan*eye.aspect,(room.top-room.bottom)*tan,range).applyQuaternion(aim);
      if(arrive<1){
        // Glide to the new view instead of cutting to it.
        arrive=Math.min(1,arrive+dt/.9);
        const q=arrive*arrive*(3-2*arrive);
        eye.position.copy(start).lerp(offset,q).add(ship.pos);
        eye.quaternion.copy(turned).slerp(aim,q);
      }else{eye.position.copy(ship.pos).add(offset);eye.quaternion.copy(aim);}
      return;
    }
    eye.quaternion.copy(aim);
    intent.set(held('KeyD')+held('ArrowRight')-held('KeyA')-held('ArrowLeft')+jx+gx,0,
      held('KeyS')+held('ArrowDown')-held('KeyW')-held('ArrowUp')+jy+gy);
    intent.applyQuaternion(eye.quaternion);
    intent.y+=held('KeyE')-held('KeyQ')+gz;
    for(const val of rising.values())intent.y+=val;
    intent.clampLength(0,1).multiplyScalar(speed*(boost||fast||held('ShiftLeft')||held('ShiftRight')?4.2:1));
    vel.lerp(intent,1-Math.exp(-7*dt));
    eye.position.addScaledVector(vel,dt).clampLength(0,1650);
  }
  return {clear,take,leave,key,set room(v){room=v;},up:e=>keys.delete(e.code),pad,fly,focus,orbit,reframe,find,reaches,angles,
    get dragging(){return pointers.size>0;},
    get ship(){return ship;},get speed(){return speed;},
    time(t){now=t;},battle(w){world=w;ship=null;now=0;}};
}

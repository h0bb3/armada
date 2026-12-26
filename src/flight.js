import * as T from 'three';
import {clamp,vec} from './world.js';

// Free flight outside VR, with the conventions of common 3D editors and
// games. Mouse, touch and gamepad all drive the same few variables.
const least=8,most=400;
const curve=x=>!Number.isFinite(x)||Math.abs(x)<.14?0:Math.sign(x)*((Math.abs(x)-.14)/.86)**1.6;
export function flight({eye,canvas,joystick,rise,isFree,release,actions,say}){
  const keys=new Set(),angles=new T.Euler(0,0,0,'YXZ'),pointers=new Map();
  const vel=vec(),intent=vec(),dir=vec(),slide=vec(),offset=vec();
  let speed=49,joy=-1,jx=0,jy=0,boost=false,gx=0,gy=0,gz=0,fast=false,moved=0,tap=null,pinch=0,middle=null;
  let ship=null,range=0,arrive=1,start=vec(),turned=new T.Quaternion(),world,cut=false;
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
  const live=u=>u.arrive<=now&&now<Math.min(u.depart??Infinity,u.die+6);
  let now=0;
  // The ship under a point on the screen, or the one nearest to its middle.
  function find(x=0,y=0,wide=false){
    let best=null,least=Infinity;
    const tan=Math.tan(eye.fov*Math.PI/360);
    for(const u of world.ships){
      if(!live(u)||u.die<now)continue;
      offset.copy(u.pos).project(eye);
      if(offset.z>1||Math.abs(offset.x)>1.1||Math.abs(offset.y)>1.1)continue;
      const far=eye.position.distanceTo(u.pos),size=Math.max(.07,u.length*.42/(far*tan));
      const miss=Math.hypot((offset.x-x)*eye.aspect,offset.y-y)/size;
      if(miss>1&&!wide)continue;
      const score=far*(.4+Math.min(miss,9));
      if(score<least){least=score;best=u;}
    }
    return best;
  }
  // Hold on to a ship: drag to orbit, wheel or pinch for distance.
  function focus(u,immediate=false){
    if(!u)return false;
    release();ship=u;cut=immediate;arrive=cut?1:0;vel.setScalar(0);
    if(!cut){
      start.copy(eye.position).sub(u.pos);turned.copy(eye.quaternion);
      const l=start.length()||1;
      angles.set(clamp(-Math.asin(start.y/l),-1.2,1.2),Math.atan2(start.x,start.z),0);
      range=clamp(l,u.length*.95+8,u.length*1.7+14);
    }
    say('focus',u);
    return true;
  }
  // The list can jump across the battle. Frame the hull after stepWorld
  // has put it at the new time, then leave orbit and zoom to the viewer.
  function frameShip(){
    const tan=Math.tan(eye.fov*Math.PI/360);
    range=ship.length*Math.max(1.1,.72/(tan*Math.min(eye.aspect,1.35)));
    let best=Infinity;
    for(const lift of [.42,.95,-.55])for(const side of [1,-1]){
      dir.set(.45,lift,side).normalize().applyQuaternion(ship.rot);
      let cost=0;
      for(const u of world.ships){
        if(u===ship||!live(u))continue;
        slide.subVectors(u.pos,ship.pos);
        const depth=clamp(slide.dot(dir),0,range);
        const space=slide.addScaledVector(dir,-depth).length()-u.length*.48-ship.length*.12;
        if(space<0)cost-=space;
      }
      if(cost<best){
        best=cost;
        angles.set(-Math.asin(dir.y),Math.atan2(dir.x,dir.z),0);
        if(!cost)return;
      }
    }
  }
  const look=(dx,dy,k)=>{angles.y-=dx*k;angles.x=clamp(angles.x-dy*k,-1.555,1.555);};
  const zoom=k=>{range=clamp(range*k,ship.length*.55+5,900);};
  function faster(k){speed=clamp(speed*k,least,most);say('speed',Math.round(speed));}

  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointerdown',e=>{
    // A second button joins the drag that is already going on.
    if(e.button>2)return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
    moved=pointers.size>1?99:0;pinch=0;middle=null;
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
    // Two quick taps on the same spot.
    const at=performance.now();
    if(tap&&at-tap.at<380&&Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<32){
      tap=null;
      focus(find(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2));
    }else tap={at,x:e.clientX,y:e.clientY};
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
  joystick.onpointerdown=e=>{joy=e.pointerId;joystick.setPointerCapture(joy);stick(e);};
  joystick.onpointermove=stick;
  joystick.onlostpointercapture=()=>{joy=-1;jx=jy=0;boost=false;joystick.firstChild.style.transform='';};
  for(const [el,val] of rise){
    el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);rising.set(el,val);};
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
  const aim=new T.Quaternion();
  function fly(dt){
    if(ship&&!live(ship))leave();
    if(ship&&cut){frameShip();cut=false;}
    aim.setFromEuler(angles);
    if(ship){
      offset.set(0,0,range).applyQuaternion(aim);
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
  return {clear,take,leave,key,up:e=>keys.delete(e.code),pad,fly,focus,find,angles,
    get ship(){return ship;},get speed(){return speed;},
    time(t){now=t;},battle(w){world=w;ship=null;now=0;}};
}

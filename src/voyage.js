import * as T from 'three';
import {clamp,smoothstep,timeEnd,vec} from './world.js';
import {tour,stopAt,spot} from './tour.js';

// The immersive session. By default the visitor is taken from place to place
// in the battle and only turns the head. The thumbstick takes over at any
// time. Nothing here ever rotates the view smoothly.
const cruise=15,rush=46,snap=Math.PI/6,out=.24,hold=.08,into=.28;
const front=(mesh,order)=>{mesh.frustumCulled=false;mesh.renderOrder=order;return mesh;};
export function voyage({eye,scene,L,actions}){
  const rig=new T.Group();rig.add(eye);
  const flat={transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false};
  const dark=front(new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshBasicMaterial({...flat,color:0,opacity:0})),1002);
  dark.position.z=-.5;dark.visible=false;
  // Narrows the view while the stick moves the visitor.
  const blinkers=front(new T.Mesh(new T.RingGeometry(1.2,14,48,1),new T.ShaderMaterial({...flat,
    uniforms:{amount:{value:0}},
    vertexShader:'varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying float r;uniform float amount;void main(){gl_FragColor=vec4(0.,0.,0.,smoothstep(1.35,2.1,r)*amount);}'})),1000);
  blinkers.position.z=-2;blinkers.visible=false;
  let session=null,world,stops=null,current=-1,guided=true,phase=0,goal=null,skip=null,veil=0,clock=0,paused=false,boost=false,sign=null,until=0;
  const pressed=new Set(),head=vec(),move=vec(),anchor=vec(),place=vec(),turn=new T.Quaternion(),up=vec(0,1,0),gaze=new T.Euler(0,0,0,'YXZ');
  function write(lines,seconds){
    sign?.material.map.dispose();sign?.material.dispose();sign?.geometry.dispose();sign?.removeFromParent();sign=null;
    if(!lines)return;
    const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1024;c.height=96+lines.length*62;
    g.fillStyle='rgba(6,13,22,.82)';g.roundRect(0,0,c.width,c.height,28);g.fill();
    g.textAlign='center';g.textBaseline='middle';
    lines.forEach((s,i)=>{g.font=(i?'':'600 ')+(i?40:52)+'px system-ui,sans-serif';g.fillStyle=i?'#c9d6e6':'#fff';g.fillText(s,512,62+i*62+(i?8:0));});
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    sign=front(new T.Mesh(new T.PlaneGeometry(1.5,1.5*c.height/c.width),new T.MeshBasicMaterial({...flat,map})),1001);
    // Ahead of the visitor and a little below the eyes, then left standing.
    gaze.setFromQuaternion(eye.quaternion,'YXZ');
    sign.position.set(-Math.sin(gaze.y)*2.3,-.42,-Math.cos(gaze.y)*2.3).add(eye.position);sign.rotation.y=gaze.y;
    rig.add(sign);until=clock+seconds;
  }
  const explain=()=>guided?write([L('Guided tour','Guidad tur'),
      L('Look around freely · Trigger: next stop','Titta fritt · Avtryckare: nästa plats'),
      L('Left stick or B: fly yourself · A: pause','Vänster spak eller B: flyg själv · A: paus')],9):
    write([L('Free flight','Fri flygning'),
      L('Left stick: fly where you look (press: faster)','Vänster spak: flyg dit du tittar (tryck: fortare)'),
      L('Right stick: turn and height · B: guided tour','Höger spak: vrid och höjd · B: guidad tur')],9);
  // Put the visitor's head at a place, with an event in front of the face.
  function stand(p,yaw){
    gaze.setFromQuaternion(eye.quaternion,'YXZ');
    if(yaw!==undefined)rig.rotation.y=yaw-clamp(gaze.y,-.8,.8);
    head.copy(eye.position).applyQuaternion(turn.setFromAxisAngle(up,rig.rotation.y));
    anchor.copy(head).negate();
    rig.position.copy(p).add(anchor);
  }
  function arrive(t){
    stops??=tour(world);current=stopAt(stops,t);
    const s=stops[current];stand(spot(s,t,place),s.yaw);
  }
  function begin(s){
    session=s;scene.add(rig);eye.add(dark,blinkers);
    eye.position.setScalar(0);eye.quaternion.identity();
    guided=true;boost=false;current=-1;goal=skip=null;veil=1;phase=2;clock=0;pressed.clear();
    s.addEventListener('select',()=>{if(guided&&stops&&!goal){skip=stops[(current+1)%stops.length].start+.01;goal=true;phase=1;}});
  }
  function end(){
    session=null;write(null);blinkers.material.uniforms.amount.value=0;blinkers.visible=false;eye.remove(dark,blinkers);rig.removeFromParent();
    rig.position.setScalar(0);rig.rotation.set(0,0,0);rig.updateMatrixWorld(true);
  }
  function mode(value){
    guided=value;
    if(guided){current=-1;}
    explain();
  }
  function steer(dt){
    let moving=0;
    for(const src of session.inputSources??[]){
      const pad=src.gamepad;if(!pad?.axes?.length)continue;
      const x=pad.axes.at(-2),y=pad.axes.at(-1),left=src.handedness==='left';
      const hit=i=>{
        const id=src.handedness+i,on=pad.buttons?.[i]?.pressed,was=pressed.has(id);
        if(on)pressed.add(id);else pressed.delete(id);
        return on&&!was;
      };
      if(hit(4))actions.pause();
      if(hit(5))mode(!guided);
      if(left){
        const push=Math.hypot(x,y);
        if(hit(3))boost=!boost;
        if(guided&&push>.55)mode(false);
        if(!guided&&push>.15){
          move.set(x,0,y).multiplyScalar(((push-.15)/.85)/push*(boost?rush:cruise)*dt);
          rig.position.addScaledVector(move.applyQuaternion(eye.quaternion).applyQuaternion(rig.quaternion),1);
          moving=Math.min(1,push);
        }
      }else{
        // One step per flick, around the head and not around the floor.
        const flick=Math.abs(x)>.65&&Math.abs(x)>Math.abs(y),id='turn';
        if(flick&&!pressed.has(id)){
          pressed.add(id);
          head.copy(eye.position).applyQuaternion(rig.quaternion).add(rig.position);
          anchor.sub(rig.position);
          rig.rotation.y-=Math.sign(x)*snap;rig.updateMatrix();
          rig.position.copy(head).sub(place.copy(eye.position).applyQuaternion(rig.quaternion));
          // A step taken in the room still counts after the turn.
          anchor.add(rig.position);
        }else if(Math.abs(x)<.4)pressed.delete(id);
        if(!guided&&Math.abs(y)>.2&&!flick){
          rig.position.y-=(y-Math.sign(y)*.2)/.8*(boost?rush:cruise)*dt;moving=Math.max(moving,Math.abs(y));
        }
      }
    }
    if(!guided)rig.position.clampLength(0,1650);
    const u=blinkers.material.uniforms.amount;
    u.value+=((moving>.1?.9:0)-u.value)*(1-Math.exp(-9*dt));blinkers.visible=u.value>.01;
  }
  // Blink between stops: dark, move, light. phase 1 closes and 2 opens.
  function track(dt,t){
    clock+=dt;
    // A head pose arrives with the first frame. Settle after it.
    if(current<0&&guided&&!goal){goal=true;phase=veil>.99?1.5:1;}
    else if(guided&&stops&&!goal&&stopAt(stops,t)!==current){goal=true;phase=1;}
    if(phase===1){veil=Math.min(1,veil+dt/out);if(veil===1)phase=1.5;}
    else if(phase===1.5){
      veil=Math.min(1+hold/out,veil+dt/out);
      if(veil>=1+hold/out){
        // Jump in time only once it is dark.
        if(guided){if(skip!==null)actions.seek(t=skip);arrive(t);if(clock<2)explain();}
        goal=skip=null;phase=2;veil=1;}
    }else if(phase===2){veil=Math.max(0,veil-dt/into);if(!veil)phase=0;}
    steer(dt);
    if(guided&&!goal&&stops&&current>=0)rig.position.copy(spot(stops[current],t,place)).add(anchor);
    // The battle ends in the dark, as on a screen.
    const shade=Math.max(Math.min(1,veil),smoothstep(t,timeEnd-2.2,timeEnd-.1));
    dark.material.opacity=shade;dark.visible=shade>.002;
    if(sign){
      const left=until-clock;sign.material.opacity=clamp(Math.min(left*1.6,1),0,1);
      if(left<=0)write(null);
    }
    rig.updateMatrixWorld(true);
  }
  function battle(w){
    world=w;stops=null;current=-1;goal=skip=null;
    if(session){guided=true;veil=1;phase=2;}
  }
  return {begin,end,track,battle,get session(){return session;},
    stopsFor:tour,stop:()=>stops?.[current],
    state:()=>({guided,current,veil,stops:stops?.length??0,rig:rig.position.toArray(),yaw:rig.rotation.y,sign:!!sign,boost})};
}

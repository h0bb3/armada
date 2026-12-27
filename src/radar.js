import {classes,clamp,smoothstep,TAU,vec} from './world.js';
import {insignia} from './insignia.js';
import {shipLabel} from './roster.js';

// Look down the Y axis. +X points right and +Z down. Keep distances isotropic
// and use the exact same CSS pixel coordinates for painting and picking.
export function radarFrame(ships,fields,t,eye,followed,width,height){
  // Include the formation during warp-in. Ease out a lost ship's influence
  // on the bounds in battle time, so seeking needs no earlier frames.
  let left=-65,right=65,top=-65,bottom=65;
  function fit({x,z},weight=1){
    left=Math.min(left,x*weight);right=Math.max(right,x*weight);
    top=Math.min(top,z*weight);bottom=Math.max(bottom,z*weight);
  }
  for(const u of ships){
    const age=t-Math.min(u.die,u.depart);
    fit(u.pos,u===followed?1:1-smoothstep(age,0,4));
  }
  for(const field of fields)fit(field.p);
  fit(eye.position);
  const scale=Math.max(.01,Math.min((width-28)/(right-left),(height-28)/(bottom-top)));
  const ox=(width-(left+right)*scale)/2,oy=(height-(top+bottom)*scale)/2;
  const point=p=>({x:ox+p.x*scale,y:oy+p.z*scale});
  const direction=vec();
  const angle=()=>Math.atan2(direction.z,direction.x);
  const contacts=[];
  for(const u of ships){
    if(t<u.arrive||t>=u.depart)continue;
    direction.set(1,0,0).applyQuaternion(u.rot);
    contacts.push({...point(u.pos),u,angle:angle(),lost:t>=u.die});
  }
  direction.set(0,0,-1).applyQuaternion(eye.quaternion);
  const camera={...point(eye.position),angle:angle(),half:Math.atan(eye.aspect*Math.tan(eye.fov*Math.PI/360))};
  const holes=fields.map(f=>({...point(f.p),age:t-f.t}));
  const size=width<210?.81:1;
  separate(contacts,camera,holes,size,width,height);
  return {width,height,ox,oy,scale,contacts,camera,holes,followed,size};
}

// Ships at different altitudes can project to the same pixel. Nudge only
// their symbols apart, keeping the camera and black holes fixed.
function separate(contacts,camera,holes,size,width,height){
  const live=contacts.filter(c=>!c.lost);
  function push(a,b,gap,fixed){
    let dx=a.x-b.x,dy=a.y-b.y;
    if(dx*dx+dy*dy>=gap*gap)return;
    if(!dx&&!dy)dx=.01;
    const excess=(gap/Math.hypot(dx,dy)-1)*(fixed?1:.5);
    dx*=excess;dy*=excess;
    a.x+=dx;a.y+=dy;
    if(!fixed){b.x-=dx;b.y-=dy;}
  }
  for(let pass=0;pass<4;pass++){
    for(let i=0;i<live.length;i++){
      const a=live[i],r=(3.8+a.u.rank)*size;
      for(let j=0;j<i;j++)push(a,live[j],r+(3.8+live[j].u.rank)*size,false);
    }
    for(const a of live){
      const r=(3.8+a.u.rank)*size;
      push(a,camera,r+4,true);
      for(const hole of holes)push(a,hole,r+7,true);
      a.x=clamp(a.x,11,width-11);a.y=clamp(a.y,11,height-11);
    }
  }
}

export function pickShip(contacts,x,y,radius){
  let nearest=null,distance=radius**2,wreck=Infinity;
  for(const c of contacts){
    const d=(c.x-x)**2+(c.y-y)**2;
    if(c.lost)wreck=Math.min(wreck,d);
    else if(d<=distance){nearest=c.u;distance=d;}
  }
  // Don't snap a tap on a wreck to a ship in the surrounding empty space.
  return wreck<=4**2&&distance>4**2?null:nearest;
}

const hulls=[
  '',
  'M5 0 -4 3 -2 0 -4 -3Z',
  'M6 0 -2 3.5 -5 3.5 -3 0 -5 -3.5 -2 -3.5Z',
  'M8 0 2 3 -1 5 -7 5 -5 0 -7 -5 -1 -5 2 -3Z',
  'M10 0 5 3 2 3 -1 6 -9 6 -7 2 -7 -2 -9 -6 -1 -6 2 -3 5 -3Z'
];

function paint(ctx,frame,paths,hover){
  const {width,height,ox,oy,scale,contacts,camera,holes,followed}=frame;
  ctx.clearRect(0,0,width,height);
  const ring=(x,y,r)=>{
    ctx.beginPath();ctx.arc(x,y,r,0,TAU);
  };
  // Grid lines a kilometre apart, fixed in world space.
  const km=100*scale;
  ctx.lineWidth=1;ctx.strokeStyle='#bbdfff20';ctx.beginPath();
  for(let x=ox%km;x<width;x+=km){ctx.moveTo(x,0);ctx.lineTo(x,height);}
  for(let y=oy%km;y<height;y+=km){ctx.moveTo(0,y);ctx.lineTo(width,y);}
  ctx.stroke();
  ctx.save();
  ctx.translate(camera.x,camera.y);ctx.rotate(camera.angle);
  const range=Math.min(width,height)*.46,beam=ctx.createRadialGradient(0,0,0,0,0,range);
  beam.addColorStop(0,'#e3f7ff80');beam.addColorStop(1,'#b1daff00');
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,range,-camera.half,camera.half);ctx.closePath();
  ctx.fillStyle=beam;ctx.fill();ctx.strokeStyle=beam;ctx.stroke();
  ctx.restore();
  for(const c of contacts)if(c.lost){
    const {x,y}=c;
    ctx.strokeStyle=c.u.f.light+'88';
    ctx.beginPath();ctx.moveTo(x-2.5,y-2.5);ctx.lineTo(x+2.5,y+2.5);
    ctx.moveTo(x-2.5,y+2.5);ctx.lineTo(x+2.5,y-2.5);ctx.stroke();
  }
  for(const {x,y,age} of holes){
    const phase=age%1;
    ring(x,y,7+7*phase);ctx.strokeStyle='rgba(212,168,255,'+(1-phase)+')';ctx.stroke();
    ring(x,y,5);ctx.fillStyle='#030310';ctx.fill();
    ctx.strokeStyle='#d1adff';ctx.lineWidth=2;ctx.stroke();
  }
  ctx.lineJoin='round';
  for(const c of contacts)if(!c.lost){
    const {u,x,y,angle}=c;
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.scale(frame.size,frame.size);
    ctx.strokeStyle='#030a19';ctx.lineWidth=2;
    ctx.stroke(paths[u.rank]);ctx.fillStyle=u.f.light;ctx.fill(paths[u.rank]);
    if(u.rank===4){ctx.fillStyle='#061127';ctx.fillRect(-7,-1,8,2);}
    ctx.restore();
  }
  ring(camera.x,camera.y,3.3);
  ctx.strokeStyle='#020b18';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='white';ctx.fill();
  for(const {u,x,y} of contacts){
    if(u===followed){
      ctx.beginPath();
      for(const i of [-1,1])for(const j of [-1,1]){
        ctx.moveTo(x+i*5,y+j*10);ctx.lineTo(x+i*10,y+j*10);ctx.lineTo(x+i*10,y+j*5);
      }
      ctx.strokeStyle='#030a19';ctx.lineWidth=3.5;ctx.stroke();
      ctx.strokeStyle='white';ctx.lineWidth=1.6;ctx.stroke();
    }
    if(u===hover){ring(x,y,8.5);ctx.lineWidth=1;ctx.strokeStyle='#fff';ctx.stroke();}
  }
}

export function radar(panel,follow){
  const canvas=panel.querySelector('canvas'),keys=panel.querySelector('.radarKey'),label=panel.querySelector('.radarLabel');
  const paths=hulls.map(d=>new Path2D(d)),ctx=canvas.getContext('2d');
  let frame,fleet,hover=null,pointer=null,held=null,width,height;
  function highlight(u){
    if(u===hover)return;
    hover=u;
    keys.hidden=!!u;label.hidden=!u;
    canvas.style.cursor=u?'pointer':'';
    if(u){
      label.style.color=u.f.light;
      label.textContent=u.f.name+' · '+shipLabel(u)+(u.rank===4?' · '+classes[4]:'');
    }
  }
  function underPointer(){
    if(!pointer||!frame)return null;
    const {x,y,radius}=pointer,{width,height,camera,holes,contacts}=frame;
    if(x<0||y<0||x>=width||y>=height)return null;
    const near=c=>Math.hypot(x-c.x,y-c.y)<6;
    if(near(camera)||holes.some(near))return null;
    return pickShip(contacts,x,y,radius);
  }
  function point(e){
    const box=canvas.getBoundingClientRect();
    pointer={x:e.clientX-box.left,y:e.clientY-box.top,radius:e.pointerType==='touch'?16:10};
    highlight(underPointer());
  }
  // Hold a moving target through a tap. Slide to preview a neighbour on
  // touch screens, where the finger can cover several nearby hulls.
  // Without this Chrome can swallow the next button click after a drag.
  canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
  canvas.onpointerdown=e=>{
    if(e.button||!e.isPrimary)return;
    canvas.setPointerCapture(e.pointerId);
    held=e.pointerId;point(e);
  };
  canvas.onpointermove=e=>{if(e.isPrimary)point(e);};
  function clear(){pointer=held=null;highlight(null);}
  canvas.onpointerleave=canvas.onpointercancel=clear;
  canvas.onpointerup=e=>{
    if(held!==e.pointerId||e.button)return;
    const u=hover;
    held=null;
    if(e.pointerType!=='mouse')clear();
    if(u&&frame.contacts.some(c=>c.u===u&&!c.lost))follow(u);
  };
  function show(visible){
    if(panel.hidden===!visible)return;
    panel.hidden=!visible;
    if(!visible){clear();frame=fleet=null;}
  }
  new ResizeObserver(()=>{width=canvas.clientWidth;height=canvas.clientHeight;}).observe(canvas);
  function update(w,t,fields,eye,followed){
    if(panel.hidden)return;
    if(fleet!==w.fleets){
      clear();fleet=w.fleets;
      for(const f of fleet){
        const el=keys.children[f.side];
        el.innerHTML=insignia(f);el.style.color=f.light;
      }
    }
    if(!width||!height){width=canvas.clientWidth;height=canvas.clientHeight;}
    const pixel=Math.min(devicePixelRatio,2);
    if(canvas.width!==Math.round(width*pixel)||canvas.height!==Math.round(height*pixel)){
      canvas.width=Math.round(width*pixel);canvas.height=Math.round(height*pixel);
      ctx.setTransform(pixel,0,0,pixel,0,0);
    }
    frame=radarFrame(w.ships,fields,t,eye,followed,width,height);
    if(held===null)highlight(underPointer());
    paint(ctx,frame,paths,hover);
  }
  return {show,update,get frame(){return frame;}};
}

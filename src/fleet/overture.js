import * as T from 'three';
import {vec,course,stepWorld,smoothstep} from '../world.js';
import {noiseMap} from '../sky.js';
import {firmament,lightOf} from './heavens.js';
import {metalAtlas} from '../armour.js';
import {plating,mirror} from '../realism.js';
import {viewBounds} from '../instances.js';
import {armada} from '../ships.js';
import {effects} from '../effects.js';
import {cinema} from '../cinema.js';
import {prepareFire} from '../fireControl.js';
import {drawn} from './combat.js';
import {enemyFleet} from './cards.js';
import {stage} from './stage.js';
import {nameplate} from './nameplate.js';

// The scene of the title (title.js): the name of the game stands before a star
// that rises over a planet, and the player's own ships jump in beneath it.
// It draws the engine's own ships and jumps, but there is no battle.

// One turn of it, in seconds. The ships have left when it ends and the camera is
// back where it began, so the next one follows without a cut.
export const turn=52;
const leaving=turn-9;
// The picture that is shown until this one is there (tools/title_still.py) has
// one of these shapes and covers the screen. So does this: it is the same picture
// cut in the same way (cutAt here, object-position in fleet.css).
export const frames={tall:{aspect:.45,fov:52,at:[-1010,62,-46],to:[-930,96,54],look:[300,-34,0]},wide:{aspect:1.6,fov:31,at:[-1130,34,-70],to:[-1020,84,40],look:[300,52,0]}};
export const cutAt=.35;
const sky={seed:'shallows2',spot:6,set:{halo:.2,star:[1,.77,.5],sun:[1,.1,.02],near:{at:[1,-.62,.1],size:.5,phase:.1,ring:0,lean:.5,nod:.3},other:{at:[.1,.2,-1],size:.2}}};
// Where they come to stand and when, the largest first. The first is the flagship. A jump begins .72 s before
// it ends, so none may end sooner than that: the ship would stand there at once when the turn begins again.
const berths={
  tall:[[.75,[-425,-28,14]],[1.7,[-250,30,-128]],[2.9,[-230,-22,118]],[3.7,[-20,34,74]],[4.3,[100,36,-104]],[4.9,[-90,-8,-70]],[5.7,[-470,26,-92]],[6.5,[90,56,-36]]],
  wide:[[.75,[-405,-42,176]],[1.7,[-420,6,-250]],[2.9,[-250,-14,-190]],[3.7,[-40,118,330]],[4.3,[-470,74,-150]],[4.9,[-160,-6,-20]],[5.7,[-420,66,300]],[6.5,[60,70,-330]]]
};
// The way from there for a flagship that would lie behind the buttons: farther off, and higher.
const aside={tall:[195,50,42],wide:[115,82,14]};

// menu: where the buttons are on the screen, {left,right,top}.
export function overture(canvas,{small=true,width,height,ratio=1,menu=null}={}){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl)throw Error('no WebGL 2');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false});renderer.info.autoReset=false;
  // Asking for its errors waits for every shader.
  renderer.debug.checkShaderErrors=false;
  const scene=new T.Scene(),eye=new T.PerspectiveCamera(49,1,.5,9000);
  const post=cinema(renderer,true),noise=noiseMap(),bounds=viewBounds(),dome=firmament(renderer,noise,{small});
  let w,heaven,ships,fx,name,high=2,scale=1;
  const frame=()=>frames[width/height<=.95?'tall':'wide'];
  function resize(a=width,b=height,r=ratio,m=menu){
    width=a;height=b;ratio=r;menu=m;
    const base=Math.min(ratio,small?1.5:1.55,Math.sqrt((small?1.22e6:3.74e6)/(width*height)))*scale,f=frame();
    // As object-fit: cover and object-position: 50% 35%.
    const full=Math.max(width,height*f.aspect),tall=full/f.aspect;
    eye.fov=f.fov;eye.aspect=f.aspect;eye.setViewOffset(full,tall,(full-width)/2,(tall-height)*cutAt,width,height);
    high=Math.round(height*base);post.resize(Math.round(width*base),high,!small);
    if(w)berth(f);
    heaven?.turn(f===frames.wide);
  }
  function berth(f){
    const kind=f===frames.tall?'tall':'wide',list=berths[kind];
    w.fleets[0].ships.forEach((u,i)=>{
      const [t,to]=list[i]??[7+i*.4,[120+i*40,70+i*9,(i%2?-1:1)*(90+i*16)]];
      u.arrive=t;u.depart=leaving+(i?i*.55:4.6);moor(u,to);
      if(i||!menu)return;
      // As near as the buttons let it, for the whole turn.
      let best=Infinity,at=to;
      for(let k=0;k<=2&&best>0;k+=.1){const p=to.map((v,j)=>v+aside[kind][j]*k);moor(u,p);const hid=behind(u,f);if(hid<best-1){best=hid;at=p;}}
      moor(u,at);
    });
    // The fighters go with them, one after the other.
    w.fleets[0].wings.forEach((u,i)=>u.depart=leaving+1+i%24*.13);
  }
  // In the middle of its stay it is at p.
  function moor(u,p){u.origin.set(...p);course(u,(u.arrive+leaving)/2,spot);u.origin.add(look.set(...p).sub(spot));}
  // How far it reaches in behind the buttons at the most, in pixels.
  function behind(u,f){
    const box=u.model.geo.boundingBox??(u.model.geo.computeBoundingBox(),u.model.geo.boundingBox);let most=0;
    for(let i=0;i<=24;i++){
      const t=u.arrive+(leaving-u.arrive)*i/24;watch(t,f);course(u,t);
      let left=Infinity,right=-Infinity,low=-Infinity;
      for(let c=0;c<8;c++){
        look.set(box[c&1?'max':'min'].x,box[c&2?'max':'min'].y,box[c&4?'max':'min'].z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos).project(eye);
        const x=(look.x+1)/2*width,y=(1-look.y)/2*height;left=Math.min(left,x);right=Math.max(right,x);low=Math.max(low,y);
      }
      most=Math.max(most,Math.min(low-menu.top+10,right-menu.left+10,menu.right+10-left));
    }
    return most;
  }
  const look=vec(),spot=vec();
  function watch(t,f){
    eye.position.set(...f.at).lerp(look.set(...f.to),.5-.5*Math.cos(t/turn*Math.PI*2));eye.up.set(0,1,0);eye.lookAt(look.set(...f.look));eye.updateWorldMatrix(true,false);
  }
  const pause=()=>new Promise(r=>setTimeout(r,0));
  // The sky, the name and the ships. The picture before it shows the first two, so nothing is seen of it
  // before all are there. Shaders are asked for as soon as they are known: they are made beside this thread.
  async function load(fleet){
    await dome.warm(sky,pause);
    heaven=dome.create(scene,sky,mirror,frame()===frames.wide);
    name=nameplate({noise,sun:heaven.h.sun,star:heaven.h.star,air:heaven.h.worlds[0].air});name.group.position.set(260,150,0);scene.add(name.group);
    renderer.compile(scene,eye);await pause();
    const foe={...enemyFleet(27,8,{kind:'boss',pic:3}),sky},units=drawn(fleet,foe).filter(u=>!u.side);
    w=stage({units,fleets:[fleet,foe],events:[],marks:[],welds:[],winner:0,t:140},'5-title');await pause();
    w.sun=heaven.h.sun;w.light={...lightOf(heaven.h),around:heaven.around.texture};
    // The star stands behind them, so the sky has to light the side that is seen.
    w.light.ambient.multiplyScalar(2.4);w.light.bounce.multiplyScalar(1.8);
    ships=armada(scene,w,renderer,noise,metalAtlas(),bounds,{...plating(renderer,noise,small),small});await pause();
    fx=effects(scene,w,noise,small,bounds,true);prepareFire(w,0);renderer.compile(scene,eye);await pause();resize();
  }
  function draw(time){
    const t=time%turn;watch(t,frame());bounds.update(eye,high);
    renderer.info.reset();heaven.update(time);stepWorld(w,t);prepareFire(w,t);
    const flashes=fx.update(t,eye,high,small,false);ships.update(t,false,flashes,eye,high,small);
    const {uniforms:u}=name,[flash]=flashes;u.flash.value.copy(flash.p);u.power.value=flash.power*.004;
    u.glint.value=-1.2+2.4*smoothstep((time%9)/9,.1,.4);name.aim(eye);
    post.render(scene,eye,heaven.h.sun,1,[],flashes,t,fx.shockwave,ships.cloaks,w.fleets.map(f=>f.color));
  }
  return {load,draw,resize,rescale(s){scale=s;resize();},get scale(){return scale;}};
}

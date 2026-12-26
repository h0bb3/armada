import * as T from 'three';
import {vec} from '../world.js';
import {noiseMap} from '../sky.js';
import {firmament} from './heavens.js';

// The sky behind the fleet screen and the map: the one that the next battle is
// fought under, seen as from behind the player's line there. It moves so slowly
// that a few pictures a second are enough, and it only draws what is looked at.
// [pixels for each point of the page, seconds between the pictures]
const grades=[[1.25,.05],[.9,.066],[.7,.1]],most=560000;
export function backdrop(canvas,{still=false,seen=()=>true,onlost=()=>{}}={}){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false});
  if(!gl)throw Error('No WebGL 2 for the sky.');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false});renderer.debug.checkShaderErrors=false;renderer.autoClear=false;
  const dome=firmament(renderer,noiseMap(),{small:true,globe:1024,screen:true,calm:1.05}),scene=new T.Scene(),eye=new T.PerspectiveCamera(62,1,.1,10);
  let sky=null,shown='',wanted=null,busy=false,gone=false,t=0,prev=0,last=0,grade=0,gap=0,count=0,light=0,width=0,height=0;
  const rest=()=>new Promise(ok=>setTimeout(ok,30)),wide=()=>innerWidth>innerHeight;
  const nameOf=s=>[s.seed,s.spot,s.lap,wide()].join();
  function size(){
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,k=Math.min(grades[grade][0],devicePixelRatio,Math.sqrt(most/(w*h)));
    const W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k));
    if(W!==width||H!==height){renderer.setPixelRatio(1);renderer.setSize(width=W,height=H,false);}
    eye.aspect=w/h;eye.fov=wide()?46:62;eye.updateProjectionMatrix();
    eye.lookAt(wide()?vec(600,-280,0):vec(425,-645,0));
  }
  function draw(){size();sky.update(t);sky.uniforms.veil.value=still?1:light*light*(3-2*light);renderer.render(scene,eye);}
  async function change(){
    if(busy||gone||!wanted||nameOf(wanted)===shown)return;
    busy=true;
    try{
      while(!gone&&nameOf(wanted)!==shown){
        const s=wanted,name=nameOf(s);
        while(sky&&light>0&&!still&&seen()&&!document.hidden)await rest();
        await dome.warm(s,rest);if(gone)return;
        if(nameOf(wanted)!==name)continue;
        sky?.dispose();sky=null;light=0;
        const next=dome.create(scene,s,null,wide());
        await renderer.compileAsync(scene,eye);if(gone)return;
        sky=next;shown=name;t=0;draw();canvas.classList.add('on');
      }
    }catch(e){console.error(e);}
    busy=false;
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(gone)return;gone=true;canvas.classList.remove('on');removeEventListener('resize',turned);sky?.dispose();dome.free();sky=null;renderer.dispose();onlost();});
  const turned=()=>{if(gone)return;if(sky)draw();change();};
  addEventListener('resize',turned);
  function tick(now){
    if(gone)return;
    requestAnimationFrame(tick);
    const dt=Math.min(.25,(now-prev)/1000);prev=now;
    if(!sky||!seen()){gap=count=0;return;}
    const on=nameOf(wanted)===shown;light=Math.min(1,Math.max(0,light+(on?dt/.9:-dt/.25)));
    t+=dt;last+=dt;
    // A page that lags gets a coarser sky.
    if(dt<.12&&++count){gap+=dt;if(count>=120){if(gap/count>.03&&grade<grades.length-1)grade++;gap=count=0;}}
    if(last<grades[grade][1]-.004)return;last=0;
    draw();
  }
  if(!still)requestAnimationFrame(tick);
  return {set(s){if(!s)return;wanted=s;change();},get shown(){return shown;},get sky(){return sky;},get grade(){return grade;},set time(v){t=v;light=1;if(sky)draw();}};
}

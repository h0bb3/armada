import * as T from 'three';
import {vec,random} from '../world.js';
import {noiseMap} from '../sky.js';
import {shadowAtlas,hullMaterial} from '../armour.js';
import {plating,mirror,shade,makes,seams,muted,filmed} from '../realism.js';
import {lightFor} from './heavens.js';
import {bowed,pack} from '../strain.js';
import {rend,between,tearable,wear,scraps,scrapMaterial} from '../rend.js';
import {cards,dents} from './cards.js';
import {idle,rest,most} from './idle.js';

// Draws the ships of the interface: the same hulls, plating and shader as in a
// battle, on one hidden canvas. All ships that can be seen are drawn next to
// each other there in one go and then copied to their places. Two places that
// show the same ship at the same size share one drawing.
const {sin,cos,abs,sign,max,min,ceil,PI}=Math;
const wide=2048,space=2,steps=16;

// The light of the battle to come (lightOf), as the ship sees it. A ship is shown
// from its lit side in the detail view, and so it is here: the star is behind the
// one who looks. From the other side the decks only mirror it and lose their
// colour. The enemy is seen from the bow and lies as in the battle, own ships
// from the stern, which is half a turn.
const turned=[v=>v.set(-v.x,v.y,-v.z),v=>v];
// As in ships.js, for a star in the middle of where systems.js puts them.
const keys=turned.map(to=>to(vec(.54,.99,-.29).normalize()));
function swap(source,from,to){
  if(!source.includes(from))throw Error('Hull shader has changed');
  return source.replace(from,()=>to);
}
// The light round an engine, and the cold gas of a thruster, which is white
// and has a power below zero. It adds to what lies behind, also on the page.
const flame=()=>new T.ShaderMaterial({uniforms:{hue:{value:new T.Color()},size:{value:1}},transparent:true,depthWrite:false,
  blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,
  vertexShader:'attribute float wide,power;uniform float size;varying float heat;void main(){heat=power;gl_Position=power==0.?vec4(0.,0.,2.,1.):projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=wide*size*(power>0.?.8+.2*power:1.)/gl_Position.w;}',
  fragmentShader:'uniform vec3 hue;varying float heat;void main(){float r=min(1.,length(gl_PointCoord-.5)*2.),a=pow(1.-r,2.6);gl_FragColor=heat<0.?vec4(vec3(.72,.84,1.)*pow(1.-r,1.7)*-heat*.95,pow(1.-r,1.7)*-heat*.4):vec4(hue*a*.8+vec3(.5)*pow(1.-r,7.),a*.25)*heat;}'});

export function dock(root,{still=false,worker=null,sky=null,onlost=()=>{}}={}){
  // What lies on top comes first, then the cards, which one is asked to tap,
  // then the board.
  const turnOf=el=>el.closest('[inert]')?4:el.closest('#result,#sheet,#jump,#map')?0:el.closest('.card,.ghost')?1:+el.dataset.side?3:2;
  // The shape comes from the worker. In a sandboxed frame there is none, and
  // then the page builds it. The worker may have the next hull ready while the
  // graphics card still has this one.
  const calls=new Map(),asked=new Map();let nr=0;
  function alone(){worker?.terminate();worker=null;for(const ok of calls.values())ok(null);calls.clear();}
  if(worker){worker.onmessage=({data:{id,hull}})=>{calls.get(id)?.(hull);calls.delete(id);};worker.onerror=alone;}
  const nameOf=d=>[d.kind,d.side,d.family,d.light,d.load??0].join();
  function lay(d){
    const name=nameOf(d);if(asked.has(name))return asked.get(name);
    const order={kind:d.kind,side:+d.side,family:+d.family,light:d.light,load:+(d.load??0)};
    const hull=new Promise(ok=>{if(!worker)return ok(null);calls.set(++nr,ok);try{worker.postMessage({id:nr,...order});}catch{alone();}})
      .then(h=>h||import('./yard.js').then(m=>m.lay(order)));
    hull.catch(()=>asked.delete(name));
    asked.set(name,hull);return hull;
  }
  // It starts on the first two while the graphics are made ready.
  const first=[...root.querySelectorAll('.vessel')].sort((a,b)=>turnOf(a)-turnOf(b)).map(el=>el.dataset);
  for(const d of first.filter((d,i)=>first.findIndex(e=>nameOf(e)===nameOf(d))===i).slice(0,2))lay(d).catch(()=>{});
  const canvas=document.createElement('canvas');
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  // Asking for the log of a shader makes the page wait for the graphics card,
  // for up to half a second. A shader that fails draws nothing (fleet_check.py).
  renderer.debug.checkShaderErrors=false;
  renderer.autoClear=false;renderer.setClearColor(0,0);
  const noise=noiseMap(),plates=plating(renderer,noise,true);
  const common={bends:{value:null},pieces:{value:null},key:{value:keys[0]},burstA:{value:vec()},burstB:{value:vec()},wattA:{value:0},wattB:{value:0},
    starColor:{value:null},nebula:{value:null},planetLight:{value:null},planetDir:{value:null},planetLimb:{value:.9},reflections:{value:true},screenOutput:{value:true},
    atlas:{value:noise},randomMap:{value:noise},relief:{value:plates.relief},stock:{value:plates.stock},around:{value:null}};
  let day=null,dayOf='';
  function shine(){
    const wide=innerWidth>innerHeight,name=[sky?.seed,sky?.spot,sky?.lap,wide].join();if(name===dayOf)return false;
    day?.dispose();day=lightFor(renderer,noise,sky,wide,mirror,turned);dayOf=name;
    common.starColor.value=day.starColor;common.nebula.value=day.ambient;common.planetLight.value=day.bounce;common.planetLimb.value=day.limb;
    return true;
  }
  // Which way it falls on a ship of either side.
  function face(side){common.key.value=keys[side];common.planetDir.value=day.views[side].planet;common.around.value=day.views[side].around.texture;}
  shine();face(0);
  const litter=scrapMaterial({key:common.key,screenOutput:common.screenOutput,film:filmed});
  const scene=new T.Scene(),fire=flame(),eye=new T.PerspectiveCamera(),hulls=new Map(),ships=new Map(),frames=new Map();
  scene.matrixWorldAutoUpdate=false;

  // ---- building -------------------------------------------------------------
  async function build(kind,side,family,light,load){
    const {position,normal,color,nozzle,zone,tear,skin,edges,low,high,engines,mounts,jets,length}=await lay({kind,side,family,light,load});
    asked.delete(nameOf({kind,side,family,light,load}));
    const rank=cards[kind].rank??0,tint=muted(new T.Color(light)),geo=new T.BufferGeometry();let shadow=null,open=null;
    geo.setAttribute('position',new T.BufferAttribute(position,3));geo.setAttribute('normal',new T.BufferAttribute(normal,3,true));
    geo.setAttribute('color',new T.BufferAttribute(color,3));geo.setAttribute('nozzle',new T.BufferAttribute(nozzle,2));
    geo.setAttribute('zone',new T.BufferAttribute(zone,1));geo.setAttribute('tear',new T.BufferAttribute(tear,4));
    geo.setDrawRange(0,skin);
    if(rank){
      open=shade(renderer,{geo,solids:[{box:new T.Box3(vec(...low),vec(...high)),end:skin}]},true);
      // shadowAtlas turns the light to where a ship of the first fleet heads.
      shadow=shadowAtlas(renderer,geo,min(rank,3),{side:0},keys[side].clone().applyAxisAngle(vec(0,1,0),.3));
    }
    const mat=hullMaterial(common,shadow,false,tint,family===2,{make:makes[family],seam:seams[family],shade:open});
    // A thin edge in the colour of the fleet keeps the dark side of a small ship
    // apart from the dark behind it. The rest is what a battle does to the light.
    mat.fragmentShader=swap(mat.fragmentShader,'color=pow(color/(1.+color),vec3(.455));',`{
      color+=sideColor*pow(1.-clamp(dot(v,normalize(vNormal)),0.,1.),3.)*(1.-lamp)*(gem?.04:.14)*(1.-.85*sooted);
      color=filmed(color);}`).replace('void main(){',filmed+'void main(){');
    // The guns turn on the deck. The plating and the baked shade stay theirs.
    mat.vertexShader=swap(swap(mat.vertexShader,'void main(){','uniform vec3 pivots[6];uniform float guns;\nvoid main(){'),'vec3 p=position,n=normal;',
      `vec3 p=position,n=normal;
      if(tear.x>.5&&guns!=0.){vec3 pivot=pivots[int(tear.x)-1];float c=cos(guns),s=sin(guns);mat3 swing=mat3(c,0.,-s,0.,1.,0.,s,0.,c);p=pivot+swing*(p-pivot);n=swing*n;}`);
    mat.uniforms.guns={value:0};mat.uniforms.pivots={value:Array.from({length:6},(_,i)=>vec(...mounts[i]??[0,0,0]))};
    // Wings as well, which are never hurt: all ships share one program.
    tearable(mat);
    const hue=family===2?tint.clone():new T.Color(...(tint.r>tint.b?[1,.42,.13]:[.2,.55,1]));
    const rims=[];for(let i=0;i<edges.length;i+=11)rims.push({a:vec(...edges.subarray(i,i+3)),b:vec(...edges.subarray(i+3,i+6)),id:edges[i+6],bit:edges[i+7],normal:vec(...edges.subarray(i+8,i+11))});
    return {geo,mat,shadow,open,length,jets,rank,family,skin,edges:rims,wing:!rank,flames:engines.map(e=>({at:vec(e.x-.004,e.y,e.z),size:e.size})),hue};
  }
  // One ship in a given state. Only what bends it is its own.
  function ship(d){
    const name=nameOf(d),id=idOf(d);
    if(ships.has(id))return ships.get(id);
    const h=hulls.get(name);
    const n=h.wing?3:1,geo=new T.BufferGeometry(),own=(size,...v)=>new T.InstancedBufferAttribute(new Float32Array(Array.from({length:n},()=>v).flat()),size);
    for(const [k,a] of Object.entries(h.geo.attributes))geo.setAttribute(k,a);
    const load=stateOf(d);load.refit=+(d.refit??0);
    geo.setDrawRange(0,load.rend?Infinity:h.skin);
    for(const [k,size,...v] of [['wreck',1,0],['state',4,pack(load),0,0,-1],['hitA',4,0,0,0,-1],['hitB',4,0,0,0,-1],['cavity',4,0,0,0,0]])geo.setAttribute(k,own(size,...v));
    const mesh=new T.InstancedMesh(geo,h.mat,n);mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
    // A wing is a leader and one on each side of it.
    const places=h.wing?[vec(.42,.06,0),vec(-.38,-.03,-.86),vec(-.38,-.03,.86)]:[vec()];
    places.forEach((p,i)=>mesh.setMatrixAt(i,new T.Matrix4().makeScale(h.length,h.length,h.length).setPosition(p.clone().multiplyScalar(h.length))));
    // Some of its corners, to see how much room it takes.
    const at=h.geo.attributes.position,step=max(1,Math.floor(at.count/900)),corners=[];
    for(let i=0;i<at.count;i+=step)for(const p of places)corners.push(seat(load,vec().fromBufferAttribute(at,i),h.geo.attributes.zone.getX(i)%32,vec()).add(p));
    const lit=[];for(const p of places)for(const e of h.flames)lit.push({at:seat(load,e.at,zoneOf(load,e.at),vec()).add(p).multiplyScalar(h.length),from:e.at,place:p,size:e.size});
    // Three clouds of gas before each thruster, the last the widest. The frame
    // takes no notice of them.
    const lamps=lit.length;
    if(d.hurt<3)for(const j of h.jets)[.012,.036,.07].forEach((far,i)=>lit.push({at:vec(),from:vec(j.x+j.dx*far,j.y+j.dy*far,j.z+j.dz*far),place:places[0],zone:zoneOf(load,j),size:[.055,.075,.095][i],jet:j,fade:[1,.7,.4][i]}));
    for(const e of lit.slice(lamps))seat(load,e.from,e.zone,e.at).multiplyScalar(h.length);
    const glow=new T.Points(new T.BufferGeometry().setFromPoints(lit.map(e=>e.at)),fire);
    glow.geometry.setAttribute('wide',new T.Float32BufferAttribute(lit.map(e=>e.size*h.length*(e.jet?1:(h.wing?3:4)*(d.hurt>2?.5:1))),1));
    glow.geometry.setAttribute('power',new T.Float32BufferAttribute(lit.map(e=>e.jet?0:1),1));
    glow.frustumCulled=false;mesh.add(glow);
    let bits=null;const geom=load.rend&&scraps(load.rend,h.edges,(p,out)=>bowed(load,p.x,p.y,p.z,out));
    if(geom){bits=new T.Mesh(geom,litter);bits.frustumCulled=false;bits.scale.setScalar(h.length);mesh.add(bits);bits.updateMatrixWorld();}
    const state=geo.attributes.state,s={bits,rank:h.rank,skin:h.skin,id,name,mesh,glow,corners,lit,lamps,places,mat:h.mat,load,state,hue:h.hue,length:h.length,wing:h.wing};
    ships.set(id,s);return s;
  }
  // How a ship is broken. Seen from the page it is a word on its place there.
  function stateOf(d,grade=+d.hurt){
    const rank=cards[d.kind].rank??0,nr=+(d.nr??0),dent=((dents[d.kind]??0)+nr*5)%16,k=rank&&grade?rend({rank,family:+d.family,grade,nr,dent}):null;
    return {strain:k?.strain??0,dent,rend:k};
  }
  const zoneOf=(load,p)=>load.rend?load.rend.zone(p.x,p.y,p.z):0;
  const seat=(load,p,zone,out)=>{bowed(load,p.x,p.y,p.z,out);return load.rend?load.rend.place(out,zone,out):out;};
  // How bent it is just now, with the light of its engines in the right place.
  function strain(s,load){
    const at=s.glow.geometry.attributes.position,p=vec();
    s.state.setX(0,pack(load));s.state.needsUpdate=true;
    s.lit.forEach((e,i)=>{seat(load,e.from,e.zone??zoneOf(load,e.from),p).add(e.place).multiplyScalar(s.length);at.setXYZ(i,p.x,p.y,p.z);});at.needsUpdate=true;
  }
  // ---- seeing ---------------------------------------------------------------
  // The camera stands where it stands. Own ships are seen from behind and the
  // enemy's from the front, both a little from the side, so that they have
  // depth. A card shows three quarters of its ship. How the ship itself lies
  // turns the camera the other way round it, since the baked light is its own.
  const tilt=new T.Quaternion(),lean=new T.Euler(0,0,0,'YXZ');
  function look(s,d,move,spin=0){
    const card=d.view==='card',a=card?2.05+spin:(+d.side?0:PI)+.1,e=card?.36:.72;
    tilt.setFromEuler(lean.set(move.roll,move.yaw,move.pitch)).invert();
    eye.position.set(cos(a)*cos(e),sin(e),sin(a)*cos(e)).multiplyScalar(s.wing?4.6:2.3).applyQuaternion(tilt);
    eye.up.set(0,1,0).applyQuaternion(tilt);eye.lookAt(0,0,0);
  }
  // What moves on the ship itself: its engines, its thrusters and its guns.
  // The craft of a wing hold their places a little loosely.
  const loose=new T.Matrix4(),spot=vec();
  function live(s,move,own,t){
    const power=s.glow.geometry.attributes.power;
    s.lit.forEach((e,i)=>power.setX(i,e.jet?-(Math.abs(e.jet.dz)>.9&&move.turn?max(0,(e.jet.x*e.jet.dz)*sign(move.turn)>0?1:0)*abs(move.turn)*e.fade:0):move.glow));
    power.needsUpdate=true;s.mat.uniforms.guns.value=move.guns;s.mat.uniformsNeedUpdate=true;
    if(!s.wing)return;
    const at=s.glow.geometry.attributes.position,each=s.lit.length/3;
    s.places.forEach((p,i)=>{
      spot.copy(p);if(t)spot.add(vec(.03*sin(t*.53+own*9+i*2.1),.035*sin(t*.9+own*7+i*2.6),.03*sin(t*.37+own*5+i*1.7)));
      s.mesh.setMatrixAt(i,loose.makeScale(s.length,s.length,s.length).setPosition(spot.multiplyScalar(s.length)));
      spot.addScaledVector(p,-s.length);
      for(let k=i*each;k<(i+1)*each;k++){const e=s.lit[k].at;at.setXYZ(k,e.x+spot.x,e.y+spot.y,e.z+spot.z);}
    });
    s.mesh.instanceMatrix.needsUpdate=at.needsUpdate=true;
  }
  // How much of the view the ship takes, engines and their light included: a
  // card at points along a whole turn, a ship on the board as far as it sways.
  function extents(s,d,aspect){
    const id=[s.id,d.view,aspect.toFixed(2)].join();
    if(frames.has(id))return frames.get(id);
    const p=vec(),inv=new T.Matrix4(),card=d.view==='card',out=[];
    for(let i=0;i<(card?steps:4);i++){
      let l=9,b=9,r=-9,t=-9;const grow=(o=0)=>{const x=-p.x/p.z,y=-p.y/p.z;l=min(l,x-o);r=max(r,x+o);b=min(b,y-o);t=max(t,y+o);};
      look(s,d,card?rest:{yaw:most.yaw*(i&1?1:-1),roll:most.roll*(i&2?1:-1),pitch:0},i/steps*2*PI);eye.updateMatrix();inv.copy(eye.matrix).invert();
      for(const c of s.corners){p.copy(c).applyMatrix4(inv);grow();}
      for(const e of s.lit.slice(0,s.lamps)){p.copy(e.at).multiplyScalar(1/s.length).applyMatrix4(inv);grow(-e.size*.9/p.z);}
      out.push([l,b,r,t]);
    }
    const all=[0,1,2,3].map(k=>(k<2?min:max)(...out.map(e=>e[k]))),fit=([l,b,r,t])=>{const h=max((t-b)/2,(r-l)/2/aspect)*((+d.family===2?1.045:1.02)+most.lift);return [(l+r)/2,(b+t)/2,h];};
    const list=out.map(fit),whole=fit(all);frames.set(id,{list,whole});return frames.get(id);
  }
  // A ship that turns all the way comes closer while it is seen from its end.
  function frame(s,d,aspect,spin){
    const {list,whole}=extents(s,d,aspect);let [x,y,h]=whole;
    if(d.view==='card'){
      const at=(spin/2/PI%1)*steps,i=Math.floor(at),k=at-i,a=list[i%steps],b=list[(i+1)%steps],w=.5-.5*cos(PI*k);
      [x,y,h]=[0,1,2].map(n=>.35*whole[n]+.65*(a[n]+(b[n]-a[n])*w));
    }
    return {x,y,w:h*aspect,h};
  }
  // A place on the board or a card has a name, so that its ship goes on as it
  // was when the page is written anew, and a pace of its own.
  const paces=new Map(),points=matchMedia('(hover:hover)');let made=0;
  function paceOf(el){
    const at=el.closest('[data-seat],[data-row],[data-r],.card,.ghost'),v=at?.dataset??{},d=el.dataset;
    // One in a shop has only its place there, some steps up.
    let nth='';if(at?.matches('.card')&&!v.id)for(let e=at,n=0;n<4&&e.parentNode&&e!==root;e=e.parentNode,n++)nth+='/'+[...e.parentNode.children].indexOf(e);
    const key=[d.kind,d.side,d.family,d.view,v.seat??v.row??v.r,v.i??v.c,v.id,nth].join();
    if(!paces.has(key)){if(paces.size>300)paces.clear();paces.set(key,{id:++made,own:random('pace'+key)(),spin:0,v:0});}
    return paces.get(key);
  }
  // The card that is held, or lies under the pointer, turns to show its ship.
  // Let go, it takes the shortest way back and no faster than it came, or a
  // pointer that passes a row of cards leaves them all spinning.
  function turnCard(el,pace,dt){
    const card=el.closest('button:has(.card)')??el.closest('.card'),on=!still&&card&&(card.matches('.held,:focus-visible')||points.matches&&card.matches(':hover'));
    if(!on&&!pace.spin)return;
    const goal=pace.spin<PI?0:2*PI,left=goal-pace.spin;
    pace.v+=((on?.95:sign(left)*min(1.1,abs(left)*2.6))-pace.v)*min(1,dt*5);
    pace.spin+=pace.v*dt;
    if(on)pace.spin=(pace.spin+2*PI)%(2*PI);
    else if(abs(goal-pace.spin)<.006||pace.spin<0||pace.spin>2*PI)pace.spin=pace.v=0;
  }
  // ---- the places -----------------------------------------------------------
  const places=root.getElementsByClassName('vessel'),known=new Map();
  const sized=new ResizeObserver(list=>{
    const fresh=[];
    for(const {target,contentRect:{width,height}} of list){const k=known.get(target);if(k){k.w=width;k.h=height;fresh.push(target);}}
    paint(fresh);
  });
  const seen=new IntersectionObserver(list=>{for(const e of list){const k=known.get(e.target);if(k){k.seen=e.isIntersecting;if(still&&k.seen)paint([e.target]);}}},{rootMargin:'40px'});
  const queue=[];let building=false,clock=0,prev=0,last=0,drawn=0;
  const has=d=>ships.get(idOf(d))?.ready;
  // Every battle brings an enemy of its own, and another freighter. Those that nobody
  // sees any more go.
  function tidy(){
    if(hulls.size<14)return;
    const used=new Set([...known.keys()].map(el=>nameOf(el.dataset)));
    for(const [name,h] of hulls){
      if(used.has(name)||name.split(',')[1]==='0'&&!name.startsWith('freighter'))continue;
      for(const [id,s] of ships)if(s.name===name){scene.remove(s.mesh);for(const part of s.mesh.children)part.geometry.dispose();s.mesh.geometry.dispose();s.mesh.dispose();ships.delete(id);for(const k of frames.keys())if(k.startsWith(id+','))frames.delete(k);}
      h.geo.dispose();h.mat.dispose();h.shadow?.target.dispose();h.open?.target.dispose();hulls.delete(name);
    }
  }
  // One ship at a time, and the page answers in between.
  const failed=new Map(),idOf=d=>nameOf(d)+','+(d.refit??0)+','+d.hurt+(+d.hurt?'.'+(d.nr??0):'');let making='';
  function want(el,d){
    const id=idOf(d);if(id===making)return;
    const at=turnOf(el),q=queue.find(q=>q.id===id);
    if(q)q.at=min(q.at,at);else if(!(failed.get(id)?.until>performance.now()))queue.push({...d,id,at});
  }
  async function next(){
    building=true;
    while(queue.length&&!gone){
      queue.sort((a,b)=>a.at-b.at);
      const d=queue.shift(),name=nameOf(d);if(has(d))continue;
      making=d.id;
      try{
        tidy();
        if(!hulls.has(name)){
          const hull=build(d.kind,+d.side,+d.family,d.light,d.load),then=queue.find(q=>nameOf(q)!==name&&!hulls.has(nameOf(q)));
          if(then)lay(then);
          hulls.set(name,await hull);
        }
        if(gone)return;
        const s=ship(d);await renderer.compileAsync(s.mesh,eye);s.ready=true;failed.delete(d.id);
      }catch(e){
        // It is tried again, less and less often.
        console.error(e);const n=(failed.get(d.id)?.n??0)+1,wait=min(30000,500*2**n);
        failed.set(d.id,{n,until:performance.now()+wait});setTimeout(()=>{if(!gone)paint([...known.keys()]);},wait+20);
      }
      making='';
      paint([...known.keys()]);
    }
    building=false;
  }
  function paint(list){
    if(renderer.getContext().isContextLost())return;
    const cells=new Map(),dots=min(2,devicePixelRatio);
    for(const el of list){
      const k=known.get(el),d=el.dataset;if(!k?.w||!k.seen||!el.isConnected)continue;
      if(!has(d)){want(el,d);continue;}
      // The part of the box that object-fit leaves for it.
      const aspect=k.aspect,big=+(d.big??1),h=max(8,ceil(min(k.h,k.w/aspect)*dots*max(1,big))),w=ceil(h*aspect),id=[d.kind,d.side,d.family,d.light,d.load,d.refit,d.hurt,d.nr,d.was,d.view,k.pace.id,w].join();
      if(!cells.has(id))cells.set(id,{d,w,h,pace:k.pace,t0:k.t0??=performance.now(),to:[]});cells.get(id).to.push(el);
    }
    if(queue.length&&!building)next();
    if(!cells.size)return;
    const all=[...cells.values()].sort((a,b)=>b.h-a.h);let x=0,y=0,row=0,W=0;
    for(const c of all){if(x+c.w>wide){x=0;y+=row+space;row=0;}c.x=x;c.y=y;x+=c.w+space;row=max(row,c.h);W=max(W,x);}
    if(W>canvas.width||y+row>canvas.height){
      // It grows in large steps, for each one stops the page.
      const grow=(need,has)=>need>has?ceil(need/512)*512:has;renderer.setSize(grow(W,canvas.width),grow(y+row,canvas.height),false);
    }
    renderer.setScissorTest(false);renderer.clear();renderer.setScissorTest(true);
    for(const c of all){
      face(+c.d.side);
      const s=ship(c.d),was=!still&&+c.d.was&&s.rank;let worn=s.load.rend,bits=s.bits,wide=null;
      // A ship that is being mended straightens for all to see.
      if(was){
        const x=min(1,(performance.now()-c.t0)/900),k=x*x*(3-2*x),old=ship({...c.d,hurt:c.d.was}),from=old.load.rend;
        const now=between(from,s.load.rend??rend({rank:s.rank,family:+c.d.family,grade:0,dent:old.load.dent}),k);
        strain(s,{strain:now.strain,dent:old.load.dent,refit:s.load.refit,rend:now});worn=now;s.mesh.geometry.setDrawRange(0,Infinity);
        // A wreck takes more room than the ship it becomes.
        wide=f=>{const g=frame(old,c.d,c.w/c.h,c.pace.spin);for(const n in f)f[n]+=(g[n]-f[n])*(1-k);};
        if(old.bits&&k<.97){bits=old.bits;s.mesh.add(bits);}
      }
      if(s.rank)wear(s.mat,worn);
      if(bits){bits.visible=true;litter.uniforms.time.value=still?0:clock+s.length;litter.uniforms.apart.value=was?worn.apart:1;litter.uniforms.ember.value=worn.ember;litter.uniformsNeedUpdate=true;}
      const {own,spin}=c.pace,move=still?rest:idle(own,clock+own*60,[0,1,1,2][c.d.hurt]),f=frame(s,c.d,c.w/c.h,spin),n=.1;
      wide?.(f);f.y-=f.h*move.lift;live(s,move,own,still?0:clock);
      look(s,c.d,move,spin);eye.position.multiplyScalar(s.length);
      eye.near=n*s.length;eye.far=9*s.length;
      eye.projectionMatrix.makePerspective((f.x-f.w)*eye.near,(f.x+f.w)*eye.near,(f.y+f.h)*eye.near,(f.y-f.h)*eye.near,eye.near,eye.far);
      eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();eye.updateMatrixWorld();
      const up=canvas.height-c.y-c.h;
      renderer.setViewport(c.x,up,c.w,c.h);renderer.setScissor(c.x,up,c.w,c.h);
      fire.uniforms.hue.value.copy(s.hue);fire.uniforms.size.value=c.h/2/f.h;fire.uniformsNeedUpdate=true;s.mesh.visible=true;renderer.render(scene,eye);s.mesh.visible=false;
      if(was){strain(s,s.load);s.mesh.geometry.setDrawRange(0,s.load.rend?Infinity:s.skin);if(bits&&bits!==s.bits)ship({...c.d,hurt:c.d.was}).mesh.add(bits);if(performance.now()-c.t0>900)for(const el of c.to)delete el.dataset.was;}
    }
    for(const c of all)for(const el of c.to){
      if(el.width!==c.w||el.height!==c.h){el.width=c.w;el.height=c.h;}
      const g=known.get(el).g??=el.getContext('2d');
      const put=(x,y)=>g.drawImage(canvas,c.x,c.y,c.w,c.h,x,y,c.w,c.h);
      g.globalCompositeOperation='copy';
      // Dark stone against a dark sky: a thin pale line goes round it, and the
      // stone itself stays as dark as it is. In the colour of the fleet the line
      // dyed the whole ship.
      if(+c.d.family===2){
        const o=max(.8,c.h/110);put(-o,0);g.globalCompositeOperation='source-over';put(o,0);put(0,-o);put(0,o);
        g.globalCompositeOperation='source-in';g.globalAlpha=.36;g.fillStyle='#c6cddb';g.fillRect(0,0,c.w,c.h);
        g.globalCompositeOperation='source-over';g.globalAlpha=1;
      }
      put(0,0);
      if(!el.dataset.on){el.dataset.on=1;if(performance.now()-known.get(el).born>90)el.classList.add('late');}
    }
  }
  // A phone may take the graphics back. Then a new dock begins from nothing.
  let gone=false;
  canvas.addEventListener('webglcontextlost',()=>{if(gone)return;gone=true;removeEventListener('resize',onsize);sized.disconnect();seen.disconnect();worker?.terminate();renderer.dispose();onlost();});
  // Another sky is over the next battle.
  function light(s){if(s)sky=s;if(!gone&&shine())paint([...known.keys()]);}
  const onsize=()=>light();addEventListener('resize',onsize);
  function tick(now){
    if(gone)return;
    requestAnimationFrame(tick);
    const dt=min(.1,(now-prev)/1000);prev=now;if(!still)clock+=dt;
    for(const el of [...places])if(!known.has(el)){known.set(el,{pace:paceOf(el),seen:true,born:now,aspect:el.width/el.height});sized.observe(el);seen.observe(el);}
    if(now-last<30)return;last=now;
    const past=min(.1,(now-drawn)/1000);drawn=now;
    for(const [el,k] of known)if(el.dataset.view==='card')turnCard(el,k.pace,past);
    for(const el of known.keys())if(!el.isConnected){known.delete(el);sized.unobserve(el);seen.unobserve(el);}
    // A card that has gone begins at rest when it comes back.
    const here=new Set([...known.values()].map(k=>k.pace));
    for(const pace of paces.values())if(pace.spin&&!here.has(pace))pace.spin=pace.v=0;
    // What lies behind a sheet, or behind the ship of the engine, stands still.
    if(!still)paint([...known.keys()].filter(el=>!el.closest('[inert],.gone3d')));
  }
  requestAnimationFrame(tick);
  const api={renderer,ships,hulls,known,light,set clock(v){clock=v;}};
  return api;
}

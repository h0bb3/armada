import * as T from 'three';
import {partition,bulkheads,peelPlates} from './fracture.js';
import {lineCavity} from './breach.js';
import {random,vec,TAU} from './world.js';
import {steel,armor,iron,carbon,shadow,brass,enamel,warm} from './paint.js';
import {kinetic} from './kinetic.js';
import {organic} from './organic.js';
import {lithic} from './lithic.js';
import {flattop} from './flattop.js';
import {hauler} from './hauler.js';
import {fitThrusters} from './helm.js';
import {fitJets} from './nozzles.js';
import {scar,spotsOf} from './wounds.js';

const palette=new Map();
export const pigment=hex=>{
  if(hex.isColor)return hex;
  if(!palette.has(hex))palette.set(hex,new T.Color(hex));
  return palette.get(hex);
};
// Ship space uses +X for the bow and +Y for the dorsal surface.
class Yard{
  p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];
  constructor(layout,pitch){this.layout=layout;this.pitch=pitch;}
  poly(vertices,mat,id=0,interior=false){
    const c=pigment(mat),first=vertices[0],normal=vec(),edge=vec();
    for(let i=2;i<vertices.length;i++){
      const b=vertices[i-1],d=vertices[i];
      normal.subVectors(b,first).cross(edge.subVectors(d,first));
      if(normal.lengthSq()<1e-22)continue;
      normal.normalize();
      for(const a of [first,b,d]){
        this.zone.push(id+32*interior);this.p.push(a.x,a.y,a.z);this.n.push(normal.x,normal.y,normal.z);
        if(a.bend)this.tear.push(a.bend.x,a.bend.y,a.bend.z,a.seam+(a.heat||0)*.5);
        else this.tear.push(0,0,0,a.seam?a.seam+.5:0);
        this.c.push(c.r,c.g,c.b);
        const port=this.port;
        if(port)this.nozzle.push((a.y-port.y)/port.r,(a.z-port.z)/port.r);
        else this.nozzle.push(4,4);
      }
    }
  }
  // Loft polygonal stations along a spine. A station can bank around the keel.
  loft(stations,mat,bevel=.61,segments=8){
    let prev;const faces=[],box=new T.Box3(),start=this.p.length/3;
    for(let i=0;i<stations.length;i++){
      const [x,y,z,h,w,bank=0]=stations[i],ring=[];
      const cos=Math.cos(bank),sin=Math.sin(bank);
      for(let j=0;j<segments;j++){
        const a=(j+.5)*TAU/segments;
        let dy=Math.cos(a),dz=Math.sin(a);
        if(segments===8){dy=Math.sign(dy)*(Math.abs(dy)>.6?1:bevel);dz=Math.sign(dz)*(Math.abs(dz)>.6?1:bevel);}
        if(segments===4){dy=Math.sign(dy);dz=Math.sign(dz);}
        dy*=h*.5;dz*=w*.5;
        ring.push(vec(x,y+dy*cos-dz*sin,z+dz*cos+dy*sin));
      }
      for(const p of ring)box.expandByPoint(p);
      if(!prev)faces.push([...ring].reverse());
      else for(let j=0;j<segments;j++){
        const k=(j+1)%segments;
        faces.push([prev[j],prev[k],ring[k],ring[j]]);
      }
      if(prev&&this.cut&&prev[0].x!==x){
        const bounds=new T.Box3().setFromPoints(prev).union(new T.Box3().setFromPoints(ring));
        if(bounds.distanceToPoint(this.cut.center)<=this.cut.radius)
          this.sections.push({a:prev,b:ring,box:bounds});
      }
      if(i===stations.length-1)faces.push(ring);
      prev=ring;
    }
    if(this.layout)partition(this,faces,mat,stations);
    else for(const face of faces)this.poly(face,mat);
    this.solids.push({box,start,end:this.p.length/3});
  }
  box(x,y,z,l,h,w,c,ch=0){
    this.loft([[x-l*.5,y,z,h,w],[x+l*.5,y,z,h,w]],c,ch,ch?8:4);
  }
  tube(x,y,z,length,diameter,c,n=10){
    this.loft([[x-length*.5,y,z,diameter,diameter],[x+length*.5,y,z,diameter,diameter]],c,0,n);
  }
  engine(x,y,z,size,color,alien=false){
    const n=alien?18:16;
    const ring=(at,k,d,c)=>this.tube(x+size*at,y,z,size*k,size*d,c,n);
    this.loft([[x,y,z,size,size],[x+.54*size,y,z,size*.87,size*.87],
      [x+1.6*size,y,z,size*1.14,size*1.14]],iron,0,n);
    for(let i=0;i<4;i++)ring(.13+.22*i,.071,1.022-i*.016,i%2?steel:carbon);
    ring(0,.086,1.052,alien?brass:armor);
    ring(-.032,.053,.91,shadow);
    this.port={y,z,r:.384*size};
    ring(-.053,.035,.768,color.clone().multiplyScalar(1.33));
    this.port=null;
    this.engines.push({x:x-.08*size,y,z,size});
  }
  finish(){
    const geo=new T.BufferGeometry();
    for(const [key,a] of [['position',this.p],['normal',this.n],['color',this.c]])geo.setAttribute(key,new T.Float32BufferAttribute(a,3));
    geo.setAttribute('nozzle',new T.Float32BufferAttribute(this.nozzle,2));
    geo.setAttribute('zone',new T.Float32BufferAttribute(this.zone,1));
    geo.setAttribute('tear',new T.Float32BufferAttribute(this.tear,4));
    return {geo,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,prow:this.prow&&vec(...this.prow),thrusters:this.thrusters??[],...this.sites&&{sites:this.sites,holes:spotsOf(this.sites),scarred:this.scarred}};
  }
}
// A dart of three loose stones. The bomber carries a fourth, charged one.
function splinter(yard,f,distant,bomber){
  const n=distant?4:6,light=f.color.clone().multiplyScalar(3.4),k=bomber?1.35:1;
  const stone=(x0,x1,y,z,h,w,c,dz=0,bank=0)=>yard.loft([[x0,y,z,h*.08,w*.08,bank],[x0+(x1-x0)*.35,y,z+dz*.35,h,w,bank],[x1,y,z+dz,h*.04,w*.04,bank]],c,.55,n);
  stone(-.42,.52,.02,0,.13*k,.12*k,0x5d5a78);
  for(const s of [-1,1]){
    stone(-.5,.3,-.01,s*.24*k,.07*k,.13*k,0x353446,-s*.1,s*.5);
    if(distant)continue;
    stone(-.34,.12,.03,s*.12*k,.03,.03,light,-s*.03);
    if(bomber)stone(-.3,.34,-.1,s*.13,.1,.09,0x16151d,-s*.02);
    yard.engines.push({x:-.46,y:0,z:s*.22*k,size:bomber?.096:.076});
  }
  if(bomber&&!distant){stone(-.2,.4,-.12,0,.07,.07,light);stone(-.3,.2,.15,0,.1,.04,0x353446);}
}
function fighter(yard,f,distant,bomber=false){
  if(f.family===2){splinter(yard,f,distant,bomber);return;}
  const loft=yard.loft.bind(yard),c=f.family?warm:armor;
  const n=distant?4:8;
  const bodyW=bomber?.31:.206,bodyH=bomber?.165:.112;
  loft([[-.445,0,0,bodyH,bodyW],[-.155,.012,0,bodyH*1.38,bodyW*1.08],[.51,.014,0,bomber?.058:.021,bomber?.09:.032]],steel,.52,n);
  for(const s of [-1,1]){
    if(f.family){
      loft([[-.426,.073,s*(bomber?.49:.418),.019,.012],[-.22,.025,s*(bomber?.32:.255),.067,bomber?.38:.312],[.02,-.005,s*.146,.079,.261],
        [.29,-.006,s*.12,.028,.081],[.43,0,s*.102,.004,.013]],c,.48,n);
    }else{
      loft([[-.364,.002,s*(bomber?.31:.237),.038,bomber?.48:.403],[.196,.013,s*(bomber?.14:.105),.028,.067]],c,.57,4);
      loft([[-.462,.116,s*(bomber?.19:.144),.174,.021],[-.088,.035,s*.095,.068,.04]],steel,.54,4);
    }
    if(!distant){
      loft([[-.433,.013,s*(bomber?.145:.112),.114,.117],[.11,.018,s*(bomber?.125:.099),.066,.059]],iron,.52);
      yard.box(-.243,.014,s*(bomber?.145:.111),.23,.112,.125,c,.53);
      yard.box(-.446,.013,s*(bomber?.145:.112),.016,.064,.077,f.color.clone().multiplyScalar(4),.49);
      yard.tube(.157,-.012,s*.19,.28,.018,carbon,6);
      if(bomber){
        // Heavy underwing torpedo pods + dorsal twin ordnance bays & fins (distinct from above and below).
        yard.tube(.05,-.072,s*.24,.42,.084,iron,8);
        yard.tube(.26,-.072,s*.24,.06,.058,f.color.clone().multiplyScalar(3.4),8);
        yard.box(-.04,.078,s*.115,.44,.075,.098,f.family?brass:enamel,.5);
        yard.box(.16,.082,s*.115,.06,.032,.046,f.color.clone().multiplyScalar(2.6),.4);
        yard.box(-.34,.115,s*.26,.18,.13,.022,steel,.45);
      }
      yard.engines.push({x:-.45,y:.013,z:s*(bomber?.145:.112),size:bomber?.096:.076});
    }
  }
  if(!distant)loft([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],shadow,.52);
}
export function design(w,f,rank,distant=false,bomber=false,real=false,medic=false,load=0){
  // The player's ships come from the same yard as on the board (f.yard).
  const seed=f.yard??w.seed,yard=new Yard(rank?bulkheads(f,rank):null,rank>=3?.009:.016),r=random(medic==='freighter'?`haul/${f.family}/${load}`:seed+'/yard/'+f.side+'/'+rank);
  yard.cut=f.ships.find(u=>u.rank===rank&&u.breach)?.breach;
  yard.sections=[];
  if(!rank)fighter(yard,f,distant,bomber);
  // Only the grey fleet has a hull for its carriers.
  else if(medic==='carrier'&&!f.family)flattop(yard,f,r);
  else if(medic==='freighter')hauler(yard,f,r);
  else [kinetic,organic,lithic][f.family](yard,f,rank,r,medic===true);
  // Links that open in the old look keep its plain housings.
  if(rank)real?fitJets(yard,f,rank,f.color,real!=='small'):fitThrusters(yard,f,rank);
  // Where it is torn open as it loses hull. The old look never is.
  // A hull is built while somebody waits for it, so only for the ships there are.
  if(rank&&real){
    const own=f.ships.filter(u=>u.rank===rank&&(u.medic||false)===medic).map(u=>u.dent??0);
    // A black hole takes a part of the hull. The rest is torn open where it would have been.
    const whole=yard.cut&&f.yard?design(w,{...f,ships:own.map(dent=>({rank,medic,dent}))},rank,distant,bomber,real,medic,load).sites:undefined;
    yard.sites=scar(yard,rank,`${seed}/wounds/${f.side}/${rank}/${medic}/${load}`,own.length?own:undefined,whole);yard.scarred=yard.p.length/3;
  }
  if(rank)peelPlates(yard,random(seed+'/peel/'+f.side+'/'+rank));
  if(yard.cut)yard.rim=lineCavity(yard,yard.cut);
  return yard.finish();
}
export function turretKinds(f){
  if(f.family===2)return ['ion','lance','rail','ion','lance','rail'];
  return f.family?['plasma','ion','lance','plasma','ion','lance']:['cannon','flak','rail','cannon','flak','rail'];
}
export function cannon(f,kind=['cannon','plasma','ion'][f.family]){
  const base=new Yard(false),y=new Yard(false);
  const c=[steel,warm,0x56536c][f.family];
  const barrels={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.060,lance:.090};
  const barrel=barrels[kind]??(f.family?.079:.072);
  const glow={
    cannon:new T.Color(0xffaa44).multiplyScalar(2.6),
    rail:new T.Color(0x9ad8ff).multiplyScalar(3.4),
    flak:new T.Color(0xff9636).multiplyScalar(2.6),
    plasma:f.color.clone().multiplyScalar(3.2),
    ion:new T.Color(0x6ce8ff).multiplyScalar(3.5),
    lance:f.color.clone().lerp(new T.Color(1,1,1),.35).multiplyScalar(3.8),
  }[kind]??f.color.clone().multiplyScalar(2.8);

  // Rotating turret race + weapon-specific cupola/dome silhouette.
  function race(y0,rad,h,mat,segs=20){
    for(let i=0;i<segs;i++){
      const segment=(j,b)=>vec(rad*Math.cos(j*TAU/segs),y0+b*h,rad*Math.sin(j*TAU/segs));
      base.poly([segment(i,0),segment(i,1),segment(i+1,1),segment(i+1,0)],mat);
      base.poly([vec(0,y0+h,0),segment(i+1,1),segment(i,1)],mat);
    }
  }
  const rad=kind==='rail'||kind==='lance'?.034:kind==='flak'||kind==='ion'?.032:.031;
  race(-.022,rad,.009,iron);race(-.013,rad*.9,.005,c);race(-.008,rad*.82,.003,carbon);

  if(f.family===2){
    // Slivers stand round a lit cup. The charge runs between two needles.
    const lit=f.color.clone().lerp(glow,.35).multiplyScalar(1.3),stone=0x353446,heavy=kind==='rail';
    for(let i=0;i<6;i++){
      const a=(i+.5)*TAU/6,x=Math.cos(a)*.024-.004,z=Math.sin(a)*.026;
      base.loft([[x-.008,-.003,z,.014,.01],[x,.004+.003*(i%2),z,.024,.014],[x+.008,0,z,.012,.008]],i%2?stone:c,.5,6);
    }
    race(-.004,.017,.004,lit,8);
    y.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],c,.5,6);
    for(const side of [-1,1]){
      const z=side*.0105;
      for(const up of [-1,1])y.loft([[.006,up*.005,z,.006,.007],[.034,up*.0068,z,.0074,.009],[barrel-(up>0?0:.012),up*.0042,z*.98,.0016,.002]],up>0?c:stone,.5,5);
      y.loft([[.02,0,z,.004,.004],[barrel*.6,0,z,.0062,.0062],[barrel-.004,0,z,.0022,.0022]],lit,.5,6);
      if(heavy)for(let j=0;j<3;j++)y.loft([[.036+j*.015,0,z,.018,.015],[.041+j*.015,0,z,.02,.017]],j%2?stone:lit,.5,6);
      if(kind==='ion')y.loft([[barrel-.012,0,z,.004,.004],[barrel-.004,0,z,.011,.011],[barrel,0,z,.003,.003]],lit,.5,6);
    }
  }else if(kind==='rail'){
    // Low heavy electromagnetic breech housing + twin long glowing accelerator rails.
    base.box(-.016,-.001,0,.042,.022,.054,iron,.45);
    base.box(-.02,.011,0,.028,.009,.042,c,.5);
    for(const side of [-1,1]){
      base.loft([[-.024,-.002,side*.024,.02,.01],[.008,.002,side*.024,.028,.012],[.02,-.002,side*.024,.016,.009]],c,.55,8);
      const z=side*.0105;
      y.box(.016,0,z,.042,.018,.013,iron,.4);
      y.box((barrel+.024)/2,.0045,z,barrel-.024,.0055,.0065,steel,.3);
      y.box((barrel+.024)/2,-.0045,z,barrel-.024,.0055,.0065,steel,.3);
      y.box((barrel+.024)/2,0,z,barrel-.028,.0032,.0036,glow);
      for(let k=0;k<4;k++){
        const cx=.038+k*.017;
        y.box(cx,0,z,.005,.014,.012,k%2?armor:glow,.4);
      }
    }
  }else if(kind==='flak'){
    // Wide faceted AA cupola dome + quad short rotary barrels.
    race(-.005,.029,.013,c,10);
    race(.008,.021,.008,iron,10);
    base.box(-.015,.018,0,.01,.011,.005,steel);
    base.box(-.015,.022,0,.005,.004,.018,armor);
    base.box(-.013,.022,0,.004,.003,.008,glow.clone().multiplyScalar(.45));
    for(const side of [-1,1]){
      base.box(-.004,.002,side*.029,.024,.017,.012,iron,.5);
      for(const dy of [-.006,.006]){
        const z=side*.0095;
        y.tube(.014,dy,z,.024,.009,carbon,8);
        y.tube((barrel+.018)/2,dy,z,barrel-.018,.0056,iron,8);
        y.tube(barrel-.003,dy,z,.008,.008,steel,8);
      }
      y.box(.014,0,side*.016,.016,.008,.004,glow);
    }
  }else if(kind==='lance'){
    // Sleek elongated focusing spire with open luminous beam chamber.
    base.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],c,.48,10);
    base.box(-.014,.017,0,.032,.008,.02,brass,.5);
    y.box(.016,0,0,.042,.022,.028,iron,.48);
    y.tube(.038,0,0,.046,.011,glow,10);
    for(const side of [-1,1]){
      const z=side*.0115;
      y.loft([[.018,0,z,.016,.008],[.056,0,z*.95,.011,.006],[barrel,0,z*.72,.006,.004]],brass,.45,8);
      y.box(.052,0,z*.55,.058,.0035,.0035,glow);
    }
  }else if(kind==='ion'){
    // Bulbous domed ion emitter with concentric capacitor rings and glowing cyan core.
    race(-.006,.030,.015,c,12);
    race(.009,.022,.011,brass,12);
    race(.020,.012,.006,glow,12);
    y.tube(.014,0,0,.032,.024,iron,12);
    for(let k=0;k<3;k++){
      const x=.024+k*.012,d=.025-k*.004;
      y.tube(x,0,0,.005,d,k===1?glow:brass,12);
    }
    for(const side of [-1,1]){
      const z=side*.011;
      y.tube(barrel*.62,0,z,barrel*.68,.0065,iron,8);
      y.tube(barrel-.005,0,z,.01,.0095,glow,8);
    }
    y.tube(barrel*.55,.011,0,barrel*.6,.006,steel,8);
  }else if(kind==='plasma'){
    // Sculpted alien armored twin-tube plasma projector with glowing flank conduits.
    base.loft([[-.028,-.002,0,.024,.052],[.0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],c,.5,10);
    for(const side of [-1,1]){
      base.box(-.006,.012,side*.022,.028,.007,.007,glow);
      const z=side*.0105;
      y.tube(.014,0,z,.038,.016,carbon,10);
      y.tube(.030,0,z,.022,.017,brass,10);
      y.tube((barrel+.032)/2,0,z,barrel-.032,.0095,iron,10);
      y.tube(barrel-.007,0,z,.014,.013,c,10);
      y.tube(barrel-.001,0,z,.004,.009,glow,10);
    }
  }else{
    // Heavy human twin-barrel naval cannon turret with boxy armored cupola.
    base.box(-.014,.002,0,.036,.024,.054,c,.45);
    base.box(-.022,.012,0,.018,.009,.036,iron,.5);
    for(const side of [-1,1]){
      base.loft([[-.022,-.002,side*.024,.02,.01],[.002,.001,side*.024,.032,.013],
        [.016,-.003,side*.024,.018,.009]],c,.6,8);
      base.box(-.014,.009,side*.021,.018,.004,.007,glow);
      const z=side*.0097;
      y.tube(.012,0,z,.036,.015,carbon,10);
      y.tube(.026,0,z,.021,.016,armor,10);
      y.tube((barrel+.032)/2,0,z,barrel-.032,.0085,iron,10);
      y.tube(barrel-.006,0,z,.012,.012,steel,10);
      y.tube(barrel,0,z,.003,.008,shadow,10);
    }
  }
  // Gravity-cut end-cap fans per bore (zones -91, -92 kept outside collision checks).
  for(const side of [-1,1]){
    for(let i=0;i<10;i++){
      const rim=j=>vec(barrel,Math.cos((j+.5)*TAU/10),Math.sin((j+.5)*TAU/10));
      y.poly([vec(barrel,0,0),rim(i),rim(i+1)],iron,side<0?-91:-92);
    }
  }
  return {...y.finish(),base:base.finish(),barrel,kind};
}

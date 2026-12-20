import * as T from 'three';
import {partition,bulkheads,peelPlates} from './fracture.js';
import {lineCavity} from './breach.js';
import {random,vec,TAU,clamp} from './world.js';

const steel=0x5b6268, armor=0x818585, bright=0xa7a8a2, iron=0x30363c, carbon=0x15191e;
const shadow=0x080c10, brass=0x9a784e, enamel=0x724033, warm=0xaf9682;
const palette=new Map();
const pigment=hex=>{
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
    return {geo,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp};
  }
}
function human(yard,f,rank,r){
  const box=yard.box.bind(yard),loft=yard.loft.bind(yard);
  const W=[0,.072,.088,.117,.127][rank]*f.arm,H=[0,.052,.061,.084,.069][rank];
  const lamp=f.color.clone().lerp(new T.Color(1,.92,.79),.64).multiplyScalar(2.6);
  const paint=r.pick([armor,steel,0x697077,0x73736a]),mark=r.pick([enamel,brass,0x5c4235]);
  // Rectilinear segmented pressure hull with exposed utility galleries.
  const taper=rank===3?.79:rank===4?.58:.38;
  const height=x=>H*(1-clamp((x-.09)*1.3,0,.54));
  const beam=x=>W*(1-clamp((x+.08)*1.78,0,1)*(1-taper));
  loft([[-.458,0,0,H*1.32,W*1.2],[-.3,0,0,H*1.41,W*1.69],[.06,0,0,H*1.36,W*1.52],
    [.408,.001,0,H*.74,W*taper*1.6],[.51,.005,0,H*.58,W*taper*1.2]],iron,.48);
  box(-.04,-H*.26,0,.9,H*.68,W*1.34,carbon,.71);
  for(let i=0;i<8;i++){
    const a=-.427+i*.112,b=a+.105;
    const color=i===3&&rank!==4?mark:r.pick([paint,paint,steel,armor]);
    const build=(x,d)=>[x,-.002,0,height(x)*1.68*d,beam(x)*1.81*d];
    loft([build(a,.92),build(a+.007,1),build(b-.008,1),build(b,.896)],color,.63);
    for(const s of [-1,1]){
      const z=beam(a)*.67*s;
      box(a+.048,height(a)*.666,z,.061,.014,.015,iron);
      for(let j=0;j<4;j++)box(a+.024+j*.015,height(a)*.745,z,.008,.012,.014,j===1?steel:carbon);
    }
  }
  for(const s of [-1,1]){
    // Recessed windows sit inside the longitudinal seam, never across armor.
    for(let i=0;i<14;i++){
      const x=-.396+i*.054,z=beam(x)*s;
      box(x,-.004,z*.89,.052,H*.32,.017,shadow);
      box(x,.008,z*.946,.051,.003,.012,steel);
      if(i%3!==0)box(x+.006,.0007,z*.98,.026,.0018,.003,lamp);
      if(rank>=2)for(let k=0;k<4;k++){
        const kx=x-.021+k*.014;
        box(kx,-.003,z*.99,.003,H*.24,.004,k%2?steel:iron);
      }
    }
    const z=W*s;
    // Inset engine houses and split armoured drive pods.
    loft([[-.436,0,z*.95,.086,.073],[-.38,.004,z*.93,.113,.11],
      [-.21,.007,z*.98,.128,.116],[-.072,0,z*.85,.083,.073]],paint,.54);
    for(let j=0;j<5;j++)box(-.393+j*.04,.009,z,.016,.105,.112,j===3?mark:iron,.64);
    for(let j=0;j<4;j++)box(-.282+j*.015,.069,z,.009,.006,.062,carbon);
    yard.engine(-.495,0,z*.98,rank===1?.051:.064,f.color);
    if(rank>=2)yard.engine(-.49,-H*.41,z*.39,.04,f.color);
    if(rank===4){
      // Paired recessed launch galleries. A discontinuous outer wall is
      // suspended above each aperture by transverse structural ribs.
      for(const h of [-1,1]){
        loft([[-.18,h*.035,.128*s,.031,.083],[.025,h*.037,.134*s,.032,.089],
          [.31,h*.027,.098*s,.03,.063],[.417,h*.014,.067*s,.023,.057]],paint,.77);
      }
      loft([[-.15,0,s*.118,.05,.058],[.31,0,s*.092,.04,.034]],shadow,.74);
      for(let i=0;i<11;i++){
        const x=-.145+i*.041,z=s*(.157-Math.max(0,x)*.10);
        box(x,0,z,.006,.081,.017,steel);
        box(x+.015,.016,z,.012,.0017,.003,i%3?lamp:mark);
        box(x+.014,-.017,z,.018,.002,.003,iron);
      }
      box(.019,.053,z,.19,.012,.031,iron);
    }else if(rank===3){
      // Broadside sponsons, stepped upper citadel and a reinforced ram.
      loft([[-.15,0,s*.121,.093,.069],[.04,0,s*.134,.124,.086],[.26,0,s*.11,.089,.073],
        [.408,.005,s*.062,.03,.047]],steel,.46);
      for(let i=0;i<5;i++)box(-.064+i*.061,.006,s*.142,.052,.104,.087,i===3?mark:paint,.53);
      box(.388,0,.062*s,.174,.091,.058,paint,.47);
      box(.466,0,.062*s,.023,.094,.061,iron,.47);
    }else if(rank===2){
      loft([[-.17,-.014,s*.086,.073,.064],[.16,-.024,s*.084,.05,.056],[.31,-.019,s*.052,.024,.026]],steel,.63);
      box(.034,-.025,s*.091,.052,.054,.062,mark,.59);
    }else{
      loft([[.136,0,s*.038,.055,.036],[.51,.006,s*.045,.027,.02]],steel,.46);
    }
  }
  yard.engine(-.508,.009,0,rank>2?.078:.058,f.color);
  // One offset, low and layered command island. Mast spacing is deliberate.
  const bx=rank===4?-.154:-.21,bz=rank===4?-.042:0;
  for(let i=0;i<5;i++){
    const x=bx-i*.009,dy=.018*i;
    box(x,H*.76+dy,bz,.216-i*.034,.024,.09-i*.011,i===3?carbon:i===4?bright:paint,.72);
    if(i===3)box(x+.001,H*.76+dy,bz,.116,.0026,.061,lamp,.8);
  }
  for(let i=0;i<(rank>=3?7:3);i++){
    const x=bx-.046+r.range(-.034,.022),z=bz+r.range(-.018,.018),h=r.range(.015,.074);
    box(x,H*.77+.063+h/2,z,.0023,h,.0017,iron);
    box(x,H*.77+.061+h,z,.003,.0016,.009,steel);
  }
  const modules=rank===1?23:rank===2?54:rank===3?122:204;
  for(let i=0;i<modules;i++){
    const x=r.range(-.42,.373),z=r.range(-.57,.57)*beam(x);
    const y=height(x)*.79,dx=r.range(.006,.061),dz=r.range(.006,.019),dy=r.range(.006,.021);
    box(x,y,z,dx,dy,dz,r.pick([carbon,iron,steel,paint]));
    if(i%3===0)box(x,y+dy*.5,z,dx*.79,.0035,dz*.46,i%6?armor:shadow);
    if(i%5===0)box(x,-y,z,dx,.016,dz,steel);
  }
  // Three non-overlapping traverse circles on each side of the keel.
  // The aft pair sit out on reinforced shoulders, clear of the bow gun.
  for(const s of [1,-1]){
    const z=rank===4?.135:rank===3?.128:.103;
    const h=rank===3?.107:rank===4?.098:.085;
    for(const side of [1,-1]){
      const arm=z*side;
      box(.017,s*(h-.055),arm*.72,.087,.031,z*.95,iron,.6);
      box(.017,s*(h-.045),arm,.077,.055,.07,paint,.47);
      box(.017,s*(h-.023),arm,.067,.012,.063,carbon,.39);
      yard.mounts.push([.017,s*h,arm]);
    }
    const fore=height(.29)*.96+.031;
    box(.283,s*(fore-.042),0,.113,.052,.082,iron,.48);
    box(.283,s*(fore-.026),0,.079,.019,.071,paint,.55);
    yard.mounts.push([.283,s*fore,0]);
  }
  // Outboard torpedo / missile launcher ramps bolted flush to each hull class's flank/sponson.
  const cellGlow=new T.Color(0xff9f45).multiplyScalar(2.4);
  const rampZ=rank===3?.176:rank===4?.166:beam(.155)*.92+(rank===2?.014:0);
  const rampY=rank===3?.061:rank===4?.044:height(.155)*.38;
  yard.ramp=[.194,rampY+.014,rampZ];
  for(const side of [-1,1]){
    const z=side*rampZ;
    box(.155,rampY,z*.62,.068,.024,Math.abs(z)*.85,iron,.5);
    box(.155,rampY+.006,z,.074,.026,.028,iron,.5);
    box(.166,rampY+.014,z,.054,.016,.024,mark,.55);
    for(let c=0;c<3;c++)box(.194,rampY+.014,z+side*(c-1)*.0065,.006,.008,.0045,cellGlow);
  }
}
function alien(yard,f,rank,r){
  const loft=yard.loft.bind(yard);
  const hull=r.pick([0x856850,0x665144,0x62544b,0x72594d]),ceramic=r.pick([0xaa9780,0x968679,0xa9a190]);
  const ribs=0x342b28,black=0x19191b;
  const W=[0,.136,.208,.266,.303][rank]*f.arm;
  const height=rank===3?.081:rank===1?.046:.062,arch=f.fin;
  const lamp=f.color.clone().multiplyScalar(2.79);
  // A ribbed spindle floats between scimitar-shaped outer shells. Hull
  // stations follow independent curves so the central void survives in silhouette.
  const yAt=x=>.014-.028*Math.cos(5*x);
  const body=(x,d)=>[x,yAt(x),0,d*height*1.54,d*height*1.17];
  loft([body(-.445,.1),body(-.35,.76),body(-.21,1.09),body(-.08,1.12),body(.09,.76),body(.28,.54),body(.42,.01)],black,.49,12);
  for(let j=0;j<18;j++){
    const x=-.362+j*.038,d=1.21-.9*Math.abs(x+.118)*1.64;
    loft([body(x,d*.91),body(x+.008,d),body(x+.02,d*.95)],j%5===0?brass:hull,.52,10);
  }
  for(const s of [-1,1]){
    const curl=r.range(.98,1.02);
    const tip=rank===4?.514:rank===3?.397:.48;
    const wing=(u,k=1,lift=0)=>{
      const x=-.49+(tip+.49)*u;
      const arc=Math.sin(Math.PI*u)**.76;
      const spread=.08+(rank===1?.74:.81)*Math.sin(Math.PI*(.1+.83*u))**1.21;
      const z=s*(W*spread*(1.17-.66*u)+.014);
      const y=height*(-.34+Math.sin(5.57*u)*.55)*arch+lift;
      const h=height*(.085+arc*(1.35-.46*u))*k;
      return [x,y,z*curl,h,h*(1.36+.7*arc)*f.sweep,s*(.42+.45*Math.sin(5*u))];
    };
    const strip=(a,b,k,n,mat,lift=0)=>{
      const stages=[];
      for(let i=0;i<=n;i++)stages.push(wing(a+(b-a)*i/n,k*(i===0||i===n?.93:1),lift));
      loft(stages,mat,.47,10);
    };
    strip(0,1,.78,24,ribs);
    // Interlocking matte shell scales separated by thin warm inner ribs.
    const count=rank===1?5:rank===2?7:10;
    for(let j=0;j<count;j++){
      strip(j/count+.002,(j+1)/count-.004,1.06,4,j%4===0?hull:ceramic);
      strip(j/count+.004,j/count+.012,1.09,2,j%3===1?brass:ribs);
      if(j>0&&j<count-1){
        const p=wing((j+.15)/count);
        for(let i=0;i<3;i++){
          const a=wing((j+.14+.12*i)/count,.067,p[3]*.4);
          const b=wing((j+.22+.12*i)/count,.035,p[3]*.46);
          a[2]+=.34*p[4]*s;b[2]+=.34*p[4]*s;
          loft([a,b],i===0&&j%3===0?lamp:black,.55,6);
        }
      }
    }
    const e=wing(.16);
    yard.engine(e[0]-.035,e[1]-.016,e[2]*.86,rank===1?.034:.044,f.color,true);
    // Sculpted torpedo launch pod seated directly onto each scimitar wing for every rank.
    const pod=wing(.62),podGlow=f.color.clone().lerp(new T.Color(0xb884ff),.55).multiplyScalar(2.4);
    const podY=pod[1]+pod[3]*.24,podZ=pod[2];
    if(s>0)yard.ramp=[pod[0]+.042,podY+.006,Math.abs(podZ)];
    loft([[pod[0]-.042,podY-.006,podZ,.024,.032],[pod[0]+.005,podY+.006,podZ,.03,.038],
      [pod[0]+.042,podY+.005,podZ,.014,.022]],brass,.48,8);
    yard.box(pod[0],pod[1]+pod[3]*.06,podZ,.056,Math.max(.024,pod[3]*.55),.024,ribs,.5);
    yard.box(pod[0]+.036,podY+.006,podZ,.014,.009,.016,podGlow,.5);
    for(let i=0;i<(rank===4?3:2);i++){
      const dx=i*.106;
      // Two swept bridges connect the fuselage to the wings, framing the void.
      loft([[-.328+dx,.001,s*.025,.055,.061],[-.288+dx,.017,s*W*.39,.05,W*.72],
        [-.19+dx,.01,s*W*.7,.041,W*.75],[-.128+dx,.008,s*W*.73,.016,.04]],i?iron:hull,.52,10);
    }
    if(rank>1){
      // Inner rapiers: bronze edges, concave separation from the outer hull.
      loft([[-.193,-.014,s*.041,.057,.063],[-.042,.002,s*.075,.064,.061],[.08,.015,s*.072,.044,.042],
        [.267,.018,s*.055,.037,.026],[.526,.014,s*.036,.005,.006]],hull,.47,10);
      loft([[.073,.028,s*.071,.011,.021],[.277,.037,s*.056,.008,.014],[.49,.018,s*.04,.002,.003]],brass,.55,8);
    }
    if(rank>=3){
      // Tall swept vanes give the larger vessels a vertical profile.
      const m=(rank===3?.154:.22)*arch;
      for(let i=0;i<(rank===3?2:3);i++){
        const x=-.362+.071*i,h=m*(1-i*.17),z=s*(.041+.014*i);
        loft([[x-.028,h,z+.046*s,.005,.005],[x+.024,h*.77,z+.041*s,.061,.014],
          [x+.08,h*.45,z+.026*s,.09,.028],[x+.142,.019,z,.064,.051],[x+.21,.007,z,.016,.022]],i===1?ribs:ceramic,.42,8);
        loft([[x-.029,h,z+.047*s,.003,.003],[x+.022,h*.86,z+.042*s,.014,.017],
          [x+.123,.035,z,.022,.023]],hull,.43,6);
      }
    }
    if(rank>=2){
      // Long dark observation galleries, docking lights and service trunks
      // break up the curved ceramic plates without repeating the other fleet's deck plan.
      const rail=(u,lift,edge)=>{
        const pt=wing(u),angle=pt[5],a=lift*pt[3],b=edge*pt[4]*s;
        pt[1]+=a*Math.cos(angle)-b*Math.sin(angle);pt[2]+=b*Math.cos(angle)+a*Math.sin(angle);
        pt[3]=.0068;pt[4]=.0048;return pt;
      };
      for(let i=0;i<20;i++){
        const u=.18+i*.027;
        const a=rail(u,.23,.47),b=rail(u+.026,.23,.47);
        loft([a,b],black,.52,4);
        for(let j=0;j<3;j++){
          const p=rail(u+j*.006+.003,.23,.489),q=rail(u+j*.006+.006,.23,.489);
          p[3]=q[3]=.0016;
          loft([p,q],(i+j)%4?lamp:brass,.58,4);
        }
      }
      for(let i=0;i<13;i++){
        const u=.22+i*.035;
        const a=rail(u,.495,.14),b=rail(u+.023,.495,.14);
        a[4]=b[4]=.015;
        loft([a,b],i%4?iron:brass,.45,4);
      }
    }
  }
  yard.engine(-.428,0,0,height*.88,f.color,true);
  for(const up of [1,-1]){
    for(const s of [1,-1]){
      const z=s*Math.max(.108,W*.73),h=height*1.41+.021;
      loft([[-.074,-.005,z*.84,.055,.058],[-.011,up*(h*.39),z,.101,.082],
        [.057,up*(h*.47),z,.095,.064],[.149,-.033,z*.82,.023,.039]],hull,.47,10);
      yard.box(.019,up*(h-.03),z,.071,.036,.059,iron,.49);
      yard.mounts.push([.019,up*h,z]);
    }
    loft([[.186,.002,0,.026,.13],[.274,up*.016,0,.076,.124],[.34,.005,0,.024,.092]],ribs,.41,10);
    yard.mounts.push([.268,up*.071,0]);
  }
}
function fighter(yard,f,distant,bomber=false){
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
export function design(w,f,rank,distant=false,bomber=false){
  const yard=new Yard(rank?bulkheads(f,rank):null,rank>=3?.009:.016),r=random(w.seed+'/yard/'+f.side+'/'+rank);
  yard.cut=f.ships.find(u=>u.rank===rank&&u.breach)?.breach;
  yard.sections=[];
  if(!rank)fighter(yard,f,distant,bomber);
  else if(f.family)alien(yard,f,rank,r);
  else human(yard,f,rank,r);
  if(rank)peelPlates(yard,random(w.seed+'/peel/'+f.side+'/'+rank));
  if(yard.cut)yard.rim=lineCavity(yard,yard.cut);
  return yard.finish();
}
export function turretKinds(f){
  return f.family?['plasma','ion','lance','plasma','ion','lance']:['cannon','flak','rail','cannon','flak','rail'];
}
export function cannon(f,kind=f.family?'plasma':'cannon'){
  const base=new Yard(false),y=new Yard(false);
  const c=f.family?warm:steel;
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

  if(kind==='rail'){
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

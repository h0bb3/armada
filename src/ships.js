import * as T from 'three';
import {random,vec,clamp} from './world.js';

// Geometry is built in ship lengths along +X. Bevelled, tapered sections,
// decks, mechanisms and navigation lamps share one buffer per design.
export function design(world,f,rank,distant=false) {
  const r=random(world.seed+'/hull/'+f.side+'/'+rank);
  const pos=[],norm=[],paint=[],engines=[];
  const primary=new T.Color(f.light), family=f.family;
  const steel=new T.Color(family?0x606f81:0x8c9aaa);
  const dark=new T.Color(0x263344),shadow=new T.Color(0x101b2c);
  const trim=new T.Color(family?0xb7b8ad:0xc2c5c6);
  const color=primary.clone().multiplyScalar(.64);
  const light=primary.clone().multiplyScalar(5.2);
  const white=new T.Color(1.7,1.8,1.9);
  const core=light.clone().lerp(white,.4).multiplyScalar(3.2);
  const a=vec(),b=vec(),c=vec(),n=vec(),edge=vec();
  function face(p,q,s,t,mat,ao=1) {
    a.fromArray(p);b.fromArray(q);c.fromArray(s);
    n.subVectors(b,a).cross(edge.subVectors(c,a)).normalize();
    const arr=t?[p,q,s,p,s,t]:[p,q,s];
    for(const v of arr) {
      pos.push(...v);norm.push(n.x,n.y,n.z);
      paint.push(mat.r*ao,mat.g*ao,mat.b*ao);
    }
  }
  function section(x,y,z,height,width,ch=.68) {
    const h=height/2,w=width/2;
    if(ch===1) return [[x,y+h,z+w],[x,y-h,z+w],[x,y-h,z-w],[x,y+h,z-w]];
    return [[x,y+h,z+w*ch],[x,y+h*ch,z+w],[x,y-h*ch,z+w],[x,y-h,z+w*ch],
      [x,y-h,z-w*ch],[x,y-h*ch,z-w],[x,y+h*ch,z-w],[x,y+h,z-w*ch]];
  }
  function body(start,end,mat,ch=.68){
    const l=section(...start,ch), h=section(...end,ch), count=l.length;
    for(let i=0;i<count;i++){
      const j=(i+1)%count;
      face(l[i],l[j],h[j],h[i],mat,i===3?.79:1);
    }
    for(let i=2;i<count;i++){
      face(l[0],l[i],l[i-1],null,mat,.84);
      face(h[0],h[i-1],h[i],null,mat);
    }
  }
  function box(x,y,z,dx,dy,dz,mat,ch=1){
    body([x-dx/2,y,z,dy,dz],[x+dx/2,y,z,dy,dz],mat,ch);
  }
  function drive(x,y,z,size) {
    const h=size*.88;
    body([x,y,z,h,size],[x+size*1.6,y,z,h*1.27,size*1.4],dark,.46);
    box(x+.07*size,y,z,size*.15,h*1.11,size*1.12,steel,.46);
    box(x-.002,y,z,.005,h*.8,size*.8,shadow,.46);
    box(x-.005,y,z,.005,h*.61,size*.62,core,.46);
    engines.push({x:x-.008,y,z,size});
  }
  if(distant){
    // At a few pixels wide the swept outline and engine colour still read.
    body([-.44,0,0,.19,.24],[.54,.014,0,.024,.044],steel,1);
    for(const s of [-1,1]){
      const tip=(family?.49:.38)*f.arm;
      body([family?-.31:-.42,0,s*tip*.62,.054,tip],[.23,0,s*.102,.032,.067],color,1);
      body([-.44,.128,s*.178,.16,.029],[-.06,.04,s*.102,.053,.04],steel,1);
    }
  }else if(rank===0){
    // Slender dart and swept interceptor.
    body([-.4,0,0,.16,.245],[.54,.014,0,.032,.038],steel,.6);
    body([-.2,.064,0,.091,.132],[.32,.04,0,.042,.09],trim,.63);
    body([-.073,.101,0,.096,.112],[.232,.057,0,.044,.08],new T.Color(0x102541),.38);
    box(-.07,.108,0,.026,.084,.116,dark,.49);
    box(.32,.048,0,.094,.033,.062,color);
    for(const s of [-1,1]){
      const tip=(family?.49:.38)*f.arm, rake=family?-.31:-.42;
      body([rake,0,s*tip*.62,.045,tip],[.23,0,s*.102,.032,.067],steel,1);
      body([rake+.02,.02,s*tip*.88,.013,tip*.26],[.18,.017,s*.126,.012,.027],color,1);
      body([rake,.01,s*tip,.041,.045],[rake+.26,.012,s*tip*.95,.023,.02],trim,1);
      box(rake+.038,.01,s*tip,.023,.047,.05,light);
      body([-.46,.136,s*.178,.174,.022],[-.06,.04,s*.102,.061,.04],steel,1);
      body([-.461,.195,s*.178,.042,.027],[-.331,.142,s*.152,.035,.038],color,1);
      body([-.432,.015,s*.111,.132,.122],[.129,.017,s*.091,.074,.067],dark,.5);
      box(-.346,.015,s*.111,.115,.138,.131,trim,.54);
      box(-.436,.015,s*.111,.013,.081,.082,core,.49);
      engines.push({x:-.447,y:.015,z:s*.111,size:.085});
    }
  } else {
    const wide=f.arm*[1,.74,1.04,1.22,1][rank];
    const tall=rank===3?1.19:rank===4?1:.92;
    const h=.116*tall,w=.172*wide, prow=family?.32:.47;
    // Continuous recessed keel with overlapping armoured facets.
    body([-.46,0,0,h*.88,w*.97],[prow,0,0,h*.53,w*.38],dark);
    body([-.47,0,0,h,w],[.084,0,0,h*.83,w*.88],steel);
    body([.066,0,0,h*.83,w*.88],[prow+.04,.003,0,h*.26,w*.24],trim);
    for(const s of [-1,1]){
      const offset=family?.114:.09;
      const far=rank===4?.168:rank===3?.145:rank===2?.114:.086;
      const wing=far*wide;
      const front=family?.51:rank===4?.375:r.range(.14,.37);
      const back=family?-.31:-.446;
      // Outrigger armour. One faction splits the bow, the other sweeps back.
      body([back,.002,wing*s,.082*tall,.083*wide],
        [front,.006,s*(family?.061:offset*.56),family?.042:.032,family?.054:.04],steel);
      body([-.366,-.004,0,.092,.17*wide],[-.061,-.008,s*wing,.064,.117*wide],dark);
      body([-.32,-.002,s*wing,.085,.089*wide],[-.04,.002,s*wing*.91,.06,.078*wide],trim);
      body([-.39,.002,s*wing,.073,.075*wide],[-.25,.004,s*wing,.102,.094*wide],steel);
      box(-.266,.005,s*wing,.034,.105,.097*wide,color,.63);
      if(family){
        body([.15,.016,s*.09,.048,.057],[.433,.013,s*.069,.042,.05],trim);
        box(.397,.013,s*.072,.03,.046,.054,color,.7);
        box(.49,.007,s*.061,.046,.019,.057,light);
      }else{
        body([-.369,.013,s*wing,.043,.068],[-.19,.01,s*(wing+.066*f.sweep),.032,.049],steel,1);
        body([-.4,.015,s*(wing+.049),.038,.052],[-.178,.012,s*(wing+.067*f.sweep),.028,.051],dark,1);
        box(-.347,.018,s*(wing+.056),.033,.043,.052,color);
      }
      // Flight deck cutouts, bays and engine collars.
      if(rank===4){
        body([-.16,0,s*.142,.024,.072],[.145,.002,s*.116,.022,.062],shadow,1);
        body([-.158,.005,s*.18,.005,.009],[.143,.007,s*.146,.005,.008],light,1);
        for(let i=0;i<12;i++)
          box(-.146+i*.024,.003,s*(.177-i*.00255),.003,.026,.008,steel);
        // Parallel runways with recessed taxi lanes and alternating threshold bars.
        body([-.389,.052,s*.118,.022,.087],[.194,.036,s*.088,.018,.058],dark,1);
        body([-.38,.064,s*.118,.004,.046],[.184,.046,s*.088,.004,.035],shadow,1);
        for(let i=0;i<26;i++){
          const x=-.367+i*.021,y=.067-i*.00068,z=.118-i*.00114;
          box(x,y,z*s,.011,.002,.002,trim);
          for(const j of [-1,1])box(x,y,(z+j*(.021-.00022*i))*s,.005,.002,.002,i%5?light:white);
        }
      }else if(rank===3){
        // Heavy twin spinal cannons and three transverse armour belts.
        body([-.39,.03,s*.082,.096,.082],[.302,.042,s*.065,.063,.071],dark,.43);
        for(let j=0;j<4;j++)box(-.32+j*.103,.045,.079*s,.088,.089,.092,j===1?color:steel,.74);
        body([.085,.049,.074*s,.068,.071],[.31,.048,.067*s,.054,.06],trim,.52);
        box(.39,.045,s*.067,.248,.037,.039,dark,.46);
        box(.494,.045,s*.067,.042,.043,.045,steel,.46);
        box(.516,.045,s*.067,.004,.019,.02,light);
      }else if(rank===2){
        // Cruisers have a broad shoulder and blade-like ventral stabilisers.
        body([-.36,-.021,s*.142,.082,.11],[.126,0,s*.074,.058,.079],steel,.59);
        body([-.31,-.038,s*.136,.133,.026],[.014,-.01,s*.09,.046,.032],trim,1);
        body([-.31,-.088,s*.136,.035,.029],[-.19,-.061,s*.119,.025,.034],color,1);
      }else{
        body([-.18,.004,s*.056,.054,.057],[.54,.006,s*.052,.02,.026],dark,.6);
        box(.489,.006,s*.052,.055,.027,.03,color);
      }
      drive(-.45,0,s*wing,.062);
      drive(-.505,.006,s*.048,.065);
      if(rank>=3)drive(-.49,-.038,s*.039,.034);
      for(let j=0;j<(rank+2);j++){
        const x=-.394+j*(.64/(rank+2));
        body([x,.014,s*w*(.51-.19*(x+.4)),.045,.041],
          [x+.088,.012,s*w*(.5-.19*(x+.4)),.041,.039],j===2?color:steel,1);
        box(x+.01,.009,s*w*(.59-.19*(x+.4)),.046,.006,.02,light);
      }
      // Swept stabilisers and navigation beacons.
      const finTop=(family?.084:.143)*f.fin*[1,.49,.79,.64,1.23][rank];
      body([-.389,finTop*.59,s*wing,.88*finTop,.012],
        [-.18,.031,s*wing*.92,.026,.029],steel,1);
      body([-.39,finTop*.94,s*wing,finTop*.16,.013],[-.319,finTop*.67,s*wing,.015,.017],color,1);
      box(-.389,finTop*1.032,s*wing,.009,.005,.007,light);
      for(let j=0;j<3;j++)box(.27+.029*j,.022,s*.041,.012,.022,.024,j===1?color:dark);
    }
    drive(-.501,.011,0,.042);
    // Stacked bridge, sensor masts, twin gun batteries, varying dorsal blocks.
    const bx=family?-.26:-.171,base=h*.49;
    box(bx,base,0,.277,.051,.114,dark,.72);
    for(let j=0;j<(rank===1?2:4);j++) {
      box(bx-j*.013,base+.023+j*.014,0,.17-j*.03,.016,.092-j*.012,j===2?shadow:steel,.76);
      if(j===2)box(bx-j*.013,base+.023+j*.014,0,.114,.004,.072,light);
    }
    for(let j=0;j<(rank===1?0:5);j++){
      const height=r.range(.033,.098)*(rank===4?1:.58);
      const mx=bx-.055+j*.012;
      box(mx,base+.057+height/2,0,.0024,height,.0024,dark);
      box(mx,base+.058+height,0,.003,.003,.003,j===1?light:steel);
    }
    for(let i=0;i<(rank+1);i++){
      const x=.003+i*.072,y=base*(1.02-x*1.36);
      box(x,y,0,.054,.021,.054,shadow,.56);
      box(x,y+.014,0,.043,.023,.049,steel,.52);
      for(const s of [-1,1])box(x+.037,y+.02,.011*s,.064,.006,.006,dark);
    }
    const count=[0,12,32,105,234][rank];
    for(let i=0;i<count;i++){
      const x=r.range(-.46,.32),z=r.range(-.062,.062)*(1.-(x+.46)*.57);
      const y=base*(.94-Math.max(0,x)*1.25);
      const dx=r.range(.004,.064),dz=r.range(.003,.018),dy=r.range(.004,.023);
      box(x,y,z,dx,dy,dz,r.pick([dark,steel,trim,steel]));
      if(i%3===0)box(x,y+dy*.5,z,dx*.74,.003,dz*.45,dark);
      if(rank>=3 && i%4===0)box(x,y+dy/2,z,dx*.32,.003,dz*.32,i%8?white:color);
    }
  }
  const geo=new T.BufferGeometry();
  for(const [name,arr] of Object.entries({position:pos,normal:norm,color:paint})) geo.setAttribute(name,new T.Float32BufferAttribute(arr,3));
  return {geo,engines};
}
const vert=`
attribute float wreck;
varying vec3 vNormal,vLocal,vColor2,vWorld;
varying float damage;
void main(){
  vLocal=position;vColor2=color;
  vec3 p=position;
  damage=wreck;
  float part=sign(position.x+.038);
  float a=part*wreck*.118;
  mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec3 n=normal;
  if(wreck>0.){
    p.xy=r*p.xy;
    n.xy=r*n.xy;
    p.x+=part*wreck*.021;
    p.y+=part*wreck*.017;
  }
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const frag=`
varying vec3 vNormal,vLocal,vColor2,vWorld;
varying float damage;
uniform vec3 sun,sideColor,burstA,burstB;
uniform float wattA,wattB;
uniform bool screenOutput,small;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float panel(vec2 p){
  vec2 id=floor(p);
  vec2 uv=fract(p);
  float l=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
  float groove=1.-smoothstep(.0,.036,l);
  return .8+.36*hash(id)-groove*.4;
}
vec3 fire(vec3 p,float w,vec3 n){
  vec3 dir=p-vWorld;
  return vec3(1.,.32,.066)*w*(.16+.84*max(dot(normalize(dir),n),0.))/(64.+dot(dir,dir));
}
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=cameraPosition-vWorld;
  float dist=length(v);
  v/=dist;
  float rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
  vec3 col=vColor2;
  float emissive=step(1.2,max(col.x,max(col.y,col.z)));
  if(emissive<.5){
    vec3 light=normalize(sun+vec3(-.32,.84,.12));
    float diff=max(0.,dot(n,light));
    vec3 halfV=normalize(v+light);
    float spec=pow(max(0.,dot(n,halfV)),32.);
    float edge=max(0.,dot(n,normalize(vec3(-.65,.3,.76))));
    vec3 env=vec3(.055,.105,.19)+vec3(.14,.21,.33)*(n.y*.5+.5)+vec3(.045,.07,.095)*edge;
    float details=1.;
    float windows=0.;
    if(!small){
      vec2 uv=vec2(vLocal.x+vLocal.y*.105,vLocal.z+vLocal.y*.82);
      vec2 cells=uv*vec2(56.,184.);
      float lod=1.-smoothstep(.49,1.42,length(fwidth(cells)));
      vec2 decks=vec2(vLocal.x*196.,vLocal.y*200.);
      float port=hash(floor(decks));
      vec2 u=abs(fract(decks)-.5);
      windows=step(.75,port)*step(u.x,.28)*step(u.y,.13)*step(.45,abs(n.z))*lod;
      details=mix(1.,panel(cells)*(.32+.68*panel(cells*vec2(.31,.43))),lod);
      details*=mix(1.,panel(cells*vec2(4.,2.))*.87+.08,lod*lod*.84);
      float rib=abs(fract(vLocal.x*76.)-.5);
      float recess=1.-smoothstep(.006,.026,abs(vLocal.y-.002));
      details*=1.-.49*recess*(.5+.5*step(.14,rib));
    }
    col*=details;
    col*=env+vec3(1.,.81,.63)*diff*1.56;
    col+=mix(vec3(.33,.51,.73),vec3(1.,.9,.75),diff)*spec*details*.67;
    col+=vec3(.13,.21,.3)*rim*(.25+.75*diff);
    col+=windows*mix(sideColor,vec3(1.),.49)*1.28;
    col+=fire(burstA,wattA,n)+fire(burstB,wattB,n);
  }
  col*=max(.09,1.-damage*1.9);
  float fog=1.-exp(-dist*.00044);
  col=mix(col,vec3(.026,.049,.097),fog*(1.-emissive));
  if(screenOutput) col=pow(col/(1.+col),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`;
// Split crossing faces at a plane before uploading the mesh, so a wreck
// opens into two rigid halves rather than stretching its triangles.
function split(geo) {
  const arrays=[[],[],[]], attrs=['position','normal','color'].map(k=>geo.getAttribute(k).array);
  const emit=v=>{for(let j=0;j<3;j++) arrays[j].push(...v.slice(j*3,j*3+3));};
  for(let i=0;i<attrs[0].length;i+=9) {
    const tri=[i,i+3,i+6].map(k=>attrs.flatMap(a=>[a[k],a[k+1],a[k+2]]));
    for(const sign of [-1,1]) {
      const poly=[];
      for(let j=0;j<3;j++){
        const a=tri[j],b=tri[(j+1)%3];
        const d=(a[0]+.038)*sign,e=(b[0]+.038)*sign;
        if(d>=0)poly.push(a);
        if((d>=0)!==(e>=0)){
          const t=d/(d-e), v=a.map((m,k)=>m+(b[k]-m)*t);
          v[0]=-.038+sign*.000001;poly.push(v);
        }
      }
      for(let j=2;j<poly.length;j++){emit(poly[0]);emit(poly[j-1]);emit(poly[j]);}
    }
  }
  for(const [j,key] of ['position','normal','color'].entries())geo.setAttribute(key,new T.Float32BufferAttribute(arrays[j],3));
}
export function armada(scene,w){
  const batches=[], matrix=new T.Matrix4(),scale=vec();
  const common={sun:{value:w.sun},burstA:{value:vec()},burstB:{value:vec()},wattA:{value:0},wattB:{value:0},screenOutput:{value:false}};
  for(const f of w.fleets){
    f.color=new T.Color(f.light);
    for(let model=-1;model<=4;model++){
      const rank=Math.max(model,0),distant=model===-1;
      const units=rank?f.ships.filter(s=>s.rank===rank):f.wings;
      const {geo,engines}=design(w,f,rank,distant);
      if(rank)split(geo);
      const attr=new T.InstancedBufferAttribute(new Float32Array(units.length),1);
      geo.setAttribute('wreck',attr);
      const mat=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,vertexColors:true,
        uniforms:{...common,small:{value:!rank},sideColor:{value:f.color}}});
      const mesh=new T.InstancedMesh(geo,mat,units.length);
      mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      if(!distant)for(const ship of units)ship.engines=engines;
      batches.push({units,mesh,attr,distant});scene.add(mesh);
    }
  }
  return {
    update(t,xr,flashes,eye,height,low){
      common.screenOutput.value=xr;
      for(const [i,key] of ['A','B'].entries()){
        common['watt'+key].value=flashes[i]?.power||0;
        if(flashes[i])common['burst'+key].value.copy(flashes[i].p);
      }
      const detailRange=height/(low?34:17);
      for(const {mesh,units,attr,distant} of batches){
        let n=0;
        for(const u of units){
          const wreck=Math.max(0,t-u.die);
          if(wreck>(u.rank?9:0)) continue;
          if(!u.rank){
            const far=eye.position.distanceToSquared(u.pos)>(u.length*detailRange)**2;
            if(far!==distant)continue;
          }
          const size=u.length*(1-clamp((wreck-6)/3,0,1));
          matrix.compose(u.pos,u.rot,scale.setScalar(size));
          mesh.setMatrixAt(n,matrix);attr.setX(n,wreck);n++;
        }
        mesh.count=n;mesh.instanceMatrix.needsUpdate=attr.needsUpdate=true;
      }
    },
    dispose(){for(const {mesh} of batches){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh.dispose();}}
  };
}

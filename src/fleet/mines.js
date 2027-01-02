import * as T from 'three';
import {vec,smoothstep,TAU} from '../world.js';

// One armoured case with twelve tapered contact horns. All the mines, the
// lights on the tips and the warning band round the waist use one draw call.
function casing(){
  const shell=new T.IcosahedronGeometry(.595,1),horn=new T.BoxGeometry(1,.54,1);
  const position=[],normal=[],part=[],p=vec(),q=new T.Quaternion(),north=vec(0,1,0);
  function add(g,rod){
    const a=g.attributes;
    for(let i=0;i<(g.index?.count??a.position.count);i++){
      const j=g.index?g.index.getX(i):i;
      p.fromBufferAttribute(a.position,j);
      part.push(rod?1+p.y:0);
      if(rod){const width=.21-.2*p.y;p.x*=width;p.z*=width;p.y+=.73;}
      position.push(...p.applyQuaternion(q).toArray());
      normal.push(...p.fromBufferAttribute(a.normal,j).applyQuaternion(q).toArray());
    }
  }
  add(shell,false);
  for(const sign of [-1,1])for(let i=0;i<6;i++){
    const a=i*TAU/5;
    q.setFromUnitVectors(north,i===5?vec(0,sign,0):vec(Math.sin(a),.5,Math.cos(a)).normalize().multiplyScalar(sign));
    add(horn,true);
  }
  shell.dispose();horn.dispose();
  const g=new T.BufferGeometry();
  for(const [name,data,size] of [['position',position,3],['normal',normal,3],['part',part,1]])g.setAttribute(name,new T.Float32BufferAttribute(data,size));
  return g;
}
const vertex=`
attribute float part,beacon;
varying vec3 n;
varying float y,rod,light;
void main(){
  n=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);
  y=position.y;rod=part;light=beacon;
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
}`;
const fragment=`
varying vec3 n;
varying float y,rod,light;
void main(){
  vec3 m=normalize(n);
  float edge=1.-abs(m.z),sun=max(0.,dot(m,vec3(-.49,.72,.49)));
  vec3 metal=vec3(.022,.032,.046)*(.5+sun*2.6)+vec3(.18,.23,.27)*edge*edge;
  vec3 red=vec3(1.,.023,.002)*light;
  float px=max(.003,fwidth(y));
  if(rod>.5){
    metal*=1.08;
    if(rod>1.08)metal=.23*metal+red;
    if(rod<.89)metal+=vec3(.145,.044,.007);
  }else{
    float ring=1.-smoothstep(.087,.087+px,abs(y));
    metal+=red*ring;
  }
  gl_FragColor=vec4(metal,1.);
}`;

const warning=new T.Color(1,.038,.004);
// Only the mines in the record rise out of the field and hit a ship. They
// meet the hull at exactly the point where terrain.js draws the explosion.
export const contact=(h,onHull,p)=>onHull(h.ship,.34,-.03,Math.sin(h.t*9)*.06,p);
export function minefield(scene,w,r,small,bounds){
  const mines=[];
  function lay(at,size,hit){
    mines.push({at,size,hit,phase:r()*TAU,pace:r.range(2,3.8),spin:r.range(.14,.41),tilt:r.range(-1,1)});
  }
  for(const h of w.struck??[])if(h.key==='mines'&&h.ship){
    const at=h.ship.origin.clone();at.x*=.32;at.y-=39;at.z+=r.range(-20,20);
    lay(at,13,h);
  }
  // Beyond the front lines, below the paths of the ships. Give each a
  // silhouette of its own from the steep angle of a phone's overview.
  for(let i=0;i<(small?21:34);i++)for(let j=0;j<20;j++){
    const at=vec(r.range(-105,220),r.range(-164,-104),r.range(-310,310)),size=r.range(8,16);
    if(mines.some(({at:p,size:s})=>(at.z-p.z)**2+(.8*(at.x-p.x)+.6*(at.y-p.y))**2<(s+size+26)**2))continue;
    lay(at,size);break;
  }
  const geo=casing(),beacon=new T.InstancedBufferAttribute(new Float32Array(mines.length),1);
  geo.setAttribute('beacon',beacon);
  const mesh=new T.InstancedMesh(geo,new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment}),mines.length);
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(mesh);
  const model=new T.Object3D(),p=model.position,to=vec();
  return {
    update(t,{dot,onHull}){
      mesh.count=0;
      for(const m of mines){
        if(m.hit&&t>=m.hit.t)continue;
        const k=m.phase+t*m.spin;
        p.copy(m.at);p.y+=Math.sin(k*1.7)*5;p.z+=Math.cos(k)*6;
        const closing=m.hit?smoothstep(t,m.hit.t-1.25,m.hit.t):0;
        if(closing)p.lerp(contact(m.hit,onHull,to),closing);
        const size=m.size*smoothstep(bounds.depth(p),m.size*2,m.size*6);if(!size)continue;
        const pulse=Math.max(0,Math.sin(t*m.pace+m.phase))**6,light=.57+1.52*pulse+2*closing;
        model.rotation.set(m.tilt+.43*Math.sin(k),k,m.phase+k*.36);
        model.scale.setScalar(size);model.updateMatrix();
        mesh.setMatrixAt(mesh.count,model.matrix);beacon.setX(mesh.count++,light);
        dot(p,size*3.1,warning,.21*light);
      }
      mesh.instanceMatrix.needsUpdate=beacon.needsUpdate=true;
    },
    dispose(){scene.remove(mesh);geo.dispose();mesh.material.dispose();mesh.dispose();}
  };
}

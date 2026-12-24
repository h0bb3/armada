import * as T from 'three';
import {ribbonVert,ribbonFrag} from '../effects.js';
import {instanceUpload} from '../instances.js';

// Light drawn over a hull, or in the empty place where one used to be. It
// takes the real plating and leaves out the pieces that are not meant.
const vertex=`
attribute float zone;
uniform vec4 quat;uniform vec3 shift;uniform int mask[6];uniform float worn;
varying vec3 vN,vW,vL;
vec3 turned(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){
  float code=zone<0.?-zone-1.:zone,tag=floor(code/4096.),area=code-tag*4096.;
  int id=max(int(tag)-1,0);
  if(zone<0.||area>31.5||((mask[id/30]>>(id%30))&1)==0){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 p=position+normal*.0011;
  p.y+=sin(10.*position.x-.65)*.012*worn;
  p=turned(p,quat)+shift;
  vec4 world=modelMatrix*vec4(p,1.);
  vN=normalize(mat3(modelMatrix)*turned(normal,quat));vW=world.xyz;vL=position;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragment=`
uniform vec3 ink;uniform float power,fill,scan,time;
varying vec3 vN,vW,vL;
void main(){
  vec3 v=normalize(cameraPosition-vW);
  float edge=1.-abs(dot(normalize(vN),v));
  float rim=pow(clamp(edge,0.,1.),2.6);
  float lines=.55+.45*sin(vL.x*420.-time*2.4);
  float sweep=exp(-abs(fract(vL.x*.8-time*.22)-.5)*22.);
  float light=(fill+rim)*mix(1.,lines,scan)+scan*sweep*.35;
  gl_FragColor=vec4(ink*light*power,1.);
}`;
const all=Array(6).fill((1<<30)-1),none=new T.Quaternion(),zero=new T.Vector3();
export function ghost(scene){
  const uniforms={quat:{value:none.clone()},shift:{value:zero.clone()},mask:{value:[...all]},worn:{value:0},
    ink:{value:new T.Color()},power:{value:0},fill:{value:.05},scan:{value:0},time:{value:0}};
  const mesh=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  mesh.frustumCulled=false;mesh.renderOrder=8;mesh.visible=false;scene.add(mesh);
  return {
    hide(){mesh.visible=false;},
    // frame: {pos,rot} of the ship. part: {q,offset,ids} to draw one section.
    show(u,frame,{color,power=1,fill=.05,scan=0,time=0,part=null}){
      mesh.visible=power>.004;
      if(!mesh.visible)return;
      mesh.geometry=u.model.geo;
      mesh.position.copy(frame.pos);mesh.quaternion.copy(frame.rot);mesh.scale.setScalar(u.length);
      uniforms.quat.value.copy(part?part.q:none);uniforms.shift.value.copy(part?part.offset:zero);
      const mask=uniforms.mask.value;
      if(part){mask.fill(0);for(const i of part.ids)mask[Math.floor(i/30)]|=1<<i%30;}
      else for(let i=0;i<6;i++)mask[i]=all[i];
      uniforms.worn.value=part?1:0;
      uniforms.ink.value.set(color);uniforms.power.value=power;uniforms.fill.value=fill;uniforms.scan.value=scan;uniforms.time.value=time;
    }
  };
}

// The way that a section has come, one dash to a second.
export function trail(scene,most=1100){
  const geo=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(1,1),fields={};
  geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);
  for(const [name,n] of [['from',3],['to',3],['ink',3],['props',2]]){
    fields[name]=new T.InstancedBufferAttribute(new Float32Array(most*n),n);
    fields[name].setUsage(T.DynamicDrawUsage);geo.setAttribute(name,fields[name]);
  }
  const uniforms={height:{value:800}};
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({vertexShader:ribbonVert,fragmentShader:ribbonFrag,uniforms,transparent:true,
    depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true}));
  mesh.frustumCulled=false;mesh.renderOrder=7;scene.add(mesh);
  const send=instanceUpload(mesh,Object.values(fields)),c=new T.Color();
  return {
    hide(){geo.instanceCount=0;send(0);},
    show(path,tau,color,height,power=1){
      uniforms.height.value=height;
      let n=0;
      for(let i=1;i<path.length&&n<most;i++){
        const a=path[i-1],b=path[i];
        if(a.t%1>.62)continue;
        const past=a.t>=tau,near=Math.exp(-Math.abs(a.t-tau)*.12);
        c.set(color).multiplyScalar(power*(past?.24+.5*near:.12+.42*near));
        fields.from.setXYZ(n,a.p.x,a.p.y,a.p.z);fields.to.setXYZ(n,b.p.x,b.p.y,b.p.z);
        fields.ink.setXYZ(n,c.r,c.g,c.b);fields.props.setXY(n,.16,0);n++;
      }
      geo.instanceCount=n;send(n);
    }
  };
}

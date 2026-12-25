import * as T from 'three';
import {vec} from './world.js';
import {noiseCode} from './sky.js';
import {strainCode} from './strain.js';

// A cloaked ship. Its own plates dissolve (hullMaterial), and what is left is
// drawn here into a picture of its own: how far it bends the light behind it,
// and the shimmer along its edges. The last pass of the camera reads that.
const smooth=(x,a,b)=>{const q=Math.min(1,Math.max(0,(x-a)/(b-a)));return q*q*(3-2*q);};
// How hidden a ship is, 0 to 1. It fades out in a second and is back in sight
// just as its first shot leaves.
export function veiled(u,t){
  if(!u.veils||t>=u.die)return 0;
  let c=0;
  for(const v of u.veils)if(t>v.from&&t<v.until+.15)c=Math.max(c,smooth(t,v.from,v.from+1)*(1-smooth(t,v.until-.35,v.until+.12)));
  return c;
}
const vertexShader=`
attribute float zone;
uniform vec2 worn;
varying vec3 vLocal,vNormal,vWorld;
${strainCode}
void main(){
  float area=zone;
  if(abs(zone)>4095.){float code=zone<0.?-zone-1.:zone;code=mod(code,4096.);area=zone<0.?-1.-code:code;}
  // Decks and cuts inside the hull are never seen on a living ship.
  if(area<0.||area>31.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 p=position,n=normal;vLocal=p;
  if(worn.x>0.){
    vec3 s=normalize(cross(n,abs(n.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),q=cross(n,s);
    p=strained(position,worn.x,worn.y);
    n=normalize(cross(strained(position+s*.002,worn.x,worn.y)-p,strained(position+q*.002,worn.x,worn.y)-p));
  }
  vec4 world=modelMatrix*vec4(p,1.);
  vNormal=mat3(modelMatrix)*n;vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragmentShader=noiseCode+`
uniform float hidden,time,reach,side;
uniform vec4 cut;
uniform float bow;
uniform vec2 size;
uniform sampler2D sceneDepth;
varying vec3 vLocal,vNormal,vWorld;
void main(){
  if(cut.w>0.&&(distance(vLocal,cut.xyz)<cut.w||bow>.5&&vLocal.x>cut.x))discard;
  if(texture2D(sceneDepth,gl_FragCoord.xy/size).r<gl_FragCoord.z-.00002)discard;
  vec3 n=normalize(vNormal),v=normalize(cameraPosition-vWorld);
  float graze=1.-clamp(abs(dot(n,v)),0.,1.);
  float flow=noise3(vLocal*vec3(7.,17.,17.)+vec3(time*.55,0.,time*.3));
  float band=max(0.,sin(vLocal.x*21.-time*2.3+flow*7.));
  vec2 bend=(mat3(viewMatrix)*n).xy*reach*(.35+.65*graze)*(.7+.6*flow);
  float light=hidden*(.012+.62*graze*graze*graze*(.35+.75*flow)+.1*band*band*band*band*(.25+graze));
  gl_FragColor=vec4(bend*hidden,side<.5?light:0.,side<.5?0.:light);
}`;
export function veils(noise){
  const scene=new T.Scene(),list=[],shared={randomMap:{value:noise},time:{value:0},size:{value:new T.Vector2()},sceneDepth:{value:null}},away=vec();
  return {scene,shared,any:false,
    add(u,geo){
      const uniforms={...shared,hidden:{value:0},reach:{value:0},side:{value:u.f.side},worn:{value:new T.Vector2()},cut:{value:new T.Vector4()},bow:{value:0}};
      const mesh=new T.Mesh(geo,new T.ShaderMaterial({vertexShader,fragmentShader,uniforms}));
      mesh.frustumCulled=false;scene.add(mesh);list.push({u,mesh,uniforms});
    },
    update(t,eye,where){
      this.any=false;shared.time.value=t%1000;
      for(const {u,mesh,uniforms} of list){
        const c=veiled(u,t);mesh.visible=c>.001&&where(u,mesh.position);
        if(!mesh.visible)continue;
        this.any=true;
        mesh.quaternion.copy(u.rot);mesh.scale.setScalar(u.length);
        const far=Math.max(1,away.subVectors(mesh.position,eye.position).length());
        uniforms.hidden.value=c;uniforms.reach.value=Math.min(.05,.07*u.length*eye.projectionMatrix.elements[5]/far);
        // The same steps as the hull has (pack in strain.js).
        uniforms.worn.value.set(Math.round(Math.min(1,u.strain??0)*255)/255,(u.dent??0)%16);
      }
      return list;
    },
    dispose(){for(const {mesh} of list){scene.remove(mesh);mesh.material.dispose();}list.length=0;}
  };
}

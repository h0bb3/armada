import * as T from 'three';
import {random,vec} from './world.js';
import {noiseCode,quadVert,skyCoord} from './sky.js';

// The look of the ships, unless ?look=classic. Physically based metal and paint, plating whose
// size follows the ship and not the model, light from the sky around it, and
// a volume of ambient shade per hull. The ordinary look shares none of this.

// Closer to a hot filament than to neon: the same brightness, less colour.
export function muted(color,share=.38){
  const light=color.r*.2126+color.g*.7152+color.b*.0722;
  return color.lerp(new T.Color(light*1.04,light,light*.95),share);
}

// How light becomes a colour on the screen. A battle (cinema.js) and the ships of
// the interface (fleet/dock.js) share it, or the same ship looks like two.
export const filmed=`vec3 filmed(vec3 c){
  c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.2);
  // Film cannot hold a bright, pure colour. It goes towards white.
  float peak=max(c.r,max(c.g,c.b));
  c=max(vec3(0.),mix(c,vec3(peak)*vec3(1.,.97,.93),.55*smoothstep(.7,5.,peak))*1.05);
  c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  return pow(c,vec3(.456))+vec3(.002,.003,.012);
}
`;

// ---- Plating. Two tileable maps, drawn once: slope, roughness and height in
// the first; tone, bare metal, lit windows and dirt in the second.
function drawPlates(size){
  const k=size/1024,r=random('dry dock'),stencil=random('paint shop');
  const make=()=>{const c=document.createElement('canvas');c.width=c.height=size;return c.getContext('2d',{alpha:false});};
  const shape=make(),stuff=make();
  shape.fillStyle='rgb(120,128,120)';stuff.fillStyle='#000';
  shape.fillRect(0,0,size,size);stuff.fillRect(0,0,size,size);
  // Wrap round the edges, so that the tile repeats without a seam.
  function rect(g,x,y,w,h,style){
    g.fillStyle=style;x=Math.round(x*k);y=Math.round(y*k);w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));
    for(const dx of x+w>size?[0,-size]:[0])for(const dy of y+h>size?[0,-size]:[0])g.fillRect(x+dx,y+dy,w,h);
  }
  const plate=(x,y,w,h,level,tone,rough)=>rect(shape,x,y,w,h,`rgb(${level|0},${tone|0},${rough|0})`);
  function panel(x,y,w,h,depth,level,tone,rough){
    const seam=depth>1?1.1:.6; // the joint
    plate(x,y,w,h,level-(depth>1?44:20),tone-(depth>1?20:7),180);
    plate(x+seam,y+seam,w-seam*2,h-seam*2,level,tone,rough);
    if(depth&&w*h>900&&r()<.86){
      const across=w>h?r()<.8:r()<.2,f=r.range(.28,.72);
      const next=()=>[level+r.range(-13,13),tone+r.range(-7,7),rough+r.range(-34,34)];
      if(across){panel(x+1,y+1,w*f-1,h-2,depth-1,...next());panel(x+w*f,y+1,w*(1-f)-1,h-2,depth-1,...next());}
      else{panel(x+1,y+1,w-2,h*f-1,depth-1,...next());panel(x+1,y+h*f,w-2,h*(1-f)-1,depth-1,...next());}
      return;
    }
    const kind=r();
    if(w>16&&h>10){
      if(kind<.1){ // louvres
        for(let i=3;i<w-4;i+=3)plate(x+i,y+3,1.4,h-6,level-50,tone-46,205);
      }else if(kind<.22){ // machinery in a well
        plate(x+3,y+3,w-6,h-6,level-58,tone-40,205);
        for(let i=0;i<w*h/46;i++){
          const a=r.range(2,Math.min(13,w*.4)),b=r.range(1.5,Math.min(8,h*.4));
          plate(x+4+r()*Math.max(0,w-8-a),y+4+r()*Math.max(0,h-8-b),a,b,level-r.range(4,50),tone-r.range(5,45),r.range(105,200));
        }
      }else if(kind<.34){ // a hatch
        const a=Math.min(w,h)*.5;
        plate(x+w/2-a/2-1,y+h/2-a/2-1,a+2,a+2,level-40,tone-24,180);plate(x+w/2-a/2,y+h/2-a/2,a,a,level+12,tone+5,rough-10);
      }else if(kind<.42){ // pipes along the joint
        for(let i=0;i<3;i++)plate(x+2,y+3+i*3,w-4,1.6,level+32,tone-10,rough-20);
      }else if(kind<.49){ // unpainted
        rect(stuff,x+1.2,y+1.2,w-2.4,h-2.4,'rgb(150,0,0)');
      }
    }
    // Stencils. Marks that read the same mirrored, as each side shows the other's.
    const ink=stencil();
    if(w>34&&h>14&&ink<.2){
      const a=x+w*.5,b=y+h*.5,paint=tone+(ink<.1?74:-64);
      if(ink<.05)for(let i=-3;i<4;i++)plate(a+i*4.2-1,b-3.2,1.9,6.4,level,paint,rough); // bars
      else if(ink<.1){plate(a-7,b-4.4,14,1,level,paint,rough);plate(a-7,b+3.4,14,1,level,paint,rough);plate(a-7,b-4.4,1,8.8,level,paint,rough);plate(a+6,b-4.4,1,8.8,level,paint,rough);plate(a-1.2,b-1.8,2.4,3.6,level,paint,rough);}
      else if(ink<.15)for(let i=0;i<w-8;i+=6.4)plate(x+4+i,y+h-5.4,3.2,2.2,level,paint,rough); // a dashed walkway
      else{plate(a-.7,b-5,1.4,10,level,paint,rough);plate(a-5,b-.7,10,1.4,level,paint,rough);} // a lifting point
    }
    if(r()<.6)for(let i=3;i<w-3;i+=5.2)for(const e of [2.6,h-3.6])plate(x+i,y+e,.8,.8,level-18,tone-6,150);
  }
  for(let y=0;y<1024;){
    const h=Math.min(1024-y,r.range(38,120));
    let x=r()*160;const end=x+1024;
    while(x<end-1){
      let w=r.range(70,260);if(end-x-w<60)w=end-x;
      panel(x%1024,y,w,h,3,128+r.range(-16,16),128+r.range(-15,15),r.range(92,152));
      x+=w;
    }
    // A deck of windows, dark and lit, under some of the rows.
    if(h>60&&r()<.62){
      const at=y+h*.5;
      for(let i=0;i<1024;){
        const run=r.range(18,120);
        if(r()<.42)for(let j=0;j<run;j+=4.1){
          plate(i+j,at,2.6,1.7,70,70,60);
          if(r()<.56)rect(stuff,(i+j)%1024,at,2.4,1.5,`rgb(0,${120+r()*135|0},0)`);
        }
        i+=run+r.range(10,130);
      }
    }
    y+=h;
  }
  return [shape.canvas,stuff.canvas];
}
const plateFrag=noiseCode+`
varying vec2 vUv;
uniform sampler2D shape,stuff;
uniform float texel;
uniform bool second;
float at(vec2 d){return textureLod(shape,vUv+d*texel,0.).r;}
// Noise that repeats with the tile.
float grain(vec2 p,float n){
  vec2 a=p*n,i=floor(a),f=a-i;f*=f*(3.-2.*f);
  #define cell(d) texelFetch(randomMap,ivec2(mod(i+d,n))&255,0).r
  return mix(mix(cell(vec2(0.)),cell(vec2(1.,0.)),f.x),mix(cell(vec2(0.,1.)),cell(vec2(1.)),f.x),f.y);
  #undef cell
}
void main(){
  vec4 s=textureLod(shape,vUv,0.);
  float wide=textureLod(shape,vUv,3.5).r,far=textureLod(shape,vUv,5.5).r;
  float dust=.5*grain(vUv,256.)+.3*grain(vUv.yx,512.)+.2*grain(vUv,1024.);
  float cloud=.6*grain(vUv+.3,32.)+.4*grain(vUv.yx,64.);
  if(!second){
    vec2 slope=vec2(at(vec2(-1.,0.))-at(vec2(1.,0.)),at(vec2(0.,-1.))-at(vec2(0.,1.)));
    slope+=.5*vec2(at(vec2(-1.,1.))-at(vec2(1.,1.)),at(vec2(1.,-1.))-at(vec2(1.,1.)));
    slope+=(vec2(grain(vUv,512.),grain(vUv.yx,512.))-.5)*.05;
    gl_FragColor=vec4(clamp(slope*1.15,-1.,1.)*.5+.5,clamp(s.b+(dust-.5)*.24+(cloud-.5)*.2,0.,1.),s.r);
  }else{
    vec4 m=textureLod(stuff,vUv,0.);
    // Raised edges lose their paint first. Dirt gathers in the joints and
    // runs along the hull from them.
    float edge=clamp((s.r-wide)*4.5,0.,1.),hollow=clamp((far-s.r)*3.2,0.,1.);
    float run=textureLod(shape,vUv-vec2(.006,0.),4.).r;
    float dirt=clamp(hollow*.9+max(0.,far-run)*3.+(cloud-.52)*.8,0.,1.);
    float scratch=step(.972,grain(vUv*vec2(1.,8.),128.))*step(.55,cloud);
    gl_FragColor=vec4(s.g,clamp(m.r+smoothstep(.34,.62,edge*(.35+dust))*.9+scratch*.6,0.,1.),m.g,dirt);
  }
}`;
function bakeTo(renderer,target,fragmentShader,uniforms,layer){
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader:quadVert,fragmentShader,depthTest:false,depthWrite:false}));
  quad.frustumCulled=false;
  const prev=renderer.getRenderTarget(),stereo=renderer.xr.enabled;
  try{
    renderer.xr.enabled=false;
    for(let i=0;i<(layer?.count??1);i++){
      if(layer)uniforms[layer.name].value=(i+.5)/layer.count;
      renderer.setRenderTarget(target,layer?i:0);renderer.render(quad,new T.Camera());
    }
  }finally{
    renderer.setRenderTarget(prev);renderer.xr.enabled=stereo;
    quad.material.dispose();quad.geometry.dispose();
  }
}
export function plating(renderer,noise,small){
  const size=small?1024:2048,sources=drawPlates(size).map(c=>{
    const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
    t.flipY=false;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;return t;
  });
  const maps=[false,true].map(second=>{
    const target=new T.WebGLRenderTarget(size,size,{depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,
      minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,anisotropy:small?2:8});
    bakeTo(renderer,target,plateFrag,{shape:{value:sources[0]},stuff:{value:sources[1]},randomMap:{value:noise},texel:{value:1/size},second:{value:second}});
    return target.texture;
  });
  for(const s of sources)s.dispose();
  return {relief:maps[0],stock:maps[1]};
}

// ---- The surroundings, for reflections and fill light. Small, soft and in
// HDR: the nebula, the lit side of the planet and the glow round the star.
const mirrorFrag=skyCoord+`
varying vec2 vUv;
uniform sampler2D deepMap;
uniform vec3 sun,planet,starColor,tint,surface,cloud;
uniform float size;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 gas=textureLod(deepMap,coord(d),3.).rgb;
  vec3 col=gas*gas*1.15+vec3(.006,.009,.014);
  float q=dot(d,planet),h=length(d*q-planet)/size;
  if(q>0.&&h<1.){
    vec3 n=(d*q-planet)/size-d*sqrt(max(0.,1.-h*h));
    float lit=max(0.,dot(n,normalize(sun-planet*.74+vec3(.04,.19,0.))));
    col=mix(mix(surface,tint,.4),cloud,.35)*lit*1.15+tint*.02;
  }
  float s=max(0.,dot(d,sun));
  col+=starColor*(1.1*pow(s,90.)+.16*pow(s,9.));
  gl_FragColor=vec4(col,1.);
}`;
export function mirror(renderer,uniforms){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
  const target=new T.WebGLRenderTarget(256,128,{depthBuffer:false,type:hdr?T.HalfFloatType:T.UnsignedByteType,wrapS:T.RepeatWrapping,
    minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  bakeTo(renderer,target,mirrorFrag,uniforms);
  return target;
}

// ---- Ambient shade. How much of the sky each point in and around a hull can
// see, from 32 directions, in a small 3D texture that all ships of a class use.
const ways=32,columns=8;
const shadeFrag=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${ways}],top[${ways}],ahead[${ways}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${ways};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${columns}),float(i/${columns}));
    float seen=textureLod(depths,(tile+at)/vec2(${columns}.,${ways/columns}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${ways}.);
}`;
export function shade(renderer,model,small){
  const {geo,solids}=model,box=new T.Box3();
  for(const s of solids)box.union(s.box);
  box.expandByScalar(.03);
  const size=box.getSize(vec()),cell=small?.016:.0105;
  const dims=['x','y','z'].map(k=>Math.max(8,Math.ceil(size[k]/cell)));
  const reach=.78,tile=small?96:176,depths=new T.WebGLRenderTarget(tile*columns,tile*ways/columns,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,
    depthTexture:new T.DepthTexture(tile*columns,tile*ways/columns,T.UnsignedIntType)});
  const camera=new T.OrthographicCamera(-reach,reach,reach,-reach,0,reach*2),mat=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;
  const side=[],top=[],ahead=[],prev=renderer.getRenderTarget(),stereo=renderer.xr.enabled,auto=renderer.autoClear;
  // Leave out the bent plates and cavity walls, which wait for the breakup.
  const range={...geo.drawRange};geo.setDrawRange(0,solids.at(-1).end);
  try{
    renderer.xr.enabled=false;renderer.setRenderTarget(depths);renderer.clear();renderer.autoClear=false;
    for(let i=0;i<ways;i++){
      const y=1-(i+.5)*2/ways,a=i*2.39996,h=Math.sqrt(1-y*y);
      camera.position.set(Math.cos(a)*h,y,Math.sin(a)*h).multiplyScalar(reach);
      camera.up.set(Math.abs(y)>.9?1:0,Math.abs(y)>.9?0:1,0);camera.lookAt(0,0,0);camera.updateMatrixWorld();
      const m=[vec(),vec(),vec()];camera.matrixWorld.extractBasis(...m);
      side.push(m[0]);top.push(m[1]);ahead.push(m[2].negate());
      depths.viewport.set((i%columns)*tile,Math.floor(i/columns)*tile,tile,tile);
      renderer.setRenderTarget(depths);renderer.render(mesh,camera);
    }
  }finally{renderer.autoClear=auto;renderer.setRenderTarget(prev);renderer.xr.enabled=stereo;geo.setDrawRange(range.start,range.count);mat.dispose();}
  const target=new T.WebGL3DRenderTarget(...dims,{depthBuffer:false,format:T.RedFormat});
  const tex=target.texture;tex.minFilter=tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;tex.wrapR=tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
  bakeTo(renderer,target,shadeFrag,{depths:{value:depths.depthTexture},lo:{value:box.min},hi:{value:box.max},side:{value:side},top:{value:top},
    ahead:{value:ahead},layer:{value:0},reach:{value:reach}},{name:'layer',count:dims[2]});
  depths.depthTexture.dispose();depths.dispose();
  return {target,lo:box.min,size:box.getSize(vec())};
}

// ---- Cast hulls have rounded plating. Average the normals of faces that
// meet at a shallow angle, and keep every real edge.
export function soften(geo,limit){
  const p=geo.attributes.position.array,n=geo.attributes.normal.array,zone=geo.attributes.zone.array,near=new Map(),cos=Math.cos(limit);
  const name=i=>Math.round(p[i*3]*8e3)+','+Math.round(p[i*3+1]*8e3)+','+Math.round(p[i*3+2]*8e3);
  const names=Array.from(zone,(z,i)=>z<0||z>31?null:name(i));
  names.forEach((key,i)=>{if(key){const list=near.get(key);if(list)list.push(i);else near.set(key,[i]);}});
  const out=n.slice();
  for(const list of near.values())for(const i of list){
    let x=0,y=0,z=0;
    for(const j of list){
      if(n[i*3]*n[j*3]+n[i*3+1]*n[j*3+1]+n[i*3+2]*n[j*3+2]<cos)continue;
      x+=n[j*3];y+=n[j*3+1];z+=n[j*3+2];
    }
    const l=Math.hypot(x,y,z)||1;out[i*3]=x/l;out[i*3+1]=y/l;out[i*3+2]=z/l;
  }
  n.set(out);geo.attributes.normal.needsUpdate=true;
}

// How each fleet is built: share of bare metal, roughness, how much of its
// colour the paint keeps, and how bright it is.
export const makes=[new T.Vector4(.3,.43,.86,.8),new T.Vector4(.24,.46,.9,.76),new T.Vector4(.6,.2,.8,.7)];
// How much of the plating shows: riveted plates, cast shells, polished stone.
export const seams=[1,.6,.5];
// Tiles of plating along a hull. Not in proportion to the length: a carrier
// shows many more plates than an escort, and reads as large. Turrets are drawn
// at the scale of their ship, and so get plates of the same size as its deck.
export const realVertex='tile=max(.9,.27*pow(length(instanceMatrix[0].xyz),.62));';

export const realHead=skyCoord+`
precision highp sampler3D;
uniform sampler2D relief,stock,around;
uniform sampler3D shadeMap;
uniform vec3 shadeLo,shadeSize;
uniform vec4 make;
uniform float seam;
varying float tile;
uniform bool shaded;
vec3 surroundings(vec3 d,float blur){return textureLod(around,coord(d),blur).rgb;}
// Split-sum approximation of the reflected share (Karis).
vec2 reflected(float nv,float rough){
  vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float a=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;
  return vec2(-1.04,1.04)*a+r.zw;
}
vec3 glint(vec3 n,vec3 v,vec3 l,float rough,vec3 f0){
  vec3 h=v+l;h/=max(length(h),1e-3);
  float nl=max(dot(n,l),0.),nv=max(dot(n,v),.02),nh=max(dot(n,h),0.),a=rough*rough,a2=a*a;
  float d=nh*nh*(a2-1.)+1.;
  float vis=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-4);
  return min(vec3(2.4),(f0+(1.-f0)*pow(clamp(1.-dot(v,h),0.,1.),5.))*(a2/(3.1416*d*d+1e-6))*vis*nl);
}
float sunlight(){
  // Further off the plating where the light only grazes it. Each tap weighs
  // the texels under it, which turns the steps along an edge into a soft line.
  float slant=1.-max(0.,dot(normalize(rawNormal),normalize(-vec3(shadow[0].z,shadow[1].z,shadow[2].z))));
  vec3 p=(shadow*vec4(vLocal+normalize(rawNormal)*(.0016+.0034*slant),1.)).xyz*.5+.5;
  ivec2 size=textureSize(depthMap,0);
  vec2 at=p.xy*vec2(size)-.5,cell=floor(at+.5),f=at+.5-cell;
  float o=0.;
  for(int x=0;x<3;x++)for(int y=0;y<3;y++){
    float weight=(x==0?1.-f.x:x==1?1.:f.x)*(y==0?1.-f.y:y==1?1.:f.y);
    o+=weight*step(p.z-.0004,texelFetch(depthMap,clamp(ivec2(cell)+ivec2(x-1,y-1),ivec2(0),size-1),0).r);
  }
  return o*.25;
}
`;
// Takes the place of the panels and lamps in the ordinary hull shader. Sets
// plate and fine, which the wounds, embers and cuts below still read.
export const realBody=`
  }else if(lamp<.5){
    vec3 dp1=dFdx(vWorld),dp2=dFdy(vWorld);
    vec3 flat3=cross(dFdx(vLocal),dFdy(vLocal)),absN=abs(flat3)/max(length(flat3),1e-20);
    vec2 uv=absN.x>max(absN.y,absN.z)?vLocal.zy:absN.y>absN.z?vLocal.xz:vLocal.xy;
    if(lip>0.||internalFace>.5)n=normalize(cross(dp1,dp2));
    uv*=tile;
    // Read far out of focus, the plating turns into broad cut faces: stone has
    // no hatches, louvres or rivets.
    float blur=gem?4.2:0.;
    vec4 rough1=texture2D(relief,uv,blur),stock1=texture2D(stock,uv,blur);
    const vec4 evenRelief=vec4(.5,.5,.47,.5),evenStock=vec4(.5,0.,0.,.12);
    rough1=mix(evenRelief,rough1,seam);stock1=mix(evenStock,stock1,seam);
    vec4 rough2=vec4(.5,.5,.5,.5),stock2=vec4(.5,0.,0.,0.);
    if(!small||reflections){rough2=texture2D(relief,uv.yx*4.7+.37,blur);stock2=texture2D(stock,uv.yx*4.7+.37,blur);
      rough2=mix(evenRelief,rough2,seam);stock2=mix(evenStock,stock2,seam);}
    plate=vec4(rough1.a,stock1.r,rough1.b,stock1.g);fine=vec4(rough2.a,stock2.r,rough2.b,stock2.g);
    // Slopes of both layers in the frame of the surface.
    vec2 slope=(rough1.xy-.5)*2.+(rough2.yx-.5)*.9;
    vec2 st1=dFdx(uv),st2=dFdy(uv);
    vec3 q1=cross(dp2,n),q0=cross(n,dp1),tu=q1*st1.x+q0*st2.x,tv=q1*st1.y+q0*st2.y;
    vec3 even=n;
    float stretch=max(dot(tu,tu),dot(tv,tv));
    if(stretch>0.)n=normalize(n-(tu*slope.x+tv*slope.y)*inversesqrt(stretch)*1.05*sign(dot(cross(dp1,dp2),even)));
    float nv=clamp(dot(n,v),.02,1.);
    // Shade from the hull itself. Open corners also tell where paint wears.
    float open=.75,corner=0.;
    if(shaded){
      float seen=texture(shadeMap,(vLocal+even0*.013-shadeLo)/shadeSize).r;
      open=clamp(seen*1.85-.05,.03,1.);corner=smoothstep(.55,.74,seen);
      if(damage>0.)open=max(open,.3);
    }
    float dirt=max(stock1.a*.95,stock2.a*.6);
    float weather=noise3(vLocal*vec3(5.,23.,23.)+tile),strata=.5,grit=.5;
    if(gem){
      // Clouds and layers inside the stone, and no bare metal.
      weather=smoothstep(.15,.85,.45*weather+.55*noise3(vLocal*vec3(17.,61.,31.)+weather*3.2));
      stock1.g=0.;stock2.g=0.;
      // Strata and mineral grain, as fine on a large ship as on a small one.
      strata=noise3(vLocal*tile*vec3(5.,44.,17.)+weather*1.7);
      grit=noise3(vLocal*tile*vec3(83.,97.,89.));
      n=normalize(n+(vec3(grit,strata,weather)-.5)*vec3(.05,.1,.07));
    }
    float soot=smoothstep(-.3,-.5,vLocal.x)*.55*(1.-.5*weather);
    // Whole sections were painted in different yards and years, and exhaust
    // and leaks have run aft along the plating.
    float yard=.5,streak=.5;
    if(!gem){
      vec2 lot=uv*vec2(.83,1.31);
      yard=noise3(vec3(floor(lot+.35*sin(floor(lot.yx)*2.3)),7.)*3.7+.5);
      streak=noise3(vec3(vLocal.x*tile*2.1,vLocal.yz*tile*37.))*.6+noise3(vec3(vLocal.x*tile*5.3,vLocal.yz*tile*83.))*.4;
      dirt=min(1.,dirt+.55*smoothstep(.52,.8,streak)*(.4+.6*weather));
    }
    float value=dot(base,vec3(.2126,.7152,.0722));
    vec3 paint=mix(vec3(value),base,make.z)*make.w*mix(1.,.085/max(value,.02),.5);
    paint*=(.6+.8*stock1.r)*(.8+.4*stock2.r)*mix(.72,gem?1.55:1.28,weather)*(gem?.8:1.);
    if(!gem)paint*=.74+.52*yard;
    if(gem)paint*=(.6+.8*strata)*(.9+.2*grit);
    // A refitted ship has belts of polished armour round the hull, more of them
    // for every refit, and lamps set into the joints beside them.
    float belts=0.,lamps=0.,near=max(absN.y,absN.z)*smoothstep(.75,.45,absN.x)*step(internalFace,.5);
    if(refit>.5){
      float every=refit>1.5?6.:4.,at=(vLocal.x+.03)*every,far=abs(fract(at)-.5)/every,px=fwidth(vLocal.x)*.75+1e-5;
      float rim=refit>2.5?.026:.019;
      belts=near*(1.-smoothstep(rim-px,rim+px,far));
      float lane=absN.y>absN.z?vLocal.z:vLocal.y,cell=abs(fract(lane*(refit>1.5?46.:34.))-.5),fine=fwidth(lane)*46.;
      float line=1.-smoothstep(.0021,.0021+px+.0008,abs(far-rim-.0052));
      lamps=near*line*mix(1.-smoothstep(.24,.33,cell),.55,smoothstep(.25,.8,fine));
      // From the second on, a row of lamps along the hull as well.
      if(refit>1.5&&absN.y<absN.z){
        float py=fwidth(vLocal.y)+1e-5,run=abs(vLocal.y-.004),dash=abs(fract(vLocal.x*58.)-.5),soft=smoothstep(.25,.8,fwidth(vLocal.x)*58.);
        lamps=max(lamps,near*(1.-smoothstep(.0016,.0016+py+.0006,run))*mix(1.-smoothstep(.2,.3,dash),.5,soft));
      }
      vec3 trim=refit>2.5?vec3(.62,.44,.17):vec3(.42,.45,.5);
      paint=mix(paint,trim*(.55+.6*stock1.r),belts*.85);
      dirt*=1.-.6*belts;
    }
    float bare=clamp(belts*.5+make.x*(.4+1.2*stock1.r)+stock1.g*.75+stock2.g*.3+corner*smoothstep(.42,.66,stock2.r*.55+weather*.55)*.8,0.,1.);
    paint*=1.-.62*dirt;paint=mix(paint,vec3(.012,.012,.013),soot);bare*=(1.-.55*dirt)*(1.-soot);
    float rough=clamp(make.y+(gem?.12+.3*(weather-.45)+.3*(strata-.5)+.1*(grit-.5):0.)+(rough1.b-.47)*.9+(rough2.b-.47)*.35+dirt*.22-bare*.12+soot*.3+(gem?0.:(yard-.5)*.24),gem?.09:.2,.95);
    vec3 alloy=mix(vec3(.5,.51,.52),base*(.42/max(value,.02)),gem?.72:.38);
    vec3 f0=mix(vec3(.04),alloy,bare),matte=paint*(1.-bare);
    float cave=mix(1.,.35,clamp(stock1.a*1.1,0.,1.));
    float direct=shadowed?sunlight():1.;
    if(damage>0.)direct=mix(direct,.85,min(1.,damage));
    float nl=max(0.,dot(n,key));
    // The star. Hard, and with no fill of its own.
    color=starColor*3.75*direct*(matte*nl+glint(n,v,key,rough,f0)*(gem?.12:.42));
    // The sky around, and the day side of the planet.
    vec3 sky=surroundings(n,5.5);
    sky=mix(vec3(dot(sky,vec3(.3,.5,.2))),sky,.45)*1.05+nebula*.22+vec3(.007,.008,.0098);
    float facing=dot(n,planetDir);
    color+=matte*(sky+planetLight*1.5*max(0.,.21+.79*facing))*open*cave;
    vec3 bounceDir=reflect(-v,n);
    vec2 share=reflected(nv,rough);
    float hidden=clamp(pow(nv+open,exp2(-14.*rough-1.))-1.+open,0.,1.)*cave;
    vec3 mirrored=surroundings(bounceDir,1.+rough*4.6)*1.6+planetLight*.5*max(0.,dot(bounceDir,planetDir));
    color+=mirrored*(f0*share.x+share.y)*hidden;
    // A thin edge of sky light parts the dark side from the dark behind it.
    float grazing=pow(clamp(1.-dot(even,v),0.,1.),4.);
    color+=(surroundings(-v,4.5)*1.3+nebula*.6+vec3(.026,.03,.038))*grazing*(.35+.65*bare)*open*(gem?1.5:1.);
    if(gem){
      // Dark polished stone with a trace of film, and light in the cracks.
      vec3 film=.5+.5*cos(6.283*(grazing*.7+vLocal.x*.3+vec3(.62,.38,.2)));
      color+=mix(film,sideColor,.6)*grazing*(sky*.9+starColor*.05*direct);
      if(!small){
        float vein=.55,lit=.55;
        vein=noise3(vLocal*vec3(9.,21.,21.)+3.7);
        if(reflections){
          vein=abs(vein+.4*noise3(vLocal*vec3(31.,57.,57.))-.72);
          lit=smoothstep(.35,.75,noise3(vLocal*vec3(5.,11.,11.)+8.1));
        }else vein=abs(vein-.55);
        color+=sideColor*exp(-vein*260.)*.75*lit*exp(-damage*.6);
      }
    }else if(shaded){
      // Portholes. Warm, few, and what gives away how large the ship is.
      float night=stock1.b*exp(-damage*6.)*(faults>1.5||blackout>0.?.05:1.)*step(absN.y,.86);
      if(worn.x>0.&&night>0.)night*=current(worn.x,worn.y);
      color+=mix(vec3(1.,.72,.42),vec3(.62,.8,1.),step(.62,weather))*night*night*3.2;
    }
    if(lamps>0.){
      float on=exp(-damage*6.)*(faults>1.5||blackout>0.?.05:1.);
      if(worn.x>0.)on*=current(worn.x,worn.y);
      color+=mix(sideColor/max(.3,max(sideColor.r,max(sideColor.g,sideColor.b))),vec3(1.),.28)*lamps*on*(refit>2.5?2.:1.5);
    }
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(matte+f0*.6+.02)*1.15;
`;
export const realLamp=`
  }else{
    // Strips of small fittings behind a grille, instead of one glowing slab.
    vec3 grid=abs(fract(vLocal*tile*vec3(23.,31.,31.))-.5);
    vec3 absN=abs(cross(dFdx(vLocal),dFdy(vLocal)));
    vec2 bars=absN.x>max(absN.y,absN.z)?grid.zy:absN.y>absN.z?grid.xz:grid.xy;
    vec2 soft=fwidth(vLocal.xy+vLocal.z)*tile*31.+.02;
    float cell=(1.-smoothstep(.36-soft.x,.36+soft.x,bars.x))*(1.-smoothstep(.3-soft.y,.3+soft.y,bars.y));
    if(gem){
      // A crystal lit from within: deep where it is seen at an angle, with
      // flaws that catch the light.
      float depth=clamp(dot(normalize(vNormal),normalize(cameraPosition-vWorld)),0.,1.);
      float flaw=noise3(vLocal*vec3(37.,83.,83.)*(.4+.12*tile));
      color*=(.1+.5*depth*depth)*(.35+1.25*smoothstep(.2,.85,flaw));
    }
    else color*=mix(.05+.75*cell,.42,smoothstep(.25,.8,max(soft.x,soft.y)))*.6;
`;

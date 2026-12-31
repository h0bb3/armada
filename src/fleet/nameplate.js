import * as T from 'three';
import {lay} from './wordmark.js';

// The name of the game as plates that stand in space, larger than any ship, and
// the light of the star that falls through it. The letters face -X, where the
// camera of the title is (overture.js).
const rows=[{word:'ARMADA',gap:16,size:78,y:0,depth:22},{word:'FLEET',gap:66,size:42,y:-62,depth:13}];
const wide=1080,tall=640;

export function nameplate({noise,sun,star,air}){
  const group=new T.Group(),u={sun:{value:sun},star:{value:star},air:{value:air},noise:{value:noise},
    flash:{value:new T.Vector3()},power:{value:0},glint:{value:-2},lamp:{value:new T.Color('#86c6f4')}};
  const mat=new T.ShaderMaterial({uniforms:u,
    vertexShader:`attribute vec2 seat;varying vec3 n,p,w;varying vec2 s;
    void main(){n=normalize(mat3(modelMatrix)*normal);p=position;s=seat;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
    fragmentShader:`varying vec3 n,p,w;varying vec2 s;uniform vec3 sun,star,air,flash,lamp;uniform float power,glint;uniform sampler2D noise;
    float h(vec2 q){return texture2D(noise,(floor(q)+.5)/256.).r;}
    // A seam between plates of this size, no thinner than a pixel.
    float seam(vec2 q,vec2 size,float w){vec2 a=q/size;a.x+=.5*mod(floor(a.y),2.);vec2 f=(.5-abs(fract(a)-.5))*size,e=fwidth(q);return min(smoothstep(0.,w+e.x,f.x),smoothstep(0.,w+e.y,f.y));}
    void main(){
      vec3 m=normalize(n),v=normalize(cameraPosition-w);float front=smoothstep(.93,.99,-m.x),bevel=smoothstep(.2,.45,-m.x)*(1.-front);
      vec2 q=front>.5?p.xy:abs(m.y)>.6?p.xz:p.zy;
      vec2 a=q/vec2(23.,13.);a.x+=.5*mod(floor(a.y),2.);
      float tone=.88+.2*h(a+s.x*17.),fine=smoothstep(.55,.2,fwidth(q.x));
      float line=mix(1.,mix(.8,1.,seam(q+3.,vec2(7.7,4.4),.16)),fine)*mix(.62,1.,seam(q,vec2(23.,13.),.26));
      float day=max(0.,dot(m,sun)),rim=pow(1.-abs(dot(m,v)),3.);
      // Steel, lit from the front and above by the sky, and from behind by the star.
      float up=clamp(s.y,0.,1.);
      vec3 steel=mix(vec3(.30,.38,.53),vec3(.86,.93,1.04),smoothstep(-.1,1.05,up));
      vec3 c=steel*tone*line*(front*.62+bevel*.95+(1.-front-bevel)*(.10+.12*max(0.,m.y)));
      c+=star*steel*tone*line*day*(1.-front)*1.5+star*rim*.35*(1.-front);
      c+=lamp*bevel*.34+air*.06*max(0.,-m.y);
      // A glint runs over the name now and then, and every jump lights it up.
      float g=exp(-pow((w.z+w.y*.42)/38.-glint*13.,2.));c+=vec3(.9,.96,1.)*g*(front*.75+bevel*1.6)*line;
      vec3 to=flash-w;float d=length(to);c+=vec3(.62,.74,.95)*tone*line*(.25+max(0.,dot(m,to/d)))*power/(1.+d*d*.00003);
      // Windows, in short rows on some of the plates.
      if(front>.5){vec2 b=q/vec2(1.9,2.75),f=abs(fract(b)-.5);float on=step(.8,h(floor(q/vec2(9.5,5.5))+41.+s.x*3.))*step(.42,h(b+s.x*11.))*step(.5,fract(floor(b.y)*.5));
        float px=fwidth(b.x);c+=vec3(1.,.86,.62)*on*smoothstep(.34,.2,max(f.x*.8,f.y))*1.1/(1.+px*px*3.);}
      gl_FragColor=vec4(max(c,0.),1.);}`});
  for(const {word,gap,size,y,depth} of rows){
    const {letters,width}=lay(word,gap),k=size/100;
    letters.forEach(({at,parts},i)=>{for(const [out,...holes] of parts){
      const s=new T.Shape(out.map(([x,y])=>new T.Vector2(x,y)));s.holes=holes.map(l=>new T.Path(l.map(([x,y])=>new T.Vector2(x,y))));
      const g=new T.ExtrudeGeometry(s,{depth:depth/k,bevelEnabled:true,bevelThickness:2.2,bevelSize:2,bevelOffset:-2,bevelSegments:1}),count=g.attributes.position.count,seat=new Float32Array(count*2);
      for(let j=0;j<count;j++){seat[j*2]=i+1+(y?9:0);seat[j*2+1]=g.attributes.position.getY(j)/100;}
      g.translate(at-width/2,0,-depth/k/2);g.scale(k,k,k);g.translate(0,y,0);g.setAttribute('seat',new T.BufferAttribute(seat,2));
      const m=new T.Mesh(g,mat);m.frustumCulled=false;group.add(m);
    }});
  }
  const letters=[...group.children];
  // The shafts of light: from every point of a sheet before the letters a walk
  // towards the star, that counts how much of the way is open.
  const mask=stencil(),eye=new T.Vector3(),hit=new T.Vector3();
  const r={mask:{value:mask},from:{value:new T.Vector2()},star:{value:star},strength:{value:1}};
  const sheet=new T.Mesh(new T.PlaneGeometry(wide,tall),new T.ShaderMaterial({uniforms:r,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 q;uniform sampler2D mask;uniform vec2 from;uniform vec3 star;uniform float strength;
    void main(){vec2 far=(from-q)*vec2(${(wide/tall).toFixed(4)},1.);float d=length(far),o=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
      float open=0.,sum=0.;for(int i=0;i<24;i++){float k=(float(i)+o)/24.,w=1.-k*.55;open+=w*(1.-texture2D(mask,mix(q,from,k*.92)).r);sum+=w;}
      // Only what the letters break up is seen as shafts.
      float ray=smoothstep(.35,1.,open/sum);
      vec2 e=min(q,1.-q);float edge=smoothstep(0.,.25,e.x)*smoothstep(0.,.3,e.y);
      // The faces of the letters keep most of their own colour.
      gl_FragColor=vec4(star*ray*edge*strength*(.26*exp(-d*3.2)+.8*exp(-d*14.))*(1.-.62*texture2D(mask,q).r),1.);}`}));
  sheet.position.set(0,12,12);sheet.renderOrder=20;sheet.frustumCulled=false;group.add(sheet);
  group.rotation.y=-Math.PI/2;
  return {group,uniforms:u,rays:r,
    // The room the letters take, where the group stands.
    room(){group.updateWorldMatrix(true,true);const b=new T.Box3();for(const m of letters)b.expandByObject(m);return b;},
    // Where the star stands behind the sheet, seen from the camera.
    aim(camera){group.updateWorldMatrix(true,true);sheet.worldToLocal(eye.copy(camera.position));hit.copy(sun).transformDirection(sheet.matrixWorld.clone().invert());const k=-eye.z/hit.z;r.from.value.set((eye.x+hit.x*k)/wide+.5,(eye.y+hit.y*k)/tall+.5);}};
}
// The letters as holes in the light: white where a letter is. Filled by hand, as a
// worker of an older browser may have nothing to draw with.
function stencil(){
  const w=384,h=Math.round(w*tall/wide),data=new Uint8Array(w*h),shapes=[];
  for(const {word,gap,size,y} of rows){const {letters,width}=lay(word,gap),k=size/100;for(const {at,parts} of letters)for(const part of parts){const s=part.map(l=>l.map(([a,b])=>[(a+at-width/2)*k,b*k+y-12])),xs=s[0].map(p=>p[0]),ys=s[0].map(p=>p[1]);shapes.push({s,x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)});}}
  const inside=(x,y,l)=>{let on=false;for(let i=0,j=l.length-1;i<l.length;j=i++){const [a,b]=l[i],[c,d]=l[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)on=!on;}return on;};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let n=0;for(const [dx,dy] of [[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){const x=((i+dx)/w-.5)*wide,y=((j+dy)/h-.5)*tall;if(shapes.some(({s:[out,...holes],x0,x1,y0,y1})=>x>x0&&x<x1&&y>y0&&y<y1&&inside(x,y,out)&&!holes.some(l=>inside(x,y,l))))n++;}data[j*w+i]=n*63.75;}
  const t=new T.DataTexture(data,w,h,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t;
}

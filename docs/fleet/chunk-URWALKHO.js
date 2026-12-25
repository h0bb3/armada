import{$ as ut,Aa as kt,Bb as Bt,Cb as U,Db as A0,Eb as Vt,Fb as U0,Ga as Tt,Gb as X,Ha as zt,Ia as St,Ib as K,K as lt,Ka as B0,L as ct,Na as k0,Nb as At,Oa as V0,Q as i0,Qa as qt,R as ft,Rb as W0,S as E0,T as L0,Tb as Ut,U as m0,V as pt,W as dt,Wa as Ft,Wb as Wt,Xb as jt,Y as ht,_ as mt,_a as Lt,aa as xt,ab as G0,dc as Ht,ea as l0,eb as Ct,ec as Pt,fa as gt,fb as Rt,ga as vt,gc as Dt,ha as C0,ia as u0,ja as bt,jc as Nt,ka as yt,kc as $0,lc as _t,mc as It,n as it,oa as O,ra as c0,ua as w0,wa as Mt,xa as R0,ya as wt,za as x0}from"./chunk-DJ34O3WR.js";var j0=`
uniform sampler2D randomMap;
float noise3(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 uv=i.xy+f.xy+vec2(37.,17.)*i.z;
  vec2 a=textureLod(randomMap,(uv+.5)/256.,0.).rg;
  return mix(a.x,a.y,f.z);
}
float fbm(vec3 p) {
  float n=0., amp=.52;
  for(int i=0;i<8;i++){
    n+=amp*noise3(p); p=p.zxy*2.045+vec3(3.12,11.8,-1.7); amp*=.49;
  }
  return n;
}
`;function Xe(){let t=new Uint8Array(131072),l=K("dust");for(let n=0;n<t.length;n+=2)t[n]=l()*256;for(let n=0;n<256;n++)for(let c=0;c<256;c++)t[2*(256*n+c)+1]=t[2*((c+37)%256+256*((n+17)%256))];let o=new kt(t,256,256,ut);return o.minFilter=o.magFilter=L0,o.wrapS=o.wrapT=i0,o.needsUpdate=!0,o}var Q0=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,ce=j0+`
varying vec2 vUv;
uniform vec3 offset, dust, mist, haze;
uniform float angle;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*3.4+offset;
  float belt=abs(dot(d,normalize(vec3(angle,1.,.28))));
  float sheet=exp(-belt*belt*7.5);
  vec3 warp=vec3(fbm(p),fbm(p+21.4),fbm(p+5.25));
  vec3 q=p+1.62*warp;
  float gas=fbm(q*1.63);
  float veil=fbm(q*3.7+warp*2.7);
  float grit=fbm(q*14.);
  float ridges=abs(gas-.48);
  float cut=fbm(p*2.7+2.7*warp);
  float band=exp(-belt*belt*2.25)*(.4+.9*warp.z);
  float fog=pow(clamp((gas-.22)*1.78,0.,1.),2.)*(.25+sheet);
  float tendril=pow(max(0.,1.-ridges*4.4),5.)*.18;
  float cloud=(fog+tendril*band)*(.5+grit)*(.7+veil)*(.18+1.24*sheet);
  vec3 color=mix(mist,dust,smoothstep(.35,.68,warp.y));
  color=mix(color,haze,smoothstep(.48,.75,veil)*.74);
  vec3 nebula=color*cloud*mix(.08,1.3,smoothstep(.30,.59,cut));
  nebula+=mist*pow(veil,4.)*band*.45;
  nebula+=haze*pow(max(0.,cut-.22),3.)*sheet*.69;
  float stars=pow(noise3(d*1390.),13.)*.42+pow(noise3(d*794.),12.)*.35;
  nebula+=vec3(.57,.72,1.)*stars*pow(veil,2.)*(.14+sheet*1.7);
  // Store dark values with more precision on 8-bit hardware.
  gl_FragColor=vec4(sqrt(clamp(nebula,0.,1.)),1.);
}`,Z0=j0+`
varying vec2 vUv;
uniform vec3 offset;
uniform float bands;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*4.3+offset;
  float curl=fbm(p*1.35);
  vec3 q=p+vec3(fbm(p+13.),curl,fbm(p+29.))*1.41;
  float n=fbm(q*1.87);
  float terrain=fbm(p*.84+.48*curl);
  float clouds=fbm(q*3.6+1.28*n);
  float stria=fbm(vec3(q.x*.74,25.*p.y+curl*6.+n*9.,q.z*.74));
  float high=fbm(q*15.+clouds);
  float sea=terrain+.104*(n-.5)+.086*(high-.5);
  float land=smoothstep(.508,.518,sea);
  float atmosphere=smoothstep(.49,.74,n*.56+clouds*.32+high*.12);
  float lat=d.y*22.+curl*1.8+clouds;
  float jet=.4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4);
  gl_FragColor=vec4(mix(land*(.46+.33*high+.21*clouds),jet,bands),
    mix(atmosphere,clamp(stria*.9+.24*sin(lat*4.)+.4*clouds-.28,0.,1.),bands),
    high*.45+clouds*.55,1.);
}`,Et=Z0.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(Et.length<Z0.length+200)throw Error("Planet shader has changed");var H0=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;function Ot(t,l,o,n){let c=new u0(n,n/2,{depthBuffer:!1,wrapS:i0,minFilter:m0,generateMipmaps:!0}),i=new x0(new B0(2,2),new k0({uniforms:l,vertexShader:Q0,fragmentShader:o,depthTest:!1}));i.frustumCulled=!1;let p=t.getRenderTarget(),m=t.xr.enabled;try{t.xr.enabled=!1,t.setRenderTarget(c),t.render(i,new V0)}finally{t.setRenderTarget(p),t.xr.enabled=m,i.material.dispose(),i.geometry.dispose()}return c}var fe=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,Gt=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+H0+`vec3 panorama(sampler2D map,vec2 uv){
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(map,uv,dx,dy).rgb;
}
vec3 hash33(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
vec3 stars(vec3 d,float k,float threshold,float scale){
  vec3 p=d*k+seed;
  vec3 c=floor(p),r=hash33(c);
  float f=length(fract(p)-.12-.76*r);
  float br=fract(98.32*r.x+65.53*r.y);
  float v=smoothstep(threshold,1.,br);
  float sz=scale*(.47+.5*r.z);
  float l=exp(-f*f/(sz*sz));
  return mix(vec3(.4,.72,1.3),vec3(1.,.75,.52),r.z)*v*(l*2.4+.064*exp(-f*f/(sz*sz*10.)));
}
float rings(float r){
  float t=(r-1.15)*ringWidth;
  float a=smoothstep(0.,.115,t)*(1.-smoothstep(.84,1.,t));
  float streak=.065*sin(109.*t+seed)+.045*sin(t*377.+sin(t*160.)*2.)+.042*sin(t*721.+seed);
  float footprint=fwidth(t);
  a*=.49+.15*sin(21.*t+seed)+.09*sin(43.*t+seed)+streak*(1.-smoothstep(.0012,.008,footprint));
  a*=1.-.94*smoothstep(.49,.5,t)*(1.-smoothstep(.55,.559,t));
  a*=1.-.84*smoothstep(.74,.742,t)*(1.-smoothstep(.751,.754,t));
  return (a+.1*smoothstep(1.02,1.026,t)*(1.-smoothstep(1.028,1.034,t)))*(1.-smoothstep(.011,.078,footprint));
}
vec3 satellite(vec3 col,vec3 d,vec3 center,float radius){
  float q=dot(d,center);
  vec3 delta=d*q-center;float h=length(delta)/radius;
  if(h>1.||q<0.)return col;
  vec3 n=delta/radius-d*sqrt(max(0.,1.-h*h));
  vec3 tex=panorama(globe,coord(n));
  vec3 light=normalize(sun-.74*center+vec3(.03,.27,0.));
  float sunlit=pow(max(0.,dot(n,light)),.84);
  return vec3(.005,.007,.014)+vec3(.76,.67,.59)*sunlit*(.05+tex.x*.33+tex.z*.48)
    +vec3(.064,.12,.19)*pow(h,13.)*max(0.,dot(n,light)+.24);
}
void main(){
  vec3 d=normalize(ray);
  vec2 uv=coord(d);
  vec3 bg=panorama(deepMap,uv);
  vec3 col=vec3(.0012,.0023,.0054)+bg*bg*.48;
  col+=stars(d,156.,.74,.105)*.71+stars(d,395.,.84,.138)*.33+stars(d,78.,.87,.083)*1.24;
  float sd=length(d-sun);
  col+=starColor*starColor*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.)+3.*exp(-sd*87.));
  col+=starColor*5.8*(1.-smoothstep(.013,.015,sd));
  col=satellite(col,d,moonB,moonSize*.58);
  float q=dot(d,planet);
  vec3 delta=d*q-planet;
  float h=length(delta)/size;
  float hit=100.;
  if(q>0.){
    vec3 terminator=normalize(delta);
    float day=clamp(dot(terminator,sun)+.32,.0,1.);
    col+=tint*pow(day,.74)*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.));
    if(h<1.){
      float z=sqrt(max(0.,1.-h*h));
      vec3 n=delta/size-d*z;
      hit=q-z*size;
      vec3 m=tilt*n;
      vec2 uvP=coord(m)+vec2(spin,0.);
      vec3 tex=panorama(globe,uvP);
      vec3 key=normalize(sun-planet*.74+vec3(.04,.19,0.));
      float shade=dot(n,key);
      float lit=smoothstep(-.16,.5,shade);
      float diff=pow(max(shade,0.),.67);
      float shadow=-dot(n,ringN)/dot(key,ringN);
      if(shadow>0.)diff*=1.-dustBands*.86*rings(length(n+key*shadow));
      vec3 sea=mix(surface,tint,.24)*(.25+.64*tex.b);
      vec3 land=surface*(1.15+tex.b*1.6)+vec3(.16,.095,.044);
      vec3 base=mix(sea,land,tex.r);
      base=mix(base,cloud,smoothstep(.04,1.,tex.g)*.93);
      float shine=pow(max(0.,dot(reflect(-sun,n),-d)),24.)*(1.-tex.r)*(1.-tex.g);
      float atm=pow(1.-z,3.);
      vec3 night=vec3(.002,.004,.013)+tint*.024*(.2+tex.b)+base*.013;
      col=night+base*(.69*diff+.036*lit)+shine*vec3(1.,.72,.45)*.34;
      col+=tint*(.065*lit+.075*pow(1.-abs(shade),5.)+atm*.8*(.06+day));
      if(biome==2.){
        float lava=smoothstep(.35,.68,tex.b)*exp(-abs(tex.g*.72+tex.b*.55-.41)*78.);
        col+=vec3(2.44,.37,.036)*lava*(.35+.65*tex.r);
      }
      col+=vec3(.74,.86,1.)*pow(1.-z,10.)*(.04+day)*1.7;
    }
  }
  float dist=dot(planet,ringN)/dot(d,ringN);
  if(dist>0. && dist<hit){
    vec3 v=(d*dist-planet)/size;
    float r=length(v);
    if(r>1.15 && r<2.1){
      float s=dot(v,sun);
      float light=s<0.?smoothstep(.92,1.08,length(v-s*sun)):1.;
      vec3 c=mix(vec3(.7,.57,.45),tint,.37)*(.07+light*(.38+.14*sin(32.*r)));
      col=mix(col,c,rings(r)*dustBands*smoothstep(.017,.115,abs(dot(d,ringN))));
    }
  }
  col=satellite(col,d,moon,moonSize);
  if(screenOutput) col=pow(col/(1.+col),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`,pe=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]],de=[[1,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]];function he(t,l){let o=t.sky,n=K((o?.seed??t.seed)+"/sky"),c=n.pick(pe),[i,p,m,v,g,s]=c.map(M=>new O(M)),e=n()<.43?1:0,a=U(n.range(.79,.88),n.range(.018,.19),n.range(-.59,-.41)).normalize(),f=U(n.range(.06,.34),n.range(.12,.34),-1).normalize(),h=n.range(-.41,.4),r=new vt().setFromMatrix4(new yt().makeRotationZ(h)),d=U(Math.sin(h),Math.cos(h),n.range(.28,.65)).normalize(),y=n.range(.31,.445),b={randomMap:l,mist:i,dust:p,haze:m,tint:v,surface:g,cloud:s,planet:f,sun:a,tilt:r,ringN:d,angle:n.range(-.53,.61),offset:U(n()*91,n()*73,n()*63),size:y,bands:e,dustBands:n.range(.39,.91),spin:0,seed:n()*49,moonSize:n.range(.042,.078),screenOutput:!1,moon:U(.62,n.range(.13,.36),-.92).normalize(),moonB:U(-.35,.028,-.93).normalize(),ringWidth:n.range(1.21,2.38)},T=K((o?.seed??t.seed)+"/system"),x=b.biome=o?.biome??Math.floor(T()*5);return x===1?(f.set(T.range(.11,.37),-.54,-1).normalize(),b.size=.61,b.dustBands=0,b.bands=0,b.moonSize*=.47,v.setHex(5683934),g.setHex(1524067),s.setHex(12445680),a.set(.64,.36,-.77).normalize()):x===2?(f.set(.22,.15,-1).normalize(),b.size=.357,b.dustBands=0,b.bands=0,i.setHex(6498595),m.setHex(15898964),v.setHex(14639141),g.setHex(1904657),s.setHex(5520178),a.set(.85,-.129,-.58).normalize(),b.moon.set(.82,.31,-.86).normalize()):x===3?(b.bands=1,b.size=.478,b.dustBands=.36,f.set(.76,.19,-1).normalize(),d.set(-.68,.64,.34).normalize(),a.set(.08,.14,-1).normalize(),b.moon.set(.28,-.04,-.83).normalize(),v.setHex(5427149),g.setHex(1201505),s.setHex(13691342),i.setHex(1459795),p.setHex(2385262),m.setHex(9025694)):x===4&&(f.set(.09,.086,-1).normalize(),b.size=.256,b.bands=1,b.dustBands=.91,d.set(.86,.43,.45).normalize(),b.moon.set(.76,.07,-.76).normalize(),a.set(.55,.38,-.88).normalize(),g.setHex(3297685),v.setHex(9159149),p.setHex(5582690),m.setHex(8816601)),o?.colours&&[i,p,m,v,g,s].forEach((M,z)=>M.setHex(o.colours[z])),o?.planet?(f.set(...o.planet).normalize(),a.set(...o.sun).normalize(),b.size=o.size):x!==0&&(f.x+=T.range(-.126,.133),f.normalize(),b.size*=T.range(.86,1.17),a.y+=T.range(-.14,.073),a.normalize()),b.starColor=new O(...de[x]),o&&b.starColor.lerp(new O(.98,.96,.96),.55),b}function me({planet:t,size:l,sun:o,surface:n,tint:c,cloud:i,mist:p,dust:m,haze:v,starColor:g}){let s=o.clone().addScaledVector(t,-.74).add(U(.04,.19,0)).normalize(),e=.5-.5*t.dot(s),a=r=>r.multiplyScalar(1/Math.max(.001,r.r,r.g,r.b)),f=a(c.clone().lerp(n,.33)).lerp(i,.2).multiplyScalar(l*l*(.29+.29*e)),h=a(p.clone().lerp(m,.48).lerp(v,.16)).multiplyScalar(.027);return{starColor:g,ambient:h,bounce:f,planet:t,limb:Math.sqrt(1-l*l)}}var ue=Gt.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function Ye(t,l,o,n,c,i){let p=he(o,n),m=Object.fromEntries(Object.entries(p).map(([a,f])=>[a,{value:f}])),v=Ot(l,m,ce,c?2048:4096),g=Ot(l,m,i?Et:Z0,c?1024:2048);m.deepMap={value:v.texture},m.globe={value:g.texture};let s=new x0(new St(2,2,2),new k0({uniforms:m,vertexShader:fe,fragmentShader:i?ue:Gt,side:lt,depthWrite:!1,depthTest:!1}));s.frustumCulled=!1,s.renderOrder=-9999,t.add(s),o.sun=p.sun,o.light=me(p);let e=i?.(l,m);return o.light.around=e?.texture,{update(a,f){m.spin.value=a*12e-5,m.screenOutput.value=f},dispose(){t.remove(s),s.geometry.dispose(),s.material.dispose(),v.dispose(),g.dispose(),e?.dispose()}}}function eo(t,l=.38){let o=t.r*.2126+t.g*.7152+t.b*.0722;return t.lerp(new O(o*1.04,o,o*.95),l)}function xe(t){let l=t/1024,o=K("dry dock"),n=K("paint shop"),c=()=>{let s=document.createElement("canvas");return s.width=s.height=t,s.getContext("2d",{alpha:!1})},i=c(),p=c();i.fillStyle="rgb(120,128,120)",p.fillStyle="#000",i.fillRect(0,0,t,t),p.fillRect(0,0,t,t);function m(s,e,a,f,h,r){s.fillStyle=r,e=Math.round(e*l),a=Math.round(a*l),f=Math.max(1,Math.round(f*l)),h=Math.max(1,Math.round(h*l));for(let d of e+f>t?[0,-t]:[0])for(let y of a+h>t?[0,-t]:[0])s.fillRect(e+d,a+y,f,h)}let v=(s,e,a,f,h,r,d)=>m(i,s,e,a,f,`rgb(${h|0},${r|0},${d|0})`);function g(s,e,a,f,h,r,d,y){let b=h>1?1.1:.6;if(v(s,e,a,f,r-(h>1?44:20),d-(h>1?20:7),180),v(s+b,e+b,a-b*2,f-b*2,r,d,y),h&&a*f>900&&o()<.86){let M=a>f?o()<.8:o()<.2,z=o.range(.28,.72),L=()=>[r+o.range(-13,13),d+o.range(-7,7),y+o.range(-34,34)];M?(g(s+1,e+1,a*z-1,f-2,h-1,...L()),g(s+a*z,e+1,a*(1-z)-1,f-2,h-1,...L())):(g(s+1,e+1,a-2,f*z-1,h-1,...L()),g(s+1,e+f*z,a-2,f*(1-z)-1,h-1,...L()));return}let T=o();if(a>16&&f>10)if(T<.1)for(let M=3;M<a-4;M+=3)v(s+M,e+3,1.4,f-6,r-50,d-46,205);else if(T<.22){v(s+3,e+3,a-6,f-6,r-58,d-40,205);for(let M=0;M<a*f/46;M++){let z=o.range(2,Math.min(13,a*.4)),L=o.range(1.5,Math.min(8,f*.4));v(s+4+o()*Math.max(0,a-8-z),e+4+o()*Math.max(0,f-8-L),z,L,r-o.range(4,50),d-o.range(5,45),o.range(105,200))}}else if(T<.34){let M=Math.min(a,f)*.5;v(s+a/2-M/2-1,e+f/2-M/2-1,M+2,M+2,r-40,d-24,180),v(s+a/2-M/2,e+f/2-M/2,M,M,r+12,d+5,y-10)}else if(T<.42)for(let M=0;M<3;M++)v(s+2,e+3+M*3,a-4,1.6,r+32,d-10,y-20);else T<.49&&m(p,s+1.2,e+1.2,a-2.4,f-2.4,"rgb(150,0,0)");let x=n();if(a>34&&f>14&&x<.2){let M=s+a*.5,z=e+f*.5,L=d+(x<.1?74:-64);if(x<.05)for(let B=-3;B<4;B++)v(M+B*4.2-1,z-3.2,1.9,6.4,r,L,y);else if(x<.1)v(M-7,z-4.4,14,1,r,L,y),v(M-7,z+3.4,14,1,r,L,y),v(M-7,z-4.4,1,8.8,r,L,y),v(M+6,z-4.4,1,8.8,r,L,y),v(M-1.2,z-1.8,2.4,3.6,r,L,y);else if(x<.15)for(let B=0;B<a-8;B+=6.4)v(s+4+B,e+f-5.4,3.2,2.2,r,L,y);else v(M-.7,z-5,1.4,10,r,L,y),v(M-5,z-.7,10,1.4,r,L,y)}if(o()<.6)for(let M=3;M<a-3;M+=5.2)for(let z of[2.6,f-3.6])v(s+M,e+z,.8,.8,r-18,d-6,150)}for(let s=0;s<1024;){let e=Math.min(1024-s,o.range(38,120)),a=o()*160,f=a+1024;for(;a<f-1;){let h=o.range(70,260);f-a-h<60&&(h=f-a),g(a%1024,s,h,e,3,128+o.range(-16,16),128+o.range(-15,15),o.range(92,152)),a+=h}if(e>60&&o()<.62){let h=s+e*.5;for(let r=0;r<1024;){let d=o.range(18,120);if(o()<.42)for(let y=0;y<d;y+=4.1)v(r+y,h,2.6,1.7,70,70,60),o()<.56&&m(p,(r+y)%1024,h,2.4,1.5,`rgb(0,${120+o()*135|0},0)`);r+=d+o.range(10,130)}}s+=e}return[i.canvas,p.canvas]}var ge=j0+`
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
}`;function X0(t,l,o,n,c){let i=new x0(new B0(2,2),new k0({uniforms:n,vertexShader:Q0,fragmentShader:o,depthTest:!1,depthWrite:!1}));i.frustumCulled=!1;let p=t.getRenderTarget(),m=t.xr.enabled;try{t.xr.enabled=!1;for(let v=0;v<(c?.count??1);v++)c&&(n[c.name].value=(v+.5)/c.count),t.setRenderTarget(l,c?v:0),t.render(i,new V0)}finally{t.setRenderTarget(p),t.xr.enabled=m,i.material.dispose(),i.geometry.dispose()}}function oo(t,l,o){let n=o?1024:2048,c=xe(n).map(p=>{let m=new Tt(p);return m.colorSpace=xt,m.wrapS=m.wrapT=i0,m.flipY=!1,m.generateMipmaps=!0,m.minFilter=m0,m}),i=[!1,!0].map(p=>{let m=new u0(n,n,{depthBuffer:!1,wrapS:i0,wrapT:i0,minFilter:m0,generateMipmaps:!0,anisotropy:o?2:8});return X0(t,m,ge,{shape:{value:c[0]},stuff:{value:c[1]},randomMap:{value:l},texel:{value:1/n},second:{value:p}}),m.texture});for(let p of c)p.dispose();return{relief:i[0],stock:i[1]}}var ve=H0+`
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
}`;function ao(t,l){let o=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),n=new u0(256,128,{depthBuffer:!1,type:o?ht:pt,wrapS:i0,minFilter:m0,generateMipmaps:!0});return X0(t,n,ve,l),n}var e0=32,o0=8,be=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${e0}],top[${e0}],ahead[${e0}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${e0};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${o0}),float(i/${o0}));
    float seen=textureLod(depths,(tile+at)/vec2(${o0}.,${e0/o0}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${e0}.);
}`;function no(t,l,o){let{geo:n,solids:c}=l,i=new c0;for(let B of c)i.union(B.box);i.expandByScalar(.03);let p=i.getSize(U()),m=o?.016:.0105,v=["x","y","z"].map(B=>Math.max(8,Math.ceil(p[B]/m))),g=.78,s=o?96:176,e=new u0(s*o0,s*e0/o0,{minFilter:E0,magFilter:E0,depthTexture:new zt(s*o0,s*e0/o0,dt)}),a=new qt(-g,g,g,-g,0,g*2),f=new wt({side:ct,colorWrite:!1}),h=new x0(n,f);h.frustumCulled=!1;let r=[],d=[],y=[],b=t.getRenderTarget(),T=t.xr.enabled,x=t.autoClear,M={...n.drawRange};n.setDrawRange(0,c.at(-1).end);try{t.xr.enabled=!1,t.setRenderTarget(e),t.clear(),t.autoClear=!1;for(let B=0;B<e0;B++){let S=1-(B+.5)*2/e0,w=B*2.39996,q=Math.sqrt(1-S*S);a.position.set(Math.cos(w)*q,S,Math.sin(w)*q).multiplyScalar(g),a.up.set(Math.abs(S)>.9?1:0,Math.abs(S)>.9?0:1,0),a.lookAt(0,0,0),a.updateMatrixWorld();let F=[U(),U(),U()];a.matrixWorld.extractBasis(...F),r.push(F[0]),d.push(F[1]),y.push(F[2].negate()),e.viewport.set(B%o0*s,Math.floor(B/o0)*s,s,s),t.setRenderTarget(e),t.render(h,a)}}finally{t.autoClear=x,t.setRenderTarget(b),t.xr.enabled=T,n.setDrawRange(M.start,M.count),f.dispose()}let z=new bt(...v,{depthBuffer:!1,format:mt}),L=z.texture;return L.minFilter=L.magFilter=L0,L.generateMipmaps=!1,L.wrapR=L.wrapS=L.wrapT=ft,X0(t,z,be,{depths:{value:e.depthTexture},lo:{value:i.min},hi:{value:i.max},side:{value:r},top:{value:d},ahead:{value:y},layer:{value:0},reach:{value:g}},{name:"layer",count:v[2]}),e.depthTexture.dispose(),e.dispose(),{target:z,lo:i.min,size:i.getSize(U())}}function so(t,l){let o=t.attributes.position.array,n=t.attributes.normal.array,c=t.attributes.zone.array,i=new Map,p=Math.cos(l),m=s=>Math.round(o[s*3]*8e3)+","+Math.round(o[s*3+1]*8e3)+","+Math.round(o[s*3+2]*8e3);Array.from(c,(s,e)=>s<0||s>31?null:m(e)).forEach((s,e)=>{if(s){let a=i.get(s);a?a.push(e):i.set(s,[e])}});let g=n.slice();for(let s of i.values())for(let e of s){let a=0,f=0,h=0;for(let d of s)n[e*3]*n[d*3]+n[e*3+1]*n[d*3+1]+n[e*3+2]*n[d*3+2]<p||(a+=n[d*3],f+=n[d*3+1],h+=n[d*3+2]);let r=Math.hypot(a,f,h)||1;g[e*3]=a/r,g[e*3+1]=f/r,g[e*3+2]=h/r}n.set(g),t.attributes.normal.needsUpdate=!0}var ro=[new C0(.3,.43,.86,.8),new C0(.24,.46,.9,.76),new C0(.6,.2,.8,.7)],io=[1,.6,.5],lo="tile=max(.9,.27*pow(length(instanceMatrix[0].xyz),.62));",co=H0+`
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
`,fo=`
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
    float bare=clamp(make.x*(.4+1.2*stock1.r)+stock1.g*.75+stock2.g*.3+corner*smoothstep(.42,.66,stock2.r*.55+weather*.55)*.8,0.,1.);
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
      color+=mix(vec3(1.,.72,.42),vec3(.62,.8,1.),step(.62,weather))*night*night*3.2;
    }
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(matte+f0*.6+.02)*1.15;
`,po=`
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
`;var ye=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function $t(t,l){let o=1;for(;o<t.length-1&&t[o][0]<l;)o++;let[n,c]=t[o-1],[i,p]=t[o];return Vt(c,p,A0((l-n)/(i-n),0,1))}function Qt(t,l,o,n,c=!1){let i=t.box.bind(t),p=t.loft.bind(t),m=ye[o],v=m.W*l.arm,g=m.H,s=l.color.clone().lerp(new O(1,.92,.79),.64).multiplyScalar(2.6),e=c?11844276:n.pick([8488325,5988968,6910071,7566186]),a=c?2062922:n.pick([7487539,10123342,6046261,4150627]),f=new O(.25,1,.5).multiplyScalar(2.4),h=u=>g*$t(m.high,u),r=u=>v*$t(m.beam,u),d=u=>{u(-1),u(1)},y=[-.458,-.3,-.05,.12,.25,.35,m.nose].filter((u,k,C)=>!k||u>C[k-1]&&u<=m.nose);p(y.map(u=>[u,0,0,h(u)*1.38,r(u)*1.6]),3159612,.48);let b=o>2?11:9,T=(m.nose-.004+.427)/b;for(let u=0;u<b;u++){let k=-.427+u*T,C=k+T-.006,V=(k+C)/2,R=u===3?a:n.pick([e,e,5988968,8488325]),P=(H,_)=>[H,-.002,0,h(H)*1.68*_,r(H)*1.81*_];p([P(k,.92),P(k+.007,1),P(V,1.012),P(C-.007,1),P(C,.896)],R,.63),d(H=>{let _=r(V)*.67*H;i(V,h(V)*.7,_,T*.6,.014,.015,3159612);for(let Q=0;Q<4;Q++)i(k+.018+Q*.013,h(k)*.78,_,.007,.012,.014,Q===1?5988968:1382686)})}d(u=>{for(let k=0;k<14;k++){let C=-.396+k*.052;if(C>m.nose-.05)break;let V=r(C)*u;if(i(C,-.004,V*.89,.05,h(C)*.32,.017,527376),i(C,.008,V*.946,.049,.003,.012,5988968),k%3&&i(C+.006,7e-4,V*.98,.026,.0018,.003,s),o>1)for(let R=0;R<4;R++)i(C-.021+R*.014,-.003,V*.99,.003,h(C)*.24,.004,R%2?5988968:3159612)}});let x=(u,k,C,V,R,P=e)=>{p([[u-R*.5,k,C,V*1.5,V*1.5],[u-R*.32,k,C,V*1.95,V*1.8],[u+R*.12,k,C,V*1.9,V*1.75],[u+R*.42,k,C,V*1.35,V*1.2],[u+R*.5,k,C,V*.8,V*.72]],P,.58);for(let H=0;H<4;H++)i(u-R*.3+H*R*.13,k,C,R*.045,V*2.05,V*1.9,H===2?a:3159612,.6);t.engine(u-R*.5-V*.75,k,C,V,l.color)};c?M():{1:z,2:L,3:B,4:S}[o]();function M(){d(u=>{for(let k of[-.17,-.055]){t.tube(k,.004,u*.094,.098,.074,e,14);for(let C of[-.036,.036])t.tube(k+C,.004,u*.094,.008,.079,a,14);t.tube(k,.004,u*.094,.006,.0785,f,14)}p([[-.42,.004,u*.04,.03,.05],[-.36,.008,u*.09,.03,.07],[-.24,.006,u*.09,.024,.05]],3159612,.5),x(-.33,.004,u*.1,.036,.17),p([[.1,.004,u*.05,.05,.05],[.17,.008,u*.12,.04,.04],[.215,.01,u*.142,.036,.034]],e,.5),t.tube(.215,.01,u*.142,.03,.05,a,12),p([[.22,.01,u*.142,.03,.026],[.36,.012,u*.138,.026,.022],[.45,.01,u*.112,.022,.02]],e,.5),p([[.25,.027,u*.142,.004,.008],[.4,.027,u*.132,.004,.008]],f,.5,4),t.tube(.45,.01,u*.112,.024,.036,a,12),p([[.455,.01,u*.11,.018,.018],[.5,.006,u*.084,.014,.012],[.515,.004,u*.07,.006,.006]],5988968,.5),i(.508,.005,u*.076,.008,.01,.012,f)});for(let u=0;u<4;u++)for(let k of[-1,1])i(.19+u*.044,.034,k*.022,.034,.006,.03,3159612,.4),p([[.177+u*.044,.043,k*.022,.006,.008],[.192+u*.044,.044,k*.022,.009,.02],[.207+u*.044,.043,k*.022,.004,.006]],u%2?e:a,.5,6);for(let u of[-1,1])i(-.1,u*.046,0,.1,.006,.026,f,.2),i(-.1,u*.046,0,.028,.006,.084,f,.2);t.engine(-.5,0,0,.056,l.color)}function z(){d(u=>{p([[-.4,.008,u*.05,.03,.05],[-.33,.012,u*.1,.026,.075],[-.2,.012,u*.1,.022,.06],[-.14,.006,u*.05,.02,.04]],3159612,.5),x(-.29,.012,u*.122,.034,.27),p([[.12,-.002,u*.026,.055,.034],[.34,.002,u*.028,.044,.024],[.5,.006,u*.031,.03,.017],[.525,.004,u*.031,.012,.01]],5988968,.46),i(.41,.006,u*.031,.05,.048,.026,a,.5),i(.3,-.02,u*.044,.16,.008,.006,3159612)}),p([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],s,.5,6),p([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],e,.5),p([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),i(-.262,-.145,0,.075,.02,.028,3159612,.6),i(-.226,-.145,0,.004,.007,.018,s),t.engine(-.505,0,0,.052,l.color)}function L(){for(let u of[-1,1])d(k=>{p([[-.38,u*.012,k*.03,.03,.05],[-.3,u*.044,k*.085,.026,.06],[-.2,u*.044,k*.085,.02,.05],[-.12,u*.012,k*.04,.018,.03]],3159612,.5),x(-.3,u*.058,k*.106,.034,.25,u>0?e:5988968)});d(u=>{p([[.3,0,u*.1,.05,.03],[.35,0,u*.12,.074,.04],[.45,0,u*.118,.07,.038],[.505,0,u*.1,.04,.026]],e,.5);for(let k=0;k<3;k++)i(.355+k*.036,0,u*.122,.022,.082,.044,k===1?a:3159612,.55);i(.5,.014,u*.085,.014,.012,.036,s),i(.5,-.012,u*.085,.016,.01,.046,527376),p([[-.17,-.016,u*.07,.05,.05],[.1,-.02,u*.066,.04,.04],[.26,-.014,u*.05,.022,.02]],5988968,.63)}),i(.505,0,0,.022,.026,.09,1382686,.5);for(let u=0;u<4;u++)i(.516,0,-.03+u*.02,.006,.012,.008,u%3?s:10123342);t.engine(-.5,0,0,.056,l.color)}function B(){d(u=>{p([[.17,0,u*.07,.09,.07],[.3,0,u*.076,.106,.062],[.42,.002,u*.07,.082,.05],[.51,.004,u*.06,.046,.03],[.528,.004,u*.057,.018,.014]],e,.46);for(let k=0;k<4;k++)i(.255+k*.062,0,u*(.077-k*.002),.04,.115-k*.012,.07-k*.004,k===1?a:5988968,.5);p([[.24,0,u*.036,.05,.006],[.49,.002,u*.036,.028,.005]],s,.5,4),p([[-.27,0,u*.118,.03,.05],[.24,0,u*.11,.024,.04]],527376,.5);for(let k of[-1,1])for(let C=0;C<6;C++){let V=-.232+C*.084+(k>0?.02:0);p([[V-.038,k*.031,u*.118,.05,.044],[V-.03,k*.035,u*.13,.058,.05],[V+.032,k*.035,u*.13,.058,.05],[V+.038,k*.031,u*.118,.05,.044]],(C+(k>0))%5===2?a:n.pick([e,8488325,5988968]),.56),C%2&&i(V+.041,0,u*.142,.005,.012,.006,s)}x(-.37,0,u*.108,.05,.2),t.engine(-.49,-.05,u*.046,.042,l.color),t.engine(-.49,.05,u*.046,.042,l.color)}),t.tube(.38,0,0,.24,.024,1382686,8);for(let u=0;u<7;u++)t.tube(.285+u*.034,0,0,.011,.038,u%2?3159612:10123342,8);t.tube(.503,0,0,.008,.016,s,8)}function S(){d(R=>{for(let H of[-1,1])p([[-.33,H*.026,R*.148*.94,.026,.062],[-.26,H*.034,R*.148,.032,.084],[.3,H*.034,R*.148*.98,.032,.08],[.41,H*.026,R*.148*.86,.026,.056],[.46,H*.016,R*.148*.8,.014,.034]],H>0?e:5988968,.77);p([[-.3,0,R*.148*.9,.04,.044],[.38,0,R*.148*.86,.036,.036]],527376,.74);for(let H=0;H<15;H++){let _=-.27+H*.044,Q=R*(.148+.034-Math.max(0,_-.2)*.12);i(_,0,Q,.007,.066,.014,H%5?5988968:a),i(_+.018,.014,Q*.985,.014,.0018,.003,H%3?s:10123342),i(_+.018,-.014,Q*.985,.02,.002,.003,3159612)}for(let H=0;H<5;H++)p([[-.24+H*.13,0,R*.07,.034,.05],[-.2+H*.13,0,R*.112,.026,.05]],3159612,.5);i(.462,0,R*.148*.8,.006,.012,.026,s),x(-.375,0,R*.142,.045,.17),t.engine(-.495,-.018,R*.052,.05,l.color)});let u=.052,k=.0585,C=.0755,V=.079;i(-.0025,k-.006,u,V*5+.01,.012,.088,3159612);for(let R=0;R<=5;R++)i(-.2+R*V,(k+C)/2,u,.011,C-k,.088,R%5?5988968:e,.3);for(let R=0;R<5;R++){let P=-.1605+R*V,H=!R||R===4;if(d(_=>{let Q=u+_*.039;i(P,(k+C)/2-.001,Q,V-.009,C-k-.002,.01,e,.3),H?i(P,C-.004,u+_*.0172,V-.014,.005,.0325,R?5988968:a):i(P,k+.011,Q-_*.0056,V-.02,.0026,.0016,s)}),!H){d(_=>i(P+_*(V/2-.0062),k+.011,u,.0016,.0026,.05,s)),i(P,k+5e-4,u,V-.014,.001,.066,527376);for(let _=0;_<6;_++){let Q=P+(_%2?.0165:-.0165),h0=u+(Math.floor(_/2)-1)*.021;i(Q,k+.002,h0,.011,.003,.004,3159612),(_*5+R*3)%7!==3&&(p([[Q-.009,k+.0055,h0,.003,.004],[Q+.001,k+.006,h0,.0038,.0044],[Q+.011,k+.0055,h0,8e-4,.001]],_%3?10987682:a,.6,6),p([[Q-.0085,k+.0053,h0,.001,.0165],[Q+.003,k+.0053,h0,.001,.003]],5988968,.5,4))}}}i(.275,.047,u,.16,.013,.06,3159612,.4);for(let R=0;R<5;R++)i(.217+R*.027,.052,u,.016,.008,.064,R===2?a:R%2?5988968:e,.4);for(let R of[.031,.071]){t.tube(.415,.038,R,.15,.028,5988968,10);for(let P=0;P<4;P++)t.tube(.356+P*.04,.038,R,.012,.034,P===3?a:3159612,10);t.tube(.4915,.038,R,.003,.025,s,10),t.tube(.4935,.038,R,.003,.019,527376,10)}i(.42,.028,u-.012,.12,.012,.05,3159612,.5),i(.507,-.004,0,.012,.03,.05,527376,.5)}let w=o===4?-.19:-.236,q=o===4?-.046:0,F=h(w)*.8,W=(u,k,C,V,R,P,H)=>i(u,k,C,V,R,P,H,.72),N=(u,k,C,V)=>{i(u,V+C/2,k,.0026,C,.0019,3159612),i(u,V+C,k,.003,.0016,.011,5988968),i(u,V+C*.7,k,.0024,.0014,.017,5988968)};if(o===3)W(w,F+.012,0,.2,.03,.1,e),W(w-.01,F+.034,0,.15,.018,.084,8488325),d(u=>{p([[w-.062,F+.07,u*.03,.075,.024],[w+.03,F+.064,u*.03,.062,.026],[w+.058,F+.05,u*.03,.03,.02]],u>0?e:5988968,.6);for(let k=0;k<3;k++)i(w-.004,F+.058+k*.016,u*.0435,.07-k*.012,.0026,.003,s);N(w-.05,u*.03,.05,F+.105),N(w-.03,u*.034,.03,F+.1)}),i(w+.012,F+.074,0,.036,.013,.044,10987682,.6),i(w+.031,F+.074,0,.003,.005,.038,s);else if(o===4){for(let u=0;u<5;u++){let k=F+.018*u;W(w-u*.007,k,q,.17-u*.022,.022,.056-u*.006,u===3?1382686:u===4?10987682:e),u===3&&W(w-.02,k,q,.1,.0028,.043,s)}p([[w+.02,F+.09,q,.02,.02],[w+.034,F+.104,q,.024,.03],[w+.05,F+.1,q,.012,.024]],5988968,.6),i(w-.03,F+.104,q,.006,.03,.05,3159612),N(w-.05,q,.06,F+.085),N(w-.02,q+.012,.04,F+.085)}else{let u=o===1?3:4;for(let k=0;k<u;k++){let C=F+.016*k;W(w-k*.012,C,0,.17-k*.032,.02,.076-k*.012,k===u-1?10987682:k===u-2?1382686:e),k===u-2&&W(w-k*.012+.001,C,0,.1,.0026,.054,s)}N(w-.05,.012,.045,F+.03),N(w-.036,-.014,.03,F+.04),o===2&&d(k=>{p([[w+.03,F+.016,k*.05,.03,.012],[w+.07,F+.014,k*.046,.03,.01]],3159612,.6),i(w+.05,F+.017,k*.054,.032,.02,.003,a)})}let G=o===1?26:o===2?58:o===3?124:170;for(let u=0;u<G;u++){let k=n.range(-.42,m.nose-.12),C=n.range(-.57,.57)*r(k),V=h(k)*.79,R=n.range(.006,.055),P=n.range(.006,.019),H=n.range(.006,.019);o===4&&C>.008&&k>-.2||(i(k,V,C,R,H,P,n.pick([1382686,3159612,5988968,e])),u%3===0&&i(k,V+H*.5,C,R*.79,.0035,P*.46,u%6?8488325:527376),u%5===0&&i(k,-V,C,R,.016,P,5988968))}for(let u=0;u<(o>2?7:4);u++){let k=n.range(-.32,.1),C=n.range(.08,.22),V=n.range(-.5,.5)*r(k+C/2);if(!(o===4&&V>.008))for(let R of[-1,1])i(k+C/2,R*h(k+C/2)*.86,V,C,.005,.0045,u%3?3159612:10123342)}for(let u of[1,-1]){let k=o===4?.135:o===3?.128:.103,C=o===3?.107:o===4?.098:.085;d(R=>{let P=k*R;i(.017,u*(C-.055),P*.72,.087,.031,k*.95,3159612,.6),i(.017,u*(C-.045),P,.077,.055,.07,e,.47),i(.017,u*(C-.023),P,.067,.012,.063,1382686,.39),t.mounts.push([.017,u*C,P])});let V=h(.29)*.96+.031;i(.283,u*(V-.042),0,.113,.052,.082,3159612,.48),i(.283,u*(V-.026),0,.079,.019,.071,e,.55),t.mounts.push([.283,u*V,0])}let E=new O(16752453).multiplyScalar(2.4),d0=o===3?.176:o===4?.19:.092,J=o===3?.061:o===4?.052:.024;t.ramp=[.194,J+.014,d0],d(u=>{let k=u*d0;i(.155,J,k*.62,.068,.024,Math.abs(k)*.85,3159612,.5),i(.155,J+.006,k,.074,.026,.028,3159612,.5),i(.166,J+.014,k,.054,.016,.024,a,.55);for(let C=0;C<3;C++)i(.194,J+.014,k+u*(C-1)*.0065,.006,.008,.0045,E)})}var{sin:a0,PI:n0,sqrt:T0,min:f0,max:Zt}=Math,Me=[null,t=>({x:-.5+.88*t,z:.014+.27*(1-t)**1.2,y:-.09*(1-t)**1.2,h:.12+1.05*a0(n0*t**1.4),w:.018+.1*a0(n0*t**1.4),bank:.22}),t=>({x:-.05+.5*t,z:.012+.262*T0(1-t*t*.995),y:.03*(1-t)**2,h:.16+.82*t**.7*T0(1-t**9),w:.022+.088*t**.8*T0(1-t**9),bank:.12*(1-t)}),t=>{let l=f0(1,t/.34),o=Zt(0,t-.4)/.6;return{x:-.47+.97*t,z:.05+.21*a0(l*n0/2)-.17*o**1.5,y:-.012+.03*t*t,h:(.2+1.15*a0(n0*f0(1,.16+t*.8))**.9)*T0(1-t**10),w:(.03+.088*a0(n0*f0(1,.1+t*.86)))*T0(1-t**12),bank:.42-.3*t}},t=>({x:-.48+.985*t,z:.012+.282*a0(n0*t)**.62,y:.012*a0(n0*2*t),h:.2+1.2*a0(n0*t)**.7,w:.024+.062*a0(n0*t)**.8,bank:.34*a0(n0*t)})];function Xt(t,l,o,n){let c=t.loft.bind(t),i=n.pick([8742992,6705476,6444107,7493965]),p=n.pick([11179904,9864825,11116944]),m=3418920,v=1644827,g=[0,.15,.2,.262,.315][o]*l.arm,s=[0,.05,.058,.081,.066][o],e=f0(1.16,l.fin),a=l.color.clone().multiplyScalar(2.79),f=r=>.014-.028*Math.cos(5*r),h=(r,d)=>[r,f(r),0,d*s*1.54,d*s*1.17];c([h(-.445,.1),h(-.35,.76),h(-.21,1.09),h(-.08,1.12),h(.09,.76),h(.28,.54),h(.42,.01)],v,.49,12);for(let r=0;r<18;r++){let d=-.362+r*.038,y=1.21-.9*Math.abs(d+.118)*1.64;c([h(d,y*.91),h(d+.008,y),h(d+.02,y*.95)],r%5===0?10123342:i,.52,10)}for(let r of[-1,1]){let d=f0(n.range(.98,1.02)*l.arm,(.337-.045*f0(1.12,l.sweep))/[1,.284,.274,.26,.294][o]),y=(S,w=1,q=0)=>{let F=Me[o](f0(1,Zt(0,S)));return[F.x,F.y*e+q,r*F.z*d,s*F.h*w*1.12,F.w*w*f0(1.12,l.sweep),r*F.bank]},b=(S,w,q,F,W,N=0)=>{let G=[];for(let E=0;E<=F;E++)G.push(y(S+(w-S)*E/F,q*(E===0||E===F?.93:1),N));c(G,W,.47,10)};b(0,1,.78,24,m);let T=[0,6,6,8,11][o];for(let S=0;S<T;S++)if(b(S/T+.002,(S+1)/T-.004,1.06,4,S%4===0?i:p),b(S/T+.004,S/T+.012,1.09,2,S%3===1?10123342:m),S>0&&S<T-1){let w=y((S+.15)/T);for(let q=0;q<3;q++){let F=y((S+.14+.12*q)/T,.067,w[3]*.4),W=y((S+.22+.12*q)/T,.035,w[3]*.46);F[2]+=.34*w[4]*r,W[2]+=.34*w[4]*r,c([F,W],q===0&&S%3===0?a:v,.55,6)}}if(o===2)t.engine(-.47,.004,r*.062,.05,l.color,!0),c([[-.44,.004,r*.06,.03,.03],[-.33,.004,r*.05,.05,.05],[-.16,0,r*.03,.02,.03]],i,.5,10);else{let S=y(o===1?.07:.16);t.engine(S[0]-.035,S[1]-.006,S[2]*(o===1?1:.86),o===1?.036:.044,l.color,!0)}let x=y(.62),M=l.color.clone().lerp(new O(12092671),.55).multiplyScalar(2.4),z=x[1]+x[3]*.24,L=x[2];r>0&&(t.ramp=[x[0]+.042,z+.006,Math.abs(L)]),c([[x[0]-.042,z-.006,L,.024,.032],[x[0]+.005,z+.006,L,.03,.038],[x[0]+.042,z+.005,L,.014,.022]],10123342,.48,8),t.box(x[0],x[1]+x[3]*.06,L,.056,Math.max(.024,x[3]*.55),.024,m,.5),t.box(x[0]+.036,z+.006,L,.014,.009,.016,M,.5);let B=(S,w,q)=>c([[S-.2,.001,r*.025,.055,.061],[S-.16,.017,r*w*.39,.05,w*.72],[S-.062,.01,r*w*.7,.041,w*.75],[S,.008,r*w*.76,.016,.04]],q,.52,10);if(o===1)B(-.07,.15,i);else if(o===2)B(-.02,.2,i),B(.29,.19,3159612);else for(let S=0;S<(o===4?3:2);S++)B((o===4?-.13:-.14)+S*.12,.262*d,S?3159612:i);if(o===2)for(let S of[1,-1])c([[-.5,S*.15*e,r*.03,.006,.004],[-.42,S*.105*e,r*.034,.075,.01],[-.33,S*.045,r*.03,.06,.02],[-.24,S*.02,r*.02,.02,.02]],S>0?p:i,.45,8);if(o===3){for(let S=0;S<4;S++){let w=y(.3+S*.115),q=y(.37+S*.115),F=y(.425+S*.115);c([[w[0],w[1]+w[3]*.36,w[2],.02,.02],[q[0],q[1]+q[3]*.52,q[2]*1.015,.05-.006*S,.016],[F[0],F[1]+F[3]*.44,F[2],.014,.008]],S%2?i:p,.45,8)}for(let S=0;S<3;S++){let w=y(.7+S*.085),q=.052-.008*S;c([[w[0]-.03,w[1],w[2]*.93,.03,.05],[w[0],w[1],w[2]*.93-r*q*.55,.024,.045],[w[0]+.045,w[1],w[2]*.93-r*q*1.35,.004,.006]],S%2?10123342:i,.5,8)}}if(o===3){let S=(q,F=1)=>{let W=-.2-.27*q,N=.62+.5*q,G=.03+.145*Math.sin(q*1.7);return[W,.03+G*Math.sin(N+.35)*e,r*G*Math.cos(N)*1.25,(.075-.066*q)*F,(.034-.028*q)*F,r*(.5+.25*q)]},w=(q,F,W,N)=>c(Array.from({length:6},(G,E)=>S(q+(F-q)*E/5,W)),N,.45,10);w(0,1,.8,m);for(let q=0;q<5;q++)w(q/5+.01,(q+1)/5-.015,1.07,q%3?p:i),q&&w(q/5-.006,q/5+.004,1.1,10123342);c([[-.235,.06,r*.036,.022,.02],[-.12,.05,r*.04,.034,.026],[-.02,.03,r*.03,.012,.014]],10123342,.5,8)}if(o===4){let S=.22*e;for(let w=0;w<3;w++){let q=-.362+.071*w,F=S*(1-w*.17),W=r*(.041+.014*w);c([[q-.028,F,W+.046*r,.005,.005],[q+.024,F*.77,W+.041*r,.061,.014],[q+.08,F*.45,W+.026*r,.09,.028],[q+.142,.019,W,.064,.051],[q+.21,.007,W,.016,.022]],w===1?m:p,.42,8),c([[q-.029,F,W+.047*r,.003,.003],[q+.022,F*.86,W+.042*r,.014,.017],[q+.123,.035,W,.022,.023]],i,.43,6)}for(let w=0;w<5;w++){let q=y(.36+w*.085),F=q[2]*.6;c([[q[0]-.03,q[1]-.004,F,.014,.02],[q[0],q[1]-.006,F,.034,.046],[q[0]+.034,q[1]-.004,F,.012,.016]],w%2?i:m,.5,10),t.box(q[0]+.002,q[1]-.024,F,.026,.003,.02,a,.6),c([[q[0]-.006,q[1],F,.008,.012],[q[0]+.004,q[1]+.004,q[2]*.9,.012,.018]],m,.5,6)}}if(o>=2){let S=(w,q,F)=>{let W=y(w),N=W[5],G=q*W[3],E=F*W[4]*r;return W[1]+=G*Math.cos(N)-E*Math.sin(N),W[2]+=E*Math.cos(N)+G*Math.sin(N),W[3]=.0068,W[4]=.0048,W};for(let w=0;w<20;w++){let q=(o===2?.3:.2)+w*.027,F=S(q,.23,.47),W=S(q+.026,.23,.47);c([F,W],v,.52,4);for(let N=0;N<3;N++){let G=S(q+N*.006+.003,.23,.489),E=S(q+N*.006+.006,.23,.489);G[3]=E[3]=.0016,c([G,E],(w+N)%4?a:10123342,.58,4)}}for(let w=0;w<13;w++){let q=.22+w*.035,F=S(q,.495,.14),W=S(q+.023,.495,.14);F[4]=W[4]=.015,c([F,W],w%4?3159612:10123342,.45,4)}}}o===1&&(c([[-.42,.15*e,0,.006,.005],[-.35,.115*e,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],p,.45,8),c([[-.415,.152*e,0,.004,.004],[-.33,.128*e,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),c([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],i,.5,8)),t.engine(-.428,0,0,s*.88,l.color,!0);for(let r of[1,-1]){for(let d of[1,-1]){let y=d*Math.max(.108,g*.73),b=s*1.41+.021;c([[-.074,-.005,y*.84,.055,.058],[-.011,r*(b*.39),y,.101,.082],[.057,r*(b*.47),y,.095,.064],[.149,-.033,y*.82,.023,.039]],i,.47,10),t.box(.019,r*(b-.03),y,.071,.036,.059,3159612,.49),t.mounts.push([.019,r*b,y])}c([[.186,.002,0,.026,.13],[.274,r*.016,0,.076,.124],[.34,.005,0,.024,.092]],m,.41,10),t.mounts.push([.268,r*.071,0])}}function Yt(t,l,o,n){let c=t.loft.bind(t),i=t.box.bind(t),p=n.pick([3486790,2897476,3354698]),m=n.pick([6118008,5269112,5921908]),v=1447197,g=n.pick([10130616,8824490]),s=l.color.clone().multiplyScalar(1.9),e=l.color.clone().lerp(new O(.02,.02,.05),.55),a=x=>{x(-1),x(1)};function f(x,M,z,L,B,S,{belly:w=.38,lift:q=0,sweep:F=0,bank:W=0,mat:N=p,sides:G=6,tip:E=.05}={}){let d0=M-x,J=(C,V,R=0)=>[x+d0*C,z+q*C+R*B*.06,L+F*C,B*V,S*V*(1+.1*R),W],u=n.range(-1,1);c([J(0,E),J(w*.42,.72,u),J(w,1,-u*.6),J(w+(1-w)*.55,.7,u*.5),J(1,E*.6)],N,.55,G);let k=(C,V,R)=>c([J(C,R*.86),J((C+V)/2,R),J(V,R*.84)],n()<.5?m:p,.5,G);d0>.12&&(k(w-.17,w-.03,1.045),k(w+.02,w+.2,.965),c([[x+d0*(w-.2),z+q*w,L+F*w,B*1.03,S*.1,W],[x+d0*(w+.3),z+q*(w+.3),L+F*(w+.3),B*.86,S*.07,W]],g,.5,4))}let h=(x,M,z,L,B,S,w=s)=>c([[x,z,L,B*.2,S*.2],[x+(M-x)*.35,z,L,B,S],[M,z,L,B*.15,S*.15]],w,.5,6);function r(x,M,z,L){for(let B=0;B<5;B++){let S=(B+.5)*X/5;c([[x-L*.7,M+Math.cos(S)*L*.72,z+Math.sin(S)*L*.72,L*.2,L*.2],[x+L*.3,M+Math.cos(S)*L*.66,z+Math.sin(S)*L*.66,L*.42,L*.42],[x+L*1.7,M+Math.cos(S)*L*.4,z+Math.sin(S)*L*.4,L*.16,L*.16]],B%2?p:v,.5,5)}t.engine(x+L*.3,M,z,L*.8,l.color,!0)}if(o===1)f(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),f(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:m}),h(-.4,.47,0,0,.02,.05),a(x=>{f(-.36,.12,0,x*.105,.05,.034,{belly:.45,mat:v,sweep:-x*.03}),f(-.5,-.2,x*.02,x*.062,.036,.028,{belly:.5}),h(-.3,.02,0,x*.076,.008,.026,e)}),r(-.45,0,0,.05);else if(o===2){a(x=>{let M=x>0?1:.86;f(-.46,.52*M,.012,x*.086,.17,.064,{belly:.36,sweep:-x*.028,lift:-.01,mat:x>0?p:m}),f(-.3,.34*M,-.074,x*.066,.052,.04,{belly:.4,mat:v,sweep:-x*.014}),f(-.42,.02,.092,x*.07,.05,.03,{belly:.5,lift:.012,mat:m}),h(-.34,.4*M,.012,x*.05,.05,.01),r(-.44,.01,x*.086,.042)});for(let x=0;x<3;x++){let M=-.24+x*.13;c([[M-.04,0,0,.03,.09],[M,.004,0,.062,.13],[M+.045,0,0,.024,.08]],x===1?p:v,.5,6)}h(-.36,.3,.002,0,.034,.034)}else if(o===3){f(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:m}),a(x=>{f(-.48,.525,-.026,x*.118,.074,.086,{belly:.36,sweep:-x*.055,lift:.026,bank:x*.35}),f(-.28,.36,-.066,x*.062,.036,.05,{belly:.42,mat:v,sweep:-x*.02}),h(-.4,.43,-.01,x*.076,.014,.02),r(-.46,-.024,x*.114,.052)}),h(-.42,.33,.012,0,.03,.034);for(let x=0;x<8;x++){let M=-.35+x*.085,z=1-.075*Math.abs(x-2.5);c([[M-.016,.012,0,.03*z,.036*z],[M,.014,0,.062*z,.07*z],[M+.022,.012,0,.026*z,.03*z]],x%3?v:p,.5,6)}for(let x=0;x<9;x++){let M=(x+.5)*X/9,z=.014+Math.cos(M)*.128,L=Math.sin(M)*.178;if(Math.abs(M-Math.PI)<.5)continue;let B=.15+.07*Math.cos(M*2+l.arm*9);f(-.25-B*.5,-.25+B*.7,z,L,.042,.026,{belly:.42,mat:x%3?p:m,bank:-M}),c([[-.262,z*.84,L*.84,.008,.008],[-.236,z*.84,L*.84,.008,.008]],s,.5,5)}r(-.43,.09,0,.044)}else{f(-.47,.53,0,0,.108,.082,{belly:.32,mat:m}),f(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),f(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:v}),a(x=>{f(-.45,.42,0,x*.098,.054,.052,{belly:.38,sweep:-x*.03}),h(-.4,.44,0,x*.06,.022,.016),r(-.44,0,x*.096,.05);for(let M=0;M<4;M++)i(-.13+M*.045,0,x*.252,.03,.052,.004,M%2?e:s,.5)});for(let x=0;x<14;x++){let M=(x+.5)*X/14,z=Math.cos(M)*.158,L=Math.sin(M)*.262;if(Math.abs(z)<.024)continue;let B=.23+.09*Math.sin(x*2.4+l.arm*7);f(-.07-B*.55,-.07+B*.6,z,L,.05,.03,{belly:.4,mat:[p,m,p,v][x%4],bank:-M}),x%2&&h(-.07-B*.3,-.07+B*.34,z*.87,L*.87,.007,.007)}a(x=>{for(let M of[-.17,-.02])c([[M-.02,0,x*.12,.012,.04],[M,0,x*.18,.016,.07],[M+.02,0,x*.236,.01,.03]],v,.5,6)}),r(-.45,.012,0,.054)}let d=[0,.118,.128,.19,.14][o],y=[0,.096,.13,.13,.15][o];for(let x of[1,-1]){a(z=>{c([[-.09,x*y*.3,z*d*.9,.02,.02],[-.02,x*y*.52,z*d,y*.62,.05],[.05,x*y*.52,z*d,y*.6,.048],[.12,x*y*.32,z*d*.92,.016,.016]],p,.5,6),c([[-.026,x*(y-.03),z*d,.03,.05],[.06,x*(y-.03),z*d,.03,.05]],m,.55),i(.018,x*(y-.047),z*d,.07,.004,.052,e,.5),t.mounts.push([.019,x*y,z*d])});let M=[0,.066,.094,.112,.1][o];c([[.2,x*(M-.045),0,.02,.03],[.25,x*(M-.032),0,.042,.06],[.31,x*(M-.032),0,.04,.056],[.37,x*(M-.05),0,.014,.02]],m,.5,6),o===2&&c([[.18,x*.01,0,.05,.1],[.27,x*.04,0,.09,.05],[.36,x*.01,0,.04,.08]],v,.5,6),t.mounts.push([.275,x*M,0])}let b=[0,.1,.13,.15,.13][o],T=[0,.03,.05,.03,.03][o];t.ramp=[.2,T+.008,b],a(x=>{c([[.1,T,x*b,.014,.014],[.15,T+.006,x*b,.032,.034],[.2,T+.006,x*b,.014,.018]],v,.5,6),i(.196,T+.007,x*b,.008,.008,.012,s,.5)})}var we=[.36,-.36];function D0(t,l,o){let n=new R0(l,o),c=U(),i=U(),p=U(),m=U(),v=t.p,g=1/0;for(let{box:s,start:e,end:a}of t.solids)if(n.intersectsBox(s))for(let f=e*3;f<a*3;f+=9)c.fromArray(v,f),i.fromArray(v,f+3),p.fromArray(v,f+6),n.intersectTriangle(c,i,p,!1,m)&&(g=Math.min(g,l.distanceTo(m)));return g}var ke=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function Jt(t,l,o,n,c,i,p){let m=c.clone().negate(),v=U(l,o,n).addScaledVector(c,.8),g=D0(t,v,m);if(!(g<.79))return null;let s=0;for(let[e,a]of ke){let f=v.clone();c.x?(f.y+=e*i,f.z+=a*i):(f.x+=e*i,c.y?f.z+=a*i:f.y+=a*i);let h=D0(t,f,m);if(h<g-i*1.5)return null;s+=h<g+i*p}return s>2?v.addScaledVector(c,-g):null}function oe(t,l,o){let n=t.thrusters=[],c=[0,.0125,.0105,.0095,.0085][o],i=(s,e)=>{for(let a of[1.6,4])for(let[f,h,r]of e){let d=[1,-1].map(b=>U(s[0],s[1],s[2]*b)),y=[];for(let[b,T]of[1,-1].entries()){let x=Jt(t,f,h,r*T,d[b],c,a);if(!x||n.some(M=>M.distanceTo(x)<c*5))break;y.push(x)}if(!(y.length<2||y[0].distanceTo(U(y[1].x,y[1].y,-y[1].z))>.03)){y.forEach((b,T)=>n.push(Object.assign(b.addScaledVector(d[T],c*.9),{dx:d[T].x,dy:d[T].y,dz:d[T].z,size:c})));return}}},p=[1,.9,1.1,.78,.66,.54,.42];for(let s of we){i([0,0,1],p.flatMap(e=>[0,.02,-.02,.04,-.04].map(a=>[s*e,a,0])));for(let e of[1,-1])i([0,e,0],p.flatMap(a=>[.03,.045,.065,.018,.09,.125,.17].map(f=>[s*a*.94,0,f])))}for(let s of[1,-1])i([0,s,0],[0,.06,-.06,.1,-.12].flatMap(e=>[.075,.1,.055,.14,.18,.22].map(a=>[-.12+e,0,a])));let m=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(s=>[0,.02,-.02,.04,-.04].map(e=>[0,e,s])).map(s=>[D0(t,U(.8,s[1],s[2]),U(-1,0,0)),s]).filter(s=>s[0]<.75).sort((s,e)=>s[0]-e[0]),v=n.length;if(i([1,0,0],m.map(s=>s[1])),n.length===v)for(let s=0;s<30&&n.length===v;s++){let e=.36-.05*(s%10),a=[0,.025,-.025][Math.floor(s/10)],f=[];for(let h of[1,-1]){let r=Jt(t,e,a,0,U(0,0,h),c,4);if(!r||n.some(d=>d.distanceTo(r)<c*6)||(r.z+=h*c*.8,D0(t,U(.9,r.y,r.z),U(-1,0,0))<.9-r.x-c))break;f.push(Object.assign(r,{dx:1,dy:0,dz:0,size:c}))}f.length>1&&n.push(...f)}let g=[5988968,10123342,4012880][l.family];for(let{x:s,y:e,z:a,dx:f,dy:h,dz:r}of n){let d=c,y=-.9*d,b=s+f*y,T=e+h*y,x=a+r*y;if(f){t.box(b-d,T,x,d*3.4,d*1.7,d*1.7,g,.6),t.box(b+d*.75,T,x,d*.3,d,d,1382686,.6);continue}t.box(b,T,x,d*4.6,d*(h?1.3:2),d*(r?1.3:2),g,.6);for(let M of[-1,0,1])t.box(b+M*d*1.35,T+h*d*.62,x+r*d*.62,d*.95,d*(h?.5:1.2),d*(r?.5:1.2),M?3159612:1382686,.55)}}var r0=.25,J0={pos:U(),vel:U(),rot:new l0},z0={pos:U(),vel:U(),rot:new l0},K0={pos:U(),vel:U(),rot:new l0},v0=new l0;function tt(t,l,o){let n=t.probe??=Object.assign(Object.create(t),{});Object.assign(n,o),W0(n,l)}function Kt(t,l,o){return v0.copy(t.rot).invert().multiply(l.rot),o.set(v0.x,v0.y,v0.z).multiplyScalar((v0.w<0?-2:2)/r0)}var te=U(),Te=(t,l)=>t.ram&&l>t.ram.from-r0||t.shoves?.some(o=>l>o.t-r0*1.1&&l<o.t+r0*1.1);function ze(t,l,o){return Te(t,l)?(o.couple.set(0,0,0),o.push.set(0,0,0),o):(tt(t,l-r0,J0),tt(t,l,z0),tt(t,l+r0,K0),Kt(J0,z0,te),Kt(z0,K0,o.couple).sub(te).divideScalar(r0),o.push.copy(K0.pos).add(J0.pos).addScaledVector(z0.pos,-2).divideScalar(r0*r0).applyQuaternion(v0.copy(z0.rot).invert()),o.couple.divideScalar(.0065),o.push.divideScalar(1.5),o)}var et=.874;function ae({x:t,y:l,z:o,dx:n,dy:c,dz:i},{couple:p,push:m}){return U0(-(p.x*(l*i-o*c)*9+p.y*(o*n-t*i)*2.8+p.z*(t*c-l*n)*2.8)-(m.x*n+m.y*c+m.z*i)*.55,.12,1)}var Se=()=>({couple:U(),push:U()}),S0=(t,l)=>{let o=Math.sin(t*12.9898+l*78.233)*43758.5453;return o-Math.floor(o)};function zo(t,l,o,n,c){if(t.ram&&n>t.ram.from)return 0;let i=ae(l,c),p=0;if(i>0){let s=n*3.1+S0(t.id,3)*9,e=Math.floor(s),a=s-e,f=.22+.95*i;p=(.45+.55*i)*U0(a,0,.05)*(1-U0(a,f-.1,f))*(f>1?1:.7+.3*S0(e+o,t.id)),i>et&&(p=.45+.55*i)}let m=n/2.7+S0(t.id,7),v=Math.floor(m),g=(m-v)*2.7-S0(v,t.id)*2;return g>0&&g<.2&&Math.floor(S0(t.id+5,v)*9)===o%9&&(p=Math.max(p,.5*Math.sin(g/.2*Math.PI))),A0(p,0,1)}function So(t,{x:l,y:o,z:n},c){return c.set(l,o,n).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}var qe=(t,l,o)=>G0(t,l,o)||!!l.seat&&G0(t,l.seat,o),ee=Se();function qo(t){let l=[],o=t.model?.thrusters??[],n=Math.min(t.die,t.depart-2,t.systems?.drive.down??1/0,170)-.6;if(!o.length)return l;let c=m=>{ze(t,m,ee);let v=0,g=null;for(let s of o){let e=ae(s,ee);e>v&&!qe(t,s,m)&&(v=e,g=s)}return{best:v,jet:g}},i=-9,p=!0;for(let m=Math.max(t.arrive+3,1);m<n;m+=.5){let v=c(m).best>et;if(v&&!p&&m-i>4){let g=m-.5,s=m;for(let e=0;e<5;e++){let a=(g+s)/2;c(a).best>et?s=a:g=a}l.push({t:s,jet:c(s).jet}),i=s}p=v}return l}var $=(t,l,o)=>new gt(t,l,o),p0=1.85,ot=[0,.0125,.0105,.0095,.0085],N0={barrel:.092,race:.036,arc:2.24,dip:.17};function Fe(t,l,o){return t.some(([n,c,i])=>{let p=c<0?-1:1,m=l.x-n,v=l.z-i,g=Math.hypot(m,v);return(l.y-c)*p<-.03-g*N0.dip-o?!1:g<N0.race+.012+o?!0:g>N0.barrel+.008+o?!1:Math.abs(Math.atan2(v,m))<N0.arc+Math.asin(Math.min(1,(o+.012)/g))})}var re=$(),Le=$(),Ce=$(),Re=$(),Bo=$(),Be=.012,_0=128,at=[["x",1,2],["y",2,0],["z",0,1]],y0=t=>Math.max(0,Math.min(_0-1,Math.floor(t/Be)+_0/2));function Ve({p:t,zone:l,color:o,solids:n}){let c=at.map(()=>[]),i=new Int32Array(t.length/9);return n.forEach(({start:p,end:m},v)=>{for(let g=p/3;g<m/3;g++){let s=g*9;i[g]=v,!(l[g*3]>31||l[g*3]<0)&&at.forEach(([,e,a],f)=>{let h=y0(Math.min(t[s+e],t[s+e+3],t[s+e+6])),r=y0(Math.max(t[s+e],t[s+e+3],t[s+e+6])),d=y0(Math.min(t[s+a],t[s+a+3],t[s+a+6])),y=y0(Math.max(t[s+a],t[s+a+3],t[s+a+6]));for(let b=h;b<=r;b++)for(let T=d;T<=y;T++)(c[f][b*_0+T]??=[]).push(g)})}}),{p:t,zone:l,color:o,solids:n,grids:c,owner:i}}function M0({p:t,color:l,grids:o,owner:n},c,i){let p=i.x?0:i.y?1:2,[m,v,g]=at[p],s=i[m],e=[],a=[c.x,c.y,c.z],f=a[v],h=a[g];for(let y of o[p][y0(f)*_0+y0(h)]??[]){let b=y*9,T=t[b+v]-f,x=t[b+g]-h,M=t[b+v+3]-f,z=t[b+g+3]-h,L=t[b+v+6]-f,B=t[b+g+6]-h,S=M*B-z*L,w=L*x-B*T,q=T*z-x*M,F=S+w+q;if(!F||(F>0?S<0||w<0||q<0:S>0||w>0||q>0))continue;let W=((t[b+p]*S+t[b+p+3]*w+t[b+p+6]*q)/F-a[p])*s;W>=0&&e.push({d:W,into:F*s<0,start:n[y],lamp:Math.max(l[b],l[b+1],l[b+2])>1})}if(!e.length)return null;e.sort((y,b)=>y.d-b.d);let r=0,d=e[0].d;for(let[y,b]of e.entries()){let T=!1;for(let x=y-1;x>=0&&b.d-e[x].d<1e-6;x--)e[x].start===b.start&&e[x].into===b.into&&(T=!0);if(!T){if(r<=0&&b.d>d+8e-4)break;r+=b.into?1:-1,d=b.d}}return{d:e[0].d,thick:d-e[0].d,lamp:e[0].lamp}}function Ae({p:t,zone:l,solids:o},n,c){let i=new R0(n,c);for(let{box:p,start:m,end:v}of o)if(i.intersectsBox(p)){for(let g=m*3;g<v*3;g+=9)if(l[g/3]<32&&i.intersectTriangle(re.fromArray(t,g),Le.fromArray(t,g+3),Ce.fromArray(t,g+6),!1,Re))return!0}return!1}var I0=Array.from({length:8},(t,l)=>[Math.cos(l*Math.PI/4),Math.sin(l*Math.PI/4)]),nt=t=>{let l=t.x?$(0,1,0):$(1,0,0);return[l,t.clone().cross(l)]},b0={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};function ne(t,l,o,n,c,i){let p=o.clone().addScaledVector(n,.8),m=n.clone().negate(),v=M0(t,p,m);if(!v||v.d>.795||v.lamp||v.thick<b0.thick*c)return null;let g=p.clone().addScaledVector(n,-v.d),[s,e]=nt(n);if(!ie(l,g,n,c))return null;let a=0,f=v.d+v.thick;for(let h of[b0.foot,b0.foot*.9])for(let[r,d]of I0){let y=M0(t,p.clone().addScaledVector(s,r*c*h).addScaledVector(e,d*c*h),m);if(!y||y.lamp||y.d<v.d-b0.rise*c||y.d>v.d+i*c||y.thick<b0.thick*c*.75)return null;a=Math.max(a,y.d-v.d),f=Math.min(f,y.d+y.thick)}if(g.skirt=Math.max(1.3,a/c+.25),v.d+g.skirt*c>f)return null;for(let[h,r]of I0){let d=M0(t,p.clone().addScaledVector(s,h*c*4.4).addScaledVector(e,r*c*4.4),m);if(d&&d.d<v.d-c*1.5)return null}return g}function ie(t,l,o,n){for(let c=0;c<=10;c+=2)if(Fe(t,re.copy(l).addScaledVector(o,c*n),n*2))return!1;return!0}function se(t,l,o,n){let[c,i]=nt(o);for(let p of[0,.13])for(let[m,v]of p?I0:[[0,0],...I0]){let g=l.clone().addScaledVector(c,m*n).addScaledVector(i,v*n).addScaledVector(o,n*.2);if(p?Ae(t,g,o.clone().addScaledVector(c,m*p).addScaledVector(i,v*p).normalize()):M0(t,g,o))return!1}return!0}var t0=(t,l,o)=>Array.from({length:Math.round(Math.abs(l-t)/o)+1},(n,c)=>t+Math.sign(l-t)*o*c);function le(t,l,o,n,c=!0){let i=t.thrusters=[],{mounts:p,ramp:m}=t,v=Ve({p:t.p,zone:t.zone,color:t.c,solids:[...t.solids]}),g=ot[o],s=h=>i.every(r=>r.distanceTo(h)>g*7)&&(!m||Math.hypot(h.x-m[0],h.y-m[1],Math.abs(h.z)-Math.abs(m[2]))>.045)&&t.engines.every(r=>Math.hypot(h.x-r.x,h.y-r.y,h.z-r.z)>r.size*.8+g*3),e=(h,r,d=null)=>{let y=h.clone().addScaledVector(r,p0*g);i.push(Object.assign(y,{dx:r.x,dy:r.y,dz:r.z,size:g,seat:h,pod:d,skirt:h.skirt}))},a=(h,r)=>{for(let[d,y]of b0.tries)for(let[b,T,x]of r){let M=[];g=ot[o]*d;for(let z of[1,-1]){let L=$(h[0],h[1],h[2]*z),B=ne(v,p,$(b,T,x*z),L,g,y);if(!B||!s(B)||!se(v,B.clone().addScaledVector(L,p0*g),L,g))break;M.push([B,L])}if(!(M.length<2||Math.abs(M[0][0].y-M[1][0].y)+Math.abs(M[0][0].z+M[1][0].z)>.02)){for(let[z,L]of M)e(z,L);return!0}}return!1},f=(h,r,d)=>h.flatMap(y=>r.map(b=>[y,b,d(y,b)])).sort((y,b)=>b[2]-y[2]);for(let h of[1,-1]){a([0,0,1],f(t0(.44*h,.14*h,.02),t0(-.07,.07,.01),(r,d)=>Math.abs(r)-Math.abs(d)*1.2).map(([r,d])=>[r,d,0]));for(let r of[1,-1])a([0,r,0],f(t0(.44*h,.12*h,.02),t0(.02,.31,.0145),(d,y)=>Math.abs(d)-y*.15).map(([d,y])=>[d,0,y]))}for(let h of[1,-1])a([0,h,0],f(t0(-.24,.12,.03),t0(.05,.31,.0145),(r,d)=>d-Math.abs(r+.05)*.5).map(([r,d])=>[r,0,d]));if(!a([1,0,0],f(t0(.03,.29,.0145),t0(-.05,.05,.01),(h,r)=>{let d=M0(v,$(.8,r,h),$(-1,0,0));return d?.8-d.d-Math.abs(r):-9}).slice(0,90).map(([h,r])=>[0,r,h]))){let h=$(1,0,0),r=f(t0(.42,-.3,.02),t0(-.108,.108,.012),(T,x)=>T-Math.abs(x)).map(([T,x])=>[T,x,0,0]),d=[-1,1].flatMap(T=>f(t0(.42,-.3,.02),t0(.03,.29,.013),(x,M)=>x-M*.3).map(([x,M])=>[x,0,M,T])),y=(T,x,M,z)=>{let L=[];for(let B of[1,-1]){let S=$(0,z,z?0:B),w=ne(v,p,$(T,x,M*B),S,g,2.2);if(!w||!s(w))return null;w.addScaledVector(S,g*1.15);for(let q of[1.2,2.4,3.6]){let F=M0(v,w.clone().addScaledVector(h,-q*g).addScaledVector(S,.8),S.clone().negate());if(!F||F.d-.8>g*1.45||F.thick<g)return null}if(!ie(p,w,h,g)||!se(v,w.clone().addScaledVector(h,p0*g),h,g))return null;L.push(w)}return L},b=null;for(let T of[.8,.55,.42]){g=ot[o]*T;for(let x of[...r,...d])if(b=y(...x))break;if(b){for(let x of b)e(x,h,!0);break}}}for(let h of i){let r=Ue(t,h);[He,Pe,De][l.family](r,n,h.pod,c,-h.skirt),r.done()}}function Ue(t,{seat:l,dx:o,dy:n,dz:c,size:i}){let p=$(o,n,c),[m,v]=nt(p),g=Nt(t.layout,l),s=$(),e=$(),a=$(),f=(d,y,b,T=1)=>l.clone().addScaledVector(p,d*i).addScaledVector(m,Math.cos(b)*y*T*i).addScaledVector(v,Math.sin(b)*y*i),h=(d,y,b,T=!1)=>{s.set(0,0,0);for(let M of d)s.add(M);s.divideScalar(d.length),e.subVectors(d[1],d[0]).cross(a.subVectors(d[2],d[0]));let x=e.dot(s.sub(b))>0;t.poly(x===T?[...d].reverse():d,y,g)},r=t.p.length/3;return{at:f,face:h,lathe(d,y,{inward:b=!1,stretch:T=1,phase:x=0,cap:M=null}={}){for(let z=1;z<d.length;z++)for(let L=0;L<y;L++){let B=x+L*2*Math.PI/y,S=x+(L+1)*2*Math.PI/y,[w,q]=d[z-1],[F,W,N]=d[z],G=Math.abs(w-F)<1e-6,E=f(G?w-(b?-1:1):(w+F)*.5-(q-W)*(q+W)*.5/(F-w||1),0,0);h([f(w,q,B,T),f(F,W,B,T),f(F,W,S,T),f(w,q,S,T)],N,E,b)}if(M!==null){let[z,L]=d.at(-1);h(Array.from({length:y},(B,S)=>f(z,L,x+S*2*Math.PI/y,T)),M,f(z-1,0,0))}},body(d,y,b=!1){let T=$(),x=d[0].length;d.flat().forEach(M=>T.add(M)),T.divideScalar(d.length*x);for(let M=1;M<d.length;M++)for(let z=0;z<x;z++){let L=(z+1)%x;h([d[M-1][z],d[M][z],d[M][L],d[M-1][L]],y[(M+z)%y.length],T)}b&&h(d[0],y[0],T),(b||d.at(-1).length>4)&&h(d.at(-1),y[0],T)},done(){let d=new c0,y=t.p.length/3;for(let b=r;b<y;b++)d.expandByPoint(s.fromArray(t.p,b*3));t.solids.push({box:d,start:r,end:y,jet:!0})}}}var q0=Math.PI*2,We=9205840,je=4609135;function He(t,l,o,n,c){let i=n?11:7;if(o?t.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):t.lathe([[c,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:q0/16,cap:5988968}),t.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],i,{cap:3159612}),t.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,We],[p0,1,je],[p0,.87,1382686]],i),t.lathe([[p0,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],i,{inward:!0,cap:527376}),!!n){for(let p=0;p<4;p++){let m=(p+.5)*q0/4,v=g=>[t.at(.3,1.62,m+g*.055),t.at(1.02,1.02,m+g*.09),t.at(1.32,.76,m+g*.11),t.at(.3,.5,m+g*.17)];t.body([v(-1),v(1)],[3159612,5988968],!0)}if(!o)for(let p of[0,Math.PI]){let v=(g,s)=>Array.from({length:6},(e,a)=>{let f=a*q0/6;return t.at(g,Math.hypot(1.56+Math.cos(f)*s,Math.sin(f)*s),p+Math.atan2(Math.sin(f)*s,1.56+Math.cos(f)*s))});t.body([v(.2,.2),v(.96,.34)],[3159612,1382686])}}}function Pe(t,l,o,n,c){let i=n?11:8;o?t.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],i,{cap:3159612}):t.lathe([[c,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],i,{cap:3159612}),t.lathe([[1.5,.8,3877410],[.8,.42,2890776]],i,{inward:!0,cap:527376});let p=6;for(let m=0;m<p;m++){let v=m*q0/p,g=m%2*.07,s=(e,a,f,h)=>[t.at(e,a,v-f),t.at(e,a*1.03,v),t.at(e,a,v+f),t.at(e,a-h,v)];t.body([s(.4,1.3+g,.6,.3),s(1.05,1.33+g,.6,.24),s(1.6,1.08+g,.36,.15),s(p0+.12,.93+g,.07,.05)],m%2?[11507330]:[10123342])}}function De(t,l,o,n,c){o?t.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):t.lathe([[c,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let m=l.clone().multiplyScalar(1.25/Math.max(l.r,l.g,l.b,.01));t.lathe([[.2,.62,m],[.62,.66,m],[1.12,.06,m]],6);for(let v=0;v<6;v++){let g=(v+.5)*q0/6,s=v%2?1:.76,e=(a,f,h,r)=>[t.at(a,f+r,g),t.at(a,f,g+h),t.at(a,f-r*.7,g),t.at(a,f,g-h)];t.body([e(.1,1.02,.2,.16),e(.8*s,1.24,.3,.24),e((p0+.35)*s,1.42,.02,.02)],v%2?[4012880,2499887]:[2499887,4012880])}}var st=new Map,Ne=t=>t.isColor?t:(st.has(t)||st.set(t,new O(t)),st.get(t)),F0=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(l,o){this.layout=l,this.pitch=o}poly(l,o,n=0,c=!1){let i=Ne(o),p=l[0],m=U(),v=U();for(let g=2;g<l.length;g++){let s=l[g-1],e=l[g];if(m.subVectors(s,p).cross(v.subVectors(e,p)),!(m.lengthSq()<1e-22)){m.normalize();for(let a of[p,s,e]){this.zone.push(n+32*c),this.p.push(a.x,a.y,a.z),this.n.push(m.x,m.y,m.z),a.bend?this.tear.push(a.bend.x,a.bend.y,a.bend.z,a.seam+(a.heat||0)*.5):this.tear.push(0,0,0,a.seam?a.seam+.5:0),this.c.push(i.r,i.g,i.b);let f=this.port;f?this.nozzle.push((a.y-f.y)/f.r,(a.z-f.z)/f.r):this.nozzle.push(4,4)}}}}loft(l,o,n=.61,c=8){let i,p=[],m=new c0,v=this.p.length/3;for(let g=0;g<l.length;g++){let[s,e,a,f,h,r=0]=l[g],d=[],y=Math.cos(r),b=Math.sin(r);for(let T=0;T<c;T++){let x=(T+.5)*X/c,M=Math.cos(x),z=Math.sin(x);c===8&&(M=Math.sign(M)*(Math.abs(M)>.6?1:n),z=Math.sign(z)*(Math.abs(z)>.6?1:n)),c===4&&(M=Math.sign(M),z=Math.sign(z)),M*=f*.5,z*=h*.5,d.push(U(s,e+M*y-z*b,a+z*y+M*b))}for(let T of d)m.expandByPoint(T);if(!i)p.push([...d].reverse());else for(let T=0;T<c;T++){let x=(T+1)%c;p.push([i[T],i[x],d[x],d[T]])}if(i&&this.cut&&i[0].x!==s){let T=new c0().setFromPoints(i).union(new c0().setFromPoints(d));T.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:i,b:d,box:T})}g===l.length-1&&p.push(d),i=d}if(this.layout)Dt(this,p,o,l);else for(let g of p)this.poly(g,o);this.solids.push({box:m,start:v,end:this.p.length/3})}box(l,o,n,c,i,p,m,v=0){this.loft([[l-c*.5,o,n,i,p],[l+c*.5,o,n,i,p]],m,v,v?8:4)}tube(l,o,n,c,i,p,m=10){this.loft([[l-c*.5,o,n,i,i],[l+c*.5,o,n,i,i]],p,0,m)}engine(l,o,n,c,i,p=!1){let m=p?18:16,v=(g,s,e,a)=>this.tube(l+c*g,o,n,c*s,c*e,a,m);this.loft([[l,o,n,c,c],[l+.54*c,o,n,c*.87,c*.87],[l+1.6*c,o,n,c*1.14,c*1.14]],3159612,0,m);for(let g=0;g<4;g++)v(.13+.22*g,.071,1.022-g*.016,g%2?5988968:1382686);v(0,.086,1.052,p?10123342:8488325),v(-.032,.053,.91,527376),this.port={y:o,z:n,r:.384*c},v(-.053,.035,.768,i.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:l-.08*c,y:o,z:n,size:c})}finish(){let l=new Mt;for(let[o,n]of[["position",this.p],["normal",this.n],["color",this.c]])l.setAttribute(o,new w0(n,3));return l.setAttribute("nozzle",new w0(this.nozzle,2)),l.setAttribute("zone",new w0(this.zone,1)),l.setAttribute("tear",new w0(this.tear,4)),{geo:l,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,thrusters:this.thrusters??[]}}};function _e(t,l,o,n){let c=o?4:6,i=l.color.clone().multiplyScalar(3.4),p=n?1.35:1,m=(v,g,s,e,a,f,h,r=0,d=0)=>t.loft([[v,s,e,a*.08,f*.08,d],[v+(g-v)*.35,s,e+r*.35,a,f,d],[g,s,e+r,a*.04,f*.04,d]],h,.55,c);m(-.42,.52,.02,0,.13*p,.12*p,6118008);for(let v of[-1,1])m(-.5,.3,-.01,v*.24*p,.07*p,.13*p,3486790,-v*.1,v*.5),!o&&(m(-.34,.12,.03,v*.12*p,.03,.03,i,-v*.03),n&&m(-.3,.34,-.1,v*.13,.1,.09,1447197,-v*.02),t.engines.push({x:-.46,y:0,z:v*.22*p,size:n?.096:.076}));n&&!o&&(m(-.2,.4,-.12,0,.07,.07,i),m(-.3,.2,.15,0,.1,.04,3486790))}function Ie(t,l,o,n=!1){if(l.family===2){_e(t,l,o,n);return}let c=t.loft.bind(t),i=l.family?11507330:8488325,p=o?4:8,m=n?.31:.206,v=n?.165:.112;c([[-.445,0,0,v,m],[-.155,.012,0,v*1.38,m*1.08],[.51,.014,0,n?.058:.021,n?.09:.032]],5988968,.52,p);for(let g of[-1,1])l.family?c([[-.426,.073,g*(n?.49:.418),.019,.012],[-.22,.025,g*(n?.32:.255),.067,n?.38:.312],[.02,-.005,g*.146,.079,.261],[.29,-.006,g*.12,.028,.081],[.43,0,g*.102,.004,.013]],i,.48,p):(c([[-.364,.002,g*(n?.31:.237),.038,n?.48:.403],[.196,.013,g*(n?.14:.105),.028,.067]],i,.57,4),c([[-.462,.116,g*(n?.19:.144),.174,.021],[-.088,.035,g*.095,.068,.04]],5988968,.54,4)),o||(c([[-.433,.013,g*(n?.145:.112),.114,.117],[.11,.018,g*(n?.125:.099),.066,.059]],3159612,.52),t.box(-.243,.014,g*(n?.145:.111),.23,.112,.125,i,.53),t.box(-.446,.013,g*(n?.145:.112),.016,.064,.077,l.color.clone().multiplyScalar(4),.49),t.tube(.157,-.012,g*.19,.28,.018,1382686,6),n&&(t.tube(.05,-.072,g*.24,.42,.084,3159612,8),t.tube(.26,-.072,g*.24,.06,.058,l.color.clone().multiplyScalar(3.4),8),t.box(-.04,.078,g*.115,.44,.075,.098,l.family?10123342:7487539,.5),t.box(.16,.082,g*.115,.06,.032,.046,l.color.clone().multiplyScalar(2.6),.4),t.box(-.34,.115,g*.26,.18,.13,.022,5988968,.45)),t.engines.push({x:-.45,y:.013,z:g*(n?.145:.112),size:n?.096:.076}));o||c([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function Io(t,l,o,n=!1,c=!1,i=!1,p=!1){let m=new F0(o?Ht(l,o):null,o>=3?.009:.016),v=K(t.seed+"/yard/"+l.side+"/"+o);return m.cut=l.ships.find(g=>g.rank===o&&g.breach)?.breach,m.sections=[],o?[Qt,Xt,Yt][l.family](m,l,o,v,p):Ie(m,l,n,c),o&&(i?le(m,l,o,l.color,i!=="small"):oe(m,l,o)),o&&Pt(m,K(t.seed+"/peel/"+l.side+"/"+o)),m.cut&&(m.rim=Ct(m,m.cut)),m.finish()}function Oo(t){return t.family===2?["ion","lance","rail","ion","lance","rail"]:t.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function Eo(t,l=["cannon","plasma","ion"][t.family]){let o=new F0(!1),n=new F0(!1),c=[5988968,11507330,5657452][t.family],p={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[l]??(t.family?.079:.072),m={cannon:new O(16755268).multiplyScalar(2.6),rail:new O(10148095).multiplyScalar(3.4),flak:new O(16750134).multiplyScalar(2.6),plasma:t.color.clone().multiplyScalar(3.2),ion:new O(7137535).multiplyScalar(3.5),lance:t.color.clone().lerp(new O(1,1,1),.35).multiplyScalar(3.8)}[l]??t.color.clone().multiplyScalar(2.8);function v(s,e,a,f,h=20){for(let r=0;r<h;r++){let d=(y,b)=>U(e*Math.cos(y*X/h),s+b*a,e*Math.sin(y*X/h));o.poly([d(r,0),d(r,1),d(r+1,1),d(r+1,0)],f),o.poly([U(0,s+a,0),d(r+1,1),d(r,1)],f)}}let g=l==="rail"||l==="lance"?.034:l==="flak"||l==="ion"?.032:.031;if(v(-.022,g,.009,3159612),v(-.013,g*.9,.005,c),v(-.008,g*.82,.003,1382686),t.family===2){let s=t.color.clone().lerp(m,.35).multiplyScalar(1.3),e=3486790,a=l==="rail";for(let f=0;f<6;f++){let h=(f+.5)*X/6,r=Math.cos(h)*.024-.004,d=Math.sin(h)*.026;o.loft([[r-.008,-.003,d,.014,.01],[r,.004+.003*(f%2),d,.024,.014],[r+.008,0,d,.012,.008]],f%2?e:c,.5,6)}v(-.004,.017,.004,s,8),n.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],c,.5,6);for(let f of[-1,1]){let h=f*.0105;for(let r of[-1,1])n.loft([[.006,r*.005,h,.006,.007],[.034,r*.0068,h,.0074,.009],[p-(r>0?0:.012),r*.0042,h*.98,.0016,.002]],r>0?c:e,.5,5);if(n.loft([[.02,0,h,.004,.004],[p*.6,0,h,.0062,.0062],[p-.004,0,h,.0022,.0022]],s,.5,6),a)for(let r=0;r<3;r++)n.loft([[.036+r*.015,0,h,.018,.015],[.041+r*.015,0,h,.02,.017]],r%2?e:s,.5,6);l==="ion"&&n.loft([[p-.012,0,h,.004,.004],[p-.004,0,h,.011,.011],[p,0,h,.003,.003]],s,.5,6)}}else if(l==="rail"){o.box(-.016,-.001,0,.042,.022,.054,3159612,.45),o.box(-.02,.011,0,.028,.009,.042,c,.5);for(let s of[-1,1]){o.loft([[-.024,-.002,s*.024,.02,.01],[.008,.002,s*.024,.028,.012],[.02,-.002,s*.024,.016,.009]],c,.55,8);let e=s*.0105;n.box(.016,0,e,.042,.018,.013,3159612,.4),n.box((p+.024)/2,.0045,e,p-.024,.0055,.0065,5988968,.3),n.box((p+.024)/2,-.0045,e,p-.024,.0055,.0065,5988968,.3),n.box((p+.024)/2,0,e,p-.028,.0032,.0036,m);for(let a=0;a<4;a++){let f=.038+a*.017;n.box(f,0,e,.005,.014,.012,a%2?8488325:m,.4)}}}else if(l==="flak"){v(-.005,.029,.013,c,10),v(.008,.021,.008,3159612,10),o.box(-.015,.018,0,.01,.011,.005,5988968),o.box(-.015,.022,0,.005,.004,.018,8488325),o.box(-.013,.022,0,.004,.003,.008,m.clone().multiplyScalar(.45));for(let s of[-1,1]){o.box(-.004,.002,s*.029,.024,.017,.012,3159612,.5);for(let e of[-.006,.006]){let a=s*.0095;n.tube(.014,e,a,.024,.009,1382686,8),n.tube((p+.018)/2,e,a,p-.018,.0056,3159612,8),n.tube(p-.003,e,a,.008,.008,5988968,8)}n.box(.014,0,s*.016,.016,.008,.004,m)}}else if(l==="lance"){o.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],c,.48,10),o.box(-.014,.017,0,.032,.008,.02,10123342,.5),n.box(.016,0,0,.042,.022,.028,3159612,.48),n.tube(.038,0,0,.046,.011,m,10);for(let s of[-1,1]){let e=s*.0115;n.loft([[.018,0,e,.016,.008],[.056,0,e*.95,.011,.006],[p,0,e*.72,.006,.004]],10123342,.45,8),n.box(.052,0,e*.55,.058,.0035,.0035,m)}}else if(l==="ion"){v(-.006,.03,.015,c,12),v(.009,.022,.011,10123342,12),v(.02,.012,.006,m,12),n.tube(.014,0,0,.032,.024,3159612,12);for(let s=0;s<3;s++){let e=.024+s*.012,a=.025-s*.004;n.tube(e,0,0,.005,a,s===1?m:10123342,12)}for(let s of[-1,1]){let e=s*.011;n.tube(p*.62,0,e,p*.68,.0065,3159612,8),n.tube(p-.005,0,e,.01,.0095,m,8)}n.tube(p*.55,.011,0,p*.6,.006,5988968,8)}else if(l==="plasma"){o.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],c,.5,10);for(let s of[-1,1]){o.box(-.006,.012,s*.022,.028,.007,.007,m);let e=s*.0105;n.tube(.014,0,e,.038,.016,1382686,10),n.tube(.03,0,e,.022,.017,10123342,10),n.tube((p+.032)/2,0,e,p-.032,.0095,3159612,10),n.tube(p-.007,0,e,.014,.013,c,10),n.tube(p-.001,0,e,.004,.009,m,10)}}else{o.box(-.014,.002,0,.036,.024,.054,c,.45),o.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let s of[-1,1]){o.loft([[-.022,-.002,s*.024,.02,.01],[.002,.001,s*.024,.032,.013],[.016,-.003,s*.024,.018,.009]],c,.6,8),o.box(-.014,.009,s*.021,.018,.004,.007,m);let e=s*.0097;n.tube(.012,0,e,.036,.015,1382686,10),n.tube(.026,0,e,.021,.016,8488325,10),n.tube((p+.032)/2,0,e,p-.032,.0085,3159612,10),n.tube(p-.006,0,e,.012,.012,5988968,10),n.tube(p,0,e,.003,.008,527376,10)}}for(let s of[-1,1])for(let e=0;e<10;e++){let a=f=>U(p,Math.cos((f+.5)*X/10),Math.sin((f+.5)*X/10));n.poly([U(p,0,0),a(e),a(e+1)],3159612,s<0?-91:-92)}return{...n.finish(),base:o.finish(),barrel:p,kind:l}}var O0=7.5,Oe=150,rt=[1.9,40,68,112,172],Ee={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]},Ge={destroyer:5,cruiser:8,battleship:3,medic:2,flagship:3},$e=[.45,2.3],Qe=[.5,2.7];function sa(t,l="5-"+Math.random().toString(16).slice(2,10)){let o=K(l),n={seed:l,game:!0,name:"",winner:t.winner,tempo:"melee",firstShot:O0,finale:O0+t.t,ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set,shards:At(l)};n.sky=t.fleets[1].sky,n.boss=!!t.fleets[1].boss,n.departBase=n.finale+99,n.end=n.finale+16,n.fleets=t.fleets.map((e,a)=>({side:a,sign:1-a*2,name:e.name,light:e.light,family:e.family,sweep:o.range(.8,1.2),arm:o.range(.88,1.08),fin:o.range(.9,1.25),plan:"game",arrival:"echelon",blackout:1/0,ships:[],wings:[],squadrons:[],heavy:[]}));let c=0,i=e=>e+O0;for(let e of t.units){let a=n.fleets[e.side],f=a.sign;if(e.wing)continue;let h=Ee[e.row][e.index]??0,r=e.z+o.range(-9,9),d=rt[e.rank]*(e.row==="flag"?t.fleets[e.side].big??1:o.range(.97,1.03)),y=e.row==="flag"?Math.max(0,d-rt[4])/2:0,b=e.ship={id:c++,f:a,rank:e.rank,origin:U((e.x-y+o.range(-16,16))*f,h+o.range(-8,8),r*f),length:d,die:e.die<1/0?i(e.die):1/0,depart:1/0,phase:o()*X,yaw:o.range(.04,.16),pos:U(),rot:new l0,vel:U(),spin:o.range(.6,1.4),medic:e.kind==="medic",strain:0,dent:Math.floor(o()*16),link:{down:1/0},lane:new Float32Array(534),unit:e};b.maneuver={wing:0,flank:1,approach:t.approach??Oe,start:o.range(5,13),turn:o.range(0,3),retreat:1/0,dodges:[]},b.arrive=$e[e.side]+(e.row==="flag"?0:o.range(...Qe)),a.ships.push(b),n.ships.push(b),b.die<1/0&&n.kills.push(b)}for(let e of n.fleets)e.ships.sort((a,f)=>f.rank-a.rank);for(let e of t.units){if(!e.wing)continue;let a=n.fleets[e.side],f=e.kind==="bombers",h=e.squad={f:a,index:a.squadrons.length,phase:o()*X,speed:o.range(.13,.19),high:o.range(20,46),range:o.range(70,130),y:o.range(-20,30),z:o.range(-60,60),bank:o()*X,x:o.range(-60,40),cross:o.range(25,60),members:[],home:e.in.find(r=>r.kind==="hangar")?.from.ship??a.ships[0],base:a.ships[0],hangar:e.in.some(r=>r.kind==="hangar"),side:e.index%2?1:-1,launch:O0-1.1+e.index*.5,mission:"strike",target:n.fleets[1-e.side].ships[0]};for(let r=0;r<it[e.kind].craft;r++){let d={id:c++,f:a,row:h,k:r,wing:(r%2?1:-1)*Math.ceil(r/2),rank:0,pos:U(),rot:new l0,vel:U(),phase:o()*X,length:rt[0]*o.range(.95,1.15)*(f?1.38:1),bomber:f,arrive:h.launch+r*.15,die:1/0,depart:1/0};h.members.push(d),a.wings.push(d),n.fighters.push(d)}h.left=[...h.members],a.squadrons.push(h)}for(let e of n.fleets)for(let a of e.squadrons){let f=n.fleets[1-e.side],h=f.squadrons[a.index%Math.max(1,f.squadrons.length)];!a.members[0].bomber&&h?(a.mission="hunt",a.prey=h):a.members[0].bomber||(a.target=o.pick(f.ships))}let p=[],m=new Map,v=new Map,g=(e,a=0)=>e.squad.left[a%Math.max(1,e.squad.left.length)]??e.squad.members.at(-1);for(let e of[...t.events].sort((a,f)=>a.end-f.end)){if(!e.to.wing||e.late)continue;let a=e.to.squad.left,f=i(e.end);if(e.downs&&a.length){e.victim=a.shift(),e.victim.die=f;for(let h=1;h<e.downs&&a.length;h++)a.shift().die=f+h*.11}}for(let e of t.events){if(e.late)continue;let a=(v.get(e.u)??0)+1;v.set(e.u,a);let f=i(e.t),h=i(e.end),r=(T,x,M)=>T.squad.members.filter(z=>z.arrive<x&&z.die>=M),d=e.u.wing?r(e.u,f,f+.01)[a%2]??r(e.u,f,f+.01)[0]:e.u.ship,y=e.to.wing?e.victim??o.pick(r(e.to,f,h+.01).concat(e.to.squad.members.filter(T=>T.die>=h)).slice(0,6)):e.to.ship;if(!d||!y||d.die<f||y.die<h)continue;let b={game:!0,t:f,end:h,gun:d,target:y,kind:e.kind,side:o()<.5?-1:1,at:o.range(-.36,.36),bias:o.range(-1,1),seed:Math.floor(o()*997),source:e};if(e.miss&&y.rank&&(b.miss=U(0,(o()<.5?-1:1)*(5+y.length*.14),(o()<.5?-1:1)*(9+y.length*.2))),y.rank||(b.intercept=!0),e.kill&&y.rank&&(b.kill=!0),e.field&&(b.field_={...e.field,through:!!e.dealt}),e.kind==="arc"){b.until=i(e.until),b.hop=e.hop;let T=e.from;for(;T&&!m.has(T);)T=T.from;T?b.from=m.get(T):b.hop=0}if(e.kind==="swarm"&&(b.pack=e.pack,b.lead=e.lead&&m.get(e.lead)||null,b.lead?(b.seed=b.lead.seed+e.pack*31,b.side=e.pack%2?-b.lead.side:b.lead.side):b.pack=0),m.set(e,b),p.push(b),y.rank&&d.rank>=3&&["cannon","plasma","ion"].includes(e.kind)&&e.u.arms[0].every===e.arm?.every&&(b.mount=0,b.broadside=!0,!e.u.cloaks?.some(T=>T.until<=e.t&&T.until>e.t-.31)))for(let T=1;T<d.rank-1;T++)p.push({...b,source:null,kill:!1,mount:T,t:f-T*.15,end:h-T*.15,at:Math.max(-.4,Math.min(.4,b.at+T*.09)),field_:b.field_&&{before:b.field_.before,after:b.field_.before,broke:!1,through:!1}})}for(let e of p){if(e.kind!=="gravity")continue;let a=e.target,f=a.die<1/0&&a.die>e.end+9,h=f?U(o.range(.17,.23),0,0):U(o.range(-.02,.2),o.range(0,.03),(o()<.5?1:-1)*o.range(.1,.13)),r=f?.21:.19;W0(a,e.end),a.die>e.end+1.2&&!a.breach&&(a.breach=Lt(a,e.end,!0,{split:f,center:h,radius:r}));let d=jt(a,h.x,h.y,h.z),y=Math.min(140,r*a.length*.66/.164);Object.assign(e,{field:d,outcome:f?"split":"graze"}),n.breachedRanks.add(a.f.side+":"+a.rank),n.gravityTarget=a,n.wells.push({t:e.end,p:d,radius:y,source:a,weapon:!0,outcome:e.outcome,victims:[a],miss:a.breach?.time!==e.end})}n.kills.sort((e,a)=>e.die-a.die),Wt(n),Bt(n,K(l+"/aftermath")),Ut(n),n.wells.sort((e,a)=>e.t-a.t),n.events=p.sort((e,a)=>e.t-a.t),n.heavy=n.events.filter(e=>Rt.has(e.kind)&&!e.hop&&!e.pack);let s=new Map;for(let e of t.marks)e.u.ship&&(s.has(e.u.ship)||s.set(e.u.ship,[]),s.get(e.u.ship).push(e));n.fieldAt=(e,a)=>{let f=s.get(e)?.findLast(d=>i(d.t)<=a),h=e.unit,r=h.shieldMax?(f?f.shield:h.shieldMax)/h.shieldMax:0;return r?{before:r,after:r,broke:!1}:null};for(let e of n.ships){let a=e.unit,f=t.events.filter(r=>r.kind==="gravity"&&r.to===a&&r.dealt),h=(s.get(e)??[]).map(r=>({t:i(r.t),hp:r.hp,pull:f.find(d=>d.end===r.t&&r.dmg)?.dealt})).filter(r=>r.t<e.die-.01);if(t.shown===a){let r=((Ge[a.kind]??0)+(a.spec?.id??0)%$0*5)%16,d=a.hurt?It({rank:a.rank,family:e.f.family,grade:_t(a.hurt),nr:(a.spec?.id??0)%$0,dent:r}):null;e.dent=r,e.rend=d,e.strain=d?.strain??0;continue}e.strains=Ft(h,a.hp0,a.max,Math.min(e.die,n.end))}for(let e of n.ships)e.reboots=(s.get(e)??[]).filter(a=>a.up).map(a=>i(a.t)).filter(a=>a<e.die-.5);for(let e of n.ships)e.unit.cloaks&&(e.veils=e.unit.cloaks.map(a=>({from:a.from?i(a.from):e.arrive+.6,until:Math.min(i(Math.min(a.until,t.t)),e.die)})));return n.welds=t.welds.map(e=>({from:e.from.ship,to:e.to.ship,t:i(e.t),until:i(e.until)})),n.marks=t.marks.map(e=>({...e,t:i(e.t)})),n}function ra(t){let l=null;for(let o of t.kills){if(o.rank<3||!o.breakup)continue;let n=o.die+Math.min(...o.breakup.parts.map(c=>c.start))+.3;(!l||n<l.t)&&(l={t:n,u:o})}return l}export{j0 as a,Xe as b,Q0 as c,Ye as d,eo as e,oo as f,ao as g,no as h,so as i,ro as j,io as k,lo as l,co as m,fo as n,po as o,ze as p,Se as q,zo as r,So as s,qe as t,qo as u,Ne as v,Io as w,Oo as x,Eo as y,O0 as z,rt as A,Ge as B,sa as C,ra as D};

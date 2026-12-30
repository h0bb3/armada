import * as T from 'three';
import {random,vec,smoothstep} from '../world.js';
import {rock as shape} from './rocks.js';

// What the ground of a battle looks like (sites.js says what it does). Everything is
// a function of the time, so a pause, a replay and a leap in it show the same. Light
// and smoke come from the sparks of the battle (kit, from effects.js), and only the
// rocks are things of their own.
const hot=new T.Color(1,.42,.12),blue=new T.Color(.5,.72,1),red=new T.Color(1,.16,.08),white=new T.Color(1,.95,.86);
const dusty=new T.Color(.5,.36,.2),violet=new T.Color(.42,.2,.62),teal=new T.Color(.16,.3,.62),pale=new T.Color(.56,.62,1),dark=new T.Color(.09,.08,.075);
const turn=(p,a)=>{const x=p.x*Math.cos(a)-p.z*Math.sin(a);p.z=p.x*Math.sin(a)+p.z*Math.cos(a);p.x=x;return p;};

export function terrain(scene,w,small){
  const g=w.ground;if(!g)return null;
  const r=random(w.seed+'/ground'),a=vec(),b=vec(),c=vec(),few=small?.6:1,many=n=>Math.round(n*few),list=(n,f)=>Array.from({length:many(n)},(_,i)=>f(i));
  let rocks=null;
  // Stones that drift and turn, none of them in the lanes where the ships lie.
  function stones(all){
    const geo=shape(random('rock'),small?3:4),sun=w.sun??vec(.4,.6,.2),light=w.light;
    rocks=new T.InstancedMesh(geo,new T.ShaderMaterial({uniforms:{sun:{value:sun},glow:{value:light?.sun??new T.Color(1,.92,.82)},paint:{value:g.key==='narrow'?new T.Color(.3,.29,.3):new T.Color(.32,.27,.22)}},
      vertexShader:`varying vec3 n,q;varying float seed,deep;
void main(){mat3 m=mat3(instanceMatrix);n=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));q=position*3.;seed=float(gl_InstanceID);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);deep=gl_Position.w;}`,
      fragmentShader:`uniform vec3 sun,glow,paint;varying vec3 n,q;varying float seed,deep;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){if(deep<70.&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(24.,70.,deep))discard;
  vec3 m=normalize(n);float grain=noise(q*2.+seed)*.6+noise(q*7.+seed)*.4;vec3 s=paint*(.55+.7*grain);
  gl_FragColor=vec4(s*(glow*1.5*max(0.,dot(m,normalize(sun))-.06+.12*(grain-.5))+vec3(.055,.065,.085)*(1.+.6*m.y)),1.);}`}),all.length);
    rocks.frustumCulled=false;scene.add(rocks);
    const o=new T.Object3D();
    return t=>{all.forEach((s,i)=>{o.position.set(s.x+s.dx*t,s.y+Math.sin(t*.11+s.k)*s.r*.08,s.z+s.dz*t);o.rotation.set(s.k+t*s.spin,s.k*2.1+t*s.spin*.7,s.k*3.7);o.scale.set(s.r*s.long,s.r,s.r*s.wide);o.updateMatrix();rocks.setMatrixAt(i,o.matrix);});rocks.instanceMatrix.needsUpdate=true;};
  }
  const stone=(x,y,z,size)=>({x,y,z,r:size,long:r.range(.8,1.35),wide:r.range(.75,1.2),k:r()*20,spin:r.range(-.09,.09),dx:r.range(-.25,.25),dz:r.range(-.6,.6)});
  const draw={
    belt(){
      // Most of them between the fleets, below the line of fire and above it.
      const move=stones(list(74,i=>{const mid=i%5<3,y=r()<.68?r.range(-88,-30):r.range(48,96);return stone(mid?r.range(-105,105):r.range(-620,620),y,r.range(-330,330),r()<.14?r.range(13,24):r.range(2.5,9.5));}));
      return (t)=>move(t);
    },
    narrow(){
      const move=stones([-1,1].flatMap(s=>list(15,i=>{const big=i<6;return {...stone(-250+i%8*72+r.range(-20,20),big?r.range(-118,-62):r.range(-60,72),s*(big?r.range(150,196):r.range(232,340)),big?r.range(48,74):r.range(16,40)),dx:0,dz:0,spin:r.range(-.012,.012)};})));
      return t=>move(t);
    },
    mines(){
      const all=list(64,()=>({p:vec(r.range(-150,150),r.range(-34,30),r.range(-250,250)),k:r()*9,q:r.range(1.1,1.9)})),d={power:.2,spin:1};
      return (t,{dot,line,fragment})=>{
        for(const m of all){
          a.copy(m.p);a.y+=Math.sin(t*.4+m.k)*1.6;fragment(a,d,m.k,1.5);
          for(let i=0;i<3;i++){const s=m.k+i*2.1;b.set(Math.cos(s),Math.sin(s*1.7)*.8,Math.sin(s)).multiplyScalar(3.1).add(a);line(a,b,.22,dark,2);}
          const blink=Math.max(0,Math.sin(t*m.q*2.2+m.k*5))**9;dot(a,1.6+3.4*blink,red,.3+1.7*blink);
        }
      };
    },
    nebula(){
      const all=list(26,i=>({p:vec(r.range(-560,560),r.range(-150,70),r.range(-380,380)),size:r.range(90,190),c:i%3?violet:teal,k:r()*9,e:r.range(.075,.14)}));
      return (t,{dot})=>{for(const m of all){a.copy(m.p);a.x+=Math.sin(t*.03+m.k)*22;a.z+=t*.7*Math.sin(m.k);dot(a,m.size,m.c,m.e*(1+.2*Math.sin(t*.21+m.k)),7,.5,m.k);}};
    },
    dust(){
      const all=list(24,()=>({p:vec(r.range(-560,560),r.range(-90,70),r.range(-380,380)),size:r.range(80,165),k:r()*9,e:r.range(.1,.18)})),grit=list(110,()=>({p:vec(r.range(-420,420),r.range(-60,60),r.range(-300,300)),k:r.range(18,34)}));
      return (t,{dot,line})=>{
        for(const m of all){a.copy(m.p);a.z+=(t*3+m.k*50)%180-90;dot(a,m.size,dusty,m.e*smoothstep(Math.abs((t*3+m.k*50)%180-90),90,60),7,.5,m.k);}
        // Grains that the wind carries across.
        for(const m of grit){a.copy(m.p);a.z=((a.z+300+t*m.k)%600)-300;b.copy(a);b.z-=m.k*.22;line(a,b,.24,dusty,.8,1);}
      };
    },
    heat(){
      const all=list(130,()=>({p:vec(r.range(-420,420),r.range(-70,70),r.range(-300,300)),v:r.range(7,20),k:r()*9}));
      return (t,{dot,onHull})=>{
        a.set(60,-190,-120);dot(a,330,hot,.13+.02*Math.sin(t*.7));
        for(const m of all){a.copy(m.p);a.x+=Math.sin(t*.5+m.k)*7;a.y=((a.y+70+t*m.v)%140)-70;dot(a,.5+.5*Math.sin(t*3+m.k),hot,1.1);}
        // It eats at every hull, more the longer it lasts.
        const burn=smoothstep(t,w.firstShot-1,w.firstShot+14);
        for(const u of w.ships)if(burn&&t>u.arrive+1&&t<Math.min(u.die,u.depart))for(let i=0;i<4;i++){
          const s=u.id*7+i*13,x=Math.sin(s)*.4,age=(t*.45+i*.25+u.id*.17)%1;onHull(u,x,.05+age*.05,Math.cos(s*1.3)*.13,b);dot(b,u.length*(.018+.03*age),hot,.62*burn*(1-age),1,age,s);
        }
      };
    },
    storm(){
      // Far lightning in the dark, and a bolt for each ship that is struck.
      const far=list(34,i=>({t:i*1.7/few+r.range(0,1),p:vec(r.range(-650,650),r.range(-240,-120),r.range(-480,480)),k:i})),mist=list(14,()=>({p:vec(r.range(-560,560),r.range(-190,-90),r.range(-380,380)),size:r.range(100,190),k:r()*9}));
      const bolt=(kit,from,to,t,wide,power,seed)=>{
        const n=9,flick=Math.floor(t*22);let last=c.copy(from);
        for(let i=1;i<=n;i++){const s=random(`${seed}/${flick}/${i}`),k=i/n,out=(1-Math.abs(2*k-1))*from.distanceTo(to)*.11;
          a.copy(from).lerp(to,k);if(i<n)a.add(b.set(s.range(-out,out),s.range(-out,out)*.5,s.range(-out,out)));kit.line(last,a,wide,blue,power);last=c.copy(a);}
      };
      const sky=vec(),at=vec();
      return (t,kit)=>{
        for(const m of mist)kit.dot(m.p,m.size,teal,.05,7,.5,m.k);
        for(const f of far){const x=t-f.t;if(x>0&&x<.42){const e=(1-x/.42)*(.5+.5*Math.sin(x*70));sky.copy(f.p);at.copy(f.p);at.x+=70*Math.sin(f.k*3);at.z+=90*Math.cos(f.k*5);bolt(kit,sky,at,t,1.5,1.2*e,f.k);kit.dot(f.p,90,blue,.09*e);}}
        for(const h of w.struck??[])if(h.key==='storm'){const x=t-h.t;if(x>-.1&&x<.5&&h.ship){
          const e=1-Math.max(0,x)/.5;sky.copy(h.ship.pos);sky.y+=130;sky.x+=30*Math.sin(h.t);kit.onHull(h.ship,.05,.04,0,at);bolt(kit,sky,at,t,2.1,3.4*e,h.t);bolt(kit,sky,at,t+9,.9,2*e,h.t+1);
          kit.dot(at,h.ship.length*.34,blue,1.5*e);kit.flash(at,34*e);}}
      };
    },
    well(){
      // Something heavy lies under the field, and everything near it goes round.
      const all=list(210,()=>{const d=70+r()**1.6*260;return {d,k:r()*7,v:5.2/Math.sqrt(d)*r.range(.9,1.1),y:r.range(-5,5)*d/200,e:r.range(.35,1)};}),low=-215;
      const hole=new T.Mesh(new T.SphereGeometry(52,40,24),new T.MeshBasicMaterial({color:0}));hole.position.set(0,low,0);scene.add(hole);extra.push(hole);
      return (t,{dot,line})=>{
        for(const m of all){const s=m.k+t*m.v*.6;a.set(Math.cos(s)*m.d,low+m.y,Math.sin(s)*m.d);b.set(Math.cos(s-9/m.d-.05)*m.d,low+m.y,Math.sin(s-9/m.d-.05)*m.d);line(a,b,.75,m.d<130?white:pale,m.e*(m.d<130?1.5:.7),1);}
        a.set(0,low,0);dot(a,120,pale,.16);
      };
    }
  };
  const extra=[],show=draw[g.key]?.();
  return {
    // A mine goes off under the ship that found it.
    update(t,kit){
      show?.(t,kit);
      for(const h of w.struck??[])if(h.key==='mines'&&h.ship){const x=t-h.t;if(x<0||x>1.5)continue;
        const e=1-x/1.5,L=h.ship.length;kit.onHull(h.ship,.34,-.03,Math.sin(h.t*9)*.06,a);
        kit.dot(a,L*(.1+.32*Math.sqrt(x)),hot,2.4*e*e);kit.dot(a,L*.2*(1+x),white,2.6*Math.max(0,1-x*4));kit.flash(a,46*Math.max(0,1-x*2.2));
        for(let i=0;i<16;i++){const s=i*2.4+h.t,q=.6+.4*Math.sin(i*7);b.set(Math.cos(s),Math.sin(i*1.9)*.8,Math.sin(s)).multiplyScalar(L*.9*q*Math.sqrt(x));c.copy(b).multiplyScalar(.8).add(a);b.add(a);kit.line(c,b,.5,hot,2*e,1);}
      }
    },
    dispose(){for(const m of [rocks,...extra])if(m){scene.remove(m);m.geometry.dispose();m.material.dispose();m.dispose?.();}}
  };
}

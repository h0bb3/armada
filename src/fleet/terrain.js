import * as T from 'three';
import {random,vec,smoothstep} from '../world.js';
import {minefield,contact} from './mines.js';
import {horizon} from './horizon.js';
import {weather,lightning} from './weather.js';
import {quarry} from './rocks.js';
import {field,where} from './field.js';
import {breaks,floes,freeze,glitter} from './ice.js';

// What the ground of a battle looks like (sites.js says what it does). Everything is
// a function of the time, so a pause, a replay and a leap in it show the same. Light
// and smoke share the sparks of the battle (kit, from effects.js). The sky,
// mines and rocks each own their geometry for the duration of this battle.
const hot=new T.Color(1,.42,.12),blue=new T.Color(.5,.72,1),white=new T.Color(1,.95,.86);
const dusty=new T.Color(.5,.36,.2),violet=new T.Color(.42,.2,.62),teal=new T.Color(.16,.3,.62);
export function terrain(scene,w,small,noise,dir,{renderer,bounds,eye}){
  const g=w.ground;if(!g)return null;
  const r=random(w.seed+'/ground'),a=vec(),b=vec(),c=vec(),few=small?.6:1,many=n=>Math.round(n*few),list=(n,f)=>Array.from({length:many(n)},(_,i)=>f(i));
  const haze=new T.Color();let rocks=null,ice=null,lie=null,sky=null,mines=null;
  function air(){sky=weather(scene,renderer,noise,g.key,r()*60);}
  // Stones in clusters, each with its own drift and turn, and the dust they shed.
  function stones(){
    const all=lie=freeze(field(g.key,w,r,small,dir),w),blows=all.blows=breaks(all,w,all.lanes,small),shine=glitter(blows,all,small);
    rocks=quarry(scene,w,all,noise,small);ice=floes(scene,all,rocks.uniforms,small);
    return (t,kit)=>{
      for(const m of all.puffs){where(m,t,a);if(m.ice)haze.setRGB(.17,.28,.32);else haze.setRGB(...m.tint);kit.dot(a,m.size,haze,.34*(1+.2*Math.sin(t*.13+m.k)),7,.5,m.k+t*.008);}
      shine(t,kit);
    };
  }
  const draw={
    belt:stones,
    narrow:stones,
    mines(){mines=minefield(scene,w,r,small,bounds);return mines.update;},
    nebula(){
      air();
      // Wisps nearer the ships move against the luminous clouds below.
      const all=list(18,i=>({p:vec(r.range(-480,480),r.range(-125,15),r.range(-315,315)),size:r.range(65,154),c:i%3?violet:teal,k:r()*9}));
      return (t,{dot})=>{for(const m of all){
        a.copy(m.p);a.x+=Math.sin(t*.09+m.k)*21;a.z+=Math.sin(t*.12+m.k*7)*35;
        dot(a,m.size,m.c,.28,7,.54,m.k+t*.05);
      }};
    },
    dust(){
      air();
      const grit=list(320,()=>({p:vec(r.range(-550,450),r.range(-116,58),r.range(-380,380)),k:r.range(37,95),e:r.range(.4,1.65)}));
      return (t,{line})=>{
        for(const m of grit){
          const z=(m.p.z+380+t*m.k)%760-380;
          a.set(m.p.x+.25*z,m.p.y+3*Math.sin(t*.44+m.k),z);b.copy(a);b.z-=m.k*.13;b.x-=m.k*.0325;
          line(a,b,.58,dusty,m.e*(1-smoothstep(Math.abs(z),300,380)),1);
        }
      };
    },
    heat(){
      air();
      const all=list(220,()=>({p:vec(r.range(-460,440),r.range(-120,65),r.range(-300,300)),v:r.range(20,62),k:r()*9}));
      return (t,{dot,onHull,line})=>{
        for(const m of all){
          const z=(m.p.z+300+t*m.v)%600-300,lit=(1-smoothstep(Math.abs(z),228,300))*(.67+.33*Math.sin(t*3+m.k));
          a.set(m.p.x+12*Math.sin(t*.55+m.k),m.p.y,z);
          b.copy(a);b.z-=m.v*.18;b.x-=Math.cos(t*.55+m.k)*2;
          dot(a,3,hot,lit*1.35);line(a,b,.61,hot,lit*.95,1);
        }
        // It eats at every hull, more the longer it lasts.
        const burn=smoothstep(t,w.firstShot-1,w.firstShot+14);
        for(const u of w.ships)if(burn&&t>u.arrive+1&&t<Math.min(u.die,u.depart))for(let i=0;i<4;i++){
          const s=u.id*7+i*13,x=Math.sin(s)*.4,age=(t*.45+i*.25+u.id*.17)%1;onHull(u,x,.05+age*.05,Math.cos(s*1.3)*.13,b);dot(b,u.length*(.018+.03*age),hot,.62*burn*(1-age),1,age,s);
        }
      };
    },
    storm(){
      air();
      const distant=lightning(r,w,eye);
      const bolt=(kit,from,to,t,wide,power,seed)=>{
        const n=9,flick=Math.floor(t*22);let last=c.copy(from);
        for(let i=1;i<=n;i++){const s=random(`${seed}/${flick}/${i}`),k=i/n,out=(1-Math.abs(2*k-1))*from.distanceTo(to)*.11;
          a.copy(from).lerp(to,k);if(i<n)a.add(b.set(s.range(-out,out),s.range(-out,out)*.5,s.range(-out,out)));
          // Don't let a fork passing the lens become a bright bar across it.
          const d=Math.min(bounds.depth(last),bounds.depth(a));
          if(d>0)kit.line(last,a,wide*Math.min(1,d/420),blue,power*smoothstep(d,6,36));
          last=c.copy(a);
        }
      };
      const top=vec(),at=vec(),fork=vec();
      return (t,kit)=>{
        distant(t,kit);
        for(const h of w.struck??[])if(h.key==='storm'){const x=t-h.t;if(x>-.1&&x<.5&&h.ship){
          // A vertical bolt in the overview can start on the flagship behind
          // its target. Let it fork out of a bright patch off to the side.
          const e=1-Math.max(0,x)/.5,side=h.ship.id%2?1:-1;
          top.copy(h.ship.pos);top.y+=132;top.x+=46*Math.sin(h.t);top.z+=side*116;
          kit.onHull(h.ship,.05,.04,0,at);
          // The source can be closer than the ship, even beside the camera.
          const near=bounds.depth(top);
          if(near>0)kit.dot(top,Math.min(78,near*.1),blue,.92*e);
          fork.copy(top);fork.x+=53;fork.y-=29;fork.z+=side*42;
          bolt(kit,top,fork,t,1.6,1.8*e,h.t+2);
          bolt(kit,top,at,t,3.2,4.4*e,h.t);bolt(kit,top,at,t+9,1.7,3*e,h.t+1);
          const depth=bounds.depth(at);
          if(depth>0)kit.dot(at,Math.min(Math.max(34,h.ship.length*.47),depth*.22),blue,2.6*e);
          kit.flash(at,56*e);}}
      };
    },
    well(){sky=horizon(scene,noise);}
  };
  const show=draw[g.key]?.();
  return {
    // A mine goes off under the ship that found it.
    update(t,kit){
      show?.(t,kit);
      for(const h of w.struck??[])if(h.key==='mines'&&h.ship){const x=t-h.t;if(x<0||x>1.5)continue;
        // The charge is the same size even on a destroyer. A flare scaled
        // down with the ship was smaller than the mine and buried in the hull.
        const e=1-x/1.5,L=Math.max(68,h.ship.length),age=Math.min(1,x/.68);contact(h,kit.onHull,a);
        kit.flash(a,80*Math.max(0,1-x*2.2));
        if(age<1){
          b.subVectors(eye.position,a).normalize().multiplyScalar(L*.12).add(a);
          kit.dot(b,L*(.26+.32*Math.sqrt(age)),white,1.7*(1-age),1,age,h.t);
          kit.dot(b,L*.72,hot,2.8*(1-age)**2);
        }
        for(let i=0;i<16;i++){const s=i*2.4+h.t,q=.6+.4*Math.sin(i*7);b.set(Math.cos(s),Math.sin(i*1.9)*.8,Math.sin(s)).multiplyScalar(L*.9*q*Math.sqrt(x));c.copy(b).multiplyScalar(.8).add(a);b.add(a);kit.line(c,b,.83,hot,2*e,1);}
      }
    },
    // Once the view and the blasts of this moment are known.
    draw(t,flashes,eye,height,bounds){sky?.draw(t,eye);rocks?.draw(t,flashes,eye,height,bounds);ice?.draw(t,eye,height,bounds);},
    get rocks(){return rocks;},
    get ice(){return ice;},
    get field(){return lie;},
    dispose(){sky?.dispose();mines?.dispose();rocks?.dispose();ice?.dispose();}
  };
}

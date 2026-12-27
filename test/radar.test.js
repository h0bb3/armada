import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Quaternion} from 'three';
import {makeWorld,stepWorld,vec} from '../src/world.js';
import {fieldDuration} from '../src/gravity.js';
import {pickShip,radarFrame} from '../src/radar.js';

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const ship=(x,z)=>({pos:vec(x,0,z),rot:new Quaternion(),rank:2,arrive:1,die:80,depart:Infinity});

test('the XZ map uses equal distances, the local bow, and the horizontal camera cone',()=>{
  const eye=new PerspectiveCamera(60,1.8);
  eye.position.set(0,40,70);
  const a=ship(-100,-100),b=ship(100,100);
  b.rot.setFromAxisAngle(vec(0,1,0),Math.PI/2);
  b.pos.y=-300;
  const frame=radarFrame([a,b],[],20,eye,null,300,200);
  const [p,q]=frame.contacts;
  close(p.y,14);close(q.y,186);close(q.x-p.x,q.y-p.y);
  close(p.angle,0);close(q.angle,-Math.PI/2);
  close(frame.camera.x,150);close(frame.camera.y,100+70*frame.scale);
  close(frame.camera.angle,-Math.PI/2);
  close(Math.tan(frame.camera.half),1.8*Math.tan(Math.PI/6));
  eye.lookAt(200,40,70);
  close(radarFrame([a,b],[],20,eye,null,300,200).camera.angle,0);
});

test('only present, living ships are targets, including in overlapping formations',()=>{
  const eye=new PerspectiveCamera(),a=ship(-50,20),b=ship(-50,20);
  b.pos.y=120;b.rank=4;b.depart=22;
  const at=t=>radarFrame([a,b],[],t,eye,null,166,187).contacts;
  assert.equal(at(.99).length,0);
  const [p,q]=at(1);
  assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>8);
  assert.equal(pickShip([p,q],p.x,p.y,16),a);
  assert.equal(pickShip([p,q],q.x,q.y,16),b);
  assert.equal(pickShip([p,q],p.x,p.y-17,16),null);
  const [c]=at(22);
  assert.equal(at(22).length,1);
  assert.equal(pickShip([c],c.x,c.y+13,10),null);
  assert.equal(pickShip([c],c.x,c.y+13,16),a);
  const [wreck]=at(a.die);
  assert.ok(wreck.lost);
  assert.equal(pickShip([wreck],wreck.x,wreck.y,16),null);
  assert.equal(pickShip([wreck,{...q,x:wreck.x+9}],wreck.x,wreck.y,16),null);
  assert.equal(at(a.die-.001)[0].lost,false);
});

test('a wreck stops setting the zoom smoothly, except while being followed',()=>{
  const eye=new PerspectiveCamera(),u=ship(510,130);
  const frame=(t,watch=null)=>radarFrame([u],[],t,eye,watch,230,200);
  const before=frame(79).scale;
  close(frame(80).scale,before);
  assert.ok(frame(82).scale>before&&frame(82).scale<frame(84).scale);
  close(frame(85,u).scale,before);
  close(frame(79).scale,before);
});

test('every projected ship can be picked after seeks, a distant camera and two black holes',()=>{
  const w=makeWorld('5-0001'),eye=new PerspectiveCamera(49,390/844);
  function frame(t){
    stepWorld(w,t);
    const active=w.wells.filter(f=>t>=f.t&&t<f.t+fieldDuration);
    const view=radarFrame(w.ships,active,t,eye,null,166,187);
    const {contacts,camera,holes}=view;
    assert.equal(contacts.length,w.ships.filter(u=>t>=u.arrive&&t<u.depart).length);
    for(const c of [camera,...holes,...contacts.filter(c=>!c.lost)]){
      assert.ok(c.x>=10&&c.x<=156&&c.y>=10&&c.y<=177);
      if(c.u)assert.equal(pickShip(contacts,Math.round(c.x),Math.round(c.y),16)?.id,c.u.id);
    }
    return view;
  }
  const both=frame(67);
  assert.equal(both.holes.length,2);
  for(const [i,h] of both.holes.entries()){
    close(h.x,both.ox+w.wells[i].p.x*both.scale);
    close(h.y,both.oy+w.wells[i].p.z*both.scale);
    close(h.age,67-w.wells[i].t);
  }
  eye.position.set(1650,0,0);
  for(const t of [120,10,37,95,142,w.end-.1])frame(t);
  eye.position.set(0,0,0);
  assert.equal(frame(18).holes.length,0);
  assert.deepEqual(frame(67),both);
});

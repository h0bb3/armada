import * as T from 'three';
import {vec,warpDuration,warpOffset} from './world.js';
import {cannon,design} from './hulls.js';
import {shadowAtlas,hullMaterial,metalAtlas} from './armour.js';
import {layGun} from './fireControl.js';

export function armada(scene,w,renderer){
  const batches=[],guns=[],matrix=new T.Matrix4(),scale=vec(),p=vec(),rot=new T.Quaternion(),offset=vec();
  const key=w.sun.clone().add(vec(-.29,.87,.23)).normalize();
  const common={key:{value:key},burstA:{value:vec()},burstB:{value:vec()},wattA:{value:0},wattB:{value:0},
    screenOutput:{value:false},atlas:{value:metalAtlas()}};
  function batch(f,model,capacity,shadow,small){
    const attrs={};
    for(const key of ['wreck','ion']){
      const a=new T.InstancedBufferAttribute(new Float32Array(capacity),1);
      a.setUsage(T.DynamicDrawUsage);model.geo.setAttribute(key,a);attrs[key]=a;
    }
    const mat=hullMaterial(common,shadow,small,f.color);
    const mesh=new T.InstancedMesh(model.geo,mat,capacity);
    mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(mesh);
    return {mesh,attrs,shadow,model};
  }
  for(const f of w.fleets){
    f.color=new T.Color(f.light);
    const battery=cannon(f);
    guns.push({...batch(f,battery,150,null,true),f});
    for(let i=-1;i<=4;i++){
      const rank=Math.max(i,0),distant=i===-1;
      const units=rank?f.ships.filter(s=>s.rank===rank):f.wings;
      const model=design(w,f,rank,distant);
      model.pivots=model.mounts.map(a=>vec(...a));model.barrel=battery.barrel;
      const shadow=rank?shadowAtlas(renderer,model.geo,rank,f,key):null;
      if(!distant)for(const u of units){
        u.model=model;u.engines=model.engines;u.orders=[];u.strikes=[];
      }
      batches.push({...batch(f,model,units.length,shadow,!rank),units,distant});
    }
  }
  function submit(b,u,position,q,age){
    const i=b.mesh.count++;
    b.mesh.setMatrixAt(i,matrix.compose(position,q,scale.setScalar(u.length)));
    b.attrs.wreck.setX(i,age);b.attrs.ion.setX(i,u.ion||0);
  }
  function upload(b){
    b.mesh.instanceMatrix.needsUpdate=b.attrs.ion.needsUpdate=b.attrs.wreck.needsUpdate=true;
  }
  return {
    update(t,xr,flashes,eye,height,low){
      common.screenOutput.value=xr;
      for(const [i,key] of ['A','B'].entries()){
        common['watt'+key].value=flashes[i]?.power||0;
        if(flashes[i])common['burst'+key].value.copy(flashes[i].p);
      }
      const detailRange=height/(low?29:15);
      for(const b of batches){
        b.mesh.count=0;
        for(const u of b.units){
          const age=Math.max(0,t-u.die);
          if(!u.rank){
            if(t<u.arrive||age>0)continue;
            const far=eye.position.distanceToSquared(u.pos)>(u.length*detailRange)**2;
            if(far!==b.distant)continue;
          }else if(t<u.arrive-warpDuration)continue;
          p.copy(u.pos);
          if(t<u.arrive)p.add(offset.set(warpOffset(u,t),0,0).applyQuaternion(u.rot));
          submit(b,u,p,u.rot,age);
        }
        upload(b);
      }
      for(const b of guns){
        b.mesh.count=0;
        for(const u of b.f.ships){
          if(t<u.arrive-warpDuration||t>=u.die)continue;
          for(let i=0;i<u.model.pivots.length;i++){
            layGun(u,i,t,p,rot);
            if(t<u.arrive)p.add(offset.set(warpOffset(u,t),0,0).applyQuaternion(u.rot));
            submit(b,u,p,rot,0);
          }
        }
        upload(b);
      }
    },
    dispose(){
      common.atlas.value.dispose();
      for(const {mesh,shadow} of [...batches,...guns]){
        scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh.dispose();shadow?.target.dispose();
      }
    }
  };
}

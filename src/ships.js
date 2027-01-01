import * as T from 'three';
import {instanceUpload} from './instances.js';
import {vec,warpDuration,warpOffset,random,course} from './world.js';
import {cannon,design,turretKinds} from './hulls.js';
import {shadowAtlas,hullMaterial} from './armour.js';
import {zones,bindBreaches,bulkheads} from './fracture.js';
import {weld,stamp,shed,settle,bodyAt} from './pieces.js';
import {layGun,transform} from './fireControl.js';
import {removed,looseAt,cutRadius,bindRim,openingTime} from './breach.js';
import {shade,soften,makes,seams,muted} from './realism.js';
import {bindGuns,looseGun} from './turretDamage.js';
import {carried,refine} from './bend.js';
import {tatter,hearth,bandLayer} from './tatters.js';
import {pack,bowed} from './strain.js';
import {tearable,wear,scraps,scrapMaterial} from './rend.js';
import {veils,veiled} from './veil.js';

export function armada(scene,w,renderer,noise,atlas,bounds,real=null){
  const {visible}=bounds,layers=[],cloaks=veils(noise);
  const batches=[],guns=[],matrix=new T.Matrix4(),scale=vec(),p=vec(),rot=new T.Quaternion(),offset=vec();
  const racePoint=vec(),raceQ=new T.Quaternion(),offQ=new T.Quaternion(),raceBack=new T.Quaternion(),flip=new T.Quaternion().setFromAxisAngle(vec(1,0,0),Math.PI);
  function wreckVisible(u){
    return u.breakup.parts.some(g=>shows(g,u))||!!u.breakup.loose?.some(g=>shows(g,u));
  }
  function shows(g,frame){
    if(g.dead)return false;
    p.copy(g.center).applyQuaternion(g.q).add(g.offset).multiplyScalar(frame.length).applyQuaternion(frame.rot).add(frame.pos);
    return visible(p,(g.radius+.17)*frame.length);
  }
  // Which plates hang together is worked out for the realistic look only.
  const shedding=[];
  if(real){
    w.kills.forEach((u,i)=>u.row=i);
    for(const u of w.ships)if(u.breach&&u.breach.time<u.die)shedding.push(u);
    shedding.forEach((u,i)=>u.looseRow=w.kills.length+i);
  }
  // One row for each ship. The realistic look has a row for each loss instead,
  // as wide as the hull with the most pieces.
  let columns=zones,records,transforms;
  function table(rows){
    records=new Float32Array(rows*columns*8);
    return transforms=new T.DataTexture(records,2*columns,rows,T.RGBAFormat,T.FloatType);
  }
  w.ships.forEach((s,i)=>s.slot=i);
  const key=w.sun.clone().add(vec(-.29,.87,.23)).normalize();
  const {starColor,ambient,bounce,planet,limb}=w.light;
  const common={bends:{value:null},pieces:{value:real?null:table(w.ships.length)},key:{value:key},burstA:{value:vec()},burstB:{value:vec()},wattA:{value:0},wattB:{value:0},
    starColor:{value:starColor},nebula:{value:ambient},planetLight:{value:bounce},
    planetDir:{value:planet},planetLimb:{value:limb},reflections:{value:true},
    screenOutput:{value:false},atlas:{value:atlas},randomMap:{value:noise},
    ...real&&{relief:{value:real.relief},stock:{value:real.stock},around:{value:w.light.around}}};
  function batch(f,model,capacity,shadow,small,look=real&&{make:makes[f.family],seam:seams[f.family],shade:shadow&&shade(renderer,model,real.small)}){
    const attrs={};
    if(real&&f.family===1&&!model.fine)soften(model.geo,.95);
    for(const key of ['wreck','state','hitA','hitB','cavity']){
      const stride=key==='wreck'?1:4;
      const a=new T.InstancedBufferAttribute(new Float32Array(capacity*stride),stride);
      a.setUsage(T.DynamicDrawUsage);model.geo.setAttribute(key,a);attrs[key]=a;
    }
    const mat=hullMaterial(common,shadow,small,f.color,f.family===2,look);
    const mesh=new T.InstancedMesh(model.geo,mat,capacity);
    mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(mesh);
    return {mesh,attrs,shadow,model,shade:look?.shade,look,upload:instanceUpload(mesh,[mesh.instanceMatrix,...Object.values(attrs)])};
  }
  for(const f of w.fleets){
    f.color=new T.Color(f.light);if(real)muted(f.color);
    const mountKinds=turretKinds(f);
    const styleNames=[...new Set(mountKinds)];
    const styleCap=Math.max(64,f.ships.length*2+8);
    const styleBatches=Object.fromEntries(styleNames.map(kind=>{
      const m=cannon(f,kind);
      return [kind,{...batch(f,m,styleCap,null,true),race:batch(f,m.base,styleCap,null,true),f,kind,model:m}];
    }));
    const mountModels=mountKinds.map(kind=>styleBatches[kind].model);
    const maxBarrel=Math.max(...mountModels.map(m=>m.barrel));
    guns.push({f,byKind:styleBatches,all:Object.values(styleBatches)});
    for(const [bomber,distant] of [[false,false],[false,true],[true,false],[true,true]]){
      const units=f.wings.filter(u=>!!u.bomber===bomber);
      if(!units.length)continue;
      const model=design(w,f,0,distant,bomber);
      model.pivots=[];model.barrel=maxBarrel;
      if(!distant)for(const u of units){u.model=model;u.engines=model.engines;u.orders=[];u.strikes=[];}
      if(!distant)for(const u of units)if(u.veils?.length)cloaks.add(u,model.geo);
      batches.push({...batch(f,model,Math.max(1,units.length),null,true),units,distant});
    }
    // The repair ship is as large as an escort but has a hull of its own, and so
    // has a freighter. A carrier in Fleet is as large as a battleship.
    // Two freighters are not loaded alike, so each has a hull to itself.
    const classes=[[1,false],[1,true],[1,'freighter'],[2,false],[3,false],[3,'carrier'],[4,false]].flatMap(([rank,medic])=>{
      const units=f.ships.filter(s=>s.rank===rank&&(s.medic||false)===medic);
      return medic==='freighter'?units.map(u=>[rank,medic,[u]]):units.length?[[rank,medic,units]]:[];
    });
    for(const [rank,medic,units] of classes){
      const model=design(w,f,rank,false,false,real&&(real.small?'small':'full'),medic,units[0].load);
      model.pivots=model.mounts.map(a=>vec(...a));
      model.turrets=mountKinds;
      model.barrels=mountModels.map(m=>m.barrel);
      model.barrel=maxBarrel;
      const shadow=shadowAtlas(renderer,model.geo,rank,f,key,real&&!real.small?1.5:1);
      for(const u of units){
        u.model=model;u.engines=model.engines;u.orders=[];u.strikes=[];
        if(u.breakup)bindBreaches(u,random(w.seed+'/breaches/'+u.id));
        if(u.breach){
          bindRim(u,random(w.seed+'/cut-rim/'+u.id));
          bindGuns(u,mountModels);
        }
      }
      batches.push({...batch(f,model,units.length+(real?2:1),shadow,false),units,distant:false});
      // A damaged ship on show, alone in its class (rend.js).
      const hurt=real&&units.find(u=>u.rend);
      if(hurt){
        wear(tearable(batches.at(-1).mesh.material),hurt.rend);
        const geo=scraps(hurt.rend,model.edges,(p,out)=>bowed(hurt,p.x,p.y,p.z,out));
        if(geo){
          const mat=scrapMaterial(common),mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;scene.add(mesh);
          layers.push({update(t){mesh.matrix.compose(hurt.pos,hurt.rot,scale.setScalar(hurt.length));mesh.matrixWorldNeedsUpdate=true;mat.uniforms.time.value=t;mat.uniforms.ember.value=hurt.rend.ember;},
            dispose(){scene.remove(mesh);geo.dispose();mat.dispose();}});
        }
      }
      for(const u of units)if(u.veils?.length)cloaks.add(u,model.geo);
      if(real&&units.some(u=>u.breakup||u.breach)){
        const cut=units.find(u=>u.breach),welded=weld(model,bulkheads(f,rank),cut?.breach);
        stamp(model,welded);columns=Math.max(columns,welded.pieces.length);
        for(const u of units){
          if(shedding.includes(u)){
            const place={...u,vel:vec(),pos:vec(),rot:new T.Quaternion()};
            course(place,u.breach.time+openingTime);
            shed(u,welded,random(w.seed+'/shed/'+u.id),place);
          }
          if(!u.breakup)continue;
          settle(u,welded,random(w.seed+'/pieces/'+u.id));
          tatter(u,random(w.seed+'/bands/'+u.id),real.small);
        }
        const heavy=units.filter(u=>u.breakup?.bent);
        if(heavy.length){
          // Only the wreck needs plating that can bend. The living ships of
          // the class share the light hull.
          const whole=batches.at(-1),fine={...model,fine:true,geo:refine(model.geo,real.small?.06:.042)};
          for(const u of heavy)u.breakup.bent.row=u.row;
          batches.push({...batch(f,fine,heavy.length,shadow,false,whole.look),units:heavy,distant:false,wrecks:true});
        }
      }
    }
  }
  if(real)common.pieces.value=table(w.kills.length+shedding.length||1);
  // How each body of a bent wreck is bent never changes.
  // Nor does where it burned.
  const rows=real?Math.max(1,w.kills.length):1;
  const creases=new T.DataTexture(new Float32Array(3*columns*rows*4),3*columns,rows,T.RGBAFormat,T.FloatType);
  if(real)for(const u of w.kills)u.breakup.host.forEach((g,i)=>creases.image.data.set([...g.crook??[0,0,0],g.start,...g.center.toArray(),g.rips??0,...g.hearth??=hearth(u,g)],(u.row*columns+i)*12));
  creases.needsUpdate=true;common.bends.value=creases;
  if(real)for(const f of w.fleets){
    const torn=w.kills.filter(u=>u.f===f&&u.breakup.bands?.length);
    if(torn.length)layers.push(bandLayer(scene,common,torn,makes[f.family],real.small?160:420,real.small,bounds));
  }
  function submit(b,u,position,q,age,t=0,half=0,row=u.slot||0){
    const i=b.mesh.count++;
    b.mesh.setMatrixAt(i,matrix.compose(position,q,scale.setScalar(u.length)));
    b.attrs.wreck.setX(i,age);
    const cut=u.breach,elapsed=cut?Math.max(0,t-cut.time):0;
    // The ion sweep is always shorter than four units. Pack persistent
    // failures above it without spending another instanced attribute.
    const faults=u.systems?(t>=u.systems.drive.down?4:0)+(t>=u.systems.command.down?8:0):0;
    b.attrs.state.setXYZW(i,(u.ion||0)+faults+(b.units?pack(u):0),elapsed,half,row);
    if(elapsed){
      const {x,y,z}=cut.center;
      b.attrs.cavity.setXYZW(i,x,y,z,cutRadius(cut,t));
    }else b.attrs.cavity.setXYZW(i,0,0,0,0);
    for(let index=0;index<2;index++){
      const attr=index?b.attrs.hitB:b.attrs.hitA;
      const strike=age<=0&&u.wounds?.[index];
      if(strike){
        const {x,y,z}=strike.hit.localB;
        attr.setXYZW(i,x,y,z,strike.heat);
      }else attr.setXYZW(i,0,0,0,-1);
    }
    // A wreck has no use for its wounds. Below minus one is the row of a hull
    // that breaks without bending.
    if(real&&age>0&&u.breakup){
      const {source,bent,layout}=u.breakup;
      b.attrs.hitA.setXYZW(i,source.x,source.y,source.z,bent?.give??0);
      if(b.wrecks)b.attrs.hitB.setXYZW(i,...bent.fold,layout.slope,bent.row);
      else b.attrs.hitB.setXYZW(i,0,0,0,-2-u.row);
    }
  }
  function upload(b){
    b.upload(b.mesh.count);
  }
  return {cloaks,
    update(t,xr,flashes,eye,height,low){
      common.screenOutput.value=xr;
      common.reflections.value=!low;
      for(const u of w.kills){
        if(t<=u.die)break;
        const {cells,core,open,host}=u.breakup;
        if(real){
          for(let i=0;i<host.length;i++){
            const g=host[i],offset=(u.row*columns+i)*8;
            g.q.toArray(records,offset);g.offset.toArray(records,offset+4);
            records[offset+7]=g.dead||u.loose?.host[i]?-1:open[u.breakup.pieces[i].cell]+(core?128:0)+(u.breakup.bent?0:g.start);
          }
          continue;
        }
        for(let i=0;i<zones;i++){
          const g=cells[i],offset=(u.slot*zones+i)*8;
          g.q.toArray(records,offset);g.offset.toArray(records,offset+4);
          records[offset+7]=g.dead?-1:open[i]+(core?128:0)+Math.min(.99,g.start);
        }
      }
      for(const {loose,looseRow} of shedding)if(loose&&t>=loose.from)loose.host.forEach((g,i)=>{
        const offset=(looseRow*columns+i)*8;
        if(g){g.q.toArray(records,offset);g.offset.toArray(records,offset+4);}
        records[offset+7]=g?0:-1;
      });
      if(t>w.kills[0]?.die||shedding.some(u=>u.loose&&t>=u.loose.from))transforms.needsUpdate=true;
      for(const [i,key] of ['A','B'].entries()){
        common['watt'+key].value=flashes[i]?.power||0;
        if(flashes[i])common['burst'+key].value.copy(flashes[i].p);
      }
      for(const {u,uniforms} of cloaks.update(t,eye,(u,at)=>{
        if(t<u.arrive||t>u.depart)return false;
        at.copy(u.pos);if(!visible(at,u.length*.69))return false;
        return true;
      })){
        const cut=u.breach,open=cut&&t>=cut.time;
        uniforms.cut.value.set(cut?.center.x??0,cut?.center.y??0,cut?.center.z??0,open?cutRadius(cut,t):0);
        uniforms.bow.value=cut?.bow&&t>=cut.time+openingTime?1:0;
      }
      const detailRange=height/(low?29:15);
      for(const b of batches){
        b.mesh.count=0;
        let damaged=false;
        for(const u of b.units){
          const age=Math.max(0,t-u.die),free=u.loose&&t>=u.loose.from?u.loose:null;
          const row=real?free?u.looseRow:-1:u.slot;
          if(free&&!b.wrecks&&free.list.some(g=>shows(g,free))){submit(b,u,free.pos,free.rot,0,t,2,row);damaged=true;}
          if(t>u.depart+warpDuration)continue;
          if(!u.rank){
            if(t<u.arrive||age>0)continue;
            const far=eye.position.distanceToSquared(u.pos)>(u.length*detailRange)**2;
            if(far!==b.distant)continue;
          }else if(t<u.arrive-warpDuration)continue;
          const cut=u.breach,severed=cut?.bow&&t>=cut.time+openingTime;
          // The bow is inert long before the remaining magazine detonates.
          if(severed&&!b.wrecks&&visible(cut.bow.pos,u.length*.69)){
            submit(b,u,cut.bow.pos,cut.bow.rot,0,t,1,row);
            damaged=true;
          }
          if(!xr&&age>0&&!wreckVisible(u))continue;
          p.copy(u.pos);
          if(t<u.arrive||t>u.depart)p.add(offset.set(warpOffset(u,t),0,0).applyQuaternion(u.rot));
          if(age===0&&!visible(p,u.length*.69))continue;
          // The finer hull takes over at the blast.
          if(real&&u.breakup?.bent&&age>0!==!!b.wrecks)continue;
          const gone=age===0?veiled(u,t):0;
          if(gone<1)submit(b,u,p,u.rot,age-gone,t,severed?-1:0,real&&age>0?u.row:row);
          if(age>0||cut&&t>=cut.time||u.rend)damaged=true;
        }
        // Bent plates and cavity walls follow the last solid. An intact
        // batch can omit the whole tail before the vertex shader runs.
        if(b.shadow)b.mesh.geometry.setDrawRange(0,damaged?Infinity:b.model.solids.at(-1).end);
        // Send the finer hull to the graphics card before it is needed.
        if(b.wrecks&&!b.sent){
          b.sent=true;
          if(!b.mesh.count){b.mesh.count=1;b.mesh.setMatrixAt(0,matrix.makeScale(0,0,0));b.attrs.wreck.setX(0,0);}
        }
        upload(b);
      }
      for(const layer of layers)layer.update(t);
      for(const group of guns){
        for(const b of group.all)b.mesh.count=b.race.mesh.count=0;
        for(const u of group.f.ships){
          if(t<u.arrive-warpDuration||t>u.depart+warpDuration&&!u.loose)continue;
          const gone=veiled(u,t);
          for(let i=0;i<u.model.pivots.length;i++){
            const b=group.byKind[u.model.turrets[i]];
            const gun=u.breach?.guns[i],loose=gun&&t>=gun.release;
            const plate=loose?null:looseAt(u,u.model.pivots[i],t);
            if(!plate&&t>u.depart+warpDuration)continue;
            if(loose){
              if(!looseGun(gun,w.wells,t,p,rot,raceQ))continue;
              racePoint.copy(p);
            }else if(!plate&&removed(u,u.model.pivots[i],t))continue;
            else if(plate||t>u.die){
              const base=u.model.pivots[i],piece=plate??bodyAt(u,base),frame=plate?u.loose:u;
              if(piece.dead)continue;
              if(plate)p.copy(base).applyQuaternion(piece.q).add(piece.offset);else carried(u,piece,base,t-u.die,p);
              p.multiplyScalar(u.length).applyQuaternion(frame.rot).add(frame.pos);
              rot.copy(frame.rot).multiply(piece.q);
              racePoint.copy(p);
              const aim=gun??u.breakup?.bent?.aims?.[i];
              if(aim){
                raceQ.multiplyQuaternions(rot,aim.race);rot.multiply(aim.tube);
              }else{
                if(base.y<0)rot.multiply(flip);
                raceQ.copy(rot);
              }
            }else{
              transform(u,u.model.pivots[i],racePoint);
              layGun(u,i,t,p,rot,raceQ);
              if(u.rend){
                const base=u.model.pivots[i];
                offQ.copy(u.rot).multiply(u.rend.q[u.rend.zone(base.x,base.y,base.z)]).multiply(raceBack.copy(u.rot).invert());
                p.sub(racePoint).applyQuaternion(offQ).add(racePoint);rot.premultiply(offQ);raceQ.premultiply(offQ);
              }
            }
            if(!plate&&(t<u.arrive||t>u.depart)){
              offset.set(warpOffset(u,t),0,0).applyQuaternion(u.rot);
              p.add(offset);racePoint.add(offset);
            }
            if(!visible(p,u.length*.137))continue;
            if(gone>=1&&!plate&&!loose)continue;
            const fade=plate||loose?0:-gone;
            submit(b.race,u,racePoint,raceQ,fade);submit(b,u,p,rot,fade);
            if(gun&&t>=gun.hit){
              const {x,y,z}=gun.clip,j=b.mesh.count-1;
              b.attrs.cavity.setXYZW(j,x,y,z,cutRadius(u.breach,Math.min(t,gun.release)));
              b.attrs.state.setY(j,t-gun.hit);
            }
          }
        }
        for(const b of group.all){upload(b.race);upload(b);}
      }
    },
    dispose(){
      cloaks.dispose();transforms.dispose();creases.dispose();for(const layer of layers)layer.dispose();
      const turretBatches=guns.flatMap(g=>g.all);
      for(const {mesh,shadow,shade} of [...batches,...turretBatches,...turretBatches.map(g=>g.race)]){
        scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh.dispose();shadow?.target.dispose();shade?.target.dispose();
      }
    }
  };
}

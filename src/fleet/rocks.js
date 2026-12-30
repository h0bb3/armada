import * as T from 'three';

// One stone, lumpy and with a few flat sides. Every stone of a field is this one,
// stretched and turned.
export function rock(r,detail=4){
  const geo=new T.IcosahedronGeometry(1,detail*3),at=geo.attributes.position,p=new T.Vector3(),cuts=Array.from({length:9},()=>({n:new T.Vector3(r.range(-1,1),r.range(-1,1),r.range(-1,1)).normalize(),d:r.range(.62,.9)})),lumps=Array.from({length:7},()=>({n:new T.Vector3(r.range(-1,1),r.range(-1,1),r.range(-1,1)).normalize(),s:r.range(-.2,.24),w:r.range(2.5,7)}));
  for(let i=0;i<at.count;i++){
    p.fromBufferAttribute(at,i).normalize();let k=1;const n=p.clone();
    for(const l of lumps)k+=l.s*Math.exp((n.dot(l.n)-1)*l.w);
    k+=.035*Math.sin(n.x*11+n.y*7)*Math.sin(n.y*13-n.z*9)+.02*Math.sin(n.z*23+n.x*19);
    for(const c of cuts){const d=n.dot(c.n)*k;if(d>c.d)k*=1-(1-c.d/d)*.82;}
    p.multiplyScalar(k);at.setXYZ(i,p.x,p.y,p.z);
  }
  // Its faces share no corners. Give them the normals of a round thing.
  const sums=new Map(),key=i=>`${at.getX(i).toFixed(3)},${at.getY(i).toFixed(3)},${at.getZ(i).toFixed(3)}`,u=new T.Vector3(),v=new T.Vector3(),q=new T.Vector3();
  for(let i=0;i<at.count;i+=3){p.fromBufferAttribute(at,i);u.fromBufferAttribute(at,i+1).sub(p);v.fromBufferAttribute(at,i+2).sub(p);q.crossVectors(u,v);for(let j=0;j<3;j++){const k=key(i+j);sums.set(k,(sums.get(k)??new T.Vector3()).add(q));}}
  const out=geo.attributes.normal;for(let i=0;i<at.count;i++){q.copy(sums.get(key(i))).normalize();out.setXYZ(i,q.x,q.y,q.z);}
  geo.deleteAttribute('uv');return geo;
}

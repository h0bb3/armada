import {Frustum,Matrix4,Sphere} from 'three';

// Only reject a draw if a single plane separates the entire primitive from
// the view. In stereo the listener is not either eye, so keep both views.
export function viewBounds(){
  const frustum=new Frustum(),matrix=new Matrix4(),sphere=new Sphere();
  let view,pixel;
  function update(eye,height){
    view=eye?.matrixWorldInverse.elements;
    if(!view)return;
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse));
    pixel=2/(height*eye.projectionMatrix.elements[5]);
  }
  function visible(p,radius){
    if(!view)return true;
    sphere.center.copy(p);sphere.radius=radius;
    return frustum.intersectsSphere(sphere);
  }
  // Match the minimum sizes in spriteVert and ribbonVert. A clipped
  // segment cannot be wider than its widest endpoint.
  const depth=p=>-(view[2]*p.x+view[6]*p.y+view[10]*p.z+view[14]);
  function sprite(p,r){
    return !view||visible(p,Math.SQRT2*Math.max(r,2*pixel*depth(p))+.001);
  }
  function ribbon(a,b,width){
    if(!view)return true;
    const margin=Math.max(width,1.35*pixel*Math.max(depth(a),depth(b)))+.001;
    for(const plane of frustum.planes){
      if(plane.distanceToPoint(a)<-margin&&plane.distanceToPoint(b)<-margin)return false;
    }
    return true;
  }
  return {update,visible,depth:p=>view?depth(p):Infinity,sprite,ribbon};
}

// Leave an empty mesh in the first render list for shader warmup. A zero
// length passed to WebGL2 bufferSubData would upload the whole buffer.
export function instanceUpload(mesh,attributes){
  let first=true;
  return count=>{
    mesh.visible=first||count>0;
    first=false;
    if(!count)return;
    for(const a of attributes){
      a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true;
    }
  };
}

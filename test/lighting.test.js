import test from 'node:test';
import assert from 'node:assert/strict';
import {random} from '../src/world.js';
import {skyFields,skyLight} from '../src/sky.js';

function system(seed){
  return skyFields({seed,r:random(seed+'/sky')});
}
test('each sky lights the armour from the same star, atmosphere and nebula',()=>{
  const systems=['arcturus','kepler','vega','rhea','vesper'].map(system);
  assert.deepEqual(systems.map(s=>s.biome),[0,1,2,3,4]);
  for(const sky of systems){
    const original=[sky.tint,sky.surface,sky.mist,sky.dust,sky.haze,sky.sun,sky.planet].map(c=>c.clone());
    const light=skyLight(sky);
    assert.deepEqual(light,skyLight(sky));
    assert.deepEqual([sky.tint,sky.surface,sky.mist,sky.dust,sky.haze,sky.sun,sky.planet],original);
    assert.equal(light.starColor,sky.starColor);
    assert.equal(light.planet,sky.planet);
    assert.ok(Math.abs(light.planet.length()-1)<1e-10);
    const {r,g,b}=light.starColor;
    const luminance=.2126*r+.7152*g+.0722*b;
    assert.ok(luminance>.81&&luminance<.89);
    assert.ok(light.ambient.toArray().every(c=>c>=0&&c<=.034));
    assert.ok(light.bounce.toArray().every(c=>c>=0&&c<.41));
    assert.ok(Math.abs(light.limb**2+sky.size**2-1)<1e-10);
  }
  const basalt=skyLight(systems[2]),ice=skyLight(systems[4]),turquoise=skyLight(systems[3]);
  assert.ok(basalt.bounce.r>basalt.bounce.b&&basalt.starColor.r>basalt.starColor.b);
  assert.ok(ice.bounce.b>ice.bounce.r&&ice.starColor.b>ice.starColor.r);
  assert.ok(turquoise.ambient.g>turquoise.ambient.r);
});

test('planet bounce scales with apparent area and the illuminated hemisphere',()=>{
  const sky=system('kepler');
  const near=skyLight(sky),far=skyLight({...sky,size:sky.size/2});
  assert.deepEqual(near.bounce,far.bounce.clone().multiplyScalar(4));
  assert.deepEqual(near.ambient,far.ambient);
  assert.ok(near.limb<far.limb);
  const dark=skyLight({...sky,sun:sky.planet});
  const lit=skyLight({...sky,sun:sky.planet.clone().negate()});
  assert.ok(lit.bounce.b>dark.bounce.b);
  const off=skyLight({...sky,size:0});
  assert.equal(off.bounce.r+off.bounce.g+off.bounce.b,0);
});

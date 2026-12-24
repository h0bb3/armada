import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld} from '../src/world.js';
import {dress,islands} from '../tools/wrecks.mjs';

for(const seed of ['4-0003','4-0001','vesper'])test('no section of a wreck holds plates that do not touch: '+seed,()=>{
  const w=makeWorld(seed),families=new Set();let split=0,checked=0;
  for(const {f,model,welded,units} of dress(w)){
    // One loss of each kind, the ones that break up most.
    const seen=new Set(),lost=units.filter(u=>u.breakup&&!seen.has(u.failure)&&seen.add(u.failure)).sort((a,b)=>b.breakup.loose.length-a.breakup.loose.length).slice(0,1);
    for(const u of lost){
      const {host,parts,cells,loose}=u.breakup;
      split+=loose.length;families.add(f.family);
      assert.equal(host.length,welded.pieces.length);
      const outside=i=>!welded.pieces[i].inner||!u.breach;
      for(const g of [...parts,...loose]){
        const {all,stray}=islands(model,tag=>host[tag]===g&&outside(tag)&&!u.loose?.host[tag]&&!(u.breach?.bow&&welded.pieces[tag].center.x>u.breach.center.x));
        if(!all)continue;
        checked++;
        assert.ok(stray<.06||all*stray<.0016,`${seed} ${f.family} ${u.rank} ${u.failure}: ${stray} of ${all}`);
      }
      for(const [i,a] of welded.pieces.entries())assert.ok(host[i]===cells[a.cell]||host[i].section===cells[a.cell]);
      for(const g of loose){
        assert.ok(g.start>=g.section.start&&g.start<(u.breakup.bent?3.1:1)&&g.after>g.start);
        assert.ok(Number.isFinite(g.drift.x+g.spin+g.axis.x)&&g.spin>0);
      }
    }
  }
  assert.ok(split>10&&checked>40&&families.size>1,[split,checked].join());
});

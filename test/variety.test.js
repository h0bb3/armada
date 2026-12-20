import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld} from '../src/world.js';
import {director} from '../src/cinema.js';

const SEEDS=[
  'arcturus','vesper','orion','vega','rhea','sol','lyra','kepler',
  'tycho','altair','cygnus','sirius','kestrel','oberon','helios','draco',
  'castor','pollux','rigel','canopus','deneb','maia','ceres','fornax',
  'perseus','andromeda','calypso','tethys','ariel','umbriel','praxis','atlas',
  'triton','halcyon','miranda','charon'
];

function profile(seed){
  const w=makeWorld(seed);
  const d=director(w);
  const well=w.wells.find(f=>f.weapon);
  const raids=w.highlights.map(h=>({t:h.end,sys:h.system,side:h.target.f.side}));
  return {
    seed,
    winner:w.winner,
    tempo:w.tempo,
    firstShot:w.firstShot,
    finale:w.finale,
    plans:w.fleets.map(f=>f.plan),
    arrivals:w.fleets.map(f=>f.arrival),
    ships:w.ships.length,
    fighters:w.fighters.length,
    well:{
      t:well.t,
      radius:well.radius,
      outcome:well.outcome,
      miss:!!well.miss,
      victims:well.victims?.length??0,
      shooterFamily:w.gravity.gun.f.family,
      targetRank:well.source.rank,
      targetDie:well.source.die,
      hasBreach:!!well.source.breach,
      hasBow:!!well.source.breach?.bow
    },
    raids,
    cuts:d.cuts,
    shots:d.shots,
    breachedPerRank:w.fleets.flatMap(f=>[1,2,3,4].map(rank=>f.ships.filter(u=>u.rank===rank&&u.breach).length))
  };
}

function similarity(a,b){
  let score=0,total=0;
  // Compare black hole outcome, time, radius, and target rank.
  total+=2.5;
  if(a.well.outcome===b.well.outcome)score+=1;
  if(Math.abs(a.well.t-b.well.t)<7)score+=1;
  if(Math.abs(a.well.radius-b.well.radius)<14)score+=.5;
  // Compare tempo, winner, doctrines, and arrival styles.
  total+=3;
  if(a.tempo===b.tempo)score+=.6;
  if(a.winner===b.winner)score+=.4;
  if(a.plans[0]===b.plans[0])score+=.5;
  if(a.plans[1]===b.plans[1])score+=.5;
  if(a.arrivals[0]===b.arrivals[0])score+=.5;
  if(a.arrivals[1]===b.arrivals[1])score+=.5;
  // Compare highlight raid systems & timestamps.
  total+=2;
  const maxR=Math.max(a.raids.length,b.raids.length,1);
  let raidMatches=0;
  for(const ra of a.raids){
    if(b.raids.some(rb=>rb.sys===ra.sys&&Math.abs(rb.t-ra.t)<8))raidMatches++;
  }
  score+=2*(raidMatches/maxR);
  // Compare director cut timing alignment (excluding t=0).
  total+=2.5;
  const cutsA=a.cuts.slice(1),cutsB=b.cuts.slice(1);
  const maxC=Math.max(cutsA.length,cutsB.length,1);
  let cutMatches=0;
  for(let i=0;i<cutsA.length;i++){
    const near=cutsB.findIndex(t=>Math.abs(t-cutsA[i])<2.5);
    if(near>=0&&a.shots[i+1]===b.shots[near+1])cutMatches++;
  }
  score+=2.5*(cutMatches/maxC);
  return score/total;
}

test('battles vary widely across seeds in black hole, tactics, fleet size, tempo and director cuts',()=>{
  const runs=SEEDS.map(profile);

  // 1. Black hole diversity and physical/instancing invariants.
  const outcomes=new Set(runs.map(r=>r.well.outcome));
  for(const kind of ['split','graze','miss','cluster','chain']){
    assert.ok(outcomes.has(kind),'expected black hole outcome '+kind+' across seeds');
  }
  const wellTimes=runs.map(r=>r.well.t);
  const wellRadii=runs.map(r=>r.well.radius);
  assert.ok(Math.max(...wellTimes)-Math.min(...wellTimes)>=40,'black hole timing spread');
  assert.ok(Math.max(...wellRadii)-Math.min(...wellRadii)>=40,'black hole radius spread');
  assert.equal(new Set(runs.map(r=>r.well.shooterFamily)).size,2,'both hull families fire gravity weapons');
  for(const r of runs){
    assert.ok(r.breachedPerRank.every(n=>n<=1),'at most one carved breach per (fleet, rank) on '+r.seed);
    if(r.well.outcome==='miss'){
      assert.equal(r.well.hasBreach,false,r.seed+' miss must not carve hull');
      assert.equal(r.well.miss,true);
    }else if(r.well.outcome==='split'){
      assert.equal(r.well.hasBow,true,r.seed+' split must sever bow');
    }else if(r.well.outcome==='cluster'){
      assert.ok(r.well.victims>=2,r.seed+' cluster must catch multiple ships');
    }else if(r.well.outcome==='chain'){
      assert.ok(r.well.targetDie-r.well.t<=7.2,r.seed+' chain hit must trigger rapid secondary destruction');
    }
  }

  // 2. Winners, doctrines, arrivals, tempos, fleet composition and pacing.
  const wins0=runs.filter(r=>r.winner===0).length;
  assert.ok(wins0>=10&&wins0<=SEEDS.length-10,'balanced winners across seeds: '+wins0+'/'+SEEDS.length);
  assert.deepEqual(new Set(runs.flatMap(r=>r.plans)),new Set(['pincer','spearhead','defense','swarm']));
  assert.deepEqual(new Set(runs.flatMap(r=>r.arrivals)),new Set(['echelon','simultaneous','flanking']));
  assert.deepEqual(new Set(runs.map(r=>r.tempo)),new Set(['ambush','escalation','siege','melee']));
  const shipCounts=runs.map(r=>r.ships),fighterCounts=runs.map(r=>r.fighters);
  assert.ok(Math.max(...shipCounts)-Math.min(...shipCounts)>=12,'varied ship counts');
  assert.ok(Math.max(...fighterCounts)-Math.min(...fighterCounts)>=80,'varied fighter counts');
  const firstShots=runs.map(r=>r.firstShot),finales=runs.map(r=>r.finale);
  assert.ok(Math.max(...firstShots)-Math.min(...firstShots)>=6,'varied first-shot timing');
  assert.ok(Math.max(...finales)-Math.min(...finales)>=12,'varied finale timing');

  // 3. Event-driven director timelines and pairwise highlight dissimilarity.
  const cutSignatures=new Set(runs.map(r=>r.cuts.map(t=>Math.round(t)).join(',')));
  assert.ok(cutSignatures.size>=SEEDS.length-2,'nearly every seed has a distinct director cut timeline');
  let maxSim=0,closest='';
  for(let i=0;i<runs.length;i++){
    for(let j=i+1;j<runs.length;j++){
      const s=similarity(runs[i],runs[j]);
      if(s>maxSim){maxSim=s;closest=runs[i].seed+' vs '+runs[j].seed;}
    }
  }
  assert.ok(maxSim<.78,'no two seeds should have near-identical highlights (max '+maxSim.toFixed(2)+' for '+closest+')');
});

test('varied scenarios remain strictly deterministic per seed',()=>{
  for(const seed of ['arcturus','vesper','orion','ceres','draco']){
    assert.deepEqual(profile(seed),profile(seed));
  }
});

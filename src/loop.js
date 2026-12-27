import {timeEnd} from './world.js';

export const MIN_LOOP_SPAN=.5;
export const DEFAULT_LOOP_SPAN=8;

// The last tenth strictly before the battle ends, matching shareable moments.
export function maxLoopEnd(end=timeEnd){
  return Math.max(0,(Math.ceil(end*10)-1)/10);
}

export function quantizeLoop(time,end=timeEnd){
  return Math.max(0,Math.min(maxLoopEnd(end),Math.round(time*10)/10));
}

export function formatLoopSec(time){
  return (Math.round(time*10)/10).toFixed(1).replace(/\.0$/,'');
}

// Order and clamp an A–B pair into [0, maxLoopEnd(end)] with at least MIN_LOOP_SPAN.
export function normalizeLoop(rawA,rawB,end=timeEnd){
  const maxEnd=maxLoopEnd(end);
  if(!(maxEnd>=MIN_LOOP_SPAN))return null;
  let a=quantizeLoop(Math.min(rawA,rawB),end);
  let b=quantizeLoop(Math.max(rawA,rawB),end);
  if(b-a<MIN_LOOP_SPAN-1e-9){
    b=Math.min(maxEnd,Math.round((a+MIN_LOOP_SPAN)*10)/10);
    a=Math.max(0,Math.round((b-MIN_LOOP_SPAN)*10)/10);
  }
  return {a,b};
}

// One-click loop suggestion centered on t (±span/2), keeping the full span at edges.
export function suggestLoop(t,end=timeEnd,span=DEFAULT_LOOP_SPAN){
  const maxEnd=maxLoopEnd(end);
  const length=Math.min(span,maxEnd);
  let a=t-length/2,b=t+length/2;
  if(a<0){a=0;b=length;}
  if(b>maxEnd){b=maxEnd;a=Math.max(0,maxEnd-length);}
  return normalizeLoop(a,b,end);
}

// Clamp an existing range against a battle's actual duration.
export function clampLoop(range,end=timeEnd){
  if(!range||range.a==null||range.b==null)return null;
  const maxEnd=maxLoopEnd(end);
  if(!(range.a>=0&&range.a<maxEnd&&range.b>range.a))return null;
  const b=Math.min(range.b,maxEnd);
  if(b-range.a<MIN_LOOP_SPAN-1e-9)return null;
  return {a:Math.round(range.a*10)/10,b:Math.round(b*10)/10};
}

const numRe=/^\d+(?:\.\d+)?$/;

// Parse ?a=...&b=... in seconds. Rejects malformed, inverted or too-short ranges.
export function readLoop(params,end=timeEnd){
  const rawA=params.get('a'),rawB=params.get('b');
  if(!numRe.test(rawA)||!numRe.test(rawB))return null;
  const a=+rawA,b=+rawB;
  const maxEnd=maxLoopEnd(end);
  if(!(a>=0&&a<maxEnd&&b>a&&b<timeEnd))return null;
  const clampedB=Math.min(b,maxEnd);
  if(clampedB-a<MIN_LOOP_SPAN-1e-9)return null;
  return {a:Math.round(a*10)/10,b:Math.round(clampedB*10)/10};
}

// Advance battle time with an active A–B loop. Never wraps while scrubbing.
export function stepLoop(nextT,range,scrubbing=false){
  if(scrubbing||!range||range.a==null||range.b==null)return {t:nextT,wrapped:false};
  if(nextT>=range.b)return {t:range.a,wrapped:true};
  return {t:nextT,wrapped:false};
}

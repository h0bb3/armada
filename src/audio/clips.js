// The ten mono cuts of Förmörkelse. Provenance and edits in tools/listen/SOURCES.md.
// Bundle them with the scene so the first gesture never waits on the network.
import aperture from './aperture.wav';
import collapse from './collapse.wav';
import pulse0 from './pulse0.wav';
import pulse1 from './pulse1.wav';
import pulse2 from './pulse2.wav';
import breach0 from './breach0.wav';
import breach1 from './breach1.wav';
import transit from './transit.wav';
import well from './well.wav';
import drift from './drift.wav';

export async function decodeClips(ctx){
  const files={aperture,collapse,pulse0,pulse1,pulse2,breach0,breach1,transit,well,drift};
  const clips={};
  await Promise.all(Object.entries(files).map(async ([name,bytes])=>{
    clips[name]=await ctx.decodeAudioData(bytes.slice().buffer);
  }));
  return clips;
}

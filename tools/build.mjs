import {build} from 'esbuild';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';

// The game has its own script at its own address. docs/wreckage/v0/ is the first
// version, frozen. The build leaves it alone.
mkdirSync('docs/wreckage', {recursive:true});
async function bundle(entry){
  const output=await build({entryPoints:[entry],bundle:true,minify:true,
    write:false,loader:{'.css':'text'},target:'es2022',format:'esm',legalComments:'inline'});
  return output.outputFiles[0].text;
}
const revision=code=>createHash('sha256').update(code).digest('hex').slice(0,12);
// Stamp the same simulation version into both bundles. Keep the URL hash
// tied to the exact bytes that are served, including the stamp.
const source=await bundle('src/planner.js');
const stamp=code=>code.replace('PLANNER_VERSION',revision(source));
const planner=stamp(source);
writeFileSync('docs/wreckage/planner.js',planner);
const code=stamp(await bundle('src/main.js')).replace('PLANNER_REVISION',revision(planner));
const rev=revision(code);
writeFileSync('docs/wreckage/armada.js',code);
writeFileSync('docs/wreckage/three-license.txt',readFileSync('node_modules/three/LICENSE'));
writeFileSync('docs/wreckage/index.html',readFileSync('src/index.html','utf8')
  .replace('/* STYLE */',readFileSync('src/style.css','utf8')).replace('REVISION',rev));
console.log(rev, Math.round(Buffer.byteLength(code)/1024)+' KiB', 'planner', revision(planner));

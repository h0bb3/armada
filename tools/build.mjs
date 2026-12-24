import {build} from 'esbuild';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';

mkdirSync('docs', {recursive:true});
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
writeFileSync('docs/planner.js',planner);
const code=stamp(await bundle('src/main.js')).replace('PLANNER_REVISION',revision(planner));
const rev=revision(code);
writeFileSync('docs/armada.js',code);
writeFileSync('docs/three-license.txt',readFileSync('node_modules/three/LICENSE'));
const page=readFileSync('src/index.html','utf8')
  .replace('/* STYLE */',readFileSync('src/style.css','utf8')).replace('REVISION',rev);
writeFileSync('docs/index.html',page);
// The game has an address of its own and shares the script. docs/wreckage/v0/
// is the first version, frozen. The build leaves it alone.
function swap(text,from,to){
  if(!text.includes(from))throw new Error('Not in src/index.html: '+from);
  return text.replace(from,to);
}
const title='The Wreckage Remembers',about='Watch a ship die, then turn back time to find out what killed it.';
let game=swap(page,'<html lang="en">','<html lang="en" data-case="1">');
game=swap(game,'<title>Armada</title>',`<title>${title}</title>
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">`);
game=swap(game,game.match(/<meta name="description"[^>]*>/)[0],`<meta name="description" content="${about}">`);
game=swap(game,'<span>ARMADA</span>',`<span>${title}</span>`);
game=swap(game,'"./armada.js?','"../armada.js?');
mkdirSync('docs/wreckage',{recursive:true});
writeFileSync('docs/wreckage/index.html',game);
writeFileSync('docs/.nojekyll','');
console.log(rev, Math.round(Buffer.byteLength(code)/1024)+' KiB', 'planner', revision(planner));

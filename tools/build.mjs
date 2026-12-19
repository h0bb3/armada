import {build} from 'esbuild';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';

mkdirSync('docs', {recursive:true});
const output = await build({ entryPoints:['src/main.js'], bundle:true, minify:true, loader:{'.wav':'binary'},
  write:false, target:'es2022', format:'esm', legalComments:'inline' });
const code = output.outputFiles[0].contents;
const rev = createHash('sha256').update(code).digest('hex').slice(0,12);
writeFileSync('docs/armada.js',code);
writeFileSync('docs/three-license.txt',readFileSync('node_modules/three/LICENSE'));
writeFileSync('docs/index.html',readFileSync('src/index.html','utf8')
  .replace('/* STYLE */',readFileSync('src/style.css','utf8')).replace('REVISION',rev));
writeFileSync('docs/.nojekyll','');
console.log(rev, Math.round(code.length/1024)+' KiB');

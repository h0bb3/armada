import {build} from 'esbuild';
import {readFileSync,writeFileSync,mkdirSync,rmSync,cpSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Armada Fleet only. This branch never touches the film or its build.
const out='docs/fleet';
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
const {outputFiles}=await build({entryPoints:{fleet:'src/fleet/game.js'},bundle:true,minify:true,splitting:true,outdir:out,
  write:false,target:'es2022',format:'esm',legalComments:'none',chunkNames:'[name]-[hash]'});
const revision=code=>createHash('sha256').update(code).digest('hex').slice(0,10);
let total=0;const names={};
for(const f of outputFiles){const name=f.path.split('/').pop();writeFileSync(`${out}/${name}`,f.contents);total+=f.contents.length;names[name]=revision(f.contents);}
if(existsSync('src/fleet/art'))cpSync('src/fleet/art',`${out}/art`,{recursive:true});
writeFileSync(`${out}/three-license.txt`,readFileSync('node_modules/three/LICENSE'));
writeFileSync(`${out}/index.html`,readFileSync('src/fleet/index.html','utf8')
  .replace('/* STYLE */',()=>readFileSync('src/fleet/fleet.css','utf8')).replace('REVISION',names['fleet.js']));
console.log(names,Math.round(total/1024)+' KiB');

import {build} from 'esbuild';
import {readFileSync,writeFileSync,mkdirSync,rmSync,cpSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Armada Fleet only. This branch never touches the film or its build.
const out='docs/fleet';
rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});
// The worker that builds the ships of the interface comes first, since the game needs its name.
const berth=(await build({entryPoints:{berth:'src/fleet/berth.js'},bundle:true,minify:true,outdir:out,write:false,target:'es2022',format:'esm',legalComments:'none',entryNames:'[name]-[hash]'})).outputFiles;
const {outputFiles}=await build({entryPoints:{fleet:'src/fleet/game.js'},bundle:true,minify:true,splitting:true,outdir:out,
  write:false,define:{BERTH:JSON.stringify('./'+berth[0].path.split('/').pop())},target:'es2022',format:'esm',legalComments:'none',chunkNames:'[name]-[hash]'});
const revision=code=>createHash('sha256').update(code).digest('hex').slice(0,10);
let total=0;const names={};
for(const f of [...berth,...outputFiles]){const name=f.path.split('/').pop();writeFileSync(`${out}/${name}`,f.contents);total+=f.contents.length;names[name]=revision(f.contents);}
for(const kind of ['art','music'])if(existsSync('src/fleet/'+kind))cpSync('src/fleet/'+kind,`${out}/${kind}`,{recursive:true});
writeFileSync(`${out}/three-license.txt`,readFileSync('node_modules/three/LICENSE'));
writeFileSync(`${out}/index.html`,readFileSync('src/fleet/index.html','utf8')
  .replace('/* STYLE */',()=>readFileSync('src/fleet/fleet.css','utf8')).replace('REVISION',names['fleet.js']));
// The installable app: what it is called, its icon and everything it keeps.
cpSync('src/fleet/icon',out,{recursive:true});cpSync('src/fleet/manifest.webmanifest',`${out}/manifest.webmanifest`);
const kept=readdirSync(out,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&!f.name.endsWith('.txt')&&f.name!=='index.html').map(f=>`${f.parentPath}/${f.name}`.slice(out.length+1)).sort();
const all=revision(['index.html',...kept].map(f=>revision(readFileSync(`${out}/${f}`))).join());
writeFileSync(`${out}/sw.js`,readFileSync('src/fleet/sw.js','utf8').replace('VERSION',all)
  .replace("'FILES'",()=>['./',...kept.map(f=>f==='fleet.js'?`fleet.js?v=${names[f]}`:f)].map(f=>`'${f}'`).join()));
console.log(names,Math.round(total/1024)+' KiB');

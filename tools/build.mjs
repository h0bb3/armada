import {build} from 'esbuild';
import {readFileSync,writeFileSync,mkdirSync,rmSync,cpSync,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';

// Armada Fleet only. This branch never touches the film or its build.
// The first version of the game stays as it was in docs/fleet/v1, with its own
// saved fleet. It is finished and never built again.
const out='docs/fleet',old='v1';
mkdirSync(out,{recursive:true});for(const f of readdirSync(out))if(f!==old)rmSync(`${out}/${f}`,{recursive:true,force:true});
// The workers come first, since the game needs their names: one builds the ships
// of the interface, one fights the battles behind the win chance, and one draws
// the title.
const berth=(await build({entryPoints:{berth:'src/fleet/berth.js',odds:'src/fleet/odds.js',curtain:'src/fleet/curtain.js'},bundle:true,minify:true,outdir:out,write:false,target:'es2022',format:'esm',legalComments:'none',entryNames:'[name]-[hash]'})).outputFiles;
const {outputFiles}=await build({entryPoints:{fleet:'src/fleet/game.js'},bundle:true,minify:true,splitting:true,outdir:out,
  write:false,define:Object.fromEntries(berth.map(f=>f.path.split('/').pop()).map(f=>[f.split('-')[0].toUpperCase(),JSON.stringify('./'+f)])),target:'es2022',format:'esm',legalComments:'none',chunkNames:'[name]-[hash]'});
const revision=code=>createHash('sha256').update(code).digest('hex').slice(0,10);
let total=0;const names={};
for(const f of [...berth,...outputFiles]){const name=f.path.split('/').pop();writeFileSync(`${out}/${name}`,f.contents);total+=f.contents.length;names[name]=revision(f.contents);}
for(const kind of ['art','music'])if(existsSync('src/fleet/'+kind))cpSync('src/fleet/'+kind,`${out}/${kind}`,{recursive:true});
writeFileSync(`${out}/three-license.txt`,readFileSync('node_modules/three/LICENSE'));
writeFileSync(`${out}/index.html`,readFileSync('src/fleet/index.html','utf8')
  .replace('/* STYLE */',()=>readFileSync('src/fleet/fleet.css','utf8')).replace('REVISION',names['fleet.js']));
// The installable app: what it is called, its icon and everything it keeps.
cpSync('src/fleet/icon',out,{recursive:true});cpSync('src/fleet/manifest.webmanifest',`${out}/manifest.webmanifest`);
const kept=readdirSync(out,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&!f.name.endsWith('.txt')&&f.name!=='index.html').map(f=>`${f.parentPath}/${f.name}`.slice(out.length+1)).filter(f=>!f.startsWith(old+'/')).sort();
const all=revision(['index.html',...kept].map(f=>revision(readFileSync(`${out}/${f}`))).join());
writeFileSync(`${out}/sw.js`,readFileSync('src/fleet/sw.js','utf8').replace('VERSION',all)
  .replace("'FILES'",()=>['./',...kept.map(f=>f==='fleet.js'?`fleet.js?v=${names[f]}`:f)].map(f=>`'${f}'`).join()));
console.log(names,Math.round(total/1024)+' KiB');

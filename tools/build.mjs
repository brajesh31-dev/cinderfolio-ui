import {cp, mkdir, rm, writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';

const source = new URL('../', import.meta.url);
const out = new URL('site/', source);
const sha = process.env.GITHUB_SHA ?? execFileSync('git', ['rev-parse','HEAD'], {cwd:source, encoding:'utf8'}).trim();
if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error('Expected a full source revision');
const leaves = ['lantern','shutter','storyboard','registration','matte-wipe'];
const files = [
  'index.html','gallery.css','cinderfolio-ui.js','LICENSE','llms.txt','llm.txt','docs','examples',
  'PHASES.md','README.md','CONTRIBUTING.md','SECURITY.md','CHANGELOG.md','NOTICE.md',
  'AUTHORS.md','MAINTAINERS.md','SUPPORT.md','CODE_OF_CONDUCT.md',
  'PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','QUICKSTART.md',
  ...leaves.flatMap(leaf => ['index.html',leaf+'.js','README.md','LICENSE'].map(name=>leaf+'/'+name)),
];
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for (const file of files) await cp(new URL(file,source),new URL(file,out),{recursive:true});
await writeFile(new URL('version.json',out),JSON.stringify({commit:sha})+'\n');
await writeFile(new URL('.nojekyll',out),'');
console.log(`Staged the Cinderfolio gallery and ${leaves.length} standalone routes at ${sha}`);

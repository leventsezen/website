import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
const htmlPath='dist/index.html';
let html=await readFile(htmlPath,'utf8');
for (const file of ['style.css','app.js']) {
 const hash=createHash('sha256').update(await readFile('dist/'+file)).digest('hex').slice(0,12);
 const pattern=new RegExp(file.replace('.', '\\.')+'(?:\\?v=[a-zA-Z0-9]+)?','g');
 html=html.replace(pattern,file+'?v='+hash);
}
await writeFile(htmlPath,html);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const assets={};
async function walk(dir) {
  for (const item of await readdir(dir,{withFileTypes:true})) {
    if (['server','.openai'].includes(item.name)) continue;
    const file=path.join(dir,item.name);
    if (item.isDirectory()) await walk(file);
    else if (mime[path.extname(file)]) assets['/'+path.relative('dist',file).split(path.sep).join('/')]={ type:mime[path.extname(file)], data:(await readFile(file)).toString('base64') };
  }
}
await walk('dist');
const clean=source=>source.replace(/^import .*;\n/gm,'');
const brief=clean(await readFile('dist/brief.mjs','utf8'));
const contact=clean(await readFile('dist/contact.mjs','utf8'));
const handler=clean(await readFile('server/contact-handler.mjs','utf8'));
const output=`${brief}\n${contact}\n${handler}\nconst assets=${JSON.stringify(assets)};\nexport default { async fetch(request,env) {\n const url=new URL(request.url);\n if(url.pathname.startsWith('/api/')) return new Response('Not found',{status:404});\n if(!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405});\n const pathname=url.pathname==='/'?'/index.html':url.pathname;\n const asset=assets[pathname];\n if(!asset) return new Response('Not found',{status:404});\n const body=request.method==='HEAD'?null:Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0));\n return new Response(body,{headers:{'Content-Type':asset.type,'Cache-Control':pathname==='/index.html'?'no-cache':'public, max-age=300','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}});\n} };\n`;
await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js',output);
console.log(`Worker built with ${Object.keys(assets).length} embedded assets (${output.length} bytes).`);

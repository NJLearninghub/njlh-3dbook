// TEMPORARY (removed before going live): screenshots of one lab's steps in headless Chromium, for a visual check.
import {createServer} from 'node:http';import {readFile,stat,mkdir} from 'node:fs/promises';import {join,extname,normalize} from 'node:path';import {chromium} from 'playwright';
const dump=async(path,name)=>{const b=(await readFile(path)).toString('base64');for(let i=0,k=0;i<b.length;i+=6000,k++)console.log(`IMG ${name} ${k} ${b.slice(i,i+6000)}`)};
const root=process.cwd(),slug=process.argv[2],out=join(root,'shots');await mkdir(out,{recursive:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
const server=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';const f=normalize(join(root,p));const s=await stat(f);if(!s.isFile())throw 0;res.writeHead(200,{'content-type':MIME[extname(f)]||'application/octet-stream'});res.end(await readFile(f))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const extra=[['look-I6',0,{I:6}],['exploded-mid',1,null,600],['radial-I-6',2,{I:-6}],['gap-zoom',3,{}],['along-I0',4,{I:0}],['along-I7',4,{I:7}],['uniform-I7',6,{I:7}],['susp-I1',7,{I:1}],['labels-off',0,'labels']];
for(const v of [{n:'laptop',w:1440,h:900},{n:'phone',w:390,h:844,m:true}]){
  const ctx=await browser.newContext({viewport:{width:v.w,height:v.h},isMobile:!!v.m,hasTouch:!!v.m,deviceScaleFactor:v.m?2:1});const page=await ctx.newPage();
  page.on('pageerror',e=>console.log('PAGEERROR',v.n,e.message));page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('CONSOLE',m.type(),m.text())});
  await page.goto(`${base}/chapters/${slug}/`,{waitUntil:'load'});await page.waitForFunction(()=>window.__lab?.ready,null,{timeout:60000});
  const n=await page.evaluate(()=>window.__lab.steps);
  for(let i=0;i<n;i++){await page.evaluate(i=>window.__lab.go(i),i);await page.waitForTimeout(3200);{const f=join(out,`${v.n}-step${i+1}.jpg`);await page.screenshot({path:f,type:'jpeg',quality:62});await dump(f,`${v.n}-step${i+1}`)}
    console.log(v.n,i+1,'fps',await page.evaluate(()=>window.__lab.fps))}
  if(v.n==='laptop')for(const [name,i,set,wait] of extra){await page.evaluate(i=>window.__lab.go(i),i);await page.waitForTimeout(2500);
    if(set==='labels')await page.evaluate(()=>document.getElementById('bLabels').click());else if(set)await page.evaluate(s=>{for(const[k,x] of Object.entries(s))window.__lab.param(k,x)},set);
    if(name==='exploded-mid'){await page.evaluate(()=>window.__lab.action('view'));await page.waitForTimeout(80);await page.evaluate(()=>window.__lab.action('view'))}
    await page.waitForTimeout(wait||2500);{const f=join(out,`${v.n}-${name}.jpg`);await page.screenshot({path:f,type:'jpeg',quality:62});await dump(f,`${v.n}-${name}`)}if(set==='labels')await page.evaluate(()=>document.getElementById('bLabels').click())}
  await ctx.close()}
await browser.close();server.close();

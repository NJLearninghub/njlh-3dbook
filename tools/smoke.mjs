// Opens every lab in a real (headless) Chromium before it goes live, and fails if any lab
// crashes, logs an error, or shows a broken value to students.
//
//   npm i --no-save playwright && npx playwright install chromium   (once)
//   node tools/smoke.mjs                 every lab, laptop and phone sizes
//   node tools/smoke.mjs ohms-law prism  only these labs
//   QUICK=1 node tools/smoke.mjs         laptop size only, no slider sweep
//
// For each lab it waits for the engine to start, walks every step, drags each visible slider to
// its ends, presses every console button, plays and pauses, then opens the recap and the quiz.
// After each move it reads the text on screen and on the 3D labels and flags:
//   - the page crashing (blank lab) or any console error
//   - NaN, Infinity, undefined, [object ...] or computer number format like 1.2e+2
//   - raw underscores like v_rms outside the maths (they should be subscripts)
//   - KaTeX formulas that failed to render
import {createServer} from 'node:http';
import {readFile,readdir,stat,writeFile,appendFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join,extname,normalize} from 'node:path';
import {chromium} from 'playwright';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const only=process.argv.slice(2),QUICK=!!process.env.QUICK,CONC=+(process.env.CONCURRENCY||3);

// ---- static server for the repo
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png'};
const server=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
  const f=normalize(join(root,p));if(!f.startsWith(root))throw 0;const s=await stat(f);if(!s.isFile())throw 0;
  res.writeHead(200,{'content-type':MIME[extname(f)]||'application/octet-stream'});res.end(await readFile(f))}catch{res.writeHead(404);res.end('not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;

// ---- which labs: every live catalog entry under chapters/, plus any chapter folder not yet listed
const cat=JSON.parse(await readFile(join(root,'catalog.json'),'utf8'));const slugs=new Set();
for(const c of cat.chapters)if(c.status==='live'&&c.path?.startsWith('chapters/'))slugs.add(c.path.split('/')[1]);
for(const d of await readdir(join(root,'chapters')))if(!d.startsWith('_')&&existsSync(join(root,'chapters',d,'index.html')))slugs.add(d);
for(const s of slugs)if(!existsSync(join(root,'chapters',s,'index.html')))console.log(`catalog lists chapters/${s}/ but it has no index.html`);
const labs=[...slugs].filter(s=>!only.length||only.includes(s)).sort();

const VIEWS=[{name:'laptop',width:1440,height:900,full:true},...(QUICK?[]:[{name:'phone',width:390,height:844,full:false,mobile:true}])];
const issues=[];const add=(slug,view,where,kind,detail)=>issues.push({slug,view,where,kind,detail:String(detail).replace(/\s+/g,' ').trim().slice(0,160)});

// Runs inside the page: every bad thing visible right now.
function scanPage(){
  const out=[],BAD=/\bNaN\b|\bInfinity\b|\bundefined\b|\[object \w+\]|\d\.?\d*e[+-]\d+/,US=/[A-Za-z0-9)\]⟩²³ρθωλμ]_[A-Za-z0-9{]/;
  const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.hidden)return false;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return false}return true};
  const walk=(rootEl,where)=>{if(!rootEl||!vis(rootEl))return;const tw=document.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT);let n;
    while((n=tw.nextNode())){const p=n.parentElement;if(!p||p.closest('.katex,script,style,svg'))continue;if(!vis(p))continue;const t=n.nodeValue;if(!t.trim())continue;
      const m=t.match(BAD);if(m)out.push([where,'bad value',`"${m[0]}" in: ${t.trim()}`]);if(US.test(t))out.push([where,'raw underscore',t.trim()])}};
  walk(document.getElementById('ui'),'card');walk(document.getElementById('graph'),'graph');walk(document.getElementById('peek'),'inspect card');
  const q=document.getElementById('quiz');if(q?.classList.contains('show'))walk(q,'recap/quiz');
  document.querySelectorAll('.katex-error').forEach(e=>{if(vis(e))out.push(['card','formula error',e.getAttribute('title')||e.textContent])});
  for(const t of window.__lab?.labels?.()||[]){const m=String(t).match(BAD);if(m)out.push(['3D label','bad value',`"${m[0]}" in: ${t}`])}
  return out}

async function settle(page,ms){await page.evaluate(ms=>new Promise(r=>{let n=0;const f=()=>{if(++n>=3)setTimeout(r,ms);else requestAnimationFrame(f)};requestAnimationFrame(f)}),ms)}

async function runLab(browser,slug,view){
  const ctx=await browser.newContext({viewport:{width:view.width,height:view.height},isMobile:!!view.mobile,hasTouch:!!view.mobile,deviceScaleFactor:1});
  const page=await ctx.newPage();let where='loading';const seen=new Set();
  const once=(kind,detail)=>{const k=kind+detail;if(seen.has(k))return;seen.add(k);add(slug,view.name,where,kind,detail)};
  page.on('pageerror',e=>once('crash',e.message));
  page.on('console',m=>{if(m.type()!=='error')return;const url=m.location()?.url||'';if(/Failed to load resource/.test(m.text())&&!url.startsWith(base))return;once('console error',m.text())});
  page.on('response',r=>{const u=r.url();if(u.startsWith(base)&&r.status()>=400&&!u.endsWith('favicon.ico'))once('missing file',`${r.status()} ${u.slice(base.length)}`)});
  const scan=async()=>{for(const [w,k,d] of await page.evaluate(scanPage))once(k,`${w}: ${d}`)};
  try{
    await page.goto(`${base}/chapters/${slug}/`,{waitUntil:'load',timeout:60000});
    try{await page.waitForFunction(()=>window.__lab?.ready,null,{timeout:45000})}catch{once('crash','the lab never finished starting (blank page)');return}
    await page.waitForFunction(()=>!!window.renderMathInElement,null,{timeout:15000}).catch(()=>{});
    const n=await page.evaluate(()=>window.__lab.steps);
    for(let i=0;i<n;i++){where=`step ${i+1}`;
      await page.evaluate(i=>{window.__lab.go(i);window.__lab.lab.ui.showStep(i)},i);await settle(page,120);await scan();
      if(!view.full)continue;
      // drag each visible slider to both ends, then put it back
      const sliders=await page.evaluate(()=>[...document.querySelectorAll('#console input[type=range]')].filter(e=>!e.closest('[hidden]')).map(e=>e.dataset.k));
      for(const k of sliders){for(const end of['min','max','orig']){
        await page.evaluate(([k,end])=>{const e=document.querySelector(`#console input[data-k="${k}"]`);if(!e)return;if(end==='orig'){e.value=e.dataset.orig;delete e.dataset.orig}else{if(e.dataset.orig==null)e.dataset.orig=e.value;e.value=e.getAttribute(end)}e.dispatchEvent(new Event('input',{bubbles:true}))},[k,end]);
        if(end!=='orig'){where=`step ${i+1}, ${k} at ${end}`;await settle(page,60);await scan()}}}
      where=`step ${i+1}`;
      // press every visible console button once
      const buttons=await page.evaluate(()=>[...document.querySelectorAll('#console [data-b]')].filter(b=>!b.hidden&&!b.closest('[hidden]')).map(b=>b.dataset.b));
      for(const b of buttons){where=`step ${i+1}, button ${b}`;await page.evaluate(b=>document.querySelector(`#console [data-b="${b}"]`)?.click(),b);await settle(page,150);await scan()}
      where=`step ${i+1}, playing`;
      await page.evaluate(()=>window.__lab.play());await settle(page,400);await scan();
      await page.evaluate(()=>window.__lab.play());await settle(page,60);
      await page.evaluate(()=>document.getElementById('bLabels')?.click());await settle(page,30);await page.evaluate(()=>document.getElementById('bLabels')?.click())}
    where='recap';await page.evaluate(()=>window.__lab.lab.ui.openRecap());await settle(page,60);await scan();
    where='quiz';await page.evaluate(()=>window.__lab.lab.content.quiz?.length&&window.__lab.lab.ui.openQuiz());await settle(page,60);await scan();
  }catch(e){once('test error',e.message)}
  finally{await ctx.close()}}

const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const jobs=[];for(const s of labs)for(const v of VIEWS)jobs.push([s,v]);let next=0,done=0;
const t0=Date.now();
await Promise.all(Array.from({length:Math.min(CONC,jobs.length)},async()=>{while(next<jobs.length){const [s,v]=jobs[next++];const before=issues.length;await runLab(browser,s,v);done++;
  console.log(`${issues.length>before?'✗':'✓'} ${s} (${v.name})${issues.length>before?`  ${issues.length-before} problem(s)`:''}   [${done}/${jobs.length}]`)}}));
await browser.close();server.close();

// ---- report
const bySlug={};for(const i of issues)(bySlug[i.slug]??=[]).push(i);
let md=`## Lab check: ${labs.length} labs, ${VIEWS.map(v=>v.name).join(' + ')}, ${Math.round((Date.now()-t0)/1000)} s\n\n`;
if(!issues.length)md+=`All ${labs.length} labs opened, every step, slider and button ran with no errors and no broken values.\n`;
else{md+=`**${issues.length} problem(s) in ${Object.keys(bySlug).length} lab(s).**\n\n| Lab | Size | Where | Problem | Detail |\n|---|---|---|---|---|\n`;
  for(const [s,list] of Object.entries(bySlug))for(const i of list)md+=`| ${s} | ${i.view} | ${i.where} | ${i.kind} | ${i.detail.replace(/\|/g,'\\|')} |\n`}
console.log('\n'+md);
await writeFile(join(root,'tools','smoke-report.json'),JSON.stringify({labs:labs.length,issues},null,1)).catch(()=>{});
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,md);
process.exit(issues.length?1:0);

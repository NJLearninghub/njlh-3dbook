// Opens every lab in a real (headless) Chromium before it goes live, and fails if any lab
// crashes, logs an error, or shows a broken value to students.
//
//   npm i --no-save playwright && npx playwright install chromium   (once)
//   node tools/smoke.mjs                 every lab, laptop and phone sizes
//   node tools/smoke.mjs ohms-law prism  only these labs
//   QUICK=1 node tools/smoke.mjs         laptop size only, no slider sweep
//
// For each lab it waits for the engine to start, walks every step, drags each visible slider to
// its ends, presses every console button and Reset, plays and pauses, then opens the recap and the quiz.
// After each move it reads the text on screen and on the 3D labels and flags:
//   - the page crashing (blank lab) or any console error
//   - NaN, Infinity, undefined, [object ...] or computer number format like 1.2e+2
//   - raw underscores like v_rms outside the maths (they should be subscripts)
//   - KaTeX formulas that failed to render
//   - controls that are not on screen (laptop) or not shown by the Controls tab (phone)
import {createServer} from 'node:http';
import {readFile,readdir,stat,writeFile,appendFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join,extname,normalize} from 'node:path';
import {chromium} from 'playwright';

const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const only=process.argv.slice(2),QUICK=!!process.env.QUICK,CONC=+(process.env.CONCURRENCY||3);
// SHARD=k/n runs every n-th lab starting at k (the workflow splits the labs over parallel jobs)
const [SK,SN]=(process.env.SHARD||'0/1').split('/').map(Number);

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
const labs=[...slugs].filter(s=>!only.length||only.includes(s)).sort().filter((s,i)=>i%SN===SK);

const VIEWS=[{name:'laptop',width:1440,height:900,full:true},...(QUICK?[]:[{name:'phone',width:390,height:844,full:false,mobile:true}])];
const issues=[];const add=(slug,view,where,kind,detail)=>{const i={slug,view,where,kind,detail:String(detail).replace(/\s+/g,' ').trim().slice(0,160)};issues.push(i);
  console.log(`    · ${slug} (${view}) ${where}: ${kind}: ${i.detail}`)};

// Runs inside the page: every bad thing visible right now.
function scanPage(){
  const out=[],BAD=/\bNaN\b|\bInfinity\b|\bundefined\b|\[object \w+\]|\d\.?\d*e[+-]\d+/,US=/[A-Za-z0-9)\]⟩²³ρθωλμ]_[A-Za-z0-9{]/;
  const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.hidden)return false;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return false}return true};
  const walk=(rootEl,where)=>{if(!rootEl||!vis(rootEl))return;const tw=document.createTreeWalker(rootEl,NodeFilter.SHOW_TEXT);let n;
    while((n=tw.nextNode())){const p=n.parentElement;if(!p||p.closest('.katex,script,style,svg'))continue;if(!vis(p))continue;const t=n.nodeValue;if(!t.trim())continue;
      const m=t.match(BAD);if(m)out.push([where,'bad value',`"${m[0]}" in: ${t.trim()}`]);if(US.test(t))out.push([where,'raw underscore',t.trim()])}};
  const NAME={ui:'card',graph:'graph',peek:'inspect card',quiz:'recap/quiz',menu:'steps menu',fig:'caption'};
  for(const el of document.body.children)if(el.id!=='c')walk(el,NAME[el.id]||el.id||el.className||'page');
  document.querySelectorAll('.katex-error').forEach(e=>{if(vis(e))out.push(['card','formula error',e.getAttribute('title')||e.textContent])});
  for(const t of window.__lab?.labels?.()||[]){const m=String(t).match(BAD);if(m)out.push(['3D label','bad value',`"${m[0]}" in: ${t}`])}
  return out}

async function settle(page,ms){await page.evaluate(ms=>new Promise(r=>{let n=0;const f=()=>{if(++n>=2)setTimeout(r,ms);else requestAnimationFrame(f)};requestAnimationFrame(f)}),ms)}

async function runLab(browser,slug,view){
  const ctx=await browser.newContext({viewport:{width:view.width,height:view.height},isMobile:!!view.mobile,hasTouch:!!view.mobile,deviceScaleFactor:1});
  const page=await ctx.newPage();let where='loading';const seen=new Set(),swept=new Set(),pressed=new Set();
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
      if(!view.full){// phones: the Controls tab must show the controls
        where=`step ${i+1}, Controls tab`;const shown=await page.evaluate(()=>{const t=document.querySelector('#tabs [data-tab="ctl"]');if(!t)return true;t.click();const c=document.getElementById('console'),r=c.getBoundingClientRect();return getComputedStyle(c).display!=='none'&&r.height>20&&r.top<innerHeight});
        if(!shown)once('layout','phone: the Controls tab does not show the controls');await settle(page,30);await scan();
        await page.evaluate(()=>document.querySelector('#tabs [data-tab="step"]')?.click());continue}
      // laptops: the controls stay on screen without scrolling the card
      const off=await page.evaluate(()=>{const c=document.getElementById('console'),s=c&&[...c.querySelectorAll('.row:not([hidden]) input,[data-b]')].find(e=>e.offsetParent);if(!s)return '';const r=s.getBoundingClientRect(),cr=c.getBoundingClientRect();return r.top>=cr.top-1&&r.bottom<=Math.min(cr.bottom,innerHeight)+1?'':`first control at y=${Math.round(r.top)}, card shows ${Math.round(cr.top)}–${Math.round(Math.min(cr.bottom,innerHeight))}`});
      if(off)once('layout',`laptop: the controls are not on screen (${off})`);
      // drag each visible slider to both ends, then put it back
      // (each slider and button once per lab, at the first step that shows it, to keep the run short)
      const sliders=(await page.evaluate(()=>[...document.querySelectorAll('#console input[type=range]')].filter(e=>e.offsetParent).map(e=>e.dataset.k))).filter(k=>!swept.has(k));sliders.forEach(k=>swept.add(k));
      for(const k of sliders){for(const end of['min','max','orig']){
        await page.evaluate(([k,end])=>{const e=document.querySelector(`#console input[data-k="${k}"]`);if(!e)return;if(end==='orig'){e.value=e.dataset.orig;delete e.dataset.orig}else{if(e.dataset.orig==null)e.dataset.orig=e.value;e.value=e.getAttribute(end)}e.dispatchEvent(new Event('input',{bubbles:true}))},[k,end]);
        if(end!=='orig'){where=`step ${i+1}, ${k} at ${end}`;await settle(page,60);await scan()}}}
      where=`step ${i+1}`;
      // press every visible console button once
      const buttons=(await page.evaluate(()=>[...document.querySelectorAll('#console [data-b]')].filter(b=>b.offsetParent).map(b=>b.dataset.b))).filter(b=>!pressed.has(b));buttons.forEach(b=>pressed.add(b));
      for(const b of buttons){where=`step ${i+1}, button ${b}`;await page.evaluate(b=>document.querySelector(`#console [data-b="${b}"]`)?.click(),b);await settle(page,150);await scan()}
      where=`step ${i+1}, Reset`;await page.evaluate(()=>document.getElementById('bReset')?.click());await settle(page,120);await scan();
      where=`step ${i+1}, playing`;
      await page.evaluate(()=>window.__lab.play());await settle(page,250);await scan();
      await page.evaluate(()=>window.__lab.play());await settle(page,60);
      await page.evaluate(()=>document.getElementById('bLabels')?.click());await settle(page,30);await page.evaluate(()=>document.getElementById('bLabels')?.click())}
    where='recap';await page.evaluate(()=>window.__lab.lab.ui.openRecap());await settle(page,60);await scan();
    where='quiz';await page.evaluate(()=>window.__lab.lab.content.quiz?.length&&window.__lab.lab.ui.openQuiz());await settle(page,60);await scan();
    // wrong-answer pop-ups (engine/feedback.js): every wrong option of every prediction and quick-check question opens its own card,
    // the card fits on the screen, has no broken values, and closes again (Got it, “Why not that one?”, Escape)
    const fbList=await page.evaluate(()=>{const c=window.__lab.lab.content,L=[];
      c.steps.forEach((s,i)=>{const P=s.predict;if(!Array.isArray(P?.wrong))return;const multi=Array.isArray(P.answer);
        P.options.forEach((_,j)=>{if(multi?!P.answer.includes(j):j!==P.answer)L.push({kind:multi?'multi':'pred',i,j})})});
      (c.quiz||[]).forEach((q,i)=>{if(Array.isArray(q.wrong))q.options.forEach((_,j)=>{if(j!==q.answer)L.push({kind:'quiz',i,j})})});return L});
    for(const t of fbList){where=`${t.kind==='quiz'?'quiz '+(t.i+1):'step '+(t.i+1)} wrong option ${t.j+1}`;
      const res=await page.evaluate(({kind,i,j})=>{const lab=window.__lab.lab,c=lab.content,Q=document.querySelector.bind(document);
        const norm=s=>String(s).replace(/<[^>]*>|\$|_|\{|\}|\\[a-z]+|\s/g,'');
        const shown=()=>{const f=Q('#fb');return!!f&&f.classList.contains('show')};
        if(kind==='quiz'){lab.ui.openQuiz();Q(`.qq[data-q="${i}"] [data-o="${j}"]`).click()}
        else{const K='njlh3d:progress:v1',o=JSON.parse(localStorage.getItem(K)||'{}');if(o[c.slug]?.pred)delete o[c.slug].pred[i];localStorage.setItem(K,JSON.stringify(o));
          lab.ui.closeModal();window.__lab.go(i);lab.ui.showStep(i);
          if(kind==='pred')Q(`#stepBody [data-p="${j}"]`).click();else{Q(`#stepBody [data-m="${j}"]`).click();Q('#stepBody [data-check]').click()}}
        const item=kind==='quiz'?c.quiz[i]:c.steps[i].predict,e=item.wrong[j];
        if(!shown())return{err:'picking it did not open the pop-up'};
        if(!norm(Q('#fb').textContent).includes(norm(e.idea).slice(0,24)))return{err:'the pop-up does not show this option’s feedback'};
        const r=Q('#fb .box').getBoundingClientRect(),ok=Q('#fbOk').getBoundingClientRect();
        if(r.top<-1||r.bottom>innerHeight+1||r.left<-1||r.right>innerWidth+1)return{err:`the pop-up does not fit the screen (${Math.round(r.top)}–${Math.round(r.bottom)} of ${innerHeight})`};
        if(!ok.height)return{err:'the pop-up has no Got it button'};
        return{ok:true}},t);
      if(res.err){once('wrong-answer pop-up',res.err);continue}
      await settle(page,30);await scan();
      const after=await page.evaluate(({kind,i})=>{const Q=document.querySelector.bind(document),shown=()=>Q('#fb').classList.contains('show');
        Q('#fbOk').click();if(shown())return'Got it did not close the pop-up';
        if(kind==='quiz'&&!Q('#quiz').classList.contains('show'))return'closing the pop-up also closed the quick check';
        const w=kind==='quiz'?Q(`.qq[data-q="${i}"] [data-whynot]`):Q('#stepBody [data-why]');if(!w)return'no “Why not that one?” link after a wrong pick';
        w.click();if(!shown())return'“Why not that one?” did not reopen the pop-up';
        document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));if(shown())return'Escape did not close the pop-up';
        if(kind==='quiz'&&!Q('#quiz').classList.contains('show'))return'Escape closed the quick check as well as the pop-up';return''},t);
      if(after)once('wrong-answer pop-up',after)}
    if(fbList.length){await page.evaluate(()=>{window.__lab.lab.ui.closeModal();localStorage.clear()});console.log(`    ${slug} (${view.name}): tried ${fbList.length} wrong-answer pop-ups`)}
  }catch(e){once('test error',e.message)}
  finally{await ctx.close()}}

const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const jobs=[];for(const s of labs)for(const v of VIEWS)jobs.push([s,v]);let next=0,done=0;
const save=()=>writeFile(join(root,'tools','smoke-report.json'),JSON.stringify({labs:labs.length,shard:`${SK}/${SN}`,done,issues},null,1)).catch(()=>{});
const t0=Date.now();
await Promise.all(Array.from({length:Math.min(CONC,jobs.length)},async()=>{while(next<jobs.length){const [s,v]=jobs[next++];const before=issues.length;await runLab(browser,s,v);done++;
  console.log(`${issues.length>before?'✗':'✓'} ${s} (${v.name})${issues.length>before?`  ${issues.length-before} problem(s)`:''}   [${done}/${jobs.length}]`);await save()}}));
await browser.close();server.close();

// ---- report
const bySlug={};for(const i of issues)(bySlug[i.slug]??=[]).push(i);
let md=`## Lab check${SN>1?` (part ${SK+1} of ${SN})`:''}: ${labs.length} labs, ${VIEWS.map(v=>v.name).join(' + ')}, ${Math.round((Date.now()-t0)/1000)} s\n\n`;
if(!issues.length)md+=`All ${labs.length} labs opened, every step, slider and button ran with no errors and no broken values.\n`;
else{md+=`**${issues.length} problem(s) in ${Object.keys(bySlug).length} lab(s).**\n\n| Lab | Size | Where | Problem | Detail |\n|---|---|---|---|---|\n`;
  for(const [s,list] of Object.entries(bySlug))for(const i of list)md+=`| ${s} | ${i.view} | ${i.where} | ${i.kind} | ${i.detail.replace(/\|/g,'\\|')} |\n`}
console.log('\n'+md);
await save();
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,md);
process.exit(issues.length?1:0);

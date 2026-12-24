// Runs every chapters/*/checks.js and prints a pass/fail table. Usage: node tools/check.mjs [slug]
import {readdirSync,existsSync} from 'node:fs';import {fileURLToPath,pathToFileURL} from 'node:url';import {dirname,join} from 'node:path';
const FB=await import(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)),'..','engine','feedback.js')).href);
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),only=process.argv[2];let pass=0,fail=0;
for(const slug of readdirSync(join(root,'chapters')).sort()){if(slug.startsWith('_')||only&&slug!==only)continue;const f=join(root,'chapters',slug,'checks.js');
  if(!existsSync(f)){console.log(`\n${slug}: no checks.js  ⚠`);continue}
  const {default:C}=await import(pathToFileURL(f).href);console.log(`\n${slug}`);
  for(const c of C){let got,ok,err='';try{got=c.got();const d=c.abs?Math.abs(got-c.want):Math.abs(got-c.want)/Math.max(Math.abs(c.want),1e-300);ok=isFinite(got)&&d<=c.tol}catch(e){ok=false;err=e.message}
    ok?pass++:fail++;console.log(`  ${ok?'✓':'✗'} ${c.name}  got ${typeof got==='number'?+got.toPrecision(6):got} want ${c.want}${err?' ERROR '+err:''}`)}
  // wrong-answer pop-ups (engine/feedback.js): once a lab has any, every wrong option in every predict and quiz item needs one
  const cf=join(root,'chapters',slug,'content.js');if(existsSync(cf)){const {default:content}=await import(pathToFileURL(cf).href);
    if(FB.usesFeedback(content)){const probs=FB.checkFeedback(content);probs.length?fail++:pass++;
      console.log(`  ${probs.length?'✗':'✓'} wrong-answer feedback: ${FB.countFeedback(content)} wrong options covered`);for(const p of probs)console.log(`      ✗ ${p}`)}}}
console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);

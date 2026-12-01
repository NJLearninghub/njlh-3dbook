// Physics/maths checks for this lab (pure: imports model.js only). Run: node tools/check.mjs <slug>  ·  or open tools/check.html.
// Every lab ships at least: one NCERT worked example reproduced, two limiting cases, one conservation/consistency law.
// {name, got:()=>number, want:number, tol: relative tolerance (or absolute with abs:true), src?: where the number comes from}
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'position at t = 0 is zero',got:()=>M.position(P({a:2}),0),want:0,tol:1e-12,abs:true},
  {name:'amplitude is a',got:()=>M.position(P({a:2}),Math.PI/2),want:2,tol:1e-12},
];

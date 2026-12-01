import * as M from './model.js';
export default [
  {name:'1% prevalence, 90% sensitivity, 9% false + → 9.2%',got:()=>M.bayes(.01,.9,.09).post,want:.0917,tol:2e-3},
  {name:'perfect test (no false +) → posterior 1',got:()=>M.bayes(.01,.9,0).post,want:1,tol:1e-12},
  {name:'bags: posteriors sum to 1',got:()=>M.urnPost().post.reduce((a,b)=>a+b,0),want:1,tol:1e-12},
  {name:'bags: P(R) = ½·⅖ + ⅓·⅗ + ⅙·1',got:()=>M.urnPost().pR,want:.2+.2+1/6,tol:1e-12},
];

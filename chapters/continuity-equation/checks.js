import * as M from './model.js';
export default [
  {name:'spray pump: v₂ ≈ 0.64 m/s',got:()=>M.SPRAY.v2,want:0.6366,tol:1e-3,src:'NCERT XI Ch 9 exercise (spray pump)'},
  {name:'A₁v₁ = A₂v₂ (r 2 cm → 1 cm: v × 4)',got:()=>M.flow({r1:2,r2:1,v1:.5}).v2,want:2,tol:1e-12},
];

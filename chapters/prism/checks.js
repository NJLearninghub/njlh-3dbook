import * as M from './model.js';
export default [
  {name:'NCERT exercise: A = 60°, Dm = 40° → n = 1.532',got:()=>M.nFromDm(60,40),want:1.532,tol:2e-4},
  {name:'… the same prism in water (n = 1.33): Dm ≈ 10° (10.3° unrounded)',got:()=>M.dmin(60,M.nFromDm(60,40)/1.33),want:10.33,tol:.005},
  {name:'equilateral prism, n = 1.5 → Dm = 37.18°',got:()=>M.dmin(60,1.5),want:37.18,tol:1e-4},
  {name:'at minimum deviation r₁ = r₂ = A/2 and i = e',got:()=>{const i=M.iAtMin(60,1.5),t=M.trace(60,1.5,i);return Math.abs(t.r1-30)+Math.abs(t.e-i)},want:0,tol:1e-9,abs:true},
  {name:'the minimum of δ(i) found by scanning is Dm',got:()=>{let best=1e9;for(let i=30;i<=90;i+=.001){const t=M.trace(60,1.5,i);if(t.delta!=null)best=Math.min(best,t.delta)}return best},want:M.dmin(60,1.5),tol:1e-6},
  {name:'r₁ + r₂ = A at every i',got:()=>{const t=M.trace(50,1.6,40);return t.r1+t.r2},want:50,tol:1e-12},
  {name:'δ = i + e − A (and the ray reversed gives the same δ)',got:()=>{const t=M.trace(60,1.5,40),b=M.trace(60,1.5,t.e);return b.delta-t.delta},want:0,tol:1e-9,abs:true},
  {name:'thin prism: A = 4°, n = 1.5 → δ ≈ (n − 1)A = 2°',got:()=>M.dmin(4,1.5),want:2,tol:.002},
  {name:'limiting case: n = 1 → no deviation',got:()=>M.trace(60,1,40).delta,want:0,tol:1e-9,abs:true},
  {name:'limiting case: at grazing emergence n sin r₂ = 1 (i at its smallest)',got:()=>{const im=M.iMin(60,1.5),t=M.trace(60,1.5,im+1e-7);return t.e},want:90,tol:1e-3},
  {name:'no emergence for A ≥ 2ic (A = 85°, n = 1.5)',got:()=>M.dmin(85,1.5)===null?1:0,want:1,tol:0},
  {name:'typical crown glass: n = 1.515 (red, 656.3 nm) and 1.533 (violet, 396.9 nm)',got:()=>Math.abs(M.nCrown(656.3)-1.515)+Math.abs(M.nCrown(396.9)-1.533),want:0,tol:1e-5,abs:true},
  {name:'dispersion: violet is deviated more than red',got:()=>M.dmin(60,M.nCrown(400))-M.dmin(60,M.nCrown(680)),want:1.5,tol:.5}];

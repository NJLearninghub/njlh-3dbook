import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const sq=P({n:4,a:10,q1:1,q2:-1,q3:1,q4:-1}),tri=P({n:3,a:10,q1:2,q2:2,q3:2});
const sum=a=>a.reduce((s,x)=>s+x,0);
export default [
  {name:'first charge comes in for free',got:()=>M.works(tri)[0],want:0,tol:0,abs:true},
  {name:'pair 3 μC and 2 μC, 10 cm apart → 0.539 J',got:()=>M.U(P({n:2,a:10,q1:3,q2:2})),want:M.K*6e-12/.1,tol:1e-12},
  {name:'pair: 9 × 10⁹ × 6 × 10⁻¹² / 0.1 ≈ 0.54 J',got:()=>M.U(P({n:2,a:10,q1:3,q2:2})),want:.54,tol:.005},
  {name:'NCERT example: 7 μC and −2 μC, 18 cm apart → −0.7 J',got:()=>M.U(P({n:2,a:18,q1:7,q2:-2})),want:-.7,tol:.003},
  {name:'equilateral, equal charges: third charge needs twice the work of the second',got:()=>M.works(tri)[2]/M.works(tri)[1],want:2,tol:1e-12},
  {name:'triangle of three 2 μC charges, side 10 cm → 1.08 J',got:()=>M.U(tri),want:3*M.K*4e-12/.1,tol:1e-12},
  {name:'sum of the works = U (first order)',got:()=>sum(M.works(tri)),want:M.U(tri),tol:1e-12},
  {name:'order does not matter: reverse order gives the same total',got:()=>sum(M.works({...sq,rev:true}))/sum(M.works(sq)),want:1,tol:1e-12},
  {name:'NCERT square q, −q, q, −q: U = −(4 − √2) kq²/a',got:()=>M.U(sq),want:-(4-Math.SQRT2)*M.K*1e-12/.1,tol:1e-12},
  {name:'square corners: diagonal = a√2',got:()=>{const c=M.corners(sq);return Math.hypot(c[0][0]-c[2][0],c[0][1]-c[2][1])},want:10*Math.SQRT2,tol:1e-12},
  {name:'triangle corners: all sides = a',got:()=>{const c=M.corners(tri);return[[0,1],[1,2],[2,0]].map(([i,j])=>Math.hypot(c[i][0]-c[j][0],c[i][1]-c[j][1])).reduce((m,x)=>Math.max(m,Math.abs(x-10)),0)},want:0,tol:1e-12,abs:true},
  {name:'shielding: field inside the hollow conductor is zero',got:()=>Math.hypot(...M.Eshield(P({}),.5,.3)),want:0,tol:0,abs:true},
  {name:'no conductor: the field inside is the outside field',got:()=>M.Eshield(P({cond:false}),.5,.3)[0],want:1e4,tol:1e-12},
  {name:'far from the tube the field is E₀ again',got:()=>M.Eshield(P({}),60,0)[0],want:1e4,tol:1e-3},
  {name:'field lines meet the surface at right angles (no tangential E at 30°)',got:()=>{const t=Math.PI/6,[ex,ey]=M.Eshield(P({}),Math.cos(t)*1.000001,Math.sin(t)*1.000001);return(-ex*Math.sin(t)+ey*Math.cos(t))/1e4},want:0,tol:1e-5,abs:true},
  {name:'just outside, facing the field: E = 2E₀',got:()=>M.Eshield(P({}),1.000001,0)[0],want:2e4,tol:1e-5},
  {name:'largest induced σ = ε₀ × 2E₀',got:()=>M.sigmaMax(P({})),want:2*8.854e-12*1e4,tol:1e-12},
];

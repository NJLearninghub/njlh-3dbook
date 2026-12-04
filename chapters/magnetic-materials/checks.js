// Checks: NCERT example, limiting cases, and the boundary conditions that make the sphere solution right.
import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const s=M.sphereB;
export default [
  {name:'NCERT example: solenoid n = 1000 per m, I = 2 A → H = 2 × 10³ A/m',got:()=>M.H(P()),want:2000,tol:1e-9},
  {name:'NCERT example: core μr = 400 → B = μ0 μr n I = 1.005 T (NCERT rounds to 1.0 T)',got:()=>M.B(P()),want:1.0053,tol:1e-3},
  {name:'NCERT example: M = (μr − 1)H = 7.98 × 10⁵ A/m (NCERT ≈ 8 × 10⁵ A/m)',got:()=>M.M(P()),want:7.98e5,tol:1e-6},
  {name:'NCERT example: magnetising current Im = (μr − 1) I = 798 A exactly (NCERT prints 794 A, from B rounded to 1.0 T)',got:()=>M.Im(P()),want:798,tol:1e-9},
  {name:'NCERT route with B rounded to 1.0 T: Im = B/(μ0 n) − I ≈ 794 A',got:()=>1/(M.MU0*1000)-2,want:794,tol:1e-3},
  {name:'B = μ0 n (I + Im): the magnetising current reproduces B',got:()=>{const p=P();return M.MU0*p.n*(p.I+M.Im(p))/M.B(p)},want:1,tol:1e-12},
  {name:'no core (μr = 1): M = 0 and B = μ0 n I = 2.51 × 10⁻³ T',got:()=>M.B(P({core:false})),want:2.513e-3,tol:1e-3},
  {name:'bismuth: μr = 1 + χ = 0.9999834',got:()=>1+M.MATS[1].chi,want:.9999834,tol:1e-9},
  {name:'superconductor (χ = −1): B inside = 0',got:()=>s(0,0,0,1,0)[0],want:0,tol:1e-12},
  {name:'limit μr → ∞: B inside a sphere → 3 B0',got:()=>M.insideRatio(1e9),want:3,tol:1e-6},
  {name:'limit μr = 1: no change anywhere (B = B0 at r = 1.3a)',got:()=>s(.9,.9,.3,1,1)[0],want:1,tol:1e-12},
  {name:'boundary: normal B continuous at the pole (μr = 400)',got:()=>s(1+1e-10,0,0,1,400)[0]/s(.999,0,0,1,400)[0],want:1,tol:1e-5},
  {name:'boundary: tangential H continuous at the equator (μr = 400)',got:()=>s(0,1+1e-10,0,1,400)[0]/(s(0,.999,0,1,400)[0]/400),want:1,tol:1e-5},
  {name:'Gauss’s law for magnetism: div B = 0 outside the sphere (numerical, μr = 0.4)',got:()=>{const h=1e-5,f=(x,y,z,i)=>s(x,y,z,1,.4)[i],x=1.3,y=.7,z=.4;
    return((f(x+h,y,z,0)-f(x-h,y,z,0))+(f(x,y+h,z,1)-f(x,y-h,z,1))+(f(x,y,z+h,2)-f(x,y,z-h,2)))/(2*h)},want:0,tol:1e-6,abs:true},
  {name:'far away the field returns to B0 (r = 1000a)',got:()=>s(1000,300,0,1,400)[0],want:1,tol:1e-6}];

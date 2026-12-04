import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const ex2=P({f:50,E0:120});
export default [
  {name:'c = 1/√(μ0 ε0) = 3.00 × 10⁸ m/s',got:()=>M.c,want:3e8,tol:.001},
  {name:'NCERT example: 25 MHz, E = 6.3 V/m → B = E/c = 2.1 × 10⁻⁸ T',got:()=>M.B0(P()),want:2.1e-8,tol:.001},
  {name:'NCERT exercise: E0 = 120 N/C at 50 MHz → B0 = 400 nT',got:()=>M.B0(ex2),want:400e-9,tol:.001},
  {name:'… ω = 3.14 × 10⁸ rad/s',got:()=>M.w(ex2),want:3.14e8,tol:.001},
  {name:'… k = 1.05 rad/m (unrounded 1.048 rad/m)',got:()=>M.k(ex2),want:1.05,tol:.003},
  {name:'… λ = 6.0 m',got:()=>M.lam(ex2),want:6,tol:.001},
  {name:'NCERT exercise: By = 2 × 10⁻⁷ sin(0.5 × 10³x + 1.5 × 10¹¹t) → λ = 2π/k = 1.26 cm',got:()=>2*Math.PI/.5e3,want:.0126,tol:.003},
  {name:'… f = ω/2π = 23.9 GHz (unrounded 23.87 GHz)',got:()=>1.5e11/(2*Math.PI),want:23.9e9,tol:.002},
  {name:'… E0 = cB0 = 60 V/m',got:()=>M.c*2e-7,want:60,tol:.001},
  {name:'… and ω/k = c (the wave travels at the speed of light)',got:()=>1.5e11/.5e3/M.c,want:1,tol:.001},
  {name:'NCERT exercise: plates r = 12 cm, d = 5.0 cm → C = 8.0 pF',got:()=>M.Cap(P()),want:8.0e-12,tol:.002},
  {name:'… charged at 0.15 A: dV/dt = 1.87 × 10¹⁰ V/s',got:()=>M.dVdt(P()),want:1.87e10,tol:.002},
  {name:'… displacement current = 0.15 A, the same as the wire current',got:()=>M.Id(P()),want:.15,tol:1e-12},
  {name:'B between the plates at the rim = B just outside (continuous)',got:()=>{const p=P(),R=p.r/100;return M.Bcap(p,R*(1-1e-12))/M.Bcap(p,R)},want:1,tol:1e-9},
  {name:'worked example (as in NCERT’s displacement-current example): 1 nF, 1 MΩ, 2 V, R = 1 m plates, t = 10⁻³ s, halfway out → B = 0.74 × 10⁻¹³ T (unrounded 0.736 × 10⁻¹³ T)',got:()=>M.Bcharging({R:1,C:1e-9,Rr:1e6,V:2,t:1e-3,s:.5}),want:.74e-13,tol:.006},
  {name:'the wave satisfies ∂²E/∂x² = (1/v²) ∂²E/∂t² (numerical, in glass εr = 2.25)',got:()=>{const p=P({er:2.25}),x=.3,t=1e-9,hx=lamh(p)/1e3,ht=hx/M.v(p);
     const dxx=(M.Ey(p,x+hx,t)-2*M.Ey(p,x,t)+M.Ey(p,x-hx,t))/hx**2,dtt=(M.Ey(p,x,t+ht)-2*M.Ey(p,x,t)+M.Ey(p,x,t-ht))/ht**2;return dxx*M.v(p)**2/dtt},want:1,tol:1e-4},
  {name:'E and B in phase: E/B = v at every point',got:()=>{const p=P();return M.Ey(p,.7,3e-9)/M.Bz(p,.7,3e-9)/M.v(p)},want:1,tol:1e-12},
  {name:'visible light runs from 400 nm to 700 nm (550 nm is visible, 300 nm is ultraviolet)',got:()=>(M.band(Math.log10(550e-9)).name==='visible light')+(M.band(Math.log10(300e-9)).name==='ultraviolet'),want:2,tol:0,abs:true}];
function lamh(p){return M.lam(p)}

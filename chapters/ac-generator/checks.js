import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const ex=P({N:20,A:Math.PI*.08**2,f:50/(2*Math.PI),B:30,R:10});
export default [
  {name:'NCERT example (Kamla): 100 turns, 0.10 m², 0.5 rev/s, 0.01 T → peak ε0 = 0.314 V',got:()=>M.peak(P()),want:.314,tol:.002},
  {name:'NCERT exercise: r = 8.0 cm, 20 turns, 50 rad/s, 3.0 × 10⁻² T → ε0 = 0.603 V',got:()=>M.peak(ex),want:.603,tol:.001},
  {name:'… with 10 Ω: peak current 0.0603 A',got:()=>M.Ipeak(ex),want:.0603,tol:.001},
  {name:'… average power 0.018 W (unrounded 0.0182 W)',got:()=>M.Pavg(ex),want:.018,tol:.02},
  {name:'ε = −d(NΦ)/dt (numerical, at θ = 50°)',got:()=>{const p=P(),t=50/360/p.f,h=1e-6;return-(M.link(p,t+h)-M.link(p,t-h))/(2*h)/M.emf(p,t)},want:1,tol:1e-6},
  {name:'average emf over a whole cycle is zero (numerical)',got:()=>{const p=P(),n=4000,T=1/p.f;let s=0;for(let i=0;i<n;i++)s+=M.emf(p,(i+.5)*T/n);return s/n/M.peak(p)},want:0,tol:1e-9,abs:true},
  {name:'beyond NCERT: average over the half cycle θ = 0 to 180° is 2ε0/π (numerical)',got:()=>{const p=P(),n=4000,T=1/p.f;let s=0;for(let i=0;i<n;i++)s+=M.emf(p,(i+.5)*T/2/n);return s/n/M.avgHalf(p)},want:1,tol:1e-6},
  {name:'mean of ε²/R over a cycle = ε0²/2R (numerical)',got:()=>{const p=ex,n=4000,T=1/p.f;let s=0;for(let i=0;i<n;i++)s+=M.emf(p,(i+.5)*T/n)**2/p.R;return s/n/M.Pavg(p)},want:1,tol:1e-9},
  {name:'ε is largest when the coil’s plane is along B (θ = 90°)',got:()=>{const p=P();return M.emf(p,.25/p.f)/M.peak(p)},want:1,tol:1e-12},
  {name:'ε is zero when the coil faces B (θ = 0)',got:()=>M.emf(P(),0),want:0,tol:1e-15,abs:true},
  {name:'doubling the speed doubles the peak emf',got:()=>M.peak(P({f:1}))/M.peak(P()),want:2,tol:1e-12},
  {name:'limiting case: B = 0 or not turning → no emf',got:()=>M.peak(P({B:0}))+M.peak(P({f:0})),want:0,tol:1e-15,abs:true}];

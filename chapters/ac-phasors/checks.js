import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const L=P({el:'L',L:25}),C=P({el:'C',C:15});
const mean=(f,p,n=4000)=>{const T=1/p.f;let s=0;for(let k=0;k<n;k++)s+=f((k+.5)*T/n);return s/n};
export default [
  {name:'NCERT example: a 100 W, 220 V bulb has R = V²/P = 484 Ω',got:()=>M.Rbulb(100,220),want:484,tol:1e-12},
  {name:'… peak voltage √2 × 220 = 311 V',got:()=>M.Vm(P()),want:311,tol:.001},
  {name:'… rms current 0.454 A (unrounded 0.4545 A)',got:()=>M.Irms(P()),want:.454,tol:.002},
  {name:'NCERT example: 25.0 mH at 50 Hz → XL = 7.85 Ω',got:()=>M.X(L),want:7.85,tol:.001},
  {name:'… on 220 V, Irms = 28 A',got:()=>M.Irms(L),want:28,tol:.001},
  {name:'NCERT example: 15.0 μF at 50 Hz → XC = 212 Ω',got:()=>M.X(C),want:212,tol:.002},
  {name:'… Irms = 1.04 A',got:()=>M.Irms(C),want:1.04,tol:.004},
  {name:'… peak current 1.47 A',got:()=>M.I0(C),want:1.47,tol:.003},
  {name:'rms from the waveform: √(mean v²) = Vm/√2 (numerical)',got:()=>{const p=P();return Math.sqrt(mean(t=>M.v(p,t)**2,p))/p.Vrms},want:1,tol:1e-9},
  {name:'inductor: v = L di/dt (numerical, at ωt = 40°)',got:()=>{const p=L,t=40/360/p.f,h=1e-7;return p.L/1000*(M.i(p,t+h)-M.i(p,t-h))/(2*h)/M.v(p,t)},want:1,tol:1e-6},
  {name:'capacitor: i = C dv/dt (numerical, at ωt = 40°)',got:()=>{const p=C,t=40/360/p.f,h=1e-7;return p.C*1e-6*(M.v(p,t+h)-M.v(p,t-h))/(2*h)/M.i(p,t)},want:1,tol:1e-6},
  {name:'inductor: the current peaks a quarter cycle after the voltage',got:()=>{const p=L;return M.i(p,.25/p.f+.25/p.f)/M.I0(p)},want:1,tol:1e-9},
  {name:'pure inductor or capacitor: mean of v i over a cycle is zero (numerical)',got:()=>(Math.abs(mean(t=>M.v(L,t)*M.i(L,t),L))+Math.abs(mean(t=>M.v(C,t)*M.i(C,t),C)))/(M.Vm(L)*M.I0(L)),want:0,tol:1e-9,abs:true},
  {name:'resistor: mean of v i = Vrms Irms = 100 W for the bulb (numerical)',got:()=>{const p=P();return mean(t=>M.v(p,t)*M.i(p,t),p)},want:100,tol:1e-6},
  {name:'doubling f doubles XL and halves XC',got:()=>M.X(P({el:'L',f:100}))/M.X(L)*M.X(P({el:'C',f:100}))/M.X(C),want:1,tol:1e-12}];

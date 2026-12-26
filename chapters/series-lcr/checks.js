import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const rc=P(),lcr=P({R:3,L:25.48,C:796,Vrms:283/Math.SQRT2,f:50}),ex=P({R:23,L:120,C:.48,Vrms:230});
const at=(p,f)=>({...p,f});
export default [
  {name:'NCERT example: 200 Ω and 15.0 μF in series on 220 V, 50 Hz → I = 0.755 A',got:()=>M.I(rc),want:.755,tol:.002},
  {name:'… VR = 151 V',got:()=>M.VR(rc),want:151,tol:.002},
  {name:'… VC = 160.3 V (unrounded 160.1 V; NCERT multiplies the rounded current)',got:()=>M.VC(rc),want:160.3,tol:.002},
  {name:'… VR and VC add as phasors to 220 V, not as numbers',got:()=>Math.hypot(M.VR(rc),M.VC(rc)),want:220,tol:1e-12},
  {name:'NCERT example: 283 V peak, 50 Hz, R = 3 Ω, L = 25.48 mH, C = 796 μF → Z = 5 Ω',got:()=>M.Z(lcr),want:5,tol:.002},
  {name:'… phase φ = −53.1° (the current lags; −53.17° from the exact reactances)',got:()=>M.phi(lcr)*180/Math.PI,want:-53.1,tol:.002},
  {name:'… power 4800 W (the lab gives 4796 W from the exact reactances)',got:()=>M.P(lcr),want:4800,tol:.002},
  {name:'… power factor 0.6',got:()=>Math.cos(M.phi(lcr)),want:.6,tol:.002},
  {name:'… resonance at 35.4 Hz (unrounded 35.34 Hz)',got:()=>M.f0(lcr),want:35.4,tol:.003},
  {name:'… at resonance I = 66.7 A',got:()=>M.I(at(lcr,M.f0(lcr))),want:66.7,tol:.001},
  {name:'… and P = 13.3 kW (unrounded 13.35 kW)',got:()=>M.P(at(lcr,M.f0(lcr))),want:13300,tol:.004},
  {name:'NCERT exercise: 0.12 H, 480 nF, 23 Ω on 230 V → ω0 = 4167 rad/s',got:()=>M.w0(ex),want:4167,tol:1e-4},
  {name:'… current amplitude at resonance 14.1 A',got:()=>Math.SQRT2*M.I(at(ex,M.f0(ex))),want:14.1,tol:.004},
  {name:'… average power at resonance 2300 W',got:()=>M.P(at(ex,M.f0(ex))),want:2300,tol:1e-9},
  {name:'phasor sum: V² = VR² + (VL − VC)² (LCR example)',got:()=>Math.hypot(M.VR(lcr),M.VL(lcr)-M.VC(lcr))/lcr.Vrms,want:1,tol:1e-12},
  {name:'at resonance VL = VC and φ = 0',got:()=>{const p=at(lcr,M.f0(lcr));return Math.abs(M.VL(p)-M.VC(p))/M.VL(p)+Math.abs(M.phi(p))},want:0,tol:1e-9,abs:true},
  {name:'the current is largest at resonance (scan 1–200 Hz)',got:()=>{let best=0,fb=0;for(let f=1;f<=200;f+=.01){const c=M.Iat(lcr,f);if(c>best){best=c;fb=f}}return fb/M.f0(lcr)},want:1,tol:2e-3},
  {name:'P = mean of v i over a cycle (numerical)',got:()=>{const p=lcr,n=4000,T=1/p.f;let s=0;for(let k=0;k<n;k++){const t=(k+.5)*T/n;s+=M.v(p,t)*M.i(p,t)}return s/n/M.P(p)},want:1,tol:1e-9},
  {name:'limiting case: very low frequency with a capacitor → almost no current',got:()=>M.I(P({f:1e-6}))/M.I(rc),want:0,tol:1e-6,abs:true}];

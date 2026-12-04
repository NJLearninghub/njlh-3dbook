import * as M from './model.js';
export default [
  {name:'no battery, no current',got:()=>M.I(0),want:0,tol:0,abs:true},
  {name:'thermal voltage kT/e at 300 K = 25.85 mV',got:()=>1.38e-23*300/1.6e-19,want:M.VT,tol:.002},
  {name:'silicon barrier with no bias ≈ 0.7 V',got:()=>M.barrier(0),want:.7,tol:1e-12},
  {name:'forward 0.3 V lowers the barrier to 0.4 V',got:()=>M.barrier(.3),want:.4,tol:1e-12},
  {name:'at 0.7 V forward the model diode carries about 5.8 mA',got:()=>M.I(.7)*1e3,want:5.76,tol:.003},
  {name:'every extra 60 mV forward multiplies the current about 10 times',got:()=>M.I(.76)/M.I(.7),want:10.2,tol:.01},
  {name:'reverse 2.1 V doubles the depletion width (w ∝ √(V0 − V))',got:()=>M.width(-2.1),want:2,tol:1e-9},
  {name:'reverse current is tiny and nearly constant (−Is)',got:()=>M.I(-2)/M.I(-4),want:1,tol:1e-9},
  {name:'dynamic resistance at 0.7 V ≈ 4.5 Ω',got:()=>M.rdyn(.7),want:4.49,tol:.003},
  {name:'reverse resistance is billions of times larger',got:()=>M.rdyn(-2)/M.rdyn(.7)>1e9?1:0,want:1,tol:0}];

import * as M from './model.js';
const H={...M.defaults,type:'half'},F={...M.defaults,type:'full'};
export default [
  {name:'NCERT exercise: 50 Hz input, half-wave output repeats at 50 Hz',got:()=>M.fout(H),want:50,tol:0},
  {name:'… full-wave output repeats at 100 Hz',got:()=>M.fout(F),want:100,tol:0},
  {name:'half-wave gives nothing on the negative half cycle',got:()=>M.rect(H,.015),want:0,tol:0,abs:true},
  {name:'full-wave gives |v| on the negative half cycle',got:()=>M.rect(F,.015),want:10,tol:1e-9},
  {name:'with a 0.7 V silicon drop the 10 V peak becomes 9.3 V',got:()=>M.vpeak({...H,real:1}),want:9.3,tol:1e-12},
  {name:'average with no capacitor: Vm/π = 3.18 V (half-wave)',got:()=>M.avgNoC(H),want:10/Math.PI,tol:1e-9},
  {name:'… 2Vm/π = 6.37 V (full-wave)',got:()=>M.avgNoC(F),want:20/Math.PI,tol:1e-9},
  {name:'… the step-by-step simulation agrees (half-wave)',got:()=>M.stats(H).avg,want:10/Math.PI,tol:.003},
  {name:'D1 conducts on the first half cycle, D2 on the second (full-wave)',got:()=>M.conducting(F,.005)*10+M.conducting(F,.015),want:12,tol:0},
  {name:'100 µF, 1 kΩ full-wave: ripple ≈ Vp/(f R C) = 1 V (simulated a little less)',got:()=>M.stats({...F,C:100}).ripple,want:.83,tol:.02},
  {name:'full-wave ripple is about half the half-wave ripple',got:()=>M.stats({...F,C:470}).ripple/M.stats({...H,C:470}).ripple,want:.5,tol:.04}];

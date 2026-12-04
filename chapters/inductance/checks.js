import * as M from './model.js';
import {mutualLoops} from '../../engine/loopfield.js';
const P=(o={})=>({...M.defaults,...o});
export default [
  {name:'NCERT exercise: current falls 5.0 A → 0 in 0.1 s with 200 V average emf → L = 4 H',got:()=>200/(5/.1),want:4,tol:1e-12},
  {name:'NCERT exercise: M = 1.5 H, current 0 → 20 A → change of flux linkage 30 Wb',got:()=>1.5*20,want:30,tol:1e-12},
  {name:'NCERT exercise: 15 turns/cm solenoid, 2.0 cm² loop inside, 2.0 → 4.0 A in 0.1 s → ε = 7.54 × 10⁻⁶ V (NCERT 7.5 × 10⁻⁶ V)',got:()=>{const p=P({part:'mutual',n2:15,N1:1,A1:2,I0:2,I1:4,dt:.1});return M.Msol(p)*M.rate(p)},want:7.540e-6,tol:1e-3},
  {name:'NCERT example: concentric loops r1 ≪ r2 → M = μ0πr1²/2r2 (exact value within 0.1% at r1 = r2/20)',got:()=>{const p=P({r1:1,r2:20});return M.Mloops(p)/M.MloopsApprox(p)},want:1,tol:1e-3},
  {name:'L = μ0 n² π r² l: 10 turns/cm, r = 2 cm, l = 50 cm → 7.90 × 10⁻⁴ H',got:()=>M.L(P()),want:7.896e-4,tol:1e-3},
  {name:'L ∝ n²: twice the turns per length → 4 × L',got:()=>M.Lsol(20,2,50)/M.Lsol(10,2,50),want:4,tol:1e-12},
  {name:'reciprocity: M12 = M21 for two coaxial loops (exact formula)',got:()=>mutualLoops(.05,.12,.03)/mutualLoops(.12,.05,.03),want:1,tol:1e-12},
  {name:'NCERT form: N1 = n1 l → M = μ0 n1 n2 π r1² l',got:()=>{const n1=2000,n2=1500,r1=.02,l=.5,p=P({part:'mutual',n2:15,N1:n1*l,A1:Math.PI*r1*r1*1e4});return M.Msol(p)/(4e-7*Math.PI*n1*n2*Math.PI*r1*r1*l)},want:1,tol:1e-12},
  {name:'energy: ½LI² = (B²/2μ0) × volume (I = 3 A)',got:()=>M.energy(P(),3)/M.fieldEnergy(P(),3),want:1,tol:1e-12},
  {name:'energy: work against the back emf while I rises 0 → 4 A equals ½LI² (numerical ∫ L I dI)',got:()=>{const p=P(),n=1e4;let w=0;for(let i=0;i<n;i++){const I=4*(i+.5)/n;w+=M.L(p)*I*4/n}return w/M.energy(p,4)},want:1,tol:1e-8},
  {name:'Lenz: rising current → negative back emf',got:()=>Math.sign(-M.L(P())*M.rate(P())),want:-1,tol:0},
  {name:'limiting case: steady current → no emf',got:()=>-M.L(P())*M.rate(P({I1:2})),want:0,tol:1e-15,abs:true}];

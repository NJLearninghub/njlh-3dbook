// Physics checks for electric potential. Run: node tools/check.mjs electric-potential
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: 4 × 10⁻⁷ C, 9 cm away → V = 4 × 10⁴ V',got:()=>M.Vcm(P({cfg:'single',q1:.4}),9,0),want:4e4,tol:2e-3,src:'NCERT XII Ch 2 worked example (k = 9 × 10⁹)'},
  {name:'…work to bring 2 × 10⁻⁹ C there from infinity = 8 × 10⁻⁵ J',got:()=>2e-9*M.Vcm(P({cfg:'single',q1:.4}),9,0),want:8e-5,tol:2e-3},
  {name:'NCERT exercise: 5 × 10⁻⁸ C and −3 × 10⁻⁸ C, 16 cm apart → V = 0 at 10 cm from the + charge',got:()=>M.zeroPoints(5e-8,-3e-8,.16)[0],want:.10,tol:1e-12},
  {name:'…and at 40 cm from the + charge (beyond the − charge)',got:()=>M.zeroPoints(5e-8,-3e-8,.16)[1],want:.40,tol:1e-12},
  {name:'…the model really gives V = 0 there (the + charge at x = −8 cm, so x = 2 cm and 32 cm)',got:()=>Math.abs(M.Vcm(P({cfg:'pair',q1:.05,q2:-.03,d:16}),2,0))+Math.abs(M.Vcm(P({cfg:'pair',q1:.05,q2:-.03,d:16}),32,0)),want:0,tol:1e-9,abs:true},
  {name:'NCERT exercise: 5 μC at each vertex of a 10 cm hexagon → V at the centre = 2.7 × 10⁶ V',got:()=>M.Vcm(P({cfg:'hex',q1:5,d:10}),0,0),want:2.7e6,tol:2e-3},
  {name:'…while E at the centre is zero (V need not be zero where E is)',got:()=>Math.hypot(...M.Ecm(P({cfg:'hex',q1:5,d:10}),0,0)),want:0,tol:1e-6,abs:true},
  {name:'NCERT example: 7 μC and −2 μC, 18 cm apart → energy of the system = −0.7 J',got:()=>M.systemU([{q:7e-6,x:-.09,y:0},{q:-2e-6,x:.09,y:0}]),want:-0.7,tol:2e-3},
  {name:'dipole: V = 0 everywhere on the perpendicular bisector',got:()=>Math.abs(M.Vcm(P({cfg:'dipole',q1:.05}),0,7))+Math.abs(M.Vcm(P({cfg:'dipole',q1:.05}),0,-23)),want:0,tol:1e-9,abs:true},
  {name:'limiting case: single charge V ∝ 1/r (r doubled → V halved)',got:()=>M.Vcm(P({cfg:'single'}),20,0)/M.Vcm(P({cfg:'single'}),10,0),want:.5,tol:1e-12},
  {name:'limiting case: far from a dipole V → kp cos θ / r² (on the axis at 3 m)',got:()=>{const p=P({cfg:'dipole',q1:1,d:10});return M.Vcm(p,-300,0)/(M.k*1e-6*.1/9)},want:1,tol:1e-3},
  {name:'E = −∇V: the model’s E matches −(V(x+h) − V(x−h))/2h',got:()=>{const p=P({cfg:'pair',q1:.05,q2:-.03}),h=1e-4;return -(M.Vcm(p,5+h,3)-M.Vcm(p,5-h,3))/(2*h/100)},want:M.Ecm(P({cfg:'pair',q1:.05,q2:-.03}),5,3)[0],tol:1e-5},
  {name:'conservation: work along path 1 = work along path 2 = q0 (V_B − V_A)',got:()=>{const p=P({cfg:'dipole',q1:.05});return M.workAlong(p,M.pathPts(p,2,4000))/M.workAB(p)},want:1,tol:2e-3},
  {name:'…and along the straight path',got:()=>{const p=P({cfg:'dipole',q1:.05});return M.workAlong(p,M.pathPts(p,1,4000))/M.workAB(p)},want:1,tol:2e-3},
  {name:'closed loop (A → B by path 1, back by path 2): zero net work',got:()=>{const p=P({cfg:'pair',q1:.05,q2:-.03});return (M.workAlong(p,M.pathPts(p,1,4000))-M.workAlong(p,M.pathPts(p,2,4000)))/Math.abs(M.workAlong(p,M.pathPts(p,1,4000))||1)},want:0,tol:3e-3,abs:true}];

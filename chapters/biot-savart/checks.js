// Physics checks for the Biot–Savart lab. Run: node tools/check.mjs biot-savart
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT exercise: long straight wire, 35 A, at 20 cm → B = 3.5 × 10⁻⁵ T',got:()=>M.field(P({mode:'wire',I:35,d:20})),want:3.5e-5,tol:1e-6,src:'NCERT XII Ch 4'},
  {name:'…the Biot–Savart sum along a very long wire agrees',got:()=>M.bsWire(35,.2),want:3.5e-5,tol:1e-4},
  {name:'NCERT exercise: 100 turns, radius 8.0 cm, 0.40 A → B at the centre = 3.1 × 10⁻⁴ T',got:()=>M.field(P({})),want:3.14e-4,tol:2e-3},
  {name:'…the Biot–Savart sum round the loop agrees (×100 turns)',got:()=>100*M.bsLoop(.08,.4,[0,0,0])[0],want:M.Bloop(100,.4,8,0),tol:1e-5},
  {name:'NCERT example: 100 turns, radius 10 cm, 1 A → 6.28 × 10⁻⁴ T',got:()=>M.Bloop(100,1,10,0),want:6.28e-4,tol:1e-3},
  {name:'loop axis formula matches the Biot–Savart sum at x = 5 cm',got:()=>M.bsLoop(.08,1,[.05,0,0])[0],want:M.Bloop(1,1,8,5),tol:1e-5},
  {name:'…and the sum has no sideways part on the axis',got:()=>{const b=M.bsLoop(.08,1,[.05,0,0]);return Math.hypot(b[1],b[2])/b[0]},want:0,tol:1e-9,abs:true},
  {name:'at x = R on the axis, B = B_centre/2^{3/2} = 0.354 B_centre',got:()=>M.Bloop(1,1,8,8)/M.Bloop(1,1,8,0),want:Math.pow(2,-1.5),tol:1e-12},
  {name:'far along the axis the loop field approaches the dipole field μ0 m/2πx³',got:()=>M.Bloop(1,1,8,800)/M.Bdip(1,1,8,800),want:1,tol:2e-4},
  {name:'NCERT exercise: solenoid 80 cm long, 5 layers × 400 turns, 8.0 A → B = 2.5 × 10⁻² T',got:()=>M.MU0*(2000/.8)*8,want:2.51e-2,tol:2e-3},
  {name:'…the finite-solenoid formula at its middle gives the same (it is long: 80 cm vs 0.9 cm radius)',got:()=>M.field(P({mode:'solenoid',n:2500,I:8,xs:0})),want:2.513e-2,tol:1e-3},
  {name:'at an end of a long solenoid B is half the value inside',got:()=>M.Bsol(2500,8,40)/M.Bsol(2500,8,0),want:.5,tol:1e-3},
  {name:'finite-solenoid formula = Biot–Savart sum over its turns (short coil, 20 turns on 2 cm, radius 1 cm, at x = 0.5 cm)',got:()=>{let s=0;const K=20,L=.02;for(let i=0;i<K;i++){const xi=-L/2+L*(i+.5)/K;s+=M.bsLoop(.01,1,[.005-xi,0,0],360)[0]}return s},want:M.Bsol(1000,1,.5,2,1),tol:5e-3},
  {name:'limiting case: a wire field halves when the distance doubles',got:()=>M.Bwire(10,10)/M.Bwire(10,20),want:2,tol:1e-12}];

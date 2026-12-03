// Physics checks for field lines and the dipole. Run: node tools/check.mjs electric-field-and-dipole
import * as M from './model.js';
const P=o=>({...M.defaults,...o}),r=(a,b)=>a/b;
export default [
  {name:'NCERT example: 3 μC and −3 μC, 20 cm apart → E at the midpoint = 5.4 × 10⁶ N/C',got:()=>M.mag(M.field(P({q:3,d:20}),0,0)),want:5.4e6,tol:2e-3,src:'NCERT XII Ch 1 worked example (k = 9 × 10⁹)'},
  {name:'…pointing from +q toward −q (+x)',got:()=>Math.sign(M.field(P({q:3,d:20}),0,0)[0]),want:1,tol:0},
  {name:'…force on 1.5 × 10⁻⁹ C placed there = 8.1 × 10⁻³ N',got:()=>1.5e-9*M.mag(M.field(P({q:3,d:20}),0,0)),want:8.1e-3,tol:2e-3},
  {name:'NCERT example: ±2.5 × 10⁻⁷ C, 30 cm apart → p = 7.5 × 10⁻⁸ C m',got:()=>M.dipoleMoment(2.5e-7,.3),want:7.5e-8,tol:1e-12},
  {name:'NCERT exercise: p = 4 × 10⁻⁹ C m at 30° to E = 5 × 10⁴ N/C → τ = 10⁻⁴ N m',got:()=>M.torque(P({P0:4,E0:5}),30),want:1e-4,tol:1e-9},
  {name:'single charge: E falls as 1/r² (r doubled → E/4)',got:()=>r(M.mag(M.field(P({cfg:'single'}),.2,0)),M.mag(M.field(P({cfg:'single'}),.1,0))),want:.25,tol:1e-12},
  {name:'negative charge: field points inward',got:()=>Math.sign(M.field(P({cfg:'neg'}),.1,0)[0]),want:-1,tol:0},
  {name:'like charges: zero field at the midpoint',got:()=>M.mag(M.field(P({cfg:'like'}),0,0)),want:0,tol:1e-6,abs:true},
  {name:'model axis field matches the exact formula 2kpr/(r²−a²)²',got:()=>M.mag(M.field(P({q:1,d:10}),.3,0)),want:M.axial(1e-6*.1,.3,.05),tol:1e-9},
  {name:'model equatorial field matches kp/(r²+a²)^{3/2}',got:()=>M.mag(M.field(P({q:1,d:10}),0,.3)),want:M.equatorial(1e-6*.1,.3,.05),tol:1e-9},
  {name:'equatorial field points opposite to p (−q to +q is −x here, so E along +x)',got:()=>Math.sign(M.field(P({q:1,d:10}),0,.3)[0]),want:1,tol:0},
  {name:'limiting case r ≫ a: axial field → 2kp/r³',got:()=>r(M.axial(1e-7,5,.05),M.axialFar(1e-7,5)),want:1,tol:3e-4},
  {name:'limiting case r ≫ a: axial = 2 × equatorial',got:()=>r(M.axial(1e-7,5,.05),M.equatorial(1e-7,5,.05)),want:2,tol:1e-3},
  {name:'superposition is linear: doubling every charge doubles E',got:()=>r(M.mag(M.field(P({q:6,cfg:'unequal'}),.07,.11)),M.mag(M.field(P({q:3,cfg:'unequal'}),.07,.11))),want:2,tol:1e-12},
  {name:'uniform field: torque zero at θ = 0 and θ = 180°',got:()=>Math.abs(M.torque(P({}),0))+Math.abs(M.torque(P({}),180)),want:0,tol:1e-18,abs:true},
  {name:'uniform field: largest torque pE at 90°',got:()=>M.torque(P({}),90),want:4e-9*5e4,tol:1e-12},
  {name:'energy: work to turn from 0° to 180° = U(180°) − U(0°) = 2pE',got:()=>M.energy(P({}),180)-M.energy(P({}),0),want:2*4e-9*5e4,tol:1e-12},
  {name:'energy and torque agree: restoring torque −dU/dθ = −pE sin θ, size pE sin θ',got:()=>{const h=1e-4,th=40;return (M.energy(P({}),th+h)-M.energy(P({}),th-h))/(2*h*Math.PI/180)},want:M.torque(P({}),40),tol:1e-6},
  {name:'small-swing period 2π√(I/pE) ≈ 2.5 s at the defaults',got:()=>M.swingPeriod(P({})),want:2*Math.PI*Math.sqrt(3.2e-5/2e-4),tol:1e-12}];

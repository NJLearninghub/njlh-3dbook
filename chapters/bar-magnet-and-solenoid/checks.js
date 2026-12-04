// Physics checks for the bar magnet and the solenoid. Run: node tools/check.mjs bar-magnet-and-solenoid
import * as M from './model.js';
import {loopB} from '../../engine/loopfield.js';
const k=M.MU0/(4*Math.PI);
export default [
  {name:'NCERT exercise: m = 0.48 J/T, axial field at 10 cm = 0.96 G',got:()=>M.Baxial(.48,10)*1e4,want:.96,tol:1e-9},
  {name:'…equatorial field at 10 cm = 0.48 G',got:()=>M.Bequat(.48,10)*1e4,want:.48,tol:1e-9},
  {name:'NCERT exercise: solenoid 800 turns, 2.5 × 10⁻⁴ m², 3.0 A → m = 0.60 J/T',got:()=>M.moment(800,3,2.5),want:.6,tol:1e-9},
  {name:'exact loop field at the centre = μ0 I/2a (a = 5 cm, 2 A)',got:()=>loopB(.05,2,0,0)[1],want:M.MU0*2/(2*.05),tol:1e-12},
  {name:'exact loop field on the axis = μ0 I a²/2(a² + z²)^{3/2}',got:()=>loopB(.05,2,0,.08)[1],want:M.MU0*2*.0025/(2*Math.pow(.0025+.0064,1.5)),tol:1e-12},
  {name:'limiting case: a 5 cm magnet (as a solenoid) seen from 1 m on its axis gives the dipole field 2km/r³',got:()=>{const len=.05,a=.01,NI=50,m=NI*Math.PI*a*a;return M.solAxis(len,a,NI,1)/(k*2*m)},want:1,tol:2e-3},
  {name:'…and on its equator the dipole field −km/r³',got:()=>{const len=.05,a=.01,NI=50,m=NI*Math.PI*a*a;let Bz=0;const n=400;for(let i=0;i<n;i++){Bz+=loopB(a,NI/n,1,-len/2+len*(i+.5)/n)[1]}return Bz/(-k*m)},want:1,tol:2e-3},
  {name:'limiting case: deep inside a long solenoid B = μ0 n I (2 m long, 1000 turns, 1 A)',got:()=>M.solAxis(2,.02,1000,0),want:M.MU0*500,tol:1e-3},
  {name:'…and at its end half that',got:()=>M.solAxis(2,.02,1000,1),want:M.MU0*250,tol:1e-3},
  {name:'Gauss’s law for magnetism: net flux out of a closed cylinder round one end ≈ 0 (relative to the flux through one end)',got:()=>{const r=M.pillbox(.1,.01,100,.03,.0001,.08);return r.net/r.cap},want:0,tol:2e-3,abs:true},
  {name:'equatorial field is half the axial field at the same distance',got:()=>M.Baxial(1,20)/M.Bequat(1,20),want:2,tol:1e-12}];

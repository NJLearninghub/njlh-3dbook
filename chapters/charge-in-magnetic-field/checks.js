// Physics checks for a charge in a magnetic field. Run: node tools/check.mjs charge-in-magnetic-field
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const ex=P({part:'e',v:30,B:.6,th:90});
export default [
  {name:'NCERT example: electron at 3 × 10⁷ m/s across 6 × 10⁻⁴ T → r = 28 cm',got:()=>M.motion(ex).r,want:.28,tol:.02,src:'NCERT XII Ch 4 (book uses m = 9 × 10⁻³¹ kg)'},
  {name:'…frequency about 17 MHz',got:()=>M.motion(ex).f/1e6,want:17,tol:.02},
  {name:'…energy about 2.5 keV',got:()=>M.motion(ex).KEeV/1e3,want:2.5,tol:.03},
  {name:'NCERT exercise: 6.5 G, electron at 4.8 × 10⁶ m/s → r = 4.2 cm',got:()=>M.motion(P({v:4.8,B:.65})).r,want:.042,tol:.01},
  {name:'…frequency 18 MHz',got:()=>M.motion(P({v:4.8,B:.65})).f/1e6,want:18,tol:.02},
  {name:'NCERT exercise: electron through 2.0 kV → v = 2.65 × 10⁷ m/s',got:()=>M.vFromV('e',2000)/1e7,want:2.65,tol:.005},
  {name:'…0.15 T across it → circle of radius 1.0 mm',got:()=>M.motion(P({v:M.vFromV('e',2000)/1e6,B:150})).r*1e3,want:1.0,tol:.01},
  {name:'…at 30° to B → helix of radius 0.5 mm',got:()=>M.motion(P({v:M.vFromV('e',2000)/1e6,B:150,th:30})).r*1e3,want:.503,tol:.005},
  {name:'…and pitch 5.5 mm',got:()=>M.motion(P({v:M.vFromV('e',2000)/1e6,B:150,th:30})).pitch*1e3,want:5.47,tol:.005},
  {name:'period does not depend on speed (v doubled → same T)',got:()=>M.motion(P({v:60})).T/M.motion(ex).T,want:1,tol:1e-12},
  {name:'…but the radius doubles',got:()=>M.motion(P({v:60})).r/M.motion(ex).r,want:2,tol:1e-12},
  {name:'proton at the same speed: radius larger by the mass ratio 1835',got:()=>M.motion(P({part:'p'})).r/M.motion(ex).r,want:1.67e-27/9.1e-31,tol:1e-12},
  {name:'limiting case: v along B → no force, no circle',got:()=>M.motion(P({th:0})).F+M.motion(P({th:0})).r,want:0,tol:1e-12,abs:true},
  {name:'r = mv/qB is the same as F = mv²/r (force supplies the centripetal force)',got:()=>{const k=M.motion(ex);return k.F*k.r/(9.1e-31*(30e6)**2)},want:1,tol:1e-12},
  {name:'readout: the force shows its real size (about 2.9 × 10⁻¹⁵ N for the electron), not 0',got:()=>+M.readouts(P({})).F.startsWith('0')?0:1,want:1,tol:1e-12},
  {name:'readout: v along B shows F = 0 N',got:()=>M.readouts(P({th:0})).F==='0 N'?1:0,want:1,tol:1e-12}];

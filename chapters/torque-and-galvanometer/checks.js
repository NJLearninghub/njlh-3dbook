// Physics checks for torque on a coil and the moving coil galvanometer. Run: node tools/check.mjs torque-and-galvanometer
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const sq=P({mode:'loop',N:20,a:10,b:10,I:12,B:.8,th:30});
export default [
  {name:'NCERT example: wire 200 g, 1.5 m, 2 A floats in B = 0.65 T',got:()=>M.wireF(P({mode:'wire'})).Bfloat,want:.65,tol:6e-3,src:'NCERT XII Ch 4 (g = 9.8 m/s²)'},
  {name:'NCERT exercise: square coil 10 cm, 20 turns, 12 A, normal at 30° to 0.80 T → τ = 0.96 N m',got:()=>M.coil(sq).tauMag,want:.96,tol:1e-9},
  {name:'…torque from adding r × F over the four sides agrees',got:()=>Math.hypot(...M.coil(sq).tau),want:.96,tol:1e-9},
  {name:'…and it turns m towards B (τ_y negative for θ > 0, so θ decreases)',got:()=>Math.sign(M.coil(sq).tau[1]),want:-1,tol:0,abs:true},
  {name:'net force on the coil in a uniform field is zero',got:()=>Math.hypot(...M.coil(sq).net),want:0,tol:1e-12,abs:true},
  {name:'side forces along the axis: N I a B = 20 × 12 × 0.1 × 0.8 = 19.2 N',got:()=>Math.hypot(...M.coil(sq).S[1].F),want:19.2,tol:1e-9},
  {name:'NCERT example: 100 turns, radius 10 cm, 3.2 A, 2 T, axis turned 90° from B → τ = 20 N m',got:()=>M.torque(100,3.2,Math.PI*.01,2,90),want:20.1,tol:1e-3},
  {name:'…and zero when the axis is along B',got:()=>M.torque(100,3.2,Math.PI*.01,2,0),want:0,tol:1e-12,abs:true},
  {name:'m from the loop (½ Σ r × dl × N I) equals N I A along the normal',got:()=>{const c=M.coil(P({th:0}));let mx=0;for(const s of c.S){mx+=.5*(s.r[1]*s.dl[2]-s.r[2]*s.dl[1])}return mx*20*12},want:20*12*.01,tol:1e-9},
  {name:'energy: U(180°) − U(0°) = 2mB',got:()=>M.coil(P({th:180})).U-M.coil(P({th:0})).U,want:2*20*12*.01*.8,tol:1e-12},
  {name:'NCERT exercise: meters M2 and M1 → current sensitivity ratio 1.4',got:()=>M.galvo(P(M.METERS.M2)).Is/M.galvo(P(M.METERS.M1)).Is,want:1.4,tol:1e-9},
  {name:'…voltage sensitivity ratio 1',got:()=>M.galvo(P(M.METERS.M2)).Vs/M.galvo(P(M.METERS.M1)).Vs,want:1,tol:1e-9},
  {name:'galvanometer: deflection is proportional to current (I doubled → φ doubled)',got:()=>M.galvo(P({gI:1})).phi/M.galvo(P({gI:.5})).phi,want:2,tol:1e-12}];

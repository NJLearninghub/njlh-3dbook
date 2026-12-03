// Physics checks for Gauss's law. Run: node tools/check.mjs gauss-law
import * as M from './model.js';
const P=o=>({...M.defaults,...o}),sum=a=>a.reduce((s,v)=>s+v,0);
export default [
  {name:'NCERT exercise: E = 3 × 10³ N/C along x through a 10 cm square, normal along x → Φ = 30 N m²/C',got:()=>M.uniformFlux(P({E0:3,L:10,th:0})),want:30,tol:1e-9,src:'NCERT XII Ch 1 exercises'},
  {name:'…normal at 60° to x → Φ = 15 N m²/C',got:()=>M.uniformFlux(P({E0:3,L:10,th:60})),want:15,tol:1e-9},
  {name:'conservation: net flux of a uniform field through a closed cube is zero at any angle',got:()=>Math.abs(M.uniformFlux(P({shape:'cube',th:37})))+Math.abs(M.uniformFlux(P({shape:'cube',th:0}))),want:0,tol:1e-12,abs:true},
  {name:'NCERT exercise: 2.0 μC at the centre of a 9.0 cm cube → Φ = 2.26 × 10⁵ N m²/C',got:()=>M.pointFlux(P({part:'point',shape:'cube',q:2,a:9,cx:0,cy:0})),want:2.26e5,tol:2e-3},
  {name:'NCERT exercise: +10 μC 5 cm above the centre of a 10 cm square → Φ = q/6ε0 = 1.88 × 10⁵ N m²/C',got:()=>M.pointFlux(P({part:'point',shape:'face',q:10,a:10})),want:1.88e5,tol:3e-3},
  {name:'cube faces add to q/ε0 even with the charge off-centre',got:()=>sum(M.cubeFaces(1e-6,[.02,.01,-.03],.1)),want:1e-6/M.EPS0,tol:1e-9},
  {name:'sphere, summed E·dA with the charge off-centre (0.7 R) → q/ε0',got:()=>M.sphereFluxNumeric(1e-6,[.07,0,0],.1),want:1e-6/M.EPS0,tol:1e-3},
  {name:'sphere: flux independent of radius (charge at centre, R = 5 cm and 20 cm agree)',got:()=>M.sphereFluxNumeric(1e-6,[0,0,0],.05)/M.sphereFluxNumeric(1e-6,[0,0,0],.2),want:1,tol:1e-9},
  {name:'charge outside a sphere → net flux 0',got:()=>M.sphereFluxNumeric(1e-6,[.15,0,0],.1)*M.EPS0/1e-6,want:0,tol:2e-3,abs:true},
  {name:'charge outside a cube → net flux 0 (exact faces)',got:()=>sum(M.cubeFaces(1e-6,[.12,0,.03],.1)),want:0,tol:1e-6,abs:true},
  {name:'NCERT exercise: flux −1.0 × 10³ N m²/C through a 10 cm sphere → q = ε0Φ = −8.85 × 10⁻⁹ C',got:()=>-1e3*M.EPS0,want:-8.854e-9,tol:1e-3},
  {name:'NCERT example: sphere 2.4 m across, σ = 80.0 μC/m² → Q = 1.45 × 10⁻³ C',got:()=>M.shellQ(80e-6,1.2),want:1.45e-3,tol:2e-3},
  {name:'…its total flux Q/ε0 ≈ 1.6 × 10⁸ N m²/C (1.635 × 10⁸ unrounded)',got:()=>M.shellQ(80e-6,1.2)/M.EPS0,want:1.635e8,tol:1e-3},
  {name:'line charge: λ from E = 9 × 10⁴ N/C at 2 cm is 2π ε0 r E = 1.0 × 10⁻⁷ C/m',got:()=>2*Math.PI*M.EPS0*.02*9e4,want:1.0e-7,tol:2e-3},
  {name:'line charge: E ∝ 1/r (r doubled → E halved)',got:()=>M.lineE(1e-6,.1)/M.lineE(1e-6,.05),want:.5,tol:1e-12},
  {name:'line: flux through the curved side E·2πrl equals λl/ε0 for any r',got:()=>M.lineE(1e-6,.07)*2*Math.PI*.07*.2,want:1e-6*.2/M.EPS0,tol:1e-12},
  {name:'NCERT exercise: two plates, σ = 17.0 × 10⁻²² C/m² → E between = 1.9 × 10⁻¹⁰ N/C',got:()=>M.sheetE(17e-22,true,'between'),want:1.92e-10,tol:3e-3},
  {name:'…and E outside the pair = 0',got:()=>M.sheetE(17e-22,true,'out'),want:0,tol:0,abs:true},
  {name:'single sheet: E = σ/2ε0, half the value between a pair',got:()=>M.sheetE(1e-6,false)/M.sheetE(1e-6,true,'between'),want:.5,tol:1e-12},
  {name:'shell: E = 0 inside',got:()=>M.shellE(1e-6,.15,.1),want:0,tol:0,abs:true},
  {name:'limiting case: just outside a shell E = σ/ε0',got:()=>{const R=.15,s=2e-6;return M.shellE(M.shellQ(s,R),R,R*(1+1e-9))},want:2e-6/M.EPS0,tol:1e-6},
  {name:'limiting case: outside a shell the field is that of a point charge kQ/r²',got:()=>M.shellE(3e-6,.15,.4),want:M.k*3e-6/.16,tol:1e-12}];

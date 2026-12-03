// Physics checks for electron drift and Ohm's law. Run: node tools/check.mjs drift-and-ohms-law
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT exercise: copper, A = 1.0 × 10⁻⁷ m², I = 1.5 A, n = 8.5 × 10²⁸ → v_d = 1.1 × 10⁻³ m/s',got:()=>M.vdFromI(1.5,1e-7,8.5e28),want:1.1e-3,tol:.01,src:'NCERT XII Ch 3 exercise'},
  {name:'…the lab reaches the same: 1 m of copper, 0.1 mm², 0.255 V → 1.5 A and 1.1 mm/s',got:()=>M.I(P({V:.255}))*1e3+M.vd(P({V:.255}))*1e3,want:1501.1,tol:2e-5},
  {name:'NCERT exercise: 15 m, 6.0 × 10⁻⁷ m², 5.0 Ω → ρ = 2.0 × 10⁻⁷ Ω m',got:()=>M.rhoFrom(5,6e-7,15),want:2e-7,tol:1e-12},
  {name:'NCERT exercise: silver wire 2.1 Ω at 27.5 °C, 2.7 Ω at 100 °C → α = 0.00394 ≈ 0.0039 per °C',got:()=>M.alphaFrom(2.1,27.5,2.7,100),want:.00394,tol:2e-3},
  {name:'NCERT exercise: nichrome heater, 230 V, 3.2 A falling to 2.8 A, α = 1.70 × 10⁻⁴ → about 867 °C',got:()=>{const R1=230/3.2,R2=230/2.8;return 27+(R2-R1)/(R1*1.7e-4)},want:867,tol:2e-3},
  {name:'the two pictures agree: I/(neA) = eEτ/m',got:()=>M.vd(P({V:1.3,l:4,A:.35,T:80,mat:'al'}))/M.vdMicro(P({V:1.3,l:4,A:.35,T:80,mat:'al'})),want:1,tol:1e-12},
  {name:'copper: τ = m/(ne²ρ) ≈ 2.5 × 10⁻¹⁴ s',got:()=>M.tau(P({})),want:2.46e-14,tol:.01},
  {name:'Ohm’s law: double V → double I (same R)',got:()=>M.I(P({V:1}))/M.I(P({V:.5})),want:2,tol:1e-12},
  {name:'R ∝ l: double the length → double R',got:()=>M.R(P({l:2}))/M.R(P({l:1})),want:2,tol:1e-12},
  {name:'R ∝ 1/A: double the area → half R',got:()=>M.R(P({A:.2}))/M.R(P({A:.1})),want:.5,tol:1e-12},
  {name:'v_d does not depend on the area at a fixed field (thicker wire, more electrons, same drift)',got:()=>M.vd(P({A:.8}))/M.vd(P({A:.1})),want:1,tol:1e-12},
  {name:'heating copper from 20 °C to 100 °C raises R by 31 %',got:()=>M.R(P({T:100}))/M.R(P({T:20})),want:1.312,tol:1e-9},
  {name:'limiting case: no voltage → no drift, no current',got:()=>Math.abs(M.vd(P({V:0})))+Math.abs(M.I(P({V:0}))),want:0,tol:1e-30,abs:true}];

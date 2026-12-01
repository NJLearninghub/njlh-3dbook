// Physics checks for the springs and pendulums lab. Run: node tools/check.mjs springs-and-pendulums
import * as M from './model.js';
const S='NCERT Physics XI Ch 13 (from memory, check)';
export default [
  {name:'0.25 kg on 40 N/m: T = 2π√(m/k) = 0.497 s',got:()=>M.Tspring(.25,40),want:.4967,tol:1e-3},
  {name:'4 times the mass → twice the period',got:()=>M.Tspring(1,40)/M.Tspring(.25,40),want:2,tol:1e-12},
  {name:'two equal springs in series: k_eff = k/2',got:()=>M.keff('series',40),want:20,tol:0},
  {name:'…period √2 times longer',got:()=>M.Tspring(.25,M.keff('series',40))/M.Tspring(.25,40),want:Math.SQRT2,tol:1e-12},
  {name:'two in parallel: k_eff = 2k, period ÷ √2',got:()=>M.Tspring(.25,M.keff('parallel',40))/M.Tspring(.25,40),want:1/Math.SQRT2,tol:1e-12},
  {name:'hanging 1 kg on 40 N/m stretches mg/k = 24.5 cm',got:()=>M.sag('vert',1,40),want:.245,tol:1e-12},
  {name:'period from the stretch: 2π√(sag/g) = 2π√(m/k)',got:()=>2*Math.PI*Math.sqrt(M.sag('vert',1,40)/M.g),want:M.Tspring(1,40),tol:1e-12},
  {name:'1 m pendulum: T = 2.007 s',got:()=>M.Tpend(1,9.8),want:2.0071,tol:1e-4},
  {name:'seconds pendulum (T = 2 s): L = g/π² = 0.993 m',got:()=>M.secondsL,want:.9929,tol:1e-3},
  {name:'4 times the length → twice the period',got:()=>M.Tpend(4,9.8)/M.Tpend(1,9.8),want:2,tol:1e-12},
  {name:'lift accelerating up at g/2: T ÷ √1.5',got:()=>M.Tpend(1,M.geff(4.9))/M.Tpend(1,9.8),want:1/Math.sqrt(1.5),tol:1e-12},
  {name:'lift in free fall: no oscillation (T infinite)',got:()=>Number.isFinite(M.Tpend(1,M.geff(-9.8)))?1:0,want:0,tol:0},
  {name:'on the Moon (g/6): T × √6 = 4.92 s',got:()=>M.Tpend(1,9.8/6),want:2.0071*Math.sqrt(6),tol:1e-4},
  {name:'K(0) = π/2 (small swings agree with the formula)',got:()=>M.K(0),want:Math.PI/2,tol:1e-12},
  {name:'60° swing: exact T is 7.32% longer',got:()=>M.Texact(1,9.8,60)/M.Tpend(1,9.8),want:1.0732,tol:1e-4},
  {name:'…20° swing: only 0.77% longer',got:()=>M.Texact(1,9.8,20)/M.Tpend(1,9.8),want:1.00767,tol:1e-4},
  {name:'…series check 1 + θ₀²/16 at 20°',got:()=>M.Texact(1,9.8,20)/M.Tpend(1,9.8),want:1+(20*Math.PI/180)**2/16,tol:2e-4},
  {name:'resonance: f₀ = √(k/m)/2π = 2.01 Hz',got:()=>M.w0(40)/(2*Math.PI),want:2.0132,tol:1e-4},
  {name:'…Q = mω₀/b = 12.6',got:()=>M.Qf(40),want:12.649,tol:1e-4},
  {name:'…at f₀ the swing is Q × the push: 12.6 cm',got:()=>M.ampDriven(40,M.w0(40)/(2*Math.PI))*100,want:12.649,tol:1e-4},
  {name:'…very slow drive: the mass just follows (1 cm)',got:()=>M.ampDriven(40,.01)*100,want:1,tol:1e-3},
  {name:'…far above f₀: hardly moves',got:()=>M.ampDriven(40,8)*100<.1?1:0,want:1,tol:0}];

// Physics checks for the kinetic theory lab. Run: node tools/check.mjs kinetic-theory
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'v_rms of N₂ at 300 K = √(3RT/M) = 517 m/s',got:()=>M.vrms(300,28),want:516.9,tol:2e-4},
  {name:'v_rms of O₂ at 300 K ≈ 484 m/s',got:()=>M.vrms(300,32),want:483.6,tol:2e-4},
  {name:'H₂ is 4× faster than O₂ at the same T',got:()=>M.vrms(300,2)/M.vrms(300,32),want:4,tol:1e-12},
  {name:'v_p : v̄ : v_rms = 1.41 : 1.60 : 1.73',got:()=>M.vmean(300,28)/M.vp(300,28),want:Math.sqrt(4/Math.PI),tol:1e-12},
  {name:'doubling T multiplies v_rms by √2',got:()=>M.vrms(600,28)/M.vrms(300,28),want:Math.SQRT2,tol:1e-12},
  {name:'Maxwell distribution integrates to 1',got:()=>{let s=0;for(let v=0;v<5000;v+=1)s+=M.maxwell(v+.5,300,28);return s},want:1,tol:1e-4},
  {name:'…peaks at v_p',got:()=>{let b=0,bv=0;for(let v=1;v<2000;v++){const y=M.maxwell(v,300,28);if(y>b){b=y;bv=v}}return bv},want:M.vp(300,28),tol:2e-3},
  {name:'average KE at 300 K = (3/2)kT = 6.21 × 10⁻²¹ J',got:()=>M.keAvg(300)*1e21,want:6.21,tol:1e-3},
  {name:'VSCALE: simulated v_rms of N₂ at 300 K × VSCALE = 517 m/s',got:()=>M.sigma(300,28)*Math.sqrt(3)*M.VSCALE,want:M.vrms(300,28),tol:1e-12},
  {name:'…and for helium at 600 K',got:()=>M.sigma(600,4)*Math.sqrt(3)*M.VSCALE,want:M.vrms(600,4),tol:1e-12},
  {name:'simulated pressure N m σ²/V does not depend on the gas',got:()=>M.mSim(4)*M.sigma(300,4)**2/(M.mSim(28)*M.sigma(300,28)**2),want:1,tol:1e-12},
  {name:'P/P₀: double N → 2',got:()=>M.pRatio(P({N:200})),want:2,tol:1e-12},
  {name:'P/P₀: halve the volume → 2 (Boyle)',got:()=>M.pRatio(P({Lx:2})),want:2,tol:1e-12},
  {name:'P/P₀: double T → 2',got:()=>M.pRatio(P({T:600})),want:2,tol:1e-12},
  {name:'mixture N₂ + He started with equal speeds at 300 K settles at 171.4 K',got:()=>M.mixFinal(300,28,4),want:300*(1+1/7)/2,tol:1e-12},
  {name:'mean free path 1/(√2πd²n), d = 0.25, n = 100/36',got:()=>M.mfp(.25,100/36),want:1/(Math.SQRT2*Math.PI*.0625*100/36),tol:1e-12},
  {name:'air at STP: n = 2.69 × 10²⁵ per m³',got:()=>M.nSTP/1e25,want:2.687,tol:1e-3},
  {name:'…λ ≈ 61 nm with d = 3.7 × 10⁻¹⁰ m',got:()=>M.mfp(M.D_N2,M.nSTP)*1e9,want:61.2,tol:5e-3},
  {name:'monatomic C_v = 3R/2 = 12.47 J/mol K, γ = 5/3',got:()=>M.cv(3)+M.gamma(3),want:12.471+5/3,tol:1e-4},
  {name:'diatomic C_v = 5R/2 = 20.79, γ = 1.4',got:()=>M.cv(5)+M.gamma(5),want:20.785+1.4,tol:1e-4},
  {name:'C_p − C_v = R',got:()=>M.cp(5)-M.cv(5),want:8.314,tol:1e-12},
  {name:'1000 J into 1 mol of helium: ΔT = 80.2 K',got:()=>M.dT(1000,3),want:80.18,tol:1e-3},
  {name:'…into 1 mol of nitrogen: ΔT = 48.1 K',got:()=>M.dT(1000,5),want:48.11,tol:1e-3}];

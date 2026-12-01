// Physics checks for the gas pressure derivation lab. Run: node tools/check.mjs gas-pressure-derivation
import * as M from './model.js';
const gas=M.makeGas(20000,3,7),V=8,m=.1;
export default [
  {name:'one hit: Δp = 2mv_x = 2 × 0.1 × 2 = 0.4 kg·m/s',got:()=>M.dp(.1,2),want:.4,tol:1e-12},
  {name:'time between hits on A: 2l/v_x = 2 × 2/2 = 2 s',got:()=>M.dtHits(2,2),want:2,tol:1e-12},
  {name:'average force: F = Δp/Δt = mv_x²/l = 0.2 N',got:()=>M.force1(.1,2,2),want:.1*4/2,tol:1e-12},
  {name:'pressure of one molecule: F/l² = mv_x²/l³ = 0.05 Pa',got:()=>M.press1(.1,2,2),want:.05,tol:1e-12},
  {name:'double v_x: force × 4 (twice the push, twice as often)',got:()=>M.force1(.1,4,2)/M.force1(.1,2,2),want:4,tol:1e-12},
  {name:'double l: pressure ÷ 8 (force ÷ 2, area × 4)',got:()=>M.press1(.1,2,4)/M.press1(.1,2,2),want:1/8,tol:1e-12},
  {name:'N molecules: P is the sum of each one’s mv_x²/V',got:()=>M.pressN(m,V,[1,4,9]),want:(M.press1(m,1,2)+M.press1(m,2,2)+M.press1(m,3,2)),tol:1e-12},
  {name:'…= (mN/V)⟨v_x²⟩',got:()=>M.pressN(m,V,[1,4,9]),want:m*3/V*(14/3),tol:1e-12},
  {name:'many random molecules: ⟨v_x²⟩ ≈ ⅓⟨v²⟩ (20 000 molecules, 2%)',got:()=>M.avg(gas,g=>g.v[0]**2)/(M.avg(gas,g=>g.v[0]**2+g.v[1]**2+g.v[2]**2)/3),want:1,tol:.02},
  {name:'…⟨v_x²⟩ ≈ ⟨v_y²⟩ ≈ ⟨v_z²⟩',got:()=>M.avg(gas,g=>g.v[1]**2)/M.avg(gas,g=>g.v[2]**2),want:1,tol:.03},
  {name:'…v_rms comes out as set (3 m/s)',got:()=>Math.sqrt(M.avg(gas,g=>g.v[0]**2+g.v[1]**2+g.v[2]**2)),want:3,tol:.01},
  {name:'P = ⅓ρv_rms²: 50 molecules of 0.1 kg, 8 m³, v_rms 3 m/s → 1.875 Pa',got:()=>M.pressIdeal(.1,50,8,9),want:1.875,tol:1e-12},
  {name:'PV = ⅔E',got:()=>{const v2=[1,4,9,16];return M.pressIdeal(m,4,V,(30)/4)*V/M.energy(m,v2)},want:2/3,tol:1e-12},
  {name:'double v_rms: pressure × 4',got:()=>M.pressIdeal(.1,50,8,36)/M.pressIdeal(.1,50,8,9),want:4,tol:1e-12},
  {name:'real check: air (ρ = 1.29 kg/m³) at 1 atm has v_rms = √(3P/ρ) ≈ 485 m/s',got:()=>Math.sqrt(3*101325/1.29),want:485.4,tol:2e-3}];

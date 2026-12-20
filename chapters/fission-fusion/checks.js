import * as M from './model.js';
const dt=M.RX[0],ddn=M.RX[1],ddp=M.RX[2],sun=M.RX[3];
export default [
  {name:'²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + 3n balances nucleons (236 = 236)',got:()=>{const b=M.fisBalance();return b.A[0]-b.A[1]},want:0,tol:0,abs:true},
  {name:'… and charge (92 = 56 + 36)',got:()=>{const b=M.fisBalance();return b.Z[0]-b.Z[1]},want:0,tol:0,abs:true},
  {name:'about 200 MeV per fission gives 8.2 × 10¹³ J per kg of ²³⁵U',got:()=>M.perKgFis()/1e13,want:8.2,tol:.002},
  {name:'chain with k = 2: generation 10 has 2¹⁰ = 1024 fissions',got:()=>M.gen(2,10),want:1024,tol:1e-12},
  {name:'k = 1: one fission in every generation (steady)',got:()=>M.gen(1,15),want:1,tol:0},
  {name:'NCERT: ²H + ³H → ⁴He + n gives 17.59 MeV',got:()=>M.Q(dt),want:17.59,tol:.001},
  {name:'NCERT: ²H + ²H → ³He + n gives 3.27 MeV',got:()=>M.Q(ddn),want:3.27,tol:.002},
  {name:'NCERT: ²H + ²H → ³H + ¹H gives 4.03 MeV',got:()=>M.Q(ddp),want:4.03,tol:.002},
  {name:'NCERT: the Sun’s net 4 ¹H + 2e⁻ → ⁴He + 2ν + 6γ gives 26.7 MeV (from atomic masses)',got:()=>M.Q(sun),want:26.7,tol:.002},
  {name:'… written with 2e⁺ left as products it would be 4mₑc² less: about 24.7 MeV',got:()=>M.Q(sun)-4*0.000548580*M.U_MEV,want:24.69,tol:.002},
  {name:'D–T barrier from 1.44/(R₁ + R₂), R = 1.2A^(1/3): 0.44 MeV',got:()=>M.barrier(dt),want:.444,tol:.003},
  {name:'… rough temperature 2U/3k ≈ 3.4 × 10⁹ K',got:()=>M.Tneed(dt)/1e9,want:3.43,tol:.005},
  {name:'D–T fuel gives about 4 times the energy per kg of ²³⁵U',got:()=>M.perKgFus(dt)/M.perKgFis(),want:4.11,tol:.005},
  {name:'at 200 keV, D and T turn back at 7.2 fm',got:()=>M.turn(dt,200),want:7.2,tol:1e-9}];

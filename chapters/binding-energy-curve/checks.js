import * as M from './model.js';
const fe=M.byId('Fe-56');
export default [
  {name:'NCERT example: energy equivalent of 1 g of matter, 9 × 10¹³ J',got:()=>M.energyOfMass(1e-3),want:9e13,tol:1e-9},
  {name:'NCERT example: mass defect of ¹⁶O, 0.13691 u',got:()=>M.defect(8,8,15.99053),want:.13691,tol:1e-6},
  {name:'… binding energy 127.5 MeV',got:()=>M.defect(8,8,15.99053)*M.U_MEV,want:127.5,tol:.001},
  {name:'… about 7.97 MeV per nucleon, matching the table value for ¹⁶O',got:()=>M.defect(8,8,15.99053)*M.U_MEV/16,want:M.byId('O-16').b,tol:.002},
  {name:'NCERT example: density of the iron nucleus (55.85 u, A = 56) 2.29 × 10¹⁷ kg/m³',got:()=>M.density(55.85)/1e17,want:2.29,tol:.003},
  {name:'NCERT example: ⁵⁶Fe binding energy per nucleon 8.79 MeV',got:()=>fe.b,want:8.79,tol:.001},
  {name:'the curve peaks near A = 56 to 62 (iron, nickel)',got:()=>[...M.NUC].sort((a,b)=>b.b-a.b)[0].A,want:62,tol:0},
  {name:'R = 1.2 A^(1/3): ²⁷Al radius 3.6 fm',got:()=>M.radius(27),want:3.6,tol:1e-9},
  {name:'radius of ²³⁸U over ¹H is 238^(1/3) = 6.2',got:()=>M.radius(238)/M.radius(1),want:6.197,tol:.001},
  {name:'NCERT estimate: splitting A = 240 into two of 120 frees 0.9 × 240 = 216 MeV',got:()=>M.splitGain(),want:216,tol:1e-9},
  {name:'²H + ²H → ⁴He from the curve: 4(7.074 − 1.112) = 23.8 MeV',got:()=>M.joinGain(),want:23.85,tol:.001},
  {name:'⁴He sits above its neighbours ⁶Li and ⁷Li (extra-stable)',got:()=>M.byId('He-4').b>M.byId('Li-7').b&&M.byId('He-4').b>M.byId('Li-6').b?1:0,want:1,tol:0},
  {name:'⁵⁶Fe mass defect 0.528 u',got:()=>M.dm(fe),want:.5284,tol:.001}];

import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: caesium (φ₀ = 2.14 eV) threshold frequency 5.16 × 10¹⁴ Hz',got:()=>M.nu0(P({m:0})),want:5.16,tol:.001},
  {name:'… stopping potential 0.60 V needs light of 454 nm',got:()=>M.h*M.c/((2.14+.6)*M.e)*1e9,want:454,tol:.001},
  {name:'NCERT exercise: caesium with 6.0 × 10¹⁴ Hz: K_max 0.35 eV, stopping potential 0.35 V',got:()=>M.V0(P({m:0,nu:6})),want:.346,tol:.002},
  {name:'… fastest electrons at about 3.5 × 10⁵ m/s',got:()=>M.vmax(P({m:0,nu:6}))/1e5,want:3.49,tol:.005},
  {name:'NCERT exercise: threshold 3.3 × 10¹⁴ Hz, light 8.2 × 10¹⁴ Hz: cut-off voltage 2.0 V',got:()=>(8.2-3.3)*1e14*M.h/M.e,want:2.03,tol:.005},
  {name:'NCERT exercise: 7.21 × 10¹⁴ Hz ejecting electrons at 6.0 × 10⁵ m/s means a threshold of 4.74 × 10¹⁴ Hz',got:()=>M.thresholdFromSpeed(7.21e14,6e5)/1e14,want:4.74,tol:.002},
  {name:'NCERT exercise: φ₀ = 4.2 eV and 330 nm light (3.77 eV): no emission',got:()=>M.h*M.c/330e-9/M.e<4.2?1:0,want:1,tol:0},
  {name:'NCERT example: 6.0 × 10¹⁴ Hz photon has 3.98 × 10⁻¹⁹ J; a 2.0 mW beam carries 5.0 × 10¹⁵ photons/s',got:()=>2e-3/(M.h*6e14)/1e15,want:5.03,tol:.005},
  {name:'below the threshold: no current at full intensity',got:()=>M.I(P({m:0,nu:5,inten:100,V:4})),want:0,tol:0,abs:true},
  {name:'current is zero at V = −V₀ and below',got:()=>M.I(P({V:-M.V0(P({}))})),want:0,tol:1e-12,abs:true},
  {name:'saturation current ∝ intensity: doubling the intensity doubles it',got:()=>M.I(P({inten:80,V:3}))/M.I(P({inten:40,V:3})),want:2,tol:1e-12},
  {name:'V₀ does not depend on intensity',got:()=>M.V0(P({inten:10}))-M.V0(P({inten:100})),want:0,tol:0,abs:true},
  {name:'slope of V₀ against ν is h/e = 4.14 × 10⁻¹⁵ V s, the same for every metal',got:()=>((M.V0(P({m:2,nu:12}))-M.V0(P({m:2,nu:10})))/2e14)/((M.V0(P({m:4,nu:14}))-M.V0(P({m:4,nu:12})))/2e14),want:1,tol:1e-12}];

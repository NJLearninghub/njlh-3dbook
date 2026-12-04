import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: electron at 5.4 × 10⁶ m/s has λ = 0.135 nm',got:()=>M.h/(9.11e-31*5.4e6)*1e9,want:.135,tol:.002},
  {name:'… the lab reaches that speed at 83 V and gives the same λ',got:()=>M.lam(P({V:83.01}))*1e9,want:.1348,tol:.001},
  {name:'NCERT example: 150 g ball at 30 m/s has λ = 1.47 × 10⁻³⁴ m',got:()=>M.lamBall(P({}))/1e-34,want:1.47,tol:.003},
  {name:'NCERT exercise: electron through 56 V: p = 4.04 × 10⁻²⁴ kg m/s',got:()=>M.mom(P({V:56}))/1e-24,want:4.04,tol:.002},
  {name:'… λ = 0.164 nm',got:()=>M.lam(P({V:56}))*1e9,want:.164,tol:.002},
  {name:'NCERT example: electron with 120 eV: λ = 0.112 nm, matching 1.227/√V nm',got:()=>M.lam(P({V:120}))*1e9/M.lamElectronNm(120),want:1,tol:.002},
  {name:'NCERT exercise: 40 g bullet at 1.0 km/s: 1.66 × 10⁻³⁵ m',got:()=>M.lamBall(P({mb:40,vb:1000}))/1e-35,want:1.66,tol:.003},
  {name:'NCERT exercise: 60 g ball at 1.0 m/s: 1.1 × 10⁻³² m',got:()=>M.lamBall(P({mb:60,vb:1}))/1e-32,want:1.1,tol:.01},
  {name:'NCERT exercise: electron and photon of λ = 1 nm: momentum 6.63 × 10⁻²⁵ kg m/s for both',got:()=>M.h/1e-9/1e-25,want:6.63,tol:1e-9},
  {name:'… photon energy 1.24 keV',got:()=>M.h*M.c/1e-9/M.e/1000,want:1.243,tol:.002},
  {name:'… electron kinetic energy 1.51 eV',got:()=>(M.h/1e-9)**2/(2*9.11e-31)/M.e,want:1.51,tol:.005},
  {name:'λ ∝ 1/√V: four times the voltage halves λ',got:()=>M.lam(P({V:400}))/M.lam(P({V:100})),want:.5,tol:1e-12},
  {name:'same V: an alpha particle’s λ is 1/√8 of a proton’s (4 × mass, 2 × charge)',got:()=>M.lam(P({part:'a'}))/M.lam(P({part:'p'})),want:1/Math.sqrt(8),tol:1e-12},
  {name:'same kinetic energy: λ ∝ 1/√m, so the alpha has the shortest wave',got:()=>M.lamFromKE(4*1.67e-27,100)<M.lamFromKE(1.67e-27,100)&&M.lamFromKE(1.67e-27,100)<M.lamFromKE(9.11e-31,100)?1:0,want:1,tol:0}];

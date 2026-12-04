import * as M from './model.js';
export default [
  {name:'NCERT example: ground state radius 5.3 × 10⁻¹¹ m',got:()=>M.r(1)*1e-10/1e-11,want:5.29,tol:.002},
  {name:'… and speed 2.2 × 10⁶ m/s',got:()=>M.v(1)/1e6,want:2.18,tol:.002},
  {name:'NCERT exercise: ground state K = +13.6 eV, U = −27.2 eV',got:()=>M.K(1)+M.U(1),want:-13.6,tol:1e-12},
  {name:'r ∝ n²: the n = 3 orbit is 9 times the first',got:()=>M.r(3)/M.r(1),want:9,tol:1e-12},
  {name:'NCERT exercise: ground state to n = 4 needs a 12.75 eV photon of 97 nm',got:()=>M.lam(4,1),want:97.25,tol:.001},
  {name:'… frequency 3.1 × 10¹⁵ Hz',got:()=>M.nu(4,1)/1e15,want:3.08,tol:.003},
  {name:'NCERT exercise: a 12.5 eV electron beam excites hydrogen up to n = 3',got:()=>M.reach(12.5),want:3,tol:0},
  {name:'… giving lines at 102.6 nm (3→1)',got:()=>M.lam(3,1),want:102.6,tol:.001},
  {name:'… 121.6 nm (2→1)',got:()=>M.lam(2,1),want:121.6,tol:.001},
  {name:'… and 656 nm (3→2), the red hydrogen line',got:()=>M.lam(3,2),want:656.5,tol:.001},
  {name:'NCERT example: first four lines ending on n = 1: 122, 103, 97.3, 95.0 nm',got:()=>[2,3,4,5].map(n=>M.lam(n,1)).reduce((s,x,i)=>s+Math.abs(x-[121.6,102.6,97.3,95.0][i]),0),want:0,tol:.15,abs:true},
  {name:'NCERT example: classical orbit frequency in the ground state 6.6 × 10¹⁵ Hz',got:()=>1/M.period(1)/1e15,want:6.56,tol:.003},
  {name:'de Broglie: 2πrₙ = nλ with λ = h/(m vₙ) (within the rounding of a₀ and v₁)',got:()=>{const n=3,l=6.63e-34/(9.11e-31*M.v(n));return 2*Math.PI*M.r(n)*1e-10/l},want:3,tol:.006},
  {name:'ionisation energy from the ground state: 13.6 eV',got:()=>-M.E(1),want:13.6,tol:1e-12}];

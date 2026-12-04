import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'k e² = 1.44 MeV fm (k = 9 × 10⁹, e = 1.6 × 10⁻¹⁹)',got:()=>M.KE2,want:1.44,tol:1e-12},
  {name:'NCERT example: 7.7 MeV alpha on gold: closest approach about 30 fm (29.5 fm)',got:()=>M.d0(P({})),want:29.55,tol:.001},
  {name:'head on (b = 0) it comes straight back: θ = 180°',got:()=>M.theta(P({b:0})),want:180,tol:1e-12},
  {name:'b = d/2 gives θ = 90°',got:()=>M.theta(P({b:M.d0(P({}))/2})),want:90,tol:1e-12},
  {name:'the numerical path agrees with tan(θ/2) = d/2b at b = 60 fm (within 0.5°)',got:()=>M.path(P({b:60})).ang-M.theta(P({b:60})),want:0,tol:.5,abs:true},
  {name:'… and its closest approach agrees with (d/2)(1 + √(1 + (2b/d)²)) (within 1 %)',got:()=>M.path(P({b:60})).rmin/M.rmin(P({b:60})),want:1,tol:.01},
  {name:'energy is conserved: the alpha leaves as fast as it came',got:()=>M.path(P({b:30})).v/Math.sqrt(1-M.d0(P({}))/4000),want:1,tol:1e-4},
  {name:'d ∝ 1/K: doubling the energy halves the closest approach',got:()=>M.d0(P({K:7.7}))/M.d0(P({K:15.4})),want:2,tol:1e-12},
  {name:'Rutherford: counts at 10° are about 1.7 × 10⁴ times counts at 180°',got:()=>M.ruth(10)/M.ruth(180),want:1/Math.sin(5*Math.PI/180)**4,tol:1e-12},
  {name:'aluminium (Z = 13) scatters far less: b for 90° is 13/79 of gold’s',got:()=>M.bFor(P({Z:13}),90)/M.bFor(P({Z:79}),90),want:13/79,tol:1e-12}];

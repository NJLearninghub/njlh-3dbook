import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: d = 1 mm, D = 1 m, λ = 500 nm gives β = 0.5 mm',got:()=>M.beta(P({})),want:.5,tol:1e-12},
  {name:'NCERT exercise: d = 0.28 mm, D = 1.4 m, 4th bright fringe at 1.2 cm needs λ = 600 nm (β = 3 mm, 4β = 12 mm)',got:()=>M.brightY(P({d:.28,D:1.4,lam:600}),4),want:12,tol:1e-9},
  {name:'NCERT exercise: 650 nm, D = 1.2 m, d = 2 mm: 3rd bright fringe at 1.17 mm',got:()=>M.brightY(P({lam:650,D:1.2,d:2}),3),want:1.17,tol:1e-9},
  {name:'… 650 nm and 520 nm bright fringes first coincide at 1.56 mm (4 × 650 = 5 × 520)',got:()=>M.brightY(P({lam:650,D:1.2,d:2}),4)-M.brightY(P({lam:520,D:1.2,d:2}),5),want:0,tol:1e-12,abs:true},
  {name:'… and 1.56 mm is the first: no smaller orders of the two coincide',got:()=>{let c=0;for(let a=1;a<4;a++)for(let b=1;b<5;b++)if(Math.abs(650*a-520*b)<1e-9)c++;return c},want:0,tol:0},
  {name:'NCERT exercise: intensity K at path difference λ becomes K/4 at λ/3',got:()=>M.I(P({yp:.5/3}))/M.I(P({yp:.5})),want:.25,tol:1e-12},
  {name:'NCERT exercise: angular width 0.2° (λ = 600 nm) becomes 0.15° in water (n = 4/3)',got:()=>M.thetaDeg(P({lam:600,d:.172,med:'water'}))/M.thetaDeg(P({lam:600,d:.172}))*.2,want:.15,tol:1e-12},
  {name:'… and d = 0.172 mm does give 0.2° in air',got:()=>M.thetaDeg(P({lam:600,d:.172})),want:.2,tol:.001},
  {name:'path difference Δ = d y / D: 1 mm, 0.5 mm, 1 m gives 500 nm (= λ, bright)',got:()=>M.path(P({yp:.5})),want:500,tol:1e-9},
  {name:'dark fringe at Δ = λ/2: intensity zero',got:()=>M.I(P({yp:.25})),want:0,tol:1e-12,abs:true},
  {name:'bright fringe intensity is 4I₀, twice the sum of the two (energy moves, it is not created)',got:()=>M.I(P({yp:0})),want:4,tol:1e-12},
  {name:'average intensity over a fringe is 2I₀ = I₀ + I₀',got:()=>{let s=0,n=2000;for(let k=0;k<n;k++)s+=M.I(P({yp:.5*k/n}));return s/n},want:2,tol:1e-9},
  {name:'white light: the central fringe is white',got:()=>Math.min(...M.screenRGB(P({white:1}),0)),want:1,tol:1e-9}];

import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT exercise: λ = 500 nm, D = 1 m, first minimum at 2.5 mm: slit width 0.2 mm',got:()=>M.slitFromMin(500,1,2.5),want:.2,tol:1e-12},
  {name:'… and the lab puts the first minimum of a 0.2 mm slit at 2.5 mm',got:()=>M.y1(P({})),want:2.5,tol:1e-12},
  {name:'intensity is zero at the first minimum',got:()=>M.I(P({yp:2.5})),want:0,tol:1e-12,abs:true},
  {name:'… and at the second minimum, a·y/D = 2λ',got:()=>M.I(P({yp:5})),want:0,tol:1e-12,abs:true},
  {name:'central maximum is 2λD/a = 5 mm wide, twice a secondary maximum (λD/a)',got:()=>M.width(P({}))/(M.y1(P({}))),want:2,tol:1e-12},
  {name:'first secondary maximum near 1.43 λ/a (NCERT rounds to 1.5 λ/a)',got:()=>M.secMax()/Math.PI,want:1.4303,tol:.0001},
  {name:'… with only 4.7 % of the central intensity',got:()=>{const x=M.secMax();return(Math.sin(x)/x)**2},want:.0472,tol:.001},
  {name:'NCERT example: slits 1 mm apart; slit width 0.2 mm puts 10 fringe widths in the central maximum',got:()=>M.width(P({a:.2,d:1}))/M.y1(P({a:1})),want:10,tol:1e-12},
  {name:'… in the two-slit pattern the envelope kills the fringe at the first single-slit minimum',got:()=>M.I(P({two:1,a:.2,d:1,yp:2.5})),want:0,tol:1e-12,abs:true},
  {name:'narrower slit, wider spread: halving a doubles y₁',got:()=>M.y1(P({a:.1}))/M.y1(P({a:.2})),want:2,tol:1e-12},
  {name:'sin θ₁ = λ/a: 500 nm through 0.2 mm gives 0.143°',got:()=>M.theta1(P({})),want:.1432,tol:.001}];

import * as M from './model.js';
export default [
  {name:'a_c = v²/r (v = 2, r = 1.5)',got:()=>M.ac({v:2,r:1.5}),want:2.6667,tol:1e-4},
  {name:'step 4: v = 4 → a_c = 10.7',got:()=>M.ac({v:4,r:1.5}),want:10.667,tol:1e-4},
  {name:'quiz: 5 m/s on 20 m → 1.25 m/s²',got:()=>M.ac({v:5,r:20}),want:1.25,tol:1e-12},
  {name:'T = 2πr/v and ω = 2π/T',got:()=>M.omega({v:3,r:1.5})*M.period({v:3,r:1.5}),want:2*Math.PI,tol:1e-12},
];

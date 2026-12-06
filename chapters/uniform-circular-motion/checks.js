import * as M from './model.js';
export default [
  {name:'a_c = v²/r (v = 2, r = 1.5)',got:()=>M.ac({v:2,r:1.5}),want:2.6667,tol:1e-4},
  {name:'step 4: v = 4 → a_c = 10.7',got:()=>M.ac({v:4,r:1.5}),want:10.667,tol:1e-4},
  {name:'quiz: 5 m/s on 20 m → 1.25 m/s²',got:()=>M.ac({v:5,r:20}),want:1.25,tol:1e-12},
  {name:'T = 2πr/v and ω = 2π/T',got:()=>M.omega({v:3,r:1.5})*M.period({v:3,r:1.5}),want:2*Math.PI,tol:1e-12},
  {name:'NCERT example: insect, r = 12 cm, 7 turns in 100 s → a_c = 2.3 cm/s²',got:()=>{const w=2*Math.PI*7/100,r=.12;return M.ac({v:w*r,r})*100},want:2.32,tol:2e-3},
  {name:'step 6: F = mv²/r = 1.2 N (0.2 kg, 3 m/s, 1.5 m)',got:()=>M.readouts({m:.2,v:3,r:1.5}).F,want:1.2,tol:1e-12},
  {name:'double r at fixed v → T doubles',got:()=>M.period({v:3,r:3})/M.period({v:3,r:1.5}),want:2,tol:1e-12},
  {name:'limit: r → large at fixed v, a_c → 0 (straight line)',got:()=>M.ac({v:3,r:1e9}),want:0,tol:1e-6,abs:true},
];

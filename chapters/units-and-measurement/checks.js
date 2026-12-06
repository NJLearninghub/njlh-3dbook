import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'vernier: D = 23.4 mm → main scale 23 mm',got:()=>M.vernier(P({})).msr,want:23,tol:0},
  {name:'vernier: matching line 4',got:()=>M.vernier(P({})).n,want:4,tol:0},
  {name:'vernier: zero error +0.3 → observed 23.7 mm',got:()=>M.vernier(P({zero:.3})).obs,want:23.7,tol:1e-9},
  {name:'vernier: corrected = observed − zero error = 23.4 mm',got:()=>M.vernier(P({zero:.3})).corr,want:23.4,tol:1e-9},
  {name:'vernier: negative zero error −0.2 → observed 23.2 mm',got:()=>M.vernier(P({zero:-.2})).obs,want:23.2,tol:1e-9},
  {name:'screw gauge: least count 0.01 mm',got:()=>M.LCS,want:.01,tol:1e-12},
  {name:'screw gauge: d = 0.82 mm → sleeve 0.5 mm',got:()=>M.screw(P({})).lin,want:.5,tol:1e-12},
  {name:'screw gauge: d = 0.82 mm → thimble 32',got:()=>M.screw(P({})).n,want:32,tol:0},
  {name:'screw gauge: d = 1.27 mm → sleeve 1.0, thimble 27',got:()=>{const s=M.screw(P({d:1.27}));return s.lin*100+s.n},want:127,tol:0},
  {name:'sig figs: 0.0234 → 3',got:()=>M.sigfigs('0.0234'),want:3,tol:0},
  {name:'sig figs: 5.0 → 2',got:()=>M.sigfigs('5.0'),want:2,tol:0},
  {name:'sig figs: 0.0006032 → 4 (NCERT)',got:()=>M.sigfigs('0.0006032'),want:4,tol:0},
  {name:'sig figs: 0.2370 → 4 (NCERT)',got:()=>M.sigfigs('0.2370'),want:4,tol:0},
  {name:'volume: D = 2.34 cm, h = 5.0 cm → 21.50 cm³',got:()=>M.vol(P({})),want:21.5026,tol:1e-5},
  {name:'volume written to 2 s.f. = 22',got:()=>+M.toSig(M.vol(P({})),2),want:22,tol:0},
  {name:'volume with h = 12.5 cm to 3 s.f. = 53.8',got:()=>+M.toSig(M.vol(P({h:12.5})),3),want:53.8,tol:0},
  {name:'pendulum: l = 1 m → T = 2.01 s',got:()=>M.T(P({mode:'pendulum'})),want:2.007,tol:1e-3},
  {name:'pendulum: 4 × l → 2 × T',got:()=>M.T(P({l:2}))/M.T(P({l:.5})),want:2,tol:1e-12},
  {name:'pendulum: mass does not change T',got:()=>M.T(P({m:1}))/M.T(P({m:.05})),want:1,tol:1e-12},
  {name:'pendulum: T ÷ √(l/g) = 2π',got:()=>M.T(P({l:1.3,g:3}))/Math.sqrt(1.3/3),want:2*Math.PI,tol:1e-12},
];

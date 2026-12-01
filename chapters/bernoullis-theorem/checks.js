import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'wing lift ≈ 1.5 × 10³ N',got:()=>M.lift(P(M.EX914)).F,want:1512.9,tol:1e-3,src:'NCERT XI Ch 9 exercise (aeroplane wing)'},
  {name:'pipe: P + ½ρv² + ρgh equal at both ends',got:()=>{const s=M.pipe(P({}));return s.t1-s.t2},want:0,tol:1e-9,abs:true},
  {name:'Torricelli: open tank v = √(2gh)',got:()=>M.tank(P({hT:1.8,PT:0})).v,want:Math.sqrt(2*9.8*1.8),tol:1e-12},
  {name:'level pipe, same area → same pressure',got:()=>{const s=M.pipe(P({r1:2,r2:2,h1:1,h2:1}));return s.P1-s.P2},want:0,tol:1e-9,abs:true},
];

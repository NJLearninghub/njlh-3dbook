import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'R = u² sin2θ / g (u = 20, θ = 30°)',got:()=>M.ideal(20,30,9.8).R,want:400*Math.sin(Math.PI/3)/9.8,tol:1e-12},
  {name:'R max at 45° = u²/g',got:()=>M.ideal(20,45,9.8).R,want:400/9.8,tol:1e-12},
  {name:'30° and 60° give the same range (h = 0)',got:()=>M.ideal(20,30,9.8).R-M.ideal(20,60,9.8).R,want:0,tol:1e-9,abs:true},
  {name:'time to top = half of T (h = 0)',got:()=>{const a=M.ideal(20,40,9.8);return a.tTop/a.T},want:.5,tol:1e-12},
  {name:'quiz: 4.9 m table → t = 1 s',got:()=>M.ideal(3,0,9.8,4.9).T,want:1,tol:1e-12},
  {name:'sampled ideal path lands at R',got:()=>{const s=M.summary(M.path(P({u:20,th:45}),'ideal'));return s.R/M.ideal(20,45,9.8).R},want:1,tol:1e-9},
  {name:'drag shortens range (real < ideal)',got:()=>M.summary(M.path(P({u:30,th:45}),'real')).R<M.ideal(30,45,9.8).R?1:0,want:1,tol:0},
  {name:'slow throw (u = 2 m/s): drag effect under 1%',got:()=>M.summary(M.path(P({u:2,th:45}),'real')).R/M.ideal(2,45,9.8).R,want:1,tol:.01},
];

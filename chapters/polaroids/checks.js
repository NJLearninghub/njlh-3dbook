import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'unpolarised light: one polaroid passes half, whatever its angle',got:()=>M.I1(),want:.5,tol:1e-12},
  {name:'Malus: P2 parallel to P1 passes all of I₁',got:()=>M.out(P({th:0})),want:.5,tol:1e-12},
  {name:'Malus: P2 at 60° passes I₁/4 = I₀/8',got:()=>M.out(P({th:60})),want:.125,tol:1e-12},
  {name:'crossed polaroids (90°) pass nothing',got:()=>M.out(P({th:90})),want:0,tol:1e-12,abs:true},
  {name:'turning P2 a full circle: dark twice (90° and 270°), bright at 0° and 180°',got:()=>M.out(P({th:270}))+Math.abs(M.out(P({th:180}))-.5),want:0,tol:1e-12,abs:true},
  {name:'NCERT exercise: P3 at 45° between crossed P1 and P2: after P1 I₀/2',got:()=>M.I1(),want:.5,tol:1e-12},
  {name:'… after P3 I₀/4',got:()=>M.I3(P({mid:1,th:90,th3:45})),want:.25,tol:1e-12},
  {name:'… after P2 I₀/8',got:()=>M.out(P({mid:1,th:90,th3:45})),want:.125,tol:1e-12},
  {name:'NCERT example: a sheet turning between crossed polaroids gives (I₁/4) sin²2θ',got:()=>{let e=0;for(let t=0;t<=180;t+=7.5)e=Math.max(e,Math.abs(M.out(P({mid:1,th:90,th3:t}))-M.midCrossed(t)));return e},want:0,tol:1e-12,abs:true},
  {name:'… largest at θ = 45°, I₁/4',got:()=>{let b=0,bt=0;for(let t=0;t<=90;t+=.5){const v=M.midCrossed(t);if(v>b){b=v;bt=t}}return bt},want:45,tol:1e-12},
  {name:'… and zero when P3 lines up with P1 or P2',got:()=>M.midCrossed(0)+M.midCrossed(90),want:0,tol:1e-12,abs:true}];

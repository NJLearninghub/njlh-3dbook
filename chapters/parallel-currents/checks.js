import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'field of a at b: 10 A, 10 cm → 2 × 10⁻⁵ T',got:()=>M.Ba(P({})),want:2e-5,tol:1e-12},
  {name:'force per metre: 10 A, 10 A, 10 cm → 2 × 10⁻⁴ N/m',got:()=>M.fPer(P({})),want:2e-4,tol:1e-12},
  {name:'NCERT exercise: 8 A, 5 A, 4 cm, 10 cm section → 2 × 10⁻⁵ N',got:()=>M.F(P({Ia:8,Ib:5,d:4,L:10})),want:2e-5,tol:1e-12},
  {name:'ampere: 1 A, 1 A, 1 m → 2 × 10⁻⁷ N/m',got:()=>M.fPer(P({Ia:1,Ib:1,d:100})),want:2e-7,tol:1e-12},
  {name:'like currents attract: force on b points to a (x < 0)',got:()=>Math.sign(M.forces(P({same:true})).onB),want:-1,tol:0},
  {name:'unlike currents repel: force on b points away from a',got:()=>Math.sign(M.forces(P({same:false})).onB),want:1,tol:0},
  {name:'Newton’s third law: onA + onB = 0 with unequal currents',got:()=>{const f=M.forces(P({Ia:20,Ib:5}));return f.onA+f.onB},want:0,tol:1e-18,abs:true},
  {name:'I_b·B_a = I_a·B_b',got:()=>{const p=P({Ia:20,Ib:5});return p.Ib*M.Ba(p)/(p.Ia*M.Bb(p))},want:1,tol:1e-12},
  {name:'double d → force halves',got:()=>M.fPer(P({d:5}))/M.fPer(P({d:10})),want:2,tol:1e-12},
  {name:'quiz: double both currents and d → 2 times',got:()=>M.fPer(P({Ia:20,Ib:20,d:20}))/M.fPer(P({})),want:2,tol:1e-12},
];

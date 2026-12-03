// Physics checks for cells and Kirchhoff's rules. Run: node tools/check.mjs kirchhoffs-rules
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: 10 V cell, r = 3 Ω, current 0.5 A → R = 17 Ω (the lab gives 0.5 A at R = 17 Ω)',got:()=>M.solve(P({})).I,want:.5,tol:1e-12,src:'NCERT XII Ch 3'},
  {name:'…terminal voltage 8.5 V',got:()=>M.solve(P({})).V1,want:8.5,tol:1e-12},
  {name:'NCERT exercise: 12 V battery, r = 0.4 Ω → largest current (short circuit) 30 A',got:()=>M.solve(P({E1:12,r1:.4,R:0})).I,want:30,tol:1e-12},
  {name:'NCERT exercise: six 2.0 V cells (0.015 Ω each) in series on 8.5 Ω → 1.4 A',got:()=>M.solve(P({E1:12,r1:.09,R:8.5})).I,want:1.397,tol:1e-3},
  {name:'…terminal voltage 11.9 V',got:()=>M.solve(P({E1:12,r1:.09,R:8.5})).V1,want:11.87,tol:1e-3},
  {name:'NCERT exercise: 8 V battery (0.5 Ω) charged from 120 V through 15.5 Ω → its terminal voltage is 11.5 V',got:()=>M.solve(P({mode:'series',E1:120,r1:0,E2:8,r2:.5,R:15.5,rev:true})).V2,want:11.5,tol:1e-12},
  {name:'…charging current 7 A',got:()=>M.solve(P({mode:'series',E1:120,r1:0,E2:8,r2:.5,R:15.5,rev:true})).I,want:7,tol:1e-12},
  {name:'NCERT exercise: 1.5 V (0.2 Ω) and 2.0 V (0.3 Ω) in parallel → ε_eq = 1.7 V',got:()=>M.solve(P({mode:'parallel',E1:1.5,r1:.2,E2:2,r2:.3,R:1.58})).Eeq,want:1.7,tol:1e-12},
  {name:'…r_eq = 0.12 Ω',got:()=>M.solve(P({mode:'parallel',E1:1.5,r1:.2,E2:2,r2:.3})).req,want:.12,tol:1e-12},
  {name:'…and the three-branch solution agrees: I through R = ε_eq/(R + r_eq)',got:()=>M.solve(P({mode:'parallel',E1:1.5,r1:.2,E2:2,r2:.3,R:1.58})).I3,want:1,tol:1e-12},
  {name:'worked network: 12 V with 2 Ω, 6 V with 3 Ω, 6 Ω between → I1 = 2 A',got:()=>M.solve(P({mode:'parallel',E1:12,r1:2,E2:6,r2:3,R:6})).I1,want:2,tol:1e-12},
  {name:'…I2 = −2/3 A (the 6 V cell is being charged)',got:()=>M.solve(P({mode:'parallel',E1:12,r1:2,E2:6,r2:3,R:6})).I2,want:-2/3,tol:1e-12},
  {name:'Kirchhoff: junction and both loop sums are zero (random values)',got:()=>{const r=M.rules(P({mode:'parallel',E1:7.3,r1:1.7,E2:3.1,r2:.6,R:4.4}));return Math.abs(r.junction)+Math.abs(r.loop1)+Math.abs(r.loop2)},want:0,tol:1e-12,abs:true},
  {name:'series loop sum is zero',got:()=>Math.abs(M.rules(P({mode:'series',E1:4,r1:.3,E2:1.5,r2:.7,R:2.2})).loop1),want:0,tol:1e-12,abs:true},
  {name:'limiting case: two identical cells in parallel → same emf, half the internal resistance',got:()=>{const s=M.solve(P({mode:'parallel',E1:2,r1:.4,E2:2,r2:.4}));return s.Eeq+s.req},want:2.2,tol:1e-12},
  {name:'limiting case: open circuit (R huge) → terminal voltage = emf',got:()=>M.solve(P({E1:9,r1:2,R:1e12})).V1,want:9,tol:1e-9}];

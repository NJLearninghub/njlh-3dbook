// Physics checks for the Wheatstone bridge and metre bridge. Run: node tools/check.mjs wheatstone-bridge
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const ex={mode:'wheat',P:100,Q:10,S:5,R:60,G:15,E:10};
export default [
  {name:'balanced bridge P/Q = R/S (10/20 = 15/30) → no galvanometer current',got:()=>Math.abs(M.solve(P({})).Ig),want:0,tol:1e-12,abs:true},
  {name:'…and B, D at the same potential',got:()=>{const s=M.solve(P({}));return Math.abs(s.VB-s.VD)},want:0,tol:1e-12,abs:true},
  {name:'NCERT example: arms AB 100, BC 10, CD 5, DA 60 Ω, G = 15 Ω, 10 V across AC → I_g = 4.87 mA',got:()=>Math.abs(M.solve(P(ex)).Ig)*1e3,want:4.87,tol:2e-3,src:'NCERT XII Ch 3, Wheatstone bridge example'},
  {name:'…and it flows from B to D (B is at the higher potential here)',got:()=>Math.sign(M.solve(P(ex)).Ig),want:1,tol:0,abs:true},
  {name:'KCL at B: I_P = I_Q + I_g',got:()=>{const s=M.solve(P(ex));return Math.abs(s.IP-s.IQ-s.Ig)},want:0,tol:1e-12,abs:true},
  {name:'KCL at D: I_R + I_g = I_S',got:()=>{const s=M.solve(P(ex));return Math.abs(s.IR+s.Ig-s.IS)},want:0,tol:1e-12,abs:true},
  {name:'balance does not depend on G or E',got:()=>Math.abs(M.solve(P({G:500,E:3})).Ig),want:0,tol:1e-12,abs:true},
  {name:'cell and galvanometer interchanged at balance → still no current',got:()=>Math.abs(M.solve(P({swap:true})).Ig),want:0,tol:1e-12,abs:true},
  {name:'…but not when unbalanced (swapped bridge carries a current)',got:()=>Math.abs(M.solve(P({...ex,swap:true})).Ig)>1e-4?1:0,want:1,tol:0,abs:true},
  {name:'NCERT exercise: metre bridge balances at 39.5 cm with Y = 12.5 Ω → X = 8.16 Ω',got:()=>12.5*39.5/60.5,want:8.16,tol:1e-3},
  {name:'…and the lab with X = 8.16 Ω balances at 39.5 cm',got:()=>M.lBalance(P({mode:'metre',X:8.16,Y:12.5})),want:39.5,tol:1e-3},
  {name:'…no galvanometer current with the jockey at the balance point',got:()=>{const p=P({mode:'metre',X:8.16,Y:12.5});p.l=M.lBalance(p);return Math.abs(M.solve(p).Ig)},want:0,tol:1e-12,abs:true},
  {name:'…X and Y interchanged → balance at 60.5 cm',got:()=>M.lBalance(P({mode:'metre',X:8.16,Y:12.5,xy:true})),want:60.5,tol:1e-3},
  {name:'NCERT example: R = 6.86 Ω, S = 13.5 Ω → null point 33.7 cm',got:()=>M.lBalance(P({mode:'metre',X:6.86,Y:13.5})),want:33.7,tol:1e-3},
  {name:'…12 Ω in parallel with S → null point 51.9 cm',got:()=>M.lBalance(P({mode:'metre',X:6.86,Y:13.5,shunt:true})),want:51.9,tol:1e-3},
  {name:'jockey past the null point reverses the galvanometer current',got:()=>{const p=P({mode:'metre',X:8.16,Y:12.5});const a=M.solve({...p,l:30}).Ig,b=M.solve({...p,l:50}).Ig;return Math.sign(a)*Math.sign(b)},want:-1,tol:0,abs:true},
  {name:'limiting case: no galvanometer (G → ∞) → V_B − V_D = E[Q/(P + Q) − S/(R + S)]',got:()=>{const s=M.solve(P({...ex,G:1e12}));return s.VB-s.VD},want:10*(10/110-5/65),tol:1e-6}];

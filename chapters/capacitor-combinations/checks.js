// Physics checks for combinations of capacitors. Run: node tools/check.mjs capacitor-combinations
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT exercise: three 9 pF in series → 3 pF',got:()=>M.solve(P({mode:'series'})).Ceq*1e12,want:3,tol:1e-12,src:'NCERT XII Ch 2 exercise'},
  {name:'…across 120 V, the voltage on each is 40 V',got:()=>M.solve(P({mode:'series'})).caps[1].V,want:40,tol:1e-12},
  {name:'NCERT exercise: 2, 3 and 4 pF in parallel → 9 pF',got:()=>M.solve(P({mode:'parallel',c1:2,c2:3,c3:4,V:100})).Ceq*1e12,want:9,tol:1e-12},
  {name:'…at 100 V the charges are 200, 300, 400 pC (check the 400)',got:()=>M.solve(P({mode:'parallel',c1:2,c2:3,c3:4,V:100})).caps[2].Q*1e12,want:400,tol:1e-12},
  {name:'NCERT exercise: 600 pF at 200 V joined to an uncharged 600 pF → 6 × 10⁻⁶ J lost',got:()=>M.shareLoss(P({mode:'share',s1:6,s2:6,V:200})),want:6e-6,tol:1e-12},
  {name:'…and both end at 100 V',got:()=>M.solve(P({mode:'share',s1:6,s2:6,V:200,shared:true})).caps[1].V,want:100,tol:1e-12},
  {name:'sharing conserves charge (unequal capacitors)',got:()=>{const p=P({mode:'share',s1:3,s2:7,V:150}),a=M.solve(p,false),b=M.solve(p,true);return (b.caps[0].Q+b.caps[1].Q)/a.caps[0].Q},want:1,tol:1e-12},
  {name:'sharing loss = C1C2V²/2(C1 + C2)',got:()=>{const p=P({mode:'share',s1:3,s2:7,V:150});return M.shareLoss(p)/(300e-12*700e-12*150**2/(2*1000e-12))},want:1,tol:1e-12},
  {name:'unequal series 2, 3, 6 pF at 120 V → 1 pF; the 2 pF gets 60 V (smallest C, largest V)',got:()=>M.solve(P({c1:2,c2:3,c3:6})).caps[0].V,want:60,tol:1e-12},
  {name:'series: the voltages add up to the battery voltage',got:()=>M.solve(P({c1:2,c2:5,c3:11,V:90})).caps.reduce((a,c)=>a+c.V,0),want:90,tol:1e-12},
  {name:'mixed 6 pF + (4 ∥ 8) pF → 4 pF; at 60 V, 40 V on C1',got:()=>{const s=M.solve(P({mode:'mixed',c1:6,c2:4,c3:8,V:60}));return s.Ceq*1e12*100+s.caps[0].V},want:440,tol:1e-12},
  {name:'…and Q2 + Q3 = Q1 (charge between them is conserved)',got:()=>{const c=M.solve(P({mode:'mixed',c1:6,c2:4,c3:8,V:60})).caps;return (c[1].Q+c[2].Q)/c[0].Q},want:1,tol:1e-12},
  {name:'energy: the sum over the capacitors = ½ C_eq V² (series)',got:()=>{const p=P({c1:2,c2:3,c3:6});return M.Utot(p)/(.5*M.solve(p).Ceq*p.V**2)},want:1,tol:1e-12},
  {name:'two equal capacitors: parallel stores 4 times the energy of series at the same V',got:()=>M.Utot(P({mode:'parallel',n:2,c1:10,c2:10,V:100}))/M.Utot(P({mode:'series',n:2,c1:10,c2:10,V:100})),want:4,tol:1e-12},
  {name:'limiting case: a huge capacitor in series hardly matters',got:()=>M.solve(P({n:2,c1:5,c2:5e9})).Ceq*1e12,want:5,tol:1e-8}];

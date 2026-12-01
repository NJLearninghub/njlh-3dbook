// Physics checks for the thermal properties lab. Run: node tools/check.mjs thermal-properties-of-matter
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const S='NCERT Physics XI Ch 10 (from memory, check)';
export default [
  {name:'1 m of iron heated 100 K grows αL₀ΔT = 1.2 mm',got:()=>M.rod(P({})).dL*1e3,want:1.2,tol:1e-12},
  {name:'double the length → double the growth',got:()=>M.rod(P({L0:2})).dL/M.rod(P({})).dL,want:2,tol:1e-12},
  {name:'aluminium grows 25/12 as much as iron',got:()=>M.rod(P({mat:'alu'})).dL/M.rod(P({})).dL,want:25/12,tol:1e-12},
  {name:'volume coefficient γ = 3α',got:()=>M.rod(P({})).gamma/M.rod(P({})).a,want:3,tol:1e-12},
  {name:'cooling (ΔT < 0) shortens the rod',got:()=>Math.sign(M.rod(P({dT:-50})).dL),want:-1,tol:0},
  {name:'bimetal brass–iron, ΔT = 100 K: curvature 1.5ΔαΔT/h = 0.9 per m',got:()=>M.bimetal(P({})).k,want:.9,tol:1e-9},
  {name:'…10 cm strip: tip moves kL²/2 = 4.5 mm',got:()=>M.bimetal(P({})).tip*1e3,want:4.5,tol:1e-9},
  {name:'…cooled instead: bends the other way',got:()=>Math.sign(M.bimetal(P({dT:-50})).k),want:-1,tol:0},
  {name:'100 g ice, −20 → 0 °C: 4.2 kJ',got:()=>M.stages(P({})).q[0],want:4200,tol:1e-12},
  {name:'…melting: mL_f = 33.3 kJ',got:()=>M.stages(P({})).q[1],want:33300,tol:1e-12},
  {name:'…water 0 → 100 °C: 41.86 kJ',got:()=>M.stages(P({})).q[2],want:41860,tol:1e-12},
  {name:'…boiling: mL_v = 226 kJ, 5.4 times the warming',got:()=>M.stages(P({})).q[3]/M.stages(P({})).q[2],want:5.399,tol:1e-3},
  {name:'temperature stays at 0 °C halfway through melting',got:()=>M.heatState(P({}),4200+16650).T,want:0,tol:0,abs:true},
  {name:'…and the ice is half melted',got:()=>M.heatState(P({}),4200+16650).melt,want:.5,tol:1e-12},
  {name:'water at 50 °C after 4.2 + 33.3 + 20.93 kJ',got:()=>M.heatState(P({}),4200+33300+20930).T,want:50,tol:1e-9},
  {name:'1000 W heater: whole run takes 305 s',got:()=>M.stages(P({})).total/1000,want:305.36,tol:1e-9},
  {name:'calorimetry: 47 g aluminium at 100 °C into 250 g water (20 °C) in a 140 g copper can → 23.0 °C',got:()=>M.mix(P({})).Tf,want:22.96,tol:1e-3,src:S},
  {name:'…heat lost by the metal = heat gained by water and can',got:()=>{const m=M.mix(P({}));return m.Q/(m.C2*(m.Tf-20))},want:1,tol:1e-12},
  {name:'…NCERT way round: 23 °C measured → c_Al ≈ 0.911 kJ/kg K (c_water 4180)',got:()=>M.cFrom(.047,.25,23,4180)/1e3,want:.911,tol:2e-3,src:S},
  {name:'iron (100 °C end) + brass (0 °C end): junction (K₁T₁ + K₂T₂)/(K₁ + K₂) = 42.0 °C',got:()=>M.bars(P({})).Tj,want:42.02,tol:1e-3,src:S},
  {name:'…in kelvin: 315 K',got:()=>M.bars(P({})).Tj+273,want:315,tol:1e-3,src:S},
  {name:'…equivalent K = 2K₁K₂/(K₁ + K₂) = 91.6 W/m K',got:()=>M.bars(P({})).Keq,want:91.6,tol:1e-3,src:S},
  {name:'…heat current 916 W',got:()=>M.bars(P({})).H,want:916,tol:1e-3,src:S},
  {name:'…same current through the brass: K₂A(T_j − 0)/L',got:()=>{const b=M.bars(P({}));return 109*.02*b.Tj/.1/b.H},want:1,tol:1e-12},
  {name:'swap the bars: junction moves to 58.0 °C',got:()=>M.bars(P({b1:'brass',b2:'iron'})).Tj,want:57.98,tol:1e-3},
  {name:'cooling pan 94 → 86 °C in 2 min (room 20 °C)',got:()=>M.cool(P({T0:94}),2),want:86,tol:1e-12,src:S},
  {name:'…then 71 → 69 °C takes 42 s',got:()=>Math.log(51/49)/M.defaults.kc*60,want:42,tol:2e-3,src:S},
  {name:'rate ∝ excess temperature: 55 °C cools half as fast as 90 °C',got:()=>M.coolRate(P({}),55)/M.coolRate(P({}),90),want:.5,tol:1e-12}];

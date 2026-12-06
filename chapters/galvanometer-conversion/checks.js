import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: 60 Ω galvanometer in a 3 V, 3 Ω circuit → 0.048 A',got:()=>M.ammeter(P({shunt:false})).I,want:3/63,tol:1e-12},
  {name:'NCERT example: with a 0.02 Ω shunt → 0.99 A',got:()=>M.ammeter(P({shunt:true,S:.02})).I,want:.9934,tol:1e-3},
  {name:'NCERT example: ideal ammeter → 1 A',got:()=>M.ammeter(P({})).ideal,want:1,tol:1e-12},
  {name:'ammeter resistance with shunt ≈ S',got:()=>M.Ra(P({S:.02})),want:.02,tol:1e-3},
  {name:'shunt for 10 A: S = IgG/(I − Ig) = 0.006 Ω',got:()=>M.shuntFor(P({}),10),want:.006,tol:1e-3},
  {name:'range with S from shuntFor(1 A) is 1 A',got:()=>M.rangeA(P({S:M.shuntFor(P({}),1)})),want:1,tol:1e-12},
  {name:'coil and shunt share the voltage: ig·G = is·S',got:()=>{const a=M.ammeter(P({S:.05}));return a.ig*60/(a.is*.05)},want:1,tol:1e-12},
  {name:'series R for a 5 V voltmeter = 4940 Ω',got:()=>M.seriesFor(P({}),5),want:4940,tol:1e-12},
  {name:'voltmeter range with R = 4940 Ω is 5 V',got:()=>M.rangeV(P({Rs:4940})),want:5,tol:1e-12},
  {name:'voltmeter across R₂ (6 V, 1 kΩ + 1 kΩ, Rv = 5 kΩ) reads 2.727 V',got:()=>M.voltmeter(P({mode:'V'})).V,want:6*(1000*5000/6000)/(1000+1000*5000/6000),tol:1e-12},
  {name:'step 6: Rv = 100 kΩ → reads 2.985 V',got:()=>M.voltmeter(P({mode:'V',Rs:99940})).V,want:2.985,tol:1e-3},
  {name:'limit: very large Rv → reads the true 3 V',got:()=>M.voltmeter(P({mode:'V',Rs:1e12})).V,want:3,tol:1e-6},
  {name:'limit: S → 0 → ammeter reads the ideal current',got:()=>M.ammeter(P({S:1e-9})).I,want:1,tol:1e-6},
  {name:'quiz: 100 Ω, 1 mA → 9900 Ω for 10 V',got:()=>M.seriesFor(P({G:100}),10),want:9900,tol:1e-12},
];

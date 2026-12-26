// Physics checks for the parallel-plate capacitor. Run: node tools/check.mjs parallel-plate-capacitor
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const Afor=(Cp,dmm)=>Cp*1e-12*dmm*1e-3/M.EPS0*1e4;          // plate area (cm²) that gives Cp pF at gap d mm
export default [
  {name:'NCERT exercise: plates 6 × 10⁻³ m², 3 mm apart → C = 17.7 pF',got:()=>M.C(P({}))*1e12,want:17.71,tol:2e-3,src:'NCERT XII Ch 2 exercise'},
  {name:'…charge on it at 100 V = 1.77 × 10⁻⁹ C',got:()=>M.state(P({})).Q,want:1.771e-9,tol:2e-3},
  {name:'…3 mm mica sheet (K = 6) put in, battery still connected → C = 106 pF',got:()=>M.C(P({ins:1}))*1e12,want:106.2,tol:2e-3},
  {name:'…and Q = 1.06 × 10⁻⁸ C',got:()=>M.state(P({ins:1})).Q,want:1.062e-8,tol:2e-3},
  {name:'…battery disconnected first → Q stays 1.77 × 10⁻⁹ C',got:()=>M.state(P({ins:1,batt:false,Qlock:1771})).Q,want:1.771e-9,tol:1e-3},
  {name:'…and V falls to 16.7 V',got:()=>M.state(P({ins:1,batt:false,Qlock:M.C(P({}))*100*1e12})).V,want:16.67,tol:2e-3},
  {name:'NCERT exercise: 8 pF in air, gap halved and filled with K = 6 → 96 pF',got:()=>M.C(P({A:Afor(8,3),d:1.5,t:1.5,K:6,ins:1}))*1e12,want:96,tol:1e-9},
  {name:'NCERT exercise: 12 pF charged to 50 V stores 1.5 × 10⁻⁸ J',got:()=>M.U(P({A:Afor(12,3),d:3,V0:50})),want:1.5e-8,tol:1e-9},
  {name:'NCERT example: slab of thickness 3d/4 → C = 4K/(K + 3) × C0',got:()=>{const p=P({d:4,t:3,K:6,ins:1});return M.C(p)/M.C0(p)},want:24/9,tol:1e-12},
  {name:'slab half way in (full thickness) → two capacitors in parallel, C = C0 (1 + K)/2',got:()=>{const p=P({ins:.5});return M.C(p)/M.C0(p)},want:3.5,tol:1e-12},
  {name:'limiting case: K = 1 changes nothing',got:()=>{const p=P({K:1,t:2,ins:.7});return M.C(p)/M.C0(p)},want:1,tol:1e-12},
  {name:'limiting case: a very thin slab changes nothing',got:()=>{const p=P({t:1e-9,ins:1});return M.C(p)/M.C0(p)},want:1,tol:1e-9},
  {name:'Gauss: in the air beside the slab E = σ/ε0; in the slab E/K; and E·(d − t) + (E/K)·t = V',got:()=>{const p=P({d:4,t:3,ins:1}),f=M.fields(p);return (f.Eair*1e-3+f.Eslab*3e-3)/M.state(p).V+Math.abs(f.Eair-f.sigIn/M.EPS0)/f.Eair},want:1,tol:1e-12},
  {name:'bound charge on the slab’s faces σb = σ (1 − 1/K)',got:()=>{const f=M.fields(P({ins:1}));return f.sigB/f.sigIn},want:5/6,tol:1e-12},
  {name:'energy density: ½ ε0 E² × (A d) = ½ CV²',got:()=>{const p=P({}),f=M.fields(p);return .5*M.EPS0*f.Eout**2*60e-4*3e-3/M.U(p)},want:1,tol:1e-12},
  {name:'battery connected: slab in → U becomes K times larger',got:()=>M.U(P({ins:1}))/M.U(P({})),want:6,tol:1e-12},
  {name:'battery disconnected: slab in → U becomes K times smaller',got:()=>{const q=M.C(P({}))*100*1e12;return M.U(P({ins:1,batt:false,Qlock:q}))/M.U(P({batt:false,Qlock:q}))},want:1/6,tol:1e-12},
  {name:'readout: thin slab (d = 4 mm, t = 3 mm, K = 6, 100 V) shows E in the air layer = 6.67 × 10⁴ V/m, K times E in the slab',got:()=>{const r=M.readouts(P({d:4,t:3,ins:1}));return +(r.Ea.replace(' × 10⁴','e4'))/ +(r.Ek.replace(' × 10⁴','e4'))},want:6,tol:.01},
  {name:'readout: slab filling the gap has no air layer, and E in the slab = V/d',got:()=>{const r=M.readouts(P({ins:1}));return r.Ea===null?M.fields(P({ins:1})).Eslab*3e-3/100:0},want:1,tol:1e-12}];

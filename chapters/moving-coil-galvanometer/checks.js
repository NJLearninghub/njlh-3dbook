// Physics checks for the inside of a moving coil galvanometer. Run: node tools/check.mjs moving-coil-galvanometer
import * as M from './model.js';
const P=o=>({...M.defaults,...o}),G=M.GEO,D=Math.PI/180;
export default [
  {name:'drawing: air gap core → coil is 1 mm',got:()=>M.gaps().inner,want:1,tol:1e-12},
  {name:'drawing: air gap coil → pole face is 1 mm',got:()=>M.gaps().outer,want:1,tol:1e-12},
  {name:'drawing: coil area l × b = 20 mm × 18 mm = 3.6 cm² (NCERT meter M1)',got:()=>M.area()*1e4,want:3.6,tol:1e-12},
  {name:'radial field: torque from the two side forces 2 (NIlB)(b/2) equals NIAB',got:()=>M.coupleTorque(P({}))/(M.NAB(P({}))*2e-3),want:1,tol:1e-12},
  {name:'radial field: torque is the same at 0° and at 40° deflection',got:()=>M.torqueAt(P({}),40*D)/M.torqueAt(P({}),0),want:1,tol:1e-12},
  {name:'default: N = 30, A = 3.6 cm², B = 0.25 T, k = 2.7 × 10⁻⁵ N m/rad, I = 2 mA → φ = 0.2 rad',got:()=>M.phiFree(P({})),want:.2,tol:1e-12},
  {name:'linear scale: I doubled → φ doubled (radial field)',got:()=>M.phiFree(P({I:4}))/M.phiFree(P({I:2})),want:2,tol:1e-12},
  {name:'equilibrium: k φ = NIAB at the computed φ (radial)',got:()=>2.7e-5*M.phiFree(P({I:3.3}))/(M.NAB(P({}))*3.3e-3),want:1,tol:1e-12},
  {name:'uniform field: equilibrium k φ = NIAB cos φ holds at the computed φ',got:()=>{const p=P({field:'uniform',I:6}),f=M.phiFree(p);return 2.7e-5*f/(M.NAB(p)*6e-3*Math.cos(f))},want:1,tol:1e-10},
  {name:'uniform field: I doubled gives less than double φ (scale crowds at the end)',got:()=>M.phiFree(P({field:'uniform',I:6}))/M.phiFree(P({field:'uniform',I:3}))<2?1:0,want:1,tol:0,abs:true},
  {name:'limiting case: tiny current, uniform and radial agree (cos φ → 1)',got:()=>M.phiFree(P({field:'uniform',I:1e-4}))/M.phiFree(P({I:1e-4})),want:1,tol:1e-7},
  {name:'limiting case: no current, no deflection',got:()=>M.phi(P({I:0})),want:0,tol:1e-15,abs:true},
  {name:'limiting case: reversing the current reverses φ',got:()=>M.phiFree(P({I:-2}))+M.phiFree(P({I:2})),want:0,tol:1e-15,abs:true},
  {name:'stops: pointer held at 45° when the current is too big',got:()=>M.phi(P({I:20}))/D,want:45,tol:1e-12},
  {name:'up to the stop the coil sides stay inside the 60° pole arcs',got:()=>M.inArc(G.stop)?1:0,want:1,tol:0,abs:true},
  {name:'NCERT exercise: meters M2 and M1 (same springs) → current sensitivity ratio 1.4',got:()=>M.Is(P({N:42,A:1.8e-4,B:.5,Rg:14}))/M.Is(P({N:30,A:3.6e-4,B:.25,Rg:10})),want:1.4,tol:1e-12},
  {name:'…and voltage sensitivity ratio 1',got:()=>M.Vs(P({N:42,A:1.8e-4,B:.5,Rg:14}))/M.Vs(P({N:30,A:3.6e-4,B:.25,Rg:10})),want:1,tol:1e-12},
  {name:'mirror law: turning the mirror by 10° turns the reflected beam by 20°',got:()=>M.reflectAngle(10*D)/D,want:20,tol:1e-12},
  {name:'suspension spot: D tan 2φ with D = 90 mm, φ = 0.1 rad → 18.24 mm',got:()=>M.spot(P({I:1})),want:90*Math.tan(.2),tol:1e-12}];

// Physics checks for the DC motor lab. Run: node tools/check.mjs dc-motor
import * as M from './model.js';
const P={...M.defaults},Q=o=>({...P,...o}),d=x=>x*Math.PI/180;
export default [
  {name:'force on each side: F = NILB = 50 × 2 × 0.05 × 0.2 = 1 N',got:()=>M.force(P),want:1,tol:1e-12},
  {name:'maximum torque NIAB = 50 × 2 × 25 cm² × 0.2 T = 0.05 N·m',got:()=>M.tauMax(P),want:.05,tol:1e-12},
  {name:'couple = F × width (coil flat): 1 N × 5 cm',got:()=>M.force(P)*M.width(P),want:M.tauMax(P),tol:1e-12},
  {name:'coil plane at 60° to B: torque halves (cos 60°)',got:()=>M.tauAt(P,60)/M.tauMax(P),want:.5,tol:1e-12},
  {name:'NCERT form NIAB sin θ with θ = 90° − φ agrees',got:()=>M.tauMax(P)*Math.sin(d(90-60)),want:M.tauAt(P,60),tol:1e-12},
  {name:'coil vertical (plane across B): torque zero',got:()=>Math.abs(M.torque(Q({ring:'plain'}),d(90))),want:0,tol:1e-12,abs:true},
  {name:'AB on the right, current A→B (away from you), B to the right: AB pushed down, so the coil turns clockwise (τ < 0)',got:()=>Math.sign(M.torque(P,0)),want:-1,tol:0},
  {name:'reverse the battery: the coil turns the other way',got:()=>Math.sign(M.torque(Q({rev:true}),0)),want:1,tol:0},
  {name:'plain rings: past the vertical the torque reverses (rocks)',got:()=>Math.sign(M.torque(Q({ring:'plain'}),d(-120))),want:1,tol:0},
  {name:'split ring: past the vertical the torque keeps its sense',got:()=>Math.sign(M.torque(P,d(-120))),want:-1,tol:0},
  {name:'split ring: current in AB reverses every half turn',got:()=>M.sense(P,d(-120))*M.sense(P,0),want:-1,tol:0},
  {name:'split ring: no current on the gap (dead spot)',got:()=>M.sense(P,d(90-3)),want:0,tol:0},
  {name:'double N: torque doubles',got:()=>M.tauMax(Q({N:100}))/M.tauMax(P),want:2,tol:1e-12},
  {name:'double I: torque doubles',got:()=>M.tauMax(Q({I:4}))/M.tauMax(P),want:2,tol:1e-12},
  {name:'double B: torque doubles',got:()=>M.tauMax(Q({B:.4}))/M.tauMax(P),want:2,tol:1e-12},
  {name:'double A: torque doubles, but F on each side stays the same',got:()=>M.tauMax(Q({A:50}))/M.tauMax(P)+M.force(Q({A:50}))/M.force(P),want:3,tol:1e-12},
  {name:'average of |cos φ| over a turn = 2/π',got:()=>{let s=0,n=36000;for(let i=0;i<n;i++)s+=Math.abs(Math.cos(2*Math.PI*(i+.5)/n));return s/n},want:2/Math.PI,tol:1e-6},
  {name:'…with the gaps left out: 2 cos(gap)/π',got:()=>{let s=0,n=36000;for(let i=0;i<n;i++){const f=2*Math.PI*(i+.5)/n;s+=Math.abs(M.torque(P,f))}return s/n/M.tauMax(P)},want:M.meanAbsCos(M.GAP),tol:2e-4},
  {name:'default steady speed ≈ 29 rpm: average torque − sliding friction = Cω',got:()=>M.rpm(M.steadyOmega(P)),want:M.rpm((2*Math.cos(d(6))/Math.PI*.05-.001)/M.C),tol:1e-12},
  {name:'swap the poles: the coil turns the other way',got:()=>Math.sign(M.torque(Q({swap:true}),0)),want:1,tol:0},
  {name:'reverse the battery AND swap the poles: same way as before',got:()=>Math.sign(M.torque(Q({swap:true,rev:true}),0)),want:-1,tol:0},
  {name:'switch off: no current, no torque',got:()=>Math.abs(M.torque(Q({on:false}),0)),want:0,tol:0,abs:true},
  {name:'static friction: within asin(TS/NIAB) = 1.15° of vertical the coil can stay at rest',got:()=>Math.asin(M.TS/M.tauMax(P))*180/Math.PI,want:1.146,tol:1e-3},
  {name:'two coils at right angles: torque never zero (self-starting)',got:()=>{let m=1;for(let i=0;i<3600;i++)m=Math.min(m,Math.abs(M.torque(Q({coils:2}),2*Math.PI*i/3600)));return m/M.tauMax(P)>.6?1:0},want:1,tol:0},
  {name:'rocking without a commutator: ω₀ = √(NIAB/J) = 1.83 rad/s',got:()=>M.omega0(P),want:Math.sqrt(.05/.015),tol:1e-12}];

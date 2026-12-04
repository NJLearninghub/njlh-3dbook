// Physics checks for a magnetic dipole in a uniform field. Run: node tools/check.mjs magnetic-dipole-in-a-field
import * as M from './model.js';
export default [
  {name:'NCERT example: τ = 0.016 N m at 30° in 800 G → m = 0.40 A m²',got:()=>.016/(.08*Math.sin(Math.PI/6)),want:.4,tol:1e-9},
  {name:'…model torque for m = 0.40, B = 0.08 T, 30° is 0.016 N m',got:()=>M.torque(.4,.08,30),want:.016,tol:1e-9},
  {name:'…work from most stable to most unstable = 2mB = 0.064 J',got:()=>M.work(.4,.08,0,180),want:.064,tol:1e-9},
  {name:'…a solenoid of 1000 turns, 2 × 10⁻⁴ m² with the same m needs 2 A',got:()=>.4/(1000*2e-4),want:2,tol:1e-9},
  {name:'NCERT exercise: τ = 4.5 × 10⁻² J at 30° in 0.25 T → m = 0.36 J/T',got:()=>.045/(.25*.5),want:.36,tol:1e-9},
  {name:'NCERT exercise: m = 0.32 J/T in 0.15 T: U = −0.048 J when stable (θ = 0)',got:()=>M.energy(.32,.15,0),want:-.048,tol:1e-9},
  {name:'…U = +0.048 J when unstable (θ = 180°)',got:()=>M.energy(.32,.15,180),want:.048,tol:1e-9},
  {name:'NCERT exercise: m = 1.5 J/T in 0.22 T, work to turn it normal to B = 0.33 J',got:()=>M.work(1.5,.22,0,90),want:.33,tol:1e-9},
  {name:'…work to turn it opposite to B = 0.66 J',got:()=>M.work(1.5,.22,0,180),want:.66,tol:1e-9},
  {name:'…torque when normal = 0.33 N m, and zero when opposite',got:()=>M.torque(1.5,.22,90)+Math.abs(M.torque(1.5,.22,180)),want:.33,tol:1e-9},
  {name:'NCERT exercise: solenoid 2000 turns, 1.6 × 10⁻⁴ m², 4.0 A → m = 1.28 A m²',got:()=>M.mom({mode:'solenoid',N:2000,I:4,A:1.6}),want:1.28,tol:1e-9},
  {name:'…at 30° to 7.5 × 10⁻² T the torque is 0.048 N m',got:()=>M.torque(1.28,.075,30),want:.048,tol:1e-9},
  {name:'NCERT exercise: solenoid 800 turns, 2.5 × 10⁻⁴ m², 3 A at 30° to 0.25 T → τ = 0.075 N m',got:()=>M.torque(800*3*2.5e-4,.25,30),want:.075,tol:1e-9},
  {name:'needle: m = 6.7 × 10⁻² A m², I = 7.5 × 10⁻⁶ kg m², 10 swings in 6.70 s → B = 9.8 × 10⁻³ T (NCERT rounds to 0.01 T)',got:()=>M.fieldFromPeriod(7.5e-6,.067,.67),want:.00984,tol:2e-3},
  {name:'simulated swing (small amplitude, no damping) has period 2π√(I/mB)',got:()=>{const J=7.5e-6,m=.067,B=.01,s={th:.02,w:0};let t=0,last=null,cross=[];const dt=1e-4;for(let i=0;i<200000&&cross.length<3;i++){const prev=s.th;M.swing(s,J,m,B,dt,0);t+=dt;if(prev<0&&s.th>=0)cross.push(t)}return cross[2]-cross[1]},want:2*Math.PI*Math.sqrt(7.5e-6/(.067*.01)),tol:2e-3},
  {name:'energy is conserved in an undamped swing (½Iω² + U constant)',got:()=>{const J=1e-5,m=.1,B=.05,s={th:2,w:0};const E0=M.energy(m,B,2*180/Math.PI);for(let i=0;i<20000;i++)M.swing(s,J,m,B,1e-4,0);return(.5*J*s.w**2+M.energy(m,B,s.th*180/Math.PI))/E0},want:1,tol:1e-6},
  {name:'NCERT XII Ch 1 example: electric dipole 4 × 10⁻⁹ C m at 30° to 5 × 10⁴ N/C → τ = 10⁻⁴ N m (same law)',got:()=>{const p={mode:'electric',pE:4,E:5};return M.torque(M.mom(p),M.fld(p),30)},want:1e-4,tol:1e-9},
  {name:'limiting cases: torque zero at θ = 0 and 180°, largest (mB) at 90°',got:()=>Math.abs(M.torque(1,1,0))+Math.abs(M.torque(1,1,180))+M.torque(1,1,90),want:1,tol:1e-12}];

import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
export default [
  {name:'NCERT example: 1 m rod spun at 50 rev/s in 1 T → ε = ½BωL² = 157 V',got:()=>M.rotorEmf(P({Br:1,Lr:1,w:2*Math.PI*50})),want:157.08,tol:1e-4},
  {name:'NCERT exercise: 1.0 m rod, 400 rad/s, 0.5 T → 100 V',got:()=>M.rotorEmf(P({Br:.5,Lr:1,w:400})),want:100,tol:1e-12},
  {name:'spinning rod: ∫ B ω r dr along the rod (numerical) = ½BωL²',got:()=>{const p=P();let s=0;const n=1e4;for(let i=0;i<n;i++){const r=(i+.5)/n*p.Lr;s+=p.Br*p.w*r*p.Lr/n}return s/M.rotorEmf(p)},want:1,tol:1e-8},
  {name:'NCERT exercise: 8 cm × 2 cm loop leaving 0.3 T at 1 cm/s, normal to the long side → 2.4 × 10⁻⁴ V',got:()=>M.leaveEmf(P({side:'long'})),want:2.4e-4,tol:1e-9},
  {name:'… and it lasts 2 s',got:()=>M.leaveTime(P({side:'long'})),want:2,tol:1e-9},
  {name:'NCERT exercise: normal to the short side → 6 × 10⁻⁵ V for 8 s',got:()=>M.leaveEmf(P({side:'short'}))*M.leaveTime(P({side:'short'})),want:6e-5*8,tol:1e-9},
  {name:'loop leaving: ε = −dΦ/dt from the flux (numerical, halfway out)',got:()=>{const p=P(),v=p.vl/100,s=.01,h=1e-5;return-(M.leaveFlux(p,s+h)-M.leaveFlux(p,s-h))/(2*h/v)/M.leaveEmf(p)},want:1,tol:1e-6},
  {name:'NCERT exercise: 10 m wire falling at 5.0 m/s across 0.30 × 10⁻⁴ T → 1.5 × 10⁻³ V',got:()=>M.emfRod(.3e-4,10,5),want:1.5e-3,tol:1e-9},
  {name:'rails: ε = Blv = −d(Blx)/dt (flux of the circuit)',got:()=>{const p=P(),l=p.l/100,F=x=>p.B*l*x,h=1e-6;return(F(.3+p.v*h)-F(.3))/h/M.emfRod(p.B,l,p.v)},want:1,tol:1e-6},
  {name:'rails: work per charge by q v B along the rod = ε',got:()=>{const p=P(),q=1.6e-19;return q*p.v*p.B*(p.l/100)/q/M.emfRod(p.B,p.l/100,p.v)},want:1,tol:1e-12},
  {name:'beyond NCERT: power you put in, F v, equals the heat, I²R',got:()=>{const p=P();return M.railsF(p)*p.v/(M.railsI(p)**2*p.R)},want:1,tol:1e-12},
  {name:'energy conservation: a rod let go turns all its ½mv² into heat',got:()=>{const p=P(),r=M.coast(p,p.v,20*M.tau(p));return r.heat/(.5*p.mg/1000*p.v**2)},want:1,tol:1e-4},
  {name:'beyond NCERT: after one τ the speed is v0/e',got:()=>{const p=P();return M.coast(p,1,M.tau(p)).v},want:Math.exp(-1),tol:1e-4},
  {name:'limiting case: v = 0 or B = 0 → no emf',got:()=>M.emfRod(.5,.2,0)+M.emfRod(0,.2,3),want:0,tol:1e-15,abs:true}];

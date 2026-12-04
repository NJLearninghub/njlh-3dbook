import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const integ=(p,x0,x1,u=.3,n=4000)=>{let s=0;const T=(x1-x0)/u,dt=T/n;for(let i=0;i<n;i++){const x=x0+u*(i+.5)*dt;s+=M.emfMag(p,x,u)*dt}return s};
const SQ={mode:'loop',shape:'square',a:10,NL:1,RL:.5,BmT:100,tilt:45,T:.7,change:'B'};
const CO={mode:'loop',shape:'circle',a:10,NL:500,RL:2,BmT:.03,tilt:0,T:.25,change:'turn'};
export default [
  {name:'NCERT example: 10 cm square loop, 0.10 T at 45°, falls to 0 in 0.70 s → ε = 1.01 mV (NCERT 1.0 mV)',got:()=>M.avgEmf(P(SQ)),want:1.0102e-3,tol:1e-3},
  {name:'NCERT example: R = 0.5 Ω → I = 2.02 mA (NCERT 2 mA)',got:()=>M.avgEmf(P(SQ))/.5,want:2.0203e-3,tol:1e-3},
  {name:'NCERT exercise: 500 turns, r = 10 cm, 3.0 × 10⁻⁵ T, turned 180° in 0.25 s → average ε = 3.77 mV (NCERT 3.8 mV)',got:()=>M.avgEmf(P(CO)),want:3.770e-3,tol:1e-3},
  {name:'NCERT exercise: R = 2 Ω → I = 1.88 mA (NCERT 1.9 mA)',got:()=>M.avgEmf(P(CO))/2,want:1.885e-3,tol:1e-3},
  {name:'turning: the average of NBAω sin θ over 180° equals 2NBA/T',got:()=>{const p=P(CO);let s=0;const n=2000;for(let i=0;i<n;i++)s+=M.loopAt(p,(i+.5)/n*p.T).emf;return s/n/M.avgEmf(p)},want:1,tol:1e-5},
  {name:'Faraday: ∫ε dt from far away to the centre = −NΦ at the centre',got:()=>{const p=P();return integ(p,-.4,0)/(-(M.linkage(p,0)-M.linkage(p,-.4)))},want:1,tol:2e-3},
  {name:'right through the coil and out: ∫ε dt = 0 (no net flux change)',got:()=>{const p=P();return integ(p,-.4,.4)/M.linkage(p,0)},want:0,tol:2e-3,abs:true},
  {name:'twice as fast → twice the peak emf',got:()=>{const p=P();return M.emfMag(p,-.05,.6)/M.emfMag(p,-.05,.3)},want:2,tol:1e-9},
  {name:'magnet at rest: no emf',got:()=>M.emfMag(P(),-.03,0),want:0,tol:1e-15,abs:true},
  {name:'far away the magnet acts as a point dipole: flux at 1 m matches μ0 m b²/2(b²+d²)^{3/2}',got:()=>{const p=P({N:1});return M.linkage(p,-1)/M.dipoleFlux(p.m,p.b/100,1)},want:1,tol:3e-3},
  {name:'Lenz: approaching N end → induced current with moment against the magnet’s (ε < 0 for flux along +x growing)',got:()=>Math.sign(M.emfMag(P(),-.1,.3)),want:-1,tol:0},
  {name:'flip the magnet → emf reverses',got:()=>M.emfMag(P({flip:true}),-.1,.3)/M.emfMag(P(),-.1,.3),want:-1,tol:1e-12},
  {name:'B parallel to the coil’s plane (θ = 90°): no flux, no emf when B falls',got:()=>M.avgEmf(P({...SQ,tilt:90})),want:0,tol:1e-15,abs:true}];

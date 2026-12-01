// Physics checks for this lab: NCERT-type numbers, limiting cases and conservation laws.
// Run all chapters: `node tools/check.mjs`, or open tools/check.html in a browser.
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  // Worked example (NCERT XI Ch 13): 5 kg collar, k = 500 N/m, pulled 10 cm. Book answers: T ≈ 0.63 s, v_max = 1 m/s, a_max = 10 m/s².
  {name:'collar: period T = 2π√(m/k)',got:()=>M.period(P({m:5,k:500})),want:0.6283,tol:1e-3,src:'NCERT XI Ch 13 worked example (5 kg collar)'},
  {name:'collar: v_max = Aω',got:()=>M.readouts(P({m:5,k:500,A:10}),'ideal').vmax,want:1.0,tol:1e-9},
  {name:'collar: a_max = Aω²',got:()=>M.readouts(P({m:5,k:500,A:10}),'ideal').amax,want:10.0,tol:1e-9},
  // Worked example (NCERT XI Ch 13 §13.7): 1 kg, k = 50 N/m, A = 10 cm, at x = 5 cm. Book: K = 0.19 J (0.1875), U = 0.0625 J, E = 0.25 J.
  {name:'energy example: K at x = 5 cm',got:()=>{const p=P({m:1,k:50,A:10});return .5*p.m*M.speedAt(p,.05)**2},want:0.1875,tol:1e-9,src:'NCERT XI Ch 13 energy example'},
  {name:'energy example: U at x = 5 cm',got:()=>.5*50*.05**2,want:0.0625,tol:1e-12},
  {name:'energy example: E = ½kA²',got:()=>M.readouts(P({m:1,k:50,A:10}),'ideal').E,want:0.25,tol:1e-12},
  // Limiting cases / laws
  {name:'period does not depend on amplitude',got:()=>M.period(P({A:5}))-M.period(P({A:20})),want:0,tol:1e-12,abs:true},
  {name:'x(0) = A cos φ',got:()=>M.spring(P({A:10,phi:60}),0).x,want:0.05,tol:1e-12},
  {name:'a = −ω²x at an arbitrary time',got:()=>{const p=P({m:.7,k:33,A:13,phi:20}),s=M.spring(p,1.234);return s.a/(-(M.omega(p)**2)*s.x)},want:1,tol:1e-12},
  {name:'ideal energy is conserved (max drift over 50 samples)',got:()=>{const p=P({m:2,k:80,A:15,phi:35}),E0=M.spring(p,0).E;let d=0;for(let i=0;i<50;i++)d=Math.max(d,Math.abs(M.spring(p,i*.137).E-E0));return d/E0},want:0,tol:1e-12,abs:true},
  {name:'K = U at x = A/√2',got:()=>{const p=P({m:1,k:50,A:10}),x=.1/Math.SQRT2;return (.5*p.m*M.speedAt(p,x)**2)/(.5*p.k*x*x)},want:1,tol:1e-12},
  {name:'real: x(0) still equals A cos φ',got:()=>M.spring(P({phi:0}),0,'real').x,want:0.1,tol:1e-12},
  {name:'real: amplitude envelope after 7 s ≈ half (m = 1 kg)',got:()=>Math.exp(-M.gamma(P({m:1}))*7),want:0.4966,tol:1e-3},
  {name:'real: damped ω_d slightly below ω',got:()=>M.omegaD(P({}))/M.omega(P({})),want:0.99990,tol:1e-4},
  // Pendulum
  {name:'pendulum T₀ = 2π√(L/g), L = 1 m',got:()=>M.periodSmall(P({L:1,g:9.8})),want:2.0071,tol:1e-4},
  {name:'pendulum: L × 4 → T × 2',got:()=>M.periodSmall(P({L:2}))/M.periodSmall(P({L:.5})),want:2,tol:1e-12},
  {name:'pendulum on the Moon (g = 1.6): T × 2.47',got:()=>M.periodSmall(P({g:1.6}))/M.periodSmall(P({g:9.8})),want:2.4749,tol:1e-4},
  {name:'exact period at 60°: T/T₀ = 1.0732 (elliptic integral value)',got:()=>M.periodExact(P({th0:60}))/M.periodSmall(P({})),want:1.07318,tol:2e-5},
  {name:'exact period at 10°: T/T₀ = 1.0019',got:()=>M.periodExact(P({th0:10}))/M.periodSmall(P({})),want:1.00191,tol:2e-5},
  {name:'small-angle limit: 1° → T/T₀ → 1',got:()=>M.periodExact(P({th0:1}))/M.periodSmall(P({})),want:1.00002,tol:1e-5},
  {name:'RK4 simulation period matches AGM formula at 60°',got:()=>M.measuredPeriod(P({th0:60}))/M.periodExact(P({th0:60})),want:1,tol:2e-4},
  {name:'RK4 simulation period matches AGM formula at 80°',got:()=>M.measuredPeriod(P({th0:80}))/M.periodExact(P({th0:80})),want:1,tol:2e-4},
  {name:'exact pendulum conserves energy (RK4, 10 s)',got:()=>{const p=P({th0:70,L:1.3}),h=1/240;let s={th:70*Math.PI/180,w:0};const E0=M.pendInfo(p,s,'real').E;for(let i=0;i<2400;i++)s=M.rk4(s,p,h);return Math.abs(M.pendInfo(p,s,'real').E-E0)/E0},want:0,tol:1e-6,abs:true},
  {name:'quiz: L + 21% → T + 10%',got:()=>M.periodSmall(P({L:1.21}))/M.periodSmall(P({L:1})),want:1.1,tol:1e-12},
];

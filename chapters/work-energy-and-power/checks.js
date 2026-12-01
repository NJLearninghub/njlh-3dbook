// Physics checks for the work, energy and power lab. Run: node tools/check.mjs work-energy-and-power
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const incl=(th,mu)=>{const t=th*Math.PI/180;return M.beadPath({f:x=>-x*Math.tan(t),f1:()=>-Math.tan(t),f2:()=>0,x0:0,m:1,mu,T:2,every:100})};
const maxDrift=path=>Math.max(...path.map(s=>Math.abs(s.heat)));
export default [
  // work by a constant force
  {name:'W = Fd cos φ: 10 N along the floor over 4 m = 40 J',got:()=>M.pull(P({F:10,phi:0,d:4,mu:0})).WF,want:40,tol:1e-12},
  {name:'…pulling at 60° does half the work, 20 J',got:()=>M.pull(P({F:10,phi:60,d:4,mu:0})).WF,want:20,tol:1e-12},
  {name:'smooth floor: ΔK = W_F (work–energy theorem)',got:()=>{const r=M.pull(P({F:10,phi:30,d:4,mu:0,m:2}));return r.K/r.WF},want:1,tol:1e-12},
  {name:'with friction: N = mg − F sin φ (2 kg, 10 N at 30°) = 14.6 N',got:()=>M.pull(P({F:10,phi:30,m:2})).N,want:19.6-5,tol:1e-12},
  {name:'with friction: ΔK = W_F + W_friction',got:()=>{const r=M.pull(P({F:10,phi:30,d:4,m:2,mu:.2}));return r.K-(r.WF+r.Wf)},want:0,tol:1e-12,abs:true},
  {name:'friction does negative work: −μ(mg − F sin φ)d = −11.68 J',got:()=>M.pull(P({F:10,phi:30,d:4,m:2,mu:.2})).Wf,want:-.2*14.6*4,tol:1e-12},
  {name:'too little pull to beat friction: no motion, no work',got:()=>M.pull(P({F:3,phi:0,m:2,mu:.3})).WF,want:0,tol:0,abs:true},
  {name:'mid-run: W_F + W_f = K at every instant',got:()=>{const q=M.pullAt(P({F:10,phi:20,d:4,m:2,mu:.1}),.8);return q.K-q.WF-q.Wf},want:0,tol:1e-12,abs:true},
  // spring
  {name:'spring: W = ½kx² = ½ × 100 × 0.3² = 4.5 J',got:()=>M.springWork(P({k:100,x0:.3})),want:4.5,tol:1e-12},
  {name:'…double the stretch, four times the work',got:()=>M.springWork(P({k:100,x0:.6}))/M.springWork(P({k:100,x0:.3})),want:4,tol:1e-12},
  {name:'released spring: K + U stays ½kx₀² (ideal, t = 1.234 s)',got:()=>M.spring(P({k:100,x0:.3,mb:1}),1.234).E,want:4.5,tol:1e-12},
  {name:'at x = x₀/2 three quarters of the energy is kinetic',got:()=>{const p=P({k:100,x0:.3,mb:1}),t=Math.acos(.5)/M.omega(p),s=M.spring(p,t);return s.K/s.E},want:.75,tol:1e-9},
  {name:'damped spring: dE/dt = −bv² (energy lost as heat)',got:()=>{const p=P({k:100,x0:.3,mb:1}),t=.7,h=1e-6,s=M.spring(p,t,'real');return (M.spring(p,t+h,'real').E-M.spring(p,t-h,'real').E)/(2*h)/(-M.B_SPRING*s.v*s.v)},want:1,tol:1e-5},
  {name:'damped spring: x(t) obeys m x″ + b x′ + k x = 0',got:()=>{const p=P({k:100,x0:.3,mb:1}),t=.9,h=1e-4,x=q=>M.spring(p,q,'real').x;const xa=(x(t+h)-2*x(t)+x(t-h))/(h*h),v=(x(t+h)-x(t-h))/(2*h);return p.mb*xa+M.B_SPRING*v+p.k*x(t)},want:0,tol:1e-4,abs:true},
  // bead on a wire
  {name:'bead integrator, smooth straight slope at 30°: a = g sin θ (v after 1 s = 4.9 m/s)',got:()=>Math.abs(M.at(incl(30,0),1).v),want:4.9,tol:1e-6},
  {name:'…with μ = 0.2: a = g(sin θ − μ cos θ)',got:()=>Math.abs(M.at(incl(30,.2),1).v),want:9.8*(.5-.2*Math.cos(Math.PI/6)),tol:1e-6},
  {name:'…heat = μ mg cos θ × distance',got:()=>{const s=M.at(incl(30,.2),1),d=Math.abs(s.x)/Math.cos(Math.PI/6);return s.heat/(.2*9.8*Math.cos(Math.PI/6)*d)},want:1,tol:1e-6},
  {name:'normal force on a curved wire at the bottom of a dip: N/m = g + v²/R',got:()=>M.nOverM(0,1/2,3),want:9.8+9/2,tol:1e-12},
  {name:'smooth wire: K + U conserved along the whole run (largest drift, J)',got:()=>maxDrift(M.track(P({h:5,m:2}))),want:0,tol:1e-6,abs:true},
  {name:'smooth wire, released from 5 m: climbs to exactly 5 m on the far side',got:()=>{let xm=-9;for(const s of M.track(P({h:5,m:2})))xm=Math.max(xm,s.x);return M.wire(xm)},want:5,tol:1e-4},
  {name:'below the hill top (3 m) it turns back at 3 m',got:()=>{let xm=-9;for(const s of M.track(P({h:3,m:2})))xm=Math.max(xm,s.x);return M.wire(xm)},want:3,tol:1e-4},
  {name:'speed at the bottom: √(2gh) for h = 5 m (≈ 9.9 m/s), shape does not matter',got:()=>{let v=0;for(const s of M.track(P({h:5,m:2})))v=Math.max(v,Math.abs(s.v));return v},want:Math.sqrt(2*9.8*(5-M.valley().y)),tol:2e-3},
  {name:'rough wire: K + U + heat = mgh at the end',got:()=>{const s=M.track(P({h:5,m:2}),'real').at(-1);return s.K+s.U+s.heat},want:2*9.8*5,tol:1e-9},
  {name:'rough wire: heat only grows',got:()=>{const r=M.track(P({h:5,m:2}),'real');let ok=1;for(let i=1;i<r.length;i++)if(r[i].heat<r[i-1].heat-1e-9)ok=0;return ok},want:1,tol:0},
  // power
  {name:'lift: F = Mg + f and P = Fv (1800 kg, 2 m/s, 4000 N, g = 9.8) = 43.28 kW',got:()=>M.power(P({M:1800,vl:2,fr:4000})).P,want:(1800*9.8+4000)*2,tol:1e-12},
  {name:'NCERT-type, g = 10: P = 44 kW ≈ 59 hp',got:()=>M.power(P({M:1800,vl:2,fr:4000}),10).hp,want:44000/746,tol:1e-12,src:'NCERT XI Ch 5 elevator example (1800 kg, 2 m/s, 4000 N → 44000 W ≈ 59 hp); from memory, to be checked against the book'},
  {name:'motor work = gain in U + heat from friction (t = 3 s)',got:()=>{const r=M.power(P({M:1800,vl:2,fr:4000}));return r.Wmotor(3)-r.dU(3)-r.heat(3)},want:0,tol:1e-9,abs:true},
  {name:'twice the speed, twice the power',got:()=>M.power(P({vl:4})).P/M.power(P({vl:2})).P,want:2,tol:1e-12},
  // collisions
  {name:'elastic, equal masses, B at rest: A stops',got:()=>M.after(P({c1:1,c2:1,u1:2,u2:0,e:1})).v1,want:0,tol:1e-12,abs:true},
  {name:'elastic: kinetic energy unchanged (1 kg at 2 m/s on 3 kg at rest)',got:()=>{const p=P({c1:1,c2:3,u1:2,u2:0,e:1}),a=M.after(p);return M.keOf(p,a.v1,a.v2)},want:2,tol:1e-12},
  {name:'perfectly inelastic, equal masses: half the kinetic energy is lost',got:()=>{const p=P({c1:1,c2:1,u1:2,u2:0,e:0}),a=M.after(p);return M.keOf(p,a.v1,a.v2)/M.keOf(p,2,0)},want:.5,tol:1e-12},
  {name:'momentum conserved for any e (e = 0.4)',got:()=>{const p=P({c1:1.5,c2:2,u1:2,u2:-.5,e:.4}),a=M.after(p);return 1.5*a.v1+2*a.v2},want:1.5*2-2*.5,tol:1e-12},
  {name:'NCERT-type: neutron on a deuteron (2× mass) at rest hands over 8/9 of its KE',got:()=>M.transfer(P({c1:1,c2:2})),want:8/9,tol:1e-12,src:'NCERT XI Ch 5 example on slowing neutrons (deuterium 8/9, carbon ≈ 0.28); from memory'},
  {name:'…on a carbon nucleus (12× mass): 48/169 ≈ 0.28',got:()=>M.transfer(P({c1:1,c2:12})),want:48/169,tol:1e-12},
  {name:'transfer formula agrees with the velocities after (1 kg on 2 kg, e = 1)',got:()=>{const p=P({c1:1,c2:2,u1:2,u2:0,e:1}),a=M.after(p);return .5*2*a.v2*a.v2/(.5*1*4)},want:8/9,tol:1e-12},
  {name:'collision run: total momentum same before and after the hit',got:()=>{const p=P({c1:1,c2:2,u1:2,u2:0,e:.5}),r=M.collidePath(p),L=r.at(-1);return p.c1*L.v1+p.c2*L.v2},want:2,tol:1e-12}
];

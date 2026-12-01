// Physics checks for this lab: NCERT-type numbers, limiting cases and conservation laws.
// Run: node tools/check.mjs newtons-laws-of-motion
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const integ=(f,a,b,n=20000)=>{let s=0;const h=(b-a)/n;for(let i=0;i<n;i++)s+=f(a+(i+.5)*h);return s*h};
export default [
  // 1st law
  {name:'ideal puck: no force, velocity unchanged after 7 s',got:()=>M.puck(P({u:2}),7).v,want:2,tol:1e-12},
  {name:'…equal distances in equal times (x = ut)',got:()=>M.puck(P({u:2}),7).x,want:14,tol:1e-12},
  {name:'real ice μ = 0.02: puck at 2 m/s stops after u²/2μg = 10.2 m',got:()=>M.puck(P({u:2}),30,'real').x,want:4/(2*.02*9.8),tol:1e-12},
  {name:'…and its velocity never reverses',got:()=>M.puck(P({u:2}),30,'real').v,want:0,tol:0,abs:true},
  // inertia in the bus
  {name:'strap tilt while braking at 4 m/s²: tan⁻¹(4/9.8) = 22.2°',got:()=>M.strap(P({A:4})),want:22.204,tol:1e-4},
  {name:'smooth floor: bag keeps 12 m/s while the bus brakes (t = 2 s)',got:()=>M.at(M.busPath(P({U:12,A:4})),2).vg,want:12,tol:1e-9},
  {name:'…bag slides forward ½A τ² = 2 m in the first second of braking (from −2 m to 0)',got:()=>M.at(M.busPath(P({U:12,A:4})),2).d,want:0,tol:2e-3,abs:true},
  {name:'…bus speed after 1 s of braking = 12 − 4 = 8 m/s',got:()=>M.at(M.busPath(P({U:12,A:4})),2).vb,want:8,tol:1e-9},
  {name:'…the partition stops the bag at +3.3 m and holds it there',got:()=>M.busPath(P({U:12,A:4})).at(-1).d,want:M.WALL,tol:1e-9},
  {name:'real, gentle braking (2 m/s² < μg = 2.94): the bag does not slide',got:()=>M.busPath(P({U:12,A:2}),'real').at(-1).d,want:M.BAG0,tol:1e-6,abs:true},
  {name:'real, hard braking (6 m/s² > μg): the bag slides forward',got:()=>M.busPath(P({U:12,A:6}),'real').at(-1).d>M.BAG0+.5?1:0,want:1,tol:0},
  // 2nd law
  {name:'F = ma: 4 N on 2 kg gives 2 m/s²',got:()=>M.accCart(P({F:4,m:2})),want:2,tol:1e-12},
  {name:'a ∝ F: double the force, double the acceleration',got:()=>M.accCart(P({F:8,m:2}))/M.accCart(P({F:4,m:2})),want:2,tol:1e-12},
  {name:'a ∝ 1/m: double the mass, half the acceleration',got:()=>M.accCart(P({F:4,m:4}))/M.accCart(P({F:4,m:2})),want:.5,tol:1e-12},
  {name:'NCERT-type: 3 kg, 2.0 → 3.5 m/s in 25 s needs F = 0.18 N (check: Δv = Ft/m = 1.5 m/s)',got:()=>M.accCart(P({F:.18,m:3}))*25,want:1.5,tol:1e-12,src:'NCERT XI Ch 4 exercises (constant force on a 3.0 kg body); from memory, to be checked against the book'},
  {name:'real: friction μmg = 0.98 N on 2 kg; F = 4 N gives a = 1.51 m/s²',got:()=>M.accCart(P({F:4,m:2}),'real'),want:(4-.05*2*9.8)/2,tol:1e-12},
  {name:'real: a push smaller than μmg does not move the trolley',got:()=>M.accCart(P({F:.5,m:2}),'real'),want:0,tol:0,abs:true},
  // impulse
  {name:'impulse = Δp = m u = 0.15 × 20 = 3 N s',got:()=>M.impulse(P({mb:.15,ub:20})).dp,want:3,tol:1e-12},
  {name:'area under the F–t pulse equals m u',got:()=>{const p=P({mb:.15,ub:20,tc:.1});return integ(t=>M.catchState(p,t).F,0,.1)},want:3,tol:1e-6},
  {name:'ten times longer catch → ten times smaller average force',got:()=>M.impulse(P({tc:.01})).Favg/M.impulse(P({tc:.1})).Favg,want:10,tol:1e-12},
  {name:'F = m dv/dt along the whole catch (t = 0.03 s of 0.1 s)',got:()=>{const p=P({tc:.1}),h=1e-7,t=.03;return -p.mb*(M.catchState(p,t+h).v-M.catchState(p,t-h).v)/(2*h)/M.catchState(p,t).F},want:1,tol:1e-6},
  {name:'ball is at rest when the catch ends; hands moved back u T/2 = 1 m',got:()=>M.catchState(P({ub:20,tc:.1}),.1).x,want:1,tol:1e-12},
  // 3rd law
  {name:'skaters: m₁a₁ = −m₂a₂ during the push (equal and opposite forces)',got:()=>{const p=P({m1:60,m2:40}),s=M.skaters(p,.2);return p.m1*s.a1+p.m2*s.a2},want:0,tol:1e-12,abs:true},
  {name:'skaters 60 kg and 40 kg, 200 N for 0.5 s: v₂ = 2.5 m/s',got:()=>M.skaters(P({m1:60,m2:40,Fp:200}),2).v2,want:2.5,tol:1e-12},
  {name:'…total momentum stays zero (ideal ice)',got:()=>{const p=P({m1:60,m2:40,Fp:200}),s=M.skaters(p,2);return p.m1*s.v1+p.m2*s.v2},want:0,tol:1e-12,abs:true},
  {name:'…speeds in inverse ratio of masses: |v₁/v₂| = m₂/m₁',got:()=>{const s=M.skaters(P({m1:60,m2:40}),2);return Math.abs(s.v1/s.v2)},want:40/60,tol:1e-12},
  {name:'NCERT-type: 0.020 kg shell at 80 m/s from a 100 kg gun: recoil 0.016 m/s',got:()=>M.recoil(P({mbul:.02,vbul:80,M:100})),want:.016,tol:1e-12,src:'NCERT XI Ch 4 exercises (shell fired by a gun); from memory, to be checked against the book'},
  {name:'gun and bullet: total momentum zero after firing',got:()=>{const p=P({M:4,mbul:.02,vbul:300}),s=M.gun(p,1);return p.M*s.vg+p.mbul*s.vb},want:0,tol:1e-12,abs:true},
  // collisions
  {name:'elastic, equal masses: A stops',got:()=>M.after(P({c1:1,c2:1,u1:1.5,u2:0,e:1})).v1,want:0,tol:1e-12,abs:true},
  {name:'…and B moves off at 1.5 m/s',got:()=>M.after(P({c1:1,c2:1,u1:1.5,u2:0,e:1})).v2,want:1.5,tol:1e-12},
  {name:'perfectly inelastic (stick): v = (m₁u₁ + m₂u₂)/(m₁ + m₂)',got:()=>M.after(P({c1:2,c2:1,u1:1.5,u2:-.5,e:0})).v2,want:(3-.5)/3,tol:1e-12},
  {name:'momentum conserved for any e (e = 0.4, unequal masses)',got:()=>{const p=P({c1:2.5,c2:.5,u1:1,u2:-2,e:.4}),a=M.after(p);return (p.c1*a.v1+p.c2*a.v2)/(p.c1*p.u1+p.c2*p.u2)},want:1,tol:1e-12},
  {name:'elastic: kinetic energy conserved too',got:()=>{const p=P({c1:2,c2:.5,u1:1.2,u2:-1,e:1}),a=M.after(p);return (p.c1*a.v1**2+p.c2*a.v2**2)/(p.c1*p.u1**2+p.c2*p.u2**2)},want:1,tol:1e-12},
  {name:'sticking: KE lost = ½ m₁m₂(u₁ − u₂)²/(m₁ + m₂)',got:()=>{const p=P({c1:1,c2:1,u1:1.5,u2:0,e:0}),a=M.after(p);return .5*1.5**2-(.5*2*a.v1**2)},want:.5*.5*1.5**2,tol:1e-12},
  {name:'simulated run: momentum just after impact = before (ideal)',got:()=>{const p=P({c1:2,c2:1,u1:1.5,u2:-.5,e:.6}),h=M.collidePath(p).hit;return (2*h.after.v1+h.after.v2)/(2*h.before.v1+h.before.v2)},want:1,tol:1e-12},
  {name:'simulated run: impact happens when the gap (6 m − 0.6 m) closes: t = 5.4/1.5 = 3.6 s',got:()=>M.collidePath(P({c1:1,c2:1,u1:1.5,u2:0,e:1})).hit.t,want:3.6,tol:1e-3},
];

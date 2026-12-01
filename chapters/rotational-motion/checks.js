// Physics checks for the rotational motion lab. Run: node tools/check.mjs rotational-motion
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const S='NCERT Physics XI Ch 6 (from memory, check)';
export default [
  // centre of mass
  {name:'CM of 1 kg and 3 kg, 1.2 m apart: 0.9 m from the 1 kg ball',got:()=>M.cmFrom1(P({m1:1,m2:3,L:1.2})),want:.9,tol:1e-12},
  {name:'equal masses: CM at the middle',got:()=>M.cmFrom1(P({m1:2,m2:2,L:1.2})),want:.6,tol:1e-12},
  {name:'m1 r1 + m2 r2 = 0 about the CM (any time, spinning)',got:()=>{const p=P({}),q=M.toss(p,.37);return p.m1*(q.x1-q.x)+p.m2*(q.x2-q.x)+p.m1*(q.y1-q.y)+p.m2*(q.y2-q.y)},want:0,tol:1e-12,abs:true},
  {name:'balls stay 1.2 m apart while spinning (rigid body)',got:()=>{const q=M.toss(P({}),.8);return Math.hypot(q.x2-q.x1,q.y2-q.y1)},want:1.2,tol:1e-12},
  {name:'CM path is the projectile parabola: back to launch height at T = 2u sin α / g',got:()=>{const p=P({}),q=M.toss(p,M.flightT(p));return q.y},want:M.Y0,tol:1e-12},
  {name:'CM range = u² sin 2α / g (6 m/s at 60°) = 3.18 m',got:()=>{const p=P({});return M.toss(p,M.flightT(p)).x},want:36*Math.sin(Math.PI*2/3)/9.8,tol:1e-12},
  {name:'spin does not change the CM path',got:()=>{const p=P({});return M.toss(p,.5,true).y-M.toss(p,.5,false).y},want:0,tol:1e-15,abs:true},
  // torque
  {name:'τ = rF sin θ: 0.25 m × 100 N at 90° = 25 N m',got:()=>M.wrench(P({r:.25,F:100,th:90})).tau,want:25,tol:1e-12},
  {name:'…at 30° the torque halves to 12.5 N m',got:()=>M.wrench(P({r:.25,F:100,th:30})).tau,want:12.5,tol:1e-12},
  {name:'force along the handle (θ = 0) gives no torque',got:()=>M.wrench(P({th:0})).tau,want:0,tol:1e-12,abs:true},
  {name:'r F⊥ = r⊥ F (two ways to get the same torque)',got:()=>{const r=M.wrench(P({th:40}));return r.perp*.25-r.arm*100},want:0,tol:1e-12,abs:true},
  {name:'stuck nut (20 N m) at 30°: needs F = 160 N',got:()=>M.wrench(P({r:.25,th:30,TS:20})).need,want:160,tol:1e-12},
  // moments
  {name:'principle of moments: 4 kg at 1 m balances 2 kg at 2 m',got:()=>M.seesaw(P({s1:4,d1:1,s2:2,d2:2})).net,want:0,tol:1e-12,abs:true},
  {name:'balanced see-saw stays level',got:()=>M.seesawPath(P({s1:4,d1:1,s2:2,d2:2})).at(-1).ph,want:0,tol:1e-15,abs:true},
  {name:'4 kg at 1 m vs 2 kg at 1 m: left end goes down to the stop',got:()=>M.seesawPath(P({s1:4,d1:1,s2:2,d2:1})).at(-1).ph*180/Math.PI,want:-M.TILT,tol:1e-9},
  {name:'initial angular acceleration of the see-saw = τ_net / I',got:()=>{const p=P({s1:4,d1:1,s2:2,d2:1}),a=M.seesawPath(p,.02,1e-4);return a[1].w/a[1].t},want:-19.6/(4+2+M.PLANK_I),tol:2e-3},
  // flywheel
  {name:'disc I = ½MR²: 20 kg, 0.2 m → 0.4 kg m²',got:()=>M.inertia(P({shape:'disc',Mw:20,R:.2})),want:.4,tol:1e-12},
  {name:'ring of the same mass and radius has twice the I',got:()=>M.inertia(P({shape:'ring'}))/M.inertia(P({shape:'disc'})),want:2,tol:1e-12},
  {name:'α = FR/I: 25 N on a 20 kg, 20 cm flywheel = 12.5 rad/s²',got:()=>M.wheel(P({})).al,want:12.5,tol:1e-12,src:S},
  {name:'work by the pull over 2 m of cord = 50 J',got:()=>M.wheel(P({})).W,want:50,tol:1e-12,src:S},
  {name:'ideal: rotational KE gained = work done (50 J)',got:()=>M.wheel(P({})).K,want:50,tol:1e-12},
  {name:'ω² = 2αθ at the end (kinematics of rotation)',got:()=>{const r=M.wheel(P({}));return r.wEnd**2/(2*r.al*r.thEnd)},want:1,tol:1e-12},
  {name:'rim speed v = ωR equals the cord speed',got:()=>{const q=M.wheelAt(P({}),.9);return q.v-q.w*.2},want:0,tol:1e-12,abs:true},
  {name:'cord unwound s = Rθ (2 m ↔ 10 rad)',got:()=>M.wheel(P({})).thEnd,want:10,tol:1e-12},
  {name:'real: work = K + heat (axle friction 1 N m)',got:()=>{const r=M.wheel(P({}),'real');return r.K+r.heat},want:50,tol:1e-12},
  {name:'real: heat = τ_friction × θ = 10 J',got:()=>M.wheel(P({}),'real').heat,want:10,tol:1e-12},
  // angular momentum
  {name:'stool I = I_body + 2 m r² (arms out) = 5.05 kg m²',got:()=>M.stoolI(P({}),.9),want:5.05,tol:1e-12},
  {name:'ideal: L stays the same while the arms come in',got:()=>{const s=M.stoolPath(P({}));return Math.max(...s.map(q=>Math.abs(q.L-s[0].L)))},want:0,tol:1e-9,abs:true},
  {name:'ω_in / ω_out = I_out / I_in',got:()=>{const s=M.stoolPath(P({}));return s.at(-1).w/s[0].w},want:5.05/1.45,tol:1e-12},
  {name:'K rises by the same factor I_out / I_in',got:()=>{const s=M.stoolPath(P({}));return s.at(-1).K/s[0].K},want:5.05/1.45,tol:1e-9},
  {name:'turntable: I falls to 2/5, 40 rev/min → 100 rev/min',got:()=>{const p=P({Ib:0,md:1,ro:1,ri:Math.sqrt(.4),ws:40*2*Math.PI/60}),s=M.stoolPath(p);return s.at(-1).w*60/(2*Math.PI)},want:100,tol:1e-9,src:S},
  {name:'real: friction torque lowers L at 0.3 N m per second',got:()=>{const s=M.stoolPath(P({}),'real');return(s[0].L-M.at(s,4).L)/4},want:.3,tol:1e-3}];

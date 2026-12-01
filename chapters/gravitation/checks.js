// Physics checks for the gravitation lab. Run: node tools/check.mjs gravitation
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const S='NCERT Physics XI Ch 7 exercises (from memory, check)';
export default [
  // Earth constants
  {name:'GM = gR² ≈ 4.01 × 10¹⁴ m³/s²',got:()=>M.GM,want:4.01408e14,tol:1e-5},
  {name:'mass of the Earth M = gR²/G ≈ 6.0 × 10²⁴ kg',got:()=>M.ME,want:6.018e24,tol:1e-3},
  // Kepler
  {name:'law of periods: a = 4 AU → T = 8 yr',got:()=>M.period(4),want:8,tol:1e-12},
  {name:'Earth (a = 1 AU) → T = 1 yr',got:()=>M.period(1),want:1,tol:1e-12},
  {name:'T²/a³ is the same for every orbit',got:()=>M.period(2.7)**2/2.7**3,want:1,tol:1e-12},
  {name:'orbit closes: back at perihelion after one period',got:()=>{const p=P({}),q=M.kep(p,M.period(p.a));return Math.hypot(q.x-p.a*(1-p.e),q.y)},want:0,tol:1e-9,abs:true},
  {name:'Sun at the focus: r_near + r_far = 2a',got:()=>{const k=M.kepFacts(P({}));return k.rp+k.ra},want:3.2,tol:1e-12},
  {name:'equal areas: each eighth of the period sweeps πab/8 (e = 0.6)',got:()=>{const p=P({}),T=M.period(p.a),k=M.kepFacts(p);let w=0;for(let i=0;i<8;i++)w=Math.max(w,Math.abs(M.swept(p,i*T/8,(i+1)*T/8)/(k.area/8)-1));return w},want:0,tol:1e-5,abs:true},
  {name:'areal speed ½|r × v| is constant (perihelion vs a later point)',got:()=>{const p=P({}),a=M.kep(p,0),b=M.kep(p,.73);return(a.x*a.vy-a.y*a.vx)/(b.x*b.vy-b.y*b.vx)},want:1,tol:1e-9},
  {name:'r_near v_near = r_far v_far (angular momentum): v ratio 4 for e = 0.6',got:()=>{const k=M.kepFacts(P({}));return k.vp/k.va},want:4,tol:1e-12},
  {name:'vis-viva: v² = GM(2/r − 1/a) at any point',got:()=>{const p=P({}),q=M.kep(p,.41);return q.v**2/(M.GMS*(2/q.r-1/p.a))},want:1,tol:1e-9},
  {name:'Earth’s orbital speed 2π AU/yr ≈ 29.8 km/s',got:()=>M.kep(P({a:1,e:0}),0).v*M.AUYR,want:29.78,tol:2e-3},
  {name:'circle at 4 AU: speed half of Earth’s (v ∝ 1/√a)',got:()=>M.kep(P({a:4,e:0}),1).v/M.kep(P({a:1,e:0}),0).v,want:.5,tol:1e-9},
  // g with height and depth
  {name:'63 N on the ground → 28 N at height R/2',got:()=>M.weightAt(63,1.5),want:28,tol:1e-12,src:S},
  {name:'250 N on the ground → 125 N halfway to the centre',got:()=>M.weightAt(250,.5),want:125,tol:1e-12,src:S},
  {name:'g at the centre is 0',got:()=>M.gAt(0),want:0,tol:1e-12,abs:true},
  {name:'g is continuous at the surface (9.8 from both sides)',got:()=>M.gAt(1-1e-12)-M.gAt(1),want:0,tol:1e-9,abs:true},
  {name:'g at r = 2R is a quarter: 2.45 m/s²',got:()=>M.gAt(2),want:2.45,tol:1e-12},
  {name:'small height: g(h) ≈ g(1 − 2h/R) (h = 10 km)',got:()=>M.gAt(1+1e4/M.R)/(M.g*(1-2e4/M.R)),want:1,tol:1e-5},
  // Newton's cannon
  {name:'orbit speed at the ground √(gR) = 7.92 km/s',got:()=>M.vOrbit()/1e3,want:7.9196,tol:1e-4},
  {name:'escape speed √(2gR) = 11.2 km/s',got:()=>M.vEsc()/1e3,want:11.2,tol:1e-9},
  {name:'v_escape / v_orbit = √2',got:()=>M.vEsc()/M.vOrbit(),want:Math.SQRT2,tol:1e-12},
  {name:'period just above the ground 2π√(R/g) ≈ 84.6 min',got:()=>2*Math.PI*Math.sqrt(M.R/M.g)/60,want:84.6,tol:1e-3},
  {name:'tower top (100 km): orbit speed √(GM/r) = 7.86 km/s',got:()=>M.vOrbit(M.R0)/1e3,want:7.8584,tol:1e-4},
  {name:'cannon at that speed: height stays 100 km all the way round',got:()=>{const c=M.cannon(P({v:M.vOrbit(M.R0)/1e3}));return Math.max(...c.pts.map(q=>Math.abs(q.r-M.R0)))},want:0,tol:1,abs:true},
  {name:'…and comes back after 2π√(r³/GM) = 86.6 min',got:()=>M.cannon(P({v:M.vOrbit(M.R0)/1e3})).tEnd/60,want:84.6263*1.015625**1.5,tol:1e-4},
  {name:'speed set by the Orbit speed button (7.86) still counts as a circle',got:()=>M.cannon(P({v:7.86})).fate==='circle'?1:0,want:1,tol:0},
  {name:'speed set by the Escape speed button (11.12) escapes',got:()=>M.cannon(P({v:Math.ceil(M.vEsc(M.R0)/10)/100})).fate==='escape'?1:0,want:1,tol:0},
  {name:'cannon at 6 km/s crashes',got:()=>M.cannon(P({v:6})).fate==='crash'?1:0,want:1,tol:0},
  {name:'cannon at 10 km/s: ellipse reaching r₀(1+e)/(1−e) = 4.32R, e = r₀v²/GM − 1',got:()=>Math.max(...M.cannon(P({v:10}),'ideal',1).pts.map(q=>q.r))/M.R,want:(()=>{const e=M.R0*1e8/M.GM-1;return M.R0*(1+e)/(1-e)/M.R})(),tol:1e-4},
  {name:'cannon at 7 km/s from the tower comes down (crash)',got:()=>M.cannon(P({v:7})).fate==='crash'?1:0,want:1,tol:0},
  {name:'energy ½v² − GM/r conserved along the 10 km/s path (RK4)',got:()=>{const c=M.cannon(P({v:10}));return Math.max(...c.pts.map(q=>Math.abs((q.v**2/2-M.GM/q.r)/c.eps-1)))},want:0,tol:1e-6,abs:true},
  {name:'angular momentum r × v conserved along the path',got:()=>{const c=M.cannon(P({v:10})),L0=M.R0*c.vs;return Math.max(...c.pts.map(q=>Math.abs((q.x*q.vy-q.y*q.vx)/L0-1)))},want:0,tol:1e-6,abs:true},
  {name:'cannon at 11.2 km/s escapes (total energy ≥ 0)',got:()=>M.cannon(P({v:11.2})).fate==='escape'?1:0,want:1,tol:0},
  {name:'rocket fired up at 5 km/s rises 1.6 × 10⁶ m',got:()=>M.riseHeight(5e3),want:1.593e6,tol:1e-3,src:S},
  // satellite
  {name:'satellite at 400 km: v = √(GM/r) = 7.68 km/s',got:()=>M.sat(P({h:400})).v/1e3,want:7.683,tol:1e-3},
  {name:'T² ∝ r³ for satellites: T = 2π√(r³/GM)',got:()=>{const s=M.sat(P({h:1000}));return s.T/(2*Math.PI*Math.sqrt(s.r**3/M.GM))},want:1,tol:1e-12},
  {name:'E = −K (circular orbit)',got:()=>{const s=M.sat(P({}));return s.E/-s.K},want:1,tol:1e-12},
  {name:'U = −2K',got:()=>{const s=M.sat(P({}));return s.U/(-2*s.K)},want:1,tol:1e-12},
  {name:'200 kg at 400 km: energy to escape = 5.9 × 10⁹ J',got:()=>-M.sat(P({h:400,ms:200})).E,want:5.90e9,tol:2e-3,src:S},
  {name:'geostationary height ≈ 35 900 km (NCERT: about 35 800 km)',got:()=>M.hGeo/1e3,want:35863,tol:1e-3},
  {name:'speed of the ground at the equator 2πR/day ≈ 0.47 km/s',got:()=>M.vSpin/1e3,want:.4667,tol:1e-3},
  {name:'real mode: 7.39 km/s from the tower + the tower’s own 0.47 km/s = orbit speed 7.86',got:()=>M.cannon(P({v:7.385}),'real').vs/1e3,want:M.vOrbit(M.R0)/1e3,tol:1e-4}
];

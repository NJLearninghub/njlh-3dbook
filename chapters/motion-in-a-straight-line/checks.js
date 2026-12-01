// Physics checks for this lab: NCERT-type numbers, limiting cases and the kinematic equations.
// Run all chapters: `node tools/check.mjs`, or open tools/check.html in a browser.
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  // Car: kinematic equations
  {name:'from rest, a = 2 m/s² for 5 s: v = u + at = 10 m/s',got:()=>M.car(P({u:0,a:2}),5).v,want:10,tol:1e-12},
  {name:'…and x = ut + ½at² = 25 m (area of the v–t triangle)',got:()=>M.car(P({u:0,a:2}),5).x,want:25,tol:1e-12},
  {name:'v² = u² + 2ax holds at an arbitrary time',got:()=>{const p=P({u:7,a:1.5}),s=M.car(p,3.3);return (s.v**2)/(p.u**2+2*p.a*s.x)},want:1,tol:1e-12},
  {name:'x = (u + v)t/2 (average of the end velocities)',got:()=>{const p=P({u:4,a:2.5}),s=M.car(p,6);return s.x/((p.u+s.v)/2*6)},want:1,tol:1e-12},
  {name:'constant velocity: equal distances in equal times',got:()=>{const p=P({u:12,a:0});return (M.car(p,3).x-M.car(p,2).x)-(M.car(p,8).x-M.car(p,7).x)},want:0,tol:1e-12,abs:true},
  {name:'braking 20 m/s at 5 m/s²: stopping distance 40 m',got:()=>M.stopDist(P({u:20,a:-5})),want:40,tol:1e-12},
  {name:'…the simulated car really stops at 40 m and stays there',got:()=>M.car(P({u:20,a:-5}),9).x,want:40,tol:1e-12},
  {name:'stopping distance ∝ u²: double the speed → 4 ×',got:()=>M.stopDist(P({u:30,a:-5}))/M.stopDist(P({u:15,a:-5})),want:4,tol:1e-12},
  {name:'brakes never reverse the car (v ≥ 0 after stopping)',got:()=>M.car(P({u:10,a:-4}),30).v,want:0,tol:0,abs:true},
  {name:'real: 0.7 s reaction adds u·t_r → 14 + 40 = 54 m',got:()=>M.stopDist(P({u:20,a:-5}),'real'),want:54,tol:1e-12},
  {name:'real: simulated car stops at 54 m',got:()=>M.car(P({u:20,a:-5}),10,'real').x,want:54,tol:1e-12},
  {name:'run ends when the car reaches 100 m (u = 10, a = 2: t = 6.18 s)',got:()=>M.carEnd(P({u:10,a:2})),want:(-10+Math.sqrt(100+400))/2,tol:1e-12},
  // Vertical motion
  {name:'NCERT-type: thrown up at 20 m/s from 25 m, g = 10: rises 20 m',got:()=>{const I=M.fallIdeal(P({h:25,uy:20,g:10}));return I.Hmax-25},want:20,tol:1e-12,src:'NCERT XI Ch 2 worked example (ball from a multistorey building)'},
  {name:'…and hits the ground after 5 s',got:()=>M.fallIdeal(P({h:25,uy:20,g:10})).T,want:5,tol:1e-12},
  {name:'…sampled path really ends at y = 0 at t = 5 s',got:()=>{const pa=M.fallPath(P({h:25,uy:20,g:10}));return pa.at(-1).t},want:5,tol:1e-12},
  {name:'reaction-time ruler: falls 21 cm in 0.207 s',got:()=>M.fallIdeal(P({h:.21,uy:0,g:9.8})).T,want:0.20702,tol:1e-4,src:'NCERT XI Ch 2 reaction-time example'},
  {name:'Galileo: distances in seconds 1, 2, 3 are 1 : 3 : 5 (2nd/1st)',got:()=>M.nthSecond(9.8,2)/M.nthSecond(9.8,1),want:3,tol:1e-12},
  {name:'Galileo: 3rd/1st = 5',got:()=>M.nthSecond(9.8,3)/M.nthSecond(9.8,1),want:5,tol:1e-12},
  {name:'drop from 45 m (g = 9.8): T = √(2h/g) = 3.030 s',got:()=>M.fallIdeal(P({h:45,uy:0})).T,want:Math.sqrt(90/9.8),tol:1e-12},
  {name:'impact speed √(u² + 2gh) matches the path',got:()=>{const p=P({h:30,uy:8});return Math.abs(M.fallPath(p).at(-1).v)/M.fallIdeal(p).vImp},want:1,tol:1e-9},
  // Real: drag
  {name:'cricket ball terminal speed ≈ 37 m/s',got:()=>M.terminal(P({obj:'ball'})),want:36.95,tol:2e-3},
  {name:'ping-pong ball terminal speed ≈ 8.6 m/s',got:()=>M.terminal(P({obj:'tt'})),want:8.641,tol:2e-3},
  {name:'real RK4 matches the exact drag solution t = arccosh(e^{Kh})/√(gK) (ball, 45 m)',got:()=>{const p=P({h:45,uy:0,obj:'ball'}),K=M.OBJ.ball.K;return M.fallSummary(M.fallPath(p,'real')).T/(Math.acosh(Math.exp(K*45))/Math.sqrt(9.8*K))},want:1,tol:1e-5},
  {name:'…ping-pong ball, 45 m',got:()=>{const p=P({h:45,uy:0,obj:'tt'}),K=M.OBJ.tt.K;return M.fallSummary(M.fallPath(p,'real')).T/(Math.acosh(Math.exp(K*45))/Math.sqrt(9.8*K))},want:1,tol:1e-5},
  {name:'real cricket ball from 45 m lands later than ideal (3.03 s)',got:()=>M.fallSummary(M.fallPath(P({h:45,uy:0,obj:'ball'}),'real')).T>M.fallIdeal(P({h:45})).T?1:0,want:1,tol:0},
  {name:'real ping-pong ball never beats its terminal speed',got:()=>M.fallSummary(M.fallPath(P({h:45,uy:0,obj:'tt'}),'real')).vImp<M.terminal(P({obj:'tt'}))?1:0,want:1,tol:0},
  {name:'real ping-pong ball from 45 m reaches ≈ 99% of terminal speed',got:()=>M.fallSummary(M.fallPath(P({h:45,uy:0,obj:'tt'}),'real')).vImp/M.terminal(P({obj:'tt'})),want:1,tol:.02},
  // Relative velocity
  {name:'NCERT-type trains: A 15 m/s north, B 25 m/s south → v_BA = −40 m/s',got:()=>M.vRel(P({vA:15,vB:-25})).BA,want:-40,tol:1e-12,src:'NCERT XI Ch 2 worked example (two trains on parallel tracks)'},
  {name:'…ground seen from B moves at +25 m/s',got:()=>0-P({vB:-25}).vB,want:25,tol:1e-12},
  {name:'v_AB = −v_BA',got:()=>{const r=M.vRel(P({vA:7,vB:-3}));return r.AB+r.BA},want:0,tol:1e-12,abs:true},
  {name:'trains level after 150 m ÷ 40 m/s = 3.75 s',got:()=>M.tMeet(P({vA:15,vB:-25})),want:3.75,tol:1e-12},
  {name:'positions agree at the meeting time',got:()=>{const p=P({vA:15,vB:-25}),s=M.trains(p,M.tMeet(p));return s.xA-s.xB},want:0,tol:1e-9,abs:true},
];

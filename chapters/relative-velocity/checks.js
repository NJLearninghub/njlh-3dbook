import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'still air, standing: umbrella upright',got:()=>M.tilt(P({})),want:0,tol:1e-12,abs:true},
  {name:'cyclist 10 m/s, rain 30 m/s → θ = 18.43°',got:()=>M.tilt(P({vm:10})),want:18.435,tol:1e-4},
  {name:'cyclist going east tilts the umbrella east (+1)',got:()=>M.tiltSign(P({vm:10})),want:1,tol:0},
  {name:'rain speed seen by cyclist = 31.6 m/s',got:()=>M.relSpeed(P({vm:10})),want:31.623,tol:1e-4},
  {name:'wind 12 m/s east→west, rain 35 m/s → θ = 18.9°, towards east',got:()=>M.tilt(P({vr:35,w:-12}))*M.tiltSign(P({vr:35,w:-12})),want:18.92,tol:1e-3},
  {name:'walking with the wind at the same speed: rain looks vertical',got:()=>M.tilt(P({w:5,vm:5})),want:0,tol:1e-12,abs:true},
  {name:'NCERT swimmer: 4 km/h across, 1 km → 15 min',got:()=>M.boat(P({})).t*60,want:15,tol:1e-12},
  {name:'NCERT swimmer: drift 750 m',got:()=>M.boat(P({})).drift,want:750,tol:1e-12},
  {name:'faster current, heading across: time unchanged',got:()=>M.boat(P({vw:6})).t*60,want:15,tol:1e-12},
  {name:'no-drift heading: sin φ = 3/4 → 48.59°',got:()=>M.phiZero(P({})),want:48.590,tol:1e-4},
  {name:'no-drift heading gives zero drift',got:()=>M.boat(P({phi:M.phiZero(P({}))})).drift,want:0,tol:1e-9,abs:true},
  {name:'shortest path time = W/√(vb² − vw²) = 22.7 min',got:()=>M.boat(P({phi:M.phiZero(P({}))})).t*60,want:60/Math.sqrt(7),tol:1e-9},
  {name:'quiz: vb 5, vw 3, shortest path → 15 min',got:()=>M.boat(P({vb:5,phi:M.phiZero(P({vb:5}))})).t*60,want:15,tol:1e-9},
  {name:'boat slower than river: no zero-drift heading (1 = none)',got:()=>M.phiZero(P({vb:2,vw:3}))===null?1:0,want:1,tol:0},
];

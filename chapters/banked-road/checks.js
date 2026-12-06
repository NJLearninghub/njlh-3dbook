import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT racetrack: R = 300 m, θ = 15°: optimum speed 28.1 m/s',got:()=>M.v0(P({R:300,th:15})),want:28.07,tol:2e-3},
  {name:'NCERT racetrack: μ = 0.2 → maximum speed 38.1 m/s',got:()=>M.vmax(P({R:300,th:15,mu:.2})),want:38.13,tol:2e-3},
  {name:'NCERT cyclist: 18 km/h, R = 3 m, μ = 0.1 → v²/Rg = 0.85, so it slips',got:()=>5*5/(3*M.g),want:.85,tol:2e-3},
  {name:'cyclist slips outward (1 = yes)',got:()=>M.grip(P({R:3,v:5,mu:.1,th:0,m:70}))==='out'?1:0,want:1,tol:0},
  {name:'step 2: level road, μ = 0.6, R = 20 m → v_max = √(μRg) = 10.8 m/s',got:()=>M.vmax(P({R:20,th:0,mu:.6})),want:10.844,tol:1e-3},
  {name:'limit: θ = 0 → v_max = √(μRg)',got:()=>M.vmax(P({R:50,th:0,mu:.4})),want:14,tol:1e-9},
  {name:'limit: μ = 0 → v_max = v₀ = v_min',got:()=>M.vmax(P({th:25,mu:0}))-M.vmin(P({th:25,mu:0})),want:0,tol:1e-9,abs:true},
  {name:'limit: μ = 0 → v_max = √(Rg tanθ)',got:()=>M.vmax(P({th:25,mu:0}))/M.v0(P({th:25})),want:1,tol:1e-12},
  {name:'step 6: θ = 30°, μ = 0.2, R = 20 m → v_min = 8.1 m/s',got:()=>M.vmin(P({R:20,th:30,mu:.2})),want:8.14,tol:2e-3},
  {name:'at v₀ no friction is needed',got:()=>M.forces(P({th:20,v:M.v0(P({th:20}))})).f,want:0,tol:1e-6,abs:true},
  {name:'Newton’s 2nd law, vertical: N cosθ − f sinθ = mg',got:()=>{const p=P({th:22,v:13}),F=M.forces(p),t=22*Math.PI/180;return F.N*Math.cos(t)-F.f*Math.sin(t)},want:1000*9.8,tol:1e-12},
  {name:'Newton’s 2nd law, radial: N sinθ + f cosθ = mv²/R',got:()=>{const p=P({th:22,v:13}),F=M.forces(p),t=22*Math.PI/180;return F.N*Math.sin(t)+F.f*Math.cos(t)},want:1000*169/20,tol:1e-12},
  {name:'mass cancels: v_max same for 1000 kg and 10 000 kg',got:()=>M.vmax(P({th:15,m:10000}))/M.vmax(P({th:15,m:1000})),want:1,tol:1e-12},
  {name:'quiz: bank for 20 m/s on R = 40 m → θ = 45.6°',got:()=>Math.atan(400/(40*M.g))*180/Math.PI,want:45.6,tol:1e-3},
];

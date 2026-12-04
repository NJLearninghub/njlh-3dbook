import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const t4=P({part:'line',Vt:4000}),t40=P({part:'line',Vt:40000});
export default [
  {name:'NCERT example: 2300 V on 4000 turns, 230 V wanted → 400 secondary turns',got:()=>M.nsFor(2300,4000,230),want:400,tol:1e-12},
  {name:'… and with 400 turns the output is 230 V',got:()=>M.Vs(P()),want:230,tol:1e-12},
  {name:'same emf per turn in both coils: Vp/Np = Vs/Ns',got:()=>{const p=P({Vp:220,Np:100,Ns:1000});return(M.Vs(p)/p.Ns)/(p.Vp/p.Np)},want:1,tol:1e-12},
  {name:'ideal transformer: power in = power out',got:()=>{const p=P({Vp:220,Np:100,Ns:1000,Rl:500});return p.Vp*M.Ip(p)/M.Pout(p)},want:1,tol:1e-12},
  {name:'current ratio Is/Ip = Np/Ns',got:()=>{const p=P();return M.Is(p)/M.Ip(p)},want:4000/400,tol:1e-12},
  {name:'steady DC in the primary → no output',got:()=>M.Vs(P({ac:false})),want:0,tol:0,abs:true},
  {name:'NCERT exercise: 800 kW town, 15 km of 0.5 Ω/km two-wire line → Rline = 15 Ω',got:()=>M.Rline(t4),want:15,tol:1e-12},
  {name:'… at 4000 V the line loss is 600 kW',got:()=>M.loss(t4),want:600e3,tol:1e-12},
  {name:'… the plant must supply 1400 kW',got:()=>M.plantP(t4),want:1400e3,tol:1e-12},
  {name:'… so the step-up transformer is 440 V to 7000 V',got:()=>M.Vsend(t4),want:7000,tol:1e-12},
  {name:'NCERT exercise: at 40000 V the loss is only 6 kW',got:()=>M.loss(t40),want:6e3,tol:1e-12},
  {name:'… the plant supplies 806 kW',got:()=>M.plantP(t40),want:806e3,tol:1e-12},
  {name:'… through a 440 V to 40300 V transformer',got:()=>M.Vsend(t40),want:40300,tol:1e-12},
  {name:'10 times the line voltage → 1/100 of the loss',got:()=>M.loss(t40)/M.loss(t4),want:.01,tol:1e-12},
  {name:'NCERT exercise: 300 m head, 100 m³/s, 60% efficient → 176 MW',got:()=>M.hydro(P({part:'plant'})),want:176e6,tol:.003}];

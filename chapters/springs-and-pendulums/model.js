// Model: what sets the period. Two stations side by side, a reference (A) and a test (B). Springs: T = 2π√(m/k_eff)
// with k_eff = k (one spring), k/2 (two in series), 2k (two in parallel). Pendulums: T = 2π√(L/g_eff) for small swings,
// g_eff = g + a in a lift, and the exact period 4√(L/g)·K(sin θ₀/2) for big swings. A driven, lightly damped spring
// shows resonance. Pure functions; checks.js tests them, and world.js integrates the motion and measures periods.
export const g=9.8;
export const supportsReal=false;
export const defaults={sys:'spring',k:40,mA:.25,mB:1,cfgA:'vert',cfgB:'vert',amp:5,LA:1,LB:1,thA:5,thB:5,a:0,lift:false,fd:1.5,graph:true,slow:false};
export const keff=(cfg,k)=>cfg==='series'?k/2:cfg==='parallel'?2*k:k;
export const Tspring=(m,k)=>2*Math.PI*Math.sqrt(m/k);
export const sag=(cfg,m,k)=>cfg==='hor'?0:m*g/keff(cfg,k);              // static stretch when hanging (m)
export const Tpend=(L,ge)=>ge>0?2*Math.PI*Math.sqrt(L/ge):Infinity;
export const geff=a=>Math.max(g+a,0);
export function agm(a,b){for(let i=0;i<40;i++){const m=(a+b)/2;b=Math.sqrt(a*b);a=m}return a}
export const K=k=>Math.PI/(2*agm(1,Math.sqrt(1-k*k)));
export const Texact=(L,ge,th0deg)=>ge>0?4*Math.sqrt(L/ge)*K(Math.sin(th0deg*Math.PI/360)):Infinity;
export const secondsL=g/(Math.PI*Math.PI);                                // period 2 s
// resonance: mass m on spring k, top of the spring driven ±D at f_d, damping b
export const RES={m:.25,b:.25,D:.01};
export const w0=k=>Math.sqrt(k/RES.m);
export const ampDriven=(k,fd)=>{const w=2*Math.PI*fd,W0=w0(k);return k*RES.D/RES.m/Math.sqrt((W0*W0-w*w)**2+(RES.b*w/RES.m)**2)};
export const Qf=k=>RES.m*w0(k)/RES.b;

// ---------- readouts ----------
const f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
const CFG={vert:'one spring',hor:'one spring, on a table',series:'two springs in series',parallel:'two springs side by side'};
export function readouts(p,mode,st){st=st||{};
  if(p.sys==='spring'){const kA=keff(p.cfgA,p.k),kB=keff(p.cfgB,p.k),TA=Tspring(p.mA,kA),TB=Tspring(p.mB,kB);
    return{TA,TB,rat:TB/TA,kB,TmB:st.TmB??null,note:`A: ${CFG[p.cfgA]}, ${p.mA} kg, k_eff = ${kA} N/m. B: ${CFG[p.cfgB]}, ${p.mB} kg, k_eff = ${kB} N/m. T = 2π√(m/k_eff), so T_B/T_A = ${f2(TB/TA)}.`}}
  if(p.sys==='res'){const f0=w0(p.k)/(2*Math.PI);return{f0,fdr:p.fd,Am:st.Am??null,At:ampDriven(p.k,p.fd)*100,note:`Natural frequency f₀ = ${f2(f0)} Hz. Driving at ${f2(p.fd)} Hz, the steady swing is ${f2(ampDriven(p.k,p.fd)*100)} cm for a 1 cm push; at f₀ it is ${f2(ampDriven(p.k,f0)*100)} cm.`}}
  const ge=p.lift?geff(p.a):g,TA=Tpend(p.LA,g),TB=Tpend(p.LB,ge),TBx=Texact(p.LB,ge,p.thB);
  return{TA,TB,TBx,TmB:st.TmB??null,ge,note:ge<=0?'In free fall nothing pulls the bob back toward the bottom, so it does not swing at all.':`B: L = ${p.LB} m, g_eff = ${f2(ge)} m/s². Small-swing formula ${f3(TB)} s; exact for ${p.thB}°: ${f3(TBx)} s (${f2((TBx/TB-1)*100)}% longer).`}}

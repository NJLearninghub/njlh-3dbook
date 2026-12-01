// Model: the classic derivation of gas pressure, done with a model "molecule" big enough to see: a ball of mass m (kg)
// in a cube of side l (m). The algebra is exactly the one used for real molecules.
//   one hit on wall A:      Δp = 2 m vx
//   time between hits on A: Δt = 2l / vx            (vy, vz do not change vx)
//   average force:          F = Δp/Δt = m vx² / l
//   pressure:               P = F / l² = m vx² / V
//   N molecules:            P = (m/V)(vx1² + vx2² + …) = (mN/V)⟨vx²⟩
//   every direction alike:  ⟨vx²⟩ = ⟨vy²⟩ = ⟨vz²⟩ = ⅓⟨v²⟩  ⇒  P = ⅓ (mN/V) ⟨v²⟩ = ⅓ ρ v_rms²
//   energy:                 PV = ⅔ N (½ m ⟨v²⟩) = ⅔ E
// Molecules do not collide with each other here (an ideal gas; such collisions only swap momentum between molecules).
// Pure functions; checks.js tests them, and world.js measures the same quantities from the motion.
export const supportsReal=false;
export const defaults={sys:'one',m:.1,vx:2,vy:0,l:2,N:50,vr:3,seed:7,rung:7,graph:true,slow:false};
export const dp=(m,vx)=>2*m*vx;
export const dtHits=(l,vx)=>2*l/vx;
export const force1=(m,vx,l)=>dp(m,vx)/dtHits(l,vx);
export const press1=(m,vx,l)=>force1(m,vx,l)/(l*l);
export const pressN=(m,V,vx2)=>m/V*vx2.reduce((a,b)=>a+b,0);     // exact, from each molecule's vx²
export const pressIdeal=(m,N,V,v2mean)=>m*N/V*v2mean/3;           // ⅓ ρ ⟨v²⟩
export const rho=(m,N,V)=>m*N/V;
export const energy=(m,v2)=>.5*m*v2.reduce((a,b)=>a+b,0);
// small seeded random numbers, so a class sees the same molecules
export function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
export function gauss(r){let u=0,v=0;while(u===0)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
export function makeGas(N,vr,seed){const r=rng(seed),s=vr/Math.sqrt(3),o=[];for(let i=0;i<N;i++)o.push({v:[gauss(r)*s,gauss(r)*s,gauss(r)*s],x:[r()-.5,r()-.5,r()-.5]});return o}
export const avg=(a,f)=>a.reduce((s,x)=>s+f(x),0)/a.length;
// ---------- readouts ----------
const f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
export function readouts(p,mode,st){st=st||{};const V=p.l**3;
  if(p.sys==='one'){const F=force1(p.m,p.vx,p.l),P=press1(p.m,p.vx,p.l);
    return{dp:dp(p.m,p.vx),dt:dtHits(p.l,p.vx),dtm:st.dtm??null,F,Fm:st.Fm??null,P,Pm:st.Pm??null,
      note:`Δp = 2mv_x = ${f2(dp(p.m,p.vx))} kg·m/s per hit; a hit every 2l/v_x = ${f2(dtHits(p.l,p.vx))} s; F = mv_x²/l = ${f3(F)} N; P = F/l² = ${f3(P)} Pa.`}}
  const vx2=st.vx2??null,v2=st.v2??null,N=p.N;
  return{vx2,v23:v2!=null?v2/3:null,Pex:st.Pex??null,P13:v2!=null?pressIdeal(p.m,N,V,v2):null,Pm:st.Pm??null,rho:rho(p.m,N,V),
    note:vx2==null?'':`${N} molecules: ⟨v_x²⟩ = ${f2(vx2)}, ⅓⟨v²⟩ = ${f2(v2/3)} m²/s². P = (mN/V)⟨v_x²⟩ = ${f3(st.Pex)} Pa; ⅓ρv_rms² = ${f3(pressIdeal(p.m,N,V,v2))} Pa.`}}

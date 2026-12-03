// Model: free electrons in a metal wire (Drude picture). Between collisions an electron is pushed by eE; on average it keeps the
// push for the relaxation time τ, so it drifts at v_d = eEτ/m against E. Then I = n e A v_d, which gives Ohm's law V = IR with
// R = ρl/A and ρ = m/(n e² τ). For a metal, n stays fixed and τ falls as the temperature rises: ρ(T) = ρ20 (1 + α (T − 20 °C)).
// Panel units: V in volts, l in m, A in mm², T in °C.
export const supportsReal=false;
export const e=1.602e-19,me=9.109e-31;
export const defaults={mat:'cu',V:.5,l:1,A:.1,T:20,trail:true};
/** ρ at 20 °C (Ω m), α (per °C), n (free electrons per m³). ρ: NCERT table values; α: typical handbook values; n: one (Cu, Ag) or three (Al) electrons per atom. */
export const MAT={cu:{name:'copper',rho:1.7e-8,alpha:3.9e-3,n:8.5e28},al:{name:'aluminium',rho:2.7e-8,alpha:3.9e-3,n:18.1e28},ag:{name:'silver',rho:1.6e-8,alpha:3.8e-3,n:5.86e28}};
const mt=p=>MAT[p.mat]||MAT.cu;
export const rho=p=>mt(p).rho*(1+mt(p).alpha*(p.T-20));
export const R=p=>rho(p)*p.l/(p.A*1e-6);
export const I=p=>p.V/R(p);
export const Efield=p=>p.V/p.l;
/** v_d = I/(n e A) (m/s) */
export const vd=p=>I(p)/(mt(p).n*e*p.A*1e-6);
/** relaxation time τ = m/(n e² ρ) (s) */
export const tau=p=>me/(mt(p).n*e*e*rho(p));
/** the same drift from the electron's point of view: eEτ/m */
export const vdMicro=p=>e*Efield(p)*tau(p)/me;
export const vdFromI=(I,A,n)=>I/(n*e*A);
export const rhoFrom=(R,A,l)=>R*A/l;
export const alphaFrom=(R1,T1,R2,T2)=>(R2-R1)/(R1*(T2-T1));
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const e3=v=>{const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-300?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export const fmt=e3;
export function readouts(p){const v=vd(p);return{R:e3(R(p)),I:e3(I(p)),E:e3(Efield(p)),vd:e3(v),tau:e3(tau(p)),rho:e3(rho(p)),
  note:p.V===0?'No battery: the electrons move fast but in random directions, so on average none cross the wire. No current.'
    :`The electrons drift at ${e3(v)} m/s (about ${e3(v*1000)} mm/s) against E, while their random speeds are about 10⁵ to 10⁶ m/s. That slow drift of very many electrons carries ${e3(I(p))} A.`}}

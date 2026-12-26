// Model: a parallel-plate capacitor (fringing ignored) with a dielectric slab of constant K and thickness t that can be slid in.
// The part of the plates covered by the slab and the uncovered part are two capacitors side by side (in parallel):
//   C = ε0 A [ f/(d − t + t/K) + (1 − f)/d ],  f = fraction of the plate area covered by the slab.
// Battery connected: V is fixed, Q = CV. Battery disconnected: Q stays what it was at the moment of disconnecting, V = Q/C.
// Units in the panel: A in cm², d and t in mm, V in volts, the locked charge Qlock in pC.
export const supportsReal=false;
export const EPS0=8.854e-12;
export const defaults={A:60,d:3,K:6,t:3,ins:0,batt:true,V0:100,Qlock:0,field:true};
const m=p=>({A:p.A*1e-4,d:p.d*1e-3,t:Math.min(p.t,p.d)*1e-3,f:Math.max(0,Math.min(1,p.ins)),K:Math.max(1,p.K)});
/** capacitance with no slab (F) */
export const C0=p=>{const q=m(p);return EPS0*q.A/q.d};
/** effective gap of the covered part: d − t + t/K (m) */
export const gapK=p=>{const q=m(p);return q.d-q.t+q.t/q.K};
/** capacitance (F) */
export function C(p){const q=m(p);return EPS0*q.A*(q.f/(q.d-q.t+q.t/q.K)+(1-q.f)/q.d)}
/** charge (C) and voltage (V) */
export function state(p){const c=C(p),Q=p.batt?c*p.V0:(p.Qlock>0?p.Qlock*1e-12:c*p.V0);return{C:c,Q,V:Q/c}}
/** fields (V/m): in the uncovered gap, in the air beside the slab, inside the slab; free surface charge densities (C/m²) */
export function fields(p){const {V}=state(p),q=m(p),g=gapK(p),Eair=V/g;
  return{Eout:V/q.d,Eair,Eslab:Eair/q.K,sigOut:EPS0*V/q.d,sigIn:EPS0*Eair,sigB:EPS0*Eair*(1-1/q.K)}}
export const U=p=>{const s=state(p);return .5*s.Q*s.V};
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const e3=v=>{const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-300?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):v.toFixed(a>=100?0:a>=10?1:2)};
export const fmt=e3;
export function readouts(p){const s=state(p),f=fields(p),c0=C0(p),cov=p.ins>.001&&p.t>0&&p.K>1;
  const layer=cov&&p.t<p.d;// an air layer between the slab and a plate exists only when the slab is thinner than the gap
  const r={C:e3(s.C*1e12),r:(s.C/c0).toFixed(2),Q:e3(s.Q),V:e3(s.V),E:e3(f.Eout),Ea:layer?e3(f.Eair):null,Ek:cov?e3(f.Eslab):null,U:e3(U(p))};
  r.note=(p.batt?`Battery connected: V stays ${e3(p.V0)} V, so Q = CV = ${e3(s.Q)} C changes with C.`
    :`Battery disconnected: the charge cannot leave, Q = ${e3(s.Q)} C, so V = Q/C = ${e3(s.V)} V changes with C.`)
    +(layer?` Inside the slab E is ${e3(f.Eslab)} V/m, K times smaller than in the air layer next to it (${e3(f.Eair)} V/m).`:cov?` The slab fills the gap, so inside it E = V/d = ${e3(f.Eslab)} V/m.`:'');
  return r}

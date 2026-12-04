// Model: inductance (NCERT XII Ch 6, Inductance).
//   Self: a long solenoid (n turns per metre, radius r, length l): L = μ0 n² π r² l; back emf ε = −L dI/dt.
//   Mutual: a coil of N1 turns, area A1, inside a long solenoid of n2 turns per metre: M = μ0 n2 N1 A1 (with N1 = n1 l this is
//   NCERT's M = μ0 n1 n2 π r1² l). The same M works both ways (M12 = M21). ε2 = −M dI1/dt.
//   Two coaxial loops, radii r1 and r2 in one plane: exact M from elliptic integrals (engine/loopfield.js); for r1 ≪ r2, M = μ0 π r1²/(2 r2).
//   Energy: U = ½ L I² = (B²/2μ0) × volume, with B = μ0 n I.
import {MU0,mutualLoops} from '../../engine/loopfield.js';
export const supportsReal=false;
export const defaults={part:'self',n:10,r:2,l:50,I0:2,I1:4,dt:.1,n2:15,N1:1,A1:2,r1:1,r2:20,who:'outer'};
export const PARTS=['self','mutual','loops'];
export const Lsol=(n,r,l)=>MU0*(n*100)**2*Math.PI*(r/100)**2*(l/100);
export const L=p=>Lsol(p.n,p.r,p.l);
export const Msol=p=>MU0*p.n2*100*p.N1*p.A1*1e-4;
export const Mloops=p=>mutualLoops(p.r1/100,p.r2/100,0);
export const MloopsApprox=p=>MU0*Math.PI*(p.r1/100)**2/(2*p.r2/100);
export const rate=p=>(p.I1-p.I0)/p.dt;
export const Bsol=(n,I)=>MU0*n*100*I;
export const energy=(p,I)=>.5*L(p)*I*I;
export const fieldEnergy=(p,I)=>Bsol(p.n,I)**2/(2*MU0)*Math.PI*(p.r/100)**2*(p.l/100);
export const Mof=p=>p.part==='mutual'?Msol(p):p.part==='loops'?Mloops(p):L(p);
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+v.toFixed(a>=100?0:a>=10?1:2):+v.toPrecision(3)).toString()};
export function readouts(p,mode,st){st=st||{};const I=st.I??p.I0,ramp=!!st.ramp,k=Mof(p),e=ramp?-k*rate(p):0;
  if(p.part==='self')return{L:fmt(L(p))+' H',I:fmt(I)+' A',emf:fmt(e)+' V',emfR:fmt(-L(p)*rate(p))+' V',B:fmt(Bsol(p.n,I))+' T',U:fmt(energy(p,I))+' J',UB:fmt(fieldEnergy(p,I))+' J',
    note:ramp?(rate(p)>0?'The current is rising: the back emf pushes against it.':'The current is falling: the back emf tries to keep it flowing.'):'The current is steady: no back emf.'};
  if(p.part==='mutual')return{M:fmt(Msol(p))+' H',I:fmt(I)+' A',emf:fmt(e)+' V',emfR:fmt(-Msol(p)*rate(p))+' V',link:fmt(Msol(p)*I)+' Wb',
    note:`Current in the ${p.who==='outer'?'outer solenoid, emf in the inner coil':'inner coil, emf in the outer solenoid'}. M is the same both ways.`};
  return{M:fmt(Mloops(p))+' H',Ma:fmt(MloopsApprox(p))+' H',err:fmt(100*(MloopsApprox(p)/Mloops(p)-1))+' %',I:fmt(I)+' A',emf:fmt(e)+' V',
    note:'The approximation μ0πr1²/2r2 treats the field over the small loop as the field at the big loop’s centre. It is good when r1 ≪ r2.'}}

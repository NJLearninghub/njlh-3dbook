// Model: the bar magnet as an equivalent solenoid (rationalised NCERT XII Ch 5).
//   A bar magnet's field is the field of a solenoid whose surface current is the magnet's magnetisation: both are sums of current
//   loops, so the lines are closed and the net flux out of any closed surface is zero (Gauss's law for magnetism).
//   Far from a short magnet (r ≫ its length) the field is a dipole field:
//     on the axis           B = (μ0/4π) 2m/r³   (along m)
//     on the equator        B = (μ0/4π) m/r³    (opposite to m), half the axial value at the same r.
//   A solenoid of N turns, area A, current I has magnetic moment m = N I A along its axis (right-hand rule).
//   Exact loop fields come from engine/loopfield.js (complete elliptic integrals), so the checks can test the dipole formulas.
import {MU0,loopB,solenoidB} from '../../engine/loopfield.js';
export {MU0};
export const supportsReal=false;
export const defaults={view:'lines',cut:false,gx:2,gr:1.4,m:.48,r:10,N:800,I:3,A:2.5};
export const Baxial=(m,rcm)=>MU0/(4*Math.PI)*2*m/(rcm/100)**3;
export const Bequat=(m,rcm)=>MU0/(4*Math.PI)*m/(rcm/100)**3;
export const moment=(N,I,Acm2)=>N*I*Acm2*1e-4;
/** exact axial field of a solenoid (length len, radius a, NI ampere-turns) at distance z from its centre (SI) */
export const solAxis=(len,a,NI,z)=>solenoidB(len,a,NI,0,z,400)[1];
/** net magnetic flux out of a closed coaxial cylinder (radius Rc, from z1 to z2) round part of a solenoid; returns {net, cap} (SI).
 *  The cylinder's flat ends cut through the solenoid, so each end alone has a large flux; the total is zero. */
export function pillbox(len,a,NI,Rc,z1,z2,nl=400,nr=600,nz=600){const I=NI/nl,zs=[];for(let i=0;i<nl;i++)zs.push(-len/2+len*(i+.5)/nl);
  const B=(r,z)=>{let Br=0,Bz=0;for(const zi of zs){const b=loopB(a,I,r,z-zi);Br+=b[0];Bz+=b[1]}return[Br,Bz]};
  const disc=z=>{let f=0;for(let i=0;i<nr;i++){const r=Rc*(i+.5)/nr;f+=B(r,z)[1]*2*Math.PI*r*Rc/nr}return f};
  let side=0;for(let i=0;i<nz;i++){const z=z1+(z2-z1)*(i+.5)/nz;side+=B(Rc,z)[0]*2*Math.PI*Rc*(z2-z1)/nz}
  const top=disc(z2),bot=disc(z1);return{net:top-bot+side,cap:Math.abs(bot)}}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-15?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p,mode,state){const o={Bax:null,Beq:null,ratio:null,mom:null,out:null,inn:null,net:null};
  if(p.view==='probe'){const a=Baxial(p.m,p.r),e=Bequat(p.m,p.r);Object.assign(o,{Bax:fmt(a)+' T ('+fmt(a*1e4)+' G)',Beq:fmt(e)+' T ('+fmt(e*1e4)+' G)',ratio:fmt(a/e)});
    o.note='Axial field points along m (S to N); the equatorial field points the other way. Both fall as 1/r³.'}
  else if(p.view==='moment'){o.mom=fmt(moment(p.N,p.I,p.A))+' A m²';o.note='Curl the fingers of your right hand along the current: the thumb points along m, out of the N end.'}
  else if(p.view==='gauss'){const s=state?.gauss||{out:0,inn:0};Object.assign(o,{out:String(s.out),inn:String(s.inn),net:String(s.out-s.inn)});
    o.note='Every line that goes out of the sphere comes back in somewhere: the net flux through any closed surface is zero.'}
  else o.note=p.cut?'Each piece is a complete magnet with its own N and S. There is no single pole.':'Outside, the lines go from N to S. Inside the magnet they carry on from S to N, so every line is a closed loop.';
  return o}

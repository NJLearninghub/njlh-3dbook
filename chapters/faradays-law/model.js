// Model: electromagnetic induction (NCERT XII Ch 6, Faraday's law and Lenz's law).
//   Faraday: ε = −dΦ_total/dt, Φ_total = N Φ (flux linkage). Induced current I = ε/R. ∫ε dt = −N ΔΦ (the charge that flows is NΔΦ/R).
//   Lenz: the induced current makes a field that opposes the change of flux.
//   Magnet part: the bar magnet is its equivalent solenoid (length 8 cm, radius 1.2 cm, moment m), and the flux through the coaxial
//   coil comes from exact loop–loop mutual inductance (engine/loopfield.js). The magnet moves along the coil's axis at speed v.
//   Loop part: a flat coil of N turns, area A, normal at angle θ to a uniform field B: Φ = N B A cos θ. Two changes:
//   'B' (B falls steadily to 0 in time T) and 'turn' (the coil turns steadily through 180° in time T).
import {MU0,solenoidFlux} from '../../engine/loopfield.js';
export const supportsReal=false;
export const MAG={len:.08,a:.012};
export const defaults={mode:'magnet',m:5,N:100,b:2.5,R:10,v:30,flip:false,shape:'square',a:10,NL:1,RL:.5,BmT:100,tilt:45,T:.7,change:'B'};
export const MODES=['magnet','loop'];
/** flux linkage N Φ (Wb) with the magnet's centre at x (m) on the coil axis; + when the magnet's N end points along +x */
export function linkage(p,x){const NI=p.m/(Math.PI*MAG.a**2);return(p.flip?-1:1)*p.N*solenoidFlux(MAG.len,MAG.a,NI,p.b/100,x,160)}
/** emf (V) with the magnet at x moving at velocity u (m/s): ε = −d(NΦ)/dt = −u d(NΦ)/dx */
export function emfMag(p,x,u){const h=2e-4;return-u*(linkage(p,x+h)-linkage(p,x-h))/(2*h)}
/** far-field check: flux of a point dipole m through a coaxial loop of radius b at distance d */
export const dipoleFlux=(m,b,d)=>MU0*m*b*b/(2*(b*b+d*d)**1.5);
// ── loop part ──
export const areaL=p=>p.shape==='square'?(p.a/100)**2:Math.PI*(p.a/100)**2;
export const B0=p=>p.BmT/1000;
/** state of the loop at time t (0…T) of the change: {B, th (deg), link, emf} */
export function loopAt(p,t){const T=p.T,s=Math.min(Math.max(t/T,0),1),A=areaL(p);
  if(p.change==='B'){const B=B0(p)*(1-s),c=Math.cos(p.tilt*Math.PI/180);return{B,th:p.tilt,link:p.NL*B*A*c,emf:t>=0&&t<T?p.NL*B0(p)*A*c/T:0}}
  const th=p.tilt+180*s,w=Math.PI/T;return{B:B0(p),th,link:p.NL*B0(p)*A*Math.cos(th*Math.PI/180),emf:t>=0&&t<T?p.NL*B0(p)*A*w*Math.sin(th*Math.PI/180):0}}
/** average emf over the whole change: |ΔΦ_total| / T */
export function avgEmf(p){const a=loopAt(p,0),b=loopAt(p,p.T);return Math.abs(b.link-a.link)/p.T}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:2)).toString()};
export function readouts(p,mode,st){st=st||{};
  if(p.mode==='magnet'){const x=st.x??-.25,u=st.u??0,L=linkage(p,x),e=emfMag(p,x,u),I=e/p.R;
    const toward=u!==0&&Math.sign(u)===-Math.sign(x||-1);
    return{link:fmt(L)+' Wb',emf:fmt(e*1000)+' mV',I:fmt(I*1000)+' mA',q:st.q!=null?fmt(st.q*1e6)+' μC':'–',
      note:u===0?'Nothing is moving, so the flux is not changing: no emf, no current.':
        `The flux is ${toward?'growing':'falling'}. The induced current makes the coil’s near face a ${toward!==!!p.flip?'N':'S'} pole, which ${toward?'pushes the magnet back':'pulls on the magnet'}: it opposes the change (Lenz’s law).`}}
  const s=loopAt(p,st.t??0);
  return{link:fmt(s.link)+' Wb',emf:fmt(s.emf*1000)+' mV',I:fmt(s.emf/p.RL*1000)+' mA',avg:fmt(avgEmf(p)*1000)+' mV',Iavg:fmt(avgEmf(p)/p.RL*1000)+' mA',
    note:p.change==='B'?'B falls at a steady rate, so the emf is steady while it falls.':'Turning at a steady rate: the emf is NBAω sin θ, largest when the coil’s plane is along B.'}}

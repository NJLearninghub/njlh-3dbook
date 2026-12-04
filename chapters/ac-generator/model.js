// Model: AC generator (NCERT XII Ch 6, AC generator).
//   A coil of N turns, area A (m²), turns at f revolutions per second (ω = 2πf) in a uniform field B (mT).
//   θ = ωt is the angle between the coil's normal and B (θ = 0 at t = 0).
//   Flux linkage NΦ = NBA cos ωt;  ε = −d(NΦ)/dt = NBAω sin ωt, peak ε0 = NBAω.
//   With a resistance R: i = ε/R, peak I0 = ε0/R; average power over a cycle ε0²/(2R).
//   Average emf over a whole cycle is zero; over the half cycle from θ = 0 to 180° it is 2ε0/π (beyond NCERT).
export const supportsReal=false;
export const defaults={N:100,A:.1,f:.5,B:10,R:10,view:'coil'};
export const w=p=>2*Math.PI*p.f;
export const peak=p=>p.N*p.B/1000*p.A*w(p);
export const link=(p,t)=>p.N*p.B/1000*p.A*Math.cos(w(p)*t);
export const emf=(p,t)=>peak(p)*Math.sin(w(p)*t);
export const Ipeak=p=>peak(p)/p.R;
export const Pavg=p=>peak(p)**2/(2*p.R);
export const avgHalf=p=>2*peak(p)/Math.PI;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.001?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+v.toFixed(a>=100?0:a>=10?1:2):+v.toPrecision(3)).toString()};
export function readouts(p,mode,st){st=st||{};const t=st.t??0,th=((w(p)*t*180/Math.PI)%360+360)%360,e=emf(p,t);
  return{w:fmt(w(p))+' rad/s',T:fmt(1/p.f)+' s',e0:fmt(peak(p))+' V',e:fmt(e)+' V',link:fmt(link(p,t))+' Wb',th:Math.round(th)+'°',I0:fmt(Ipeak(p))+' A',P:fmt(Pavg(p))+' W',
    note:Math.abs(Math.sin(w(p)*t))>.97?'The coil’s plane is along B: no flux through it, but the flux is changing fastest, so ε is largest.':Math.abs(Math.cos(w(p)*t))>.97?'The coil faces B: the flux is largest, but for a moment it is not changing, so ε is zero.':'ε = NBAω sin ωt'}}

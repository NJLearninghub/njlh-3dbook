// Model: a charged particle in a uniform magnetic field B (along +x in the world).
//   Force F = q v × B, size |q| v B sin θ, always at right angles to v, so it does no work and the speed stays the same.
//   The part of v across B gives a circle of radius r = m v sin θ/(|q| B); the part along B carries the circle forward: a helix.
//   Period T = 2πm/(|q|B) and frequency f = |q|B/(2πm) do not depend on the speed. Pitch p = v cos θ · T. Non-relativistic.
export const supportsReal=false;
export const PART={e:{name:'electron',q:-1.6e-19,m:9.1e-31},p:{name:'proton',q:1.6e-19,m:1.67e-27}};
export const defaults={part:'e',v:30,B:.6,th:90,trail:true};   // v in 10⁶ m/s, B in mT, θ in degrees between v and B
const rad=d=>d*Math.PI/180;
export function motion(p){const {q,m}=PART[p.part],v=p.v*1e6,B=p.B*1e-3,s=Math.sin(rad(p.th)),c=Math.cos(rad(p.th)),Q=Math.abs(q);
  const T=2*Math.PI*m/(Q*B);return{F:Q*v*B*Math.abs(s),r:m*v*Math.abs(s)/(Q*B),T,f:1/T,pitch:v*c*T,KE:.5*m*v*v,KEeV:.5*m*v*v/1.6e-19,vperp:v*Math.abs(s),vpar:v*c,sign:Math.sign(q)}}
/** speed of a particle from rest through a potential difference V (non-relativistic) */
export const vFromV=(part,V)=>Math.sqrt(2*Math.abs(PART[part].q)*V/PART[part].m);
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
/** a length in m as text: mm, cm, m or km */
export const len=x=>{const a=Math.abs(x);return a<1e-12?'0':a<.01?fmt(x*1e3)+' mm':a<1?fmt(x*100)+' cm':a<1e3?fmt(x)+' m':fmt(x/1e3)+' km'};
export const time=t=>t<1e-6?fmt(t*1e9)+' ns':t<1e-3?fmt(t*1e6)+' μs':fmt(t*1e3)+' ms';
export const freq=f=>f>=1e6?fmt(f/1e6)+' MHz':f>=1e3?fmt(f/1e3)+' kHz':fmt(f)+' Hz';
// the force on a single charge is about 10⁻¹⁵ N, far below fmt's zero cut-off, so it gets its own format (zero only when v is along B)
const forceN=k=>k.vperp<=1e-9*(k.vperp+Math.abs(k.vpar))?'0 N':k.F.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d))+' N';
export function readouts(p){const k=motion(p),o={F:forceN(k),r:k.r>0?len(k.r):'straight line',T:time(k.T),f:freq(k.f),pitch:Math.abs(k.pitch)<1e-12?'0 (a circle)':len(Math.abs(k.pitch)),KE:k.KEeV>=1e3?fmt(k.KEeV/1e3)+' keV':fmt(k.KEeV)+' eV'};
  o.note=p.th%180===0?'v is along B, so v × B = 0: no force, and the particle goes straight on.'
    :p.th===90?`The force is always across v, so the ${PART[p.part].name} goes round a circle at a steady speed.`
    :`Only v sin θ goes round; v cos θ carries it along B, so the path is a helix.`;
  return o}

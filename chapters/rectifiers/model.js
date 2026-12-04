// Model: diode rectifiers (NCERT XII Ch 14, Application of junction diode as a rectifier).
//   Input from the transformer: v = Vm sin(2πft). Half-wave: one diode, output only on the positive half cycles; output repeats at f.
//   Full-wave (centre-tap transformer, two diodes, each half of the secondary giving Vm): each half cycle one diode conducts, so the
//   load always gets current the same way; output repeats at 2f.
//   Diode: ideal (as in NCERT), or with a 0.7 V drop (silicon) when "real" is on.
//   Capacitor filter: C across the load R charges to the peak, then discharges through R, v(t) = Vp e^(−t/RC), until the next peak.
//   Simulated step by step; the usual estimate of the ripple is Vp/(f_out R C) (valid for small ripple).
//   Average (dc) output with no capacitor: Vm/π (half-wave) and 2Vm/π (full-wave), ideal diodes (JEE/NEET).
export const supportsReal=false;
export const defaults={type:'half',Vm:10,f:50,C:0,R:1,real:0};
const TAU=2*Math.PI;
export const drop=p=>p.real?.7:0;
export const vin=(p,t)=>p.Vm*Math.sin(TAU*p.f*t);
export const rect=(p,t)=>{const v=vin(p,t),d=drop(p);return p.type==='full'?Math.max(0,Math.abs(v)-d):Math.max(0,v-d)};
export const fout=p=>p.type==='full'?2*p.f:p.f;
export const vpeak=p=>Math.max(0,p.Vm-drop(p));
export function sim(p,cycles=8,n=1600){const T=1/p.f,dt=T/n,RC=p.R*1e3*p.C*1e-6;let v=0;const out=[],ts=[],src=[];
  for(let k=0;k<=cycles*n;k++){const t=k*dt,r=rect(p,t);v=RC>0?Math.max(r,v*Math.exp(-dt/RC)):r;if(k>=(cycles-2)*n){ts.push(t-(cycles-2)*T);out.push(v);src.push(r)}}
  return{ts,out,src,T}}
const cache=new Map();
export function wave(p){const k=[p.type,p.Vm,p.f,p.C,p.R,p.real].join('|');if(!cache.has(k)){if(cache.size>40)cache.clear();cache.set(k,sim(p))}return cache.get(k)}
export function stats(p){const w=wave(p),last=w.out.slice(Math.floor(w.out.length/2));const mx=Math.max(...last),mn=Math.min(...last),avg=last.reduce((s,x)=>s+x,0)/last.length;return{mx,mn,ripple:mx-mn,avg}}
export const rippleEst=p=>p.C>0?vpeak(p)/(fout(p)*p.R*1e3*p.C*1e-6):null;
export const avgIdeal=p=>(p.type==='full'?2:1)*p.Vm/Math.PI;
// exact average with no capacitor, including the diode drop d: (1/2π)[2Vm cos θ1 − d(π − 2θ1)], θ1 = asin(d/Vm), doubled for full-wave
export const avgNoC=p=>{const d=drop(p);if(d>=p.Vm)return 0;const t1=Math.asin(d/p.Vm);return (p.type==='full'?2:1)*(2*p.Vm*Math.cos(t1)-d*(Math.PI-2*t1))/(2*Math.PI)};
// diode conducting at time t (no capacitor: whenever the rectified source is above 0; with C: only while it recharges)
export function conducting(p,t){const w=wave(p),T=w.T,tt=((t%(2*T))+2*T)%(2*T),i=Math.min(w.ts.length-1,Math.round(tt/(2*T)*(w.ts.length-1)));
  const charging=w.src[i]>0&&Math.abs(w.src[i]-w.out[i])<1e-9;if(!charging)return 0;return vin(p,w.ts[i])>=0?1:2}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-9?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function readouts(p){const s=stats(p),e=rippleEst(p);
  return{type:p.type==='full'?'full-wave (centre-tap, 2 diodes)':'half-wave (1 diode)',fin:fmt(p.f)+' Hz',fout:fmt(fout(p))+' Hz',vp:fmt(vpeak(p))+' V',
    avg:fmt(p.C>0?s.avg:avgNoC(p))+' V',rip:p.C>0?fmt(s.ripple)+' V':'–',est:p.C>0?fmt(e)+' V':'–',
    note:p.C>0?`The capacitor charges to ${fmt(vpeak(p))} V at each peak and drains through R in between: the output only dips by ${fmt(s.ripple)} V.`:
      p.type==='full'?'Each half cycle one diode conducts, and the current through R always flows the same way: two humps per input cycle.':
      'The diode conducts only on the positive half cycles; on the negative halves nothing reaches R.'}}

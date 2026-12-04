// Model: AC through a single resistor, inductor or capacitor (NCERT XII Ch 7).
//   Source v = Vm sin ωt with Vm = √2 Vrms, ω = 2πf. Units: L in mH, C in μF.
//   Resistor: X = R, current in phase.  Inductor: XL = ωL, current lags by 90°.  Capacitor: XC = 1/ωC, current leads by 90°.
//   i = I0 sin(ωt + φ), I0 = Vm/X, Irms = Vrms/X. Average power Vrms Irms cos φ: V²/R for R, zero for pure L or C.
export const supportsReal=false;
export const defaults={el:'R',Vrms:220,f:50,R:484,L:25,C:15,P:100};
export const ELS=['R','L','C'];
export const w=p=>2*Math.PI*p.f;
export const Vm=p=>Math.SQRT2*p.Vrms;
export const X=p=>p.el==='R'?p.R:p.el==='L'?w(p)*p.L/1000:1/(w(p)*p.C*1e-6);
export const phi=p=>p.el==='R'?0:p.el==='L'?-Math.PI/2:Math.PI/2;
export const I0=p=>Vm(p)/X(p);
export const Irms=p=>p.Vrms/X(p);
export const v=(p,t)=>Vm(p)*Math.sin(w(p)*t);
export const i=(p,t)=>I0(p)*Math.sin(w(p)*t+phi(p));
export const Pavg=p=>p.Vrms*Irms(p)*Math.cos(phi(p));
export const Rbulb=(P,V)=>V*V/P;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e5||a<.001?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+v.toFixed(a>=100?0:a>=10?1:2):+v.toPrecision(3)).toString()};
const NAME={R:'resistor',L:'inductor',C:'capacitor'};
export function readouts(p,mode,st){st=st||{};const t=st.t??0,pa=Math.abs(Pavg(p))<1e-9?0:Pavg(p);
  return{X:fmt(X(p))+' Ω',Vm:fmt(Vm(p))+' V',Irms:fmt(Irms(p))+' A',I0:fmt(I0(p))+' A',ph:p.el==='R'?'in phase':p.el==='L'?'i lags v by 90°':'i leads v by 90°',
    v:fmt(v(p,t))+' V',i:fmt(i(p,t))+' A',P:fmt(pa)+' W',
    note:p.el==='R'?'A resistor: current and voltage rise and fall together.':p.el==='L'?'An inductor: the current reaches its peak a quarter cycle after the voltage. Average power is zero.':'A capacitor: the current reaches its peak a quarter cycle before the voltage. Average power is zero.',
    name:NAME[p.el]}}

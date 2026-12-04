// Model: series LCR circuit on AC (NCERT XII Ch 7). Units: L in mH (L = 0 means no inductor), C in μF.
//   XL = ωL, XC = 1/ωC, Z = √(R² + (XL − XC)²), Irms = Vrms/Z, i = √2 Irms sin(ωt + φ) with tan φ = (XC − XL)/R, as NCERT (φ < 0: current lags).
//   VR = I R, VL = I XL, VC = I XC (rms), added as phasors: V² = VR² + (VL − VC)².
//   Average power P = Vrms Irms cos φ = Irms² R. Resonance (L > 0): ω0 = 1/√(LC), where Z = R and φ = 0.
export const supportsReal=false;
export const defaults={R:200,L:0,C:15,Vrms:220,f:50};
export const w=p=>2*Math.PI*p.f;
export const XL=p=>w(p)*p.L/1000;
export const XC=p=>1/(w(p)*p.C*1e-6);
export const Z=p=>Math.hypot(p.R,XL(p)-XC(p));
export const I=p=>p.Vrms/Z(p);
export const phi=p=>Math.atan2(XC(p)-XL(p),p.R);
export const VR=p=>I(p)*p.R, VL=p=>I(p)*XL(p), VC=p=>I(p)*XC(p);
export const P=p=>p.Vrms*I(p)*Math.cos(phi(p));
export const w0=p=>p.L>0?1/Math.sqrt(p.L/1000*p.C*1e-6):null;
export const f0=p=>p.L>0?w0(p)/(2*Math.PI):null;
export const Iat=(p,f)=>I({...p,f});
export const v=(p,t)=>Math.SQRT2*p.Vrms*Math.sin(w(p)*t);
export const i=(p,t)=>Math.SQRT2*I(p)*Math.sin(w(p)*t+phi(p));
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e5||a<.001?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+v.toFixed(a>=100?0:a>=10?1:2):+v.toPrecision(3)).toString()};
export function readouts(p,mode,st){const d=phi(p)*180/Math.PI,res=p.L>0&&Math.abs(d)<1;
  return{XL:fmt(XL(p))+' Ω',XC:fmt(XC(p))+' Ω',Z:fmt(Z(p))+' Ω',I:fmt(I(p))+' A',Ipk:fmt(Math.SQRT2*I(p))+' A',ph:fmt(d)+'°',VR:fmt(VR(p))+' V',VL:fmt(VL(p))+' V',VC:fmt(VC(p))+' V',
    P:fmt(P(p))+' W',pf:fmt(Math.cos(phi(p))),f0:p.L>0?fmt(f0(p))+' Hz':'no inductor',
    note:res?'At resonance: XL = XC, so Z = R, the current is largest and v and i are in phase.':d<0?'XL > XC: φ is negative, the current lags the voltage (the circuit acts like an inductor).':'XC > XL: φ is positive, the current leads the voltage (the circuit acts like a capacitor).'}}

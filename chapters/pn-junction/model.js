// Model: p–n junction diode (NCERT XII Ch 14). Silicon at 300 K.
//   At the junction, holes and electrons diffuse across and recombine, leaving a depletion layer of fixed ions (− on the p side,
//   + on the n side) whose field opposes further diffusion: a barrier of V0 ≈ 0.7 V for silicon.
//   Applied voltage V (positive = forward, p side to +): barrier becomes V0 − V. Depletion width w ∝ √(V0 − V) (abrupt junction),
//   shown relative to its width with no bias.
//   Current, ideal diode equation: I = Is (e^(V/V_T) − 1), V_T = kT/e = 25.85 mV, Is = 10⁻¹⁴ A (a typical small silicon diode;
//   real diodes show a larger reverse current, nA to µA, and the series resistance flattens the curve at high current).
//   Dynamic resistance r = ΔV/ΔI = V_T/(I + Is).
export const supportsReal=false;
export const VT=.02585,IS=1e-14,V0=.7;
export const defaults={V:0};
export const I=V=>IS*Math.expm1(V/VT);
export const barrier=V=>Math.max(0,V0-V);
export const width=V=>Math.sqrt(Math.max(.02,V0-V)/V0);// relative to zero bias
export const rdyn=V=>VT/(I(V)+IS);
export const bias=V=>V>1e-9?'forward':V<-1e-9?'reverse':'none';
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-18?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export const amps=i=>{const a=Math.abs(i);return a<1e-18?'0':a>=1e-3?fmt(i*1e3)+' mA':a>=1e-6?fmt(i*1e6)+' µA':fmt(i)+' A'};
export const ohms=r=>r>=1e9?fmt(r)+' Ω':r>=1e6?fmt(r/1e6)+' MΩ':r>=1e3?fmt(r/1e3)+' kΩ':fmt(r)+' Ω';
export function readouts(p){const V=p.V,b=bias(V);
  return{bias:b==='none'?'no bias':b+' bias',bar:barrier(V)<.05?'nearly gone':fmt(barrier(V))+' V',w:fmt(width(V))+' × its width at zero bias',I:amps(I(V)),r:!(rdyn(V)<=1e15)?'more than 10¹⁵ Ω':ohms(rdyn(V)),
    note:b==='none'?'No battery: the depletion layer’s field balances diffusion, so no net current flows.':
      b==='forward'?(V<.55?'The barrier is lower but still high: only a trickle of current. Keep increasing V.':'Past about 0.6 to 0.7 V the barrier is small and the current shoots up: every extra 60 mV multiplies it about 10 times.'):
      'The battery pulls holes and electrons away from the junction: the depletion layer widens and only a tiny reverse current of minority carriers flows.'}}

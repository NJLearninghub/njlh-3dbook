// Model: the photoelectric effect experiment (NCERT XII Ch 11 Dual Nature of Radiation and Matter).
//   Each photon carries E = hν. An electron needs at least the work function φ0 to leave the metal, so
//   K_max = hν − φ0 = e V0 (Einstein's equation), and nothing is emitted below ν0 = φ0/h, however bright the light.
//   The photocurrent at saturation is proportional to the intensity; the stopping potential V0 does not depend on it.
//   V0 against ν is a straight line of slope h/e, cutting the ν axis at ν0; the slope is the same for every metal.
// Constants as NCERT uses them in its examples: h = 6.63e-34 J s, c = 3e8 m/s, e = 1.6e-19 C, m = 9.11e-31 kg.
// The I–V curve between −V0 and saturation is schematic (its shape depends on the tube); its end points are exact.
export const supportsReal=false;
export const h=6.63e-34,c=3e8,e=1.6e-19,me=9.11e-31;
// work functions in eV from NCERT Table 11.1 (a selection)
export const METALS=[['Cs','caesium',2.14],['K','potassium',2.30],['Na','sodium',2.75],['Ca','calcium',3.20],['Cu','copper',4.65],['Pt','platinum',5.65]];
export const defaults={m:0,nu:7,inten:60,V:1};// nu in units of 1e14 Hz, inten in %, V in volts (collector relative to emitter)
export const phi=p=>METALS[p.m][2];// eV
export const Eph=p=>h*p.nu*1e14/e;// eV
export const nu0=p=>phi(p)*e/h/1e14;// 1e14 Hz
export const lam=p=>c/(p.nu*1e14)*1e9;// nm
export const Kmax=p=>Math.max(0,Eph(p)-phi(p));// eV
export const emits=p=>p.nu>nu0(p)+1e-12;
export const V0=p=>Kmax(p);// volts
export const vmax=p=>Math.sqrt(2*Kmax(p)*e/me);
export const Isat=p=>emits(p)?p.inten/100:0;// relative
export const VS=.8;// collector potential at which this tube saturates (schematic)
export function I(p,V=p.V){if(!emits(p))return 0;const v0=V0(p),u=Math.max(0,Math.min(1,(V+v0)/(v0+VS)));return Isat(p)*(1-(1-u)**2)}
export const sym=p=>METALS[p.m][0];
export const thresholdFromSpeed=(nu,v)=>nu-me*v*v/(2*h);// Hz
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function band(l){return l<380?'ultraviolet':l<450?'violet':l<495?'blue':l<570?'green':l<590?'yellow':l<620?'orange':l<=750?'red':'infrared'}
export function readouts(p){const em=emits(p);
  return{E:fmt(Eph(p))+' eV',lam:`${fmt(lam(p))} nm (${band(lam(p))})`,phi:fmt(phi(p))+' eV',nu0:fmt(nu0(p))+' × 10¹⁴ Hz',
    K:em?fmt(Kmax(p))+' eV':'no emission',V0:em?fmt(V0(p))+' V':'–',v:em?fmt(vmax(p))+' m/s':'–',I:fmt(100*I(p))+' % of full scale',
    note:!em?`hν = ${fmt(Eph(p))} eV is less than the work function ${fmt(phi(p))} eV of ${METALS[p.m][1]}: no electron can escape, however bright the light.`:
      p.V<-V0(p)?`The collector is more negative than −V₀ = −${fmt(V0(p))} V: even the fastest electrons turn back. No current.`:
      `K_max = hν − φ₀ = ${fmt(Eph(p))} − ${fmt(phi(p))} = ${fmt(Kmax(p))} eV, so the stopping potential is ${fmt(V0(p))} V.`}}

// Converting a moving coil galvanometer into an ammeter (small shunt S in parallel) or a voltmeter (large R in series).
// NCERT XII Ch 4 Moving Charges and Magnetism, the moving coil galvanometer. SI units; G in Ω, Ig in mA.
//   Ammeter test circuit: cell E in series with a resistor R and the meter.
//   Voltmeter test circuit: cell E, R₁ and R₂ in series; the meter is connected across R₂.
export const supportsReal=false;
export const defaults={mode:'A',G:60,Ig:1,shunt:true,S:.02,E:3,R:3,Rs:4940,E2:6,R1:1,R2:1};
const par=(a,b)=>a*b/(a+b);
/** shunt needed for a full-scale current I (A): S = Ig G / (I − Ig) */
export const shuntFor=(p,I)=>{const ig=p.Ig/1000;return I>ig?ig*p.G/(I-ig):Infinity};
/** series resistance needed for a full-scale voltage V: R = V/Ig − G */
export const seriesFor=(p,V)=>V/(p.Ig/1000)-p.G;
export const Ra=p=>p.shunt?par(p.G,p.S):p.G;                    // ammeter resistance
export const rangeA=p=>(p.Ig/1000)*(p.shunt?(p.G+p.S)/p.S:1);    // full-scale current of the ammeter (A)
export const Rv=p=>p.G+p.Rs;                                     // voltmeter resistance
export const rangeV=p=>(p.Ig/1000)*Rv(p);                        // full-scale voltage of the voltmeter (V)
export function ammeter(p){const I=p.E/(p.R+Ra(p)),ig=p.shunt?I*p.S/(p.G+p.S):I,is=I-ig,ideal=p.E/p.R;return{I,ig,is,ideal,defl:ig/(p.Ig/1000)}}
export function voltmeter(p){const r1=p.R1*1000,r2=p.R2*1000,rv=Rv(p),true2=p.E2*r2/(r1+r2),rp=par(r2,rv),V=p.E2*rp/(r1+rp),ig=V/rv,I=p.E2/(r1+rp);
  return{V,true2,ig,I,i2:V/r2,defl:ig/(p.Ig/1000),err:true2?(true2-V)/true2:0}}
const f=(x,u)=>{const a=Math.abs(x);if(a===0)return`0 ${u}`;if(a>=1)return`${(+x.toPrecision(3))} ${u}`;if(a>=1e-3)return`${(+(x*1e3).toPrecision(3))} m${u}`;return`${(+(x*1e6).toPrecision(3))} µ${u}`};
export const fA=x=>f(x,'A'),fV=x=>f(x,'V');
export const fR=x=>!isFinite(x)?'∞':x>=1e6?`${(+(x/1e6).toPrecision(3))} MΩ`:x>=1e3?`${(+(x/1e3).toPrecision(3))} kΩ`:x>=1?`${+x.toPrecision(3)} Ω`:`${+x.toPrecision(2)} Ω`;
export function readouts(p){
  if(p.mode==='A'){const a=ammeter(p),over=a.defl>1.0001;
    return{Ra:fR(Ra(p)),range:fA(rangeA(p)),I:fA(a.I),ideal:fA(a.ideal),ig:fA(a.ig),is:p.shunt?fA(a.is):'no shunt',read:over?'off the scale!':fA(a.I),
      note:over?`The coil carries ${fA(a.ig)}, more than its full-scale ${p.Ig} mA: the pointer hits the stop (and a real coil could burn out).`
        :p.shunt?`${(100*a.is/a.I).toFixed(2)}% of the current goes through the shunt and only ${(100*a.ig/a.I).toFixed(2)}% through the coil. The meter adds just ${fR(Ra(p))} to the circuit.`
        :`The whole current goes through the coil, and its ${p.G} Ω cuts the current from ${fA(a.ideal)} to ${fA(a.I)}.`}}
  const v=voltmeter(p),over=v.defl>1.0001;
  return{Rv:fR(Rv(p)),rangeV:fV(rangeV(p)),V:fV(v.V),true2:fV(v.true2),igv:fA(v.ig),err:`${(100*v.err).toFixed(1)}%`,readV:over?'off the scale!':fV(v.V),
    note:over?`${fV(v.V)} is beyond the meter’s range of ${fV(rangeV(p))}: raise R in series.`
      :`The meter draws ${fA(v.ig)} away from R₂, so the voltage across R₂ drops from ${fV(v.true2)} to ${fV(v.V)} (${(100*v.err).toFixed(1)}% low).`}}

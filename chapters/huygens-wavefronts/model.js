// Model: Huygens principle (NCERT XII Ch 10). A plane wavefront meets a plane surface at angle i. While the far end B of the
// wavefront travels BC = v1 τ to the surface, the secondary wavelet from A grows to radius v2 τ in the second medium (or v1 τ back
// in the first). The new wavefront is the common tangent from C to these wavelets.
//   Refraction: sin i / sin r = v1/v2 = n2/n1 (Snell's law); λ2 = λ1 v2/v1; the frequency does not change.
//   Reflection: the wavelet in the first medium has radius AC sin i, so r = i.
//   Denser to rarer beyond the critical angle the wavelet's radius exceeds AC: no tangent, no refracted wave (TIR).
export const supportsReal=false;
export const C=3e8;
export const defaults={part:'refr',i:30,n1:1,n2:1.33,lam:589,tau:1};
const D=Math.PI/180;
export const v1=p=>C/p.n1, v2=p=>C/p.n2;
export const sr=p=>p.n1*Math.sin(p.i*D)/p.n2;
export const r=p=>{const s=sr(p);return s>1?null:Math.asin(s)/D};
export const crit=p=>p.n1>p.n2?Math.asin(p.n2/p.n1)/D:null;
export const lam2=p=>p.lam*p.n1/p.n2;
export const freq=p=>v1(p)/(p.lam*1e-9);
export const deg=x=>x==null?'–':(+x.toFixed(x>=10?1:2))+'°';
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return a===0?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function readouts(p){const rr=r(p),refl=p.part==='refl';
  return{r:refl?deg(p.i):deg(rr),v1:fmt(v1(p))+' m/s',v2:fmt(v2(p))+' m/s',l1:fmt(p.lam)+' nm',l2:refl?fmt(p.lam)+' nm':fmt(lam2(p))+' nm',f:fmt(freq(p))+' Hz',
    ratio:refl||rr==null?'–':p.i<1e-9?'– (no bending at i = 0)':fmt(Math.sin(p.i*D)/Math.sin(rr*D)),vr:fmt(v1(p)/v2(p)),ic:deg(crit(p)),
    note:refl?'Reflected wavelets grow at the same speed as the incident wave, so the reflected wavefront leaves at the same angle: r = i.':
      rr==null?'The wavelet in the second medium grows faster than the wave reaches C: no tangent can be drawn, so there is no refracted wave. This is total internal reflection.':
      p.n2>p.n1?'Wavelets grow more slowly in the denser medium, so the wavefront turns and the ray bends towards the normal.':'Wavelets grow faster in the rarer medium, so the ray bends away from the normal.'}}

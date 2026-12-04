// Model: polarisation by polaroids (NCERT XII Ch 10). Unpolarised light of intensity I0 meets polaroid P1: half passes, I1 = I0/2,
// polarised along P1's pass axis. A second polaroid P2 at angle θ to P1 passes I = I1 cos²θ (Malus's law).
// A third sheet P3 between crossed P1 and P2, at angle θ3 to P1: I = I1 cos²θ3 · cos²(90° − θ3) = (I1/4) sin²2θ3.
// Angles are those of the pass axes, measured from P1's axis (vertical). Intensities in units of I0.
export const supportsReal=false;
export const defaults={th:0,mid:0,th3:45};
const D=Math.PI/180;
export const I1=()=>.5;
export const I3=p=>I1()*Math.cos(p.th3*D)**2;// after the middle sheet
export const out=p=>p.mid?I3(p)*Math.cos((p.th-p.th3)*D)**2:I1()*Math.cos(p.th*D)**2;// after P2
export const malus=(I,t)=>I*Math.cos(t*D)**2;
export const midCrossed=t3=>I1()/4*Math.sin(2*t3*D)**2;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);if(a<5e-13)return'0';return a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
// a nice fraction of I0 when there is one (1/2, 1/8, 3/8 …)
export function frac(x){if(Math.abs(x)<5e-13)return'0';for(const q of[2,4,8,16,32]){const n=x*q;if(Math.abs(n-Math.round(n))<1e-9){const m=Math.round(n);return(m===1?'':m)+'I₀/'+q}}return fmt(x)+' I₀'}
export function readouts(p){const o=out(p);
  return{i1:frac(I1()),i3:p.mid?frac(I3(p)):'–',out:frac(o),pc:fmt(100*o)+' %',rel:fmt(o/I1()),
    note:p.mid?`P3 at ${fmt(p.th3)}° passes I₁cos²${fmt(p.th3)}°; P2 then passes cos² of the ${fmt(Math.abs(p.th-p.th3))}° between P3 and P2.`+(Math.abs(p.th-90)<1e-9?` With P1 and P2 crossed, I = (I₁/4) sin²2θ₃.`:''):
      `Malus’s law: I = I₁ cos²θ = (I₀/2) cos²${fmt(p.th)}°.`+(Math.abs(((p.th%180)+180)%180-90)<1e-9?' Crossed polaroids: no light gets through.':'')}}

// Force between two long parallel currents. NCERT XII Ch 4 Moving Charges and Magnetism, force between two parallel currents, the ampere.
//   Wire a makes a field Ba = μ0 Ia/(2π d) at wire b; the force on a length L of b is F = Ib L Ba = μ0 Ia Ib L/(2π d).
//   Like currents attract, unlike currents repel; the force on a is equal and opposite (Newton's third law), even when Ia ≠ Ib.
// SI units; d and L are entered in cm. same = true when the two currents point the same way.
export const supportsReal=false;
export const MU0=4*Math.PI*1e-7;
export const defaults={Ia:10,Ib:10,d:10,L:100,same:true,lines:true};
const cm=v=>v/100;
export const Ba=p=>MU0*p.Ia/(2*Math.PI*cm(p.d));          // field of a at b
export const Bb=p=>MU0*p.Ib/(2*Math.PI*cm(p.d));          // field of b at a
export const fPer=p=>MU0*p.Ia*p.Ib/(2*Math.PI*cm(p.d));   // force per metre (size)
export const F=p=>fPer(p)*cm(p.L);                         // force on a length L (size)
/** x-component of the force on b and on a, with a at x = 0 and b at x = +d (both currents along +y when same) */
export function forces(p){const s=p.same?1:-1,f=F(p);return{onB:-s*f,onA:s*f}}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-15?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p){
  return{Ba:fmt(Ba(p))+' T',Bb:fmt(Bb(p))+' T',f:fmt(fPer(p))+' N/m',F:fmt(F(p))+' N',kind:p.same?'they attract':'they repel',
    note:`Wire a makes ${fmt(Ba(p))} T at wire b. The ${fmt(cm(p.L))} m of b feels ${fmt(F(p))} N towards ${p.same?'a':'away from a'}, and a feels the same force the other way. Like currents attract; unlike currents repel.`}}

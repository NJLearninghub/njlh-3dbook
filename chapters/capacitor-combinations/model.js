// Model: capacitors in series, in parallel, and mixed (C1 in series with C2 ∥ C3), across a battery of V volts; and charge sharing
// between a charged and an uncharged capacitor. Capacitances in pF in the panel (s1, s2 in hundreds of pF for sharing).
//   series:   1/C = Σ 1/Cᵢ, the same Q on each, Vᵢ = Q/Cᵢ        parallel: C = Σ Cᵢ, the same V on each, Qᵢ = CᵢV
//   sharing:  charge is conserved, V = Q0/(C1 + C2); the energy that is lost goes into heat (and radiation) in the wires.
export const supportsReal=false;
export const defaults={mode:'series',n:3,c1:9,c2:9,c3:9,V:120,s1:6,s2:6,shared:false};
export const MODES=['series','parallel','mixed','share'];
const pf=1e-12;
const cap=(C,Q)=>({C,Q,V:Q/C,U:Q*Q/(2*C)});
/** {Ceq (F), Qt (C, from the battery), caps:[{C,Q,V,U}]} */
export function solve(p,shared=p.shared){
  if(p.mode==='share'){const C1=p.s1*100*pf,C2=p.s2*100*pf,Q0=C1*p.V;
    if(!shared)return{Ceq:null,Qt:Q0,caps:[cap(C1,Q0),{C:C2,Q:0,V:0,U:0}]};
    const Vc=Q0/(C1+C2);return{Ceq:C1+C2,Qt:Q0,caps:[cap(C1,C1*Vc),cap(C2,C2*Vc)]}}
  const Cs=[p.c1,p.c2,p.c3].slice(0,p.mode==='mixed'?3:p.n).map(c=>c*pf);
  if(p.mode==='parallel'){const Ceq=Cs.reduce((a,b)=>a+b,0);return{Ceq,Qt:Ceq*p.V,caps:Cs.map(C=>cap(C,C*p.V))}}
  if(p.mode==='mixed'){const C23=Cs[1]+Cs[2],Ceq=Cs[0]*C23/(Cs[0]+C23),Q=Ceq*p.V,V23=Q/C23;return{Ceq,Qt:Q,caps:[cap(Cs[0],Q),cap(Cs[1],Cs[1]*V23),cap(Cs[2],Cs[2]*V23)]}}
  const Ceq=1/Cs.reduce((a,C)=>a+1/C,0),Q=Ceq*p.V;return{Ceq,Qt:Q,caps:Cs.map(C=>cap(C,Q))}}
export const Utot=(p,shared)=>solve(p,shared).caps.reduce((a,c)=>a+c.U,0);
/** energy lost when C1 (charged to V) is joined to the uncharged C2: C1C2V²/2(C1+C2) */
export const shareLoss=p=>Utot(p,false)-Utot(p,true);
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const e3=v=>{const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-300?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:2)).toString()};
export const fmt=e3;
/** a charge with a sensible unit: pC below 10 nC, nC above */
export const qtext=Q=>Math.abs(Q)>=1e-8?e3(Q*1e9)+' nC':e3(Q/pf)+' pC';
export function readouts(p){const r=solve(p),c=r.caps,share=p.mode==='share',o={Ceq:r.Ceq==null?null:e3(r.Ceq/pf),Qt:qtext(r.Qt),U:e3(c.reduce((a,x)=>a+x.U,0))};
  c.forEach((x,i)=>{o['q'+(i+1)]=qtext(x.Q);o['v'+(i+1)]=e3(x.V)});
  if(share){o.Ub=e3(Utot(p,false));o.loss=p.shared?e3(shareLoss(p)):null}
  o.note=share?(p.shared?`Joined: both at ${e3(c[0].V)} V. Charge is conserved (${qtext(r.Qt)} in all) but energy is not: ${e3(shareLoss(p))} J was turned into heat in the wires.`
      :`C₁ holds ${qtext(r.Qt)} at ${e3(p.V)} V; C₂ is empty. Press Connect.`)
    :p.mode==='series'?`In series every capacitor carries the same charge, ${qtext(c[0].Q)}; the voltages add up to ${e3(p.V)} V.`
    :p.mode==='parallel'?`In parallel every capacitor has the same voltage, ${e3(p.V)} V; the charges add up to ${qtext(r.Qt)}.`
    :`C₂ and C₃ share ${e3(c[1].V)} V and their charges add up to C₁’s ${qtext(c[0].Q)}.`;
  return o}

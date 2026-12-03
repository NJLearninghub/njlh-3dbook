// Model: real cells (emf ε with internal resistance r) driving resistors, solved with Kirchhoff's rules.
//   cell:      one cell and a load R:            I = ε/(R + r),   terminal voltage V = ε − Ir
//   series:    two cells in one loop with R:      I = (ε1 ± ε2)/(R + r1 + r2)   (− when cell 2 is turned round: it is being charged)
//   parallel:  three branches between two junctions: cell 1 with r1, the load R, cell 2 with r2 (both + terminals at the top).
//              Junction rule I1 + I2 = I3 and the loop rule give the top junction's potential V = (ε1/r1 + ε2/r2)/(1/r1 + 1/r2 + 1/R).
//              This is also "cells in parallel": ε_eq = (ε1 r2 + ε2 r1)/(r1 + r2), r_eq = r1 r2/(r1 + r2).
export const supportsReal=false;
export const defaults={mode:'cell',E1:10,r1:3,E2:2,r2:.3,R:17,rev:false,flow:true};
export const MODES=['cell','series','parallel'];
/** currents (A, positive in the drawn direction) and voltages (V) */
export function solve(p){const R=Math.max(p.R,0);
  if(p.mode==='series'){const s=p.rev?-1:1,E=p.E1+s*p.E2,r=p.r1+p.r2,I=E/(R+r);return{I,I1:I,I2:I,I3:I,V1:p.E1-I*p.r1,V2:p.E2-s*I*p.r2,VR:I*R,Eeq:E,req:r}}
  if(p.mode==='parallel'){const g1=1/Math.max(p.r1,1e-3),g2=1/Math.max(p.r2,1e-3),gR=R>0?1/R:1e12,V=(p.E1*g1+p.E2*g2)/(g1+g2+gR),I1=(p.E1-V)*g1,I2=(p.E2-V)*g2;
    return{I:I1+I2,I1,I2,I3:V*gR,V1:V,V2:V,VR:V,Eeq:(p.E1*p.r2+p.E2*p.r1)/(p.r1+p.r2),req:p.r1*p.r2/(p.r1+p.r2)}}
  const I=p.E1/(R+p.r1);return{I,I1:I,I2:0,I3:I,V1:p.E1-I*p.r1,V2:null,VR:I*R,Eeq:p.E1,req:p.r1}}
/** the loop and junction sums (all should be zero) */
export function rules(p){const s=solve(p);
  if(p.mode==='parallel')return{junction:s.I1+s.I2-s.I3,loop1:p.E1-s.I1*p.r1-s.I3*p.R,loop2:p.E2-s.I2*p.r2-s.I3*p.R};
  if(p.mode==='series')return{loop1:p.E1+(p.rev?-1:1)*p.E2-s.I*(p.r1+p.r2+p.R)};
  return{loop1:p.E1-s.I*(p.r1+p.R)}}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const e3=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-9?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export const fmt=e3;
export function readouts(p){const s=solve(p),par=p.mode==='parallel';
  const o={I:par?null:e3(s.I),I1:par?e3(s.I1):null,I2:par?e3(s.I2):null,I3:par?e3(s.I3):null,V1:e3(s.V1),V2:p.mode==='cell'?null:e3(s.V2),Eeq:e3(s.Eeq),req:e3(s.req),P:e3(s.VR*s.I3)};
  o.note=p.mode==='cell'?`Of the ${e3(p.E1)} V emf, ${e3(s.I*p.r1)} V is used inside the cell (Ir), so only ${e3(s.V1)} V reaches the outside.`
    :p.mode==='series'?(p.rev?`The cells push against each other: net emf ${e3(s.Eeq)} V. Cell 2 is being ${s.I>0?'charged':'discharged'}: its terminal voltage is ${e3(s.V2)} V.`:`In series the emfs add (${e3(s.Eeq)} V) and so do the internal resistances (${e3(s.req)} Ω).`)
    :`Junction: ${e3(s.I1)} + ${e3(s.I2)} = ${e3(s.I3)} A.${s.I1<0?' Cell 1 is being charged by cell 2.':s.I2<0?' Cell 2 is being charged by cell 1.':''}`;
  return o}

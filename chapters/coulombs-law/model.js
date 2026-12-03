// Model: point charges on a table (positions in cm, charges in μC), in a medium of dielectric constant K.
// Force on charge j due to charge i: F = q_i q_j /(4π ε0 K r²) along the line from i to j (repulsive if same sign).
// Net force = vector sum of the pair forces (superposition). Pure functions; checks.js tests them.
export const supportsReal=false;
export const EPS0=8.854e-12, k=1/(4*Math.PI*EPS0);   // k ≈ 8.99 × 10⁹ N m² C⁻² (NCERT rounds to 9 × 10⁹)
export const defaults={n:2,q1:2,q2:2,q3:1,K:1,x1:-10,y1:0,x2:10,y2:0,x3:0,y3:-14,r12:20,lines:true,parallel:true};
const pos=(p,i)=>[p['x'+i]/100,p['y'+i]/100];            // metres
/** force on charge j from charge i, as [Fx, Fy] in newtons */
export function pair(p,i,j){const [xi,yi]=pos(p,i),[xj,yj]=pos(p,j),dx=xj-xi,dy=yj-yi,r2=dx*dx+dy*dy,r=Math.sqrt(r2);
  if(r<1e-6)return[0,0];const f=k*p['q'+i]*1e-6*p['q'+j]*1e-6/((p.K||1)*r2);return[f*dx/r,f*dy/r]}
export const mag=v=>Math.hypot(v[0],v[1]);
export const dist=(p,i,j)=>Math.hypot(p['x'+j]-p['x'+i],p['y'+j]-p['y'+i]);   // cm
/** net force on charge j from all the others (n charges) */
export function net(p,j){let fx=0,fy=0;for(let i=1;i<=p.n;i++){if(i===j)continue;const f=pair(p,i,j);fx+=f[0];fy+=f[1]}return[fx,fy]}
/** magnitude for two point charges (SI): F = q1 q2/(4π ε0 K r²) */
export const coulomb=(q1,q2,r,K=1)=>k*q1*q2/(K*r*r);
/** on the line joining two like charges qa, qb a distance d apart, the null point from qa: d/(1+√(qb/qa)) */
export const nullFromA=(qa,qb,d)=>d/(1+Math.sqrt(qb/qa));
const deg=v=>Math.atan2(v[1],v[0])*180/Math.PI;
const fmt=F=>{const a=Math.abs(F);return a===0?'0':a>=100?a.toFixed(0):a>=10?a.toFixed(1):a>=1?a.toFixed(2):a>=.01?a.toFixed(3):a.toExponential(2)};
export {fmt};
export function readouts(p){const f12=pair(p,1,2),r12=dist(p,1,2),same=p.q1*p.q2>0;
  const o={F12:mag(f12),r12,kind:p.q1*p.q2===0?'no force':same?'repel':'attract'};
  if(p.n===3){const f13=pair(p,1,3),f23=pair(p,2,3),fn=net(p,3);Object.assign(o,{F13:mag(f13),F23:mag(f23),Fn:mag(fn),ang:mag(fn)>0?deg(fn):0,sum:mag(f13)+mag(f23)});
    o.note=`On q₃: F₁₃ = ${fmt(o.F13)} N, F₂₃ = ${fmt(o.F23)} N. Added as vectors they give ${fmt(o.Fn)} N, never more than ${fmt(o.sum)} N (their plain sum).`}
  else o.note=`F = q₁q₂/(4πε₀K r²) = ${fmt(o.F12)} N on each charge, equal and opposite: they ${o.kind}.`+(p.K>1?` In this medium the force is ${p.K} times weaker than in vacuum.`:'');
  return o}

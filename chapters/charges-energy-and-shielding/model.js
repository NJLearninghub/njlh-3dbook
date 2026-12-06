// Potential energy of a system of point charges, and electrostatic shielding by a conductor.
// NCERT XII Ch 2 Electrostatic Potential and Capacitance: potential energy of a system of charges; electrostatics of conductors.
//   system: n = 2, 3 or 4 charges (μC) at the corners of a line, an equilateral triangle or a square of side a (cm). Bringing them in one at a
//           time from infinity, the work for charge j is W_j = k q_j Σ_{i<j} q_i / r_ij. The total U = k Σ_{pairs} q_i q_j / r_ij does not
//           depend on the order.
//   shield: a long conducting cylinder (radius a) in a uniform field E0 along x. Outside, V = −E0 x (1 − a²/r²); inside, E = 0.
//           Field outside: Ex = E0 [1 + a²(x² − y²)/r⁴], Ey = 2E0 a² x y / r⁴. Induced surface charge σ = 2 ε0 E0 cos θ.
export const supportsReal=false;
export const EPS0=8.854e-12,K=1/(4*Math.PI*EPS0);
export const MODES=['system','shield'];
export const defaults={mode:'system',n:3,a:10,q1:2,q2:2,q3:2,q4:2,k:3,rev:false,E0:1e4,cond:true,pr:0};
/** corner positions in cm */
export function corners(p){const a=p.a;if(p.n===2)return[[-a/2,0],[a/2,0]];
  if(p.n===3){const R=a/Math.sqrt(3);return[90,210,330].map(t=>[R*Math.cos(t*Math.PI/180),R*Math.sin(t*Math.PI/180)])}
  return[[-a/2,a/2],[a/2,a/2],[a/2,-a/2],[-a/2,-a/2]]}
export const qs=p=>[p.q1,p.q2,p.q3,p.q4].slice(0,p.n);
export const order=p=>{const o=[...Array(p.n).keys()];return p.rev?o.reverse():o};
const dist=(A,B)=>Math.hypot(A[0]-B[0],A[1]-B[1])/100;
/** work to bring each charge in, in the chosen order (J) */
export function works(p){const c=corners(p),q=qs(p),o=order(p);return o.map((j,m)=>{let s=0;for(let t=0;t<m;t++){const i=o[t];s+=q[i]*1e-6/dist(c[i],c[j])}return K*q[j]*1e-6*s})}
export function U(p){const c=corners(p),q=qs(p);let u=0;for(let i=0;i<p.n;i++)for(let j=i+1;j<p.n;j++)u+=K*q[i]*q[j]*1e-12/dist(c[i],c[j]);return u}
/** field of the shielded cylinder at (x, y) in units of the radius; returns [Ex, Ey] in N/C */
export function Eshield(p,x,y){const r2=x*x+y*y;if(p.cond&&r2<1)return[0,0];if(!p.cond)return[p.E0,0];const r4=r2*r2;return[p.E0*(1+(x*x-y*y)/r4),p.E0*2*x*y/r4]}
export const sigmaMax=p=>2*EPS0*p.E0;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{const a=Math.abs(v);if(!isFinite(v))return'∞';if(a<1e-15)return'0';return a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p){
  if(p.mode==='system'){const w=works(p),k=Math.min(p.k,p.n),o=order(p),sofar=w.slice(0,k).reduce((s,x)=>s+x,0);
    return{W:k?w.slice(0,k).map((x,m)=>`q${'₁₂₃₄'[o[m]]}: ${fmt(x)} J`).join(', '):'no charges yet',Us:`${fmt(sofar)} J`,U:`${fmt(U(p))} J`,
      note:k===0?'Start with empty space. Bring the charges in from far away, one at a time.':k===1?'The first charge comes in for free: there is no field yet to push against.'
        :k<p.n?`So far the work done is ${fmt(sofar)} J. Each new charge has to be pushed in against the charges already there.`
        :`All ${p.n} charges are in place. U = ${fmt(U(p))} J. ${U(p)<0?'U is negative: the charges attract overall, and you would have to do work to pull them apart.':'U is positive: you did work against repulsion, and it is stored in the arrangement.'}`}}
  const r=p.pr,[ex,ey]=Eshield(p,r,0),E=Math.hypot(ex,ey);
  return{Ep:`${fmt(E)} N/C`,Es:p.cond?`${fmt(2*p.E0)} N/C (2E₀)`:'–',sg:p.cond?`${fmt(sigmaMax(p))} C/m²`:'–',
    note:!p.cond?'Without the conductor the field is uniform everywhere.':r<1?'Inside the hollow conductor the field is exactly zero, whatever the outside field: this is electrostatic shielding.'
      :'Outside, the field lines bend so that they meet the conductor at right angles. Charges are induced: negative where the lines arrive, positive where they leave.'}}

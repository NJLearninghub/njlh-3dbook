// Model: electrostatic potential of point charges lying in one plane (the board). Positions in cm, charges in μC in the panel.
// V(P) = Σ k qᵢ / rᵢ (a scalar sum), E = −∇V (computed exactly, not by differences), work by an outside agent moving q0 from A to B
// = q0 (V_B − V_A), and the work done along an actual path is found by adding −q0 E·dl in small steps (to show path independence).
export const supportsReal=false;
export const EPS0=8.854e-12,k=1/(4*Math.PI*EPS0);
export const defaults={cfg:'single',q1:.4,q2:-.03,d:16,q0:2,px:9,py:0,ax:20,ay:12,bx:-20,by:12,path:1,lines:true,contours:true};
export const CFG={single:'one charge',dipole:'+q and −q',pair:'q₁ and q₂',hex:'six equal charges (hexagon)'};
/** charges as [{q (C), x (m), y (m)}] */
export function charges(p){const a=p.d/100,q1=p.q1*1e-6;
  if(p.cfg==='dipole')return[{q:q1,x:-a/2,y:0},{q:-q1,x:a/2,y:0}];
  if(p.cfg==='pair')return[{q:q1,x:-a/2,y:0},{q:p.q2*1e-6,x:a/2,y:0}];
  if(p.cfg==='hex')return Array.from({length:6},(_,i)=>({q:q1,x:a*Math.cos(i*Math.PI/3),y:a*Math.sin(i*Math.PI/3)}));   // side = circumradius = a
  return[{q:q1,x:0,y:0}]}
/** potential (V) at (x,y) in metres */
export function V(x,y,cs){let v=0;for(const c of cs){const r=Math.hypot(x-c.x,y-c.y);if(r<1e-9)return Infinity*Math.sign(c.q);v+=k*c.q/r}return v}
/** field [Ex,Ey] (N/C) = −∇V */
export function E(x,y,cs){let ex=0,ey=0;for(const c of cs){const dx=x-c.x,dy=y-c.y,r2=dx*dx+dy*dy,r=Math.sqrt(r2);if(r<1e-9)continue;const f=k*c.q/(r2*r);ex+=f*dx;ey+=f*dy}return[ex,ey]}
export const Vcm=(p,x,y)=>V(x/100,y/100,charges(p));
export const Ecm=(p,x,y)=>E(x/100,y/100,charges(p));
/** points on the line of a pair q1 (at 0) and q2 (at d), d > 0, where V = 0, as distances from q1 (m). Needs opposite signs. */
export function zeroPoints(q1,q2,d){if(q1*q2>=0)return[];const a=Math.abs(q1),b=Math.abs(q2),out=[];
  out.push(a*d/(a+b));                               // between: a/x = b/(d−x)
  if(a!==b)out.push(a>b?a*d/(a-b):-a*d/(b-a));       // outside, beyond the smaller charge: a/x = b/(x−d), or on the far side of q1
  return out}
/** a smooth path from A to B: 1 = straight, 2 = a wide detour (cm). Returns n+1 points [[x,y],…] */
export function pathPts(p,which=p.path,n=240){const pts=[];for(let i=0;i<=n;i++){const t=i/n;let x=p.ax+(p.bx-p.ax)*t,y=p.ay+(p.by-p.ay)*t;
    if(which===2)y-=34*Math.sin(Math.PI*t);pts.push([x,y])}return pts}
/** work done by an outside agent moving q0 (nC) along pts against the field: −Σ q0 E·dl (J) */
export function workAlong(p,pts){const q0=p.q0*1e-9,cs=charges(p);let w=0;for(let i=1;i<pts.length;i++){const xm=(pts[i][0]+pts[i-1][0])/200,ym=(pts[i][1]+pts[i-1][1])/200,[ex,ey]=E(xm,ym,cs);
    w-=q0*(ex*(pts[i][0]-pts[i-1][0])+ey*(pts[i][1]-pts[i-1][1]))/100}return w}
// zero when A and B are on the same equipotential (rounding noise below a billionth of the potentials is dropped)
export const workAB=p=>{const a=Vcm(p,p.ax,p.ay),b=Vcm(p,p.bx,p.by);return Math.abs(b-a)<=1e-9*(Math.abs(a)+Math.abs(b))?0:p.q0*1e-9*(b-a)};
/** potential energy of the system of charges, Σ k qᵢqⱼ / rᵢⱼ (J) */
export function systemU(cs){let u=0;for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)u+=k*cs[i].q*cs[j].q/Math.hypot(cs[i].x-cs[j].x,cs[i].y-cs[j].y);return u}
const e3=v=>{const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-300?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')):v.toFixed(a>=100?0:2)};
export const fmt=e3;
export function readouts(p,mode,st){st=st||{};const v=Vcm(p,p.px,p.py),[ex,ey]=Ecm(p,p.px,p.py),cs=charges(p),Esum=cs.reduce((t,c)=>{const r2=(p.px/100-c.x)**2+(p.py/100-c.y)**2;return r2>1e-18?t+k*Math.abs(c.q)/r2:t},0),Em0=Math.hypot(ex,ey),Em=Em0<=1e-9*Esum?0:Em0,U=p.q0*1e-9*v;
  const r={V:e3(v),E:e3(Em),U:e3(U),Wab:e3(workAB(p)),W:st.w==null?null:e3(st.w),Us:cs.length>1?e3(systemU(cs)):null};
  r.note=st.w!=null?`Work done so far by the outside agent = ${e3(st.w)} J. Whichever path is taken, at B it reaches q0 (V_B − V_A) = ${e3(workAB(p))} J.`
    :`V at P = ${e3(v)} V, a scalar sum. |E| = ${e3(Em)} N/C, pointing down the steepest slope of the hill. Bringing q0 = ${p.q0} nC from infinity to P takes ${e3(U)} J.`;
  return r}

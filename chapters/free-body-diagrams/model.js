// Free-body diagrams: a book on a table, a block on an incline, a block pressed against a wall, an Atwood machine,
// a block on a table pulled by a hanging block, a person on a scale in a lift, and two blocks in contact.
// Pure functions, no three.js. SI units. Friction: static up to μs·N, kinetic μk·N once sliding (μk is never more than μs).
export const G=9.8;
export const supportsReal=false;
export const defaults={sys:'table',m:2,Fh:0,th:20,ms:.5,mk:.4,Fw:60,ma:2,mb:3,m1:2,m2:1.5,mp:60,al:0,c1:2,c2:3,Fc:10,side:'left',iso:false,parts:true,pairs:false,slow:false};
const kin=p=>Math.min(p.mk,p.ms);
const rad=d=>d*Math.PI/180;

/** Book on a table, optionally pressed down by a hand with force Fh: N = mg + Fh. */
export function table(p){const W=p.m*G;return{W,F:p.Fh,N:W+p.Fh}}

/** Block on an incline at θ. Holds while tan θ ≤ μs (static friction = mg sin θ); otherwise slides with a = g(sin θ − μk cos θ). */
export const SLOPE=5;                   // metres of slope the block can slide
export const repose=p=>Math.atan(p.ms)*180/Math.PI;
export function incline(p){const t=rad(p.th),W=p.m*G,par=W*Math.sin(t),perp=W*Math.cos(t),N=perp;
  if(Math.tan(t)<=p.ms+1e-12)return{W,par,perp,N,f:par,fmax:p.ms*N,a:0,slides:false};
  const f=kin(p)*N;return{W,par,perp,N,f,fmax:p.ms*N,a:(par-f)/p.m,slides:true}}
/** Friction against angle for the f–θ board: static (= mg sin θ) up to the angle of repose, then kinetic (μk mg cos θ). */
export const frictionAt=(p,deg)=>incline({...p,th:deg}).f;

/** Block of mass m pressed against a vertical wall by a horizontal force F. Holds if mg ≤ μs F. */
export const DROP=3;
export const Fmin=p=>p.m*G/p.ms;
export function wall(p){const W=p.m*G,N=p.Fw;if(W<=p.ms*N+1e-12)return{W,N,F:p.Fw,f:W,fmax:p.ms*N,a:0,slides:false};
  const f=kin(p)*N;return{W,N,F:p.Fw,f,fmax:p.ms*N,a:(W-f)/p.m,slides:true}}

/** Atwood machine (light string, frictionless light pulley): a = (m_b − m_a)g/(m_a + m_b), T = 2 m_a m_b g/(m_a + m_b). a > 0: B goes down. */
export const ATW=2.4;
export function atwood(p){const a=(p.mb-p.ma)*G/(p.ma+p.mb),T=2*p.ma*p.mb*G/(p.ma+p.mb);return{a,T,Wa:p.ma*G,Wb:p.mb*G}}

/** Block m1 on a table pulled over a pulley by hanging m2. Starts moving only if m2 g > μs m1 g. */
export const TRAVEL=1.8;
export function table2(p){const W1=p.m1*G,W2=p.m2*G,N=W1;
  if(W2<=p.ms*N+1e-12)return{W1,W2,N,T:W2,f:W2,fmax:p.ms*N,a:0,slides:false};
  const f=kin(p)*N,a=(W2-f)/(p.m1+p.m2);return{W1,W2,N,T:p.m2*(G-a),f,fmax:p.ms*N,a,slides:true}}

/** Person of mass m_p on a scale in a lift with upward acceleration a: N = m(g + a). The scale shows N/g in kg. */
export function lift(p){const W=p.mp*G,N=Math.max(p.mp*(G+p.al),0);return{W,N,reading:N/G}}
export const LIFT_T=3;

/** Two blocks in contact on a smooth floor, pushed by F from the left (on block 1) or from the right (on block 2). */
export const PUSH_T=3;
export function contact(p){const a=p.Fc/(p.c1+p.c2),C=p.side==='left'?p.c2*a:p.c1*a;return{a,C,W1:p.c1*G,W2:p.c2*G}}

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
export function readouts(p){
  if(p.sys==='table'){const r=table(p);return{W:r.W,N:r.N,note:p.Fh>0?`Two forces push down (mg = ${f1(r.W)} N and the hand ${f1(p.Fh)} N), so the table pushes up harder: N = ${f1(r.N)} N.`
    :`Only two forces act on the book: its weight mg = ${f1(r.W)} N down and the normal force N = ${f1(r.N)} N up. They balance, so a = 0.`}}
  if(p.sys==='incline'){const r=incline(p);return{N:r.N,f:r.f,par:r.par,a:r.a,rep:repose(p),
    note:r.slides?`tan ${p.th}° > μs = ${p.ms}: static friction cannot hold it. Kinetic friction μk N = ${f1(r.f)} N, so a = g(sin θ − μk cos θ) = ${f2(r.a)} m/s².`
      :`Static friction matches mg sin θ = ${f1(r.par)} N (it can give up to μs N = ${f1(r.fmax)} N). It slips beyond the angle of repose, tan⁻¹ μs = ${f1(repose(p))}°.`}}
  if(p.sys==='wall'){const r=wall(p);return{N:r.N,f:r.f,fmax:r.fmax,Fmin:Fmin(p),a:r.a,
    note:r.slides?`Friction can give at most μs F = ${f1(r.fmax)} N, less than mg = ${f1(r.W)} N, so the block slides down at ${f2(r.a)} m/s². Push with at least mg/μs = ${f1(Fmin(p))} N.`
      :`N = F = ${f1(r.N)} N. Friction holds the weight: f = mg = ${f1(r.W)} N (it could give up to ${f1(r.fmax)} N).`}}
  if(p.sys==='atwood'){const r=atwood(p);return{a:Math.abs(r.a),T:r.T,Wa:r.Wa,Wb:r.Wb,
    note:r.a===0?`Equal masses: T = mg on both sides and nothing accelerates.`:`T = ${f1(r.T)} N lies between the two weights (${f1(r.Wa)} N and ${f1(r.Wb)} N): the lighter block is pulled up, the heavier one sinks.`}}
  if(p.sys==='table2'){const r=table2(p);return{a:r.a,T:r.T,f:r.f,N:r.N,
    note:r.slides?`Net pull on the pair = m₂g − μk m₁g = ${f1(r.W2-r.f)} N for ${f1(p.m1+p.m2)} kg: a = ${f2(r.a)} m/s². T = m₂(g − a) = ${f1(r.T)} N, less than m₂g.`
      :`m₂g = ${f1(r.W2)} N is not more than μs m₁g = ${f1(r.fmax)} N, so static friction holds the blocks: T = m₂g = ${f1(r.T)} N.`}}
  if(p.sys==='lift'){const r=lift(p);return{N:r.N,W:r.W,reading:r.reading,
    note:p.al<=-G+1e-9?`Free fall: the floor and the person fall together, so the scale reads 0. The weight mg = ${f1(r.W)} N still acts.`
      :`N − mg = ma, so N = m(g + a) = ${f1(r.N)} N. The scale shows N/g = ${f1(r.reading)} kg (true mass ${p.mp} kg).`}}
  const r=contact(p);return{a:r.a,C:r.C,note:`a = F/(m₁ + m₂) = ${f2(r.a)} m/s². The contact force only has to accelerate the block in front: ${p.side==='left'?'m₂':'m₁'}a = ${f1(r.C)} N.`}}

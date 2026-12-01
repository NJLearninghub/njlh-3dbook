// Newton's laws of motion: a puck on ice (1st law), a bag on the floor of a braking bus (inertia), a trolley pushed by a
// steady force (2nd law), a cricket ball caught by the hands (impulse), two skaters or a gun and bullet pushing apart
// (3rd law) and two trolleys colliding (conservation of momentum).
// Pure functions, no three.js. SI units. +x is to the right (forward).
export const G=9.8;
export const supportsReal=true;
export const realNote='friction on: ice μ = 0.02, trolley μ = 0.05, bag on the bus floor μ = 0.3';
/** Illustrative friction coefficients (static taken equal to kinetic, to keep the graphs clean). */
export const MU={ice:.02,cart:.05,bag:.3,roll:.02};
export const defaults={sys:'puck',u:2,U:12,A:4,F:4,m:2,mb:.15,ub:20,tc:.1,pair:'skaters',m1:60,m2:40,Fp:200,M:4,mbul:.02,vbul:300,
  c1:1,c2:1,u1:1.5,u2:0,e:1,frame:'ground',graph:false,slow:false};

// ---------- 1st law: a puck given one push on ice ----------
export const PUCK_L=18;                 // metres of ice ahead of the puck
const muPuck=mode=>mode==='real'?MU.ice*G:0;
/** After the push: x = ut (no friction), or uniform retardation μg until it stops. */
export function puck(p,t,mode='ideal'){const u=p.u,d=muPuck(mode);
  if(!d)return{x:u*t,v:u,a:0};const ts=u/d;if(t>=ts)return{x:u*u/(2*d),v:0,a:0};return{x:u*t-.5*d*t*t,v:u-d*t,a:-d}}
export function puckEnd(p,mode='ideal'){const u=p.u,d=muPuck(mode);if(u<=0)return 2;
  if(!d)return Math.min(PUCK_L/u,12);if(u*u/(2*d)<=PUCK_L)return Math.min(u/d,12);return Math.min((u-Math.sqrt(u*u-2*d*PUCK_L))/d,12)}

// ---------- inertia: a bag on the floor of a bus that brakes ----------
export const T0=1;                      // the driver brakes at t = 1 s
export const BAG0=-2,WALL=3.3;          // bag centre starts 2 m behind the bus centre; it meets the front partition at +3.3 m
/** Steady tilt of a hanging strap while the bus decelerates at A: tan θ = A/g (degrees). */
export const strap=p=>Math.atan(p.A/G)*180/Math.PI;
/** Sampled motion in the ground frame [{t, xb, vb, ab, xg, vg, d}] (b = bus centre, g = bag, d = bag position inside the bus).
 *  Ideal: smooth floor, so no horizontal force on the bag until it hits the partition. Real: friction μ = 0.3 drags it along;
 *  if A ≤ μg the bag simply stays put on the floor. The partition stops it (it then moves with the bus). */
export function busPath(p,mode='ideal'){const U=p.U,A=p.A,f=mode==='real'?MU.bag*G:0,dt=.001,out=[],tStop=T0+U/A;
  let t=0,xb=0,vb=U,xg=BAG0,vg=U,wall=false,settled=-1;
  const push=ab=>out.push({t,xb,vb,ab,xg,vg,d:xg-xb});push(0);
  for(let i=1;i<20000;i++){const braking=t>=T0-1e-12&&vb>0,ab=braking?-A:0;
    // bus: constant deceleration, clamped at rest
    let nvb=vb+ab*dt,nxb;if(nvb<0){nxb=xb+vb*vb/(2*A);nvb=0}else nxb=xb+vb*dt+.5*ab*dt*dt;
    // bag
    let ag,nvg,nxg;
    if(wall){nvg=nvb;nxg=nxb+WALL;ag=ab}
    else{const rel=vg-vb;
      if(Math.abs(rel)<1e-9&&Math.abs(ab)<=f+1e-12)ag=ab;          // static friction holds it to the floor
      else ag=rel>=0?(vg>0?-f:0):f;                                 // sliding forward relative to the floor: friction acts backward
      nvg=vg+ag*dt;nxg=xg+vg*dt+.5*ag*dt*dt;
      if(vg>0&&nvg<0){nxg=xg+vg*vg/(2*f);nvg=0}                    // friction alone brings it to rest, never reverses it
      if(rel>1e-9&&nvg-nvb<0){nvg=nvb}                              // relative sliding stops: it now moves with the floor
      if(nxg-nxb>=WALL){nxg=nxb+WALL;nvg=nvb;wall=true}}
    xb=nxb;vb=nvb;xg=nxg;vg=nvg;t=i*dt;
    if(i%10===0)push(ab);
    if(settled<0&&t>tStop&&vb===0&&Math.abs(vg)<1e-9)settled=t;
    if(settled>=0&&t>=settled+1)break;if(t>=14)break}
  push(0);return out}
export function at(path,t){if(t<=path[0].t)return path[0];const L=path[path.length-1];if(t>=L.t)return L;let lo=0,hi=path.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;(path[m].t<t?lo=m:hi=m)}const A=path[lo],B=path[hi],f=(t-A.t)/(B.t-A.t),o={};for(const k in A)o[k]=typeof A[k]==='number'?A[k]+(B[k]-A[k])*f:A[k];return o}

// ---------- 2nd law: a trolley pushed by a steady force F ----------
export const CART_L=8;                  // metres of bench
/** a = F/m (ideal); with friction a = (F − μmg)/m, and zero if F ≤ μmg. */
export function accCart(p,mode='ideal'){const a=p.F/p.m;if(mode!=='real')return a;return Math.max(0,(p.F-MU.cart*p.m*G)/p.m)}
export function cart(p,t,mode='ideal'){const a=accCart(p,mode);return{x:.5*a*t*t,v:a*t,a}}
export const cartEnd=(p,mode='ideal')=>{const a=accCart(p,mode);return a>0?Math.min(Math.sqrt(2*CART_L/a),6):2.5};

// ---------- impulse: catching a ball ----------
export const T_STIFF=.01;               // stiff hands: the ball stops in about 0.01 s
/** The force on the hands rises and falls as a half-sine over the catch time T, F = F_max sin(πt/T), with area m·u.
 *  Then v = u(1 + cos πt/T)/2 and the hands move back x = (u/2)(t + (T/π) sin πt/T), in all u·T/2. */
export function catchState(p,t,T=p.tc){const m=p.mb,u=p.ub;if(t<=0)return{x:0,v:u,F:0};if(t>=T)return{x:u*T/2,v:0,F:0};
  const w=Math.PI/T;return{x:u/2*(t+Math.sin(w*t)/w),v:u*(1+Math.cos(w*t))/2,F:Math.PI*m*u/(2*T)*Math.sin(w*t)}}
export const impulse=(p,T=p.tc)=>({dp:p.mb*p.ub,Favg:p.mb*p.ub/T,Fpk:Math.PI*p.mb*p.ub/(2*T),s:p.ub*T/2});

// ---------- 3rd law: two skaters push apart for 0.5 s with a force F; or a gun fires a bullet ----------
export const TP=.5;
/** Skater 1 goes left (−), skater 2 right (+). Ideal ice: a_i = F/m_i during the push, then constant velocity.
 *  Real ice: friction μg opposes each skater's motion all the time (the push is much bigger than friction). */
export function skaters(p,t,mode='ideal'){const mu=mode==='real'?MU.ice*G:0;
  const one=(m,s)=>{const a=p.Fp/m-mu;if(t<=TP)return{x:s*.5*a*t*t,v:s*a*t,a:s*a};
    const v1=a*TP,x1=.5*a*TP*TP,tau=t-TP;if(!mu)return{x:s*(x1+v1*tau),v:s*v1,a:0};
    const ts=v1/mu;if(tau>=ts)return{x:s*(x1+v1*v1/(2*mu)),v:0,a:0};return{x:s*(x1+v1*tau-.5*mu*tau*tau),v:s*(v1-mu*tau),a:-s*mu}};
  const A=one(p.m1,-1),B=one(p.m2,1);return{x1:A.x,v1:A.v,a1:A.a,x2:B.x,v2:B.v,a2:B.a,F:t<=TP?p.Fp:0}}
/** Recoil speed of a gun of mass M firing a bullet m at v (gun free to move): V = mv/M. */
export const recoil=p=>p.mbul*p.vbul/p.M;
export function gun(p,t){const V=recoil(p);return{xg:-V*t,vg:-V,xb:p.vbul*t,vb:p.vbul}}
export const PAIR_T=3;

// ---------- conservation of momentum: two trolleys on a track ----------
export const HL=.3,X1=-5,X2=1,TCOL=8,TRACK=9;  // trolley half-length; start positions (m); run time; track ends at ±9 m
/** Velocities just after a collision with coefficient of restitution e (e = 1 springy, e = 0 they stick together). */
export function after(p,u1=p.u1,u2=p.u2){const m1=p.c1,m2=p.c2,P=m1*u1+m2*u2,w=u1-u2;return{v1:(P-m2*p.e*w)/(m1+m2),v2:(P+m1*p.e*w)/(m1+m2)}}
/** Sampled run [{t, x1, x2, v1, v2}] with .hit = {t, before:{v1,v2}, after:{v1,v2}}. Real: rolling friction μg slows each trolley. */
export function collidePath(p,mode='ideal'){const d=mode==='real'?MU.roll*G:0,dt=5e-4,out=[];let t=0,x1=X1,x2=X2,v1=p.u1,v2=p.u2,hit=null;
  const slow=v=>{if(!d||v===0)return v;const n=v-Math.sign(v)*d*dt;return Math.sign(n)!==Math.sign(v)?0:n};
  out.push({t,x1,x2,v1,v2});
  for(let i=1;i<=Math.round(TCOL/dt);i++){const n1=slow(v1),n2=slow(v2);x1+=(v1+n1)/2*dt;x2+=(v2+n2)/2*dt;v1=n1;v2=n2;t=i*dt;
    if(x2-x1<=2*HL&&v1>v2){const a=after(p,v1,v2),ov=2*HL-(x2-x1),M=p.c1+p.c2;if(!hit)hit={t,before:{v1,v2},after:{...a}};
      v1=a.v1;v2=a.v2;x1-=ov*p.c2/M;x2+=ov*p.c1/M}
    if(i%20===0)out.push({t,x1,x2,v1,v2});
    if(x1<-TRACK||x2>TRACK||x1>TRACK||x2<-TRACK){out.push({t,x1,x2,v1,v2});break}}
  if(out.at(-1).t!==t)out.push({t,x1,x2,v1,v2});out.hit=hit;return out}

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){const real=mode==='real';
  if(p.sys==='puck'){const s=st||puck(p,0,mode);
    return{x:s.x,v:s.v,acc:s.a,note:real?`Ice friction gives a retardation μg = ${f2(MU.ice*G)} m/s², so the puck stops after ${f1(p.u*p.u/(2*MU.ice*G))} m.`
      :`No friction, no net force: the puck keeps v = ${f1(p.u)} m/s for ever. Nothing has to push it along.`}}
  if(p.sys==='bus'){const th=strap(p),s=st||{vb:p.U,vg:p.U,d:BAG0};
    const slides=!real||p.A>MU.bag*G;
    return{vb:s.vb,vg:s.vg,rel:s.vg-s.vb,th,note:!slides?`The floor can give the bag up to μmg, i.e. ${f1(MU.bag*G)} m/s² of deceleration, more than the bus's ${p.A} m/s², so the bag stays put.`
      :real?`Friction can slow the bag at only ${f1(MU.bag*G)} m/s², less than the bus's ${p.A} m/s², so the bag slides forward.`
      :`Smooth floor: no horizontal force on the bag, so it keeps ${p.U} m/s while the bus slows under it. The strap tilts by tan⁻¹(a/g) = ${f1(th)}°.`}}
  if(p.sys==='cart'){const a=accCart(p,mode),s=st||{x:0,v:0};
    return{acc:a,v:s.v,x:s.x,fr:real?Math.min(p.F,MU.cart*p.m*G):0,note:real?(a>0?`Net force = F − μmg = ${f2(p.F)} − ${f2(MU.cart*p.m*G)} = ${f2(p.F-MU.cart*p.m*G)} N, so a = ${f2(a)} m/s².`
      :`F = ${p.F} N is not more than friction μmg = ${f2(MU.cart*p.m*G)} N, so the trolley does not move.`)
      :`a = F/m = ${p.F} ÷ ${p.m} = ${f2(a)} m/s². Each ▶ Go adds a point to the a–F board.`}}
  if(p.sys==='catch'){const I=impulse(p),I0=impulse(p,T_STIFF);
    return{dp:I.dp,Favg:I.Favg,Fpk:I.Fpk,s:I.s*100,note:`The change in momentum is fixed: m·u = ${f2(I.dp)} N s. Spread over ${(p.tc*1000).toFixed(0)} ms the average force is ${f1(I.Favg)} N; with stiff hands (${T_STIFF*1000} ms) it would be ${I0.Favg.toFixed(0)} N.`}}
  if(p.sys==='pair'){
    if(p.pair==='gun'){const V=recoil(p);return{pa:-p.M*V,pb:p.mbul*p.vbul,pt:p.mbul*p.vbul-p.M*V,V,
      note:`Before: total momentum 0. After: bullet ${f2(p.mbul*p.vbul)} kg m/s forward, gun ${f2(p.M*V)} kg m/s back. Recoil V = mv/M = ${f2(V)} m/s.`}}
    const s=st||skaters(p,0,mode),pa=p.m1*s.v1,pb=p.m2*s.v2;
    return{pa,pb,pt:pa+pb,a1:Math.abs(s.a1),a2:Math.abs(s.a2),note:`Each pushes the other with ${p.Fp} N for ${TP} s. Same force, different masses: a = F/m gives ${f2(p.Fp/p.m1)} and ${f2(p.Fp/p.m2)} m/s². Momenta ${f1(-p.Fp*TP)} and +${f1(p.Fp*TP)} kg m/s add to zero.`+(real?' On real ice friction then slows them down.':'')}}
  // collide
  const a=after(p),pb=p.c1*p.u1+p.c2*p.u2,s=st||{v1:p.u1,v2:p.u2},ke0=.5*p.c1*p.u1**2+.5*p.c2*p.u2**2,ke1=.5*p.c1*a.v1**2+.5*p.c2*a.v2**2;
  const meet=p.u1>p.u2;
  return{pa:p.c1*s.v1,pb:p.c2*s.v2,pt:p.c1*s.v1+p.c2*s.v2,v1f:meet?a.v1:null,v2f:meet?a.v2:null,ke:meet&&ke0>0?(1-ke1/ke0)*100:null,
    note:!meet?'Trolley A is not faster than B, so they never meet.':`Total momentum before = ${f2(pb)} kg m/s = after. Velocities after: ${f2(a.v1)} and ${f2(a.v2)} m/s. Kinetic energy lost: ${f1((1-ke1/ke0)*100)}%.`+(real?' Rolling friction then takes momentum away slowly; it is an external force.':'')}}

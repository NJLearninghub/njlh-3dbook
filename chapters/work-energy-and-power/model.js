// Work, energy and power: a block pulled by a rope at an angle, a spring stretched and released, a bead sliding on a curved
// wire, a lift raised by a motor, and two trolleys colliding. Pure functions, no three.js. SI units, g = 9.8 m/s².
export const G=9.8;
export const supportsReal=true;
export const realNote='friction on: bead on the wire μ = 0.1, spring damping b = 0.4 kg/s (illustrative)';
export const MU_WIRE=.1,B_SPRING=.4;
export const defaults={sys:'pull',F:10,phi:0,d:4,m:2,mu:0,k:100,x0:.3,mb:1,h:4,M:1800,vl:2,fr:4000,c1:1,c2:1,u1:2,u2:0,e:1,graph:false,slow:false};
const rad=d=>d*Math.PI/180;

// ---------- 1. block pulled by a rope at angle φ over a distance d ----------
/** Starts from rest. N = mg − F sin φ, friction μN (kinetic; it does not move if F cos φ ≤ μN). */
export function pull(p){const t=rad(p.phi),Fx=p.F*Math.cos(t),N=Math.max(p.m*G-p.F*Math.sin(t),0),f=p.mu*N,net=Fx-f,moves=net>1e-12,a=moves?net/p.m:0;
  const d=moves?p.d:0,WF=Fx*d,Wf=-f*d,v=Math.sqrt(2*a*d);return{Fx,N,f,a,moves,WF,Wf,Wnet:WF+Wf,K:.5*p.m*v*v,v,T:moves?Math.sqrt(2*p.d/a):0}}
export function pullAt(p,t){const r=pull(p);if(!r.moves)return{s:0,v:0,K:0,WF:0,Wf:0};const tt=Math.min(t,r.T),s=.5*r.a*tt*tt,v=r.a*tt;
  return{s,v,K:.5*p.m*v*v,WF:r.Fx*s,Wf:-r.f*s}}

// ---------- 2. spring: stretched slowly by hand, then released (block of mass mb on a smooth floor) ----------
export const springWork=p=>.5*p.k*p.x0*p.x0;
export const omega=p=>Math.sqrt(p.k/p.mb);
/** Released from rest at x0. Ideal: x = x0 cos ωt. Real: light damping b, x = x0 e^(−γt)(cos ω_d t + (γ/ω_d) sin ω_d t). */
export function spring(p,t,mode='ideal'){const w0=omega(p),g=mode==='real'?B_SPRING/(2*p.mb):0,wd=Math.sqrt(w0*w0-g*g),e=Math.exp(-g*t),c=Math.cos(wd*t),s=Math.sin(wd*t);
  const x=p.x0*e*(c+g/wd*s),v=-p.x0*e*(w0*w0/wd)*s,U=.5*p.k*x*x,K=.5*p.mb*v*v;return{x,v,U,K,E:U+K,heat:springWork(p)-U-K}}
export const SPRING_T=8;

// ---------- 3. bead sliding on a curved wire y = f(x) ----------
// Valley at x ≈ 0, hill (about 4.5 m) near x = 4.3, a second, shallower valley, then the wire rises again. A bead threaded on the wire
// cannot fly off, so the normal force can point either way.
export const wire=x=>.09*x*x+3*Math.exp(-(((x-4)/1.5)**2));
export const wire1=x=>.18*x-3*2*(x-4)/2.25*Math.exp(-(((x-4)/1.5)**2));
export const wire2=x=>{const u=(x-4)/1.5,e=Math.exp(-u*u);return .18+3*e*(4*u*u-2)/2.25};
export const WIRE_X0=-7.9,WIRE_X1=9.6;
let _bot=null;
/** Lowest point of the first valley. */
export function valley(){if(_bot)return _bot;let best={x:0,y:9};for(let x=-2;x<=2;x+=1e-4){const y=wire(x);if(y<best.y)best={x,y}}return _bot=best}
let _top=null;
/** Height of the hill top (found once, numerically). */
export function hillTop(){if(_top)return _top;let best={x:0,y:-1};for(let x=2;x<=5.5;x+=1e-4){const y=wire(x);if(y>best.y)best={x,y}}return _top=best}
/** Start point on the left branch at height h (bisection). */
export function startX(h){let a=WIRE_X0,b=valley().x;for(let i=0;i<80;i++){const m=(a+b)/2;if(wire(m)>h)a=m;else b=m}return(a+b)/2}
/** Normal force per unit mass needed to keep the bead on the wire (signed: + away from the centre side of gravity). */
export function nOverM(f1,f2,v,g=G){const q=1+f1*f1;return g/Math.sqrt(q)+v*v*f2/(q*Math.sqrt(q))}
/** General bead integrator for any wire (f, f′, f″). v is the speed along the wire, + towards +x. RK4, dt = 1 ms.
    Returns samples {t,x,y,v,K,U,heat} per unit… scaled by m. Stops (sticks) at a turning point if static friction can hold it. */
export function beadPath({f,f1,f2,x0,m=1,mu=0,T=14,g=G,every=10,dt=1e-3}){
  const acc=(x,v)=>{const a=f1(x),q=Math.sqrt(1+a*a),gt=-g*a/q,fr=mu?mu*Math.abs(nOverM(a,f2(x),v,g)):0;return[v/q,gt-fr*Math.sign(v)]};
  let x=x0,v=0,t=0,stuck=false;const E0=g*f(x0),out=[],rec=()=>{const y=f(x),K=.5*m*v*v,U=m*g*y;out.push({t,x,y,v,K,U,heat:m*E0-K-U})};rec();
  const n=Math.round(T/dt);
  for(let i=1;i<=n;i++){
    if(!stuck){
      if(mu&&Math.abs(v)<1e-9){const a=f1(x),q=Math.sqrt(1+a*a);if(Math.abs(g*a/q)<=mu*Math.abs(nOverM(a,f2(x),0,g))){stuck=true}else v=-Math.sign(a)*1e-9}
      if(!stuck){const k1=acc(x,v),k2=acc(x+k1[0]*dt/2,v+k1[1]*dt/2),k3=acc(x+k2[0]*dt/2,v+k2[1]*dt/2),k4=acc(x+k3[0]*dt,v+k3[1]*dt);
        const nv=v+dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);x+=dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);
        if(mu&&Math.sign(nv)!==Math.sign(v)&&v!==0)v=0;else v=nv}}
    t=i*dt;if(i%every===0||i===n)rec()}
  out.stuck=stuck;return out}
const _cache={};
export function track(p,mode='ideal'){const key=`${p.h}|${p.m}|${mode}`;if(_cache[key])return _cache[key];
  const r=beadPath({f:wire,f1:wire1,f2:wire2,x0:startX(p.h),m:p.m,mu:mode==='real'?MU_WIRE:0});for(const k in _cache)delete _cache[k];return _cache[key]=r}
export function at(path,t){if(t<=path[0].t)return path[0];const L=path[path.length-1];if(t>=L.t)return L;let lo=0,hi=path.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(path[m].t<=t)lo=m;else hi=m}const a=path[lo],b=path[hi],u=(t-a.t)/(b.t-a.t),o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*u;return o}
/** Speed at height y on a smooth wire, released from h: v = √(2g(h − y)), whatever the shape. */
export const speedAt=(h,y)=>Math.sqrt(Math.max(2*G*(h-y),0));

// ---------- 4. power: a lift raised at constant speed against friction ----------
export const LIFT_T=4;
export function power(p,g=G){const F=p.M*g+p.fr;return{F,P:F*p.vl,hp:F*p.vl/746,Wmotor:t=>F*p.vl*t,dU:t=>p.M*g*p.vl*t,heat:t=>p.fr*p.vl*t}}

// ---------- 5. collisions on a straight track ----------
export const HL=.3,X1=-5,X2=1,TCOL=7,TRACK=9;
export function after(p,u1=p.u1,u2=p.u2){const m1=p.c1,m2=p.c2,P=m1*u1+m2*u2,w=u1-u2;return{v1:(P-m2*p.e*w)/(m1+m2),v2:(P+m1*p.e*w)/(m1+m2)}}
export const keOf=(p,v1,v2)=>.5*p.c1*v1*v1+.5*p.c2*v2*v2;
/** Fraction of A's kinetic energy handed to B in a head-on elastic collision with B at rest: 4m₁m₂/(m₁ + m₂)². */
export const transfer=p=>4*p.c1*p.c2/(p.c1+p.c2)**2;
export function collidePath(p){const dt=5e-4,out=[];let t=0,x1=X1,x2=X2,v1=p.u1,v2=p.u2,hit=null;out.push({t,x1,x2,v1,v2});
  for(let i=1;i<=Math.round(TCOL/dt);i++){x1+=v1*dt;x2+=v2*dt;t=i*dt;
    if(x2-x1<=2*HL&&v1>v2){const a=after(p,v1,v2),ov=2*HL-(x2-x1),M=p.c1+p.c2;if(!hit)hit={t,before:{v1,v2},after:{...a}};v1=a.v1;v2=a.v2;x1-=ov*p.c2/M;x2+=ov*p.c1/M}
    if(i%20===0)out.push({t,x1,x2,v1,v2});
    if(Math.abs(x1)>TRACK||Math.abs(x2)>TRACK){out.push({t,x1,x2,v1,v2});break}}
  if(out.at(-1).t!==t)out.push({t,x1,x2,v1,v2});out.hit=hit;return out}

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){const real=mode==='real';st=st||{};
  if(p.sys==='pull'){const r=pull(p),s=st.s??0,q=pullAt(p,st.t??0);
    const up=p.F*Math.sin(rad(p.phi)),lift=up>p.m*G+1e-9;
    if(lift)return{WF:q.WF,Wf:q.Wf,Kp:q.K,s,N:r.N,note:`F sin φ = ${f1(up)} N is more than the weight mg = ${f1(p.m*G)} N, so a real block would lift off the floor. This lab keeps it on the floor: lower F or φ.`};
    if(Math.abs(r.Fx)<1e-9)return{WF:q.WF,Wf:q.Wf,Kp:q.K,s,N:r.N,note:'At 90° the pull is straight up: F cos φ = 0, so nothing pulls the block along the floor and the pull does no work.'};
    return{WF:q.WF,Wf:q.Wf,Kp:q.K,s,N:r.N,note:!r.moves?`F cos φ = ${f1(r.Fx)} N is not more than friction μN = ${f1(r.f)} N, so the block does not move and no work is done.`
      :`Only F cos φ = ${f1(r.Fx)} N acts along the motion. Over ${p.d} m: W_F = ${f1(r.WF)} J`+(p.mu?`, W_friction = ${f1(r.Wf)} J`:'')+`; gravity and N do no work (they are at 90° to the motion). Net work = ΔK = ${f1(r.K)} J.`}}
  if(p.sys==='spring'){const W=springWork(p),q=st.U!==undefined?st:spring(p,0,mode);
    return{Ws:W,Us:q.U,Ks:q.K,Es:q.U+q.K,note:`Stretching it slowly by ${p.x0} m takes W = ½kx² = ${f2(W)} J, the area of the triangle under F = kx. Released, the energy swaps between U and K`+(real?'; damping turns some into heat each swing.':' and the total stays the same.')}}
  if(p.sys==='track'){const top=hillTop(),q=st.K!==undefined?st:{K:0,U:p.m*G*p.h,heat:0},vb=speedAt(p.h,valley().y);
    return{Kt:q.K,Ut:q.U,Et:q.K+q.U,heat:q.heat,vb,note:real?`Friction on the wire turns mechanical energy into heat: K + U falls, but K + U + heat stays ${f1(p.m*G*p.h)} J.`
      :p.h>top.y?`Released from ${p.h} m it clears the ${f2(top.y)} m hill and climbs back to ${p.h} m on the far side. At the bottom v = √(2gh) ≈ ${f2(vb)} m/s, whatever the shape.`
      :`Released from ${p.h} m it cannot clear the ${f2(top.y)} m hill: it turns back exactly where its height is ${p.h} m again.`}}
  if(p.sys==='lift'){const r=power(p),t=st.t??0;return{P:r.P/1000,hp:r.hp,Fl:r.F/1000,Wl:r.Wmotor(t)/1000,
    note:`At constant speed the motor force balances weight and friction: F = Mg + f = ${f1(r.F)} N. P = Fv = ${f1(r.P/1000)} kW ≈ ${f1(r.hp)} hp.`}}
  const a=after(p),ke0=keOf(p,p.u1,p.u2),ke1=keOf(p,a.v1,a.v2),meet=p.u1>p.u2,v1=st.v1??p.u1,v2=st.v2??p.u2;
  return{KA:.5*p.c1*v1*v1,KB:.5*p.c2*v2*v2,ke:meet&&ke0>0?(1-ke1/ke0)*100:0,pt:p.c1*v1+p.c2*v2,
    note:!meet?'Trolley A is not faster than B, so they never meet.':`Momentum ${f2(p.c1*p.u1+p.c2*p.u2)} kg m/s before and after. Kinetic energy ${f2(ke0)} J → ${f2(ke1)} J: ${p.e===1?'none lost (elastic)':`${f1((1-ke1/ke0)*100)}% turned into heat and sound`}.`}}

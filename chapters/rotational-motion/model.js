// System of particles and rotational motion: a spinning dumbbell tossed in the air (centre of mass), a wrench on a stuck
// nut (torque), a see-saw (principle of moments), a flywheel spun up by a cord (τ = Iα, rotational work and energy) and a
// person on a turning stool pulling dumbbells in (conservation of angular momentum). Pure functions, no three.js. SI units.
export const G=9.8;
export const supportsReal=true;
export const TAU_AXLE=1,TAU_STOOL=.3;
export const realNote=`friction on: flywheel axle ${TAU_AXLE} N m, stool bearing ${TAU_STOOL} N m (illustrative)`;
export const defaults={sys:'toss',m1:1,m2:3,L:1.2,u:6,al:60,w0:4,
  F:100,r:.25,th:90,TS:20,
  s1:4,d1:1,s2:2,d2:1,
  shape:'disc',Mw:20,R:.2,Fp:25,SC:2,
  Ib:1,md:2.5,ro:.9,ri:.3,ws:2,
  graph:false,slow:false};

// ---------- 1. dumbbell tossed in the air ----------
/** Centre of mass of two point masses a distance L apart: measured from m1. */
export const cmFrom1=p=>p.m2*p.L/(p.m1+p.m2);
export const Y0=.6;
export const flightT=p=>2*p.u*Math.sin(p.al*Math.PI/180)/G;
/** At time t: CM moves like one particle of mass m1 + m2 under gravity; the rod turns at constant ω (no torque about the CM). */
export function toss(p,t,spin=true){const a=p.al*Math.PI/180,x=p.u*Math.cos(a)*t,y=Y0+p.u*Math.sin(a)*t-.5*G*t*t,th=Math.PI/2+(spin?p.w0*t:0),
  ex=Math.cos(th),ey=Math.sin(th),d1=cmFrom1(p),d2=p.L-d1;
  return{x,y,th,x1:x-d1*ex,y1:y-d1*ey,x2:x+d2*ex,y2:y+d2*ey,vx:p.u*Math.cos(a),vy:p.u*Math.sin(a)-G*t}}

// ---------- 2. wrench on a stuck nut ----------
/** τ = rF sin θ, θ = angle between the wrench (r) and the force. The nut turns only if τ beats the sticking torque TS. */
export function wrench(p){const t=p.th*Math.PI/180,tau=p.r*p.F*Math.sin(t),perp=p.F*Math.sin(t),arm=p.r*Math.sin(t);return{tau,perp,arm,turns:tau>p.TS+1e-12,need:p.TS/(p.r*Math.max(Math.sin(t),1e-9))}}

// ---------- 3. see-saw: plank pivoted at its centre ----------
export const PLANK_I=2,TILT=12;          // plank's own moment of inertia (kg m², illustrative) and the tilt where an end touches the ground
/** Clockwise positive (right side down). Torque of each weight is m g d cos φ when the plank is tilted by φ. */
export function seesaw(p){const t1=p.s1*G*p.d1,t2=p.s2*G*p.d2;return{t1,t2,net:t2-t1,I:p.s1*p.d1**2+p.s2*p.d2**2+PLANK_I,balanced:Math.abs(t2-t1)<1e-9}}
export function seesawPath(p,T=4,dt=1e-3){const r=seesaw(p),lim=TILT*Math.PI/180,out=[];let ph=0,w=0;
  for(let i=0;i<=Math.round(T/dt);i++){if(i%10===0)out.push({t:i*dt,ph,w});const al=r.net*Math.cos(ph)/r.I;w+=al*dt;ph+=w*dt;if(Math.abs(ph)>=lim){ph=Math.sign(ph)*lim;w=0}}
  return out}

// ---------- 4. flywheel spun up by a steady pull on a cord wound round its rim ----------
export const inertia=p=>(p.shape==='ring'?1:.5)*p.Mw*p.R*p.R;
/** Ideal: α = FR/I. Real: axle friction torque TAU_AXLE opposes. Runs until a length SC of cord has come off. */
export function wheel(p,mode='ideal'){const I=inertia(p),tf=mode==='real'?TAU_AXLE:0,tau=p.Fp*p.R,al=Math.max(tau-tf,0)/I,thEnd=p.SC/p.R,T=al>0?Math.sqrt(2*thEnd/al):0;
  return{I,tau,tf,al,thEnd,T,W:p.Fp*p.SC,K:.5*I*(al*T)**2,heat:tf*thEnd,wEnd:al*T}}
export function wheelAt(p,t,mode='ideal'){const r=wheel(p,mode),tt=Math.min(t,r.T),w=r.al*tt,th=.5*r.al*tt*tt;
  return{t:tt,w,th,s:th*p.R,v:w*p.R,K:.5*r.I*w*w,W:p.Fp*th*p.R,heat:r.tf*th}}

// ---------- 5. turning stool: arms pulled in from ro to ri between t = 2 s and 3 s ----------
export const PULL0=2,PULL1=3,STOOL_T=8;
export const armR=(p,t)=>t<=PULL0?p.ro:t>=PULL1?p.ri:p.ro+(p.ri-p.ro)*(1-Math.cos(Math.PI*(t-PULL0)))/2;
export const stoolI=(p,r)=>p.Ib+2*p.md*r*r;
/** L = Iω is conserved with no external torque. Real: bearing friction torque TAU_STOOL reduces L steadily until it stops. */
export function stoolPath(p,mode='ideal',dt=1e-3){const out=[];let L=stoolI(p,p.ro)*p.ws,ang=0;
  for(let i=0;i<=Math.round(STOOL_T/dt);i++){const t=i*dt,r=armR(p,t),I=stoolI(p,r),w=L/I;if(i%10===0)out.push({t,r,I,w,L,ang,K:.5*I*w*w});
    ang+=w*dt;if(mode==='real')L=Math.max(L-TAU_STOOL*dt,0)}
  return out}
export function at(path,t){if(t<=path[0].t)return{...path[0]};if(t>=path.at(-1).t)return{...path.at(-1)};let lo=0,hi=path.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(path[m].t<=t)lo=m;else hi=m}const a=path[lo],b=path[hi],u=(t-a.t)/(b.t-a.t),o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*u;return o}

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){st=st||{};const real=mode==='real';
  if(p.sys==='toss'){const q=st.x!==undefined?st:toss(p,0),d1=cmFrom1(p);
    return{xc:q.x,yc:q.y,d1,vy:q.vy,note:`The centre of mass sits ${f2(d1)} m from the ${p.m1} kg ball, nearer the heavier one. It follows a parabola as if all ${p.m1+p.m2} kg were there; only gravity acts, so the spin cannot change that path.`}}
  if(p.sys==='wrench'){const r=wrench(p);
    return{tau:r.tau,perp:r.perp,arm:r.arm,note:r.turns?`τ = rF sin θ = ${f1(r.tau)} N m beats the ${p.TS} N m holding the nut: it turns.`:`τ = ${f1(r.tau)} N m is less than the ${p.TS} N m holding the nut. At this angle you would need F = ${p.th>0?f1(r.need)+' N':'∞'}.`}}
  if(p.sys==='seesaw'){const r=seesaw(p);
    return{t1:r.t1,t2:r.t2,tn:r.net,note:r.balanced?`Balanced: ${p.s1} × ${p.d1} = ${p.s2} × ${p.d2} kg m. The anticlockwise and clockwise moments are equal.`:`Net moment ${f1(Math.abs(r.net))} N m ${r.net>0?'clockwise: the right side goes down':'anticlockwise: the left side goes down'}.`}}
  if(p.sys==='wheel'){const r=wheel(p,mode),q=st.w!==undefined?st:wheelAt(p,0,mode);
    return{I:r.I,al:r.al,w:q.w,s:q.s,Wp:q.W,Kw:q.K,hw:q.heat,note:`I = ${p.shape==='ring'?'MR²':'½MR²'} = ${f2(r.I)} kg m². α = ${real?'(FR − τ_friction)/I':'FR/I'} = ${f2(r.al)} rad/s². `+(real?'Work by the pull = K + heat.':'All the work done by the pull becomes rotational KE, ½Iω².')}}
  const q=st.I!==undefined?st:{I:stoolI(p,p.ro),w:p.ws,L:stoolI(p,p.ro)*p.ws,K:.5*stoolI(p,p.ro)*p.ws**2};
  return{Is:q.I,ws:q.w,rpm:q.w*60/(2*Math.PI),Ls:q.L,Ks:q.K,note:real?'Bearing friction is an external torque, so L falls steadily and the stool stops.':`No external torque: L = Iω stays ${f2(stoolI(p,p.ro)*p.ws)} kg m²/s. Pulling the dumbbells in cuts I, so ω rises. K rises too: the arms do work pulling inwards.`}}

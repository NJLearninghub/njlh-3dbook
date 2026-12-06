// Motion in a straight line: a car on a road, a ball thrown up or dropped, and two trains (relative velocity).
// Pure functions, no three.js. SI units inside. +x is forward along the road (north for the trains); +y is up.
export const supportsReal=true;
export const realNote='driver reaction time (0.7 s) before braking + air drag on falling balls';
export const defaults={sys:'car',u:10,a:0,h:45,uy:0,g:9.8,vA:15,vB:-25,frame:'ground',obj:'ball',board:'xt',dots:true,graph:false,slow:false};
export const ROAD=100;          // the road is 100 m long
export const TR=0.7;            // typical driver reaction time (s), illustrative
export const XB0=150;           // train B starts 150 m ahead of train A
export const TREL=8;            // the train scene runs for 8 s
/** Quadratic-drag constant K = ½ρC_dA/m (1/m), with ρ = 1.2 kg/m³ and C_d = 0.47 (sphere). */
const Kof=(m,r)=>.5*1.2*.47*Math.PI*r*r/m;
export const OBJ={ball:{name:'cricket ball',K:Kof(.16,.036)},tt:{name:'ping-pong ball',K:Kof(.0027,.02)}};
export const terminal=(p)=>Math.sqrt(p.g/OBJ[p.obj].K);

// ---------- car (constant acceleration; brakes stop the car, they never reverse it) ----------
const tReact=(p,mode)=>mode==='real'&&p.a<0&&p.u>0?TR:0;
/** State at time t: {x, v, a} with x = ut + ½at², v = u + at (after the reaction delay in real mode). */
export function car(p,t,mode='ideal'){const u=p.u,a=p.a,tr=tReact(p,mode);
  if(t<tr)return{x:u*t,v:u,a:0};
  const s=t-tr,x0=u*tr;
  if(a<0){if(u<=0)return{x:x0,v:0,a:0};const ts=u/-a;if(s>=ts)return{x:x0+u*ts+.5*a*ts*ts,v:0,a:0};return{x:x0+u*s+.5*a*s*s,v:u+a*s,a}}
  return{x:x0+u*s+.5*a*s*s,v:u+a*s,a}}
/** Stopping distance d = u²/(2|a|), plus the distance covered during the reaction time in real mode. */
export const stopDist=(p,mode='ideal')=>p.a<0?p.u*p.u/(2*-p.a)+tReact(p,mode)*p.u:null;
/** When the car's run ends: it stops (braking) or reaches the end of the road. Capped at 20 s. */
export function carEnd(p,mode='ideal'){const u=p.u,a=p.a;
  if(a<0)return u>0?Math.min(tReact(p,mode)+u/-a,20):3;
  if(a===0)return u>0?Math.min(ROAD/u,20):3;
  return Math.min((-u+Math.sqrt(u*u+2*a*ROAD))/a,20)}

// ---------- vertical motion (ball thrown up with uy from height h; uy < 0 means thrown down) ----------
/** Textbook results: highest point, time to reach the ground, speed on impact. */
export function fallIdeal(p){const g=p.g,u=p.uy,h=p.h,T=(u+Math.sqrt(u*u+2*g*h))/g;
  return{T,Hmax:h+(u>0?u*u/(2*g):0),tTop:u>0?u/g:0,vImp:Math.sqrt(u*u+2*g*h)}}
/** Sampled path [{t,y,v,a}]. Ideal: y = h + u t − ½gt². Real: dv/dt = −g − K|v|v (RK4, 1 ms). */
export function fallPath(p,mode='ideal'){const g=p.g,out=[];
  if(mode!=='real'){const {T}=fallIdeal(p),N=240;for(let i=0;i<=N;i++){const t=T*i/N;out.push({t,y:Math.max(p.h+p.uy*t-.5*g*t*t,0),v:p.uy-g*t,a:-g})}return out}
  const K=OBJ[p.obj].K,f=v=>-g-K*Math.abs(v)*v,dt=.001;let y=p.h,v=p.uy,t=0;out.push({t,y,v,a:f(v)});if(y<=0&&v<=0)return out;
  for(let i=1;i<200000;i++){const k1=f(v),k2=f(v+dt/2*k1),k3=f(v+dt/2*k2),k4=f(v+dt*k3),nv=v+dt/6*(k1+2*k2+2*k3+k4),ny=y+dt/6*(v+2*(v+dt/2*k1)+2*(v+dt/2*k2)+(v+dt*k3));
    if(ny<0){const fr=y/(y-ny);out.push({t:t+dt*fr,y:0,v:v+(nv-v)*fr,a:f(v)});break}y=ny;v=nv;t+=dt;if(i%5===0)out.push({t,y,v,a:f(v)})}
  return out}
export function fallSummary(path){let H=0;for(const q of path)H=Math.max(H,q.y);const L=path[path.length-1];return{T:L.t,Hmax:H,vImp:Math.abs(L.v)}}
/** Linear interpolation of a sampled path at time t. */
export function at(path,t){if(t<=path[0].t)return path[0];const L=path[path.length-1];if(t>=L.t)return L;let lo=0,hi=path.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;(path[m].t<t?lo=m:hi=m)}const A=path[lo],B=path[hi],f=(t-A.t)/(B.t-A.t),o={};for(const k in A)o[k]=A[k]+(B[k]-A[k])*f;return o}
/** Distance fallen from rest in the n-th second (Galileo's odd numbers): (g/2)(2n − 1). */
export const nthSecond=(g,n)=>g/2*(2*n-1);

// ---------- two trains: relative velocity ----------
export function trains(p,t){return{xA:p.vA*t,xB:XB0+p.vB*t}}
export const vRel=p=>({BA:p.vB-p.vA,AB:p.vA-p.vB});
/** Time at which the trains are level (null if the gap never closes). */
export const tMeet=p=>{const c=p.vA-p.vB;return c>0?XB0/c:null};

// ---------- readouts ----------
const kmh=v=>(v*3.6).toFixed(0);
export function readouts(p,mode,st){
  if(p.sys==='fall'){const I=fallIdeal(p);
    if(mode==='real'){const s=fallSummary(fallPath(p,'real')),vt=terminal(p);
      return{T:s.T,Hmax:s.Hmax,vImp:s.vImp,vt,dT:I.T>0?(s.T/I.T-1)*100:0,
        note:`Real ${OBJ[p.obj].name}: lands after ${s.T.toFixed(2)} s at ${s.vImp.toFixed(1)} m/s (no air: ${I.T.toFixed(2)} s at ${I.vImp.toFixed(1)} m/s). Terminal speed √(g/K) = ${vt.toFixed(1)} m/s.`}}
    const note=p.uy>0?`Top: v = 0 at t = u/g = ${I.tTop.toFixed(2)} s, ${(I.Hmax-p.h).toFixed(1)} m above the start, but a = −g = −${p.g} m/s² even there.`
      :p.uy===0?`Dropped from rest: in each second it falls (g/2)(2n − 1) = ${nthSecond(p.g,1).toFixed(1)}, ${nthSecond(p.g,2).toFixed(1)}, ${nthSecond(p.g,3).toFixed(1)} m… in the ratio 1 : 3 : 5.`
      :`Thrown down at ${-p.uy} m/s: lands after ${I.T.toFixed(2)} s.`;
    return{T:I.T,Hmax:I.Hmax,vImp:I.vImp,vt:null,dT:null,note}}
  if(p.sys==='rel'){const r=vRel(p),tm=tMeet(p);
    const note=p.frame==='A'?`Seen from train A, train B moves at v_B − v_A = ${r.BA} m/s (${kmh(Math.abs(r.BA))} km/h ${r.BA<0?'south':'north'}), and the ground moves at ${-p.vA} m/s.`
      :`Seen from the ground: A at ${p.vA} m/s, B at ${p.vB} m/s (+ is north). ${tm?`They are level after 150 m ÷ ${p.vA-p.vB} m/s = ${tm.toFixed(2)} s.`:'B never catches up with A.'}`;
    return{vBA:r.BA,vAB:r.AB,tm,note}}
  const x=st?.x??0,v=st?.v??p.u,ds=stopDist(p,mode);
  let note=p.a===0?`Constant velocity: x = ut, so equal distances in equal times (dots are 1 s apart).`
    :p.a>0?`x = ut + ½at² and v = u + at. The v–t line has slope a = ${p.a} m/s²; the area under it is the distance.`
    :`Stopping distance u²/(2|a|) = ${p.u}²/(2 × ${-p.a}) = ${(p.u*p.u/(2*-p.a)).toFixed(1)} m.`;
  if(mode==='real'&&p.a<0&&p.u>0)note+=` With a ${TR} s reaction time the car first rolls ${(TR*p.u).toFixed(1)} m: total ${ds.toFixed(1)} m.`;
  return{x,v,acc:st?.a??p.a,ds,note}}

// Simple harmonic motion: spring–block and simple pendulum. Pure functions, no three.js. SI inside.
// Sliders: m (kg), k (N/m), A (cm), phi (degrees), L (m), th0 (degrees), g (m/s²).
export const supportsReal=true;
export const realNote='exact pendulum for big swings + light air drag on the block';
export const defaults={sys:'spring',m:1,k:50,A:10,phi:0,L:1,th0:10,g:9.8,circle:false,graph:'off',slow:false};
/** Drag coefficient for the "real" block, b in F = −bv (kg/s). Illustrative: halves the amplitude in about 7 s for m = 1 kg. */
export const B=0.2;
const rad=d=>d*Math.PI/180;

// ---------- spring–block (NCERT XI Ch 13 §13.3–13.7) ----------
export const omega=p=>Math.sqrt(p.k/p.m);                 // ω = √(k/m)
export const period=p=>2*Math.PI*Math.sqrt(p.m/p.k);      // T = 2π√(m/k)
/** Damping rate γ = b/2m and damped angular frequency ω_d = √(ω² − γ²) (always under-damped for the slider ranges). */
export const gamma=p=>B/(2*p.m);
export const omegaD=p=>Math.sqrt(Math.max(omega(p)**2-gamma(p)**2,0));
/** State at time t. Ideal: x = A cos(ωt+φ). Real: x = A e^(−γt) cos(ω_d t+φ). Returns SI values plus the phasor (angle, radius) for the reference circle. */
export function spring(p,t,mode='ideal'){const A=p.A/100,ph=rad(p.phi),w=omega(p),k=p.k,m=p.m;
  let x,v,a,ang,R;
  if(mode!=='real'){ang=w*t+ph;R=A;x=A*Math.cos(ang);v=-A*w*Math.sin(ang);a=-w*w*x}
  else{const g=gamma(p),wd=omegaD(p),e=Math.exp(-g*t);ang=wd*t+ph;R=A*e;x=R*Math.cos(ang);v=R*(-g*Math.cos(ang)-wd*Math.sin(ang));a=-(k/m)*x-(B/m)*v}
  const K=.5*m*v*v,U=.5*k*x*x;return{x,v,a,F:-k*x,K,U,E:K+U,ang,R}}
/** Speed at displacement x (ideal): v = ω√(A² − x²). */
export const speedAt=(p,xm)=>omega(p)*Math.sqrt(Math.max((p.A/100)**2-xm*xm,0));

// ---------- simple pendulum (§13.8) ----------
export const omega0=p=>Math.sqrt(p.g/p.L);
export const periodSmall=p=>2*Math.PI*Math.sqrt(p.L/p.g);  // T₀ = 2π√(L/g)
/** Arithmetic–geometric mean. */
export function agm(a,b){for(let i=0;i<40&&Math.abs(a-b)>1e-15;i++){[a,b]=[(a+b)/2,Math.sqrt(a*b)]}return a}
/** Exact period for amplitude θ₀: T = T₀ / AGM(1, cos(θ₀/2))  (same as T₀·(2/π)·K(sin θ₀/2)). */
export const periodExact=p=>periodSmall(p)/agm(1,Math.cos(rad(p.th0)/2));
/** θ'' = −(g/L) sin θ, one RK4 step. s = {th, w} in rad, rad/s. */
export function rk4(s,p,h){const c=p.g/p.L,f=(th,w)=>[w,-c*Math.sin(th)];
  const [a1,b1]=f(s.th,s.w),[a2,b2]=f(s.th+h/2*a1,s.w+h/2*b1),[a3,b3]=f(s.th+h/2*a2,s.w+h/2*b2),[a4,b4]=f(s.th+h*a3,s.w+h*b3);
  return{th:s.th+h/6*(a1+2*a2+2*a3+a4),w:s.w+h/6*(b1+2*b2+2*b3+b4)}}
/** Small-angle (ideal) pendulum: θ = θ₀ cos(ω₀t). */
export function pendIdeal(p,t){const w0=omega0(p),th0=rad(p.th0);return{th:th0*Math.cos(w0*t),w:-th0*w0*Math.sin(w0*t)}}
/** Energies, tangential speed and acceleration for a pendulum state. Ideal uses the linear model U = ½mgLθ² (exactly conserved there). */
export function pendInfo(p,s,mode='ideal'){const m=p.m,L=p.L,g=p.g,v=L*s.w,K=.5*m*v*v,U=mode==='real'?m*g*L*(1-Math.cos(s.th)):.5*m*g*L*s.th*s.th;
  const at=mode==='real'?-g*Math.sin(s.th):-g*s.th;return{th:s.th,v,at,K,U,E:K+U}}
/** Period measured from the RK4 integration (zero crossings). Used by checks.js. */
export function measuredPeriod(p,h=1/2000){let s={th:rad(p.th0),w:0},t=0,cross=[];
  for(let i=0;i<2e6&&cross.length<3;i++){const n=rk4(s,p,h);if(s.th>0&&n.th<=0||s.th<0&&n.th>=0){const f=s.th/(s.th-n.th);cross.push(t+h*f)}s=n;t+=h}
  return cross.length===3?cross[2]-cross[0]:NaN}

// ---------- readouts ----------
const f3=v=>Math.abs(v)>=100?v.toFixed(0):Math.abs(v)>=10?v.toFixed(1):Math.abs(v)>=1?v.toFixed(2):v.toPrecision(2);
export function readouts(p,mode,st){
  if(p.sys==='pendulum'){const T0=periodSmall(p),T=periodExact(p),dT=(T/T0-1)*100,th0=rad(p.th0);
    const vmax=mode==='real'?Math.sqrt(2*p.g*p.L*(1-Math.cos(th0))):p.L*th0*omega0(p);
    const note=mode==='real'?`Real swing (θ₀ = ${p.th0}°): T = ${T.toFixed(3)} s, ${dT.toFixed(2)}% longer than 2π√(L/g) = ${T0.toFixed(3)} s. The grey bob follows the small-angle formula.`
      :`Small-angle model: T = 2π√(L/g) = 2π√(${p.L.toFixed(2)}/${p.g.toFixed(1)}) = ${T0.toFixed(3)} s. It does not depend on the bob's mass.`;
    return{T0,T:mode==='real'?T:T0,dT:mode==='real'?dT:null,w0:omega0(p),vmax,th:st?.th!=null?st.th*180/Math.PI:p.th0,note}}
  const w=omega(p),T=period(p),A=p.A/100,E=.5*p.k*A*A;
  let note=`ω = √(k/m) = √(${p.k}/${p.m}) = ${f3(w)} rad/s · K = U at x = ±A/√2 = ±${(p.A/Math.SQRT2).toFixed(2)} cm.`;
  if(p.graph==='energy'&&st&&st.x!=null)note=`Now: K = ${st.K.toFixed(3)} J + U = ${st.U.toFixed(3)} J = ${(st.K+st.U).toFixed(3)} J (½kA² = ${E.toFixed(3)} J).`;
  if(mode==='real')note+=` With drag (b = ${B} kg/s) the amplitude falls as e^(−γt), γ = b/2m = ${gamma(p).toFixed(3)} s⁻¹.`;
  return{w,T,f:1/T,vmax:A*w,amax:A*w*w,E,note}}

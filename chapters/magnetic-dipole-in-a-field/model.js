// Model: a magnetic dipole (bar magnet, compass needle or solenoid) in a uniform field B.
//   Torque  τ = m × B, size m B sin θ, turning m towards B (θ = angle between m and B). Net force zero in a uniform field.
//   Energy  U = −m·B = −m B cos θ: least (−mB, stable) at θ = 0, greatest (+mB, unstable) at θ = 180°.
//   Work by an external torque to turn it from θ1 to θ2 slowly: W = U(θ2) − U(θ1) = mB (cos θ1 − cos θ2).
//   Solenoid: m = N I A.
//   Small swings about θ = 0: I d²θ/dt² = −mB θ, so T = 2π √(I/(mB))  (the derivation is not in the rationalised NCERT text).
//   The electric dipole in a uniform E field obeys the same laws with p and E in place of m and B.
export const supportsReal=false;
export const defaults={mode:'magnet',m:.4,B:.08,th:30,N:2000,I:4,A:1.6,J:7.5,pE:4,E:5};
export const MODES=['magnet','solenoid','electric'];
const rad=d=>d*Math.PI/180;
export const mom=p=>p.mode==='solenoid'?p.N*p.I*p.A*1e-4:p.mode==='electric'?p.pE*1e-9:p.m;
export const fld=p=>p.mode==='electric'?p.E*1e4:p.B;
export const torque=(m,B,th)=>m*B*Math.sin(rad(th));
export const energy=(m,B,th)=>-m*B*Math.cos(rad(th));
export const work=(m,B,th1,th2)=>energy(m,B,th2)-energy(m,B,th1);
export const period=(J,m,B)=>2*Math.PI*Math.sqrt(J/(m*B));         // J in kg m²
export const fieldFromPeriod=(J,m,T)=>4*Math.PI**2*J/(m*T*T);
/** one step of the swing (θ in rad, ω in rad/s), J in kg m²: I θ'' = −mB sin θ, with light damping k (1/s); Runge–Kutta 4 */
export function swing(s,J,m,B,dt,k=.05){const n=4,h=dt/n,a=(th,w)=>-m*B/J*Math.sin(th)-k*w;
  for(let i=0;i<n;i++){const t=s.th,w=s.w,k1t=w,k1w=a(t,w),k2t=w+h/2*k1w,k2w=a(t+h/2*k1t,w+h/2*k1w),k3t=w+h/2*k2w,k3w=a(t+h/2*k2t,w+h/2*k2w),k4t=w+h*k3w,k4w=a(t+h*k3t,w+h*k3w);
    s.th+=h/6*(k1t+2*k2t+2*k3t+k4t);s.w+=h/6*(k1w+2*k2w+2*k3w+k4w)}return s}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p,mode,state){const m=mom(p),el=p.mode==='electric',u=el?['C m','N/C']:['A m²','T'];
  const B=fld(p),o={mom:fmt(m)+' '+u[0],tau:fmt(torque(m,B,p.th))+' N m',U:fmt(energy(m,B,p.th))+' J',W:fmt(work(m,B,0,p.th))+' J',F:'0 N',T:el?'–':fmt(period(p.J*1e-6,Math.abs(m),B))+' s',Tm:state?.Tm?fmt(state.Tm)+' s':'–'};
  const t=((p.th+(m<0?180:0))%360+360)%360;
  o.note=t<.5||t>359.5?(el?'p is along E':'m is along B')+': no torque, least energy. Stable.':Math.abs(t-180)<.5?(el?'p is opposite to E':'m is opposite to B')+': no torque, but the energy is greatest. The slightest push turns it round: unstable.':`The torque turns ${el?'p towards E':'m towards B'}. The net force is zero: the field is uniform.`;
  return o}

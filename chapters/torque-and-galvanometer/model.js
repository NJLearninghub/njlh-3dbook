// Model: magnetic forces on currents.
//   wire:   a straight wire of length L across a field B feels F = I L B (F = I L × B). It floats when I L B = m g.
//   loop:   a rectangular coil (N turns, sides a along the turning axis and b across it) in a uniform field B (+x), turned by θ about
//           the vertical axis. θ is the angle between its magnetic moment m = N I a b (normal to the coil) and B.
//           The sides along the axis feel N I a B, a couple; the other two feel equal and opposite forces along the axis. Net force 0.
//           Torque τ = m × B, size N I A B sin θ, turning m towards B. Energy U = −m B cos θ.
//   galvo:  moving coil galvanometer. The radial field keeps the coil's plane along B, so the torque N I A B is the same at every angle.
//           A spring gives k φ. At rest φ = (N A B/k) I. Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(k R).
export const supportsReal=false;
export const g=9.8;
export const defaults={mode:'loop',m:200,L:1.5,Iw:2,Bw:.3,N:20,a:10,b:10,I:12,B:.8,th:30,gN:30,gA:36,gB:.25,k:2.7,Rg:10,gI:.5};
export const MODES=['wire','loop','galvo'];
export const METERS={M1:{gN:30,gA:36,gB:.25,Rg:10},M2:{gN:42,gA:18,gB:.5,Rg:14}};   // NCERT exercise; A in cm², spring constants equal
const rad=d=>d*Math.PI/180,cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
export const torque=(N,I,A,B,th)=>N*I*A*B*Math.sin(rad(th));
export function wireF(p){const F=p.Iw*p.L*p.Bw,W=p.m/1000*g;return{F,W,net:F-W,Bfloat:W/(p.Iw*p.L)}}
/** the coil's four sides in world coordinates (m): each with its middle point r, its current element dl (length × direction) and force F = N I dl × B */
export function sides(p){const t=rad(p.th),c=Math.cos(t),s=Math.sin(t),h=p.a/200,w=p.b/200,B=[p.B,0,0];
  const rot=v=>[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c];        // rotation by θ about +y
  const corners=[[0,-h,w],[0,-h,-w],[0,h,-w],[0,h,w]].map(rot);
  return corners.map((A,i)=>{const Bc=corners[(i+1)%4],dl=[Bc[0]-A[0],Bc[1]-A[1],Bc[2]-A[2]],r=[(A[0]+Bc[0])/2,(A[1]+Bc[1])/2,(A[2]+Bc[2])/2],f=cr(dl,B).map(v=>v*p.N*p.I);return{r,dl,F:f,A,B:Bc}})}
export function coil(p){const S=sides(p),net=[0,0,0],tau=[0,0,0];for(const s of S){const t=cr(s.r,s.F);for(let i=0;i<3;i++){net[i]+=s.F[i];tau[i]+=t[i]}}
  const A=p.a*p.b/1e4,m=p.N*p.I*A;return{S,net,tau,A,m,tauMag:torque(p.N,p.I,A,p.B,p.th),U:-m*p.B*Math.cos(rad(p.th)),Fside:p.N*p.I*(p.a/100)*p.B}}
export function galvo(p){const NAB=p.gN*p.gA/1e4*p.gB,k=p.k*1e-5,phi=NAB*p.gI*1e-3/k;return{NAB,tau:NAB*p.gI*1e-3,phi,phiDeg:phi*180/Math.PI,Is:NAB/k,Vs:NAB/(k*p.Rg)}}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p){const o={F:null,W:null,Bfloat:null,Fside:null,tau:null,mom:null,U:null,net:null,phi:null,Is:null,Vs:null};
  if(p.mode==='wire'){const w=wireF(p);Object.assign(o,{F:fmt(w.F)+' N',W:fmt(w.W)+' N',Bfloat:fmt(w.Bfloat)+' T'});
    o.note=Math.abs(w.net)<.01*w.W?'I L B = m g: the wire floats.':w.net>0?'The magnetic force is bigger than the weight: the wire lifts.':'The weight wins: the wire rests on its supports.'}
  else if(p.mode==='loop'){const c=coil(p);Object.assign(o,{Fside:fmt(c.Fside)+' N',tau:fmt(c.tauMag)+' N m',mom:fmt(c.m)+' A m²',U:fmt(c.U)+' J',net:fmt(Math.hypot(...c.net))+' N'});
    o.note=p.th%180===0?(p.th%360===0?'m is along B: no torque, and this is the stable position (lowest energy).':'m is opposite to B: no torque, but the slightest push turns it round (unstable).'):`The two side forces make a couple: τ = NIAB sin θ.`}
  else{const q=galvo(p);Object.assign(o,{tau:fmt(q.tau)+' N m',phi:fmt(q.phiDeg)+'°',Is:fmt(q.Is*1e-3*180/Math.PI)+' °/mA',Vs:fmt(q.Vs*1e-3*180/Math.PI)+' °/mV'});
    o.note=Math.abs(q.phiDeg)>60?'Off the scale: the pointer stops at the end.':'The radial field keeps the torque NIAB the same at every angle, so the deflection is proportional to I.'}
  return o}

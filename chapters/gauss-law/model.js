// Model: electric flux and Gauss's law. Lengths in the panel are in cm, charges in μC; everything here is computed in SI.
// Five parts:
//  'uniform'  a flat square or a closed cube in a uniform field E: Φ = Σ E·n A  (a closed surface with no charge inside gets 0)
//  'point'    a point charge and a closed sphere or cube around (or beside) it. The sphere's flux is found by adding E·dA
//             over a fine grid (not by assuming Gauss's law); the cube's six face fluxes come from exact solid angles.
//  'line'     an infinitely long line charge λ with a coaxial cylinder: E = λ/(2π ε0 r), flux through the curved side λl/ε0
//  'sheet'    an infinite sheet σ with a pillbox: E = σ/(2ε0) on each side; two opposite sheets: σ/ε0 between, 0 outside
//  'shell'    a thin spherical shell of charge Q and a Gaussian sphere of radius r: E = 0 inside, kQ/r² outside
export const supportsReal=false;
export const EPS0=8.854e-12,k=1/(4*Math.PI*EPS0);
export const defaults={part:'uniform',shape:'square',E0:3,L:10,th:0,q:2,R:10,a:9,cx:0,cy:0,lam:1,rc:5,lc:20,sig:1,ps:10,pair:false,Q:3,Rs:15,rg:10,labels:true};
const rad=d=>d*Math.PI/180;
// ---------- uniform field ----------
/** the field along +x, in N/C */
export const Eu=p=>p.E0*1e3;
/** six outward normals of a cube turned by θ about the vertical (y) axis; for a flat square only the first (+x when θ = 0) */
export function normals(th){const c=Math.cos(rad(th)),s=Math.sin(rad(th));return[[c,0,-s],[-c,0,s],[s,0,c],[-s,0,-c],[0,1,0],[0,-1,0]]}
export const FACE=['front (+x)','back (−x)','side','side','top','bottom'];
/** flux through each face (N m²/C): E·n A */
export function uniformFaces(p){const A=(p.L/100)**2,E=Eu(p);return normals(p.th).map(n=>E*n[0]*A)}
export function uniformFlux(p){const f=uniformFaces(p);return p.shape==='cube'?f.reduce((a,b)=>a+b,0):f[0]}
// ---------- point charge ----------
const qSI=p=>p.q*1e-6;
/** charge position in metres (it moves in the horizontal x–z plane of the scene; cy is the depth coordinate) */
const cpos=p=>[p.cx/100,0,p.cy/100];
export function inside(p){const [x,,z]=cpos(p);if(p.shape==='sphere')return Math.hypot(x,z)<p.R/100;const h=p.a/200;return Math.abs(x)<h&&Math.abs(z)<h}
/** flux of a point charge through a sphere of radius R centred at the origin, by summing E·dA over a θ–φ grid */
export function sphereFluxNumeric(q,c,R,nt=120,np=240){let s=0;const dt=Math.PI/nt,dp=2*Math.PI/np;
  for(let i=0;i<nt;i++){const t=(i+.5)*dt,st=Math.sin(t),ct=Math.cos(t);
    for(let j=0;j<np;j++){const f=(j+.5)*dp,n=[st*Math.cos(f),ct,st*Math.sin(f)],dx=R*n[0]-c[0],dy=R*n[1]-c[1],dz=R*n[2]-c[2],r2=dx*dx+dy*dy+dz*dz;
      s+=(dx*n[0]+dy*n[1]+dz*n[2])/(r2*Math.sqrt(r2))*st}}
  return k*q*s*R*R*dt*dp}
/** solid angle of the rectangle u∈[u1,u2], v∈[v1,v2] seen from a point at signed height h above its plane (exact) */
export function rectSolidAngle(u1,u2,v1,v2,h){if(Math.abs(h)<1e-12)return 0;const F=(u,v)=>Math.atan(u*v/(h*Math.sqrt(u*u+v*v+h*h)));
  return F(u2,v2)-F(u1,v2)-F(u2,v1)+F(u1,v1)}
/** outward flux of a point charge q at c through each face of an axis-aligned cube of side a centred at the origin: order +x, −x, +z, −z, +y, −y */
export function cubeFaces(q,c,a){const h=a/2,[x,y,z]=c,K=q/(4*Math.PI*EPS0);
  return[K*rectSolidAngle(-h-y,h-y,-h-z,h-z,h-x),K*rectSolidAngle(-h-y,h-y,-h-z,h-z,h+x),
         K*rectSolidAngle(-h-x,h-x,-h-y,h-y,h-z),K*rectSolidAngle(-h-x,h-x,-h-y,h-y,h+z),
         K*rectSolidAngle(-h-x,h-x,-h-z,h-z,h-y),K*rectSolidAngle(-h-x,h-x,-h-z,h-z,h+y)]}
let memo={key:'',v:0};   // the sphere sum is ~29k terms; the panel asks 8 times a second, so remember the last answer
export function pointFlux(p){const c=cpos(p);if(p.shape==='sphere'){const key=[p.q,p.cx,p.cy,p.R].join();if(memo.key!==key)memo={key,v:sphereFluxNumeric(qSI(p),c,p.R/100)};return memo.v}
  const f=cubeFaces(qSI(p),c,p.a/100);return p.shape==='face'?f[4]:f.reduce((s,v)=>s+v,0)}
// ---------- line, sheet, shell ----------
export const lineE=(lam,r)=>lam/(2*Math.PI*EPS0*r);                         // N/C
export const sheetE=(sig,pair,where='out')=>pair?(where==='between'?sig/EPS0:0):sig/(2*EPS0);
export const shellE=(Q,Rs,r)=>r<Rs?0:k*Q/(r*r);
export const shellQ=(sig,R)=>sig*4*Math.PI*R*R;
// ---------- formatting and readouts ----------
const e3=v=>{const a=Math.abs(v);return a<1e-300?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')):v.toFixed(a>=100?0:2)};
export const fmt=e3;
export function readouts(p){
  if(p.part==='uniform'){const F=uniformFlux(p);return{flux:F,qenc:0,E:Eu(p),
    note:p.shape==='cube'?`Field lines go in through some faces and out through others. In = out, so the net flux through the closed cube is ${e3(Math.abs(F)<1e-9?0:F)} N m²/C: no charge inside.`
      :`Φ = E A cos θ = ${e3(Eu(p))} × ${e3((p.L/100)**2)} × cos ${p.th}° = ${e3(F)} N m²/C.`}}
  if(p.part==='point'){const F=pointFlux(p),ins=p.shape==='face'?true:inside(p),G=ins&&p.shape!=='face'?qSI(p)/EPS0:0;
    return{flux:F,qenc:ins&&p.shape!=='face'?p.q:0,qe0:p.shape==='face'?qSI(p)/EPS0/6:G,
      note:p.shape==='face'?`Flux through this one face = ${e3(F)} N m²/C, which is (1/6) q/ε0 = ${e3(qSI(p)/EPS0/6)}: the face is one side of a cube around the charge.`
        :ins?`The charge is inside: Φ = ${e3(F)} N m²/C, the same as q/ε0 = ${e3(G)}, wherever it sits and whatever the size or shape.`
        :`The charge is outside: lines go in and come out again, so Φ = ${e3(Math.abs(F)<1e-3*Math.abs(qSI(p)/EPS0)?0:F)} N m²/C.`}}
  if(p.part==='line'){const lam=p.lam*1e-6,r=p.rc/100,l=p.lc/100,E=lineE(lam,r),F=E*2*Math.PI*r*l;
    return{E,flux:F,qenc:lam*l*1e6,qe0:lam*l/EPS0,note:`E = λ/(2π ε0 r) = ${e3(E)} N/C. Flux through the curved side = E (2π r l) = ${e3(F)} = λl/ε0; through the flat ends it is zero.`}}
  if(p.part==='sheet'){const s=p.sig*1e-6,A=(p.ps/100)**2,E=p.pair?sheetE(s,true,'between'):sheetE(s,false);
    return{E,flux:p.pair?E*A:2*E*A,qenc:s*A*1e6,qe0:s*A/EPS0,Eout:p.pair?0:E,
      note:p.pair?`Between the sheets E = σ/ε0 = ${e3(E)} N/C; outside the two fields cancel (0). Only the inner end of the pillbox has flux: E A = σA/ε0.`
        :`E = σ/(2ε0) = ${e3(E)} N/C on both sides, the same at any distance. Flux = 2EA = σA/ε0 = ${e3(2*E*A)} N m²/C.`}}
  const Q=p.Q*1e-6,r=p.rg/100,Rs=p.Rs/100,E=shellE(Q,Rs,r),qin=r<Rs?0:Q;
  return{E,flux:qin/EPS0,qenc:qin*1e6,qe0:qin/EPS0,
    note:r<Rs?'The Gaussian sphere is inside the shell: it encloses no charge, so the flux is zero and, by symmetry, E = 0 everywhere inside.'
      :`The Gaussian sphere encloses the whole shell: E (4π r²) = Q/ε0, so E = ${e3(E)} N/C, as if all the charge sat at the centre.`}}

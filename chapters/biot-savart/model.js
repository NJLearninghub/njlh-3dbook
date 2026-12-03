// Model: magnetic fields of currents from the Biot–Savart law  dB = (μ0/4π) I dl × r̂ / r².
//   wire:      long straight wire,             B = μ0 I/(2π d), circles round the wire
//   loop:      N turns of radius R, on its axis,  B = μ0 N I R²/[2(R² + x²)^{3/2}];  at the centre μ0 N I/(2R);  far away ≈ μ0 m/(2π x³), m = N I πR²
//   solenoid:  n turns per metre, length L, radius a, on its axis,
//              B = (μ0 n I/2)[(x + L/2)/√((x + L/2)² + a²) − (x − L/2)/√((x − L/2)² + a²)] → μ0 n I inside a long one, half that at an end.
//   bsLoop/bsWire add up the Biot–Savart law numerically, so the checks test the formulas against the law itself.
export const supportsReal=false;
export const MU0=4*Math.PI*1e-7;
export const SOL={L:80,a:.9};        // solenoid length and radius in cm (NCERT exercise: 80 cm long, 1.8 cm across)
export const defaults={mode:'loop',I:.4,N:100,R:8,x:0,d:20,n:2500,xs:0,lines:true};
export const MODES=['wire','loop','solenoid'];
const cm=v=>v/100;
export const Bwire=(I,d)=>MU0*I/(2*Math.PI*cm(d));
export const Bloop=(N,I,R,x)=>{const r=cm(R),z=cm(x);return MU0*N*I*r*r/(2*Math.pow(r*r+z*z,1.5))};
export const Bdip=(N,I,R,x)=>MU0*N*I*Math.PI*cm(R)**2/(2*Math.PI*Math.abs(cm(x))**3);
export const Bsol=(n,I,x,L=SOL.L,a=SOL.a)=>{const z=cm(x),h=cm(L)/2,A=cm(a);return MU0*n*I/2*((z+h)/Math.hypot(z+h,A)-(z-h)/Math.hypot(z-h,A))};
/** numerical Biot–Savart: one loop of radius R (m) in the yz plane, centred at the origin, current I (A) anticlockwise seen from +x; field at point [x,y,z] (m) */
export function bsLoop(R,I,p,n=720){const B=[0,0,0];for(let i=0;i<n;i++){const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n,m=(a+b)/2;
    const dl=[0,R*(Math.cos(b)-Math.cos(a)),R*(Math.sin(b)-Math.sin(a))],r=[p[0],p[1]-R*Math.cos(m),p[2]-R*Math.sin(m)],L=Math.hypot(...r),k=MU0*I/(4*Math.PI*L**3);
    B[0]+=k*(dl[1]*r[2]-dl[2]*r[1]);B[1]+=k*(dl[2]*r[0]-dl[0]*r[2]);B[2]+=k*(dl[0]*r[1]-dl[1]*r[0])}return B}
/** numerical Biot–Savart: straight wire along y from −h to h (m), current I up; size of B at distance d (m) from its middle */
export function bsWire(I,d,h=500,n=200000){let B=0;for(let i=0;i<n;i++){const y=-h+2*h*(i+.5)/n,dy=2*h/n,r2=d*d+y*y;B+=MU0*I/(4*Math.PI)*dy*d/Math.pow(r2,1.5)}return B}
export function field(p){if(p.mode==='wire')return Bwire(p.I,p.d);if(p.mode==='solenoid')return Bsol(p.n,p.I,p.xs);return Bloop(p.N,p.I,p.R,p.x)}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-15?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p){const B=field(p),o={B:fmt(B)+' T',B0:null,ratio:null,m:null,dip:null,inside:null};
  if(p.mode==='loop'){const B0=Bloop(p.N,p.I,p.R,0);Object.assign(o,{B0:fmt(B0)+' T',ratio:fmt(B/B0),m:fmt(p.N*p.I*Math.PI*cm(p.R)**2)+' A m²',dip:p.x===0?'–':fmt(Bdip(p.N,p.I,p.R,p.x))+' T'});
    o.note=p.x===0?`At the centre every element of the loop adds its field the same way: B = μ₀NI/2R.`:Math.abs(p.x)>=3*p.R?`Far along the axis the loop acts like a bar magnet (a dipole): B ≈ μ₀m/2πx³.`:`On the axis the field falls off: at x = R it is 0.35 of the centre value.`}
  else if(p.mode==='solenoid'){const Bi=MU0*p.n*p.I;Object.assign(o,{inside:fmt(Bi)+' T',ratio:fmt(B/Bi)});
    o.note=Math.abs(Math.abs(p.xs)-SOL.L/2)<1?'At an end of a long solenoid the field is half the value inside.':Math.abs(p.xs)<SOL.L/2?'Inside, the field is uniform and along the axis: B = μ₀nI.':'Outside, the field of a long solenoid is very weak.'}
  else o.note='The field lines are circles round the wire; curl the fingers of your right hand with the thumb along I.';
  return o}

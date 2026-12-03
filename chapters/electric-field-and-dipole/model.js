// Model: the electric field of point charges (superposition of kq r̂ / r²) and an electric dipole in a uniform field.
// Charges lie on the x axis, centred on the origin; positions in cm in the params, SI inside the functions.
// Dipole in a uniform field E0: forces +qE0 and −qE0 cancel; torque τ = pE0 sin θ turns p toward E0; U = −pE0 cos θ.
// Pure functions; checks.js tests them.
export const supportsReal=false;
export const EPS0=8.854e-12,k=1/(4*Math.PI*EPS0);
export const I=3.2e-5;          // moment of inertia used for the swinging dipole (kg m²): gives a swing of about 2.5 s at the defaults
export const DAMP=.35;          // gentle damping (1/s) so the dipole settles
export const defaults={part:'charges',cfg:'dipole',q:3,d:20,px:0,py:0,pz:0,rp:30,probe:true,lines:true,view3d:false,P0:4,E0:5,th:30,graph:true};
export const CFG={single:'one charge +q',neg:'one charge −q',dipole:'dipole +q, −q',like:'two charges +q, +q',unequal:'+2q and −q'};
/** the charges for the chosen arrangement: [{q (C), x (m)}] on the x axis */
export function charges(p){const q=p.q*1e-6,a=p.d/200;
  switch(p.cfg){case'single':return[{q,x:0}];case'neg':return[{q:-q,x:0}];case'like':return[{q,x:-a},{q,x:a}];
    case'unequal':return[{q:2*q,x:-a},{q:-q,x:a}];default:return[{q,x:-a},{q:-q,x:a}]}}
/** field at (x, y, z) in metres → [Ex, Ey, Ez] in N/C */
export function field(p,x,y,z=0,cs=charges(p)){let ex=0,ey=0,ez=0;for(const c of cs){const dx=x-c.x,r2=dx*dx+y*y+z*z,r=Math.sqrt(r2);if(r<1e-9)continue;const f=k*c.q/(r2*r);ex+=f*dx;ey+=f*y;ez+=f*z}return[ex,ey,ez]}
export const mag=v=>Math.hypot(...v);
export const dipoleMoment=(q,sep)=>q*sep;                                  // C m
export const axial=(p,r,a)=>k*2*p*r/((r*r-a*a)**2);                        // exact, on the axis at distance r from the centre (r > a)
export const equatorial=(p,r,a)=>k*p/((r*r+a*a)**1.5);                     // exact, on the perpendicular bisector
export const axialFar=(p,r)=>2*k*p/r**3, equatorialFar=(p,r)=>k*p/r**3;    // short dipole (r ≫ a)
// uniform field part (P0 in 10⁻⁹ C m, E0 in 10⁴ N/C)
export const pSI=pp=>pp.P0*1e-9, ESI=pp=>pp.E0*1e4;
export const torque=(pp,thDeg)=>pSI(pp)*ESI(pp)*Math.sin(thDeg*Math.PI/180);
export const energy=(pp,thDeg)=>-pSI(pp)*ESI(pp)*Math.cos(thDeg*Math.PI/180);
export const swingPeriod=pp=>2*Math.PI*Math.sqrt(I/(pSI(pp)*ESI(pp)));    // small swings
const e3=v=>{const a=Math.abs(v);return a===0?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')):v.toFixed(a>=100?0:2)};
export const fmt=e3;
export function readouts(p,mode,st){st=st||{};
  if(st.part==='uniform'){const th=st.th??p.th;return{tau:Math.abs(torque(p,th)),U:energy(p,th),ang:((th%360)+540)%360-180,Fnet:0,pm:pSI(p),
      note:`Forces +qE and −qE are equal and opposite, so the net force is zero. Torque τ = pE sin θ = ${e3(Math.abs(torque(p,th)))} N·m turns p toward E. U = −pE cos θ = ${e3(energy(p,th))} J.`}}
  const E=field(p,p.px/100,p.py/100,(p.pz||0)/100),Em=mag(E);const cs=charges(p),dip=p.cfg==='dipole'?dipoleMoment(p.q*1e-6,p.d/100):null;
  return{E:Em,dir:Em>0?Math.atan2(E[1],E[0])*180/Math.PI:0,F:Em*1e-9,pm:dip,
    note:`E at the probe = ${e3(Em)} N/C`+(Em>0?`, pointing ${Math.round(Math.atan2(E[1],E[0])*180/Math.PI)}° from +x.`:' (a neutral point).')+(dip?` Dipole moment p = q(2a) = ${e3(dip)} C·m, from −q to +q.`:'')}}

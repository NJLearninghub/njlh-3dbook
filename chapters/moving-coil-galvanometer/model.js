// Model: inside a pointer-type moving coil galvanometer, drawn to true scale in millimetres.
//   Geometry (mm): soft-iron core of radius 7.5 and height 20, fixed. Pole pieces with concave faces of radius 10.5, coaxial with
//   the core, each face spanning ±60° about its pole's axis. So the air gap between core and pole is a 3 mm annulus, and the coil's
//   vertical sides (aluminium former + copper winding, 1 mm thick in all, from r = 8.5 to 9.5) sit in it with 1 mm of air on each side.
//   The coil's sides in the field are l = 20 mm long (the pole height) and b = 18 mm apart (twice the mid-radius 9), so A = l b = 3.6 cm².
//   Radial field: in the gap B points along the radius with the same size B everywhere inside the pole arcs. The coil's plane always
//   contains the radius at its sides, so B lies in the coil's plane at every angle: each side feels F = N I l B along the tangent, and
//   the couple is τ = 2 F (b/2) = N I A B, whatever the deflection. The springs give k φ. At rest φ = (NAB/k) I: a linear scale.
//   Uniform field (for comparison: flat poles, no core): the coil's plane makes angle φ with B, so τ = N I A B cos φ and k φ = N I A B cos φ.
//   Suspension type (beyond the rationalised NCERT): the restoring torque comes from a twisted phosphor-bronze strip, same law k φ.
//   A mirror on the strip turns with the coil; the reflected light beam turns by 2φ, so a spot on a straight scale at distance D moves D tan 2φ.
export const supportsReal=false;
export const GEO={coreR:7.5,coreH:20,formerIn:8.5,coilOut:9.5,poleR:10.5,poleHalf:60,poleH:20,l:20,b:18,sideHalfW:2,stop:45,D:90};
export const defaults={I:2,N:30,B:.25,k:2.7,Rg:10,type:'pivot',field:'radial',view:'assembled',cut:'none',forces:true};
export const TYPES=['pivot','susp'],FIELDS=['radial','uniform'],CUTS=['none','across','along'];
const deg=r=>r*180/Math.PI,rad=d=>d*Math.PI/180;
/** gaps in mm: core to coil, coil to pole face, and the whole annulus */
export const gaps=(g=GEO)=>({inner:g.formerIn-g.coreR,outer:g.poleR-g.coilOut,total:g.poleR-g.coreR,coil:g.coilOut-g.formerIn});
/** coil area in m² from the drawing: l × b */
export const area=(g=GEO)=>g.l*g.b*1e-6;
/** angle (°) taken up by half a coil side, seen from the axis */
export const sideHalfAngle=(g=GEO)=>deg(Math.atan(g.sideHalfW/((g.formerIn+g.coilOut)/2)));
/** does a coil side stay inside the pole arc (truly radial field) at deflection φ (°)? */
export const inArc=(phiDeg,g=GEO)=>Math.abs(phiDeg)+sideHalfAngle(g)<=g.poleHalf;
// SI helpers: N turns, I in mA, B in T, k in units of 10⁻⁵ N m/rad, A in m²
const kSI=p=>p.k*1e-5,ISI=p=>p.I*1e-3,A_=p=>p.A??area();
export const NAB=p=>p.N*A_(p)*p.B;
/** force on one coil side (N): N I l B */
export const sideForce=p=>p.N*ISI(p)*GEO.l*1e-3*p.B;
/** torque from the two side forces about the axis: 2 F × (b/2) */
export const coupleTorque=p=>2*sideForce(p)*GEO.b/2*1e-3;
/** deflecting torque at deflection φ (rad) */
export const torqueAt=(p,phi)=>NAB(p)*ISI(p)*(p.field==='uniform'?Math.cos(phi):1);
/** equilibrium deflection (rad), before the stops */
export function phiFree(p){const c=NAB(p)*ISI(p)/kSI(p);if(p.field!=='uniform')return c;
  // k φ = c' cos φ  →  φ − (c/k)… solve f(φ) = φ − c cos φ = 0 on (−π/2, π/2) by Newton from φ = c/(1+|c|)
  let x=c/(1+Math.abs(c));for(let i=0;i<40;i++){const f=x-c*Math.cos(x),d=1+c*Math.sin(x),n=x-f/d;if(Math.abs(n-x)<1e-15){x=n;break}x=Math.max(-1.5707,Math.min(1.5707,n))}return x}
/** what the pointer shows (rad): the free deflection, held at the stops ±45° */
export const phi=p=>{const s=rad(GEO.stop),f=phiFree(p);return Math.max(-s,Math.min(s,f))};
export const offScale=p=>Math.abs(phiFree(p))>rad(GEO.stop)+1e-12;
/** current sensitivity φ/I (rad per A) and voltage sensitivity φ/V (rad per V), radial field */
export const Is=p=>NAB(p)/kSI(p),Vs=p=>NAB(p)/(kSI(p)*p.Rg);
/** suspension type: the light spot on a straight scale at distance D (mm) */
export const spot=(p,g=GEO)=>g.D*Math.tan(2*phiFree(p));
/** reflect direction d off a mirror whose normal is turned by ψ about the vertical: returns the reflected direction's angle (rad) */
export function reflectAngle(psi){const d=[0,0,-1],n=[Math.sin(psi),0,Math.cos(psi)],dn=d[0]*n[0]+d[2]*n[2],r=[d[0]-2*dn*n[0],d[2]-2*dn*n[2]];return Math.atan2(r[0],r[1])}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'–':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
export function readouts(p){const f=fmt,ph=phi(p),pf=phiFree(p),T=torqueAt(p,ph),g=gaps(),o={};
  o.area=f(area()*1e4)+' cm²';o.gap=`${f(g.inner)} mm + ${f(g.outer)} mm`;
  o.F=f(sideForce(p)*1e3)+' mN';o.tau=f(T*1e6)+' µN m';o.restore=f(kSI(p)*ph*1e6)+' µN m';
  o.phi=(ph<0?'−':'')+f(Math.abs(deg(ph)))+'°';o.Is=f(Is(p)*1e-3*180/Math.PI)+' °/mA';o.Vs=f(Vs(p)*1e-3*180/Math.PI)+' °/mV';
  o.spot=p.type==='susp'?(Math.abs(2*pf)>=Math.PI/2?'off the scale':(spot(p)<0?'−':'')+f(Math.abs(spot(p)))+' mm'):null;
  if(p.view==='exploded')o.note='Exploded view: each part pulled out along the way it fits in. The core comes out through the open face of the coil.';
  else if(offScale(p))o.note='Past the stop: the pointer rests against the stop pin at the end of the scale.';
  else if(p.field==='uniform')o.note=`Uniform field: τ = NIAB cos φ falls as the coil turns, so φ is ${f(deg(pf))}°, not the ${f(deg(NAB(p)*ISI(p)/kSI(p)))}° a radial field would give.`;
  else if(p.type==='susp')o.note='The mirror turns by φ, the light beam by 2φ. Real suspension strips are far weaker than hairsprings, which is why these meters are so sensitive.';
  else o.note='Radial field: the coil’s plane always contains B, so τ = NIAB at every angle and φ = (NAB/k) I.';
  return o}

// Model: pressure in a liquid, Pascal's law and the hydraulic lift, Stokes' law and terminal velocity, capillary rise,
// excess pressure in bubbles. Pure functions, SI units inside; slider units are noted beside each default.
export const g=9.8;
export const supportsReal=false;
export const PA=1.013e5;                       // atmospheric pressure at sea level
// Liquids. S = surface tension (N/m), th = angle of contact with clean glass (degrees). From memory: check against NCERT tables.
export const LIQ={
  water:{name:'water',rho:1000,S:.0728,th:0,color:0x5aa6e0},
  sea:{name:'sea water',rho:1030,S:.0728,th:0,color:0x3f8fb8},
  mercury:{name:'mercury',rho:13600,S:.465,th:140,color:0xa9b0b8}};
export const BALL={copper:{name:'copper',rho:8900,color:0xc8743a},steel:{name:'steel',rho:7800,color:0x8d98a6},glass:{name:'glass',rho:2500,color:0x9fd3c7}};
export const OIL_RHO=1500;                     // the oil of NCERT's terminal-velocity example (from memory: check)
export const SOAP_S=.03;                       // soap solution, typical (from memory: check)
export const TUBE_A=.4;                        // radius of the tube ends the bubbles sit on (cm)
export const defaults={sys:'depth',liq:'water',h:10,            // h: depth (m)
  Hv:30,                                                         // Hv: height of water in the vases (cm)
  d1:3,d2:30,mc:1000,                                            // piston diameters (cm), car mass (kg)
  ball:'copper',sr:2,eta:.99,                                    // ball radius (mm), viscosity (Pa s)
  cliq:'water',r:.5,                                             // capillary radius (mm)
  r1:1,r2:2,                                                     // bubble radii (cm)
  graph:false,slow:false};

// ---------- 1. pressure with depth ----------
export function depth(p,h=p.h){const k=LIQ[p.liq],pg=k.rho*g*h;return{pg,pabs:PA+pg,rho:k.rho,atm:(PA+pg)/PA}}
// ---------- 2. Pascal's vases: same height, same pressure at the base ----------
export const vase=p=>LIQ.water.rho*g*p.Hv/100;
// ---------- 3. hydraulic lift ----------
export const STROKE=.2;                        // the small piston is pushed down 20 cm
export function lift(p){const a1=Math.PI*(p.d1/200)**2,a2=Math.PI*(p.d2/200)**2,W=p.mc*g,P=W/a2,F1=P*a1;
  return{a1,a2,W,P,F1,ratio:a2/a1,rise:STROKE*a1/a2,W1:F1*STROKE,W2:W*STROKE*a1/a2}}
// ---------- 4. Stokes' law and terminal velocity ----------
export function stokes(p){const r=p.sr*1e-3,rs=BALL[p.ball].rho,vt=2*r*r*(rs-OIL_RHO)*g/(9*p.eta),tau=2*rs*r*r/(9*p.eta);
  return{r,rs,vt,tau,Re:OIL_RHO*vt*2*r/p.eta,drag:6*Math.PI*p.eta*r*vt,net:(rs-OIL_RHO)*4/3*Math.PI*r**3*g,
    v:t=>vt*(1-Math.exp(-t/tau)),x:t=>vt*(t-tau*(1-Math.exp(-t/tau)))}}
export const TUBE_H=.5;                        // height of the oil column (m)
// ---------- 5. capillary rise (Jurin) ----------
export function capillary(p,r=p.r){const k=LIQ[p.cliq],c=Math.cos(k.th*Math.PI/180);return{h:2*k.S*c/(k.rho*g*r*1e-3),S:k.S,th:k.th,rho:k.rho}}
// ---------- 6. bubbles ----------
export const soapExcess=Rcm=>4*SOAP_S/(Rcm*1e-2);   // two surfaces
export const dropExcess=(S,Rm)=>2*S/Rm;             // one surface (a drop, or an air bubble inside a liquid)
export const bubbleFinal=p=>Math.cbrt(p.r1**3+p.r2**3);   // all the air ends up in one bubble (volume kept, the tiny cap left on the tube ignored)

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
export function readouts(p,mode,st){st=st||{};
  if(p.sys==='depth'){const d=depth(p,st.hNow??p.h);
    return{hd:st.hNow??p.h,pg:d.pg/1e5,pab:d.pabs/1e5,atm:d.atm,note:`p = pₐ + hρg = 1.013 + ${f3(d.pg/1e5)} = ${f3(d.pabs/1e5)} × 10⁵ Pa (${f2(d.atm)} atm) in ${LIQ[p.liq].name}. Every 10 m of water adds about one atmosphere.`}}
  if(p.sys==='vessels'){const pv=vase(p);return{pv:pv/1e3,note:`All four are filled to ${p.Hv} cm, so the pressure at every base is hρg = ${f2(pv/1e3)} kPa above the air’s, whatever the shape or the weight of water.`}}
  if(p.sys==='lift'){const l=lift(p);
    return{F1:l.F1,PL:l.P/1e3,rat:l.ratio,rise:l.rise*1e3*(st.u??1),note:`The pressure ${f2(l.P/1e3)} kPa is the same everywhere in the oil. Areas are in the ratio ${f1(l.ratio)} : 1, so ${f1(l.F1)} N holds ${p.mc} kg (${Math.round(l.W)} N). Push 20 cm down; the car rises ${f2(l.rise*1e3)} mm. Work in = work out = ${f2(l.W1)} J.`}}
  if(p.sys==='stokes'){const s=stokes(p),t=st.t??0;
    return{vt:s.vt*100,vnow:s.v(t)*100,xf:Math.min(s.x(t),TUBE_H)*100,Re:s.Re,tau:s.tau*1e3,note:`v_t = 2r²(ρ − σ)g / 9η = ${f2(s.vt*100)} cm/s. It gets within 1% of that in ${f1(s.tau*4.6*1e3)} ms.`+(s.Re>1?` Reynolds number ${f1(s.Re)} is above 1, so Stokes’ law is only rough here.`:'')}}
  if(p.sys==='capillary'){const c=capillary(p);
    return{hc:c.h*100,hr:c.h*p.r*1e3,note:c.h>=0?`h = 2S cos θ / ρgr = ${f2(c.h*100)} cm. Halve the radius and the rise doubles: hr stays ${f2(c.h*p.r*1e3)} mm².`:`Mercury’s angle of contact is ${c.th}°, so cos θ < 0: it falls ${f2(-c.h*1000)} mm below the outside level.`}}
  const R1=st.R1??p.r1,R2=st.R2??p.r2;
  return{p1:soapExcess(R1),p2:soapExcess(R2),Rf:bubbleFinal(p),note:`Excess pressure inside a soap bubble is 4S/R (two surfaces): ${f1(soapExcess(p.r1))} Pa for ${p.r1} cm, ${f1(soapExcess(p.r2))} Pa for ${p.r2} cm. The smaller bubble has the higher pressure.`}}

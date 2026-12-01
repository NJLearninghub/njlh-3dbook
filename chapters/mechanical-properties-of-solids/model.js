// Mechanical properties of solids: a loaded wire (stress, strain, Young's modulus, stored energy), a testing machine
// pulling a metal bar to fracture (stress–strain curve, yield, permanent set), a crane rope (yield strength and safety
// factor), a lead slab pushed sideways (shear modulus) and a block lowered into the sea (bulk modulus). Pure functions. SI.
export const g=9.8;
export const supportsReal=true;
export const realNote='beyond the elastic limit the metal yields, stays stretched and can snap (curve shape illustrative)';
// Young's modulus Y, elastic limit sy and tensile strength su (Pa). NCERT Table values, from memory: please check.
export const MAT={
  steel:{name:'steel',Y:2e11,sy:2.5e8,su:4e8,G:8.4e10,B:1.6e11,color:0x8d98a6},
  copper:{name:'copper',Y:1.2e11,sy:2e8,su:4e8,G:4.2e10,B:1.4e11,color:0xc8743a},
  alu:{name:'aluminium',Y:7e10,sy:1.8e8,su:2e8,G:2.5e10,B:7.2e10,color:0xb9bec6},
  lead:{name:'lead',G:5.6e9,color:0x6f7480},
  water:{name:'water',B:2.2e9,color:0x5aa6e0},glass:{name:'glass',B:3.7e10,color:0x9fd3c7}};
export const defaults={sys:'wire',mat:'steel',m:10,r:.5,L:2,cmp:false,
  zoom:false,
  M:10,rc:1,SF:1,
  smat:'lead',F:9e4,
  bmat:'water',D:3000,
  graph:false,slow:false};
const EU_=.15,EF=.25;                    // strain at the peak (tensile strength) and at fracture: illustrative for a ductile metal

// ---------- material law: σ(ε) when the bar is pulled (strain-controlled) ----------
/** Ideal: Hooke's law for ever. Real: linear to the elastic limit, then work-hardening to the tensile strength at ε = 0.15,
 *  then necking (the load falls) until it breaks at ε = 0.25. */
export function sigma(mat,e,mode='real'){const k=MAT[mat],ey=k.sy/k.Y;if(mode!=='real'||e<=ey)return k.Y*e;const eu=EU_;
  if(e<=eu)return k.sy+(k.su-k.sy)*Math.sqrt((e-ey)/(eu-ey));return e>=EF?0:k.su-(k.su*.15)*(e-eu)/(EF-eu)}
/** Strain under a hanging load σ (load-controlled): ideal linear; real follows the hardening branch; null = it snaps. */
export function strainUnder(mat,s,mode='real'){const k=MAT[mat],ey=k.sy/k.Y;if(mode!=='real'||s<=k.sy)return s/k.Y;if(s>=k.su)return null;
  return ey+(EU_-ey)*((s-k.sy)/(k.su-k.sy))**2}

// ---------- 1. loaded wire ----------
export function wire(p,mode='ideal',m=p.m,mat=p.mat){const A=Math.PI*(p.r*1e-3)**2,F=m*g,s=F/A,e=strainUnder(mat,s,mode),k=MAT[mat];
  const dL=e==null?null:e*p.L;return{A,F,s,e,dL,Y:k.Y,U:e==null?null:(e<=k.sy/k.Y?.5*F*dL:null),snap:e==null,plastic:e!=null&&s>k.sy&&mode==='real'}}
/** Energy stored per unit volume = ½ × stress × strain (elastic range). */
export const energyDensity=(s,e)=>.5*s*e;

// ---------- 2. testing machine: strain rises from 0 to fracture, then optionally unload ----------
export const CURVE_T=6;                  // seconds for the full pull
export const curveStrain=t=>EF*Math.min(t/CURVE_T,1);
/** Unloading from a strain em in the plastic region runs down a line of slope Y: permanent set = em − σ(em)/Y. */
export const permanentSet=(mat,em)=>{const s=sigma(mat,em,'real');return em-s/MAT[mat].Y};
export const EU=EU_,EFRAC=EF;

// ---------- 3. crane rope: load M tonnes, rope radius rc (cm), safety factor SF ----------
export const CRANE_SY=3e8;               // NCERT's yield strength for crane steel (from memory: check)
export function crane(p){const F=p.M*1e3*g,A=Math.PI*(p.rc*1e-2)**2,s=F/A,rmin=Math.sqrt(F*p.SF/(Math.PI*CRANE_SY));return{F,A,s,rmin,safe:s<=CRANE_SY/p.SF,breaks:s>CRANE_SY}}

// ---------- 4. shear: square slab of side a = 0.5 m, thickness d = 0.1 m, bottom fixed, force F along the top edge face ----------
export const SLAB_A=.5,SLAB_D=.1;
export function shear(p){const A=SLAB_A*SLAB_D,G=MAT[p.smat].G,st=p.F/A,th=st/G;return{A,G,st,th,dx:th*SLAB_A}}

// ---------- 5. bulk: block lowered to depth D in sea water treated as fresh water, ρ = 1000 kg/m³ ----------
export const RHO=1000;
export function bulk(p){const P=RHO*g*p.D,B=MAT[p.bmat].B,f=P/B;return{P,B,f,k:1/B,side:Math.cbrt(1-f)}}

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3),MPa=v=>f1(v/1e6);
export function readouts(p,mode,st){st=st||{};const real=mode==='real';
  if(p.sys==='wire'){const m=st.mNow??p.m,w=wire(p,mode,m),k=MAT[p.mat];
    return{sw:w.s/1e6,ew:w.e==null?null:w.e*1e3,dl:w.dL==null?null:w.dL*1e3,Yw:k.Y/1e9,Uw:w.U==null?null:w.U*1e3,
      note:w.snap?`${MPa(w.s)} MPa is above the ${k.name} tensile strength (${MPa(k.su)} MPa): the wire snaps.`:w.plastic?`${MPa(w.s)} MPa is past the elastic limit (${MPa(k.sy)} MPa): the wire stretches a lot and will stay longer.`:
        `Stress F/A = ${MPa(w.s)} MPa. Strain = stress/Y = ${f3(w.e*1e3)} × 10⁻³, so ΔL = ${f2(w.dL*1e3)} mm on ${p.L} m.${real?'':' (Ideal: Hooke’s law holds for any load.)'}`}}
  if(p.sys==='curve'){const e=st.e??0,s=st.s??0,k=MAT[p.mat];
    return{ec:e*100,sc:s/1e6,pset:st.set!=null?st.set*100:null,note:mode==='real'?`${k.name}: straight to the elastic limit ${MPa(k.sy)} MPa (strain only ${f2(k.sy/k.Y*100)}%), then it yields. Peak ${MPa(k.su)} MPa, then it narrows and breaks.`:'Ideal: a perfectly elastic bar follows Hooke’s law for ever and never yields.'}}
  if(p.sys==='crane'){const c=crane(p);
    return{sc2:c.s/1e6,rmin:c.rmin*100,note:`${p.M} t pulls with ${f1(c.F/1e3)} kN. Yield strength 300 MPa needs r ≥ ${f2(Math.sqrt(c.F/(Math.PI*CRANE_SY))*100)} cm; with a safety factor of ${p.SF}, r ≥ ${f2(c.rmin*100)} cm. `+(c.breaks?'This rope would yield.':c.safe?'This rope is safe.':'This rope holds, but without the safety margin.')}}
  if(p.sys==='shear'){const s=shear(p);
    return{ss:s.st/1e6,th:s.th*1e3,dx:s.dx*1e3,Gs:s.G/1e9,note:`Shear stress F/A = ${f2(s.st/1e6)} MPa on the 0.5 m × 0.1 m face. Shear strain θ = stress/G = ${f3(s.th*1e3)} × 10⁻³ rad, so the top edge slides ${f3(s.dx*1e3)} mm.`}}
  const b=bulk(p);
  return{pb:b.P/1e6,fv:b.f*100,Bb:b.B/1e9,note:`At ${p.D} m the pressure is hρg = ${f1(b.P/1e6)} MPa (about ${Math.round(b.P/1.013e5)} atmospheres). ΔV/V = p/B = ${f3(b.f*100)}% for ${MAT[p.bmat].name}.`}}

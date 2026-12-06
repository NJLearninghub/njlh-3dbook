// Units and Measurement: reading a vernier caliper and a screw gauge, significant figures, and dimensional analysis of a pendulum.
// NCERT Physics XI Ch 1 Units and Measurement (significant figures, dimensions, dimensional analysis). The vernier caliper and the
// screw gauge are from the NCERT lab manual (practicals); zero error is asked in JEE.
//   vernier: 10 vernier divisions = 9 main-scale divisions of 1 mm → least count 0.1 mm. Observed reading = true size + zero error.
//   screw gauge: pitch 0.5 mm, 50 circular divisions → least count 0.01 mm.
//   pendulum: T = 2π√(l/g); dimensions alone give T = k√(l/g) and say nothing about k.
export const supportsReal=false;
export const MODES=['vernier','screw','pendulum'];
export const defaults={mode:'vernier',D:23.4,zero:0,h:5,d:.82,l:1,m:.2,g:9.8};
export const LCV=.1,PITCH=.5,NDIV=50,LCS=PITCH/NDIV;
const r=(x,q)=>Math.round(x/q+1e-9)*q;
/** vernier: observed reading in mm, split into main-scale reading and the vernier division that lines up */
export function vernier(p){const obs=r(p.D+p.zero,LCV),msr=Math.floor(obs+1e-9),n=Math.round((obs-msr)/LCV);return{obs,msr,n,corr:r(obs-p.zero,LCV)}}
/** screw gauge: linear (sleeve) reading in mm and circular division */
export function screw(p){const obs=r(p.d,LCS),lin=Math.floor(obs/PITCH+1e-9)*PITCH,n=Math.round((obs-lin)/LCS);return{obs,lin,n,turns:obs/PITCH}}
/** number of significant figures in a number written as a string (no exponent) */
export function sigfigs(s){s=String(s).replace('-','');const dot=s.includes('.');let d=s.replace('.','').replace(/^0+/,'');
  if(!dot)d=d.replace(/0+$/,"");return Math.max(1,d.length)}
/** round x to n significant figures, returned as a string */
export function toSig(x,n){if(x===0)return'0';const e=Math.floor(Math.log10(Math.abs(x))),dp=Math.max(0,n-1-e),v=Number(x.toPrecision(n));return v.toFixed(dp)}
export const vol=p=>{const D=vernier(p).corr/10;return Math.PI*D*D*p.h/4};   // cm³, D in cm
export const T=p=>2*Math.PI*Math.sqrt(p.l/p.g);
export const fmtmm=x=>x.toFixed(x<10&&Math.abs(x-Math.round(x*10)/10)>1e-9?2:1);
export function readouts(p){
  if(p.mode==='vernier'){const v=vernier(p),cm=(v.corr/10).toFixed(2),hs=p.h.toFixed(1),n=Math.min(sigfigs(cm),sigfigs(hs)),V=vol(p);
    return{msr:`${v.msr} mm`,n:`${v.n}`,lc:'0.1 mm',obs:`${v.msr} + ${v.n} × 0.1 = ${v.obs.toFixed(1)} mm`,zr:`${p.zero>=0?'+':''}${p.zero.toFixed(1)} mm`,
      corr:`${v.corr.toFixed(1)} mm = ${cm} cm`,sf:`${sigfigs(cm)} (${cm} cm = ${(v.corr/1000).toFixed(4)} m)`,
      vol:`${V.toFixed(3)} → ${toSig(V,n)} cm³ (${n} s.f.)`,
      note:p.zero?`With the jaws closed the zero of the vernier is ${Math.abs(p.zero).toFixed(1)} mm to the ${p.zero>0?'right':'left'} of the main zero, so every reading is ${Math.abs(p.zero).toFixed(1)} mm too ${p.zero>0?'large':'small'}. Correct reading = observed − zero error.`
        :`Read the main scale just before the vernier zero (${v.msr} mm), then find the vernier line that matches a main-scale line (${v.n}). Reading = ${v.msr} + ${v.n} × 0.1 mm.`}}
  if(p.mode==='screw'){const s=screw(p);
    return{lin:`${s.lin.toFixed(1)} mm`,cn:`${s.n}`,lcs:'0.01 mm',obsS:`${s.lin.toFixed(1)} + ${s.n} × 0.01 = ${s.obs.toFixed(2)} mm`,sfs:`${sigfigs(s.obs.toFixed(2))}`,
      note:`One turn moves the spindle by the pitch, 0.5 mm. The thimble has 50 divisions, so each is 0.5/50 = 0.01 mm.`}}
  return{T:`${T(p).toFixed(2)} s`,k:`${(T(p)/Math.sqrt(p.l/p.g)).toFixed(3)}`,
    note:`T = k√(l/g) with k = 2π = 6.283. Dimensions give the form of the formula but not the number 2π. The mass does not appear.`}}

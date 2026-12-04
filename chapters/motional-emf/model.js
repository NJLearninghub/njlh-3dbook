// Model: motional emf (NCERT XII Ch 6, Motional electromotive force).
//   Rod of length l moving at v across a field B (all at right angles): ε = B l v. It is the work per unit charge done by the
//   magnetic force q v B along the rod, and equals −dΦ/dt for the circuit the rod closes (Φ = B l x).
//   Current I = ε/R; the field pushes back on the current with F = B I l = B²l²v/R, against the motion (Lenz).
//   Beyond the rationalised text (its energy section is dropped): power F v = I² R; a rod let go slows as v = v0 e^(−t/τ), τ = mR/(B²l²).
//   Loop leaving a field: ε = B w v while it is crossing the edge (w = side along the edge), for a time L/v (L = side along v).
//   Rod spinning about one end: each piece at radius r moves at ωr, so ε = ∫ B ω r dr = ½ B ω L².
export const supportsReal=false;
export const defaults={part:'rails',B:.5,l:20,v:2,R:2,mg:20,charges:false,Bl:.3,Lw:8,Ww:2,vl:1,side:'long',Br:1,Lr:1,w:100*Math.PI};
export const PARTS=['rails','leave','rotor'];
export const emfRod=(B,l,v)=>B*l*v;
export const railsI=p=>emfRod(p.B,p.l/100,p.v)/p.R;
export const railsF=p=>p.B*railsI(p)*p.l/100;
export const tau=p=>p.mg/1000*p.R/(p.B*p.l/100)**2;
/** the rod let go at v0 (Euler steps): returns {v, heat} after time t, heat = ∫I²R dt */
export function coast(p,v0,t,n=20000){const m=p.mg/1000,k=(p.B*p.l/100)**2/p.R;let v=v0,h=0;const dt=t/n;
  for(let i=0;i<n;i++){const vm=v-.5*dt*k*v/m,a=-k*vm/m;h+=k*vm*vm*dt;v+=a*dt}return{v,heat:h}}
// loop leaving the field: 'long' = velocity at right angles to the long side, so the long side cuts the edge
export const cutSide=p=>(p.side==='long'?p.Lw:p.Ww)/100;
export const alongSide=p=>(p.side==='long'?p.Ww:p.Lw)/100;
export const leaveEmf=p=>p.Bl*cutSide(p)*p.vl/100;
export const leaveTime=p=>alongSide(p)/(p.vl/100);
/** flux through the loop after it has moved s (m) out of the field */
export const leaveFlux=(p,s)=>p.Bl*cutSide(p)*Math.max(0,alongSide(p)-Math.max(0,s));
export const rotorEmf=p=>.5*p.Br*p.w*p.Lr**2;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:2)).toString()};
export function readouts(p,mode,st){st=st||{};
  if(p.part==='rails'){const v=st.v??p.v,e=emfRod(p.B,p.l/100,v),I=e/p.R,F=p.B*I*p.l/100;
    return{emf:fmt(e)+' V',I:fmt(I)+' A',F:fmt(F)+' N',vnow:fmt(v)+' m/s',P:fmt(F*v)+' W = '+fmt(I*I*p.R)+' W',tau:fmt(tau(p))+' s',
      note:st.coast?'Let go: the backward force B I l slows the rod, and its kinetic energy turns into heat in R.':'You push the rod at steady speed; the field pushes back with F = B I l. That backward force is Lenz’s law.'}}
  if(p.part==='leave'){const s=st.s??0,T=leaveTime(p),on=s>0&&s<alongSide(p);
    return{emf:fmt(on?leaveEmf(p):0)+' V',flux:fmt(leaveFlux(p,s))+' Wb',emfMove:fmt(leaveEmf(p))+' V',T:fmt(T)+' s',
      note:on?'One side is outside the field, the other is still in it: the flux is falling steadily, so the emf is steady.':s<=0?'The whole loop is in the field: moving it does not change the flux, so there is no emf.':'The loop is out of the field: no flux, no emf.'}}
  return{emf:fmt(rotorEmf(p))+' V',wv:fmt(p.w)+' rad/s = '+fmt(p.w/(2*Math.PI))+' rev/s',vend:fmt(p.w*p.Lr)+' m/s',
    note:'Each piece of the rod moves at ωr: slow near the centre, fast at the rim. The average speed is ωL/2, so ε = B L (ωL/2) = ½BωL².'}}

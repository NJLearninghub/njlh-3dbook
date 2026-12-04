// Model: transformers and power transmission (NCERT XII Ch 7, Transformers; NCERT exercises on transmission and a hydro plant).
//   Ideal transformer (no losses, all flux through both coils): Vs/Vp = Ns/Np, Is/Ip = Np/Ns, Vp Ip = Vs Is.
//   With steady DC in the primary the flux does not change, so Vs = 0.
//   Line: a town takes power Pd through a step-down transformer whose primary is at Vt. Line current I = Pd/Vt, the two wires of
//   length len (km) each have rpk Ω per km, so Rline = 2 len rpk, loss = I² Rline, the plant sends Pd + loss at Vt + I Rline.
//   Hydro plant: P = η ρ g h Q (ρ = 1000 kg/m³, g = 9.8 m/s²).
export const supportsReal=false;
export const defaults={part:'ideal',Vp:2300,Np:4000,Ns:400,Rl:10,ac:true,Pd:800,Vt:4000,Vtown:220,len:15,rpk:.5,Vg:440,h:300,Q:100,eta:60};
export const PARTS=['ideal','line','plant'];
export const Vs=p=>p.ac?p.Vp*p.Ns/p.Np:0;
export const Is=p=>Vs(p)/p.Rl;
export const Ip=p=>Is(p)*p.Ns/p.Np;
export const Pout=p=>Vs(p)*Is(p);
export const nsFor=(Vp,Np,Vs)=>Np*Vs/Vp;
export const Rline=p=>2*p.len*p.rpk;
export const Iline=p=>p.Pd*1000/p.Vt;
export const loss=p=>Iline(p)**2*Rline(p);
export const plantP=p=>p.Pd*1000+loss(p);
export const Vsend=p=>p.Vt+Iline(p)*Rline(p);
export const hydro=p=>p.eta/100*1000*9.8*p.h*p.Q;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e7||a<.001?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+v.toFixed(a>=100?0:a>=10?1:2):+v.toPrecision(3)).toString()};
const kW=w=>w>=1e6?fmt(w/1e6)+' MW':w>=1e3?fmt(w/1e3)+' kW':fmt(w)+' W';
export function readouts(p){
  if(p.part==='ideal')return{Vs:fmt(Vs(p))+' V',ratio:fmt(p.Ns/p.Np),Is:fmt(Is(p))+' A',Ip:fmt(Ip(p))+' A',Pin:kW(p.Vp*Ip(p)),Pout:kW(Pout(p)),
    note:!p.ac?'Steady DC: the flux in the core does not change, so there is no output.':p.Ns>p.Np?'Step-up: more turns on the secondary, higher voltage, smaller current.':p.Ns<p.Np?'Step-down: fewer turns on the secondary, lower voltage, bigger current.':'Equal turns: same voltage out.'};
  if(p.part==='line')return{Rline:fmt(Rline(p))+' Ω',I:fmt(Iline(p))+' A',loss:kW(loss(p)),plant:kW(plantP(p)),Vsend:fmt(Vsend(p))+' V',up:`${p.Vg} V to ${fmt(Vsend(p))} V`,down:`${fmt(p.Vt)} V to ${p.Vtown} V`,
    note:'The town’s power is fixed, so a higher line voltage means a smaller current, and the loss I²R falls as 1/V².'};
  return{Ph:kW(hydro(p)),note:'Power = efficiency × (mass of water per second) × g × height.'}}

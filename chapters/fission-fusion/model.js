// Model: nuclear fission and fusion (NCERT XII Ch 13 Nuclei, Nuclear energy).
// Fission: ²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + 3n, about 200 MeV per fission (NCERT's figure, including the later decays of the pieces).
//   Chain reaction: if k of the neutrons from each fission go on to cause another, generation g has k^g fissions.
//   k < 1 dies out, k = 1 is steady (a reactor), k > 1 grows fast. (Chain-reaction and reactor detail is JEE/NEET material.)
// Fusion: Q from atomic masses (u), 1 u = 931.5 MeV:
//   ²H + ³H → ⁴He + n (17.59 MeV), ²H + ²H → ³He + n (3.27 MeV), ²H + ²H → ³H + ¹H (4.03 MeV), overall in the Sun 4 ¹H + 2e⁻ → ⁴He + 2ν + 6γ (26.7 MeV, NCERT's form).
//   Atomic masses already carry the electrons: 4 M(¹H) − M(⁴He) equals 4m_p + 2m_e − m_α, so they give this 26.7 MeV.
//   Written with the 2 positrons left as products (4 ¹H → ⁴He + 2e⁺ + 2ν), the energy would be 4m_e c² ≈ 2.04 MeV less, about 24.7 MeV.
//   The nuclei must first come close against their repulsion. Barrier at touching: U = 1.44 Z1 Z2/(R1 + R2) MeV, R = 1.2 A^(1/3) fm.
//   Rough temperature at which the average energy (3/2)kT equals U: T = 2U/(3k). Real fusion starts far lower (Sun's core 1.5 × 10⁷ K)
//   because of the fastest particles and quantum tunnelling.
export const supportsReal=false;
export const U_MEV=931.5,U_KG=1.6605e-27,MEV=1.6e-13,NA=6.023e23,KB=8.62e-5,KE2=1.44,R0=1.2;
export const MASS={H1:1.007825,H2:2.014102,H3:3.016049,He3:3.016029,He4:4.002603,n:1.008665,U235:235.043930,Ba144:143.922953,Kr89:88.917631};
export const RX=[
  {id:'DT',eq:'²H + ³H → ⁴He + n',in:['H2','H3'],out:['He4','n'],Z:[1,1],A:[2,3]},
  {id:'DDn',eq:'²H + ²H → ³He + n',in:['H2','H2'],out:['He3','n'],Z:[1,1],A:[2,2]},
  {id:'DDp',eq:'²H + ²H → ³H + ¹H',in:['H2','H2'],out:['H3','H1'],Z:[1,1],A:[2,2]},
  {id:'sun',eq:'4 ¹H + 2e⁻ → ⁴He + 2ν + 6γ',in:['H1','H1','H1','H1'],out:['He4'],Z:[1,1],A:[1,1]}];
export const QFIS=200;// MeV per fission, NCERT
export const defaults={mode:'fis',k:2,g:10,rx:0,E:200};// E: collision energy in keV
export const rx=p=>RX[p.rx|0];
export const sum=a=>a.reduce((s,x)=>s+MASS[x],0);
export const Q=r=>(sum(r.in)-sum(r.out))*U_MEV;// MeV
export const radius=A=>R0*Math.cbrt(A);
export const contact=r=>radius(r.A[0])+radius(r.A[1]);// fm
export const barrier=r=>KE2*r.Z[0]*r.Z[1]/contact(r);// MeV
export const Tneed=r=>2*barrier(r)*1e6/(3*KB);// K
export const turn=(r,EkeV)=>KE2*r.Z[0]*r.Z[1]/(EkeV/1000);// fm, closest approach in a head-on collision
export const fuses=(p)=>p.E/1000>=barrier(rx(p));
export const perKgFus=r=>Q(r)*MEV/(sum(r.in)*U_KG);// J per kg of fuel
export const perKgFis=()=>1000/235*NA*QFIS*MEV;// J per kg of U-235
export const gen=(k,g)=>k**g;
export const total=(k,g)=>{let s=0;for(let i=0;i<=g;i++)s+=k**i;return s};
export const fisBalance=()=>({A:[235+1,144+89+3],Z:[92,56+36]});
export const fisMassQ=()=>(MASS.U235+MASS.n-MASS.Ba144-MASS.Kr89-3*MASS.n)*U_MEV;// prompt energy from masses
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
// whole-number counts shown exactly
export const fmtN=x=>Math.abs(x-Math.round(x))<1e-9&&Math.abs(x)<1e5?String(Math.round(x)):fmt(x);
export function state(k){return k<1?'dies out':k===1?'steady: a controlled reactor':'grows very fast: uncontrolled'}
export function readouts(p){const r=rx(p);
  if(p.mode==='fis')return{eq:'²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + 3n',Q:'≈ 200 MeV per fission',kg:fmt(perKgFis())+' J per kg of ²³⁵U',ng:fmtN(gen(p.k,p.g)),tot:fmtN(total(p.k,p.g)),
    Et:fmt(total(p.k,p.g)*QFIS*MEV)+' J',st:state(p.k),
    note:(()=>{const n=gen(p.k,p.g);return`Each fission frees 3 neutrons. If ${fmt(p.k)} of them ${p.k===1?'causes':'cause'} another fission, generation ${p.g} has${n<1?" on average":""} ${fmtN(n)} ${n===1?'fission':'fissions'}: the chain ${p.k===1?'stays steady, as in a controlled reactor':p.k<1?'dies out':'grows very fast, out of control'}.`})()};
  const ok=fuses(p);
  return{eq:r.eq,Q:fmt(Q(r))+' MeV',bar:fmt(barrier(r)*1000)+' keV',T:fmt(Tneed(r))+' K',kg:fmt(perKgFus(r))+' J per kg of fuel',ratio:fmt(perKgFus(r)/perKgFis())+' times',
    res:ok?'they touch and fuse':`they turn back at ${fmt(turn(r,p.E))} fm`,
    note:ok?`At ${fmt(p.E)} keV the nuclei get over the ${fmt(barrier(r)*1000)} keV barrier, touch, and fuse, giving out ${fmt(Q(r))} MeV.`:
      `At ${fmt(p.E)} keV the repulsion stops them ${fmt(turn(r,p.E))} fm apart, before they touch (${fmt(contact(r))} fm). In a real gas a few fast nuclei still fuse.`}}

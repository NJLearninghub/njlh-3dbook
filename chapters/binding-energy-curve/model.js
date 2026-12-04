// Model: mass defect and binding energy (NCERT XII Ch 13 Nuclei).
//   A nucleus weighs less than its separate protons and neutrons. The missing mass Δm = Z m_p + N m_n − M_nucleus appears as the
//   binding energy E_b = Δm c², with 1 u = 931.5 MeV/c². E_b/A, the binding energy per nucleon, is the curve.
//   Size: R = R0 A^(1/3), R0 = 1.2 fm, so the density of nuclear matter is the same for all nuclei, ≈ 2.3 × 10¹⁷ kg/m³.
//   Values of E_b/A below are from atomic mass tables, rounded to 3 decimals.
//   Splitting a heavy nucleus (A ≈ 240, 7.6 MeV per nucleon) into two of A ≈ 120 (8.5 MeV per nucleon) frees about
//   0.9 MeV per nucleon × 240 = 216 MeV (NCERT's estimate). Joining light nuclei moves up the steep left side.
export const supportsReal=false;
export const U_MEV=931.5,U_KG=1.6605e-27,R0=1.2,C=3e8;
export const NUC=[['²H','H-2',1,2,1.112],['³H','H-3',1,3,2.827],['³He','He-3',2,3,2.573],['⁴He','He-4',2,4,7.074],['⁶Li','Li-6',3,6,5.332],
  ['⁷Li','Li-7',3,7,5.606],['⁹Be','Be-9',4,9,6.463],['¹¹B','B-11',5,11,6.928],['¹²C','C-12',6,12,7.680],['¹⁴N','N-14',7,14,7.476],
  ['¹⁶O','O-16',8,16,7.976],['²⁰Ne','Ne-20',10,20,8.032],['²⁴Mg','Mg-24',12,24,8.261],['²⁸Si','Si-28',14,28,8.448],['³²S','S-32',16,32,8.493],
  ['⁴⁰Ca','Ca-40',20,40,8.551],['⁵⁶Fe','Fe-56',26,56,8.790],['⁶²Ni','Ni-62',28,62,8.795],['⁶³Cu','Cu-63',29,63,8.752],['⁹⁰Zr','Zr-90',40,90,8.710],
  ['¹²⁰Sn','Sn-120',50,120,8.505],['¹³⁸Ba','Ba-138',56,138,8.393],['¹⁹⁷Au','Au-197',79,197,7.916],['²⁰⁸Pb','Pb-208',82,208,7.868],
  ['²³⁵U','U-235',92,235,7.591],['²³⁸U','U-238',92,238,7.570]].map(([s,id,Z,A,b])=>({s,id,Z,A,N:A-Z,b}));
export const FE=NUC.findIndex(n=>n.id==='Fe-56');
export const defaults={k:FE,split:0,join:0,pull:0};
export const nuc=p=>NUC[Math.round(p.k)];
export const BE=n=>n.b*n.A;// MeV
export const dm=n=>BE(n)/U_MEV;// u
export const radius=A=>R0*Math.cbrt(A);// fm
export const density=massU=>massU*U_KG/(4/3*Math.PI*(R0*1e-15)**3*Math.round(massU));// kg/m³, A taken as the nearest whole number
export const energyOfMass=kg=>kg*C*C;// J
// NCERT example: O-16 from nuclear masses m_p = 1.00727 u, m_n = 1.00866 u, M(¹⁶O nucleus) = 15.99053 u
export const MP=1.00727,MN=1.00866;
export const defect=(Z,N,M)=>Z*MP+N*MN-M;
export const splitGain=(A=240,b1=7.6,b2=8.5)=>A*(b2-b1);
export const byId=id=>NUC.find(n=>n.id===id);
export const joinGain=()=>{const d=byId('H-2'),h=byId('He-4');return BE(h)-2*BE(d)};
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function readouts(p){const n=nuc(p);
  return{nuc:`${n.s} (Z = ${n.Z}, N = ${n.N})`,b:n.b.toFixed(2)+' MeV',BE:fmt(BE(n))+' MeV',dm:fmt(dm(n))+' u',R:fmt(radius(n.A))+' fm',rho:fmt(density(n.A))+' kg/m³',
    split:fmt(splitGain())+' MeV',join:fmt(joinGain())+' MeV',
    note:p.pull?`To pull ${n.s} apart into ${n.Z} protons and ${n.N} neutrons you must supply ${fmt(BE(n))} MeV: the mass of the parts is ${fmt(dm(n))} u more than the nucleus.`:
      n.A<56?'Light nuclei sit on the steep left side: joining them (fusion) moves up the curve and gives out energy.':
      n.A>62?'Heavy nuclei sit on the slow fall on the right: splitting them (fission) moves up the curve and gives out energy.':
      'Iron and nickel are near the top: the most tightly bound nuclei. Neither joining nor splitting them gives out energy.'}}

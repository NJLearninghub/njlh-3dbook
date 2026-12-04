// Model: energy bands and doping (NCERT XII Ch 14 Semiconductor Electronics).
//   Band gap Eg: diamond (C) 5.4 eV, Si 1.1 eV, Ge 0.7 eV (NCERT's values). In a metal the bands overlap.
//   Intrinsic carriers: n_e = n_h = n_i; Si at 300 K: n_i = 1.5 × 10¹⁶ m⁻³ (NCERT). Ge: 2.4 × 10¹⁹ m⁻³ (standard value, not in NCERT).
//   Temperature: n_i(T) = n_i(300) (T/300)^(3/2) exp[−(Eg/2k)(1/T − 1/300)], gap taken as constant: an approximation.
//   Doping with N donors (n-type, pentavalent: P, As, Sb) or acceptors (p-type, trivalent: B, Al, In), all ionised:
//   majority = N/2 + √(N²/4 + n_i²), minority = n_i²/majority, so n_e n_h = n_i² always.
//   Silicon has 5 × 10²⁸ atoms/m³ (NCERT).
export const supportsReal=false;
export const KB=8.62e-5,NSI=5e28;
export const MAT={C:{name:'diamond (C)',Eg:5.4,ni300:null},Si:{name:'silicon',Eg:1.1,ni300:1.5e16},Ge:{name:'germanium',Eg:.7,ni300:2.4e19},metal:{name:'a metal',Eg:0,ni300:null}};
export const ORDER=['C','Si','Ge','metal'],DOP=['pure','n','p'];
export const defaults={mat:'Si',dop:'pure',logN:Math.log10(5e22),T:300};
export const N=p=>p.dop==='pure'?0:10**p.logN;
export const ni=(m,T)=>{const M=MAT[m];if(!M.ni300)return m==='C'?MAT.Si.ni300*(T/300)**1.5*Math.exp(-(M.Eg)/(2*KB*T)+MAT.Si.Eg/(2*KB*300)):null;
  return M.ni300*(T/300)**1.5*Math.exp(-(M.Eg/(2*KB))*(1/T-1/300))};
export const semi=p=>p.mat==='Si'||p.mat==='Ge';
export function carriers(p){const n0=ni(p.mat,p.T);if(n0==null)return null;const D=semi(p)?N(p):0,maj=D/2+Math.sqrt(D*D/4+n0*n0),min=n0*n0/maj;
  return p.dop==='p'&&semi(p)?{ne:min,nh:maj,ni:n0}:{ne:maj,nh:min,ni:n0}}
export const kind=p=>p.mat==='metal'?'conductor':p.mat==='C'?'insulator':p.dop==='n'?'n-type semiconductor':p.dop==='p'?'p-type semiconductor':'intrinsic (pure) semiconductor';
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export const dopant=p=>p.dop==='n'?'arsenic (5 valence electrons)':p.dop==='p'?'boron (3 valence electrons)':'none';
export function readouts(p){const M=MAT[p.mat],c=carriers(p),d=semi(p)&&p.dop!=='pure';
  const tiny=x=>x<1?'≈ 0':fmt(x)+' m⁻³';
  return{mat:M.name,Eg:p.mat==='metal'?'bands overlap':fmt(M.Eg)+' eV',kind:kind(p),
    ni:c?tiny(c.ni):p.mat==='metal'?'–':'–',ne:p.mat==='metal'?'≈ 10²⁸ to 10²⁹ m⁻³ (free electrons)':c?tiny(c.ne):'–',nh:p.mat==='metal'?'–':c?tiny(c.nh):'–',
    pr:c&&p.mat!=='C'?fmt(c.ne*c.nh)+' m⁻⁶ = nᵢ²':'–',dop:semi(p)?dopant(p):'–',Nd:d?fmt(N(p))+' m⁻³ (1 in '+fmt(NSI/N(p))+' atoms)':'–',
    note:p.mat==='metal'?'In a metal the conduction and valence bands overlap, so electrons move freely: a conductor.':
      p.mat==='C'?'Diamond’s gap of 5.4 eV is far too wide for heat at room temperature to lift electrons across: an insulator.':
      p.dop==='n'?'Each arsenic atom bonds with 4 neighbours and its 5th electron is set free. Electrons are the majority carriers.':
      p.dop==='p'?'Each boron atom has only 3 electrons, so one bond is left with a hole. Holes are the majority carriers.':
      'Heat breaks a few bonds. Each break makes one free electron and one hole, so nₑ = nₕ = nᵢ.'}}

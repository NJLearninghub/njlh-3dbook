// Model: de Broglie waves (NCERT XII Ch 11). Every moving particle has a wavelength λ = h/p.
//   A charge q of mass m accelerated from rest through V has K = qV and p = √(2mqV), so λ = h/√(2mqV);
//   for an electron λ = 1.227/√V nm (V in volts). Non-relativistic, as in NCERT (good to about 1 % below 10 kV).
//   A ball of mass m at speed v: λ = h/(mv), far too small to notice.
// Constants as NCERT uses them: h = 6.63e-34 J s, e = 1.6e-19 C, me = 9.11e-31 kg, mp = 1.67e-27 kg (alpha 4 mp, charge 2e).
export const supportsReal=false;
export const h=6.63e-34,e=1.6e-19,c=3e8;
export const PART={e:{name:'electron',m:9.11e-31,q:1},p:{name:'proton',m:1.67e-27,q:1},a:{name:'alpha particle',m:4*1.67e-27,q:2}};
export const defaults={part:'e',V:100,mb:150,vb:30};// V in volts, ball mass in g, ball speed in m/s
export const mom=p=>{const P=PART[p.part];return Math.sqrt(2*P.m*P.q*e*p.V)};
export const lam=p=>h/mom(p);// m
export const speed=p=>mom(p)/PART[p.part].m;
export const lamBall=p=>h/(p.mb*1e-3*p.vb);
export const lamElectronNm=V=>1.227/Math.sqrt(V);
export const lamFromKE=(m,KeV)=>h/Math.sqrt(2*m*KeV*e);
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-300?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,'').replace(/^$/,'0'))):(+x.toPrecision(3)).toString()};
export function readouts(p){const L=lam(p),P=PART[p.part];
  return{K:fmt(P.q*p.V)+' eV',v:fmt(speed(p))+' m/s',p:fmt(mom(p))+' kg m/s',lam:fmt(L*1e9)+' nm',lb:fmt(lamBall(p))+' m',
    ratio:fmt(L/lamBall(p)),
    note:`λ = h/p = 6.63 × 10⁻³⁴ / ${fmt(mom(p))} = ${fmt(L*1e9)} nm`+(L<=6e-10&&L>=5e-11?', about the spacing of atoms in a crystal, so a crystal can diffract these '+P.name+'s.':'.')+` The ball’s λ is ${fmt(lamBall(p))} m: nothing could ever measure it.`}}

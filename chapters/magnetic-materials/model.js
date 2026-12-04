// Model: magnetisation of materials (NCERT XII Ch 5, Magnetic properties of materials).
//   Solenoid with a core: H = n I, M = χ H, B = μ0 (H + M) = μ0 μr H, μr = 1 + χ. Magnetising current Im = (μr − 1) I, so B = μ0 n (I + Im).
//   A sphere of linear material in a uniform field B0 (exact solution, beyond the NCERT text): with K = (μr − 1)/(μr + 2),
//   inside B = B0 (1 + 2K) = 3μr/(μr + 2) B0 (uniform); outside B = B0 [x̂ + K a³ (3 (x̂·r̂) r̂ − x̂)/r³] (B0 plus a dipole).
//   A superconductor is a perfect diamagnet: χ = −1, μr = 0, B inside = 0 (Meissner effect).
//   Real χ of dia- and paramagnets is about 10⁻⁵: the drawing uses χ = ±0.6 for them and says so.
export const supportsReal=false;
export const MU0=4*Math.PI*1e-7;
export const MATS=[
  {id:'sc',name:'a superconductor',chi:-1,type:'perfect diamagnet'},
  {id:'bi',name:'bismuth',chi:-1.66e-5,type:'diamagnet'},
  {id:'cu',name:'copper',chi:-9.8e-6,type:'diamagnet'},
  {id:'al',name:'aluminium',chi:2.3e-5,type:'paramagnet'},
  {id:'fe',name:'soft iron (μr = 400 here)',chi:399,type:'ferromagnet'}];
export const defaults={part:'core',n:1000,I:2,mu:400,core:true,mat:'fe'};
export const mat=p=>MATS.find(m=>m.id===p.mat)||MATS[0];
export const muCore=p=>p.core?p.mu:1;
export const H=p=>p.n*p.I;
export const M=p=>(muCore(p)-1)*H(p);
export const B=p=>MU0*muCore(p)*H(p);
export const Bvac=p=>MU0*H(p);
export const Im=p=>(muCore(p)-1)*p.I;
export const Kof=mu=>(mu-1)/(mu+2);
export const insideRatio=mu=>3*mu/(mu+2);
/** drawing permeability: real for ferro and superconductor, ±0.6 for χ about 10⁻⁵ */
export const drawMu=m=>Math.abs(m.chi)<.01?1+Math.sign(m.chi)*.6:1+m.chi;
/** B/B0 at (x,y,z) around a sphere of radius a and permeability mu in a field along x */
export function sphereB(x,y,z,a,mu){const K=Kof(mu),r2=x*x+y*y+z*z;if(r2<a*a)return[1+2*K,0,0];
  const r=Math.sqrt(r2),c=x/r,k=K*a*a*a/(r2*r);return[1+k*(3*c*c-1),k*3*c*y/r,k*3*c*z/r]}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-12?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?3:3)).toString()};
export function readouts(p){
  if(p.part==='core')return{H:fmt(H(p))+' A/m',M:fmt(M(p))+' A/m',B:fmt(B(p))+' T',Bvac:fmt(Bvac(p))+' T',Im:fmt(Im(p))+' A',chi:fmt(muCore(p)-1),
    note:p.core?`The core’s atomic dipoles line up with H and add M = χH. B is μr = ${fmt(p.mu)} times what the coil makes alone.`:'No core: B = μ0 n I, from the current alone.'};
  const m=mat(p),mu=1+m.chi,r=insideRatio(mu);
  return{name:m.name,chi:fmt(m.chi),mur:m.chi===-1?'0':Math.abs(m.chi)<.01?(1+m.chi).toFixed(7):fmt(mu),type:m.type,
    ratio:m.chi===-1?'0 (no field inside)':Math.abs(m.chi)<.01?`1 ${m.chi<0?'−':'+'} ${fmt(Math.abs(r-1))}`:fmt(r),
    note:Math.abs(m.chi)<.01?`Real χ is only ${fmt(m.chi)}: the lines move by about a thousandth of a millimetre. The picture uses χ = ${m.chi<0?'−':'+'}0.6 so you can see which way they bend.`:
      m.chi===-1?'Every field line is pushed out: B = 0 inside. This is the Meissner effect.':'The field lines crowd into the iron. For a sphere the field inside reaches at most 3B0 (shape matters); in a long rod along the field it is about μr B0.'}}

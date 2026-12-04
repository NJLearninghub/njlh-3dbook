// Model: Bohr model of hydrogen (NCERT XII Ch 12 Atoms).
//   Allowed orbits have angular momentum L = nh/2π. Then r_n = n² a0 (a0 = 0.529 Å = 5.29e-11 m), v_n = v1/n (v1 = 2.18e6 m/s),
//   E_n = −13.6/n² eV, with K = −E and U = 2E (U = −27.2 eV in the ground state).
//   A jump from n_i to n_f (lower) emits a photon of hν = E_i − E_f; absorbing that photon makes the reverse jump.
//   λ = hc/ΔE with hc = 1240 eV nm (as NCERT's worked answers use); h = 6.63e-34 J s for ν.
//   de Broglie: 2πr_n = nλ, a whole number of electron waves around the orbit.
//   Series names (Lyman, Balmer, Paschen, Brackett, Pfund) are given for reference; the rationalised book does not list them.
export const supportsReal=false;
export const A0=.529,V1=2.18e6,E1=13.6,HC=1240,h=6.63e-34,e=1.6e-19;
export const defaults={n:1,ni:3,nf:2,deb:0};
export const r=n=>A0*n*n;// Å
export const v=n=>V1/n;
export const E=n=>-E1/(n*n);
export const K=n=>-E(n), U=n=>2*E(n);
export const dE=(a,b)=>E(Math.max(a,b))-E(Math.min(a,b));// eV, positive
export const lam=(a,b)=>HC/dE(a,b);// nm
export const nu=(a,b)=>dE(a,b)*e/h;
export const period=n=>2*Math.PI*r(n)*1e-10/v(n);
export const SERIES=['','Lyman','Balmer','Paschen','Brackett','Pfund'];
export const region=l=>l<380?'ultraviolet':l<=750?'visible':'infrared';
// highest level reached by an electron beam of energy Eb (eV) from the ground state
export const reach=Eb=>{let n=1;while(E(n+1)-E(1)<=Eb&&n<50)n++;return n};
export function rgb(l){if(l<380)return[.6,.45,1];if(l>750)return[.65,.15,.15];let r=0,g=0,b=0;
  if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;return[r,g,b]}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function readouts(p){const n=p.n,a=Math.max(p.ni,p.nf),b=Math.min(p.ni,p.nf),same=a===b,l=same?null:lam(a,b);
  return{r:fmt(r(n))+' Å',v:fmt(v(n))+' m/s',E:fmt(E(n))+' eV',K:fmt(K(n))+' eV',U:fmt(U(n))+' eV',
    dE:same?'–':fmt(dE(a,b))+' eV',lam:same?'–':`${fmt(l)} nm (${region(l)})`,nu:same?'–':fmt(nu(a,b))+' Hz',ser:same?'–':(SERIES[b]||'')+` (ends on n = ${b})`,
    note:same?'Pick two different levels to see the photon between them.':`A jump ${a} → ${b} gives out a photon of ${fmt(dE(a,b))} eV; a photon of exactly that energy lifts the electron ${b} → ${a}.`}}

// Model: diffraction at a single slit (NCERT XII Ch 10). A plane wave of wavelength λ falls on a slit of width a; screen at D.
//   Path difference between the two edges of the slit towards angle θ: a sinθ ≈ a·y/D.
//   Minima at a·y/D = nλ (n = ±1, ±2, …); the central maximum runs from −λD/a to +λD/a, so its width is 2λD/a.
//   Secondary maxima lie roughly midway, at about (n + ½)λD/a (NCERT's approximation), and get much weaker.
//   Intensity (Fraunhofer): I = I0 (sin φ / φ)², φ = π a y /(λ D). With two such slits a distance d apart (Young's experiment
//   with wide slits) the fringes cos²(π d y/(λD)) sit inside this envelope.
// Units: λ in nm, a and d in mm, D in m, y in mm.
export const supportsReal=false;
export const defaults={lam:500,a:.2,D:1,yp:0,two:0,d:1,span:5};
export const phi=(p,y=p.yp)=>Math.PI*p.a*y/(p.lam*p.D)*1e3;
const sinc=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
export const env=(p,y=p.yp)=>sinc(phi(p,y))**2;
export const I=(p,y=p.yp)=>p.two?env(p,y)*Math.cos(Math.PI*p.d*y/(p.lam*p.D)*1e3)**2:env(p,y);// in units of the central peak
export const y1=p=>p.lam*p.D/p.a*1e-3;// first minimum, mm
export const width=p=>2*y1(p);
export const theta1=p=>Math.asin(Math.min(1,p.lam*1e-9/(p.a*1e-3)))*180/Math.PI;
export const edge=(p,y=p.yp)=>p.a*y/(p.D*p.lam)*1e3;// edge-to-edge path difference in wavelengths
export const slitFromMin=(lam,D,y,n=1)=>n*lam*1e-9*D/(y*1e-3)*1e3;// mm
// first secondary maximum: the first positive root of tan φ = φ above π
export function secMax(){let x=4.4;for(let k=0;k<50;k++){const f=Math.tan(x)-x,df=1/Math.cos(x)**2-1;x-=f/df}return x}
export function rgb(l){let r=0,g=0,b=0;
  if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;
  const f=l<420?.3+.7*(l-380)/40:l>700?.3+.7*(780-l)/80:1;return[r*f,g*f,b*f].map(v=>Math.max(0,Math.min(1,v)))}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a===0?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function order(p){const q=edge(p),n=Math.round(q);
  if(Math.abs(q)<.03)return'centre of the central maximum';
  if(n!==0&&Math.abs(q-n)<.03)return`minimum, n = ${Math.abs(n)} (a·y/D = ${Math.abs(n)}λ)`;
  if(Math.abs(q)<1)return'inside the central maximum';return'in a secondary maximum region'}
export function readouts(p){
  return{y1:fmt(y1(p))+' mm',w:fmt(width(p))+' mm',t1:fmt(theta1(p))+'°',edge:fmt(edge(p))+' λ',ip:fmt(I(p)<1e-9?0:I(p)),ord:order(p),
    nIn:p.two?fmt(2*p.d/p.a)+' fringe widths':'–',
    note:p.two?`Two slits of width a, distance d apart: Young’s fringes (β = λD/d = ${fmt(p.lam*p.D/p.d*1e-3)} mm) sit inside the single-slit envelope. The central maximum is 2d/a = ${fmt(2*p.d/p.a)} fringe widths wide.`:
      `First minimum where the edges differ by one wavelength: y₁ = λD/a = ${fmt(y1(p))} mm. The central maximum is twice that, ${fmt(width(p))} mm wide.`}}

// Model: images by spherical mirrors and thin lenses (NCERT XII Ch 9), paraxial rays, Cartesian sign convention:
//   distances from the pole / optical centre, positive along the incident light (left to right), heights positive upward.
//   The object sits on the left at U = −u. Mirror: 1/v + 1/u = 1/f, m = −v/u; concave f < 0, convex f > 0, f = R/2.
//   Thin lens: 1/v − 1/u = 1/f, m = v/u; convex f > 0, concave f < 0. Lens maker (equal radii R): 1/f = ±(n − 1)(2/R).
//   Power P = 1/f (f in metres) in dioptres. Thin lenses in contact: 1/F = 1/f1 + 1/f2, P = P1 + P2.
export const supportsReal=false;
export const KINDS=['cm','vm','cl','dl'];
export const NAME={cm:'concave mirror',vm:'convex mirror',cl:'convex lens',dl:'concave lens'};
export const defaults={kind:'cm',f:7.5,u:10,h:2,maker:false,n:1.55,R:22,f2:0};
export const isLens=p=>p.kind==='cl'||p.kind==='dl';
// signed focal length of the single mirror or lens (cm)
export const f1=p=>{if(isLens(p)&&p.maker){const k=(p.n-1)*2/p.R;return p.kind==='cl'?1/k:-1/k}
  return{cm:-p.f,vm:p.f,cl:p.f,dl:-p.f}[p.kind]};
export const lensMaker=(n,R1,R2)=>1/((n-1)*(1/R1-1/R2));
export const pair=p=>isLens(p)&&p.f2!==0;
// signed focal length of the whole system (two thin lenses in contact when f2 ≠ 0)
export const F=p=>pair(p)?1/(1/f1(p)+1/p.f2):f1(p);
export const U=p=>-p.u;
export const invV=p=>isLens(p)?1/F(p)+1/U(p):1/F(p)-1/U(p);
export const v=p=>{const i=invV(p);return Math.abs(i)<1e-9?Infinity:1/i};
export const m=p=>{const vv=v(p);if(!isFinite(vv))return Infinity;return isLens(p)?vv/U(p):-vv/U(p)};
export const power=p=>100/F(p);
// real image: mirror forms it in front (v < 0), lens behind (v > 0)
export const real=p=>{const vv=v(p);return isFinite(vv)&&(isLens(p)?vv>0:vv<0)};
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return!isFinite(x)?'∞':a<1e-9?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+x.toFixed(a>=100?0:a>=10?1:2):+x.toPrecision(3)).toString()};
export const sgn=x=>(x>0?'+':'')+fmt(x);
export function nature(p){const vv=v(p);if(!isFinite(vv))return'at infinity (rays leave parallel)';const mm=m(p),a=Math.abs(mm);
  return`${real(p)?'real':'virtual'}, ${mm<0?'inverted':'erect'}, ${Math.abs(a-1)<.005?'same size':a>1?'magnified':'diminished'}`}
export function readouts(p){const vv=v(p),side=!isFinite(vv)?'':isLens(p)?(vv>0?' (behind the lens)':' (on the object’s side)'):(vv<0?' (in front of the mirror)':' (behind the mirror)');
  const o={fs:sgn(f1(p))+' cm',u:sgn(U(p))+' cm',v:(isFinite(vv)?sgn(vv)+' cm':'∞')+side,m:isFinite(vv)?sgn(m(p)):'∞',hi:isFinite(vv)?sgn(m(p)*p.h)+' cm':'∞',nat:nature(p),
    P:isLens(p)?sgn(power(p))+' D':null,Fc:pair(p)?sgn(F(p))+' cm':null,R:isLens(p)?null:sgn(2*f1(p))+' cm'};
  o.note=!isFinite(vv)?'The object is at the focus: the rays leave parallel and the image is at infinity.'
    :p.kind==='vm'?'A convex mirror always gives a virtual, erect, smaller image, so it shows a wide view: that is why it is used as a rear-view mirror.'
    :p.kind==='dl'&&!pair(p)?'A concave lens always gives a virtual, erect, smaller image on the same side as the object.'
    :real(p)?'Real image: the rays really meet there, so it can be caught on a screen. It is always inverted.':'Virtual image: the rays only seem to come from it, so no screen can catch it. It is erect.';
  return o}

// Refraction at one spherical surface (NCERT XII Ch 9, Refraction at spherical surfaces and by lenses, Eq. 9.15):
//   n₂/v − n₁/u = (n₂ − n₁)/R,  Cartesian signs from the pole, light travelling left to right (medium n₁ on the left).
// The object sits on the left at U = −u. R > 0 when the centre of curvature C is on the right (the surface bulges towards
// the object: "convex"), R < 0 when C is on the left ("concave"), R = ∞ for a flat surface.
// Magnification m = n₁v/(n₂U) is not derived in NCERT (JEE extra). Lengths in cm.
export const supportsReal=false;
export const SHAPES=['convex','concave','flat'];
export const defaults={u:100,R:20,shape:'convex',n1:1,n2:1.5,h:2};
export const Rs=p=>p.shape==='flat'?Infinity:p.shape==='convex'?p.R:-p.R;
export const U=p=>-p.u;
/** (n₂ − n₁)/R: the surface's power, in cm⁻¹ (0 for a flat surface) */
export const pw=p=>{const r=Rs(p);return isFinite(r)?(p.n2-p.n1)/r:0};
export function v(p){const d=pw(p)+p.n1/U(p);return Math.abs(d)<1e-12?Infinity:p.n2/d}
export function m(p){const vv=v(p);return isFinite(vv)?p.n1*vv/(p.n2*U(p)):Infinity}
/** first focus: object here gives parallel rays in medium 2 (signed position) */
export const f1=p=>{const k=pw(p);return k===0?Infinity:-p.n1/k};
/** second focus: parallel rays from the left meet here (signed position) */
export const f2=p=>{const k=pw(p);return k===0?Infinity:p.n2/k};
export const real=p=>{const vv=v(p);return isFinite(vv)&&vv>0};
const fmt=x=>!isFinite(x)?'∞':Math.abs(x)<.005?'0':(+x.toFixed(Math.abs(x)>=100?0:1)).toString();
export const sgn=x=>(isFinite(x)&&x>0?'+':'')+fmt(x);
export const medium=n=>Math.abs(n-1)<.005?'air':Math.abs(n-1.33)<.006?'water':Math.abs(n-1.5)<.006?'glass':`n = ${n.toFixed(2)}`;
export function nature(p){const vv=v(p);if(!isFinite(vv))return'at infinity';const mm=m(p);return`${real(p)?'real':'virtual'}, ${mm<0?'inverted':'erect'}`}
export function readouts(p){const vv=v(p),r=Rs(p);
  const o={R:isFinite(r)?sgn(r)+' cm':'∞ (flat)',u:sgn(U(p))+' cm',v:isFinite(vv)?`${sgn(vv)} cm ${vv>0?'(in medium 2, past the surface)':'(on the object’s side)'}`:'∞',
    nat:nature(p),f1:sgn(f1(p))+(isFinite(f1(p))?' cm':''),f2:sgn(f2(p))+(isFinite(f2(p))?' cm':''),
    md:`${medium(p.n1)} → ${medium(p.n2)}`};
  o.m=isFinite(vv)?(m(p)>0?'+':'')+m(p).toFixed(2):'∞';
  o.note=p.shape==='flat'?`Flat surface: v = (n₂/n₁)u, so the object seems to be at ${fmt(Math.abs(vv))} cm instead of ${fmt(p.u)} cm.${p.n1>p.n2?' Looking from the rarer side, things under the surface look closer than they are.':''}`
    :!isFinite(vv)?'The object is at the first focus: the rays go on parallel inside medium 2.'
    :real(p)?'Real image: the rays really meet inside medium 2.':'Virtual image: the rays in medium 2 only seem to come from a point on the object’s side.';
  return o}

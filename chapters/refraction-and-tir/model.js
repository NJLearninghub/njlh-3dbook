// Model: refraction at a plane surface and total internal reflection (NCERT XII Ch 9).
//   Snell's law n1 sin i = n2 sin r (n21 = n2/n1 = sin i / sin r). Critical angle (n1 > n2): sin ic = n2/n1; beyond it, total internal reflection.
//   Apparent depth seen from straight above: h′ = h/n. Seen at an angle i in air (beyond NCERT): h′ = h n² cos³i / (n² − sin²i)^{3/2}.
//   Light from a lamp at depth h leaves the surface only inside a circle of radius h tan ic.
//   Optical fibre (core n1, cladding n2): a ray entering the end face at θ refracts to r (sin θ = n1 sin r) and meets the wall at 90° − r;
//   it is trapped if sin(90° − r) > n2/n1, i.e. sin θ < √(n1² − n2²).
export const supportsReal=false;
export const PARTS=['snell','depth','fibre'];
export const defaults={part:'snell',i:30,n1:1,n2:1.5,H:12.5,n:1.33,view:0,cone:false,th:30,nc:1.68,ncl:1.44};
export const D=Math.PI/180;
export const refr=(n1,n2,i)=>{const s=n1*Math.sin(i*D)/n2;return s>1?null:Math.asin(s)/D};
export const crit=(n1,n2)=>n1>n2?Math.asin(n2/n1)/D:null;
export const tir=p=>{const c=crit(p.n1,p.n2);return c!=null&&p.i>c};
export const appDepth=(H,n)=>H/n;
export const appDepthAt=(H,n,i)=>{const s=Math.sin(i*D);return H*n*n*Math.cos(i*D)**3/(n*n-s*s)**1.5};
export const coneR=(H,n)=>H*Math.tan(crit(n,1)*D);
// fibre
export const fr=p=>Math.asin(Math.sin(p.th*D)/p.nc)/D;
export const wallAngle=p=>90-fr(p);
export const fibreCrit=p=>crit(p.nc,p.ncl);
export const trapped=p=>{const c=fibreCrit(p);return c!=null&&wallAngle(p)>c};
export const accept=(nc,ncl)=>{const s=Math.sqrt(Math.max(0,nc*nc-ncl*ncl));return s>=1?90:Math.asin(s)/D};
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return!isFinite(x)?'∞':a<1e-9?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+x.toFixed(a>=100?0:a>=10?1:2):+x.toPrecision(3)).toString()};
export const deg=x=>x==null?'–':(+x.toFixed(2))+'°';
export function readouts(p){
  if(p.part==='snell'){const r=refr(p.n1,p.n2,p.i),c=crit(p.n1,p.n2),T=tir(p);
    return{n21:fmt(p.n2/p.n1),r:T?'none (total internal reflection)':deg(r),ic:c==null?'none (light goes into a denser medium)':deg(c),
      note:T?`i is larger than the critical angle ${deg(c)}: all the light is reflected back into the denser medium.`:p.n2>p.n1?'Into a denser medium the ray bends towards the normal (r < i).':p.n2<p.n1?'Into a rarer medium the ray bends away from the normal (r > i). Raise i past the critical angle.':'Same refractive index: the ray goes straight on.'}}
  if(p.part==='depth'){const a=appDepth(p.H,p.n);return{hp:fmt(a)+' cm',rise:fmt(p.H-a)+' cm',hv:p.view>0?fmt(appDepthAt(p.H,p.n,p.view))+' cm':null,ic:deg(crit(p.n,1)),
      cr:p.cone?fmt(coneR(p.H,p.n))+' cm':null,area:p.cone?fmt(Math.PI*(coneR(p.H,p.n)/100)**2)+' m²':null,
      note:p.cone?'Rays from the lamp that meet the surface beyond the critical angle are totally reflected back: light gets out only through a bright circle.':p.view>0?'Seen at an angle the bottom looks even shallower than h/n (beyond NCERT).':'Seen from straight above, the bottom appears raised to h/n.'}}
  const c=fibreCrit(p),ok=trapped(p);
  return{r:deg(fr(p)),wall:deg(wallAngle(p)),ic:c==null?'none (cladding not rarer)':deg(c),acc:c==null?'–':'0° to '+deg(accept(p.nc,p.ncl)),
    note:c==null?'The cladding must be optically rarer than the core, or nothing is trapped.':ok?'At every bounce the ray meets the wall beyond the critical angle, so it is totally reflected and stays in the core.':'The ray meets the wall at less than the critical angle, so it leaks into the cladding at each bounce.'}}

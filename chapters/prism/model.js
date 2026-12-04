// Model: refraction through a prism of angle A and refractive index n (NCERT XII Ch 9), exact Snell's law at both faces.
//   sin i = n sin r1, r1 + r2 = A, n sin r2 = sin e, deviation δ = i + e − A. Minimum deviation when i = e (r1 = r2 = A/2):
//   n = sin((A + Dm)/2) / sin(A/2). Thin prism: δ ≈ (n − 1)A. No emergence if n sin r2 > 1 (total internal reflection at the second face).
//   White light: n depends on wavelength. Here n(λ) = a + b/λ² fitted to typical crown-glass values (n = 1.515 at 656.3 nm, red;
//   1.533 at 396.9 nm, violet); these two values are typical figures, not checked against the current NCERT print.
export const supportsReal=false;
export const defaults={A:60,n:1.5,i:48.6,white:false,nm:1};
export const D=Math.PI/180;
export const CA=1.50462,CB=.0044705; // λ in μm
export const nCrown=lam=>CA+CB/(lam/1000)**2;
export const COLOURS=[[400,'violet',0x8a3ffc],[440,'indigo',0x4b4bff],[475,'blue',0x2b7de9],[520,'green',0x2e9b5b],[575,'yellow',0xc9a227],[600,'orange',0xe0662a],[680,'red',0xc8433a]];
export const nRel=p=>p.n/p.nm;
// trace at incidence i (deg) for prism angle A, relative index n
export function trace(A,n,i){const s1=Math.sin(i*D)/n;if(s1>1)return{r1:null,r2:null,e:null,delta:null,tir:true,noEntry:true};const r1=Math.asin(s1)/D,r2=A-r1,s=n*Math.sin(r2*D);
  if(Math.abs(s)>1)return{r1,r2,e:null,delta:null,tir:true};const e=Math.asin(s)/D;return{r1,r2,e,delta:i+e-A,tir:false}}
export const dmin=(A,n)=>{const s=n*Math.sin(A/2*D);return s>1?null:2*Math.asin(s)/D-A};
export const iAtMin=(A,n)=>(A+dmin(A,n))/2;
export const nFromDm=(A,Dm)=>Math.sin((A+Dm)/2*D)/Math.sin(A/2*D);
export const thin=(A,n)=>(n-1)*A;
export const crit=n=>n>1?Math.asin(1/n)/D:90;
export const iMin=(A,n)=>{const c=crit(n);return A<=c?0:Math.asin(Math.min(1,n*Math.sin((A-c)*D)))/D};
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return!isFinite(x)?'∞':a<1e-9?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+x.toFixed(a>=100?0:a>=10?1:2):+x.toPrecision(3)).toString()};
export const deg=x=>x==null?'–':(+x.toFixed(2))+'°';
export function readouts(p){const n=p.white?nCrown(589)/p.nm:nRel(p),t=trace(p.A,n,p.i),dm=dmin(p.A,n);
  const o={r1:deg(t.r1),r2:deg(t.r2),e:t.tir?'none (TIR at the second face)':deg(t.e),d:t.tir?'–':deg(t.delta),dm:dm==null?'no emergence at any i':deg(dm),im:dm==null?'–':deg(iAtMin(p.A,n)),
    nb:dm==null?'–':fmt(nFromDm(p.A,dm)),thin:p.A<=15?deg(thin(p.A,n)):null,nr:fmt(n)};
  if(p.white){const tr=trace(p.A,nCrown(680)/p.nm,p.i),tv=trace(p.A,nCrown(400)/p.nm,p.i);o.dr=tr.tir?'–':deg(tr.delta);o.dv=tv.tir?'–':deg(tv.delta);o.disp=tr.tir||tv.tir?'–':deg(tv.delta-tr.delta)}
  o.note=t.tir?`At this i the ray meets the second face beyond the critical angle (${deg(crit(n))}) and is totally reflected: raise i.`
    :p.white?'Violet light has the larger refractive index, so it is bent the most; red is bent the least. The prism spreads white light into colours.'
    :dm!=null&&Math.abs(p.i-iAtMin(p.A,n))<.3?'Minimum deviation: the ray passes through the prism parallel to the base, and i = e.'
    :'Change i and watch δ on the graph: it falls to a minimum and rises again.';
  return o}

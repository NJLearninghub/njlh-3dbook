// Model: Young's double-slit experiment (NCERT XII Ch 10). Two coherent slits a distance d apart, screen a distance D away.
//   Path difference at a point y on the screen (y, d ≪ D): Δ = d·y/D.
//   Bright fringes at Δ = nλ, dark at Δ = (n + ½)λ. Fringe width β = λD/d, angular width θ = λ/d.
//   Intensity for two equal slits, each giving I0 alone: I = 4 I0 cos²(πΔ/λ) (point slits, so no single-slit envelope).
//   In a medium of refractive index n, λ' = λ/n, so β and θ shrink by n.
// Units: λ in nm (in air), d in mm, D in m, y in mm.
export const supportsReal=false;
export const NW=4/3;
export const defaults={lam:500,d:1,D:1,yp:0,med:'air',white:0,one:0,span:5}// span: the screen drawn covers ±span mm;
export const nMed=p=>p.med==='water'?NW:1;
export const lamE=p=>p.lam/nMed(p);// nm, wavelength in the medium
export const beta=p=>lamE(p)*p.D/p.d*1e-3;// mm
export const thetaDeg=p=>lamE(p)*1e-9/(p.d*1e-3)*180/Math.PI;
export const path=(p,y=p.yp)=>p.d*y/p.D*1e3;// nm (geometric)
export const inL=(p,y=p.yp)=>path(p,y)/lamE(p);// path difference in wavelengths
export const I=(p,y=p.yp)=>p.one?1:4*Math.cos(Math.PI*inL(p,y))**2;// in units of I0
export const brightY=(p,n)=>n*beta(p), darkY=(p,n)=>(n+.5)*beta(p);
// wavelength (nm) to an sRGB triple 0..1, a standard piecewise fit; dimmed at the ends of the visible range
export function rgb(l){let r=0,g=0,b=0;
  if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;
  const f=l<420?.3+.7*(l-380)/40:l>700?.3+.7*(780-l)/80:1;return[r*f,g*f,b*f].map(v=>Math.max(0,Math.min(1,v)))}
export const WHITE=[400,425,450,475,500,525,550,575,600,625,650,675,700];
// colour of the screen at y: one wavelength, or the sum over the visible range for white light; 0..1 per channel
export function screenRGB(p,y){if(!p.white){const k=I(p,y)/4,c=rgb(p.lam);return c.map(v=>v*k)}
  const s=[0,0,0];let w=[0,0,0];for(const l of WHITE){const c=rgb(l),k=p.one?.25:Math.cos(Math.PI*path(p,y)*nMed(p)/l)**2;for(let j=0;j<3;j++){s[j]+=c[j]*k;w[j]+=c[j]}}return s.map((v,j)=>v/w[j])}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a===0?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function order(p){if(p.one)return'no fringes (one slit covered)';if(p.white)return'white light: see the screen';
  const q=inL(p),n=Math.round(q),f=Math.abs(q-n);
  if(f<.03)return n===0?'central bright fringe':`bright fringe, n = ${Math.abs(n)}`;
  const m=Math.floor(Math.abs(q)),g=Math.abs(Math.abs(q)-m-.5);if(g<.03)return`dark fringe (Δ = ${m?2*m+1+'λ/2':'λ/2'})`;return'between a bright and a dark fringe'}
export function readouts(p){const b=beta(p);
  return{beta:fmt(b)+' mm',theta:fmt(thetaDeg(p))+'°',lamE:fmt(lamE(p))+' nm',dp:fmt(path(p))+' nm',dpl:p.white?'–':fmt(inL(p))+' λ',
    ip:p.white?'–':fmt(I(p)<1e-9?0:I(p))+' I₀',ord:order(p),n:Math.round(2*p.span/b)+'',
    note:p.one?'With one slit covered the two waves no longer overlap, so there is no interference: the screen is evenly lit by one slit (I₀, against 4I₀ at a bright fringe).':
      p.white?'White light: every colour makes its own fringes. All are bright at the centre, so it is white; just off it blue is dark first, so the edges look reddish. After a few fringes the colours mix back to white.':
      `β = λ′D/d = ${fmt(lamE(p))} nm × ${fmt(p.D)} m ÷ ${fmt(p.d)} mm = ${fmt(b)} mm.`+(p.med==='water'?' In water λ′ = λ/n, so the fringes are closer by 4/3.':'')}}

// Model: alpha-particle scattering by a nucleus (NCERT XII Ch 12 Atoms). Coulomb repulsion between the alpha (charge 2e) and
// the nucleus (Ze), nucleus held fixed. Lengths in femtometres (1 fm = 1e-15 m), energies in MeV.
//   Head-on distance of closest approach: d = k(2e)(Ze)/K = 2Z × 1.44 MeV fm / K   (k e² = 1.44 MeV fm with k = 9e9, e = 1.6e-19).
//   Impact parameter b and scattering angle θ: tan(θ/2) = d/(2b)  (b = d cot(θ/2)/2).
//   Closest approach for impact parameter b: r_min = (d/2)(1 + √(1 + (2b/d)²)).
//   For a beam spread evenly over area, the number scattered per unit solid angle goes as 1/sin⁴(θ/2) (Rutherford).
export const supportsReal=false;
export const KE2=9e9*1.6e-19/1e6*1e15;// k e² in MeV fm = 1.44
export const defaults={K:7.7,Z:79,b:20,beam:1};
export const d0=p=>2*p.Z*KE2/p.K;// fm
export const theta=(p,b=p.b)=>b<=0?180:2*Math.atan(d0(p)/(2*b))*180/Math.PI;// deg
export const rmin=(p,b=p.b)=>d0(p)/2*(1+Math.sqrt(1+(2*b/d0(p))**2));
export const bFor=(p,th)=>d0(p)/2/Math.tan(th*Math.PI/360);
export const ruth=th=>1/Math.sin(th*Math.PI/360)**4;
// Numerical path (pure): start far left at height b moving right with unit speed; acceleration (d/2) r̂ / r² in these units
// (k q1 q2 / m = d K / m = d v²/2). Returns points [x, y] in fm and the final direction angle in degrees.
export function path(p,b=p.b,R=4000,keep=340){const a=d0(p)/2;let x=-Math.sqrt(R*R-b*b),y=b,vx=Math.sqrt(1-2*a/R),vy=0;const pts=[];let rm=1e9;
  const acc=(x,y)=>{const r2=x*x+y*y,r=Math.sqrt(r2),k=a/(r2*r);return[k*x,k*y]};
  for(let s=0;s<200000;s++){const r=Math.hypot(x,y);rm=Math.min(rm,r);const dt=Math.max(.002,Math.min(40,.01*r));
    const [ax1,ay1]=acc(x,y),vx2=vx+ax1*dt/2,vy2=vy+ay1*dt/2,[ax2,ay2]=acc(x+vx*dt/2,y+vy*dt/2),vx3=vx+ax2*dt/2,vy3=vy+ay2*dt/2,[ax3,ay3]=acc(x+vx2*dt/2,y+vy2*dt/2),vx4=vx+ax3*dt,vy4=vy+ay3*dt,[ax4,ay4]=acc(x+vx3*dt,y+vy3*dt);
    x+=dt*(vx+2*vx2+2*vx3+vx4)/6;y+=dt*(vy+2*vy2+2*vy3+vy4)/6;vx+=dt*(ax1+2*ax2+2*ax3+ax4)/6;vy+=dt*(ay1+2*ay2+2*ay3+ay4)/6;
    if(r<keep&&(pts.length===0||Math.hypot(x-pts[pts.length-1][0],y-pts[pts.length-1][1])>2))pts.push([x,y]);if(r>R&&(x*vx+y*vy)>0)break}
  // the asymptotic direction: correct the last velocity for the remaining pull (small at R = 4000 fm)
  return{pts,ang:Math.atan2(vy,vx)*180/Math.PI,v:Math.hypot(vx,vy),rmin:rm}}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null||!isFinite(x))return'–';const a=Math.abs(x);return a<1e-12?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d.replace(/^0+/,''))):(+x.toPrecision(3)).toString()};
export function readouts(p){const t=theta(p);
  return{d:fmt(d0(p))+' fm',th:fmt(t)+'°',rm:fmt(rmin(p))+' fm',b90:fmt(bFor(p,90))+' fm',
    note:p.b<=0?`Head on: the alpha stops ${fmt(d0(p))} fm from the centre, where all its ${fmt(p.K)} MeV has turned into electric potential energy, and comes straight back.`:
      `Impact parameter ${fmt(p.b)} fm: deflected by ${fmt(t)}°. Only alphas aimed within ${fmt(bFor(p,90))} fm of the nucleus bounce back by more than 90°.`}}

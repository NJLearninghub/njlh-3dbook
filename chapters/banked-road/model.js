// A car going round a circular road: level or banked (NCERT XI Ch 4 Laws of Motion, §4.10 Circular motion).
// Pure functions, SI units. Friction f is measured along the road surface, positive DOWN the slope (towards the
// centre), as in NCERT's derivation of the maximum speed.
export const supportsReal=false;
export const g=9.8;
export const defaults={R:20,th:0,mu:.6,v:8,m:1000,showF:true};
const rad=d=>d*Math.PI/180;
/** Optimum speed: the normal force alone supplies mv²/R, no friction needed. */
export const v0=p=>Math.sqrt(p.R*g*Math.tan(rad(p.th)));
/** Highest speed before the car slips outward (Infinity when μ tanθ ≥ 1). */
export function vmax(p){const t=Math.tan(rad(p.th)),d=1-p.mu*t;return d<=1e-12?Infinity:Math.sqrt(p.R*g*(p.mu+t)/d)}
/** Lowest speed before the car slides down the bank (0 when μ ≥ tanθ). Beyond the NCERT text (JEE). */
export function vmin(p){const t=Math.tan(rad(p.th)),n=t-p.mu;return n<=0?0:Math.sqrt(p.R*g*n/(1+p.mu*t))}
/** Forces needed to keep the car on the circle at speed v: from N cosθ − f sinθ = mg and N sinθ + f cosθ = mv²/R. */
export function forces(p){const c=Math.cos(rad(p.th)),s=Math.sin(rad(p.th)),a=p.v*p.v/p.R;
  return{N:p.m*(g*c+a*s),f:p.m*(a*c-g*s),a,F:p.m*a,W:p.m*g}}
/** 'holds' | 'out' (slips up and outward) | 'in' (slides down and inward) */
// (a friction need under 1% of mg counts as none, so a slider set to the nearest step of v₀ still runs friction-free)
export function grip(p){const {N,f,W}=forces(p);if(Math.abs(f)<=p.mu*N+.01*W)return'holds';return f>0?'out':'in'}
const kN=x=>Math.abs(x)>=1000?`${(x/1000).toFixed(2)} kN`:`${x.toFixed(0)} N`;
const ms=v=>isFinite(v)?`${v.toFixed(1)} m/s`:'no limit';
export function readouts(p){const F=forces(p),st=grip(p),need=F.N>0?Math.abs(F.f)/F.N:0;
  const tiny=Math.abs(F.f)<.01*F.W,dir=tiny?'none needed':F.f>0?(p.th?'down the slope':'to the centre'):'up the slope';
  const note=st==='holds'?(tiny?`At ${p.v.toFixed(1)} m/s the road’s push N supplies all of mv²/R. No friction is needed.`
      :`Friction must give ${kN(Math.abs(F.f))} ${dir}. The road can give up to μN = ${kN(p.mu*F.N)}, so the car holds the turn.`)
    :st==='out'?`Too fast: friction would have to give ${kN(F.f)}, but μN is only ${kN(p.mu*F.N)}. The car slips outward.`
    :`Too slow for this bank: friction would have to hold ${kN(-F.f)} up the slope, but μN is only ${kN(p.mu*F.N)}. The car slides down.`;
  return{kmh:p.v*3.6,v0:ms(v0(p)),vmax:ms(vmax(p)),vmin:ms(vmin(p)),F:kN(F.F),N:kN(F.N),f:kN(Math.abs(F.f)),fdir:dir,need,
    state:st==='holds'?'holds the turn':st==='out'?'slips outward':'slides down',note}}

// Model: waves on a string and in a pipe. v = √(T/μ) on a string, v = fλ for any wave, standing waves at f_n = nv/2L on a
// string fixed at both ends, (2n−1)v/4L in a pipe closed at one end and nv/2L in a pipe open at both, beats at |f₁ − f₂|.
// The driven string uses a lightly damped wave number k̃ = k − ic/L so the resonances are tall but finite. Pure functions.
export const supportsReal=false;
export const V0=331;                                   // speed of sound in dry air at 0 °C, m/s (from memory)
export const SLOW=125;                                 // travelling-wave scene runs 125 times slower than life
export const LS=1;                                     // driven string length, m
export const C_DAMP=.03;                               // damping: peak gain 1/sinh(c) ≈ 33
export const A0=1;                                     // driver amplitude, mm
export const defaults={sys:'travel',T:50,mu:5,f:100,end:'fixed',fd:75,Lp:.5,pipe:'closed',n:1,temp:20,f1:256,f2:260,graph:true,slow:false};
export const vString=(T,muG)=>Math.sqrt(T/(muG/1000));
export const lambda=(v,f)=>v/f;
export const fString=(n,v,L=LS)=>n*v/(2*L);
export const vSound=th=>V0*Math.sqrt(1+th/273);
export const fPipe=(kind,n,L,v)=>kind==='closed'?(2*n-1)*v/(4*L):n*v/(2*L);
export const beat=(f1,f2)=>Math.abs(f1-f2);
// ----- complex helpers for the driven string -----
const csin=(a,b)=>[Math.sin(a)*Math.cosh(b),Math.cos(a)*Math.sinh(b)];       // sin(a + ib)
const cdiv=([a,b],[c,d])=>{const q=c*c+d*d;return[(a*c+b*d)/q,(b*c-a*d)/q]};
// complex amplitude (mm) at distance x from the driver; the far end x = L is fixed
export function drivenZ(f,v,x,L=LS){const k=2*Math.PI*f/v,kl=k*L;return cdiv(csin(k*(L-x),-C_DAMP*(L-x)/L),csin(kl,-C_DAMP)).map(q=>q*A0)}
export const drivenY=(f,v,x,ph,L=LS)=>{const[re,im]=drivenZ(f,v,x,L);return re*Math.cos(ph)-im*Math.sin(ph)};
export function drivenMax(f,v,L=LS){let m=0;for(let i=0;i<=400;i++){const z=drivenZ(f,v,i/400*L,L);m=Math.max(m,Math.hypot(z[0],z[1]))}return m}
export const peakGain=()=>1/Math.sinh(C_DAMP);
// ----- pulse with a fixed or free far end (method of images) -----
export const PW=.06;                                   // pulse half-width, m
export const pulseShape=u=>Math.exp(-(u*u)/(PW*PW));
export const pulseY=(x,t,v,end,L=LS,x0=.15)=>pulseShape(x-x0-v*t)+(end==='fixed'?-1:1)*pulseShape(2*L-x-x0-v*t);
// ----- pipe displacement standing wave, x from the open end -----
export function pipeK(kind,n,L){return kind==='closed'?(2*n-1)*Math.PI/(2*L):n*Math.PI/L}
export const pipeS=(kind,n,L,x)=>kind==='closed'?Math.sin(pipeK(kind,n,L)*(L-x)):Math.cos(pipeK(kind,n,L)*x);
export function nodes(kind,n,L){const k=pipeK(kind,n,L),out=[];for(let j=0;j<20;j++){const x=kind==='closed'?L-j*Math.PI/k:(j+.5)*Math.PI/k;if(x>=-1e-9&&x<=L+1e-9)out.push(x)}return out.sort((a,b)=>a-b)}
// nearest string harmonic
export function nearest(f,v){const f1=fString(1,v),n=Math.max(1,Math.round(f/f1));return{n,fn:n*f1,on:Math.abs(f/(n*f1)-1)<.02}}

// ---------- readouts ----------
const f0=v=>Math.round(v),f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){st=st||{};const v=vString(p.T,p.mu);
  if(p.sys==='travel')return{v,lam:lambda(v,p.f),fq:p.f,Tp:1000/p.f,note:`v = √(T/μ) = √(${p.T} / ${p.mu/1000}) = ${f1(v)} m/s. At ${p.f} Hz each wavelength is v/f = ${f2(lambda(v,p.f))} m. The beads only go up and down; the shape moves.`};
  if(p.sys==='pulse')return{v,tr:2*LS/v*1000,note:p.end==='fixed'?'A clamped end pulls the string back down as the pulse arrives, so the pulse returns upside down (a phase change of π).':'A ring free to slide lets the end overshoot, so the pulse returns the right way up.'};
  if(p.sys==='string'){const q=nearest(p.fd,v);return{v,fs1:fString(1,v),fdr:p.fd,lam:lambda(v,p.fd),amp:drivenMax(p.fd,v),note:q.on?`Resonance: ${p.fd} Hz is harmonic ${q.n} (f_n = n·v/2L = ${f1(q.fn)} Hz). ${q.n} loop${q.n>1?'s':''}, ${q.n+1} nodes.`:`Not a natural frequency: the nearest is harmonic ${q.n} at ${f1(q.fn)} Hz. The string barely moves.`}}
  if(p.sys==='pipe'){const vs=vSound(p.temp),f=fPipe(p.pipe,p.n,p.Lp,vs),h=p.pipe==='closed'?2*p.n-1:p.n;
    return{vs,fp:f,fp1:fPipe(p.pipe,1,p.Lp,vs),lam:vs/f,note:`${p.pipe==='closed'?'Closed at one end':'Open at both ends'}, L = ${f2(p.Lp)} m: this is the ${['','1st','2nd','3rd','4th','5th','6th','7th','8th','9th'][h]} harmonic, ${f0(f)} Hz. ${p.pipe==='closed'?'Only odd harmonics fit: a node at the closed end, an antinode at the open end.':'All harmonics fit: antinodes at both open ends.'}`}}
  return{bf:beat(p.f1,p.f2),fav:(p.f1+p.f2)/2,note:`You hear ${f1((p.f1+p.f2)/2)} Hz getting louder and softer ${f0(beat(p.f1,p.f2))} time${beat(p.f1,p.f2)===1?'':'s'} a second.`}}

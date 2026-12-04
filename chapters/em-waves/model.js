// Model: electromagnetic waves (NCERT XII Ch 8).
//   Plane wave along +x in a medium of relative permittivity er (μr = 1): v = 1/√(μ0 ε0 er), c = 1/√(μ0 ε0).
//   Ey = E0 sin(kx − ωt), Bz = B0 sin(kx − ωt), B0 = E0/v, λ = v/f, k = 2π/λ, ω = 2πf.
//   Displacement current: a parallel-plate capacitor (circular plates, radius r, gap d) charged by a steady current I.
//   C = ε0 π r²/d, dV/dt = I/C, id = ε0 dΦE/dt = I. Between the plates, at distance s from the axis (s < r): B = μ0 id s/(2π r²);
//   outside (s ≥ r) and around the wire: B = μ0 I/(2π s).
//   Spectrum bands and wavelength ranges follow NCERT's table of the electromagnetic spectrum.
export const supportsReal=false;
export const MU0=4e-7*Math.PI, EPS0=8.854e-12;
export const c=1/Math.sqrt(MU0*EPS0);
export const defaults={part:'wave',f:25,E0:6.3,er:1,r:12,d:5,I:.15,lg:-6.3};
export const PARTS=['wave','cap','spectrum'];
export const v=p=>c/Math.sqrt(p.er);
export const lam=p=>v(p)/(p.f*1e6);
export const k=p=>2*Math.PI/lam(p);
export const w=p=>2*Math.PI*p.f*1e6;
export const B0=p=>p.E0/v(p);
export const Ey=(p,x,t)=>p.E0*Math.sin(k(p)*x-w(p)*t);
export const Bz=(p,x,t)=>B0(p)*Math.sin(k(p)*x-w(p)*t);
export const Cap=p=>EPS0*Math.PI*(p.r/100)**2/(p.d/100);
export const dVdt=p=>p.I/Cap(p);
export const Id=p=>EPS0*Math.PI*(p.r/100)**2*dVdt(p)/(p.d/100);
export const Bcap=(p,s)=>{const R=p.r/100;return s<R?MU0*Id(p)*s/(2*Math.PI*R*R):MU0*p.I/(2*Math.PI*s)};
// Charging through a resistor (NCERT example): current at time t, then B at distance s inside plates of radius R.
export const Bcharging=({R,C,Rr,V,t,s})=>{const i=V/Rr*Math.exp(-t/(Rr*C));return MU0*i*s/(2*Math.PI*R*R)};
export const BANDS=[
  {name:'gamma rays',lo:-20,hi:-12,made:'radioactive decay of the nucleus',det:'photographic film, Geiger tubes, ionisation chamber',col:0x6a3fb5},
  {name:'X-rays',lo:-12,hi:-9,made:'X-ray tubes or inner shell electrons',det:'photographic film, Geiger tubes, ionisation chamber',col:0x3a6fd8},
  {name:'ultraviolet',lo:-9,hi:Math.log10(400e-9),made:'inner shell electrons in atoms moving from one energy level to a lower level',det:'photocells, photographic film',col:0x8a5cf6},
  {name:'visible light',lo:Math.log10(400e-9),hi:Math.log10(700e-9),made:'electrons in atoms moving from one energy level to a lower level',det:'the eye, photocells, photographic film',col:0x2e9b5b},
  {name:'infrared',lo:Math.log10(700e-9),hi:-3,made:'vibration of atoms and molecules',det:'thermopiles, bolometers, infrared photographic film',col:0xc8433a},
  {name:'microwaves',lo:-3,hi:-1,made:'klystron or magnetron valves',det:'point contact diodes',col:0xe0662a},
  {name:'radio waves',lo:-1,hi:9,made:'rapid acceleration and deceleration of electrons in aerials',det:'receivers’ aerials',col:0xc9a227}];
export const band=lg=>BANDS.find(b=>lg>=b.lo&&lg<b.hi)||BANDS[BANDS.length-1];
const sup=d=>[...d].map(ch=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return!isFinite(x)?'∞':a<1e-30?'0':a>=1e4||a<.01?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+x.toFixed(a>=100?0:a>=10?1:2):+x.toPrecision(3)).toString()};
export const len=m=>m>=1?fmt(m)+' m':m>=1e-2?fmt(m*100)+' cm':m>=1e-3?fmt(m*1000)+' mm':m>=1e-6?fmt(m*1e6)+' μm':m>=1e-9?fmt(m*1e9)+' nm':fmt(m)+' m';
export const hz=f=>f>=1e13?fmt(f)+' Hz':f>=1e12?fmt(f/1e12)+' THz':f>=1e9?fmt(f/1e9)+' GHz':f>=1e6?fmt(f/1e6)+' MHz':f>=1e3?fmt(f/1e3)+' kHz':fmt(f)+' Hz';
export function readouts(p){
  if(p.part==='wave')return{v:fmt(v(p))+' m/s',lam:len(lam(p)),k:fmt(k(p))+' rad/m',w:fmt(w(p))+' rad/s',B0:fmt(B0(p))+' T',ratio:fmt(p.E0/B0(p))+' m/s',
    note:p.er>1?'In a material the wave is slower, v = c/√εr, and its wavelength shorter; the frequency stays the same.':'E and B are at right angles to each other and to the direction of travel, and rise and fall together.'};
  if(p.part==='cap')return{C:fmt(Cap(p)*1e12)+' pF',dV:fmt(dVdt(p))+' V/s',id:fmt(Id(p))+' A',Bin:fmt(Bcap(p,p.r/200))+' T',Bedge:fmt(Bcap(p,p.r/100))+' T',
    note:'No charge crosses the gap, but the changing electric field between the plates acts as a current, id = ε0 dΦE/dt, equal to the current in the wires.'};
  const l=10**p.lg,b=band(p.lg);return{lam:len(l),f:hz(c/l),band:b.name,made:b.made,det:b.det,note:'All of these are the same kind of wave, travelling at c in vacuum; only the wavelength differs.'}}

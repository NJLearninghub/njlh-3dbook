// Relative velocity in two dimensions: rain and an umbrella, a boat crossing a river.
// NCERT XI Ch 3 Motion in a Plane (vector addition). Relative velocity in two dimensions was in the older NCERT text and is
// asked in JEE and NEET; it is not in the current CBSE board theory syllabus.
//   rain:  x is east. Rain falls at vr (down) and the wind gives it a horizontal velocity w; the person moves at vm.
//          Rain relative to the person: (w − vm, −vr). The umbrella tilts by θ = tan⁻¹(|w − vm|/vr) towards where the rain comes from.
//   boat:  the river flows at vw along +x; the boat moves at vb relative to the water, heading φ from straight across (+ = upstream).
//          Velocity over the ground: (vw − vb sinφ, vb cosφ). Time to cross a width W: W/(vb cosφ); drift downstream: (vw − vb sinφ)·t.
export const supportsReal=false;
export const MODES=['rain','boat'];
export const defaults={mode:'rain',vr:30,vm:0,w:0,frame:'ground',vb:4,vw:3,W:1000,phi:0};
const D=Math.PI/180;
export const rainRel=p=>({x:p.w-p.vm,y:-p.vr});
export const tilt=p=>Math.atan2(Math.abs(p.w-p.vm),p.vr)/D;                 // degrees from the vertical
export const relSpeed=p=>Math.hypot(p.w-p.vm,p.vr);
/** umbrella tilts towards +x (east) when the rain, seen by the person, comes from the east */
export const tiltSign=p=>p.w-p.vm<0?1:p.w-p.vm>0?-1:0;
export function boat(p){const s=Math.sin(p.phi*D),c=Math.cos(p.phi*D),vx=p.vw-p.vb*s,vy=p.vb*c,Wk=p.W/1000;
  const t=vy>1e-9?Wk/vy:Infinity;return{vx,vy,v:Math.hypot(vx,vy),t,drift:vx*t*1000}}                     // t in hours, drift in m
export const phiZero=p=>p.vb>p.vw?Math.asin(p.vw/p.vb)/D:null;                                            // heading for no drift
export const tMin=p=>p.W/1000/p.vb;
const ff=(x,dp=1)=>(+x.toFixed(dp)).toString();
export function readouts(p){
  if(p.mode==='rain'){const th=tilt(p),sg=tiltSign(p);
    return{rel:`${ff(relSpeed(p))} m/s`,th:`${ff(th)}°`,dir:th<.05?'straight up':`${ff(th)}° from the vertical, towards the ${sg>0?'east':'west'}`,
      note:th<.05?'The rain falls straight down relative to the person, so the umbrella is held upright.':`The person sees the rain coming at ${ff(th)}° from the vertical: v(rain relative to person) = v(rain) − v(person). Hold the umbrella against it.`}}
  const b=boat(p),pz=phiZero(p),cross=isFinite(b.t);
  return{tc:cross?`${ff(b.t*60)} min`:'never',drift:cross?(Math.abs(b.drift)<.5?'straight across':`${ff(Math.abs(b.drift),0)} m ${b.drift>=0?'downstream':'upstream'}`):'–',vg:`${ff(b.v,2)} km/h`,
    pz:pz==null?'impossible (boat slower than river)':`${ff(pz)}° upstream`,tmin:`${ff(tMin(p)*60)} min`,
    note:!cross?'The boat points too far upstream and never reaches the other bank.':p.phi===0?`Heading straight across gives the shortest time, W/v_b, whatever the current. The current only carries the boat downstream.`
      :`Only the across part of the boat's velocity, v_b cos φ = ${ff(p.vb*Math.cos(p.phi*D),2)} km/h, gets it over the river.`}}

// Model: a rectangular coil of N turns, long sides AB and CD (length L) parallel to the axle, in a uniform field B that
// points from the N pole to the S pole (+x). The axle is along z. φ is the angle between the coil's plane and B
// (φ = 0: coil flat, AB on the right). Each long side feels F = NILB; the two forces form a couple of torque
// NIAB cos φ (NCERT writes NIAB sin θ, θ = angle between the coil's normal and B, θ = 90° − φ).
// With plain connections the current in AB never changes direction, so the torque changes sign every half turn and the
// coil only rocks about the vertical. A split ring (commutator) reverses the current each half turn, so the torque
// keeps one sense: |τ| = NIAB|cos φ|. Near the vertical the brushes sit on the gaps (±GAP) and no current flows.
// Friction: a small static/sliding part TS plus a part ∝ ω that stands in for everything that limits the speed (no back emf).
// Pure functions; checks.js tests them.
export const supportsReal=false;
export const L=.05;                 // length of AB and CD (m)
export const GAP=6;                 // half-width of the commutator gap, degrees either side of vertical
export const J=.015;                // moment of inertia of coil, axle and flywheel (kg m²)
export const C=.1/(Math.PI*Math.PI);// friction torque per rad/s
export const TS=.001;               // static/sliding friction torque (N m): the coil sticks while |τ| < TS
export const defaults={N:50,I:2,B:.2,A:25,phi0:0,ring:'split',rev:false,swap:false,on:true,coils:1,view:'main',field:true,forces:true,dots:true,graph:true,labels:true,slow:false};
const rad=d=>d*Math.PI/180;
export const width=p=>p.A*1e-4/L;                         // AD = BC (m)
export const force=p=>p.N*p.I*L*p.B;                      // on each long side (N)
export const tauMax=p=>p.N*p.I*p.A*1e-4*p.B;              // NIAB (N m)
export const tauAt=(p,phiDeg)=>tauMax(p)*Math.cos(rad(phiDeg)); // couple F·b·cos φ, magnitude for one coil
// sign of the current in A→B for a coil whose AB side is at angle φ (rad). +1: A→B, −1: B→A, 0: brushes on the gaps
export function sense(p,phi){if(p.on===false)return 0;const s=p.rev?-1:1;if(p.ring!=='split')return s;const c=Math.cos(phi);
  return Math.abs(c)<Math.sin(rad(GAP))?0:(c>0?s:-s)}
// signed torque about the axle (+z, toward the viewer). Current A→B runs along −z; F = I L × B pushes AB down.
// Swapping the poles reverses B and so the torque.
export function torque(p,phi){const T=tauMax(p)*(p.swap?-1:1);let t=-T*sense(p,phi)*Math.cos(phi);
  if(p.coils===2){const q=phi+Math.PI/2;t+=-T*sense(p,q)*Math.cos(q)}return t}
export const meanAbsCos=(gapDeg=0)=>2*Math.cos(rad(gapDeg))/Math.PI;  // average of |cos φ| over a turn, gap excluded
export const steadyOmega=p=>Math.max(0,(p.coils===2?2:1)*meanAbsCos(GAP)*tauMax(p)-TS)/C; // rad/s, split ring
export const rpm=w=>w*60/(2*Math.PI);
export const omega0=p=>Math.sqrt(tauMax(p)/J);            // small rocking about the vertical, plain rings
// ---------- readouts ----------
const f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){st=st||{};const phi=st.phi??rad(p.phi0),s=sense(p,phi),tau=st.tau??torque(p,phi);
  const pl=((Math.abs(((phi*180/Math.PI)%180+180)%180)));const plane=pl>90?180-pl:pl;
  const ab=s>0?'A → B':s<0?'B → A':'none (gap)';
  return{F:force(p),Tm:tauMax(p)*1000,tau:Math.abs(tau)*1000,ang:plane,iab:ab,rpm:Math.abs(rpm(st.omega??0)),rss:p.ring==='split'?rpm(steadyOmega(p)):null,turn:Math.abs(tau)/tauMax(p)*100,xon:p.on===false?'switch off':Math.abs(Math.cos(phi))<Math.sin(rad(GAP))?'gap':p.ring!=='split'?'own ring':Math.cos(phi)>0?'P':'Q',
    note:`F = NILB = ${f2(force(p))} N on AB and on CD, in opposite directions. Torque = NIAB cos φ, at most ${f2(tauMax(p)*1000)} mN·m. Coil plane at ${plane.toFixed(0)}° to the field: torque now ${f2(Math.abs(tau)*1000)} mN·m.`+(p.ring==='split'?'':' Plain rings: the current in AB never reverses.')}}

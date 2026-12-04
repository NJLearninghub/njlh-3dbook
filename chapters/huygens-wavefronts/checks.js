import * as M from './model.js';
const P=o=>({...M.defaults,...o}),D=Math.PI/180;
export default [
  {name:'NCERT exercise: 589 nm from air into water (n = 1.33): refracted wavelength 443 nm',got:()=>M.lam2(P({})),want:442.9,tol:.05},
  {name:'… speed in water 2.26 × 10⁸ m/s',got:()=>M.v2(P({}))/1e8,want:2.26,tol:.005},
  {name:'… frequency 5.09 × 10¹⁴ Hz, the same in both media',got:()=>M.freq(P({}))/1e14,want:5.09,tol:.005},
  {name:'… the reflected light keeps 589 nm and 3 × 10⁸ m/s (same medium)',got:()=>M.v1(P({}))/1e8,want:3,tol:1e-12},
  {name:'Snell’s law from the construction: sin i / sin r = v₁/v₂',got:()=>{const p=P({i:40,n1:1,n2:1.5});return Math.sin(40*D)/Math.sin(M.r(p)*D)-M.v1(p)/M.v2(p)},want:0,tol:1e-12,abs:true},
  {name:'the refracted wavefront is tangent to the wavelet from A: AE = AC sin r, CE ⟂ AE',got:()=>{const p=P({i:35}),i=35*D,r=M.r(p)*D,L=4;
     const E=[L*Math.sin(r)*Math.sin(r),-L*Math.sin(r)*Math.cos(r)],CE=[L-E[0],-E[1]];return CE[0]*Math.sin(r)+CE[1]*(-Math.cos(r))},want:0,tol:1e-12,abs:true},
  {name:'… and the time to grow AE in medium 2 equals the time for B to reach C: AE/v₂ = BC/v₁',got:()=>{const p=P({i:35}),L=4;return L*Math.sin(M.r(p)*D)/M.v2(p)-L*Math.sin(35*D)/M.v1(p)},want:0,tol:1e-20,abs:true},
  {name:'water to air: critical angle 48.75°',got:()=>M.crit(P({n1:1.33,n2:1})),want:48.75,tol:.005},
  {name:'beyond the critical angle there is no refracted wave',got:()=>M.r(P({n1:1.33,n2:1,i:55}))===null?1:0,want:1,tol:0},
  {name:'limiting case: normal incidence, no bending',got:()=>M.r(P({i:0})),want:0,tol:1e-12,abs:true}];

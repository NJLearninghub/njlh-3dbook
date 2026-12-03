// Model: the Wheatstone bridge and the metre bridge, solved exactly as a four-node network (Kirchhoff's rules by node potentials).
//   Nodes A, B, C, D. Arms: P = AB, Q = BC, R = AD, S = DC. A galvanometer G joins B and D; a cell (emf E, internal r) joins A and C.
//   Balance (no current in G) when P/Q = R/S, whatever E, r and G are. "swap" puts the cell across BD and G across AC.
//   Metre bridge: the same network with P = X (left gap), Q = Y (right gap, optionally with a shunt in parallel),
//   R and S the two parts of a 100 cm uniform wire either side of the jockey at l cm: R = λl, S = λ(100 − l). Balance: X/Y = l/(100 − l).
export const supportsReal=false;
export const defaults={mode:'wheat',P:10,Q:20,R:15,S:30,G:15,E:10,swap:false,X:8.16,Y:12.5,l:50,xy:false,shunt:false};
export const MODES=['wheat','metre'];
export const MB={wire:2,G:30,E:2,r:1,Rs:12};   // metre bridge: wire 2 Ω for 100 cm, galvanometer 30 Ω, 2 V cell behind 1 Ω, shunt 12 Ω
/** solve the bridge: arms {P,Q,R,S} (Ω), galvanometer G (Ω), cell E (V) with internal r (Ω); swap = cell across BD.
 *  Returns potentials relative to the lowest node, the galvanometer current Ig (A, from B to D, or from A to C when swapped) and arm currents. */
export function bridge({P,Q,R,S},G,E,r,swap=false){
  const g=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],J=[0,0,0,0],add=(a,b,R)=>{const c=1/Math.max(R,1e-9);g[a][a]+=c;g[b][b]+=c;g[a][b]-=c;g[b][a]-=c};
  add(0,1,P);add(1,2,Q);add(0,3,R);add(3,2,S);
  const [sp,sn,m1,m2]=swap?[1,3,0,2]:[0,2,1,3];add(m1,m2,G);const gs=1/Math.max(r,1e-6);add(sp,sn,1/gs);J[sp]+=E*gs;J[sn]-=E*gs;
  // ground sn, solve the other three by Gaussian elimination
  const idx=[0,1,2,3].filter(i=>i!==sn),A=idx.map(i=>[...idx.map(j=>g[i][j]),J[i]]);
  for(let c=0;c<3;c++){let p=c;for(let q=c+1;q<3;q++)if(Math.abs(A[q][c])>Math.abs(A[p][c]))p=q;[A[c],A[p]]=[A[p],A[c]];
    for(let q=0;q<3;q++)if(q!==c){const f=A[q][c]/A[c][c];for(let k=c;k<4;k++)A[q][k]-=f*A[c][k]}}
  const Vn=[0,0,0,0];idx.forEach((i,k)=>Vn[i]=A[k][3]/A[k][k]);const lo=Math.min(...Vn);for(let i=0;i<4;i++)Vn[i]-=lo;
  const [VA,VB,VC,VD]=Vn;
  return{VA,VB,VC,VD,Ig:(Vn[m1]-Vn[m2])/G,IP:(VA-VB)/P,IQ:(VB-VC)/Q,IR:(VA-VD)/R,IS:(VD-VC)/S,Icell:(E-(Vn[sp]-Vn[sn]))*gs}}
export const shuntY=p=>p.shunt?gapR(p)[1]*MB.Rs/(gapR(p)[1]+MB.Rs):gapR(p)[1];
/** resistors in the left and right gaps (before any shunt) */
export const gapR=p=>p.xy?[p.Y,p.X]:[p.X,p.Y];
export const lBalance=p=>{const L=gapR(p)[0],Re=shuntY(p);return 100*L/(L+Re)};
export function solve(p){
  if(p.mode==='metre'){const lam=MB.wire/100,l=Math.min(99.9,Math.max(.1,p.l));
    return bridge({P:gapR(p)[0],Q:shuntY(p),R:lam*l,S:lam*(100-l)},MB.G,MB.E,MB.r,false)}
  return bridge(p,p.G,p.E,0,p.swap)}
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=v=>{if(v==null)return'–';const a=Math.abs(v);return!isFinite(v)?'∞':a<1e-9?'0':a>=1e4||a<.01?v.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(+v.toFixed(a>=100?0:a>=10?1:a>=1?2:3)).toString()};
/** a current as text: mA or μA, "0" when it is below 1 nA */
export const amp=I=>{const a=Math.abs(I);return a<1e-9?'0':a<1e-3?`${fmt(I*1e6)} μA`:a<1?`${fmt(I*1e3)} mA`:`${fmt(I)} A`};
export function readouts(p){const s=solve(p),o={Ig:amp(s.Ig)};
  if(p.mode==='metre'){const l=p.l,[L]=gapR(p),Re=shuntY(p);
    Object.assign(o,{VB:null,VD:null,PQ:null,RS:null,XY:fmt(L/Re),LL:fmt(l/(100-l)),Sbal:null,lbal:fmt(lBalance(p))+' cm',Xcalc:fmt(Re*l/(100-l))+' Ω',Yeff:fmt(Re)+' Ω'});
    o.note=Math.abs(s.Ig)<5e-9?`Null point: ${fmt(L)}/${fmt(Re)} = ${fmt(l)}/${fmt(100-l)}.`:`The galvanometer still deflects: move the jockey ${s.Ig>0?'towards A':'towards C'}.`}
  else{Object.assign(o,{VB:fmt(s.VB)+' V',VD:fmt(s.VD)+' V',PQ:fmt(p.P/p.Q),RS:fmt(p.R/p.S),XY:null,LL:null,Sbal:fmt(p.R*p.Q/p.P)+' Ω',lbal:null,Xcalc:null,Yeff:null});
    o.note=Math.abs(s.Ig)<1e-9?`Balanced: P/Q = R/S = ${fmt(p.P/p.Q)}, so B and D are at the same potential.`:`Unbalanced: B and D differ by ${fmt(s.VB-s.VD)} V, so current flows through the galvanometer.`}
  return o}

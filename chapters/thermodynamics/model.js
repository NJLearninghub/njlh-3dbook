// Model: an ideal gas in a cylinder taken along a path of the four textbook processes. Pressures in kPa and volumes in
// litres, so P·V comes out directly in joules (1 kPa × 1 L = 1 J). nR = P₁V₁/T₁ fixes the amount of gas.
// Every point on a path carries the work done BY the gas so far (W), the change of internal energy (ΔU = nC_vΔT) and
// the heat taken in (Q = ΔU + W, the first law). Pure functions; checks.js tests them.
export const g=9.8;
export const supportsReal=false;
export const R=8.314;
export const GAS={mono:{name:'monatomic (like helium)',short:'monatomic',cv:1.5,gamma:5/3},di:{name:'diatomic (like air)',short:'diatomic',cv:2.5,gamma:1.4}};
export const defaults={sys:'proc',proc:'isobaric',gas:'mono',P1:100,V1:20,T1:300,V2:30,T2:450,Pl:100,Th:500,Tc:300,rev:false,slow:false};
export const nR=p=>p.P1*p.V1/p.T1;                       // J/K
export const moles=p=>nR(p)/R;
export const CARNOT_N=1,CARNOT_VA=10,CARNOT_R=2;          // 1 mol; starts at 10 L; isothermal expansion doubles the volume

// one segment from state A along a process; pt(s) for s in 0..1
export function seg(kind,A,end,nr,gas){const G=GAS[gas],cv=G.cv,ga=G.gamma;let B;
  if(kind==='isobaric')B={V:end.V,P:A.P};
  else if(kind==='isochoric')B={V:A.V,P:end.P??A.P*end.T/A.T};
  else if(kind==='isothermal')B={V:end.V,P:A.P*A.V/end.V};
  else B={V:end.V,P:A.P*Math.pow(A.V/end.V,ga)};
  B.T=B.P*B.V/nr;
  const pt=s=>{let V,P,W;
    if(kind==='isochoric'){V=A.V;P=A.P+(B.P-A.P)*s;W=0}
    else{V=A.V+(B.V-A.V)*s;
      if(kind==='isobaric'){P=A.P;W=A.P*(V-A.V)}
      else if(kind==='isothermal'){P=A.P*A.V/V;W=nr*A.T*Math.log(V/A.V)}
      else{P=A.P*Math.pow(A.V/V,ga);W=cv*nr*(A.T-P*V/nr)}}
    const T=P*V/nr,dU=cv*nr*(T-A.T);return{V,P,T,W,dU,Q:dU+W}};
  const e=pt(1);return{kind,A,B,pt,W:e.W,dU:e.dU,Q:e.Q}}

const NAMES='ABCD';
export function path(p){const gas=p.gas;
  if(p.sys==='carnot'){const G=GAS[gas],nr=CARNOT_N*R,k=Math.pow(p.Th/p.Tc,1/(G.gamma-1));
    const A={V:CARNOT_VA,T:p.Th},B={V:CARNOT_VA*CARNOT_R,T:p.Th},C={V:B.V*k,T:p.Tc},D={V:A.V*k,T:p.Tc};for(const s of[A,B,C,D])s.P=nr*s.T/s.V;
    const order=p.rev?[[A,D,'adiabatic'],[D,C,'isothermal'],[C,B,'adiabatic'],[B,A,'isothermal']]:[[A,B,'isothermal'],[B,C,'adiabatic'],[C,D,'isothermal'],[D,A,'adiabatic']];
    const names=p.rev?['A','D','C','B']:['A','B','C','D'];
    return{nr,states:{A,B,C,D},names,segs:order.map(([X,Y,kind])=>seg(kind,{...X},Y,nr,gas))}}
  const nr=nR(p),A={V:p.V1,P:p.P1,T:p.T1};
  if(p.sys==='cycle'){const B={V:p.V2,P:p.P1},C={V:p.V2,P:p.Pl},D={V:p.V1,P:p.Pl};for(const s of[B,C,D])s.T=s.P*s.V/nr;
    const kind=(X,Y)=>X.V===Y.V?'isochoric':'isobaric';
    const order=p.rev?[[A,D],[D,C],[C,B],[B,A]]:[[A,B],[B,C],[C,D],[D,A]];
    return{nr,states:{A,B,C,D},names:p.rev?['A','D','C','B']:['A','B','C','D'],segs:order.map(([X,Y])=>seg(kind(X,Y),{...X},Y,nr,gas))}}
  const end=p.proc==='isochoric'?{T:p.T2}:{V:p.V2},s=seg(p.proc,A,end,nr,gas);
  return{nr,states:{A,B:s.B},names:['A','B'],segs:[s]}}
export function totals(p){const ph=path(p),W=ph.segs.reduce((a,s)=>a+s.W,0),Qin=ph.segs.reduce((a,s)=>a+Math.max(s.Q,0),0),Qout=ph.segs.reduce((a,s)=>a+Math.max(-s.Q,0),0),dU=ph.segs.reduce((a,s)=>a+s.dU,0);
  return{W,Qin,Qout,dU,Q:Qin-Qout,eta:Qin?W/Qin:0,carnot:1-p.Tc/p.Th,cop:p.Tc/(p.Th-p.Tc)}}
// a point a fraction u of the way round the whole path (each segment gets an equal share), with running totals
export function at(p,u,ph=path(p)){const n=ph.segs.length,x=Math.min(Math.max(u,0),1)*n,i=Math.min(Math.floor(x),n-1),s=ph.segs[i],q=s.pt(x-i);
  let W=q.W,Qin=Math.max(q.Q,0),Qout=Math.max(-q.Q,0);for(let j=0;j<i;j++){const t=ph.segs[j];W+=t.W;Qin+=Math.max(t.Q,0);Qout+=Math.max(-t.Q,0)}
  const T0=ph.segs[0].A.T??ph.segs[0].A.P*ph.segs[0].A.V/ph.nr;
  return{...q,i,seg:s,Wtot:W,Qin,Qout,dUtot:GAS[p.gas].cv*ph.nr*(q.T-T0)}}

// ---------- readouts ----------
const f0=v=>Math.round(v),f1=v=>(+v).toFixed(1);
const KIND={isobaric:'constant pressure',isochoric:'constant volume',isothermal:'constant temperature',adiabatic:'no heat in or out'};
export function readouts(p,mode,st){st=st||{};const u=st.u??0,q=at(p,u),T=totals(p);
  if(p.sys==='proc'){const s=path(p).segs[0];
    return{Pr:q.P,Vr:q.V,Tr:q.T,Wr:q.W,Qr:q.Q,Ur:q.dU,note:`${p.proc[0].toUpperCase()+p.proc.slice(1)} (${KIND[p.proc]}), ${GAS[p.gas].short} gas: W = ${f0(s.W)} J, ΔU = ${f0(s.dU)} J, so Q = ΔU + W = ${f0(s.Q)} J.`}}
  if(p.sys==='cycle')return{Pr:q.P,Vr:q.V,Wn:q.Wtot,Wc:T.W,Qi:T.Qin,eta:T.eta*100,note:p.rev?`Run anticlockwise the cycle takes in ${f0(-T.W)} J of work: it is a refrigerator, not an engine.`:`Clockwise: net work = enclosed area = (${p.P1} − ${p.Pl}) kPa × (${p.V2} − ${p.V1}) L = ${f0(T.W)} J. Heat taken in ${f0(T.Qin)} J, so efficiency ${f1(T.eta*100)}%.`};
  return{Tr:q.T,Q1:p.rev?T.Qout:T.Qin,Q2:p.rev?T.Qin:T.Qout,Wc:Math.abs(T.W),eta:T.carnot*100,cop:T.cop,note:p.rev?`Run backwards it pumps ${f0(T.Qin)} J out of the cold side for ${f0(-T.W)} J of work: COP = T₂/(T₁ − T₂) = ${(T.cop).toFixed(2)}.`:`Q₁ = ${f0(T.Qin)} J in at ${p.Th} K, Q₂ = ${f0(T.Qout)} J out at ${p.Tc} K, W = ${f0(T.W)} J. η = 1 − T₂/T₁ = ${f1(T.carnot*100)}%.`}}

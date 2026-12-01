// Model: thermal expansion (rod, bimetal strip), heating curve with latent heats, calorimetry (method of mixtures),
// conduction through two bars in series, Newton's law of cooling. Pure functions, SI units inside (°C where noted).
export const g=9.8;
export const supportsReal=false;
// α (per K), c (J/kg K), K (W/m K). From memory: check against NCERT Tables 10.1, 10.3 and 10.5 and the worked examples.
export const MAT={
  alu:{name:'aluminium',alpha:2.5e-5,c:900,K:205,color:0xb9bec6},
  brass:{name:'brass',alpha:1.8e-5,c:380,K:109,color:0xd9a43a},
  copper:{name:'copper',alpha:1.7e-5,c:386,K:385,color:0xc8743a},
  iron:{name:'iron',alpha:1.2e-5,c:450,K:79,color:0x6f7480},
  lead:{name:'lead',alpha:2.9e-5,c:128,K:35,color:0x5a6070}};
export const C_ICE=2100,C_WATER=4186,LF=3.33e5,LV=22.6e5;   // J/kg K and J/kg
export const defaults={sys:'rod',
  mat:'iron',L0:1,dT:100,                  // rod: length (m), temperature rise (K); dT is also the bimetal's change
  mi:100,Pw:1000,                          // heating curve: mass of ice (g) starting at −20 °C, heater power (W)
  cm:'alu',m1:47,mw:250,                    // calorimetry: metal, its mass (g) at 100 °C; water (g) at 20 °C in a 140 g copper can
  b1:'iron',b2:'brass',Th:100,             // conduction: hot-end bar, cold-end bar, hot-end temperature (°C); cold end 0 °C
  T0:90,Ts:20,kc:Math.log(74/66)/2,        // cooling: start (°C), room (°C), constant k (per minute)
  graph:false,slow:false};

// ---------- 1. linear expansion ----------
export const rod=p=>{const a=MAT[p.mat].alpha;return{dL:a*p.L0*p.dT,a,gamma:3*a}};
// ---------- 2. bimetal strip (equal thickness and stiffness, Timoshenko): 1/R = 3 Δα ΔT / 2h ----------
export const STRIP_L=.1,STRIP_H=1e-3;
export function bimetal(p){const da=MAT.brass.alpha-MAT.iron.alpha,k=1.5*da*p.dT/STRIP_H;return{da,k,R:k?1/k:Infinity,tip:k*STRIP_L*STRIP_L/2}}
// ---------- 3. heating curve: ice at −20 °C to all steam at 100 °C ----------
export const T_START=-20;
export function stages(p){const m=p.mi/1e3,q=[m*C_ICE*(0-T_START),m*LF,m*C_WATER*100,m*LV];return{m,q,total:q.reduce((a,b)=>a+b,0)}}
/** State after heat Q (J): temperature, what fraction of ice melted and of water boiled, and the stage 0..4. */
export function heatState(p,Q){const s=stages(p);let r=Q;
  if(r<s.q[0])return{T:T_START+r/(s.m*C_ICE),melt:0,boil:0,stage:0};r-=s.q[0];
  if(r<s.q[1])return{T:0,melt:r/s.q[1],boil:0,stage:1};r-=s.q[1];
  if(r<s.q[2])return{T:r/(s.m*C_WATER),melt:1,boil:0,stage:2};r-=s.q[2];
  if(r<s.q[3])return{T:100,melt:1,boil:r/s.q[3],stage:3};return{T:100,melt:1,boil:1,stage:4}}
// ---------- 4. calorimetry ----------
export const CAN_M=.14,CAN_C=386,T_HOT=100,T_COLD=20;
export function mix(p){const C1=p.m1/1e3*MAT[p.cm].c,C2=p.mw/1e3*C_WATER+CAN_M*CAN_C,Tf=(C1*T_HOT+C2*T_COLD)/(C1+C2);return{C1,C2,Tf,Q:C1*(T_HOT-Tf)}}
/** Specific heat from a measured final temperature (the textbook's way round). */
export const cFrom=(m1,mw,Tf,cw=C_WATER)=>(mw*cw+CAN_M*CAN_C)*(Tf-T_COLD)/(m1*(T_HOT-Tf));
// ---------- 5. conduction: two bars 0.1 m long, 0.02 m² section, in series ----------
export const BAR_L=.1,BAR_A=.02;
export function bars(p){const K1=MAT[p.b1].K,K2=MAT[p.b2].K,g1=K1*BAR_A/BAR_L,g2=K2*BAR_A/BAR_L,Tj=(g1*p.Th+g2*0)/(g1+g2),H=g1*(p.Th-Tj),Keq=2*BAR_L/(BAR_L/K1+BAR_L/K2);
  return{K1,K2,Tj,H,Keq}}
// ---------- 6. Newton's law of cooling ----------
export const cool=(p,tmin)=>p.Ts+(p.T0-p.Ts)*Math.exp(-p.kc*tmin);
export const coolRate=(p,T)=>p.kc*(T-p.Ts);              // °C per minute
export const COOL_MIN=40;                                // the run covers 40 minutes

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
export function readouts(p,mode,st){st=st||{};
  if(p.sys==='rod'){const r=rod(p);return{dl:r.dL*1e3,al:r.a*1e6,note:`ΔL = αL₀ΔT = ${r.a*1e6} × 10⁻⁶ × ${p.L0} × ${p.dT} = ${f3(r.dL*1e3)} mm. The rod is drawn 100 times longer than its stretch would look.`}}
  if(p.sys==='bimetal'){const b=bimetal(p);return{tip:b.tip*1e3,Rb:Number.isFinite(b.R)?Math.abs(b.R):null,note:p.dT>0?`Brass grows ${f1(MAT.brass.alpha/MAT.iron.alpha)} times as much as iron, so the strip curls with brass on the outside. Tip moves ${f2(b.tip*1e3)} mm.`:p.dT<0?'Cooled, the brass shrinks more, so the strip curls the other way: brass on the inside.':'No temperature change: the strip is straight.'}}
  if(p.sys==='heat'){const s=stages(p),q=st.Q??0,h=heatState(p,q);
    return{Th2:h.T,Qk:q/1e3,tsec:q/p.Pw,note:['Warming the ice: Q = mcΔT.','Melting at 0 °C: the heat goes into L_f, not into temperature.','Warming the water: c of water is twice that of ice, so the slope is gentler.','Boiling at 100 °C: L_v is ${x} times L_f.'.replace('${x}',f1(LV/LF)),'All boiled away.'][h.stage]+` Stage heats: ${s.q.map(x=>f1(x/1e3)).join(', ')} kJ.`}}
  if(p.sys==='calor'){const m=mix(p);return{Tm:st.Tm??T_HOT,Tw:st.Tw??T_COLD,Tf:m.Tf,note:`Heat lost by the ${MAT[p.cm].name} = heat gained by water and can: ${f1(m.C1)}(100 − T) = ${f1(m.C2)}(T − 20), so T = ${f2(m.Tf)} °C.`}}
  if(p.sys==='conduct'){const b=bars(p);return{Tj:b.Tj,Hc:b.H,Ke:b.Keq,note:`The same heat current ${f1(b.H)} W flows through both bars, so the poorer conductor (smaller K) needs the steeper temperature drop. Junction: ${f1(b.Tj)} °C.`}}
  const tm=st.tm??0,T=cool(p,tm);return{Tc:T,tmin:tm,rate:coolRate(p,T),note:`dT/dt = −k(T − T_s). At ${f1(T)} °C it loses ${f2(coolRate(p,T))} °C per minute; the gap to the room halves every ${f1(Math.LN2/p.kc)} min.`}}

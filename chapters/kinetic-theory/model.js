// Model: kinetic theory of an ideal gas. Real-gas numbers (speeds in m/s, energies in joules) come from the formulas;
// the world moves a few hundred stand-in molecules in a box at a slowed-down speed and measures pressure, speeds,
// energies and free paths from what they actually do. VSCALE turns a simulated speed into a real one (it is the same
// for every gas and temperature, because both scale as √(T/M)).
export const g=9.8;
export const supportsReal=false;
export const R=8.314,kB=1.380649e-23,NA=6.022e23;
export const GAS={H2:{name:'hydrogen',M:2,f:5,color:0xe8e4da},He:{name:'helium',M:4,f:3,color:0xf2b84b},N2:{name:'nitrogen',M:28,f:5,color:0x5c8fd6},O2:{name:'oxygen',M:32,f:5,color:0xd9573d},CO2:{name:'carbon dioxide',M:44,f:5,color:0x6f7480}};
export const ORDER=['N2','O2','CO2','He','H2'];
export const defaults={sys:'box',gas:'N2',N:100,T:300,Lx:4,d:.2,graph:true,slow:false};
export const LY=3,LZ=3,S0=1.6,M0=28;       // box height and depth; σ of one velocity component for N₂ at 300 K (box units per s)
export const sigma=(T,M)=>S0*Math.sqrt(T/300*M0/M);         // simulated σ (per component)
export const mSim=M=>M/M0;                                    // simulated mass
export const vrms=(T,M)=>Math.sqrt(3*R*T/(M/1e3));            // m/s
export const vmean=(T,M)=>Math.sqrt(8*R*T/(Math.PI*M/1e3));
export const vp=(T,M)=>Math.sqrt(2*R*T/(M/1e3));
export const VSCALE=vrms(300,M0)/(S0*Math.sqrt(3));           // real m/s per box unit per s
export const maxwell=(v,T,M)=>{const a=M/1e3/(2*R*T);return 4*Math.PI*Math.pow(a/Math.PI,1.5)*v*v*Math.exp(-a*v*v)};   // per (m/s)
export const keAvg=T=>1.5*kB*T;                               // J per molecule
export const pRatio=p=>(p.N/100)*(p.T/300)/(p.Lx/4);          // P/P₀, P₀ = 100 molecules, 300 K, Lx = 4
export const pSimTheory=(N,T,Lx)=>N*S0*S0*(T/300)/(Lx*LY*LZ); // N m σ²/V in box units (independent of the gas)
export const mfp=(d,n)=>1/(Math.SQRT2*Math.PI*d*d*n);
export const D_N2=3.7e-10;                                    // m, from memory (please check)
export const nSTP=101325/(kB*273.15);
export const cv=f=>f/2*R,cp=f=>f/2*R+R,gamma=f=>(f+2)/f;
export const dT=(Q,f,n=1)=>Q/(n*cv(f));
export const HEAT_Q=1000;
// a mixture started with equal speed spreads settles at the temperature that shares the total energy equally
export const mixFinal=(T,M1,M2)=>{const e1=1,e2=M2/M1;return T*(e1+e2)/2};   // species 2 starts with the speeds of species 1 at T

// ---------- readouts ----------
const f0=v=>Math.round(v),f2=v=>(+v).toFixed(2);
export function readouts(p,mode,st){st=st||{};const G=GAS[p.gas];
  if(p.sys==='box')return{Pm:st.Pm??null,Pt:pRatio(p),Tr:st.Tm??p.T,note:`Theory: P ∝ NT/V, so P = ${f2(pRatio(p))} P₀ (P₀: 100 molecules at 300 K in the starting box). The measured value comes from the wall hits and wobbles around it.`};
  if(p.sys==='speeds')return{vr:vrms(p.T,G.M),vm:vmean(p.T,G.M),vpk:vp(p.T,G.M),vms:st.vms??null,note:`${G.name[0].toUpperCase()+G.name.slice(1)} at ${p.T} K: v_rms = √(3RT/M) = ${f0(vrms(p.T,G.M))} m/s. Most probable < mean < rms: ${f0(vp(p.T,G.M))} < ${f0(vmean(p.T,G.M))} < ${f0(vrms(p.T,G.M))}.`};
  if(p.sys==='mix')return{k1:st.k1??null,k2:st.k2??null,kt:keAvg(mixFinal(p.T,GAS.N2.M,GAS.He.M))*1e21,note:`Both start with the same speeds, so each helium atom has 1/7 of a nitrogen molecule’s energy. Collisions share it out until both average (3/2)kT, at ${f0(mixFinal(p.T,GAS.N2.M,GAS.He.M))} K.`};
  if(p.sys==='mfp'){const n=p.N/(p.Lx*LY*LZ);return{lm:st.lm??null,lt:mfp(p.d,n),nc:st.nc??0,note:`λ = 1/(√2 π d² n) = ${f2(mfp(p.d,n))} box units. In air at 0 °C and 1 atm: about ${f0(mfp(D_N2,nSTP)*1e9)} nm.`}}
  const T=st.Tm??p.T;return{Tr:T,ff:G.f,Cv:cv(G.f),gm:gamma(G.f),dTq:dT(HEAT_Q,G.f),note:`${G.f} degrees of freedom, each with ½kT: C_v = (f/2)R = ${f2(cv(G.f))} J/mol K, γ = ${f2(gamma(G.f))}. 1000 J into 1 mol raises T by ${f2(dT(HEAT_Q,G.f))} K.`}}

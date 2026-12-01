// Gravitation: a planet on an ellipse round the Sun (Kepler's three laws), a body lifted above or lowered below the Earth's
// surface (g with height and depth), Newton's cannon fired sideways from the ground (orbit speed, escape speed) and a
// satellite in a circular orbit (period, energy). Pure functions, no three.js. SI units unless a name says otherwise.
export const G=6.67e-11,g=9.8,R=6.4e6;        // NCERT values: g = 9.8 m/s², R = 6400 km
export const GM=g*R*R;                          // GM = gR² ≈ 4.01 × 10¹⁴ m³/s²
export const ME=GM/G;                           // mass of the Earth ≈ 6.0 × 10²⁴ kg
export const DAY=86164;                         // one turn of the Earth (sidereal day, 23 h 56 min)
export const vSpin=2*Math.PI*R/DAY;             // speed of the ground at the equator ≈ 0.47 km/s
export const supportsReal=true;
export const H0=1e5,R0=R+H0;                   // the cannon sits on a 100 km tower, above the air (fired from the ground, any speed below orbit speed hits at once)
export const realNote=`Earth turns: the tower top at the equator moves ${(vSpin*R0/R/1e3).toFixed(2)} km/s east (cannon); no air`;
export const defaults={sys:'kepler',a:1.6,e:.6,earth:false,
  W:63,x:1.5,
  v:7.92,
  h:400,ms:200,
  graph:false,slow:false};

// ---------- 1. Kepler: one planet round the Sun. Units: AU and years, so GM_sun = 4π² AU³/yr² ----------
export const GMS=4*Math.PI**2;
export const AUYR=1.496e8/3.156e7;              // 1 AU/yr in km/s (≈ 4.74)
/** T² = (4π²/GM)a³; with GM = 4π² this is T = a^1.5 years. */
export const period=a=>Math.sqrt(4*Math.PI**2*a**3/GMS);
/** Position and velocity at time t (years) on an ellipse with the Sun at the focus (origin); starts at perihelion. */
export function kep(p,t){const a=p.a,e=p.e,b=a*Math.sqrt(1-e*e),T=period(a),n=2*Math.PI/T,Mn=n*t,Mr=((Mn%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
  let E=e>.8?Math.PI:Mr;for(let i=0;i<50;i++){const d=(E-e*Math.sin(E)-Mr)/(1-e*Math.cos(E));E-=d;if(Math.abs(d)<1e-14)break}
  const c=Math.cos(E),s=Math.sin(E),Ed=n/(1-e*c),x=a*(c-e),y=b*s,vx=-a*s*Ed,vy=b*c*Ed;
  return{t,x,y,vx,vy,r:a*(1-e*c),v:Math.hypot(vx,vy),T,E:E+(Mn-Mr),areal:.5*n*a*b}}
/** Area swept by the line Sun–planet between t0 and t1 (numerical, from the positions only). */
export function swept(p,t0,t1,N=4000){let A=0,q=kep(p,t0);for(let i=1;i<=N;i++){const r=kep(p,t0+(t1-t0)*i/N);A+=.5*(q.x*r.y-r.x*q.y);q=r}return A}
export function kepFacts(p){const a=p.a,e=p.e,T=period(a);return{T,rp:a*(1-e),ra:a*(1+e),vp:2*Math.PI*a/T*Math.sqrt((1+e)/(1-e)),va:2*Math.PI*a/T*Math.sqrt((1-e)/(1+e)),area:Math.PI*a*a*Math.sqrt(1-e*e)}}

// ---------- 2. g with height and depth. x = r/R (distance from the centre in Earth radii) ----------
/** Outside: g R²/r² (inverse square). Inside a uniform Earth: only the mass nearer the centre pulls, g r/R. */
export const gAt=x=>x>=1?g/(x*x):g*Math.max(x,0);
export const weightAt=(W,x)=>W*gAt(x)/g;
export const SWEEP=3;                           // the sweep runs from the centre out to 3R

// ---------- 3. Newton's cannon: fired sideways from the top of a 100 km tower (to the left on screen = east on Earth), no air ----------
export const vOrbit=(r=R)=>Math.sqrt(GM/r);
export const vEsc=(r=R)=>Math.sqrt(2*GM/r);
export const FAR=6;                             // stop drawing once the ball is 6R from the centre
/** RK4 in the plane. v in km/s relative to the tower; real mode adds the tower top's own speed. Returns the sampled path. */
export function cannon(p,mode='ideal',dt=4){const vs=p.v*1e3+(mode==='real'?vSpin*R0/R:0),eps=vs*vs/2-GM/R0,a=-GM/(2*eps),bound=eps<-1;   // within 1 J/kg of zero counts as escape (rounding at exactly 11.2 km/s)
  const P=bound?2*Math.PI*Math.sqrt(a**3/GM):Infinity,tMax=Math.min(bound?P:Infinity,4.5e4);
  let s=[0,R0,-vs,0],t=0;const out=[{t:0,x:0,y:R0,r:R0,v:vs,vx:-vs,vy:0}];let fate=bound?(Math.abs(vs-vOrbit(R0))<5?'circle':'ellipse'):'escape';
  const f=([x,y,vx,vy])=>{const r3=Math.hypot(x,y)**3;return[vx,vy,-GM*x/r3,-GM*y/r3]};
  const add=(u,k,h)=>u.map((v,i)=>v+k[i]*h);
  for(let i=1;t<tMax-1e-9;i++){const h=Math.min(dt,tMax-t),k1=f(s),k2=f(add(s,k1,h/2)),k3=f(add(s,k2,h/2)),k4=f(add(s,k3,h));
    const n=s.map((v,j)=>v+h/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j])),rn=Math.hypot(n[0],n[1]);
    if(rn<R){const r0=Math.hypot(s[0],s[1]),u=(r0-R)/(r0-rn),m=s.map((v,j)=>v+(n[j]-v)*u);t+=h*u;s=m;fate='crash';
      out.push({t,x:s[0],y:s[1],r:R,v:Math.hypot(s[2],s[3]),vx:s[2],vy:s[3]});break}
    s=n;t+=h;if(i%5===0||t>=tMax-1e-9)out.push({t,x:s[0],y:s[1],r:rn,v:Math.hypot(s[2],s[3]),vx:s[2],vy:s[3]});
    if(rn>FAR*R){if(fate!=='escape')fate='away';break}}
  return{pts:out,fate,vs,eps,tEnd:t,period:P,apo:bound?a*2-R0:Infinity}}
export function at(path,t){if(t<=path[0].t)return{...path[0]};if(t>=path.at(-1).t)return{...path.at(-1)};let lo=0,hi=path.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(path[m].t<=t)lo=m;else hi=m}const a=path[lo],b=path[hi],u=(t-a.t)/(b.t-a.t),o={};for(const k in a)o[k]=a[k]+(b[k]-a[k])*u;return o}
/** Highest point of a ball fired straight up at v (m/s): energy conservation with the inverse-square pull. */
export const riseHeight=v=>v*v*R/(2*g*R-v*v);

// ---------- 4. satellite in a circular orbit at height h (km), mass ms (kg) ----------
export function sat(p){const r=R+p.h*1e3,v=Math.sqrt(GM/r),T=2*Math.PI*r/v,K=.5*p.ms*v*v,U=-GM*p.ms/r;return{r,v,T,K,U,E:K+U}}
/** Height at which one orbit takes one turn of the Earth (geostationary). */
export const hGeo=Math.cbrt(GM*DAY*DAY/(4*Math.PI**2))-R;

// ---------- readouts ----------
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),km=v=>Math.round(v/1e3).toLocaleString('en-IN');
const fate={crash:'falls back and hits the ground',circle:'goes round in a circle at the height of the tower',ellipse:'goes round on an ellipse and comes back to the cannon',escape:'never comes back: it escapes',away:'goes far out on a huge ellipse'};
export function readouts(p,mode,st){st=st||{};const real=mode==='real';
  if(p.sys==='kepler'){const k=kepFacts(p),q=st.r!==undefined?st:kep(p,0);
    return{rk:q.r,vk:q.v*AUYR,Tk:k.T,ak:q.areal,vr:k.vp/k.va,note:`Closest ${f2(k.rp)} AU, farthest ${f2(k.ra)} AU. Speed there: ${f1(k.vp*AUYR)} and ${f1(k.va*AUYR)} km/s, a ratio of ${f2(k.vp/k.va)} = r_far/r_near. The line to the Sun sweeps equal areas in equal times.`}}
  if(p.sys==='g'){const x=st.xr!==undefined?st.xr:p.x,w=weightAt(p.W,x),hkm=(x-1)*R/1e3;
    return{xr:x,gx:gAt(x),Wx:w,dk:Math.abs(hkm),note:x>=1?`${hkm>0?`${km((x-1)*R)} km up`:'On the ground'}: r = ${f2(x)}R, so g = 9.8/${f2(x)}² = ${f2(gAt(x))} m/s² and the pull is ${f1(w)} N.`:`${km((1-x)*R)} km down: only the Earth inside r pulls, so g = 9.8 × ${f2(x)} = ${f2(gAt(x))} m/s² and the pull is ${f1(w)} N.`}}
  if(p.sys==='cannon'){const c=st.fate?st:cannon(p,mode),q=st.x!==undefined?st:c.pts[0];
    return{vg:p.v,vs:c.vs/1e3,alt:(q.r-R)/1e3,vn:q.v/1e3,ep:c.eps/1e6,note:`Fired at ${f2(p.v)} km/s${real?` + ${f2(vSpin*R0/R/1e3)} km/s from the turning Earth = ${f2(c.vs/1e3)} km/s`:''}, the ball ${fate[c.fate]}. At the tower top (100 km up) orbit speed is ${f2(vOrbit(R0)/1e3)} km/s and escape speed ${f2(vEsc(R0)/1e3)} km/s.`}}
  const s=sat(p);
  return{rs:s.r/1e3,vsat:s.v/1e3,Ts:s.T/60,Ks:s.K/1e9,Us:s.U/1e9,Es:s.E/1e9,note:`v = √(GM/r) = ${f2(s.v/1e3)} km/s, one orbit in ${s.T<7200?f1(s.T/60)+' min':f2(s.T/3600)+' h'}. E = −K: it would take ${f2(-s.E/1e9)} GJ to set it free.${Math.abs(p.h*1e3-hGeo)<2e5?' This is the geostationary height: it keeps pace with the turning Earth.':''}`}}

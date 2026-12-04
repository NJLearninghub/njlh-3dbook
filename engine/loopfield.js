// Pure maths for circular current loops (no three.js): exact off-axis field and mutual inductance from complete elliptic integrals.
// Used by the Class XII Ch 5–6 labs (bar magnet as a solenoid, magnet through a coil, coaxial coils). SI units throughout.
export const MU0=4*Math.PI*1e-7;
/** complete elliptic integrals K(m), E(m) with parameter m = k² (0 ≤ m < 1), by the arithmetic–geometric mean */
export function ellipKE(m){let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=c*c/2,p=.5;
  for(let i=0;i<30&&Math.abs(c)>1e-15;i++){const an=(a+b)/2,bn=Math.sqrt(a*b);c=(a-b)/2;a=an;b=bn;p*=2;s+=p*c*c}
  const K=Math.PI/(2*a);return{K,E:K*(1-s)}}
/** field of one loop (radius a, current I) centred on the z axis at z = 0, at the point (ρ, z): returns [Bρ, Bz] in tesla */
export function loopB(a,I,rho,z){rho=Math.abs(rho);const q=(a+rho)**2+z*z,d=(a-rho)**2+z*z;if(d<1e-30)return[0,0];
  const m=4*a*rho/q,{K,E}=ellipKE(Math.min(m,1-1e-15)),c=MU0*I/(2*Math.PI*Math.sqrt(q));
  const Bz=c*(K+(a*a-rho*rho-z*z)/d*E);const Br=rho<1e-12*a?0:c*z/rho*(-K+(a*a+rho*rho+z*z)/d*E);return[Br,Bz]}
/** mutual inductance of two coaxial single-turn loops, radii a and b, a distance d apart (henry) */
export function mutualLoops(a,b,d){const m=4*a*b/((a+b)**2+d*d),k=Math.sqrt(m),{K,E}=ellipKE(Math.min(m,1-1e-15));
  return MU0*Math.sqrt(a*b)*((2/k-k)*K-2/k*E)}
/** a uniformly wound solenoid of length len, radius a, NI ampere-turns in all, centred at z = 0, split into n loops */
export function solenoidLoops(len,n){const z=[];for(let i=0;i<n;i++)z.push(-len/2+len*(i+.5)/n);return z}
export function solenoidB(len,a,NI,rho,z,n=200){let Br=0,Bz=0;const I=NI/n;for(const zi of solenoidLoops(len,n)){const b=loopB(a,I,rho,z-zi);Br+=b[0];Bz+=b[1]}return[Br,Bz]}
/** flux of a solenoid (len1, radius a1, NI1 in all) through one coaxial loop of radius b whose centre is a distance d from the solenoid's centre */
export function solenoidFlux(len1,a1,NI1,b,d,n=200){let F=0;const I=NI1/n;for(const zi of solenoidLoops(len1,n))F+=mutualLoops(a1,b,d-zi)*I;return F}

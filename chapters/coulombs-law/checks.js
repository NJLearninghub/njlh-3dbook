// Physics checks for Coulomb's law and superposition. Run: node tools/check.mjs coulombs-law
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const tri=(q,s)=>P({n:3,q1:q,q2:q,q3:q,x1:-s/2,y1:0,x2:s/2,y2:0,x3:0,y3:s*Math.sqrt(3)/2});
export default [
  {name:'NCERT exercise: 2×10⁻⁷ C and 3×10⁻⁷ C, 30 cm apart in air → 6 × 10⁻³ N',got:()=>M.coulomb(2e-7,3e-7,.3),want:6e-3,tol:2e-3,src:'NCERT XII Ch 1 exercises (k = 9 × 10⁹)'},
  {name:'NCERT exercise: 0.4 μC and −0.8 μC feel 0.2 N → r = 12 cm',got:()=>Math.sqrt(M.k*.4e-6*.8e-6/.2),want:.12,tol:2e-3},
  {name:'k = 1/(4π ε0) ≈ 8.99 × 10⁹',got:()=>M.k,want:8.988e9,tol:1e-3},
  {name:'model pair force, 2 μC and 2 μC at 20 cm = 0.899 N',got:()=>M.mag(M.pair(P({}),1,2)),want:M.k*4e-12/.04,tol:1e-12},
  {name:'inverse square: double r → F/4',got:()=>M.mag(M.pair(P({x2:30}),1,2))/M.mag(M.pair(P({x2:10}),1,2)),want:.25,tol:1e-12},
  {name:'like charges repel: force on q2 points away from q1 (+x)',got:()=>Math.sign(M.pair(P({}),1,2)[0]),want:1,tol:0},
  {name:'unlike charges attract: force on q2 points toward q1 (−x)',got:()=>Math.sign(M.pair(P({q2:-2}),1,2)[0]),want:-1,tol:0},
  {name:'Newton’s third law: F12 + F21 = 0 (unequal charges)',got:()=>{const p=P({q1:4,q2:-1,y2:7});const a=M.pair(p,1,2),b=M.pair(p,2,1);return Math.hypot(a[0]+b[0],a[1]+b[1])},want:0,tol:1e-15,abs:true},
  {name:'medium: K = 80 makes the force 80 times weaker',got:()=>M.mag(M.pair(P({}),1,2))/M.mag(M.pair(P({K:80}),1,2)),want:80,tol:1e-12},
  {name:'superposition: |net| ≤ |F13| + |F23|',got:()=>{const p=P({n:3,q3:1});return M.mag(M.net(p,3))<=M.mag(M.pair(p,1,3))+M.mag(M.pair(p,2,3))?1:0},want:1,tol:0},
  {name:'equilateral triangle, equal charges: net on one = √3 × one pair force',got:()=>{const p=tri(2,20);return M.mag(M.net(p,3))/M.mag(M.pair(p,1,3))},want:Math.sqrt(3),tol:1e-9},
  {name:'NCERT example idea: equal charges at the vertices of an equilateral triangle give zero net force at the centroid',got:()=>{const s=20,c=s*Math.sqrt(3)/6;const p={...M.defaults,n:4,K:1,q1:2,q2:2,q3:2,q4:1,x1:-s/2,y1:-c,x2:s/2,y2:-c,x3:0,y3:2*c,x4:0,y4:0};
    let fx=0,fy=0;for(let i=1;i<=3;i++){const f=M.pair(p,i,4);fx+=f[0];fy+=f[1]}return Math.hypot(fx,fy)},want:0,tol:1e-12,abs:true},
  {name:'null point: +4 μC and +1 μC, 30 cm apart → 20 cm from the +4 μC charge',got:()=>M.nullFromA(4,1,30),want:20,tol:1e-12},
  {name:'…and the net force there is zero',got:()=>M.mag(M.net(P({n:3,q1:4,q2:1,x1:-15,x2:15,x3:5,y3:0}),3)),want:0,tol:1e-12,abs:true},
  {name:'equal like charges: null point at the midpoint',got:()=>M.nullFromA(2,2,20),want:10,tol:1e-12},
  {name:'consistency: total of all internal forces (3 charges) is zero',got:()=>{const p=P({n:3,q1:3,q2:-2,q3:1.5,y2:6});let fx=0,fy=0;for(const j of[1,2,3]){const f=M.net(p,j);fx+=f[0];fy+=f[1]}return Math.hypot(fx,fy)},want:0,tol:1e-14,abs:true},
  {name:'force on a charge of zero is zero',got:()=>M.mag(M.net(P({n:3,q3:0}),3)),want:0,tol:0,abs:true}];

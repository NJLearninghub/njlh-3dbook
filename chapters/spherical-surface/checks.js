import * as M from './model.js';
const P=o=>({...M.defaults,...o});
export default [
  {name:'NCERT example: air → glass, n = 1.5, R = 20 cm, u = −100 cm → v = +100 cm',got:()=>M.v(P({})),want:100,tol:1e-9},
  {name:'step 3: u = −30 cm → v = −180 cm (virtual)',got:()=>M.v(P({u:30})),want:-180,tol:1e-9},
  {name:'first focus at −40 cm',got:()=>M.f1(P({})),want:-40,tol:1e-12},
  {name:'second focus at +60 cm',got:()=>M.f2(P({})),want:60,tol:1e-12},
  {name:'limit: object at F₁ → image at infinity',got:()=>isFinite(M.v(P({u:40})))?0:1,want:1,tol:0},
  {name:'limit: object very far → image at F₂',got:()=>M.v(P({u:1e9})),want:60,tol:1e-6},
  {name:'limit: n₂ = n₁ → no bending, v = u',got:()=>M.v(P({n2:1}))/M.U(P({})),want:1,tol:1e-12},
  {name:'flat surface: coin 12 cm deep in water (n 1.33) appears at 9.02 cm',got:()=>-M.v(P({shape:'flat',n1:1.33,n2:1,u:12})),want:9.0226,tol:1e-4},
  {name:'quiz: fish 4 m deep, n = 4/3 → appears 3 m deep',got:()=>-M.v(P({shape:'flat',n1:4/3,n2:1,u:400}))/100,want:3,tol:1e-12},
  {name:'concave face: u = −100 → v = −42.9 cm (virtual)',got:()=>M.v(P({shape:'concave'})),want:-42.857,tol:1e-4},
  {name:'reversibility: send light back from the image (media swapped, surface seen from the other side) → it lands 70 cm away, on the object',got:()=>{const p=P({u:70});const vv=M.v(p);return M.v({...p,n1:p.n2,n2:p.n1,shape:'concave',u:vv})},want:70,tol:1e-9},
  {name:'f₂ / |f₁| = n₂ / n₁',got:()=>M.f2(P({n2:1.7}))/-M.f1(P({n2:1.7})),want:1.7,tol:1e-12},
  {name:'step 7: water (n 1.33) → v = 204.6 cm',got:()=>M.v(P({n2:1.33})),want:204.615,tol:1e-5},
];

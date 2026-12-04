import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
const ex1=P({kind:'cm',f:7.5,u:10}),ex2=P({kind:'cm',f:7.5,u:5});
const cl=(f,u,o={})=>P({kind:'cl',f,u,...o}),dl=(f,u)=>P({kind:'dl',f,u});
export default [
  {name:'NCERT example: concave mirror R = 15 cm, object at 10 cm → v = −30 cm',got:()=>M.v(ex1),want:-30,tol:1e-9},
  {name:'… m = −3: real, inverted, magnified',got:()=>M.m(ex1),want:-3,tol:1e-9},
  {name:'… object at 5 cm → v = +15 cm (behind the mirror)',got:()=>M.v(ex2),want:15,tol:1e-9},
  {name:'… m = +3: virtual, erect',got:()=>M.m(ex2),want:3,tol:1e-9},
  {name:'f = R/2 for a mirror (R = 15 cm → |f| = 7.5 cm)',got:()=>2*M.f1(ex1),want:-15,tol:1e-12},
  {name:'NCERT exercise: equi-convex lens, n = 1.55, f = 20 cm needs R = 22 cm',got:()=>M.f1(P({kind:'cl',maker:true,n:1.55,R:22})),want:20,tol:1e-9},
  {name:'lens maker with unequal faces: R1 = 10 cm, R2 = −15 cm, n = 1.5 → f = 12 cm (NCERT example, n found as 1.5)',got:()=>M.lensMaker(1.5,10,-15),want:12,tol:1e-9},
  {name:'power of a lens of f = 0.5 m is +2 D',got:()=>M.power(cl(50,30)),want:2,tol:1e-12},
  {name:'NCERT exercise: +30 cm in contact with −20 cm → F = −60 cm (diverging)',got:()=>M.F(cl(30,40,{f2:-20})),want:-60,tol:1e-9},
  {name:'… powers add: P = P1 + P2',got:()=>M.power(cl(30,40,{f2:-20}))-(100/30-100/20),want:0,tol:1e-12,abs:true},
  {name:'convex lens f = 10 cm, object at 30 cm → v = +15 cm, m = −0.5',got:()=>M.v(cl(10,30))+10*M.m(cl(10,30)),want:10,tol:1e-9},
  {name:'object at 2F of a convex lens → image at 2F, same size (m = −1)',got:()=>M.m(cl(12,24)),want:-1,tol:1e-12},
  {name:'limiting case: object at F → image at infinity',got:()=>Math.abs(M.invV(cl(10,10))),want:0,tol:1e-12,abs:true},
  {name:'limiting case: object very far from a concave mirror → image at F',got:()=>M.v(P({kind:'cm',f:20,u:1e9})),want:-20,tol:1e-6},
  {name:'convex mirror: image always virtual, erect, smaller (scan u = 1 … 100 cm)',got:()=>{let bad=0;for(let u=1;u<=100;u+=.5){const p=P({kind:'vm',f:15,u});if(M.real(p)||M.m(p)<=0||M.m(p)>=1)bad++}return bad},want:0,tol:0,abs:true},
  {name:'concave lens: image always virtual, erect, smaller (scan)',got:()=>{let bad=0;for(let u=1;u<=100;u+=.5){const p=dl(15,u);if(M.real(p)||M.m(p)<=0||M.m(p)>=1)bad++}return bad},want:0,tol:0,abs:true},
  {name:'consistency: the three drawn rays meet at the image (convex lens, f = 10, u = 30, h = 2)',got:()=>{const p=cl(10,30,{h:2}),F=M.F(p),U=M.U(p),h=2,v=M.v(p);
    const y1=h-h/F*v,y2=h/U*v,Fi=-F,y3=-h*Fi/(U-Fi);return Math.abs(y1-M.m(p)*h)+Math.abs(y2-M.m(p)*h)+Math.abs(y3-M.m(p)*h)},want:0,tol:1e-9,abs:true},
  {name:'consistency: the three rays meet at the image (concave mirror example)',got:()=>{const p=ex1,F=M.F(p),U=M.U(p),h=2,v=M.v(p);
    const y1=h-h/F*v,y2=-h/U*v,y3=-h*F/(U-F);return Math.abs(y1-M.m(p)*h)+Math.abs(y2-M.m(p)*h)+Math.abs(y3-M.m(p)*h)},want:0,tol:1e-9,abs:true}];

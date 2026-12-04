import * as M from './model.js';
const P=(o={})=>({...M.defaults,...o});
export default [
  {name:'Snell: air to glass (n = 1.5) at 30° → r = 19.47°',got:()=>M.refr(1,1.5,30),want:19.4712,tol:1e-5},
  {name:'NCERT table: critical angle of water (n = 1.33) is 48.75°',got:()=>M.crit(1.33,1),want:48.75,tol:1e-4},
  {name:'NCERT table: crown glass (n = 1.52) 41.14°',got:()=>M.crit(1.52,1),want:41.14,tol:1e-4},
  {name:'NCERT table: diamond (n = 2.42) 24.41°',got:()=>M.crit(2.42,1),want:24.41,tol:3e-4},
  {name:'dense flint (n = 1.62): sin⁻¹(1/1.62) = 38.12° (NCERT’s table prints 37.31°)',got:()=>M.crit(1.62,1),want:38.12,tol:1e-4},
  {name:'NCERT exercise: real depth 12.5 cm seen as 9.4 cm → n = 1.33',got:()=>12.5/9.4,want:1.33,tol:.001},
  {name:'… same height of a liquid with n = 1.63 → apparent depth 7.67 cm',got:()=>M.appDepth(12.5,1.63),want:7.67,tol:.001},
  {name:'… so the microscope moves up by 1.7 cm (1.73 cm unrounded)',got:()=>9.4-M.appDepth(12.5,1.63),want:1.7,tol:.02},
  {name:'NCERT exercise: lamp 80 cm deep in water → light leaves through 2.6 m²',got:()=>Math.PI*(M.coneR(80,1.33)/100)**2,want:2.6,tol:.006},
  {name:'NCERT exercise: fibre core 1.68, cladding 1.44 → trapped for entry angles up to 60°',got:()=>M.accept(1.68,1.44),want:60,tol:.002},
  {name:'… core–cladding critical angle 59°',got:()=>M.fibreCrit(P({nc:1.68,ncl:1.44})),want:59,tol:1e-4},
  {name:'consistency: at the acceptance angle the wall angle equals the critical angle',got:()=>{const p=P({nc:1.68,ncl:1.44,th:M.accept(1.68,1.44)});return M.wallAngle(p)-M.fibreCrit(p)},want:0,tol:1e-9,abs:true},
  {name:'at the critical angle the refracted ray grazes the surface (r = 90°)',got:()=>M.refr(1.33,1,M.crit(1.33,1)-1e-9),want:90,tol:1e-3},
  {name:'beyond the critical angle there is no refracted ray',got:()=>M.refr(1.33,1,50)===null?1:0,want:1,tol:0},
  {name:'reversibility: glass→air at 19.47° gives back 30°',got:()=>M.refr(1.5,1,M.refr(1,1.5,30)),want:30,tol:1e-9},
  {name:'limiting case: normal incidence goes straight through',got:()=>M.refr(1,1.5,0),want:0,tol:1e-12,abs:true},
  {name:'limiting case: seen at an angle → 0 the oblique formula gives h/n',got:()=>M.appDepthAt(12.5,1.33,1e-6)/M.appDepth(12.5,1.33),want:1,tol:1e-9},
  {name:'oblique formula matches two close rays traced numerically (h = 10 cm, n = 1.33, 40°)',got:()=>{const H=10,n=1.33,a=40*Math.PI/180,e=1e-5;
    const ray=i=>{const r=Math.asin(Math.sin(i)/n);return[H*Math.tan(r),Math.tan(i)]};const[x1,t1]=ray(a-e),[x2,t2]=ray(a+e);return(x2-x1)/(t2-t1)},want:M.appDepthAt(10,1.33,40),tol:1e-5}];

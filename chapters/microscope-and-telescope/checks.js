import * as M from './model.js';
const d=M.defaults,P=o=>({...d,...o});
export default [
  {name:'NCERT exercise: magnifier f = 5 cm, image at 25 cm → object 4.17 cm from the lens',got:()=>-M.simpleU(P({f:5,fin:'near'})),want:25/6,tol:1e-9},
  {name:'… image at infinity → object 5 cm away',got:()=>-M.simpleU(P({f:5,fin:'inf'})),want:5,tol:1e-12},
  {name:'… magnifying power 6 (near point) and 5 (infinity)',got:()=>M.simpleM(P({f:5,fin:'near'}))*10+M.simpleM(P({f:5,fin:'inf'})),want:65,tol:1e-9},
  {name:'simple microscope: 1 + D/f equals the lateral magnification v/u with v = −25 cm',got:()=>{const p=P({f:7,fin:'near'});return -25/M.simpleU(p)-M.simpleM(p)},want:0,tol:1e-9,abs:true},
  {name:'NCERT exercise: fo = 2, fe = 6.25, s = 15, image at 25 cm → object 2.5 cm from the objective',got:()=>-M.uo(P({part:'compound',fin:'near'})),want:2.5,tol:1e-9},
  {name:'… magnifying power 20',got:()=>M.mc(P({part:'compound',fin:'near'})),want:20,tol:1e-9},
  {name:'… image at infinity → object 2.59 cm away',got:()=>-M.uo(P({part:'compound',fin:'inf'})),want:2.59,tol:.005},
  {name:'… magnifying power 13.5',got:()=>M.mc(P({part:'compound',fin:'inf'})),want:13.5,tol:1e-9},
  {name:'image at infinity: m = (L/fo)(D/fe) with L = s − fo − fe exactly',got:()=>{const p=P({part:'compound',fin:'inf',s:17,fo:1.5,fe:4});return M.mc(p)-(M.tubeL(p)/1.5)*(25/4)},want:0,tol:1e-9,abs:true},
  {name:'NCERT exercise: telescope fo = 144 cm, fe = 6 cm → m = 24',got:()=>M.mt(P({fin:'inf'})),want:24,tol:1e-12},
  {name:'… separation 150 cm',got:()=>M.lenT(P({fin:'inf'})),want:150,tol:1e-9},
  {name:'NCERT exercise: fo = 140 cm, fe = 5 cm → m = 28 (normal) and 33.6 (image at 25 cm)',got:()=>M.mt(P({Fo:140,Fe:5,fin:'inf'}))+M.mt(P({Fo:140,Fe:5,fin:'near'})),want:61.6,tol:1e-9},
  {name:'… separation in normal adjustment 145 cm',got:()=>M.lenT(P({Fo:140,Fe:5,fin:'inf'})),want:145,tol:1e-9},
  {name:'… final image of the tower at 25 cm: 28 cm tall',got:()=>140*100/3000*M.me(P({fe:5,fin:'near'})),want:28,tol:1e-9},
  {name:'… separation with the image at 25 cm: 144.2 cm',got:()=>M.lenT(P({Fo:140,Fe:5,fin:'near'})),want:140+25*5/30,tol:1e-9},
  {name:'… a 100 m tower 3 km away: image by the objective 4.67 cm tall',got:()=>140*100/3000,want:4.667,tol:.001},
  {name:'NCERT example: Moon’s image by a 15 m objective is 13.7 cm across',got:()=>M.moonImage(1500),want:13.74,tol:.01},
  {name:'thin-lens ray rule sends a parallel bundle through Fo′ and out parallel in normal adjustment',got:()=>{const fo=144,fe=6,t=Math.tan(2*Math.PI/180);
     const out=[4,0,-4].map(y=>{let s=-t;s-=y/fo;const ye=y+s*150;return s-ye/fe});return Math.max(...out)-Math.min(...out)},want:0,tol:1e-12,abs:true},
  {name:'… and the emergent angle obeys tan β = m tan α',got:()=>{const t=Math.tan(2*Math.PI/180),s=-t,ye=s*150,so=s-ye/6;return so/t},want:24,tol:1e-9}];

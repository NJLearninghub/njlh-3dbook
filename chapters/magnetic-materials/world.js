// World. Core: a solenoid (drawn short) with an iron core that slides in and out; small purple arrows in the core stand for M, drawn
// only when the core is in and current flows. Ball: a sphere of the chosen material in a uniform field along +x; the blue lines are traced
// in the plane through its centre from the exact solution in model.js. For bismuth, copper and aluminium the drawing uses χ = ±0.6 (stated
// on screen); iron uses μr = 400 and the superconductor μr = 0.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {wire,coneMarkers,traceLine} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const cu=fill(0xb87333,.12),iron=fill(0x8f8a80);
  const ghost=(c,op)=>{const m=fill(c,.1);m.transparent=true;m.opacity=op;m.depthWrite=false;return m};
  // ── solenoid with core ──
  const cg=new THREE.Group();root.add(cg);
  {const pts=[];for(let i=0;i<=700;i++){const u=i/700,a=u*16*2*Math.PI;pts.push(V(-3.5+7*u,1.15*Math.sin(a),1.15*Math.cos(a)))}cg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),pts.length,.04,6,false),cu));
    const segs=[],cl=[];for(const [y,z] of[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5]]){const a=V(-5.2,y,z),b=V(5.2,y,z),l=line(COL.blue,{opacity:.45});l.setPts([a,b]);cg.add(l);cl.push([[a,b],1])}
    const k=coneMarkers(COL.blue,30,{r:.06,h:.18});k.place(cl,2.6);cg.add(k)}
  const coreG=new THREE.Group();cg.add(coreG);
  {const c=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,7.2,32),ghost(0x8f8a80,.35));c.rotation.z=Math.PI/2;coreG.add(c);
    const e=ink(new THREE.CylinderGeometry(.85,.85,.05,32),{mat:iron});e.rotation.z=Math.PI/2;e.position.x=3.6;coreG.add(e)}
  const dips=new THREE.Group();coreG.add(dips);
  for(let i=0;i<7;i++)for(const y of[-.45,.45]){const a=arrow(COL.acc,{radius:.025,head:.14});a.set(V(-3+i,y,0),V(.55,0,0));dips.add(a)}
  const cL1=label('',{size:.3}),cL2=label('',{size:.3,color:'#2b7de9'}),cL3=label('',{size:.26,color:'#5b544a'});cL1.position.set(0,2.3,0);cL2.position.set(0,1.85,0);cL3.position.set(0,-1.75,0);cg.add(cL1,cL2,cL3);
  const iA=arrow(COL.acc2,{radius:.04,head:.22,text:'I'});iA.set(V(-3.2,-1.35,1.1),V(1.2,0,0));cg.add(iA,iA.label);
  let coreX=0;
  // ── ball in a uniform field ──
  const sg=new THREE.Group();root.add(sg);const A=1.5,NL=16;
  const ball=new THREE.Mesh(new THREE.SphereGeometry(A,40,28),ghost(0x8f8a80,.3));sg.add(ball);
  const rim=line(0x2f2b26,{opacity:.6});{const r=[];for(let i=0;i<=64;i++){const q=i/64*2*Math.PI;r.push(V(A*Math.cos(q),A*Math.sin(q),0))}rim.setPts(r)}sg.add(rim);
  const flines=[...Array(NL)].map(()=>{const l=line(COL.blue,{opacity:.55});sg.add(l);return l});
  const fc=coneMarkers(COL.blue,NL*6,{r:.06,h:.18});sg.add(fc);
  const mArr=[[-.7,0],[0,0],[.7,0],[0,.7],[0,-.7]].map(([x,y])=>{const a=arrow(COL.acc,{radius:.03,head:.16});a.position.set(0,0,0);sg.add(a);a.userData.p=V(x,y,.05);return a});
  const sL=label('',{size:.32}),sN=label('',{size:.24,color:'#5b544a'}),b0=label('B0 →',{size:.3,color:'#2b7de9'});sL.position.set(0,2.75,0);sN.position.set(0,-2.85,0);b0.position.set(-5.2,3.4,0);sg.add(sL,sN,b0);
  function traceAll(){const m=M.mat(P),mu=M.drawMu(m),E=p=>{const b=M.sphereB(p.x,p.y,0,A,mu);return V(b[0],b[1],0)},cl=[];
    for(let i=0;i<NL;i++){const y=-3.75+.5*i,pts=traceLine(E,V(-6.2,y,0),{ds:.05,max:500,bx:6.25,by:5});flines[i].setPts(pts);cl.push([pts,1])}
    fc.place(cl,2.2);const sgn=Math.sign(m.chi),len=m.chi===-1?.9:Math.abs(m.chi)<.01?.4:.9;
    for(const a of mArr){const d=V(sgn*len,0,0);a.set(a.userData.p.clone().addScaledVector(d,-.5),d)}
    sL.setText(`${m.name[0].toUpperCase()+m.name.slice(1)}: ${m.type}`);
    sN.setText(Math.abs(m.chi)<.01?`Drawn with χ = ${m.chi<0?'−':'+'}0.6; real χ = ${M.fmt(m.chi)}`:m.chi===-1?'B = 0 inside':'Drawn with μr = 400')}
  function coreTexts(){const p=P;cL1.setText(`H = nI = ${M.fmt(M.H(p))} A/m`);cL2.setText(`B = μ0 μr H = ${M.fmt(M.B(p))} T`);
    cL3.setText(p.core?`core in: μr = ${M.fmt(p.mu)}, M = ${M.fmt(M.M(p))} A/m`:'core out: B = μ0 n I');dips.visible=p.core&&p.I>0&&p.mu>1}
  let key='';
  function refresh(){cg.visible=P.part==='core';sg.visible=P.part==='sphere';if(P.part==='sphere'){if(key!==P.mat){key=P.mat;traceAll()}}else coreTexts()}
  refresh();coreX=P.core?0:8;coreG.position.x=coreX;
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{core:shot([1.5,3.6,11.5],[1,0,0],46,[2,6,19]),sphere:shot([0,1.2,12.5],[0,0,0],44,[0,1.5,20])},
    onStep(){refresh()},
    onParam(){refresh()},
    action(id){if(id==='core'){P.core=!P.core}
      else if(id==='mat'){const i=M.MATS.findIndex(m=>m.id===P.mat);P.mat=M.MATS[(i+1)%M.MATS.length].id}
      else if(id==='part'){P.part=P.part==='core'?'sphere':'core'}
      refresh();lab.ui?.sync?.()},
    update(dt){const tg=P.core?0:8;if(Math.abs(coreG.position.x-tg)>1e-3)coreG.position.x+=(tg-coreG.position.x)*Math.min(1,5*dt)}}}

// World: one of three current shapes with its field lines. Wire and coil are drawn to scale (1 unit = 5 cm); the solenoid is drawn
// shorter and fatter than the real one (1 unit = 10 cm along it). Field lines of the coil and solenoid are traced from a numerical
// Biot–Savart sum over the drawn shape. The curve at the top is B along the probe's line from model.js, scaled to its own peak.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {traceLine,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const U=5,US=10,SL=4,SR=1,PB=4.1,PH=1.3;   // cm per unit (wire, coil), cm per unit along the solenoid, half-length and radius drawn
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const cu=fill(0xb87333,.12);
  // ── shapes ──
  const wireG=new THREE.Group();root.add(wireG);
  {const w=ink(new THREE.CylinderGeometry(.07,.07,9,16),{mat:cu});wireG.add(w);const a=arrow(COL.acc2,{radius:.045,head:.3,text:'I'});a.set(V(-.45,1.2,0),V(0,1.6,0));wireG.add(a,a.label)}
  const loopG=new THREE.Group();root.add(loopG);let torus=null;
  const loopCones=coneMarkers(COL.acc2,12,{r:.08,h:.22});loopG.add(loopCones);
  const solG=new THREE.Group();root.add(solG);
  {const pts=[],T=22,n=T*40;for(let i=0;i<=n;i++){const t=i/n,a=2*Math.PI*T*t;pts.push(V(-SL+2*SL*t,SR*Math.cos(a),SR*Math.sin(a)))}
    const tube=ink(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,.045,6,false),{mat:cu,edges:false});solG.add(tube)}
  const solNote=label('Drawn shorter and fatter than the real coil (80 cm long, 1.8 cm across)',{size:.22,color:'#5b544a'});solNote.position.set(0,-3.9,0);solG.add(solNote);
  const turns=label('',{size:.25});root.add(turns);
  // ── field lines ──
  const linesG=new THREE.Group();root.add(linesG);const cones=coneMarkers(COL.blue,300,{r:.055,h:.17});root.add(cones);
  function setLines(polys){linesG.children.forEach(c=>c.geometry?.dispose?.());linesG.clear();const cl=[];
    for(const pts of polys){if(pts.length<2)continue;const l=line(COL.blue,{opacity:.55});l.setPts(pts);linesG.add(l);cl.push([pts,1])}cones.place(cl,2.1)}
  /** field of current loops of radius a at positions xs (visual units), direction only matters */
  function loopsB(a,xs,nseg){const cs=[],sn=[];for(let i=0;i<nseg;i++){cs.push(Math.cos(2*Math.PI*(i+.5)/nseg));sn.push(Math.sin(2*Math.PI*(i+.5)/nseg))}
    const dl=2*Math.PI*a/nseg;
    return p=>{const B=new THREE.Vector3();for(const x0 of xs)for(let i=0;i<nseg;i++){const ly=a*cs[i],lz=a*sn[i],dy=-sn[i]*dl,dz=cs[i]*dl,rx=p.x-x0,ry=p.y-ly,rz=p.z-lz,r2=rx*rx+ry*ry+rz*rz,k=1/(r2*Math.sqrt(r2)+1e-9);
      B.x+=k*(dy*rz-dz*ry);B.y+=k*(dz*rx);B.z+=k*(-dy*rx)}return B}}
  /** trace a closed (or box-limited) line through start in both directions */
  function through(E,start,box){let n=0;const s0=start.clone(),stop=p=>(++n>25&&p.distanceTo(s0)<.06);
    const f=traceLine(E,start,{sign:1,ds:.05,max:900,bx:box[0],by:box[1],bz:3,stop});if(n>25&&f[f.length-1].distanceTo(s0)<.06)return[...f,s0.clone()];
    n=0;const b=traceLine(E,start,{sign:-1,ds:.05,max:900,bx:box[0],by:box[1],bz:3,stop});return[...b.reverse(),...f.slice(1)]}
  const cache={};
  function coilLines(){const a=P.R/U,key='c'+a;if(cache[key])return cache[key];const E=loopsB(a,[0],64),out=[];
    for(const f of[0,.35,.6,.8,.92])for(const sg of f?[1,-1]:[1]){const pl=through(E,V(0,sg*f*a,0),[7.5,3.4]);out.push(pl)}
    const all=[];for(const ang of[0,Math.PI/3,2*Math.PI/3]){const q=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),ang);for(const pl of out)all.push(pl.map(p=>p.clone().applyQuaternion(q)))}
    return cache[key]=all}
  function solLines(){if(cache.s)return cache.s;const xs=[];for(let i=0;i<36;i++)xs.push(-SL+2*SL*(i+.5)/36);const E=loopsB(SR,xs,40),out=[];
    for(const f of[0,.35,.65,.88])for(const sg of f?[1,-1]:[1])out.push(through(E,V(0,sg*f*SR,0),[7.5,3.4]));
    const all=[];for(const ang of[0,Math.PI/2])for(const pl of out){const q=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),ang);all.push(pl.map(p=>p.clone().applyQuaternion(q)))}
    return cache.s=all}
  function wireLines(){const out=[];for(const y of[-2.4,0,2.4])for(const r of[.45,.75,1.2,1.9,3]){const pts=[];for(let i=0;i<=64;i++){const t=2*Math.PI*i/64;pts.push(V(r*Math.cos(t),y,-r*Math.sin(t)))}out.push(pts)}return out}
  // ── probe, profile ──
  const probe=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),fill(0xffc24d,.5));root.add(probe);
  const bA=arrow(COL.red,{radius:.045,head:.28,text:'B'});root.add(bA,bA.label);
  const pLab=label('',{size:.28,color:'#c8433a'});root.add(pLab);
  const prof=line(COL.acc,{}),base=line(0x6b6459,{opacity:.5}),pDot=new THREE.Mesh(new THREE.SphereGeometry(.08,12,8),fill(COL.acc,.4));root.add(prof,base,pDot);
  const pTitle=label('',{size:.24,color:'#5b544a'});root.add(pTitle);
  const info=label('',{size:.3});info.position.set(0,-4.45,0);root.add(info);
  let dirty=true,tT=1,lastShape='';
  const xv=()=>P.mode==='wire'?P.d/U:P.mode==='loop'?P.x/U:P.xs/US;
  /** B along the probe's line, for the curve: returns [xVisual, B] pairs */
  function curve(){const pts=[];if(P.mode==='wire'){for(let i=0;i<=120;i++){const d=2+38*i/120;pts.push([d/U,M.Bwire(P.I,d)])}}
    else if(P.mode==='loop'){for(let i=0;i<=160;i++){const x=-40+80*i/160;pts.push([x/U,M.Bloop(P.N,P.I,P.R,x)])}}
    else for(let i=0;i<=160;i++){const x=-75+150*i/160;pts.push([x/US,M.Bsol(P.n,P.I,x)])}return pts}
  function shape(){const m=P.mode,key=m+(m==='loop'?P.R:'');wireG.visible=m==='wire';loopG.visible=m==='loop';solG.visible=m==='solenoid';
    if(m==='loop'){if(torus){loopG.remove(torus);torus.traverse(o=>o.geometry?.dispose?.())}const a=P.R/U;torus=ink(new THREE.TorusGeometry(a,.06,10,64),{mat:cu,edges:false});torus.rotation.y=Math.PI/2;loopG.add(torus);
      const cl=[];for(let i=0;i<4;i++){const t0=Math.PI/2*i+.3,pts=[V(0,a*Math.cos(t0),a*Math.sin(t0)),V(0,a*Math.cos(t0+.05),a*Math.sin(t0+.05))];cl.push([pts,1])}loopCones.place(cl,.01)}
    if(key!==lastShape){lastShape=key;setLines(m==='wire'?wireLines():m==='loop'?coilLines():solLines())}
    linesG.visible=cones.visible=P.lines;turns.visible=m==='loop';if(m==='loop')turns.position.set(0,P.R/U+.55,0);
    const pc=curve(),mx=Math.max(...pc.map(q=>q[1]));prof.setPts(pc.map(([x,b])=>V(x,PB+PH*b/mx,0)));base.setPts([V(pc[0][0],PB,0),V(pc[pc.length-1][0],PB,0)]);
    pTitle.position.set(0,PB+PH+.4,0);probeP();dirty=true}
  let bref=1;const mark=()=>{bref=Math.max(M.field(P),1e-12)};
  function probeP(){const x=xv(),B=M.field(P),pc=curve(),mx=Math.max(...pc.map(q=>q[1])),Lr=Math.max(.2,Math.min(3,1.4*B/bref));
    if(P.mode==='wire'){probe.position.set(x,0,0);bA.set(probe.position,V(0,0,-Lr));pLab.position.set(x,.55,0)}
    else{probe.position.set(x,0,0);bA.set(probe.position,V(Lr,0,0));pLab.position.set(x+.2,-.62,0)}
    pDot.position.set(x,PB+PH*B/mx,0)}
  const f=M.fmt;
  function texts(){const B=M.field(P);pLab.setText(`B = ${f(B)} T`);turns.setText(`N = ${P.N} turns, I = ${f(P.I)} A`);
    pTitle.setText(P.mode==='wire'?'B against distance d':'B along the axis');
    info.setText(P.mode==='wire'?`μ₀I/2πd = ${f(B)} T at d = ${f(P.d)} cm`:P.mode==='loop'?`centre: μ₀NI/2R = ${f(M.Bloop(P.N,P.I,P.R,0))} T · at x = ${f(P.x)} cm: ${f(B)} T`:`inside: μ₀nI = ${f(M.MU0*P.n*P.I)} T · at x = ${f(P.xs)} cm: ${f(B)} T`);dirty=false}
  shape();mark();probeP();texts();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([4.5,3.2,12.5],[0,.6,0],52,[6,4,19])},
    onStep(){shape();mark();probeP();texts()},
    onParam(k){if(k==='R'||k==='lines'||k==='N'||k==='I'||k==='n')shape();else probeP();dirty=true},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];shape();mark();probeP()}dirty=true;lab.ui?.sync?.()},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}}}}

// World: a circuit standing on a board. Each real cell is drawn as a dashed box holding an ideal cell (black cylinder, gold + end)
// and a small resistor for its internal resistance r. Yellow dots move along the wires in the direction of the current, faster
// for a larger current (scaled at the start of each step). Small cones also point along each current. Numbers come from model.js.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import {wire,flow,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const X=3,Y=2,SUB=['₁','₂'];
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const b=ink(new THREE.BoxGeometry(11,7.4,.1),{mat:fill(0xefe8d8),shadow:false});b.position.set(0,.45,-.75);root.add(b)}
  const wmat=fill(0x3a3631),cir=new THREE.Group();root.add(cir);
  const resMat=fill(0xd9c9a3,.05),bandC=[0x7a4b22,0x2f2b26,0xc8433a];
  /** a resistor along local x, length len, with colour bands */
  function resistor(len,rad,bands=true){const g=new THREE.Group(),b=ink(new THREE.CylinderGeometry(rad,rad,len,20),{mat:resMat});b.rotation.z=Math.PI/2;g.add(b);
    if(bands)bandC.forEach((c,i)=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(rad*1.04,rad*1.04,len*.07,20),fill(c,.05));s.rotation.z=Math.PI/2;s.position.x=-len*.28+i*len*.2;g.add(s)});return g}
  /** a real cell along local x, + end at +x, ends of its leads at x = ±1 */
  function cell(){const g=new THREE.Group();
    const b=ink(new THREE.CylinderGeometry(.3,.3,.9,24),{mat:fill(0x2f2b26)});b.rotation.z=Math.PI/2;b.position.x=.42;
    const c=ink(new THREE.CylinderGeometry(.31,.31,.22,24),{mat:fill(0xd9a400,.1)});c.rotation.z=Math.PI/2;c.position.x=.78;
    const n=ink(new THREE.CylinderGeometry(.09,.09,.1,12),{mat:fill(0xb9b2a4)});n.rotation.z=Math.PI/2;n.position.x=.94;
    const r=resistor(.5,.13);r.position.x=-.55;
    const plus=label('+',{size:.34,color:'#a07800'});plus.position.set(.95,.48,.1);
    const box=line(0x6b6459,{dashed:true,opacity:.8});box.setPts([V(-.92,-.48,.36),V(1.06,-.48,.36),V(1.06,.48,.36),V(-.92,.48,.36),V(-.92,-.48,.36)]);
    g.add(b,c,n,r,plus,box,wire([V(-1,0),V(-.8,0)],.035,wmat),wire([V(-.3,0),V(-.03,0)],.035,wmat),wire([V(.99,0),V(1,0)],.035,wmat));
    g.plus=plus;return g}
  const cells=[cell(),cell()];root.add(...cells);
  const loadR=resistor(1.3,.17);root.add(loadR);
  const cLab=[0,1].map(()=>{const a=label('',{size:.27}),b=label('',{size:.25,color:'#2b7de9'});root.add(a,b);return{a,b}});
  const rLab=label('',{size:.27});root.add(rLab);
  const iLab=[0,1,2].map(()=>{const l=label('',{size:.27,color:'#a35f00'});root.add(l);return l});
  const eq1=label('',{size:.3}),eq2=label('',{size:.27,color:'#5b544a'});eq1.position.set(0,3.65,0);eq2.position.set(0,3.2,0);root.add(eq1,eq2);
  const fl=[flow(root,14,{r:.075}),flow(root,14,{r:.075}),flow(root,14,{r:.075})],cones=coneMarkers(0xd98a00,40,{r:.09,h:.24});root.add(cones);
  let k=1,dirty=true,tT=1,branches=[];
  const par=()=>P.mode==='parallel';
  /** place a group with local +x pointing along dir (+1 right, −1 left, 'up', 'down') */
  const put=(g,x,y,dir)=>{g.position.set(x,y,0);g.rotation.z=dir==='up'?Math.PI/2:dir==='down'?-Math.PI/2:dir===-1?Math.PI:0};
  function layout(){cir.children.forEach(c=>c.traverse(o=>o.geometry?.dispose?.()));cir.clear();
    const W=(...p)=>cir.add(wire(p.map(([x,y])=>V(x,y)),.035,wmat));
    cells[1].visible=cLab[1].a.visible=cLab[1].b.visible=P.mode!=='cell';
    if(P.mode==='parallel'){put(cells[0],-X,0,'up');put(cells[1],X,0,'up');put(loadR,0,0,'up');
      W([-X,1],[-X,Y],[X,Y],[X,1]);W([-X,-1],[-X,-Y],[X,-Y],[X,-1]);W([0,Y],[0,.65]);W([0,-.65],[0,-Y]);
      cLab[0].a.position.set(-X-1.35,.3,0);cLab[0].b.position.set(-X-1.35,-.2,0);cLab[1].a.position.set(X+1.35,.3,0);cLab[1].b.position.set(X+1.35,-.2,0);
      rLab.position.set(1.05,0,0);iLab[0].position.set(-X+.75,1.45,0);iLab[1].position.set(X-.75,1.45,0);iLab[2].position.set(.75,-1.3,0);
      branches=[[V(0,-Y),V(-X,-Y),V(-X,Y),V(0,Y)],[V(0,-Y),V(X,-Y),V(X,Y),V(0,Y)],[V(0,Y),V(0,-Y)]]}
    else{const two=P.mode==='series',xs=two?[-1.4,1.4]:[0];
      put(cells[0],xs[0],Y,1);if(two)put(cells[1],xs[1],Y,P.rev?-1:1);put(loadR,X,0,'down');
      if(two){W([-X,Y],[xs[0]-1,Y]);W([xs[0]+1,Y],[xs[1]-1,Y]);W([xs[1]+1,Y],[X,Y],[X,.65])}else{W([-X,Y],[-1,Y]);W([1,Y],[X,Y],[X,.65])}
      W([X,-.65],[X,-Y],[-X,-Y],[-X,Y]);
      xs.forEach((x,i)=>{cLab[i].a.position.set(x,Y+.85,0);cLab[i].b.position.set(x,Y-.8,0)});
      rLab.position.set(X+1.15,0,0);iLab[0].position.set(0,-Y-.42,0);
      branches=[[V(-X,Y),V(X,Y),V(X,-Y),V(-X,-Y),V(-X,Y)]]}
    iLab.forEach((l,i)=>l.visible=i<branches.length);fl.forEach((f,i)=>{f.g.visible=P.flow&&i<branches.length;if(i<branches.length)f.path(branches[i])});
    arrows();dirty=true}
  const cur=()=>{const s=M.solve(P);return par()?[s.I1,s.I2,s.I3]:[s.I]};
  function arrows(){const I=cur(),ls=branches.map((b,i)=>{const pts=I[i]<0?[...b].reverse():b;return[pts,Math.abs(I[i])>1e-6?1:0]}).filter(l=>l[1]);
    cones.place(ls,2.2);cones.visible=true}
  function mark(){const m=Math.max(...cur().map(Math.abs));k=m>1e-6?1.6/m:1}
  const f=M.fmt,sg=v=>v<0?`(${f(v)})`:f(v);
  function texts(){const s=M.solve(P),I=cur();
    for(let i=0;i<(P.mode==='cell'?1:2);i++){const E=i?P.E2:P.E1,r=i?P.r2:P.r1,Vt=i?s.V2:s.V1;
      cLab[i].a.setText(`ε${SUB[i]} = ${f(E)} V, r${SUB[i]} = ${f(r)} Ω`);cLab[i].b.setText(`V${SUB[i]} = ${f(Vt)} V`)}
    rLab.setText(`R = ${f(P.R)} Ω`);
    if(par()){['I₁','I₂','I₃'].forEach((n,i)=>iLab[i].setText(`${n} = ${f(I[i])} A`));
      eq1.setText(`Junction: I₁ + I₂ = I₃   →   ${f(s.I1)} + ${sg(s.I2)} = ${f(s.I3)}`);
      eq2.setText(`Loops: ${f(P.E1)} − ${f(P.r1)}·${sg(s.I1)} − ${f(P.R)}·${sg(s.I3)} = 0,   ${f(P.E2)} − ${f(P.r2)}·${sg(s.I2)} − ${f(P.R)}·${sg(s.I3)} = 0`)}
    else{iLab[0].setText(`I = ${f(s.I)} A`);const two=P.mode==='series',sn=P.rev?'−':'+';
      eq1.setText(two?`Loop: ε₁ ${sn} ε₂ − I(r₁ + r₂ + R) = 0`:'Loop: ε − Ir − IR = 0');
      eq2.setText(two?`${f(P.E1)} ${sn} ${f(P.E2)} − ${f(s.I)} × ${f(P.r1+P.r2+P.R)} = 0`:`${f(P.E1)} − ${f(s.I*P.r1)} − ${f(s.I*P.R)} = 0`)}
    dirty=false}
  function all(){layout();texts()}
  all();mark();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([.4,.9,11.5],[0,.55,0],50,[0,.6,19])},
    onStep(){all();mark()},
    onParam(k2){if(k2==='rev'||k2==='flow'||k2==='mode')layout();else arrows();dirty=true},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];P.rev=false;all();mark()}lab.ui?.sync?.()},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}
      if(!P.flow)return;const I=cur();branches.forEach((b,i)=>fl[i].move(Math.max(-6,Math.min(6,k*I[i]))*dt))}}}

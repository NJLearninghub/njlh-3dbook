// World. Self: one solenoid along x, drawn wider and with fewer turns than the real coil (labelled), 1 unit is not to scale.
// Mutual: a short coil inside a long solenoid; "Swap the coils" moves the changing current to the inner coil.
// Loops: two flat coaxial loops facing the camera, the big one drawn with radius 3 units.
// Orange cones: the current you change. Purple cones: the induced current (direction of the induced emf).
// "Change the current" ramps I from I0 to I1 over Δt. The ramp is shown slowed to about 1.5 s; the graph's time axis is real time.
import * as THREE from 'three';
import {fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const cu=fill(0xb87333,.12),cu2=fill(0x8d6e4a,.1);
  const tube=(pts,r,mat)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,pts.length),r,6,false),mat);
  const helix=(x0,len,r,n,k=40)=>{const pts=[];for(let i=0;i<=n*k;i++){const u=i/(n*k),a=u*n*2*Math.PI;pts.push(V(x0+len*u,r*Math.cos(a),r*Math.sin(a)))}return pts};
  const rings=(x0,len,r,n,m)=>{const out=[];const c=Math.min(n,m);for(let j=0;j<c;j++){const x=x0+len*(j+.5)/c,lp=[];for(let i=0;i<=24;i++){const a=i/24*2*Math.PI;lp.push(V(x,r*Math.cos(a),r*Math.sin(a)))}out.push(lp)}return out};
  const circ=(r,z=0)=>[...Array(49)].map((_,i)=>{const a=i/48*2*Math.PI;return V(r*Math.cos(a),r*Math.sin(a),z)});
  // ── groups per part ──
  const G={self:new THREE.Group(),mutual:new THREE.Group(),loops:new THREE.Group()};for(const g of Object.values(G))root.add(g);
  const drive=coneMarkers(COL.acc2,40,{r:.08,h:.22}),ind=coneMarkers(COL.acc,40,{r:.08,h:.22});root.add(drive,ind);
  const fieldG=new THREE.Group();root.add(fieldG);const flines=[];
  for(let i=0;i<9;i++){const g=new THREE.Group(),l=line(COL.blue,{opacity:.45});g.add(l);const k=coneMarkers(COL.blue,3,{r:.06,h:.16});g.add(k);g.userData={l,k};fieldG.add(g);flines.push(g)}
  const t1=label('',{size:.3}),t2=label('',{size:.3,color:'#e0662a'}),t3=label('',{size:.24,color:'#5b544a'}),t4=label('',{size:.26,color:'#7a4fd6'});
  t1.position.set(-2.6,-2.6,0);t2.position.set(2.6,-2.6,0);t3.position.set(0,-3.2,0);t4.position.set(0,2.75,0);root.add(t1,t2,t3,t4);
  const scaleL=label('Coils drawn wider than their true shape',{size:.2,color:'#8a8170'});scaleL.position.set(0,-3.65,0);root.add(scaleL);
  let key='',drvLoops=[],indLoops=[],fieldSpan=[-3,3],fieldR=1;
  function build3D(){const k=[P.part,P.n,P.n2,P.N1,P.A1,P.r1,P.r2,P.who].join();if(k===key)return;key=k;for(const g of Object.values(G))g.clear();
    if(P.part==='self'){const n=Math.max(4,Math.min(24,Math.round(P.n*1.2))),R=1.2+P.r*.12,len=Math.min(7,3+P.l*.05);
      G.self.add(tube(helix(-len/2,len,R,n),.045,cu));drvLoops=rings(-len/2,len,R,n,10);indLoops=rings(-len/2,len,R+.0,n,10).filter((_,i)=>i%3===1);
      fieldSpan=[-len/2-.6,len/2+.6];fieldR=R*.75;const l=label(`${P.n} turns per cm, r = ${P.r} cm, l = ${P.l} cm`,{size:.22,color:'#5b544a'});l.position.set(0,R+.45,0);G.self.add(l)}
    else if(P.part==='mutual'){const R2=1.7,len2=6.4,n2=Math.max(6,Math.min(26,Math.round(P.n2*1.4)));const R1=.45+Math.sqrt(P.A1)*.18,len1=1.4,n1=Math.max(1,Math.min(10,P.N1));
      const outer=tube(helix(-len2/2,len2,R2,n2),.04,cu);G.mutual.add(outer);G.mutual.add(tube(n1===1?circ(R1).map(p=>V(0,p.x,p.y)):helix(-len1/2,len1,R1,n1),.05,cu2));
      const oR=rings(-len2/2,len2,R2,n2,10),iR=n1===1?[circ(R1).map(p=>V(0,p.x,p.y))]:rings(-len1/2,len1,R1,n1,5);
      if(P.who==='outer'){drvLoops=oR;indLoops=iR;fieldSpan=[-len2/2-.4,len2/2+.4];fieldR=R2*.8}else{drvLoops=iR;indLoops=oR.filter((_,i)=>i%2===0);fieldSpan=[-len1/2-1,len1/2+1];fieldR=R1*.7}
      const a=label(`outer: ${P.n2} turns per cm`,{size:.22,color:'#5b544a'});a.position.set(-1.8,R2+.45,0);const b=label(`inner: ${P.N1} turn${P.N1>1?'s':''}, ${P.A1} cm²`,{size:.22,color:'#5b544a'});b.position.set(1.8,R2+.45,0);G.mutual.add(a,b)}
    else{const s=3/P.r2,R1=Math.max(.1,P.r1*s);const big=circ(3),sm=circ(R1);G.loops.add(tube(big,.05,cu),tube(sm,.04,cu2));drvLoops=[big];indLoops=[sm];
      const a=label(`r₂ = ${P.r2} cm`,{size:.22,color:'#5b544a'});a.position.set(2.4,2.4,0);const b=label(`r₁ = ${P.r1} cm`,{size:.22,color:'#5b544a'});b.position.set(0,-R1-.3,0);G.loops.add(a,b)}
    for(const p of Object.keys(G))G[p].visible=p===P.part;scaleL.visible=P.part!=='loops'}
  // ── ramp state ──
  let I=P.I0,ramp=false,tau=0,hold=0,gT=0;const SHOW=1.5;
  const unit=v=>{const a=Math.abs(v);return a<1e-3?['μV',1e6]:a<1?['mV',1e3]:['V',1]};
  function setGraph(){const k=M.Mof(P),e=Math.abs(k*M.rate(P))||1e-9,[u,f]=unit(e);
    lab.graph.set([{key:'I',label:'I',unit:'A',color:'acc2',range:Math.max(Math.abs(P.I0),Math.abs(P.I1),.5)*1.15},{key:'e',label:'ε',unit:u,color:'acc',range:e*f*1.3}],{title:'Current and induced emf',window:P.dt*1.6,xlabel:'t (s)'});return f}
  let ef=1;
  function place(){build3D();const k=M.Mof(P),e=ramp?-k*M.rate(P):0,big=Math.abs(I)>1e-6;
    drive.visible=big;if(big)drive.place(drvLoops.map(lp=>[lp,Math.sign(I)]),1.2);
    const showInd=ramp&&Math.abs(e)>0;ind.visible=showInd;if(showInd){const dir=P.part==='self'?Math.sign(e)*Math.sign(I||1):Math.sign(e);ind.place(indLoops.map(lp=>[lp,dir]),1.6)}
    // field lines along the axis, count ∝ |I|
    const Imx=Math.max(Math.abs(P.I0),Math.abs(P.I1),1e-9),nV=P.part==='loops'?0:Math.round(flines.length*Math.min(1,Math.abs(I)/Imx));
    flines.forEach((g,i)=>{g.visible=i<nV;if(i<nV){const a=i/flines.length*2*Math.PI,r=fieldR*(i%3===0?0:i%3===1?.5:.9),y=r*Math.cos(a),z=r*Math.sin(a),s=Math.sign(I)||1;
      const p0=V(fieldSpan[0],y,z),p1=V(fieldSpan[1],y,z);g.userData.l.setPts([p0,p1]);g.userData.k.place([[s>0?[p0,p1]:[p1,p0],1]],2.4)}});
    if(P.part==='self'){t1.setText(`L = ${M.fmt(M.L(P))} H,  I = ${M.fmt(I)} A`);t2.setText(`ε = ${M.fmt(e)} V`);t3.setText(`½LI² = ${M.fmt(M.energy(P,I))} J   B = ${M.fmt(M.Bsol(P.n,I))} T`);
      t4.setText(ramp?(M.rate(P)>0?'back emf opposes the rise':'back emf keeps the current going'):'')}
    else if(P.part==='mutual'){t1.setText(`M = ${M.fmt(M.Msol(P))} H,  I = ${M.fmt(I)} A`);t2.setText(`ε = ${M.fmt(e)} V`);t3.setText(`flux linkage MI = ${M.fmt(M.Msol(P)*I)} Wb`);
      t4.setText(P.who==='outer'?'current in the outer solenoid → emf in the inner coil':'current in the inner coil → emf in the outer solenoid')}
    else{t1.setText(`M = ${M.fmt(M.Mloops(P))} H (exact)`);t2.setText(`ε = ${M.fmt(e)} V`);t3.setText(`μ0πr₁²/2r₂ = ${M.fmt(M.MloopsApprox(P))} H, error ${M.fmt(100*(M.MloopsApprox(P)/M.Mloops(P)-1))} %`);t4.setText('')}
    lab.state={I,ramp}}
  function go(){I=P.I0;tau=0;ramp=true;hold=0;ef=setGraph();lab.graph.clear();lab.graph.show(true);lab.graph.push(0,{I,e:0});lab.setPlaying(true)}
  function stop(){ramp=false;hold=0;lab.setPlaying(false)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{self:shot([2.5,2.6,10],[0,0,0],46,[3,4,16]),mutual:shot([2.5,2.6,10],[0,0,0],46,[3,4,16]),loops:shot([0,1.2,9.5],[0,0,0],46,[0,2,15])},
    onStep(){stop();I=P.I0;lab.graph.show(false);key='';place()},
    onParam(){stop();I=P.I0;place()},
    action(id){if(id==='ramp')go();else if(id==='who'){P.who=P.who==='outer'?'inner':'outer';stop();I=P.I0;place()}
      else if(id==='part'){P.part=M.PARTS[(M.PARTS.indexOf(P.part)+1)%3];stop();I=P.I0;lab.graph.show(false);place()}
      lab.ui?.sync?.()},
    play(){if(!ramp)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){const h=Math.min(dt,.05);
      if(ramp&&lab.playing){tau=Math.min(1,tau+h/SHOW);I=P.I0+(P.I1-P.I0)*tau;const e=-M.Mof(P)*M.rate(P);if(lab.graph.on)lab.graph.push(tau*P.dt,{I,e:e*ef});
        if(tau>=1){ramp=false;hold=.6;lab.setPlaying(false);if(lab.graph.on){lab.graph.push(P.dt*1.001,{I,e:0});lab.graph.push(P.dt*1.5,{I,e:0})}}}
      else if(hold>0)hold-=h;
      place();gT+=dt;if(gT>.15&&(ramp||hold>0)){gT=0;lab.ui?.sync?.()}}}}

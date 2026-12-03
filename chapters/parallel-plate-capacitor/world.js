// World: two square plates (the gap is drawn about 3.5 times too wide so the inside can be seen), a battery with a switch, and a
// dielectric slab that slides in from the left. Red and blue dots are free charges on the plates; the smaller dots on the slab's
// faces are its bound (polarisation) charges. Dots per unit area follow σ, and field lines per unit area follow E, both compared
// with their values when the bars were last set to 1. The bars on the right compare C, Q, V and U with those values. Every number
// comes from model.js.
import * as THREE from 'three';
import {ink,fill,label,COL} from '../../engine/sketch.js';
import {coneMarkers,wire,drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const SA=.45,G=.35,PT=.12,FLOOR=-2.4;          // units per cm of plate side, units per mm of gap, plate thickness, floor height
const straight=(a,b,step=.2)=>{const n=Math.max(1,Math.ceil(a.distanceTo(b)/step)),p=[];for(let i=0;i<=n;i++)p.push(a.clone().lerp(b,i/n));return p};
function dots(color,max){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),fill(color,.35),max);m.count=0;m.frustumCulled=false;
  const T=new THREE.Matrix4();
  /** fill the rectangle x0..x1, z0..z1 at height y with a grid of spacing h (staggered) */
  m.put=(rects)=>{let n=0;for(const [x0,x1,z0,z1,y,h] of rects){if(!(h>0)||x1-x0<1e-3)continue;
      for(let z=z0+h/2,row=0;z<z1&&n<max;z+=h,row++)for(let x=x0+h*(row%2?.75:.25);x<x1&&n<max;x+=h){T.makeTranslation(x,y,z);m.setMatrixAt(n++,T)}}
    m.count=n;m.instanceMatrix.needsUpdate=true};
  return m}
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const f=ink(new THREE.BoxGeometry(22,.12,14),{mat:fill(0xefe8d8),shadow:false});f.position.set(1.5,FLOOR-.06,-1);root.add(f)}
  const plateMat=fill(0xb9b2a4,.05),top=ink(new THREE.BoxGeometry(1,1,1),{mat:plateMat}),bot=ink(new THREE.BoxGeometry(1,1,1),{mat:plateMat});root.add(top,bot);
  const slabMat=fill(0x5fb8a8,.15);slabMat.transparent=true;slabMat.opacity=.55;slabMat.depthWrite=false;
  const slab=ink(new THREE.BoxGeometry(1,1,1),{mat:slabMat,shadow:false});root.add(slab);
  const freeP=dots(COL.red,1500),freeN=dots(COL.blue,1500),bndN=dots(0x6f9fe6,1200),bndP=dots(0xe58a80,1200);bndN.scale.setScalar(1);root.add(freeP,freeN,bndN,bndP);
  for(const b of[bndN,bndP])b.geometry=new THREE.SphereGeometry(.033,8,6);
  const flMat=new THREE.LineBasicMaterial({color:0x1f5fbf,transparent:true,opacity:.75}),flines=new THREE.LineSegments(new THREE.BufferGeometry(),flMat),fcones=coneMarkers(0x1f5fbf,900,{r:.05,h:.14});root.add(flines,fcones);
  // battery, wires, switch
  const wmat=fill(0x3a3631),cir=new THREE.Group();root.add(cir);
  const batt=new THREE.Group();{const b=ink(new THREE.CylinderGeometry(.3,.3,1.1,24),{mat:fill(0x2f2b26)});const c=ink(new THREE.CylinderGeometry(.31,.31,.3,24),{mat:fill(0xd9a400,.1)});c.position.y=.4;
    const n=ink(new THREE.CylinderGeometry(.09,.09,.12,12),{mat:fill(0xb9b2a4)});n.position.y=.61;batt.add(b,c,n)}root.add(batt);
  const lever=new THREE.Group(),lrod=ink(new THREE.CylinderGeometry(.04,.04,.5,8),{mat:fill(COL.acc2,.2)});lrod.rotation.x=Math.PI/2;lrod.position.z=.25;lever.add(lrod);root.add(lever);
  const bLab=label('',{size:.32}),sLab=label('',{size:.3}),info=label('',{size:.36}),pLab=label('',{size:.3,color:'#c8433a'}),nLab=label('',{size:.3,color:'#2b7de9'}),eLab=label('',{size:.28,color:'#1f5fbf'}),kLab=label('',{size:.28});
  root.add(bLab,sLab,info,pLab,nLab,eLab,kLab);
  // bars
  const BARS=[['C','C',COL.acc],['Q','Q',COL.red],['V','V',COL.blue],['U','U',0xd9a400]],BH=.75,CAP=5.6;
  const bars=BARS.map(([k,name,c])=>{const m=ink(new THREE.BoxGeometry(1,1,1),{mat:fill(c,.25),thr:60});const gh=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.5,BH,.5)),new THREE.LineBasicMaterial({color:0x1d1b18,transparent:true,opacity:.45}));
    const nl=label(name,{size:.3}),vl=label('',{size:.28});root.add(m,gh,nl,vl);return{k,m,gh,nl,vl}});
  let ref={C:1,Q:1,V:1,U:1,sig:1,E:1},s=1,g=1,anim=null,dirty=true,tT=1,off=null;
  const cur=()=>{const st=M.state(P);return{C:st.C,Q:st.Q,V:st.V,U:M.U(P)}};
  function mark(){const c=cur(),f=M.fields(P);ref={...c,sig:f.sigOut,E:f.Eout};dirty=true}
  function lockQ(){P.Qlock=P.batt?0:M.C(P)*P.V0*1e12}
  function layout(){s=Math.sqrt(P.A)*SA;g=P.d*G;const yt=g/2+PT/2;top.scale.set(s,PT,s);top.position.set(0,yt,0);bot.scale.set(s,PT,s);bot.position.set(0,-yt,0);
    // circuit behind the plates
    const zb=-s/2-1.5,z1=-s/2-.35,z2=z1-.5;batt.position.set(0,0,zb);
    cir.children.forEach(c=>c.traverse(o=>o.geometry?.dispose?.()));cir.clear();
    cir.add(wire([V(0,yt,-s/2),V(0,yt,z1)],.03,wmat),wire([V(0,yt,z2),V(0,yt,zb),V(0,.67,zb)],.03,wmat),wire([V(0,-yt,-s/2),V(0,-yt,zb),V(0,-.55,zb)],.03,wmat));
    lever.position.set(0,yt,z2);lever.rotation.x=P.batt?0:-.75;
    bLab.position.set(.75,.1,zb);sLab.position.set(0,yt+.55,(z1+z2)/2);info.position.set(0,yt+1.5,0);
    pLab.position.set(s/2+.15,yt+.3,s/2);nLab.position.set(s/2+.15,-yt-.3,s/2);
    const xb=s/2+1.4;bars.forEach((b,i)=>{const x=xb+i*.8;b.gh.position.set(x,FLOOR+.02+BH/2,0);b.nl.position.set(x,FLOOR-.35,.5);b.x=x})}
  function slabPos(){const ts=Math.min(P.t,P.d)*G,h=Math.max(ts-.03,.02);slab.scale.set(s,h,s*.98);slab.position.set(s*(P.ins-1),0,0);slab.visible=P.t>0;kLab.position.set(s*(P.ins-1)-s*.25,0,s*.49+.2);return h}
  function draw(){const f=M.fields(P),st=M.state(P),xi=-s/2+P.ins*s,hs=slabPos()/2,ts=Math.min(P.t,P.d)*G,gap=g/2,h0=.5,h1=.5;
    const sp=(v,r,h)=>v>1e-30&&r>0?Math.max(.17,h/Math.sqrt(v/r)):0;
    // free charges on the inner faces of the plates: covered part has σ_in, the rest σ_out
    const hin=sp(f.sigIn,ref.sig,h0),hout=sp(f.sigOut,ref.sig,h0),y=gap-.03;
    freeP.put([[-s/2,xi,-s/2,s/2,y,hin],[xi,s/2,-s/2,s/2,y,hout]]);freeN.put([[-s/2,xi,-s/2,s/2,-y,hin],[xi,s/2,-s/2,s/2,-y,hout]]);
    const hb=P.K>1?sp(f.sigB,ref.sig,h0):0;bndN.put([[-s/2,xi,-s*.49,s*.49,hs+.025,hb]]);bndP.put([[-s/2,xi,-s*.49,s*.49,-hs-.025,hb]]);
    // field lines: one grid per region, spacing ∝ 1/√E so lines per unit area ∝ E
    flines.visible=fcones.visible=P.field;const segs=[],set=[];
    const grid=(x0,x1,ya,yb,E)=>{const h=sp(E,ref.E,h1);if(!h||x1-x0<1e-3||ya-yb<.04)return;for(let z=-s/2+h/2;z<s/2;z+=h)for(let x=x0+h/2;x<x1;x+=h){const pts=straight(V(x,ya,z),V(x,yb,z),.12);for(let i=1;i<pts.length;i++)segs.push(pts[i-1],pts[i]);set.push([pts,1])}};
    if(P.field){grid(xi,s/2,gap,-gap,f.Eout);if(P.ins>0){const tt=ts>=g-1e-6?gap:hs;grid(-s/2,xi,gap,tt,f.Eair);grid(-s/2,xi,-tt,-gap,f.Eair);grid(-s/2,xi,hs,-hs,f.Eslab)}}
    flines.geometry.dispose();flines.geometry=new THREE.BufferGeometry().setFromPoints(segs);fcones.place(set,.5);
    lever.rotation.x=P.batt?0:-.75;
    // bars
    const c=cur();bars.forEach(b=>{const r=ref[b.k]>0?c[b.k]/ref[b.k]:1,hh=Math.max(.02,Math.min(CAP,BH*r));b.m.scale.set(.42,hh,.42);b.m.position.set(b.x,FLOOR+.02+hh/2,0);b.vl.position.set(b.x,FLOOR+.02+hh+.3,0);b.r=r});
    dirty=true}
  function texts(){const st=M.state(P),f=M.fields(P);info.setText(`C = ${M.fmt(st.C*1e12)} pF   (${(st.C/M.C0(P)).toFixed(2)} × C₀)`);
    pLab.setText(`+Q = ${M.fmt(st.Q)} C`);nLab.setText(`−Q`);bLab.setText(`battery ${M.fmt(P.V0)} V`);sLab.setText(P.batt?'switch closed':'switch open: Q is trapped');
    kLab.setText(`K = ${P.K}`);kLab.visible=P.t>0&&P.ins>.02;eLab.setText(P.ins>.02&&P.K>1?`E slab = ${M.fmt(f.Eslab)} V/m`:`E = ${M.fmt(f.Eout)} V/m`);
    eLab.position.set(P.ins>.02&&P.K>1?-s/2+P.ins*s*.5:P.ins*s*.5,0,s/2+.25);
    bars.forEach(b=>b.vl.setText(`×${b.r>=10?b.r.toFixed(0):b.r>=.995?b.r.toFixed(1):b.r.toFixed(2)}`+(BH*b.r>CAP?' ↑':'')));dirty=false}
  function refresh(){layout();draw()}
  drag(lab,[{obj:slab}],{plane:new THREE.Plane(V(0,0,1),0),onStart(){anim=null;lab.setPlaying(false)},
    onMove(_,pt){P.ins=Math.round(Math.max(0,Math.min(1,pt.x/s+1))*100)/100;draw();const now=performance.now();if(now-(off||0)>150){off=now;lab.ui?.sync?.()}},onEnd(){lab.ui?.sync?.()}});
  layout();mark();draw();texts();
  const shot=(pos,target,fov,pp,pf=62)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([6.2,4.6,8.4],[1.2,-.5,-.6],46,[9,7.5,14]),side:shot([.9,.6,9.6],[.9,-.3,0],40,[1.2,1,15])},
    onStep(){anim=null;lockQ();if(!P.batt)P.Qlock=M.C({...P,ins:0})*P.V0*1e12;layout();mark();draw();texts()},
    onParam(k){if(k==='batt'){lockQ();draw();lab.ui?.sync?.();return}if(k==='field'){draw();return}if(k==='t'&&P.t>P.d){P.t=P.d;lab.ui?.sync?.()}if(k==='d'&&P.t>P.d){P.t=P.d;lab.ui?.sync?.()}refresh()},
    action(id){if(id==='slide'){anim={from:P.ins,to:P.ins>.5?0:1,t:0,dur:2.2};lab.setPlaying(true)}
      else if(id==='mark'){mark();draw()}
      lab.ui?.sync?.()},
    play(){if(!anim)this.action('slide');else lab.setPlaying(!lab.playing)},
    update(dt){tT+=dt;if(dirty&&tT>(anim&&lab.playing?.4:.12)){tT=0;texts()}
      if(!anim||!lab.playing)return;anim.t=Math.min(anim.dur,anim.t+dt);const u=anim.t/anim.dur,e=u<.5?2*u*u:1-2*(1-u)**2;P.ins=Math.round((anim.from+(anim.to-anim.from)*e)*100)/100;draw();
      if(Math.floor(anim.t*6)!==Math.floor((anim.t-dt)*6))lab.ui?.sync?.();
      if(anim.t>=anim.dur){anim=null;lab.setPlaying(false);lab.ui?.sync?.()}}}}

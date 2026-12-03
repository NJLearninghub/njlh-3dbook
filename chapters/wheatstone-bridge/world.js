// World: two benches. The Wheatstone bridge is a diamond of four resistors A–B–C–D with a galvanometer across BD and the cell
// below (they change places with "swap"). The metre bridge is a 100 cm wire with copper strips, two gaps for X and Y, a galvanometer
// from the middle strip to a jockey that you drag along the wire. The needle swings with the galvanometer current from model.js.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import {wire,drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const wmat=fill(0x3a3631),resMat=fill(0xd9c9a3,.05),bandC=[0x7a4b22,0x2f2b26,0xc8433a],cu=fill(0xb87333,.08);
  const W=(g,...p)=>{const w=wire(p.map(([x,y])=>V(x,y)),.035,wmat);g.add(w);return w};
  function resistor(len=1.2,rad=.16){const g=new THREE.Group(),b=ink(new THREE.CylinderGeometry(rad,rad,len,20),{mat:resMat});b.rotation.z=Math.PI/2;g.add(b);
    bandC.forEach((c,i)=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(rad*1.04,rad*1.04,len*.07,20),fill(c,.05));s.rotation.z=Math.PI/2;s.position.x=-len*.28+i*len*.2;g.add(s)});return g}
  /** cell along local x, + end at −x (so current leaves towards −x), leads end at ±0.62 */
  function cell(){const g=new THREE.Group(),b=ink(new THREE.CylinderGeometry(.27,.27,.8,24),{mat:fill(0x2f2b26)});b.rotation.z=Math.PI/2;b.position.x=.1;
    const c=ink(new THREE.CylinderGeometry(.28,.28,.2,24),{mat:fill(0xd9a400,.1)});c.rotation.z=Math.PI/2;c.position.x=-.4;
    const n=ink(new THREE.CylinderGeometry(.08,.08,.1,12),{mat:fill(0xb9b2a4)});n.rotation.z=Math.PI/2;n.position.x=-.55;
    g.add(b,c,n,wire([V(.5,0),V(.62,0)],.035,wmat),wire([V(-.6,0),V(-.62,0)],.035,wmat));return g}
  /** galvanometer dial facing the camera; g.needle turns about the centre; leads end at ±0.6 along local y */
  function galvo(){const g=new THREE.Group(),d=ink(new THREE.CylinderGeometry(.5,.5,.16,40),{mat:fill(0x2f2b26)});d.rotation.x=Math.PI/2;
    const face=new THREE.Mesh(new THREE.CircleGeometry(.43,40),fill(0xf6f1e4));face.position.z=.09;
    const tk=new THREE.Group();for(let i=-4;i<=4;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.015,i?.06:.1,.01),fill(0x2f2b26));const a=i*.25;t.position.set(.34*Math.sin(a),.34*Math.cos(a)-.12,.1);t.rotation.z=-a;tk.add(t)}
    const nd=new THREE.Group(),nm=new THREE.Mesh(new THREE.BoxGeometry(.025,.46,.012),fill(COL.red,.3));nm.position.y=.23;nd.add(nm);nd.position.set(0,-.12,.115);
    const gl=label('G',{size:.22,color:'#5b544a'});gl.position.set(0,-.27,.14);
    g.add(d,face,tk,nd,gl,wire([V(0,.5),V(0,.6)],.035,wmat),wire([V(0,-.5),V(0,-.6)],.035,wmat));g.needle=nd;g.ang=0;g.vel=0;return g}
  // ── Wheatstone bridge ─────────────────────────────────────────────
  const wb=new THREE.Group();root.add(wb);
  {const b=ink(new THREE.BoxGeometry(10.5,9.4,.1),{mat:fill(0xefe8d8),shadow:false});b.position.set(0,-.35,-.75);wb.add(b)}
  const N={A:V(-3.2,0),B:V(0,2.3),C:V(3.2,0),D:V(0,-2.3)},arms=[['P','A','B'],['Q','B','C'],['R','A','D'],['S','D','C']];
  const armLab={};
  for(const [k,a,b] of arms){const pa=N[a],pb=N[b],m=pa.clone().lerp(pb,.5),d=pb.clone().sub(pa),u=d.clone().normalize(),r=resistor();
    r.position.copy(m);r.rotation.z=Math.atan2(d.y,d.x);wb.add(r);W(wb,[pa.x,pa.y],[m.x-u.x*.6,m.y-u.y*.6]);W(wb,[m.x+u.x*.6,m.y+u.y*.6],[pb.x,pb.y]);
    armLab[k]=label('',{size:.27});wb.add(armLab[k])}
  armLab.P.position.set(-2.1,1.75,0);armLab.Q.position.set(2.1,1.75,0);armLab.R.position.set(-2.1,-1.75,0);armLab.S.position.set(2.1,-1.75,0);
  for(const [k,p] of Object.entries(N)){const s=new THREE.Mesh(new THREE.SphereGeometry(.08,12,8),wmat);s.position.copy(p);wb.add(s);
    const l=label(k,{size:.32});l.position.copy(p).add(k==='A'?V(-.42,0):k==='C'?V(.42,0):k==='B'?V(0,.42):V(.42,-.25));wb.add(l)}
  W(wb,[0,2.3],[0,.62]);W(wb,[0,-.62],[0,-2.3]);W(wb,[-3.2,0],[-3.2,-3.6],[-.62,-3.6]);W(wb,[.62,-3.6],[3.2,-3.6],[3.2,0]);
  const wG=galvo(),wC=cell();wb.add(wG,wC);
  const vB=label('',{size:.25,color:'#2b7de9'}),vD=label('',{size:.25,color:'#2b7de9'}),igW=label('',{size:.27,color:'#c8433a'}),eW=label('',{size:.25});
  vB.position.set(1.15,2.65,0);vD.position.set(1.15,-2.65,0);wb.add(vB,vD,igW,eW);
  function placeW(){if(P.swap){wG.position.set(0,-3.6,0);wG.rotation.z=Math.PI/2;wC.position.set(0,0,0);wC.rotation.z=-Math.PI/2;igW.position.set(0,-4.35,0);eW.position.set(.95,0,0)}
    else{wG.position.set(0,0,0);wG.rotation.z=0;wC.position.set(0,-3.6,0);wC.rotation.z=0;igW.position.set(1.2,0,0);eW.position.set(0,-4.15,0)}}
  // ── metre bridge ──────────────────────────────────────────────────
  const mb=new THREE.Group();root.add(mb);const XA=-4,XC=4,YW=-.4,cm=l=>XA+(XC-XA)*l/100;
  {const b=ink(new THREE.BoxGeometry(10.6,6.4,.24),{mat:fill(0xc9a77a),shadow:false});b.position.set(0,-.2,-.42);mb.add(b)}
  {const w=ink(new THREE.CylinderGeometry(.022,.022,XC-XA,8),{mat:fill(0x8f8a80,.1),edges:false});w.rotation.z=Math.PI/2;w.position.set(0,YW,0);mb.add(w)}
  {const r=ink(new THREE.BoxGeometry(8.3,.5,.04),{mat:fill(0xf3ead2),shadow:false});r.position.set(0,-.95,-.27);mb.add(r);
    const pts=[];for(let i=0;i<=100;i++){const x=cm(i),h=i%10?(i%5?.08:.13):.2;pts.push(V(x,-.72,-.24),V(x,-.72-h,-.24))}
    const g=new THREE.BufferGeometry().setFromPoints(pts);mb.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2f2b26})));
    for(let i=0;i<=100;i+=10){const t=label(String(i),{size:.17,color:'#5b544a'});t.position.set(cm(i),-1.08,-.2);mb.add(t)}
    const cmL=label('cm',{size:.16,color:'#5b544a'});cmL.position.set(4.35,-1.08,-.2);mb.add(cmL)}
  const strip=(x1,y1,x2,y2)=>{const h=x1===x2,b=ink(new THREE.BoxGeometry(h?.22:Math.abs(x2-x1)+.22,h?Math.abs(y2-y1)+.22:.22,h?.1:.08),{mat:cu,thr:40});b.position.set((x1+x2)/2,(y1+y2)/2,h?-.21:-.22);mb.add(b)};
  strip(-4.3,YW,-4.3,1.6);strip(-4.3,1.6,-2.45,1.6);strip(-4.3,YW,XA,YW);strip(-1.35,1.6,1.35,1.6);strip(2.45,1.6,4.3,1.6);strip(4.3,1.6,4.3,YW);strip(XC,YW,4.3,YW);
  const box=x=>{const g=new THREE.Group(),b=ink(new THREE.BoxGeometry(.7,.42,.36),{mat:fill(0x5a3d26)}),t=ink(new THREE.BoxGeometry(.5,.08,.2),{mat:fill(0x2f2b26)});t.position.y=.25;g.add(b,t,wire([V(-.55,0),V(-.35,0)],.035,wmat),wire([V(.35,0),V(.55,0)],.035,wmat));g.position.set(x,1.6,0);mb.add(g);return g};
  box(-1.9);box(1.9);
  const shG=new THREE.Group();mb.add(shG);{const r=resistor(.8,.12);r.position.set(1.9,2.35,0);shG.add(r);W(shG,[1.4,1.6],[1.4,2.35],[1.5,2.35]);W(shG,[2.3,2.35],[2.4,2.35],[2.4,1.6])}
  const gapL=[label('',{size:.25}),label('',{size:.25})];gapL[0].position.set(-1.9,2.15,0);mb.add(...gapL);
  const bL=label('B',{size:.26});bL.position.set(.25,1.95,0);mb.add(bL);
  for(const [t,x] of [['A',-4.62],['C',4.62]]){const l=label(t,{size:.28});l.position.set(x,YW,0);mb.add(l)}
  const mG=galvo();mG.position.set(0,.75,0);mb.add(mG);W(mb,[0,1.6],[0,1.35]);
  const jock=new THREE.Group();{const k=ink(new THREE.ConeGeometry(.09,.32,4),{mat:fill(0x2f2b26)});k.rotation.z=Math.PI;k.position.y=.16;
    const h=ink(new THREE.CylinderGeometry(.07,.07,.5,12),{mat:fill(COL.acc2,.2)});h.position.y=.55;jock.add(k,h)}mb.add(jock);
  const lead=line(0x3a3631);mb.add(lead);const jl=label('',{size:.24,color:'#a35f00'});mb.add(jl);
  W(mb,[-4.3,YW],[-4.3,-2.3],[-.62,-2.3]);W(mb,[.62,-2.3],[4.3,-2.3],[4.3,YW]);const mC=cell();mC.position.set(0,-2.3,0);mb.add(mC);
  const cL=label(`${M.MB.E} V cell with ${M.MB.r} Ω`,{size:.22,color:'#5b544a'});cL.position.set(0,-2.78,0);mb.add(cL);
  const igM=label('',{size:.27,color:'#c8433a'});igM.position.set(1.35,.75,0);mb.add(igM);
  drag(lab,[{obj:jock}],{plane:new THREE.Plane(V(0,0,1),0),onStart(){anim=null},onMove(it,pt){P.l=Math.round(Math.min(99,Math.max(1,(pt.x-XA)/(XC-XA)*100))*10)/10;placeJ();dirty=true;lab.ui?.sync?.()}});
  function placeJ(){const x=cm(P.l);jock.position.set(x,YW+.02,0);lead.setPts([V(0,.15,0),V(0,-.05,0),V(x,.5,0),V(x,YW+.82,0)]);jl.position.set(x,YW+1.05,0)}
  // ── shared ────────────────────────────────────────────────────────
  let dirty=true,tT=1,anim=null,tS=0;
  const isM=()=>P.mode==='metre';
  function layout(){wb.visible=!isM();mb.visible=isM();placeW();placeJ();shG.visible=P.shunt;dirty=true}
  const f=M.fmt;
  function texts(){const s=M.solve(P);
    if(isM()){const [l,r]=P.xy?['Y = '+f(P.Y)+' Ω','X']:['X','Y = '+f(P.Y)+' Ω'];gapL[0].setText(l);gapL[1].setText(r+(P.shunt?' ∥ 12 Ω':''));gapL[1].position.set(1.9,P.shunt?2.85:2.15,0);
      jl.setText(`l = ${f(P.l)} cm`);igM.setText(`I_g = ${M.amp(s.Ig)}`)}
    else{for(const k of 'PQRS')armLab[k].setText(`${k} = ${f(P[k])} Ω`);vB.setText(`V_B = ${f(s.VB)} V`);vD.setText(`V_D = ${f(s.VD)} V`);
      igW.setText(`I_g = ${M.amp(s.Ig)}`);eW.setText(`E = ${f(P.E)} V`)}
    dirty=false}
  function needle(g,dt,target){const k=60,c=9;g.vel+=(k*(target-g.ang)-c*g.vel)*dt;g.ang+=g.vel*dt;g.needle.rotation.z=-g.ang}
  layout();texts();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{bridge:shot([.3,.2,12.5],[0,-.5,0],50,[0,-.4,20]),metre:shot([.2,.6,11.5],[0,0,0],50,[0,0,19])},
    onStep(){anim=null;layout();texts()},
    onParam(k){if(k!=='l')anim=null;layout()},
    action(id){if(id==='mode'){P.mode=P.mode==='wheat'?'metre':'wheat';anim=null;layout()}
      else if(id==='find'&&isM()){anim={from:P.l,to:Math.round(M.lBalance(P)*10)/10,t:0,dur:1.4};lab.setPlaying(true)}
      lab.ui?.sync?.()},
    play(){if(isM())this.action('find')},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}
      if(anim&&lab.playing){anim.t=Math.min(anim.dur,anim.t+dt);const u=anim.t/anim.dur,e=u<.5?2*u*u:1-2*(1-u)**2;P.l=Math.round((anim.from+(anim.to-anim.from)*e)*10)/10;placeJ();dirty=true;
        tS+=dt;if(tS>.15||anim.t>=anim.dur){tS=0;lab.ui?.sync?.()}if(anim.t>=anim.dur){anim=null;lab.setPlaying(false)}}
      const Ig=M.solve(P).Ig,ref=isM()?2e-3:8e-3,tg=1.05*Math.tanh(Ig/ref);needle(isM()?mG:wG,Math.min(dt,.05),tg)}}}

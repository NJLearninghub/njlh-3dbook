// World: the textbook DC motor in 3D. Coil ABCD on an axle (along z) between N and S poles; field lines run N → S (+x).
// The coil's ends go to a split ring (halves P and Q) that turns with it; fixed brushes X (+) and Y (−) press on the ring.
// Before ▶ the coil is held so the forces can be studied (arrows: current orange, force green, field blue).
// ▶ releases it: J dω/dt = τ(φ) − Cω, with τ from model.js. "Plain rings" keeps the current one way (it rocks);
// a second coil at 90° with its own split ring removes the dead spot.
import * as THREE from 'three';
import {ink,fill,hatch,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const GREY='#7a705e',ORANGE='#e0662a',GREEN='#2e9b5b',BLUE='#2b7de9';
const f0=v=>(+v).toFixed(0),f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
const S=60,AY=3.2,H=M.L/2*S,RR=.38,RH=.3,ZR1=2.55,ZR2=2.05,ZF=3.2,ZB=-2.35,G=M.GAP*Math.PI/180,X=new THREE.Vector3(1,0,0);
const COPPER=0xc8793a,COPPER2=0x9a5a2a;
function rod(a,b,r,mat){const d=new THREE.Vector3().subVectors(b,a),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),10),mat);
  m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;return m}
function wire(pts,r,mat){const g=new THREE.Group();for(let i=0;i<pts.length-1;i++)g.add(rod(pts[i],pts[i+1],r,mat));
  for(let i=1;i<pts.length-1;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),mat);s.position.copy(pts[i]);g.add(s)}return g}
const DOTG=new THREE.SphereGeometry(.07,8,6),dotM=fill(0xffc24d,.6);
const disposeTree=o=>o.traverse(q=>{q.geometry?.dispose?.()});

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={main:root};
  {const f=ink(new THREE.BoxGeometry(34,.06,10),{mat:fill(0xe2dccd),shadow:false});f.position.set(4,-.01,0);root.add(f)}  // top at y=.02, clear of the stage sheet at y=0 (no z-fighting)
  // ---------- magnets and field ----------
  const mag=(x,hex,t)=>{const g=new THREE.Group(),b=ink(new THREE.BoxGeometry(2,4.4,4.4),{mat:fill(hex,.15)});b.position.set(x,AY,0);g.add(b);
    const base=ink(new THREE.BoxGeometry(2.4,1,4.8),{mat:fill(0x8a8070)});base.position.set(x,.5,0);g.add(base);const bh=hatch(2.4,1,9);bh.position.set(x,.5,2.42);g.add(bh);
    const l=label(t,{size:.75,color:'#'+hex.toString(16).padStart(6,'0')});l.position.set(x,AY+2.75,1.2);g.add(l);root.add(g);b.userData.lab=l;return b};
  const magN=mag(-4.4,COL.red,'N'),magS=mag(4.4,COL.blue,'S');
  const poles=()=>{const sw=P.swap;for(const [b,isN] of[[magN,!sw],[magS,sw]]){b.userData.mesh.material.color.setHex(isN?COL.red:COL.blue);b.userData.mesh.material.emissive.setHex(isN?COL.red:COL.blue);
    b.userData.lab.setText(isN?'N':'S')}field.scale.x=sw?-1:1};
  const field=new THREE.Group();root.add(field);
  for(const y of[AY-1.7,AY,AY+1.7])for(const z of[-1.6,1.6]){const l=line(COL.blue,{dashed:true,opacity:.7});l.setPts([V(-3.4,y,z),V(3.4,y,z)]);field.add(l);
    for(const x of[-2.9,2.3]){const a=arrow(COL.blue,{radius:.025,head:.22});a.set(V(x,y,z),V(.6,0,0));field.add(a)}}
  const bLab=label('B (N → S)',{size:.36,color:BLUE});bLab.position.set(0,AY+2.1,-2.4);field.add(bLab);
  const BX=()=>X.clone().multiplyScalar(P.swap?-1:1);
  // ---------- stand, axle, battery ----------
  const post=z=>{const p=ink(new THREE.BoxGeometry(.4,AY,.35),{mat:fill(0x8a8070)});p.position.set(0,AY/2,z);root.add(p);return p};post(ZB);const postF=post(ZF);
  const axle=rod(V(0,AY,ZB-.15),V(0,AY,ZF+.2),.07,fill(0x9aa3aa));root.add(axle);
  const bat=new THREE.Group();root.add(bat);
  const batC=ink(new THREE.CylinderGeometry(.42,.42,2,20),{mat:fill(0x3d4650)});batC.rotation.z=Math.PI/2;batC.position.set(0,.45,4.4);bat.add(batC);
  const batT=ink(new THREE.CylinderGeometry(.14,.14,.2,12),{mat:fill(0xb8b0a0)});batT.rotation.z=Math.PI/2;bat.add(batT);
  const batL=label('',{size:.34});batL.position.set(0,1.25,4.4);bat.add(batL);
  const keyB=ink(new THREE.BoxGeometry(.5,.12,.9),{mat:fill(0x8a8070)});keyB.position.set(1.5,.5,3.45);root.add(keyB);
  const lever=new THREE.Group();lever.position.set(1.5,.62,3.05);root.add(lever);{const r=rod(V(0,0,0),V(0,0,.8),.05,fill(0x9aa3aa));lever.add(r)}
  const keyL=label('',{size:.3});keyL.position.set(2.35,.95,3.45);root.add(keyL);
  // brushes and their leads (pair 1 at ZR1, pair 2 at ZR2)
  const carbon=fill(0x34383c),wmat=fill(0x5b5346);
  const brushPair=z=>{const g=new THREE.Group();root.add(g);const bx=[];
    for(const sx of[1,-1]){const b=ink(new THREE.BoxGeometry(.3,.22,.24),{mat:carbon});b.position.set(sx*(RR+.17),AY,z);g.add(b);bx.push(b);
      const hold=ink(new THREE.BoxGeometry(.18,.4,.3),{mat:fill(0x8a8070)});hold.position.set(sx*(RR+.45),AY,z);g.add(hold);
      const wp=[V(sx*(RR+.54),AY,z),V(sx*1.5,AY,z),V(sx*1.5,.45,z),V(sx*1.5,.45,4.4),V(sx*1.0,.45,4.4)];g.add(wire(wp,.035,wmat));bx.push(wp)}
    return{g,X:bx[0],Y:bx[2],wx:bx[1],wy:bx[3]}};
  const BR=[brushPair(ZR1),brushPair(ZR2)];
  const xL=label('X',{size:.38}),yL=label('Y',{size:.38});xL.position.set(RR+.2,AY+.55,ZR1+.15);yL.position.set(-RR-.2,AY+.55,ZR1+.15);root.add(xL,yL);
  // ---------- the turning part ----------
  const rot=new THREE.Group();rot.position.set(0,AY,0);root.add(rot);
  const coilMat=[fill(COPPER,.12),fill(0xa0662f,.12)],ringCol=[0xd89a4a,0x8f5627];
  const C=[{},{}];
  function makeRing(z,c){const g=new THREE.Group();
    for(let k=0;k<2;k++){const m=ink(new THREE.CylinderGeometry(RR,RR,RH,28,1,false,c+k*Math.PI+G,Math.PI-2*G),{mat:fill(ringCol[k],.08),thr:40});m.rotation.x=Math.PI/2;m.position.z=z;g.add(m)}
    return g}
  function buildCoil(i){const c=C[i],first=!c.g;
    if(first){c.g=new THREE.Group();c.g.rotation.z=i*Math.PI/2;rot.add(c.g);c.body=new THREE.Group();c.rh=new THREE.Group();c.g.add(c.body,c.rh)}
    else{for(const o of[...c.body.children]){c.body.remove(o);disposeTree(o)}}
    const g=c.body,h=M.width(P)/2*S,zr=i?ZR2:ZR1,rl=i?RR:RR+.16,m=coilMat[i];
    const A=V(h,0,H),B=V(h,0,-H),Cc=V(-h,0,-H),D=V(-h,0,H);
    for(const o of[-.07,0,.07]){const sh=new THREE.Vector3(0,o,0);g.add(wire([A.clone().add(sh),B.clone().add(sh),Cc.clone().add(sh),D.clone().add(sh)],.045,m))}
    g.add(wire([A,V(rl,0,H),V(rl,0,zr-RH/2-.12),V(RR*.9,0,zr)],.035,m),wire([D,V(-rl,0,H),V(-rl,0,zr-RH/2-.12),V(-RR*.9,0,zr)],.035,m));
    const nm=i?['A′','B′','C′','D′']:['A','B','C','D'];
    [A,B,Cc,D].forEach((p,k)=>{const l=label(nm[k],{size:.36,color:i?'#8f5627':'#1d1b18'});l.position.copy(p).add(V(Math.sign(p.x)*.35,.3,Math.sign(p.z)*.3));g.add(l)});
    {const hit=new THREE.Mesh(new THREE.BoxGeometry(2*h+.3,.3,2*H+.3),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));g.add(hit)}
    if(!i){if(!c.dots)c.dots=dots(c.g,18);setPath(c.dots,[V(RR*.9,0,zr),V(rl,0,zr-RH/2-.12),V(rl,0,H),A,B,Cc,D,V(-rl,0,H),V(-rl,0,zr-RH/2-.12),V(-RR*.9,0,zr)])}
    c.h=h;if(!first)return;
    const ring=makeRing(zr,0);c.rh.add(ring);c.ring=ring;c.ringP=ring.children[0];c.ringQ=ring.children[1];
    if(!i){const pl=label('P',{size:.32}),ql=label('Q',{size:.32});pl.position.set(RR+.32,0,zr+.32);ql.position.set(-RR-.32,0,zr+.32);c.rh.add(pl,ql);c.pq=[pl,ql];
      const pr=new THREE.Group();for(const [dz,k] of[[.2,0],[-.2,1]]){const q=ink(new THREE.CylinderGeometry(RR,RR,.18,28),{mat:fill(ringCol[k],.15),thr:40});q.rotation.x=Math.PI/2;q.position.z=zr+dz;pr.add(q)}
      c.rh.add(pr);c.plain=pr}}
  buildCoil(0);buildCoil(1);
  // arrows: current (orange), force (green), field at AB (blue)
  const iA=[arrow(COL.acc2,{radius:.05,head:.28,text:'I'}),arrow(COL.acc2,{radius:.05,head:.28,text:'I'}),arrow(COL.acc2,{radius:.04,head:.24})];
  const fA=[arrow(COL.ok,{radius:.07,head:.34,text:'F'}),arrow(COL.ok,{radius:.07,head:.34,text:'F'})];
  const bA=arrow(COL.blue,{radius:.05,head:.28,text:'B'});
  for(const a of[...iA,...fA,bA]){root.add(a);if(a.label)root.add(a.label)}
  const flem=label('Left hand: First finger Field · seCond finger Current · thuMb Force',{size:.32,color:GREEN});flem.position.set(0,7.9,-1);root.add(flem);
  const info=label('',{size:.36}),info2=label('',{size:.3,color:GREY});info.position.set(0,7.3,-1);info2.position.set(0,6.8,-1);root.add(info,info2);
  // front-view marks: ⊗ current away from you, ⊙ toward you; lines of action, lever arm d, angle φ
  const ZFv=1.75,mk=[label('',{size:.42,color:ORANGE}),label('',{size:.42,color:ORANGE})],geo2=new THREE.Group();root.add(geo2,...mk);
  const loa=[line(COL.ok,{dashed:true}),line(COL.ok,{dashed:true})],dL=line(COL.ink),dT=label('',{size:.3}),arcL=line(COL.blue),arcT=label('',{size:.3,color:BLUE});geo2.add(...loa,dL,dT,arcL,arcT);
  // current-flow dots (conventional current)
  function dots(parent,n){const g=new THREE.Group();parent.add(g);const ds=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(DOTG,dotM);g.add(m);ds.push(m)}return{g,ds,pts:[],cum:[0],tot:1,u:0}}
  function setPath(D,pts){D.pts=pts;D.cum=[0];for(let i=1;i<pts.length;i++)D.cum.push(D.cum[i-1]+pts[i].distanceTo(pts[i-1]));D.tot=D.cum[D.cum.length-1]}
  function at(D,u,o){u=((u%D.tot)+D.tot)%D.tot;let i=1;while(i<D.cum.length-1&&D.cum[i]<u)i++;const a=D.cum[i-1],b=D.cum[i];return o.copy(D.pts[i-1]).lerp(D.pts[i],(u-a)/Math.max(b-a,1e-9))}
  function moveDots(D,du){D.u+=du;D.ds.forEach((m,i)=>at(D,D.u+i*D.tot/D.ds.length,m.position))}
  const dR=dots(root,8),dLft=dots(root,8);setPath(dR,[...BR[0].wx].reverse());setPath(dLft,BR[0].wy);
  // turning effect against coil angle (board to the right)
  const GX0=9.4,GX1=17.4,GYc=2.6,GU=2,GZ=0;
  const gx=a=>GX0+a/360*(GX1-GX0),gy=f=>GYc+f*GU;
  const gback=ink(new THREE.BoxGeometry(GX1-GX0+1.9,6.6,.1),{mat:fill(0xf6f1e6),shadow:false});gback.position.set((GX0+GX1)/2-.2,GYc+.75,GZ-.12);root.add(gback);
  const gax=line(COL.ink),gcur=line(COL.acc),gdot=ink(new THREE.SphereGeometry(.14,16,12),{mat:fill(COL.acc,.4)});root.add(gax,gcur,gdot);
  const gT=label('Turning effect against coil angle',{size:.34,color:GREY});gT.position.set((GX0+GX1)/2,GYc+3.7,GZ);root.add(gT);
  {const a=label('angle turned from flat (°)',{size:.26,color:GREY});a.position.set(GX1-1.2,GYc-2.75,GZ);root.add(a);
   for(const d of[90,180,270,360]){const t=line(COL.ink),l=label(String(d),{size:.24,color:GREY});t.setPts([V(gx(d),GYc,GZ),V(gx(d),GYc-.12,GZ)]);l.position.set(gx(d),GYc-.4,GZ);root.add(t,l)}
   for(const f of[1,-1]){const t=line(COL.ink),l=label(f>0?'+100%':'−100%',{size:.24,color:GREY});t.setPts([V(GX0,gy(f),GZ),V(GX0-.12,gy(f),GZ)]);l.position.set(GX0-.65,gy(f),GZ);root.add(t,l)}}
  gax.setPts([V(GX0,gy(1.55),GZ),V(GX0,gy(-1.15),GZ),V(GX0,GYc,GZ),V(GX1,GYc,GZ)]);
  const bandM=new THREE.MeshBasicMaterial({color:0x9a917f,transparent:true,opacity:.28,depthWrite:false}),bands=[0,90,180,270].map(a=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(gx(2*M.GAP)-GX0,2.7*GU),bandM);m.position.set(gx(a),GYc+.2*GU,GZ-.05);root.add(m);return m});
  const gapT=label('grey: brushes on a gap, no current',{size:.24,color:GREY});gapT.position.set((GX0+GX1)/2,GYc-3.15,GZ);root.add(gapT);

  // ---------- state ----------
  let t=0,running=false,held=true,phi=0,w=0;const HS=1/600,rad=d=>d*Math.PI/180;
  const drive=()=>(P.rev!==P.swap)?1:-1;   // sense of rotation the motor drives (+1 anticlockwise seen from the front)
  function accel(f,om){return(M.torque(P,f)-M.C*om-M.TS*Math.sign(om))/M.J}
  function stepRK(h){const a1=accel(phi,w),k1=w,a2=accel(phi+h/2*k1,w+h/2*a1),k2=w+h/2*a1,a3=accel(phi+h/2*k2,w+h/2*a2),k3=w+h/2*a2,a4=accel(phi+h*k3,w+h*a3),k4=w+h*a3;
    phi+=h/6*(k1+2*k2+2*k3+k4);w+=h/6*(a1+2*a2+2*a3+a4)}
  const wv=(i,v)=>C[i].g.localToWorld(v.clone());
  // every text label in the scene can be switched off at once; this hides the drawing only, not the object, so the rest of the logic is untouched
  const applyLabels=()=>{const on=P.labels!==false;root.traverse(o=>{if(o.isSprite&&o.material.visible!==on)o.material.visible=on})};
  let txT=1;const noRecv=()=>rot.traverse(o=>{if(o.isMesh)o.receiveShadow=false});
  function place(){const txt=!running||txT>=.12;if(txt)txT=0;rot.rotation.z=phi;rot.updateMatrixWorld(true);const two=P.coils===2;C[1].g.visible=BR[1].g.visible=two;
    const plain=P.ring!=='split';C[0].ring.visible=!plain;C[0].plain.visible=plain;for(const l of C[0].pq)l.visible=!plain;BR[0].X.position.z=ZR1+(plain?.2:0);BR[0].Y.position.z=ZR1-(plain?.2:0);
    const s=M.sense(P,phi),tau=M.torque(P,phi),F=M.force(P),flen=Math.min(.8+.9*F,3.6),h=C[0].h;
    // current A→B runs along −z in the coil's frame; F = I L × B
    const up=new THREE.Vector3(0,1,0);
    const sides=[[V(h,0,0),-1],[V(-h,0,0),1]];
    sides.forEach(([p,dz],k)=>{const wp=wv(0,p),out=V(Math.sign(p.x)*Math.cos(phi),Math.sign(p.x)*Math.sin(phi),0).multiplyScalar(.42);
      const iv=V(0,0,dz*s),fv=iv.clone().cross(BX());
      iA[k].set(wp.clone().add(out).add(V(0,0,-iv.z*.7)),iv.clone().multiplyScalar(1.4));iA[k].visible=s!==0;if(iA[k].label)iA[k].label.visible=s!==0;
      fA[k].set(wp.clone().add(out.clone().multiplyScalar(.6)),fv.clone().multiplyScalar(flen));fA[k].visible=s!==0;fA[k].label.visible=s!==0;fA[k].label.setText(`F = ${f2(F)} N`)});
    {const b=wv(0,V(h,0,-H)),c=wv(0,V(-h,0,-H)),d=new THREE.Vector3().subVectors(c,b).normalize().multiplyScalar(s),mid=b.clone().add(c).multiplyScalar(.5).add(V(0,0,-.35));
      iA[2].set(mid.clone().addScaledVector(d,-.5),d.clone().multiplyScalar(1));iA[2].visible=s!==0}
    const showB=!running&&t===0;bA.visible=bA.label.visible=showB;if(showB){const wp=wv(0,V(h,0,0)),bx=BX();bA.set(wp.clone().add(V(-.1-(P.swap?-1.3:0),0,1.05)),bx.multiplyScalar(1.3))}
    for(const a of[...iA,...fA]){if(!P.forces){a.visible=false;if(a.label)a.label.visible=false}}if(!P.forces)bA.visible=bA.label.visible=false;
    flem.visible=showB&&P.forces;field.visible=P.field;
    batT.position.set(P.rev?-1.05:1.05,.45,4.4);batL.setText(P.rev?'+ on Y      − on X':'− on Y      + on X');
    lever.rotation.x=P.on?0:.6;keyL.setText(P.on?'key K: on':'key K: off');
    // front-view marks, lever arm, angle
    const cph=Math.cos(phi),sph=Math.sin(phi),xa=h*cph,ya=h*sph;
    [[V(xa,AY+ya,ZFv+.25),-s],[V(-xa,AY-ya,ZFv+.25),s]].forEach(([p,z],k)=>{mk[k].position.copy(p);mk[k].setText(z<0?'⊗':'⊙');mk[k].visible=P.forces&&s!==0});
    geo2.visible=P.forces;
    loa[0].setPts([V(xa,AY-2.7,ZFv),V(xa,AY+2.7,ZFv)]);loa[1].setPts([V(-xa,AY-2.7,ZFv),V(-xa,AY+2.7,ZFv)]);loa[0].visible=loa[1].visible=s!==0;
    dL.setPts([V(-xa,AY-2.5,ZFv),V(xa,AY-2.5,ZFv)]);if(txt)dT.setText(`lever arm d = b cos φ = ${f1(M.width(P)*Math.abs(cph)*100)} cm`);dT.position.set(0,AY-2.85,ZFv);
    {const ps=Math.atan2(sph,cph),a0=cph>=0?0:Math.PI,dl=Math.atan2(Math.sin(ps-a0),Math.cos(ps-a0)),pts=[];for(let i=0;i<=24;i++){const q=a0+dl*i/24;pts.push(V(1.25*Math.cos(q),AY+1.25*Math.sin(q),ZFv))}
      arcL.setPts(pts);const qm=a0+dl/2;arcT.position.set(1.75*Math.cos(qm)+(cph>=0?.35:-.35),AY+1.75*Math.sin(qm),ZFv);if(txt)arcT.setText(`φ = ${f0(Math.abs(dl)*180/Math.PI)}°`)}
    dR.g.visible=dLft.g.visible=C[0].dots.g.visible=P.dots;
    {const a=((phi*drive()*180/Math.PI)%360+360)%360;gdot.position.set(gx(a),gy(M.torque(P,phi)*drive()/M.tauMax(P)),GZ+.05)}
    // split-ring contact glow: the half touching X
    const cP=Math.cos(phi)>0;for(const [k,m] of[[0,C[0].ringP],[1,C[0].ringQ]])m.userData.mesh.material.emissiveIntensity=s!==0&&(k===0)===cP?.45:.08;
    const ab=s>0?'A → B':s<0?'B → A':'no current (brushes on the gaps)',pl=Math.abs(Math.atan2(Math.sin(phi),Math.abs(Math.cos(phi))))*180/Math.PI;
    if(txt){info.setText(`current in AB: ${ab} · τ = ${f1(Math.abs(tau)*1000)} mN·m · ${f1(Math.abs(M.rpm(w)))} rpm`);
    info2.setText(P.ring==='split'?`split ring · coil plane at ${f0(pl)}° to the field`:`plain rings: current in AB never reverses · plane at ${f0(pl)}°`)}
    lab.state={phi,omega:w,tau,s,rpm:Math.abs(M.rpm(w))}}
  function setGraph(){const g=lab.graph;if(!P.graph){g.show(false);return}
    const k=P.coils===2?1.5:1.15;
    g.set([{key:'tau',label:'τ',unit:'mN·m',color:'acc',range:()=>M.tauMax(P)*1000*k},{key:'i',label:'I in AB',unit:'A',color:'acc2',range:()=>P.I*1.3},
      {key:'w',label:'speed',unit:'rpm',color:'ok',range:()=>Math.max(M.rpm(M.steadyOmega(P))*1.35,35)}],{title:'Torque, current in AB, speed',window:6,xlabel:'t (s)'});g.show(true)}
  function startState(){t=0;held=true;phi=rad(P.phi0);w=0}
  function layoutBoard(){const pts=[];for(let i=0;i<=720;i++){const a=i/2;pts.push(V(gx(a),gy(M.torque(P,a*Math.PI/180*drive())*drive()/M.tauMax(P)),GZ))}gcur.setPts(pts);
    const split=P.ring==='split';bands.forEach((b,k)=>b.visible=split&&(k%2===1||P.coils===2));gapT.visible=split}
  function reset(){running=false;lab.setPlaying(false);startState();lab.graph.clear();poles();layoutBoard();place()}
  function go(){reset();running=true;held=false;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function advance(h){const n=Math.max(1,Math.ceil(h/HS)),dh=h/n;for(let i=0;i<n;i++){if(Math.abs(w)<.02&&Math.abs(M.torque(P,phi))<=M.TS)w=0;else stepRK(dh);t+=dh}}
  function sample(){if(!lab.graph.on)return;lab.graph.push(t,{tau:M.torque(P,phi)*1000*drive(),i:M.sense(P,phi)*P.I,w:M.rpm(w)*drive()})}
  startState();poles();layoutBoard();noRecv();place();setGraph();

  const coilRead=()=>{const s=M.sense(P,phi),pl=Math.abs(Math.atan2(Math.sin(phi),Math.abs(Math.cos(phi))))*180/Math.PI;
    return[['turns N',f0(P.N)],['AB = CD',`${f0(M.L*100)} cm`],['BC = AD',`${f1(M.width(P)*100)} cm`],['area A',`${f0(P.A)} cm²`],['force on AB, on CD',`${f2(M.force(P))} N each`],
      ['plane to field φ',`${f0(pl)}°`],['torque NIAB cos φ',`${f1(Math.abs(M.torque(P,phi))*1000)} mN·m`],['magnetic moment NIA',`${f2(P.N*P.I*P.A*1e-4)} A·m²`],['current in AB',s>0?'A → B':s<0?'B → A':'none']]};
  const inspect=[
    {obj:C[0].body,title:'Coil ABCD',read:coilRead,note:()=>'The forces on BC and AD push along the axle and cancel; only AB and CD turn the coil.'},
    {obj:magN,title:'Magnet poles',read:()=>[['field B',`${f2(P.B)} T`],['direction',P.swap?'N → S (right to left)':'N → S (left to right)'],['force on a side',`NILB = ${f2(M.force(P))} N`]],note:()=>'A field that stays the same everywhere between the poles is assumed (radial pole pieces are another story).'},
    {obj:magS,title:'Magnet poles',read:()=>[['field B',`${f2(P.B)} T`],['direction',P.swap?'N → S (right to left)':'N → S (left to right)']],note:()=>'Swap the poles or the battery and the motor turns the other way; swap both and nothing changes.'},
    {obj:C[0].rh,title:()=>P.ring==='split'?'Split ring (commutator)':'Plain rings',read:()=>[['turns with','the coil'],['touching X now',Math.cos(phi)>0?'P (A’s end)':'Q (D’s end)'],['gap',`±${M.GAP}° about the vertical`]],
     note:()=>P.ring==='split'?'Each half turn P and Q swap brushes, so the current in the coil reverses just as the torque would have.':'Two whole rings (slip rings): each end of the coil keeps its own brush, so the current in AB never reverses.'},
    {obj:BR[0].X,title:'Brushes X and Y',read:()=>[['X',P.rev?'− terminal':'+ terminal'],['Y',P.rev?'+ terminal':'− terminal'],['current',`${f1(P.I)} A`]],note:()=>'Brushes stay still and press on the turning ring. In real motors they are carbon blocks.'},
    {obj:postF,title:'Axle and motion',read:()=>[['speed',`${f1(Math.abs(M.rpm(w)))} rpm`],['steady speed (split ring)',`${f1(M.rpm(M.steadyOmega(P)))} rpm`],['average torque',`(2/π)NIAB = ${f1(M.meanAbsCos(0)*M.tauMax(P)*1000)} mN·m`],['moment of inertia',`${M.J} kg·m² (with flywheel)`]],
     note:()=>'Model: a little sliding friction plus friction that grows with speed set the steady speed. No back emf (in a real motor it does most of that job); forces on BC and AD are not drawn (they cancel).'},
    {obj:gback,title:'Turning effect against angle',read:()=>[['peak','coil flat (0°, 180°)'],['zero','coil vertical (90°, 270°)'],['average',`2/π of peak = ${f0(M.meanAbsCos(0)*100)}%`],['now',`${f0(Math.abs(M.torque(P,phi))/M.tauMax(P)*100)}%`]],note:()=>P.ring==='split'?'With the split ring every hump is on the same side: the coil is always pushed the same way.':'Plain rings: half of every turn the push is backwards, so the coil only rocks.'}];
  const shot=(pos,target,fov,pp)=>({pos,target,fov,drift:.03,portrait:{pos:pp,target,fov:62}});
  return{layers:L,inspect,
    shots:{main:shot([7.6,9,14.2],[0,3.1,.6],42,[10.5,12.4,22]),end:shot([.9,4.4,17],[0,3.5,0],40,[1.2,5,25]),angle:shot([6.4,5.2,25.5],[6.4,3.2,0],42,[13.1,3.6,17.5])},
    onStep(){setGraph();reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;if(k==='labels'){applyLabels();return}if(k==='graph'){setGraph();return}
      if(k==='field'||k==='forces'||k==='dots'){place();return}
      if(k==='A'){buildCoil(0);buildCoil(1);noRecv()}
      if(running&&(k==='N'||k==='I'||k==='B'||k==='A')){place();return}
      setGraph();if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();
      else if(id==='ring'){P.ring=P.ring==='split'?'plain':'split';setGraph();go()}
      else if(id==='rev'){P.rev=!P.rev;setGraph();if(running||t>0)go();else reset()}
      else if(id==='coils'){P.coils=P.coils===2?1:2;setGraph();go()}
      else if(id==='on'){P.on=!P.on;if(running||t>0){place()}else reset()}
      else if(id==='swap'){P.swap=!P.swap;setGraph();if(running||t>0)go();else reset()}
      else if(id==='view'){const o=['main','end','angle'];P.view=o[(o.indexOf(P.view)+1)%3];lab.rig.go(P.view)}
      else if(id==='nudge'){if(!running){running=true;held=false;lab.setPlaying(true)}w+=1.2*drive()}},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){applyLabels();if(P.dots){const s=M.sense(P,phi),k=Math.min(dt,.05)*(P.slow?.25:1)*.8*P.I,ext=(s!==0||(P.coils===2&&M.sense(P,phi+Math.PI/2)!==0))?(P.rev?-1:1):0;
        moveDots(C[0].dots,k*s);moveDots(dR,k*ext);moveDots(dLft,k*ext)}
      if(!running||!lab.playing)return;txT+=dt;advance(Math.min(dt,.05)*(P.slow?.25:1));place();sample()}}}

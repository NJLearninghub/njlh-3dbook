// World: five scenes, one per kind of Gaussian surface. Blue lines are field lines (arrowheads give the direction). Glassy shapes
// are closed surfaces; each face is tinted orange where flux goes out, blue where it comes in, grey where none crosses, and carries
// its flux. Every number comes from model.js; the drawing never decides the physics. Labels redraw only when their text changes.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import {chargeBall,coneMarkers,rod,drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.2,OUT=0xe0662a,IN=0x2b7de9,NONE=0x9a917f,GL=0x2aa198;   // scene units per cm; face tints; glass colour
const glass=(c=GL,o=.16)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false});
const edges=(geo,c=0x1d1b18,o=.55)=>new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o}));
const tint=(f,ref)=>Math.abs(f)<1e-6*Math.max(ref,1e-30)?NONE:f>0?OUT:IN;
const F=v=>M.fmt(Math.abs(v)<1e-9?0:v);
const sgn=v=>v>0?'+':v<0?'−':'';
const fl=v=>`${sgn(v)}${M.fmt(Math.abs(v))}`;
/** polylines (subdivided so arrowheads can sit along them) → one LineSegments + their cones */
function bundle(color=COL.blue,max=600){const g=new THREE.Group(),mat=new THREE.LineBasicMaterial({color,transparent:true,opacity:.8});
  const seg=new THREE.LineSegments(new THREE.BufferGeometry(),mat),cones=coneMarkers(color,max,{r:.07,h:.2});g.add(seg,cones);
  g.set=(lines,every=1.5)=>{const a=[];for(const [pts] of lines)for(let i=1;i<pts.length;i++)a.push(pts[i-1],pts[i]);seg.geometry.dispose();seg.geometry=new THREE.BufferGeometry().setFromPoints(a);cones.place(lines,every)};
  return g}
const straight=(a,b,step=.4)=>{const n=Math.max(1,Math.ceil(a.distanceTo(b)/step)),p=[];for(let i=0;i<=n;i++)p.push(a.clone().lerp(b,i/n));return p};
const fib=n=>{const d=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),ph=i*2.39996;d.push(V(r*Math.cos(ph),y,r*Math.sin(ph)))}return d};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  {const b=ink(new THREE.CylinderGeometry(9,9,.12,48),{mat:fill(0xefe8d8),shadow:false});b.position.y=-5.2;root.add(b)}
  const L={uniform:new THREE.Group(),point:new THREE.Group(),line:new THREE.Group(),sheet:new THREE.Group(),shell:new THREE.Group()};root.add(...Object.values(L));
  const showLabels=ls=>ls.forEach(l=>l.visible=!!P.labels&&l.userData.on!==false);
  // ================= uniform field: a square or a cube =================
  const U=L.uniform,ufield=bundle();U.add(ufield);
  {const ls=[];for(let y=-2.4;y<=2.41;y+=1.2)for(let z=-2.4;z<=2.41;z+=1.2)ls.push([straight(V(-6,y,z),V(6,y,z),.6),1]);ufield.set(ls,2.4)}
  const uE=label('',{size:.36,color:'#2b7de9'});uE.position.set(-4.6,3.2,0);U.add(uE);
  const sq=new THREE.Group();U.add(sq);
  const sqM=glass(OUT,.35),sqMesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),sqM);sqMesh.rotation.y=Math.PI/2;sq.add(sqMesh);
  const sqE=edges(new THREE.PlaneGeometry(1,1),0x1d1b18,.8);sqE.rotation.y=Math.PI/2;sq.add(sqE);
  const cubeU=new THREE.Group(),uMats=[0,1,2,3,4,5].map(()=>glass(NONE,.22)),uBox=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),uMats),uEdg=edges(new THREE.BoxGeometry(1,1,1));cubeU.add(uBox,uEdg);U.add(cubeU);
  const BOX=[0,1,4,5,2,3];   // model face order (+x,−x,+z,−z,+y,−y) → BoxGeometry material index
  const nA=arrow(COL.acc,{radius:.045,head:.26,text:'n̂'});U.add(nA,nA.label);
  const uLab=[0,1,2,3,4,5].map(()=>{const l=label('',{size:.3});U.add(l);return l}),uTot=label('',{size:.38});uTot.position.set(0,3.6,0);U.add(uTot);
  function uniform(){const s=P.L*S,th=P.th*Math.PI/180,cube=P.shape==='cube';uE.setText(`E = ${P.E0} × 10³ N/C →`);
    sq.visible=!cube;cubeU.visible=cube;sq.scale.set(1,s,s);sq.rotation.y=th;cubeU.scale.setScalar(s);cubeU.rotation.y=th;
    const f=M.uniformFaces(P),ns=M.normals(P.th),ref=M.Eu(P)*(P.L/100)**2;
    nA.set(V(0,0,0),V(...ns[0]).multiplyScalar(cube?s/2+1.2:1.6));sqM.color.setHex(tint(f[0],ref));
    uLab.forEach((l,i)=>{const on=cube||i===0;l.userData.on=on;const n=V(...ns[i]);l.position.copy(n.multiplyScalar(s/2+.45));if(!cube)l.position.set(.35*Math.cos(th)+0,s/2+.4,-.35*Math.sin(th));
      l.setText(cube?`${fl(f[i])}`:`Φ = ${F(f[0])} N m²/C`);if(cube)uMats[BOX[i]].color.setHex(tint(f[i],ref))});
    showLabels(uLab);uTot.setText(cube?`net Φ = ${F(M.uniformFlux(P))} N m²/C`:`θ = ${P.th}°`)}
  // ================= point charge and a closed surface =================
  const Pt=L.point,pfield=bundle(COL.blue,500);Pt.add(pfield);
  const ball=chargeBall(1,{r:.3,labelSize:.34});Pt.add(ball);
  const sph=new THREE.Group(),sphM=glass(),sphMesh=new THREE.Mesh(new THREE.SphereGeometry(1,40,24),sphM);sph.add(sphMesh);
  for(let i=0;i<3;i++){const r=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:64},(_,k)=>{const a=k/64*2*Math.PI;return i===0?V(Math.cos(a),0,Math.sin(a)):i===1?V(Math.cos(a),Math.sin(a),0):V(0,Math.sin(a),Math.cos(a))})),new THREE.LineBasicMaterial({color:0x1d1b18,transparent:true,opacity:.35}));sph.add(r)}
  Pt.add(sph);
  const cubeP=new THREE.Group(),pMats=[0,1,2,3,4,5].map(()=>glass(NONE,.2)),pBox=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),pMats),pEdg=edges(new THREE.BoxGeometry(1,1,1));cubeP.add(pBox,pEdg);Pt.add(cubeP);
  const pLab=[0,1,2,3,4,5].map(()=>{const l=label('',{size:.3});Pt.add(l);return l}),pTot=label('',{size:.38});Pt.add(pTot);
  const PN=[V(1,0,0),V(-1,0,0),V(0,0,1),V(0,0,-1),V(0,1,0),V(0,-1,0)];
  let pKey='';
  function pointLines(){const key=[P.q,P.cx,P.cy].join();if(key===pKey)return;pKey=key;const o=V(P.cx*S,0,P.cy*S),n=Math.min(40,Math.max(10,Math.round(4*Math.abs(P.q)))),sg=P.q>=0?1:-1;
    pfield.set(P.q===0?[]:fib(n).map(d=>{const p=straight(o.clone().addScaledVector(d,.32),o.clone().addScaledVector(d,6.5),.45);return[sg>0?p:p.reverse(),1]}),1.6)}
  function point(){const face=P.shape==='face';if(face){P.cx=0;P.cy=0}
    ball.position.set(P.cx*S,0,P.cy*S);ball.setQ(P.q,`q = ${P.q>0?'+':P.q<0?'−':''}${Math.abs(P.q)} μC`);pointLines();
    const isS=P.shape==='sphere';sph.visible=isS;cubeP.visible=!isS;
    const ins=face||M.inside(P),qr=Math.abs(P.q*1e-6/M.EPS0);
    if(isS){sph.scale.setScalar(P.R*S);sphM.color.setHex(ins&&P.q?(P.q>0?OUT:IN):NONE);sphM.opacity=ins?.2:.12;pLab.forEach(l=>l.userData.on=false)}
    else{const a=P.a*S;cubeP.scale.setScalar(a);const f=M.cubeFaces(P.q*1e-6,[P.cx/100,0,P.cy/100],P.a/100);
      pLab.forEach((l,i)=>{const on=!face||i===4;l.userData.on=on;l.position.copy(PN[i]).multiplyScalar(a/2+.4);l.setText(face?`this face: Φ = ${F(f[4])} N m²/C`:fl(f[i]));
        const m=pMats[BOX[i]];m.color.setHex(face&&i!==4?NONE:tint(f[i],qr));m.opacity=face?(i===4?.45:.05):.2});
      pEdg.material.opacity=face?.25:.55}
    showLabels(pLab);const r=isS?P.R*S:P.a*S*.87;pTot.position.set(0,r+.9,0);
    pTot.setText(face?`(1/6) q/ε0 = ${F(P.q*1e-6/M.EPS0/6)}`:`net Φ = ${F(Math.abs(M.pointFlux(P))<1e-3*qr?0:M.pointFlux(P))} N m²/C · ${ins?'charge inside':'charge outside'}`)}
  /** keep the charge at least 1.5 cm from the surface, so it is clearly inside or outside */
  function settle(x,z){x=Math.max(-28,Math.min(28,x));z=Math.max(-28,Math.min(28,z));const g=1.5;
    if(P.shape==='sphere'){const r=Math.hypot(x,z),R=P.R;if(Math.abs(r-R)<g){const t=r<R?R-g:R+g,s=r>1e-6?t/r:1;x=r>1e-6?x*s:t;z*=s}}
    else{const h=P.a/2,ax=Math.abs(x),az=Math.abs(z),m=Math.max(ax,az);if(Math.abs(m-h)<g){const t=m<h?h-g:h+g;if(ax>=az)x=Math.sign(x||1)*t;else z=Math.sign(z||1)*t;
        if(m<h){x=Math.max(-(h-g),Math.min(h-g,x));z=Math.max(-(h-g),Math.min(h-g,z))}}}
    return[Math.round(x*2)/2,Math.round(z*2)/2]}
  let syncT=0;
  drag(lab,[{obj:ball}],{plane:new THREE.Plane(V(0,1,0),0),
    onMove(_,pt){if(P.part!=='point'||P.shape==='face')return;[P.cx,P.cy]=settle(pt.x/S,pt.z/S);point();const now=performance.now();if(now-syncT>150){syncT=now;lab.ui?.sync?.()}},
    onEnd(){lab.ui?.sync?.()}});
  // ================= line charge and a coaxial cylinder =================
  const Ln=L.line,lfield=bundle();Ln.add(lfield);
  const wireM=fill(COL.red,.3);Ln.add(rod(V(0,-5,0),V(0,5,0),.08,wireM));
  const wLab=label('',{size:.34});wLab.position.set(0,5.4,0);Ln.add(wLab);
  const cyl=new THREE.Group(),cylSide=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,48,1,true),glass(OUT,.2)),capM=glass(NONE,.3);
  const capT=new THREE.Mesh(new THREE.CircleGeometry(1,48),capM),capB=new THREE.Mesh(new THREE.CircleGeometry(1,48),capM);capT.rotation.x=-Math.PI/2;capB.rotation.x=Math.PI/2;capT.position.y=.5;capB.position.y=-.5;
  cyl.add(cylSide,capT,capB,edges(new THREE.CylinderGeometry(1,1,1,24,1,true),0x1d1b18,.3));Ln.add(cyl);
  const lA=arrow(COL.ok,{radius:.045,head:.24,text:'E'});Ln.add(lA,lA.label);
  const lSide=label('',{size:.3}),lEnd=label('',{size:.3});Ln.add(lSide,lEnd);const lLabs=[lSide,lEnd];
  function lineScene(){const r=P.rc*S,l=P.lc*S,sg=P.lam>=0?1:-1;wireM.color.setHex(P.lam>0?COL.red:P.lam<0?COL.blue:NONE);wireM.emissive.setHex(P.lam>0?COL.red:P.lam<0?COL.blue:NONE);
    wLab.setText(`λ = ${P.lam} μC/m (very long wire)`);cyl.scale.set(r,l,r);cylSide.material.color.setHex(P.lam?(P.lam>0?OUT:IN):NONE);
    const ls=[];if(P.lam)for(let y=-4;y<=4.01;y+=1.6)for(let i=0;i<8;i++){const a=i/8*2*Math.PI+(y%3.2?.39:0),d=V(Math.cos(a),0,Math.sin(a)),p=straight(V(0,y,0).addScaledVector(d,.2),V(0,y,0).addScaledVector(d,5.6),.4);ls.push([sg>0?p:p.reverse(),1])}
    lfield.set(ls,1.7);const E=M.lineE(P.lam*1e-6,P.rc/100),Fs=E*2*Math.PI*(P.rc/100)*(P.lc/100);
    lA.visible=lA.label.visible=!!P.lam;lA.set(V(r,0,0),V(sg*1.3,0,0));lA.label.setText(`E = ${F(Math.abs(E))} N/C`);
    lSide.position.set(-r-.3,l/2*.4,r*.7);lSide.setText(`curved side: Φ = ${fl(Fs)} N m²/C`);lEnd.position.set(0,l/2+.45,0);lEnd.setText('flat ends: Φ = 0');showLabels(lLabs)}
  // ================= infinite sheet(s) and a pillbox =================
  const Sh=L.sheet,sfield=bundle();Sh.add(sfield);
  const sheetM=[fill(COL.red,.25),fill(COL.blue,.25)].map(m=>{m.transparent=true;m.opacity=.55;return m});
  const sheets=sheetM.map(m=>{const s=ink(new THREE.BoxGeometry(.06,7,7),{mat:m,shadow:false});Sh.add(s);return s});
  const sLab=[label('',{size:.34}),label('',{size:.34})];sLab.forEach(l=>Sh.add(l));
  const pill=new THREE.Group(),pMatsS=[0,1,2,3,4,5].map(()=>glass(NONE,.22)),pillBox=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),pMatsS);pill.add(pillBox,edges(new THREE.BoxGeometry(1,1,1)));Sh.add(pill);
  const sEL=label('',{size:.3}),sER=label('',{size:.3}),sSide=label('',{size:.28,color:'#7a705e'}),sNote=label('',{size:.34});Sh.add(sEL,sER,sSide,sNote);sNote.position.set(0,4.4,0);
  const sLabs=[sEL,sER,sSide];const PL=2.4;   // pillbox length (scene units), centred on the + sheet
  function sheet(){const pair=!!P.pair,x0=pair?-1.5:0,e=P.ps*S,sg=P.sig>=0?1:-1;
    sheets[0].position.x=x0;sheets[1].visible=sLab[1].visible=pair;sheets[1].position.x=1.5;sheetM[0].color.setHex(P.sig>0?COL.red:P.sig<0?COL.blue:NONE);sheetM[1].color.setHex(P.sig>0?COL.blue:COL.red);
    sLab[0].position.set(x0,3.9,0);sLab[0].setText(`σ = ${P.sig} μC/m²`);sLab[1].position.set(1.5,3.9,0);sLab[1].setText(`−σ`);
    pill.position.set(x0,0,0);pill.scale.set(PL,e,e);
    const ls=[];if(P.sig)for(let y=-2.6;y<=2.61;y+=1.3)for(let z=-2.6;z<=2.61;z+=1.3){if(pair){const p=straight(V(-1.45,y,z),V(1.45,y,z),.4);ls.push([sg>0?p:p.reverse(),1])}
      else{const a=straight(V(.05,y,z),V(5.5,y,z),.4),b=straight(V(-.05,y,z),V(-5.5,y,z),.4);ls.push([sg>0?a:a.reverse(),1],[sg>0?b:b.reverse(),1])}}
    sfield.set(ls,1.5);
    const s=P.sig*1e-6,A=(P.ps/100)**2,E=pair?M.sheetE(s,true,'between'):M.sheetE(s,false),fR=E*A,fL=pair?0:E*A,ref=Math.abs(s)/M.EPS0*A;
    pMatsS[0].color.setHex(tint(fR,ref));pMatsS[1].color.setHex(tint(fL,ref));for(let i=2;i<6;i++)pMatsS[i].color.setHex(NONE);
    sER.position.set(x0+PL/2+.5,e/2+.35,0);sER.setText(`${fl(fR)}`);sEL.position.set(x0-PL/2-.5,e/2+.35,0);sEL.setText(`${fl(fL)}`);sSide.position.set(x0,-e/2-.4,0);sSide.setText('sides: 0');showLabels(sLabs);
    sNote.setText(pair?`between: E = σ/ε0 = ${F(Math.abs(E))} N/C · outside: 0`:`E = σ/2ε0 = ${F(Math.abs(E))} N/C on both sides`)}
  // ================= spherical shell and a Gaussian sphere =================
  const Sl=L.shell,shfield=bundle();Sl.add(shfield);
  const shellM=glass(OUT,.28),shell=new THREE.Mesh(new THREE.SphereGeometry(1,48,28),shellM);Sl.add(shell);
  const dots=new THREE.Points(new THREE.BufferGeometry().setFromPoints(fib(160)),new THREE.PointsMaterial({color:COL.red,size:.09}));Sl.add(dots);
  const gs=new THREE.Group(),gsM=glass(GL,.14);gs.add(new THREE.Mesh(new THREE.SphereGeometry(1,40,24),gsM));
  for(let i=0;i<2;i++)gs.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:64},(_,k)=>{const a=k/64*2*Math.PI;return i?V(Math.cos(a),Math.sin(a),0):V(Math.cos(a),0,Math.sin(a))})),new THREE.LineBasicMaterial({color:0x1d1b18,transparent:true,opacity:.4})));
  Sl.add(gs);
  const shA=arrow(COL.ok,{radius:.045,head:.24,text:'E'});Sl.add(shA,shA.label);
  const shL=label('',{size:.34}),gL=label('',{size:.32}),shLabs=[gL];Sl.add(shL,gL);
  let shKey='';
  function shellScene(){const R=P.Rs*S,r=P.rg*S,sg=P.Q>=0?1:-1,col=P.Q>0?COL.red:P.Q<0?COL.blue:NONE;
    shell.scale.setScalar(R);dots.scale.setScalar(R);dots.material.color.setHex(col);shellM.color.setHex(col);gs.scale.setScalar(r);
    const key=[P.Q,P.Rs].join();if(key!==shKey){shKey=key;shfield.set(P.Q?fib(22).map(d=>{const p=straight(d.clone().multiplyScalar(R+.05),d.clone().multiplyScalar(R+3.4),.4);return[sg>0?p:p.reverse(),1]}):[],1.4)}
    const E=M.shellE(P.Q*1e-6,P.Rs/100,P.rg/100),inside=P.rg<P.Rs,d=V(.62,.5,.6).normalize();
    shA.visible=shA.label.visible=!inside&&!!P.Q;shA.set(d.clone().multiplyScalar(r),d.clone().multiplyScalar(sg*1.2));shA.label.setText(`E = ${F(E)} N/C`);
    gsM.color.setHex(inside||!P.Q?NONE:GL);
    shL.position.set(0,Math.max(R,r)+.9,0);shL.setText(`shell: Q = ${P.Q} μC, R = ${P.Rs} cm`);
    gL.position.set(-r*.75,-r*.75-.3,0);gL.setText(inside?`Gaussian sphere (r = ${P.rg} cm): encloses 0 → Φ = 0, E = 0`:`Gaussian sphere (r = ${P.rg} cm): Φ = Q/ε0 = ${fl(P.Q*1e-6/M.EPS0)}`);showLabels(shLabs)}
  // ================= common =================
  function refresh(){({uniform,point,line:lineScene,sheet,shell:shellScene})[P.part]?.();}
  refresh();
  const shot=(pos,target,fov,pp,pf=60)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([7.5,4.6,10.5],[0,0,0],44,[11,7.5,17.5])},
    onStep(){pKey='';shKey='';refresh()},
    onParam(){refresh()},
    action(id){if(id==='shape'){if(P.part==='uniform')P.shape=P.shape==='cube'?'square':'cube';
        else{const o=['sphere','cube','face'];P.shape=o[(o.indexOf(P.shape)+1)%3]||'sphere';if(P.shape==='face'){P.cx=0;P.cy=0}else[P.cx,P.cy]=settle(P.cx,P.cy)}}
      else if(id==='centre'){P.cx=0;P.cy=0}
      else if(id==='out'){const h=P.shape==='sphere'?P.R:P.a/2;P.cx=Math.min(28,h+6);P.cy=0}
      refresh();lab.ui?.sync?.()},
    update(){}}}

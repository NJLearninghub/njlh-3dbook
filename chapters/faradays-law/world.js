// World. Magnet: a bar magnet slides along the axis of a coil (scene: 1 unit = 4 cm). Its field lines are traced once from the equivalent
// solenoid and move with it. The coil's turns carry orange cones in the direction of the induced current, and a purple arrow shows the
// coil's own magnetic moment; the centre-zero meter's scale is set from the largest current of the run. Everything is in real time.
// Loop: a flat coil in a uniform field along +x (1 unit = 5 cm). "Change it" lets B fall to zero (fewer lines drawn as B falls) or turns
// the coil through 180° about the vertical, over Δt; ε and NΦ come from model.js at each moment.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers,traceLine} from '../../engine/em.js';
import {solenoidB} from '../../engine/loopfield.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const red=fill(COL.red,.15),blue=fill(COL.blue,.15),cu=fill(0xb87333,.12),grey=fill(0x9a917f);
  const tube=(pts,r,mat)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,pts.length),r,6,false),mat);
  // ── shared meter (centre zero) ──
  const meter=new THREE.Group();root.add(meter);
  {const box=ink(new THREE.BoxGeometry(2.6,1.5,.3),{mat:fill(0xf3eee2)});box.position.y=.45;box.scale.y=1;meter.add(box);
    const sc=[];for(let i=0;i<=40;i++){const a=(-60+3*i)*Math.PI/180;sc.push(V(1.05*Math.sin(a),1.05*Math.cos(a)-.2,.17))}const s=line(0x2f2b26);s.setPts(sc);meter.add(s);
    for(const [t,d] of[['0',0],['+',50],['−',-50]]){const a=d*Math.PI/180,l=label(t,{size:.22,color:'#5b544a'});l.position.set(1.25*Math.sin(a),1.2*Math.cos(a)-.2,.2);meter.add(l)}}
  const needle=line(COL.red);meter.add(needle);const mL=label('',{size:.24,color:'#5b544a'});mL.position.set(0,-.62,.2);meter.add(mL);
  let nd=0;const setNeedle=f=>{nd+=(Math.max(-1,Math.min(1,f))*60*Math.PI/180-nd)*.35;needle.setPts([V(0,-.2,.18),V(1.0*Math.sin(nd),1.0*Math.cos(nd)-.2,.18)])};
  // ── magnet part ──
  const U=25,mg=new THREE.Group();root.add(mg);
  const coilG=new THREE.Group();mg.add(coilG);let coilLoops=[];
  const cones=coneMarkers(COL.acc2,40,{r:.07,h:.2});mg.add(cones);
  const cm=arrow(COL.acc,{radius:.045,head:.24,text:'coil'});mg.add(cm,cm.label);
  const magG=new THREE.Group(),magBody=new THREE.Group();mg.add(magG);magG.add(magBody);
  {const ML=M.MAG.len*U,MR=M.MAG.a*U;const n=ink(new THREE.CylinderGeometry(MR,MR,ML/2,24),{mat:red});n.rotation.z=Math.PI/2;n.position.x=ML/4;
    const s=ink(new THREE.CylinderGeometry(MR,MR,ML/2,24),{mat:blue});s.rotation.z=Math.PI/2;s.position.x=-ML/4;magBody.add(n,s);
    const nl=label('N',{size:.3,color:'#ffffff',bg:'rgba(0,0,0,0)'});nl.position.set(ML/4,0,MR+.02);const sl=label('S',{size:.3,color:'#ffffff',bg:'rgba(0,0,0,0)'});sl.position.set(-ML/4,0,MR+.02);magBody.add(nl,sl);
    const NI=1/(Math.PI*M.MAG.a**2),E=p=>{const b=solenoidB(M.MAG.len,M.MAG.a,NI,Math.hypot(p.y,p.z)/U,p.x/U,40);const r=Math.hypot(p.y,p.z)||1e-9;return V(b[1],b[0]*p.y/r,b[0]*p.z/r)};
    const cl=[];for(const f of[.35,.7,.9])for(const sy of[1,-1]){const st=V(ML/2-.02,sy*f*MR,0);let n2=0;const pts=traceLine(E,st,{ds:.05,max:400,bx:4,by:3,bz:1,stop:p=>(++n2>20&&Math.abs(p.x)<ML/2&&Math.hypot(p.y,p.z)<MR)});
      const l=line(COL.blue,{opacity:.4});l.setPts(pts);magG.add(l);cl.push([pts,1])}
    const k=coneMarkers(COL.blue,30,{r:.05,h:.15});k.place(cl,1.6);magG.add(k)}
  const leads=line(0x5b544a,{opacity:.6});mg.add(leads);
  const linkL=label('',{size:.28}),emfL=label('',{size:.28,color:'#e0662a'});linkL.position.set(-3.2,-1.7,0);emfL.position.set(3.2,-1.7,0);mg.add(linkL,emfL);
  function buildCoil(){coilG.clear();const r=P.b/100*U,n=Math.max(3,Math.min(10,Math.round(P.N/25))),len=1.2;coilLoops=[];
    const pts=[];for(let i=0;i<=n*48;i++){const u=i/(n*48),a=u*n*2*Math.PI;pts.push(V(-len/2+len*u,r*Math.cos(a),r*Math.sin(a)))}coilG.add(tube(pts,.035,cu));
    for(let j=0;j<n;j++){const lp=[];for(let i=0;i<=24;i++){const a=i/24*2*Math.PI;lp.push(V(-len/2+len*(j+.5)/n,r*Math.cos(a),r*Math.sin(a)))}coilLoops.push(lp)}
    const nl=label(`${P.N} turns`,{size:.24,color:'#5b544a'});nl.position.set(0,-r-.35,0);coilG.add(nl);
    leads.setPts([V(-len/2,-r,0),V(-1,-r-.2,0),V(-1,2.3,0),V(-.5,2.4,0)]);meter.position.set(0,2.6,0)}
  let x=-.25,u=0,xEnd=-.25,q=0,t=0,run=false,Imax=1e-3,Lmax=1e-3;
  function scales(){let mx=0;for(let s=-.3;s<=.3;s+=.005)mx=Math.max(mx,Math.abs(M.emfMag(P,s,P.v/100)));Imax=Math.max(mx/P.R,1e-9);Lmax=Math.max(Math.abs(M.linkage(P,0)),1e-12);
    mL.setText(`± ${M.fmt(Imax*1000)} mA`);const g=lab.graph;g.set([{key:'e',label:'ε',unit:'mV',color:'acc2',range:Imax*P.R*1000*1.15},{key:'L',label:'NΦ',unit:'mWb',color:'blue',range:Lmax*1000*1.15}],{title:'Emf and flux linkage',window:Math.max(1.2,.5/(P.v/100)+.4),xlabel:'t (s)'})}
  function placeMag(){magG.position.x=x*U;magG.rotation.y=P.flip?Math.PI:0;
    const e=M.emfMag(P,x,u),I=e/P.R,f=I/Imax,big=Math.abs(f)>.03;cones.visible=big;if(big)cones.place(coilLoops.map(lp=>[lp,Math.sign(I)]),.9);
    cm.visible=cm.label.visible=big;if(big)cm.set(V(0,0,0),V(Math.sign(I)*(.4+1.4*Math.min(1,Math.abs(f))),0,0));setNeedle(f);
    linkL.setText(`NΦ = ${M.fmt(M.linkage(P,x)*1000)} mWb`);emfL.setText(`ε = ${M.fmt(e*1000)} mV`);lab.state={x,u,q,t}}
  function start(x0,x1){x=x0;xEnd=x1;u=Math.sign(x1-x0)*P.v/100;q=0;t=0;run=true;scales();lab.graph.clear();lab.graph.show(true);lab.setPlaying(true)}
  // ── loop part ──
  const UL=20,lg=new THREE.Group();root.add(lg);
  const flines=[];{const ord=[];for(const y of[-1.8,-.6,.6,1.8])for(const z of[-1.8,0,1.8])ord.push([y,z]);ord.sort((a,b)=>((a[0]*7+a[1]*3)%5)-((b[0]*7+b[1]*3)%5));
    for(const [y,z] of ord){const g=new THREE.Group(),l=line(COL.blue,{opacity:.45});l.setPts([V(-4,y,z),V(4,y,z)]);g.add(l);const k=coneMarkers(COL.blue,4,{r:.06,h:.18});k.place([[[V(-4,y,z),V(4,y,z)],1]],2.2);g.add(k);lg.add(g);flines.push(g)}}
  const loopG=new THREE.Group();lg.add(loopG);let loopKey='',loopPts=[];
  const lc=coneMarkers(COL.acc2,8,{r:.08,h:.24});loopG.add(lc);
  const nA=arrow(0x7a705e,{radius:.03,head:.2,text:'n'});loopG.add(nA,nA.label);nA.set(V(0,0,0),V(1.6,0,0));
  const bl=label('B',{size:.36,color:'#2b7de9'});bl.position.set(3.6,2.3,0);lg.add(bl);
  const lL1=label('',{size:.28}),lL2=label('',{size:.28,color:'#e0662a'}),lL3=label('',{size:.24,color:'#5b544a'});lL1.position.set(-3,-2.7,0);lL2.position.set(3,-2.7,0);lL3.position.set(0,-3.2,0);lg.add(lL1,lL2,lL3);
  function buildLoop(){const k=P.shape+P.a+P.NL;if(k===loopKey)return;loopKey=k;loopG.children.filter(c=>c.userData.w).forEach(c=>{loopG.remove(c)});
    const s=P.a/100*UL;loopPts=P.shape==='square'?[V(0,-s/2,s/2),V(0,-s/2,-s/2),V(0,s/2,-s/2),V(0,s/2,s/2),V(0,-s/2,s/2)]:[...Array(49)].map((_,i)=>{const a=i/48*2*Math.PI;return V(0,s*Math.cos(a),s*Math.sin(a))});
    const w=tube(loopPts,P.NL>1?.09:.04,cu);w.userData.w=1;loopG.add(w);const tl=label(P.NL>1?`${P.NL} turns`:'1 turn',{size:.24,color:'#5b544a'});tl.userData.w=1;tl.position.set(0,-(P.shape==='square'?s/2:s)-.35,0);loopG.add(tl)}
  let tl=0,lrun=false,hold=0;
  function loopScale(){const avg=M.avgEmf(P);Imax=Math.max(avg/P.RL*(P.change==='turn'?Math.PI/2:1)*1.2,1e-12);mL.setText(`± ${M.fmt(Imax*1000)} mA`);
    lab.graph.set([{key:'e',label:'ε',unit:'mV',color:'acc2',range:Imax*P.RL*1000*1.1},{key:'L',label:'NΦ',unit:'mWb',color:'blue',range:Math.max(P.NL*M.B0(P)*M.areaL(P)*1000*1.1,1e-12)}],{title:'Emf and flux linkage',window:P.T*1.6,xlabel:'t (s)'})}
  function placeLoop(){const s=M.loopAt(P,tl),I=lrun||hold>0?s.emf/P.RL:0,f=I/Imax;loopG.rotation.y=s.th*Math.PI/180;
    const k=Math.round(flines.length*s.B/Math.max(M.B0(P),1e-30));flines.forEach((g,i)=>g.visible=i<k);
    const big=Math.abs(f)>.03&&tl<P.T;lc.visible=big;if(big){const pp=loopPts.length>6?loopPts.filter((_,i)=>i%12===0):loopPts;lc.place(pp.slice(0,-1).map((p,i)=>[[p,pp[i+1]],Math.sign(I)]),.01)}
    setNeedle(f);lL1.setText(`NΦ = NBA cos θ = ${M.fmt(s.link*1000)} mWb`);lL2.setText(`ε = ${M.fmt((tl<P.T&&(lrun||hold>0)?s.emf:0)*1000)} mV`);
    lL3.setText(`θ = ${Math.round(s.th)}°, B = ${M.fmt(s.B*1000)} mT`);lab.state={t:lrun||hold>0?tl:-1}}
  function go(){tl=0;lrun=true;hold=0;loopScale();lab.graph.clear();lab.graph.show(true);lab.setPlaying(true)}
  // ── common ──
  let gT=0;
  function layout(){mg.visible=P.mode==='magnet';lg.visible=P.mode==='loop';if(P.mode==='magnet'){buildCoil();if(!run){u=0}scales();placeMag()}else{buildLoop();meter.position.set(-3.6,2.1,-1.5);if(!lrun){tl=0;hold=0}loopScale();placeLoop()}}
  function stopAll(){run=false;lrun=false;u=0;hold=0;lab.setPlaying(false)}
  layout();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{magnet:shot([0,3.4,10.5],[0,.7,0],46,[0,5,18]),loop:shot([6,3.8,8.5],[0,.2,0],46,[9,6,14.5])},
    onStep(){stopAll();x=-.25;q=0;lab.graph.show(false);layout()},
    onParam(k){if(P.mode==='magnet'){if(!run){u=0}}else{stopAll();tl=0}layout()},
    action(id){if(id==='push')start(-.25,.25);else if(id==='in')start(-.25,0);else if(id==='out')start(0,-.25);
      else if(id==='flip'){P.flip=!P.flip;stopAll();x=-.25;layout()}
      else if(id==='change'){P.change=P.change==='B'?'turn':'B';stopAll();tl=0;layout()}
      else if(id==='go')go();
      else if(id==='mode'){P.mode=P.mode==='magnet'?'loop':'magnet';stopAll();lab.graph.show(false);layout()}
      lab.ui?.sync?.()},
    play(){if(P.mode==='magnet'){if(!run)this.action('push');else lab.setPlaying(!lab.playing)}else{if(!lrun)go();else lab.setPlaying(!lab.playing)}},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){const h=Math.min(dt,.05);
      if(P.mode==='magnet'){if(run&&lab.playing){const nx=x+u*h,done=(u>0&&nx>=xEnd)||(u<0&&nx<=xEnd);const xs=done?xEnd:nx,hh=Math.abs((xs-x)/u);
          q+=M.emfMag(P,(x+xs)/2,u)/P.R*hh;x=xs;t+=hh;if(lab.graph.on)lab.graph.push(t,{e:M.emfMag(P,x,u)*1000,L:M.linkage(P,x)*1000});
          if(done){run=false;u=0;lab.setPlaying(false)}}
        placeMag();gT+=dt;if(gT>.15&&(run||Math.abs(nd)>.01)){gT=0;lab.ui?.sync?.()}}
      else{if(lrun&&lab.playing){tl+=h;const s=M.loopAt(P,tl);if(lab.graph.on)lab.graph.push(tl,{e:(tl<P.T?s.emf:0)*1000,L:s.link*1000});if(tl>=P.T){tl=P.T;lrun=false;hold=.6;lab.setPlaying(false)}}
        else if(hold>0)hold-=h;placeLoop();gT+=dt;if(gT>.15){gT=0;lab.ui?.sync?.()}}}}}

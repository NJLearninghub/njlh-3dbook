// World: a circuit standing on a board. Each capacitor is a pair of plates (bigger plates for bigger C); each dot on a plate is
// the same amount of charge, red on the + plate and blue on the − plate. The bars on the right are Q (red) and V (blue) for each
// capacitor. In "sharing" there is no battery: C1 starts charged and a switch joins it to the empty C2. Numbers come from model.js.
import * as THREE from 'three';
import {ink,fill,label,COL} from '../../engine/sketch.js';
import {wire} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const Y=1.9,BX=-5,GAP=.15,PB=-1.9,BHMAX=3.2,SUB=['₁','₂','₃'];
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const b=ink(new THREE.BoxGeometry(15.5,7.2,.1),{mat:fill(0xefe8d8),shadow:false});b.position.set(1.2,.6,-.75);root.add(b)}
  const wmat=fill(0x3a3631),cir=new THREE.Group();root.add(cir);
  const batt=new THREE.Group();{const b=ink(new THREE.CylinderGeometry(.32,.32,1.4,24),{mat:fill(0x2f2b26)});const c=ink(new THREE.CylinderGeometry(.33,.33,.35,24),{mat:fill(0xd9a400,.1)});c.position.y=.5;
    const n=ink(new THREE.CylinderGeometry(.1,.1,.12,12),{mat:fill(0xb9b2a4)});n.position.y=.76;batt.add(b,c,n);batt.position.set(BX,0,0)}root.add(batt);
  const bLab=label('',{size:.3});bLab.position.set(BX-.95,0,0);root.add(bLab);
  const lever=new THREE.Group(),lrod=ink(new THREE.CylinderGeometry(.045,.045,.6,8),{mat:fill(COL.acc2,.2)});lrod.rotation.z=Math.PI/2;lrod.position.x=-.3;lever.add(lrod);lever.position.set(.3,Y,0);root.add(lever);
  const info=label('',{size:.34});info.position.set(-.6,3.75,0);root.add(info);
  const plateMat=fill(0xb9b2a4,.05);
  const caps=[0,1,2].map(i=>{const g=new THREE.Group(),a=ink(new THREE.BoxGeometry(1,1,1),{mat:plateMat}),b=ink(new THREE.BoxGeometry(1,1,1),{mat:plateMat});g.add(a,b);root.add(g);
    const nl=label('',{size:.3}),vl=label('',{size:.27,color:'#5b544a'});root.add(nl,vl);return{g,a,b,nl,vl}});
  const dot=(c,max)=>{const m=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),fill(c,.35),max);m.count=0;m.frustumCulled=false;root.add(m);return m};
  const dP=dot(COL.red,200),dN=dot(COL.blue,200),T=new THREE.Matrix4();
  // bars
  const bars=[0,1,2].map(i=>{const q=ink(new THREE.BoxGeometry(1,1,1),{mat:fill(COL.red,.25),thr:60}),v=ink(new THREE.BoxGeometry(1,1,1),{mat:fill(COL.blue,.25),thr:60}),l=label('C'+SUB[i],{size:.27});root.add(q,v,l);return{q,v,l}});
  const legQ=label('Q',{size:.28,color:'#c8433a'}),legV=label('V',{size:.28,color:'#2b7de9'});root.add(legQ,legV);
  let place=[],ref={Q:1,V:1},anim=null,dirty=true,tT=1,show=null;
  const share=()=>P.mode==='share',count=()=>share()?2:P.mode==='mixed'?3:P.n;
  const capPF=i=>share()?[P.s1,P.s2][i]*100:[P.c1,P.c2,P.c3][i];
  function mark(){const s=M.solve(P,share()?false:P.shared);ref={Q:Math.max(...s.caps.map(c=>c.Q)),V:share()?P.V:P.V};dirty=true}
  function layout(){const n=count(),m=P.mode;cir.children.forEach(c=>c.traverse(o=>o.geometry?.dispose?.()));cir.clear();place=[];
    const W=(...p)=>cir.add(wire(p.map(([x,y])=>V(x,y)),.035,wmat)),g=GAP+.04;
    batt.visible=bLab.visible=!share();lever.visible=share();
    if(m==='series'){const xs=n===3?[-2.6,-.2,2.2]:[-1.8,1.2],xr=3.8;W([BX,.82],[BX,Y],[xs[0]-g,Y]);for(let i=0;i<n-1;i++)W([xs[i]+g,Y],[xs[i+1]-g,Y]);W([xs[n-1]+g,Y],[xr,Y],[xr,-Y],[BX,-Y],[BX,-.7]);xs.forEach(x=>place.push({x,y:Y,ax:'x'}))}
    else if(m==='parallel'){const xs=n===3?[-2.4,0,2.4]:[-1.5,1.5],xe=xs[n-1];W([BX,.82],[BX,Y],[xe,Y]);W([BX,-.7],[BX,-Y],[xe,-Y]);xs.forEach(x=>{W([x,Y],[x,g]);W([x,-g],[x,-Y]);place.push({x,y:0,ax:'y'})})}
    else if(m==='mixed'){W([BX,.82],[BX,Y],[-2.4-g,Y]);W([-2.4+g,Y],[3,Y]);W([BX,-.7],[BX,-Y],[3,-Y]);place.push({x:-2.4,y:Y,ax:'x'});for(const x of[.6,3]){W([x,Y],[x,g]);W([x,-g],[x,-Y]);place.push({x,y:0,ax:'y'})}}
    else{W([-2.5,Y],[-.32,Y]);W([.3,Y],[2.5,Y]);W([-2.5,-Y],[2.5,-Y]);for(const x of[-2.5,2.5]){W([x,Y],[x,g]);W([x,-g],[x,-Y]);place.push({x,y:0,ax:'y'})}}
    caps.forEach((c,i)=>{const p=place[i],on=!!p;c.g.visible=c.nl.visible=c.vl.visible=on;bars[i].q.visible=bars[i].v.visible=bars[i].l.visible=on;if(!on)return;
      const cp=capPF(i),a=Math.max(.55,Math.min(1.3,.45+.32*Math.sqrt(cp/(share()?600:9))));p.a=a;c.g.position.set(p.x,p.y,0);
      if(p.ax==='x'){c.a.scale.set(.07,a,a);c.a.position.set(-GAP,0,0);c.b.scale.set(.07,a,a);c.b.position.set(GAP,0,0);c.nl.position.set(p.x,p.y+a/2+.38,0);c.vl.position.set(p.x,p.y+a/2+.78,0)}
      else{c.a.scale.set(a,.07,a);c.a.position.set(0,GAP,0);c.b.scale.set(a,.07,a);c.b.position.set(0,-GAP,0);c.nl.position.set(p.x+a/2+.95,.24,0);c.vl.position.set(p.x+a/2+.95,-.2,0)}
      const bx=5.3+i*1.05;bars[i].x=bx;bars[i].l.position.set(bx+.19,PB-.32,.3)});
    legQ.position.set(5.3-.05,3.05,.3);legV.position.set(5.3+.45,3.05,.3);lever.rotation.z=P.shared?0:-.6;dirty=true}
  /** charges now: from the model, or part-way through the sharing animation */
  function now(){if(anim){const a=M.solve(P,false).caps,b=M.solve(P,true).caps,u=anim.t/anim.dur,e=u<.5?2*u*u:1-2*(1-u)**2;return a.map((c,i)=>{const Q=c.Q+(b[i].Q-c.Q)*e;return{C:c.C,Q,V:Q/c.C}})}
    return M.solve(P).caps}
  function draw(){const cs=now(),qu=ref.Q/30;let np=0,nn=0;
    cs.forEach((c,i)=>{const p=place[i];if(!p)return;const k=Math.min(64,Math.round(c.Q/qu)),r=Math.ceil(Math.sqrt(k)),h=p.a*.8/Math.max(r,1);
      for(let j=0;j<k;j++){const u=(j%r-(r-1)/2)*h,w=(Math.floor(j/r)-(r-1)/2)*h,off=GAP-.08;
        if(p.ax==='x'){T.makeTranslation(p.x-off,p.y+u,w);dP.setMatrixAt(np++,T);T.makeTranslation(p.x+off,p.y+u,w);dN.setMatrixAt(nn++,T)}
        else{T.makeTranslation(p.x+u,p.y+off,w);dP.setMatrixAt(np++,T);T.makeTranslation(p.x+u,p.y-off,w);dN.setMatrixAt(nn++,T)}}
      const hq=Math.max(.02,Math.min(BHMAX*1.15,BHMAX*c.Q/ref.Q)),hv=Math.max(.02,Math.min(BHMAX*1.15,BHMAX*c.V/ref.V)),b=bars[i];
      b.q.scale.set(.3,hq,.3);b.q.position.set(b.x,PB+hq/2,0);b.v.scale.set(.3,hv,.3);b.v.position.set(b.x+.38,PB+hv/2,0)});
    dP.count=np;dN.count=nn;dP.instanceMatrix.needsUpdate=dN.instanceMatrix.needsUpdate=true;show=cs;dirty=true}
  function texts(){const cs=show||now(),s=M.solve(P);bLab.setText(`${P.V} V`);
    cs.forEach((c,i)=>{if(!place[i])return;caps[i].nl.setText(`C${SUB[i]} = ${M.fmt(c.C*1e12)} pF`);caps[i].vl.setText(`${M.qtext(c.Q)} · ${M.fmt(c.V)} V`)});
    if(share()){const ub=M.Utot(P,false),ua=M.Utot(P,true);info.setText(P.shared&&!anim?`U: ${M.fmt(ub)} J before → ${M.fmt(ua)} J after (${M.fmt(ub-ua)} J lost)`:`C${SUB[0]} charged to ${P.V} V · U = ${M.fmt(ub)} J`)}
    else info.setText(`C (equivalent) = ${M.fmt(s.Ceq*1e12)} pF · Q from battery = ${M.qtext(s.Qt)}`);
    dirty=false}
  function all(){layout();draw()}
  all();mark();draw();texts();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([1.6,1.6,11.5],[.9,.5,0],52,[1.2,1.2,19])},
    onStep(){anim=null;all();mark();draw();texts()},
    onParam(k){if(anim){anim=null;lab.setPlaying(false)}if(k==='V'||k==='s1')mark();all()},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];P.shared=false;anim=null;all();mark();draw()}
      else if(id==='n'){P.n=P.n===3?2:3;all();mark();draw()}
      else if(id==='connect'&&share()){if(P.shared||anim){P.shared=false;anim=null;lab.setPlaying(false);all()}else{anim={t:0,dur:1.6};lever.rotation.z=0;lab.setPlaying(true);lab.beep?.(260,.08,'triangle')}}
      lab.ui?.sync?.()},
    play(){if(share()){if(!anim)this.action('connect');else lab.setPlaying(!lab.playing)}},
    update(dt){tT+=dt;if(dirty&&tT>(anim?.4:.12)){tT=0;texts()}
      if(!anim||!lab.playing)return;anim.t=Math.min(anim.dur,anim.t+dt);draw();
      if(anim.t>=anim.dur){anim=null;P.shared=true;lab.setPlaying(false);draw();lab.ui?.sync?.()}}}}

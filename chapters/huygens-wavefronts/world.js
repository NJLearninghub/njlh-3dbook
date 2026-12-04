// World. A plane surface (the x-axis at height Y0) between medium 1 above and medium 2 below (blue block). A plane wavefront
// meets the surface at angle i: its end A touches first, its end B still has BC = AC sin i to go. As time τ runs from 0 to T
// (τ/T on the slider), the point where the wavefront meets the surface slides from A to C, and every point it has passed sends out a
// secondary wavelet: radius (v2/v1)·AC·sin i·(τ − τk)/T below the surface (refraction), or AC·sin i·(τ − τk)/T above it (reflection).
// The new wavefront (green) is the tangent from the meeting point to the wavelets. Lengths are in units of AC = 4.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),D=Math.PI/180;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const Y0=3,L=4,AX=-2,CX=2,N=8,W=6;
  const surf=line(0x2f2b26);surf.setPts([V(-W,Y0),V(W,Y0)]);root.add(surf);
  const wm=fill(0x9fd0ea,.1);wm.transparent=true;wm.opacity=.35;wm.depthWrite=false;
  const block=ink(new THREE.BoxGeometry(2*W,2.6,1.2),{mat:wm,shadow:false,thr:80});block.position.set(0,Y0-1.3,-.7);root.add(block);
  const nA=line(0x5b544a,{dashed:true,opacity:.6}),nC=line(0x5b544a,{dashed:true,opacity:.6});nA.setPts([V(AX,Y0+2.2),V(AX,Y0-2.2)]);nC.setPts([V(CX,Y0+2.2),V(CX,Y0-2.2)]);root.add(nA,nC);
  const ptL=(t,x)=>{const l=label(t,{size:.24,color:'#2f2b26'});l.position.set(x,Y0-.28,.1);root.add(l);return l};ptL('A',AX-.2);ptL('C',CX+.2);
  const m1=label('',{size:.24,color:'#5b544a'}),m2=label('',{size:.24,color:'#2b7de9'});m1.position.set(-4.2,Y0+2.3,0);m2.position.set(-4.2,Y0-2.2,0);root.add(m1,m2);
  const inc=[arrow(COL.acc2,{radius:.025,head:.2}),arrow(COL.acc2,{radius:.025,head:.2})];const out=[arrow(COL.ok,{radius:.025,head:.2}),arrow(COL.ok,{radius:.025,head:.2})];for(const a of[...inc,...out])root.add(a);
  const wfI=line(COL.acc2),wfO=line(COL.ok),wfR=line(COL.blue,{dashed:true,opacity:.7});root.add(wfI,wfO,wfR);
  const wav=[];for(let k=0;k<N;k++){const l=line(COL.acc,{opacity:.55});root.add(l);wav.push(l)}
  const bL=label('B',{size:.24,color:'#e0662a'}),eL=label('E',{size:.24,color:'#2e9b5b'});root.add(bL,eL);
  const iL=label('',{size:.24,color:'#e0662a'}),rL=label('',{size:.24,color:'#2e9b5b'}),tL=label('',{size:.26,color:'#c8433a'}),sL=label('',{size:.2,color:'#8a8170'});
  tL.position.set(0,Y0+2.9,0);sL.position.set(0,.25,0);root.add(iL,rL,tL,sL);
  const arcI=line(COL.acc2,{opacity:.8}),arcR=line(COL.ok,{opacity:.8});root.add(arcI,arcR);
  const arc=(c,R,a0,a1,n=40)=>{const p=[];for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n;p.push(V(c.x+R*Math.cos(a),c.y+R*Math.sin(a)))}return p};
  function place(){const refl=P.part==='refl',i=P.i*D,rr=M.r(P),tau=P.tau,A=V(AX,Y0),Cp=V(CX,Y0),Pt=V(AX+tau*L,Y0);
    const tir=!refl&&rr==null,showR=refl||tir;const r=rr==null?0:rr*D;
    m1.setText(`medium 1: n₁ = ${M.fmt(P.n1)}, v₁ = ${M.fmt(M.v1(P))} m/s`);m2.setText(`medium 2: n₂ = ${M.fmt(P.n2)}, v₂ = ${M.fmt(M.v2(P))} m/s`);
    const dI=V(Math.sin(i),-Math.cos(i));// incident direction
    inc[0].set(A.clone().addScaledVector(dI,-2.4),dI.clone().multiplyScalar(2.4));inc[1].set(Cp.clone().addScaledVector(dI,-2.4-(L*Math.sin(i))),dI.clone().multiplyScalar(2.4+L*Math.sin(i)));
    // incident wavefront still above the surface: from the meeting point towards B
    const s=(1-tau)*L*Math.cos(i),B=Pt.clone().add(V(Math.cos(i),Math.sin(i)).multiplyScalar(s));wfI.setPts([Pt,B]);wfI.visible=s>1e-3;bL.visible=tau<.02;bL.position.copy(B).add(V(.15,.22,0));
    // wavelets
    const kR=refl||tir?1:M.v2(P)/M.v1(P),up=refl||tir;
    wav.forEach((l,k)=>{const tk=k/N,R=kR*L*Math.sin(i)*(tau-tk);l.visible=R>1e-3;if(l.visible)l.setPts(arc(V(AX+tk*L,Y0),R,up?0:Math.PI,up?Math.PI:2*Math.PI))});
    // new wavefront and rays
    let dO=null,E=null;
    if(showR){dO=V(Math.sin(i),Math.cos(i));E=A.clone().addScaledVector(dO,tau*L*Math.sin(i))}
    else{dO=V(Math.sin(r),-Math.cos(r));E=A.clone().addScaledVector(dO,tau*L*Math.sin(r))}
    wfO.setPts([E,Pt]);wfO.material.color.setHex(showR?COL.blue:COL.ok);wfO.visible=tau>1e-3;eL.visible=tau>.98;eL.position.copy(E).add(dO.clone().multiplyScalar(.25));
    for(const o of out)o.children.forEach(c=>c.material?.color?.setHex(showR?COL.blue:COL.ok));
    out[0].set(A,dO.clone().multiplyScalar(2.4));out[1].visible=tau>.999;if(tau>.999)out[1].set(Cp,dO.clone().multiplyScalar(2.4));
    wfR.visible=false;
    // angles at A: i between the incident ray and the normal; r between the new ray and the normal
    arcI.setPts(arc(A,.7,Math.PI/2,Math.PI/2+i));iL.setText(`i = ${M.deg(P.i)}`);iL.position.copy(A).add(V(-.9,1.05,0));
    if(showR){arcR.setPts(arc(A,.85,Math.PI/2-i,Math.PI/2));rL.setText(`r = ${M.deg(P.i)}`);rL.position.copy(A).add(V(.95,1.05,0))}
    else{arcR.setPts(arc(A,.85,-Math.PI/2,-Math.PI/2+r));rL.setText(`r = ${M.deg(rr)}`);rL.position.copy(A).add(V(.85,-1.1,0))}
    tL.setText(refl?'Reflection: the wavelets grow at v₁ in medium 1':tir?`No refracted wavefront: i is above the critical angle ${M.deg(M.crit(P))}`:`Refraction: sin i / sin r = v₁/v₂ = ${M.fmt(M.v1(P)/M.v2(P))}`);
    sL.setText(`AC = 4 units · wavelets from ${N} points on AC · time τ/T = ${M.fmt(+tau.toFixed(2))}`);lab.state={}}
  let run=false,sync=0;
  function go(){run=!run;if(run&&P.tau>=.999)P.tau=0;lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.4,10.5],[0,2.9,0],46,[0,3.6,17]),near:shot([-1,3.4,7],[-.5,2.9,0],46,[-1,3.6,12])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='part'){P.part=P.part==='refl'?'refr':'refl';place()}else if(id==='swap'){const a=P.n1;P.n1=P.n2;P.n2=a;place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){if(run&&lab.playing){P.tau=Math.min(1,P.tau+Math.min(dt,.05)/3);if(P.tau>=1){run=false;lab.setPlaying(false)}place();sync+=dt;if(sync>.15){sync=0;lab.ui?.sync?.()}}}}}

// World: side view of diffraction at one slit. Plane crests come from the left, pass a slit of width a (drawn wider than real),
// and spread out; the dashed green lines go to the first minima on the screen. On the right, the screen face on and I(y), on
// the same y scale (±span mm). With "two slits" on, two such slits a distance d apart give Young's fringes inside the envelope.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const YC=3.3,H=3,XS=-6.6,XB=-3,XW=4,XP=5.15,PW=1.3,XG=6.15,GW=1.7,NP=1600;
  const ys=y=>YC+y/P.span*H;
  const bm=fill(0x3a3631,0),blk=[0,1,2,3].map(()=>{const m=ink(new THREE.BoxGeometry(.14,1,.6),{mat:bm,shadow:false});root.add(m);return m});
  const aL=label('',{size:.22,color:'#7b5cff'});root.add(aL);
  const scr=ink(new THREE.BoxGeometry(.08,2*H+.2,.6),{mat:fill(0xf1ece0,0),shadow:false});scr.position.set(XW,YC,0);root.add(scr);
  const cv=document.createElement('canvas');cv.width=8;cv.height=1024;const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(PW,2*H),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));panel.position.set(XP,YC,0);root.add(panel);
  const frame=line(0x2f2b26);frame.setPts([V(XP-PW/2,YC-H),V(XP+PW/2,YC-H),V(XP+PW/2,YC+H),V(XP-PW/2,YC+H),V(XP-PW/2,YC-H)]);root.add(frame);
  const pL=label('screen, face on',{size:.2,color:'#5b544a'});pL.position.set(XP,YC+H+.3,0);root.add(pL);
  const DL=label('',{size:.22,color:'#5b544a'});DL.position.set((XB+XW)/2,YC-H-.35,0);root.add(DL);
  const ax=line(0x2f2b26);ax.setPts([V(XG,YC-H),V(XG,YC+H)]);root.add(ax);
  const t1=line(0x8a8170,{dashed:true,opacity:.5});t1.setPts([V(XG+GW,YC-H),V(XG+GW,YC+H)]);root.add(t1);
  const gL=label('I',{size:.22}),g1=label('I₀',{size:.18,color:'#8a8170'});gL.position.set(XG,YC+H+.3,0);g1.position.set(XG+GW,YC+H+.3,0);root.add(gL,g1);
  const curve=line(COL.acc),envC=line(0x8a8170,{dashed:true,opacity:.6});root.add(curve,envC);
  const scL=label('',{size:.18,color:'#8a8170'});scL.position.set(XP,YC-H-.3,0);root.add(scL);
  const m1=line(COL.ok,{dashed:true,opacity:.8}),m2=line(COL.ok,{dashed:true,opacity:.8});root.add(m1,m2);
  const wL=label('',{size:.2,color:'#2e9b5b'}),wk=line(COL.ok);root.add(wL,wk);
  const probe=ink(new THREE.SphereGeometry(.09,16,12),{mat:fill(COL.red,.6),shadow:false});root.add(probe);
  const yl=line(COL.red,{dashed:true,opacity:.7}),pr=line(COL.red,{opacity:.5});root.add(yl,pr);const prL=label('P',{size:.22,color:'#c8433a'});root.add(prL);
  const IN=[],OUT=[];for(let k=0;k<16;k++){const l=line(0x888888,{opacity:.45});root.add(l);IN.push(l)}for(let k=0;k<50;k++){const l=line(0x888888,{opacity:.45});root.add(l);OUT.push(l)}
  const arc=(cx,cy,R,a0,a1,n=28)=>{const p=[];for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n;p.push(V(cx+R*Math.cos(a),cy+R*Math.sin(a)))}return p};
  let phase=0;
  const aD=()=>.12+.7*Math.min(1,P.a),dD=()=>Math.max(aD()+.25,.35+.55*P.d/2);
  function crests(){const lw=.3*P.lam/500,hex=new THREE.Color(...M.rgb(P.lam)).getHex(),fr=((phase%1)+1)%1,hh=P.two?dD()/2+aD()/2+.3:aD()/2+.6;
    IN.forEach((l,k)=>{const x=XB-(k+1-fr)*lw;l.visible=x>XS;if(l.visible){l.setPts([V(x,YC-hh),V(x,YC+hh)]);l.material.color.setHex(hex)}});
    const ang=Math.min(1.3,Math.max(.12,Math.atan2(Math.min(H*1.2,ys(M.y1(P))-YC),XW-XB))*1.35);
    OUT.forEach((l,k)=>{const R=(k+fr)*lw;l.visible=R<XW-XB-.05&&R>.02;if(l.visible){l.setPts(arc(XB,YC,R,-ang,ang));l.material.color.setHex(hex)}})}
  function paint(){const g=cv.getContext('2d'),h=cv.height,c=M.rgb(P.lam),q=v=>Math.round(255*Math.max(0,Math.min(1,v)));
    for(let r=0;r<h;r++){const k=Math.sqrt(M.I(P,P.span*(1-2*(r+.5)/h)));g.fillStyle=`rgb(${q(c[0]*k)},${q(c[1]*k)},${q(c[2]*k)})`;g.fillRect(0,r,cv.width,1)}tex.needsUpdate=true;
    const pts=[],ep=[];for(let k=0;k<=NP;k++){const y=-P.span+2*P.span*k/NP;pts.push(V(XG+GW*M.I(P,y),ys(y)));ep.push(V(XG+GW*M.env(P,y),ys(y)))}curve.setPts(pts);envC.setPts(ep);envC.visible=!!P.two}
  function place(){const a=aD()/2,top=YC+H,bot=YC-H;
    const seg=(m,lo,hi)=>{m.visible=hi>lo+1e-3;m.scale.y=Math.max(.01,hi-lo);m.position.set(XB,(lo+hi)/2,0)};
    if(P.two){const c=dD()/2;seg(blk[0],YC+c+a,top);seg(blk[1],YC-c+a,YC+c-a);seg(blk[2],bot,YC-c-a);blk[3].visible=false;aL.setText(`a = ${M.fmt(P.a)} mm, d = ${M.fmt(P.d)} mm`)}
    else{seg(blk[0],YC+a,top);seg(blk[1],bot,YC-a);blk[2].visible=blk[3].visible=false;aL.setText(`a = ${M.fmt(P.a)} mm`)}
    aL.position.set(XB-1.2,YC+.02,0);
    DL.setText(`D = ${M.fmt(P.D)} m (not to scale)`);scL.setText(`screen shows ±${P.span} mm`);
    const Y1=M.y1(P),inS=Y1<P.span;m1.visible=m2.visible=inS;if(inS){m1.setPts([V(XB,YC),V(XW,ys(Y1))]);m2.setPts([V(XB,YC),V(XW,ys(-Y1))])}
    wk.visible=wL.visible=inS;if(inS){const x=XP-PW/2-.15;wk.setPts([V(x+.1,ys(-Y1)),V(x,ys(-Y1)),V(x,ys(Y1)),V(x+.1,ys(Y1))]);wL.setText(`2λD/a = ${M.fmt(M.width(P))} mm`);wL.position.set(XP-PW/2-.25,YC-H-.75,0)}
    const yP=ys(Math.max(-P.span,Math.min(P.span,P.yp)));probe.position.set(XW,yP,0);yl.setPts([V(XW,yP),V(XG+GW,yP)]);pr.setPts([V(XB,YC),V(XW,yP)]);prL.position.set(XW-.3,yP+.25,0);
    crests();paint();lab.state={}}
  let run=false;
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.3,12],[0,3.1,0],46,[0,3.4,20]),screen:shot([5.4,3.3,6.5],[5.4,3.2,0],46,[5.4,3.4,11])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;lab.setPlaying(run)}else if(id==='two')P.two=P.two?0:1;else if(id==='zoom')P.span=P.span===5?15:5;place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){if(run&&lab.playing){phase+=Math.min(dt,.05)*1.2;crests()}}}}

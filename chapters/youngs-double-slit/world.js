// World: side view of Young's experiment. A source S lights a barrier with two slits S1, S2 (gap d, drawn larger than real);
// the screen is a distance D away (drawn shorter than real). Crests spread from each slit as circles. On the right, the screen
// face on (the fringe pattern, coloured by λ) and the intensity I(y) beside it, both on the same y scale (±span mm).
// A probe P on the screen shows the two paths S1P and S2P and their difference Δ = d·y/D.
import * as THREE from 'three';
import {ink,fill,label,line,canvasTex,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const YC=3.3,H=3,XS=-6.4,XB=-3,XW=4,XP=5.15,PW=1.3,XG=6.15,GW=1.7,NP=1400;
  const ys=y=>YC+y/P.span*H;
  // source
  const srcM=fill(0xffd27a,1.2),src=ink(new THREE.SphereGeometry(.18,24,16),{mat:srcM,shadow:false});src.position.set(XS,YC,0);root.add(src);
  const sL=label('S',{size:.24});sL.position.set(XS,YC+.45,0);root.add(sL);
  // barrier: three blocks leaving two slits
  const bm=fill(0x3a3631,0),blk=[0,1,2].map(()=>{const m=ink(new THREE.BoxGeometry(.14,1,.6),{mat:bm,shadow:false});root.add(m);return m});
  const s1L=label('S₁',{size:.22}),s2L=label('S₂',{size:.22}),dL=label('',{size:.22,color:'#7b5cff'});root.add(s1L,s2L,dL);
  // screen (edge on) and its face-on view
  const scr=ink(new THREE.BoxGeometry(.08,2*H+.2,.6),{mat:fill(0xf1ece0,0),shadow:false});scr.position.set(XW,YC,0);root.add(scr);
  const cv=document.createElement('canvas');cv.width=8;cv.height=1024;const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=THREE.LinearFilter;
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(PW,2*H),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));panel.position.set(XP,YC,0);root.add(panel);
  const frame=line(0x2f2b26);frame.setPts([V(XP-PW/2,YC-H),V(XP+PW/2,YC-H),V(XP+PW/2,YC+H),V(XP-PW/2,YC+H),V(XP-PW/2,YC-H)]);root.add(frame);
  const pL=label('screen, face on',{size:.2,color:'#5b544a'});pL.position.set(XP,YC+H+.3,0);root.add(pL);
  const DL=label('',{size:.22,color:'#5b544a'});DL.position.set((XB+XW)/2,YC-H-.35,0);root.add(DL);
  const Dln=line(0x5b544a,{dashed:true,opacity:.6});Dln.setPts([V(XB,YC-H-.12),V(XW,YC-H-.12)]);root.add(Dln);
  // intensity graph
  const ax=line(0x2f2b26);ax.setPts([V(XG,YC-H),V(XG,YC+H)]);root.add(ax);
  const t4=line(0x8a8170,{dashed:true,opacity:.5});t4.setPts([V(XG+GW,YC-H),V(XG+GW,YC+H)]);root.add(t4);
  const gL=label('I',{size:.22}),g4=label('4I₀',{size:.18,color:'#8a8170'});gL.position.set(XG,YC+H+.3,0);g4.position.set(XG+GW,YC+H+.3,0);root.add(gL,g4);
  const curve=line(COL.acc,{});root.add(curve);
  const scL=label('',{size:.18,color:'#8a8170'});scL.position.set(XP,YC-H-.3,0);root.add(scL);
  // probe and paths
  const probe=ink(new THREE.SphereGeometry(.09,16,12),{mat:fill(COL.red,.6),shadow:false});root.add(probe);
  const p1=line(COL.acc2),p2=line(COL.acc),yl=line(COL.red,{dashed:true,opacity:.7});root.add(p1,p2,yl);
  const prL=label('P',{size:.22,color:'#c8433a'}),dpL=label('',{size:.22,color:'#c8433a'});root.add(prL,dpL);
  const bL=label('',{size:.2,color:'#2e9b5b'}),bk=line(COL.ok);root.add(bL,bk);
  // crests
  const W1=[],W2=[],W0=[];const mk=a=>{for(let k=0;k<60;k++){const l=line(0x888888,{opacity:.4});root.add(l);a.push(l)}};mk(W1);mk(W2);for(let k=0;k<20;k++){const l=line(0x888888,{opacity:.4});root.add(l);W0.push(l)}
  const arc=(cx,cy,R,a0,a1,n=28)=>{const p=[];for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n;p.push(V(cx+R*Math.cos(a),cy+R*Math.sin(a)))}return p};
  let phase=0;
  const dd=()=>.35+.55*P.d/2;// drawn gap
  function crests(){const lw=.3*M.lamE(P)/500,hex=P.white?0x9a9387:new THREE.Color(...M.rgb(P.lam)).getHex(),fr=((phase%1)+1)%1;
    const set=(arr,cx,cy,Rmax,a)=>arr.forEach((l,k)=>{const R=(k+fr)*lw;l.visible=R<Rmax;if(l.visible){l.setPts(arc(cx,cy,R,-a,a));l.material.color.setHex(hex)}});
    const h=dd()/2;set(W0,XS,YC,XB-XS-.05,.55);
    if(P.one){set(W1,XB,YC+h,XW-XB-.05,1.1);W2.forEach(l=>l.visible=false)}else{set(W1,XB,YC+h,XW-XB-.05,1.1);set(W2,XB,YC-h,XW-XB-.05,1.1)}}
  function paint(){const g=cv.getContext('2d'),h=cv.height,q=v=>Math.round(255*Math.max(0,Math.min(1,v)));
    for(let r=0;r<h;r++){const c=M.screenRGB(P,P.span*(1-2*(r+.5)/h));g.fillStyle=`rgb(${q(c[0])},${q(c[1])},${q(c[2])})`;g.fillRect(0,r,cv.width,1)}
    tex.needsUpdate=true;
    const pts=[];for(let k=0;k<=NP;k++){const y=-P.span+2*P.span*k/NP;const v=P.white?(M.screenRGB(P,y).reduce((a,b)=>a+b,0)/3)*4:M.I(P,y);pts.push(V(XG+GW*v/4,ys(y)))}curve.setPts(pts)}
  function place(){const h=dd()/2,g=.06,top=YC+H,bot=YC-H;
    const seg=(m,a,b)=>{m.scale.y=Math.max(.01,b-a);m.position.set(XB,(a+b)/2,0)};
    seg(blk[0],YC+h+g,top);seg(blk[1],YC-h+g,YC+h-g);seg(blk[2],bot,YC-h-g);
    s1L.position.set(XB-.4,YC+h,0);s2L.position.set(XB-.4,YC-h,0);dL.position.set(XB-.55,YC+.02,0);dL.setText(`d = ${M.fmt(P.d)} mm`);
    s2L.material.opacity=P.one?.35:1;srcM.color.setRGB(...(P.white?[1,.95,.85]:M.rgb(P.lam)));
    DL.setText(`D = ${M.fmt(P.D)} m${P.med==='water'?' · all in water':''} (not to scale)`);
    scL.setText(`screen shows ±${P.span} mm`);
    const yP=ys(Math.max(-P.span,Math.min(P.span,P.yp)));probe.position.set(XW,yP,0);p1.setPts([V(XB,YC+h),V(XW,yP)]);p2.setPts([V(XB,YC-h),V(XW,yP)]);p2.visible=!P.one;
    yl.setPts([V(XW,yP),V(XG+GW,yP)]);prL.position.set(XW-.3,yP+.25,0);
    dpL.setText(P.white||P.one?`y = ${M.fmt(P.yp)} mm`:`y = ${M.fmt(P.yp)} mm · Δ = ${M.fmt(M.inL(P))} λ`);dpL.position.set(XW-1.6,yP+.62,0);
    const b=M.beta(P),y1=ys(b);const show=!P.white&&!P.one&&b<P.span;bk.visible=bL.visible=show;
    if(show){const x=XP+PW/2+.15;bk.setPts([V(x-.1,YC),V(x,YC),V(x,y1),V(x-.1,y1)]);bL.setText(`β = ${M.fmt(b)} mm`);bL.position.set(XP+PW/2+.25,(YC+y1)/2+.35,0)}
    crests();paint();lab.state={}}
  let run=false,sync=0;
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.3,12],[0,3.1,0],46,[0,3.4,20]),screen:shot([5.4,3.3,6.5],[5.4,3.2,0],46,[5.4,3.4,11])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;lab.setPlaying(run)}else if(id==='white')P.white=P.white?0:1;else if(id==='water')P.med=P.med==='water'?'air':'water';else if(id==='one')P.one=P.one?0:1;else if(id==='zoom')P.span=P.span===5?15:5;place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){if(run&&lab.playing){phase+=Math.min(dt,.05)*1.2;crests()}}}}

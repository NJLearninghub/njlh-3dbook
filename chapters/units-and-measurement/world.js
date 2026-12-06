// World: three benches, one shown at a time. A vernier caliper gripping a cylinder (1 mm = 0.11 units, scales drawn to scale),
// a screw gauge gripping a wire (1 mm = 0.6 units), and a simple pendulum (1 m = 2.5 units). The scales are textures on flat
// strips, so they stay visible when the text labels are switched off: they are the instrument, not labels.
import * as THREE from 'three';
import {ink,fill,label,line,canvasTex,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.11,SS=.6,SP=2.5;
const strip=(w,h,draw,W=4096,H=256)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(W,H,draw),transparent:true}));return m};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={vernier:new THREE.Group(),screw:new THREE.Group(),pendulum:new THREE.Group()};root.add(L.vernier,L.screw,L.pendulum);
  const steel=fill(0xc9c4ba,.05),dark=fill(0x5b544a,.05);
  // ───────── vernier caliper: beam along x, jaws hang down; main scale on the upper half of the beam's face ─────────
  const X0=-.4,X1=7.0,BW=X1-X0;
  const beam=ink(new THREE.BoxGeometry(BW,.9,.18),{mat:steel,thr:30});beam.position.set((X0+X1)/2,0,0);L.vernier.add(beam);
  const main=strip(BW,.42,(g,w,h)=>{g.fillStyle='#f6f2e8';g.fillRect(0,0,w,h);g.strokeStyle='#1d1b18';g.fillStyle='#1d1b18';g.font='bold 120px Georgia';g.textAlign='center';
    const px=mm=>(mm*S-X0)/BW*w;for(let mm=0;mm<=66;mm++){const x=px(mm),len=mm%10===0?h*.62:mm%5===0?h*.45:h*.3;g.lineWidth=mm%10===0?7:5;g.beginPath();g.moveTo(x,h);g.lineTo(x,h-len);g.stroke();
      if(mm%10===0)g.fillText(String(mm/10),x,h*.32)}g.font='italic 90px Georgia';g.textAlign='left';g.fillText('cm',px(63)+20,h*.32)});
  main.position.set((X0+X1)/2,.22,.095);L.vernier.add(main);
  const fixedJaw=ink(new THREE.BoxGeometry(.35,3.2,.18),{mat:steel,thr:30});fixedJaw.position.set(-.175,-1.6-.45,0);L.vernier.add(fixedJaw);
  const slider=new THREE.Group();L.vernier.add(slider);
  const sJaw=ink(new THREE.BoxGeometry(.35,3.2,.18),{mat:steel,thr:30});sJaw.position.set(.175,-1.6-.45,0);slider.add(sJaw);
  const plate=ink(new THREE.BoxGeometry(1.6,.5,.06),{mat:fill(0xe9e4d8,.05),thr:30});plate.position.set(.7,-.2,.13);slider.add(plate);
  // vernier scale: 10 divisions spanning 9 mm; its zero sits at the slider's local x = zero error
  const VW=1.5,vstrip=strip(VW,.4,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.strokeStyle='#c8433a';g.fillStyle='#c8433a';g.font='bold 110px Georgia';g.textAlign='center';
    const px=k=>(.1+k*.9*S)/VW*w;for(let k=0;k<=10;k++){const x=px(k);g.lineWidth=7;g.beginPath();g.moveTo(x,0);g.lineTo(x,k%5===0?h*.55:h*.38);g.stroke();if(k%5===0)g.fillText(String(k),x,h*.9)}});
  const vz=new THREE.Group();slider.add(vz);vstrip.position.set(VW/2-.1,-.2,.165);vz.add(vstrip);
  const cyl=ink(new THREE.CylinderGeometry(1,1,1,48),{mat:fill(0x7b9fd1,.08),thr:30});cyl.rotation.x=Math.PI/2;L.vernier.add(cyl);
  const vL=label('',{size:.6}),vR=label('',{size:.62,color:'#c8433a'});L.vernier.add(vL,vR);
  // ───────── screw gauge: anvil face at x = 0, spindle face at x = d·SS; sleeve scale and thimble ─────────
  const SX=3.3;   // x of the thimble's left edge (and the sleeve's zero) when the gauge is closed
  const frame=ink(new THREE.TorusGeometry(1.9,.2,10,40,Math.PI),{mat:dark,thr:30});frame.rotation.z=Math.PI;frame.position.set(1.35,-.05,0);L.screw.add(frame);
  const anvil=ink(new THREE.CylinderGeometry(.18,.18,1,20),{mat:steel});anvil.rotation.z=Math.PI/2;anvil.position.set(-.5,0,0);L.screw.add(anvil);
  const spindle=ink(new THREE.CylinderGeometry(.18,.18,1,20),{mat:steel});spindle.rotation.z=Math.PI/2;L.screw.add(spindle);
  const sleeve=ink(new THREE.CylinderGeometry(.3,.3,4,24),{mat:steel});sleeve.rotation.z=Math.PI/2;sleeve.position.set(SX+1.8,0,0);L.screw.add(sleeve);
  const SW=3.6,sl=strip(SW,.5,(g,w,h)=>{g.fillStyle='#f6f2e8';g.fillRect(0,0,w,h);g.strokeStyle='#1d1b18';g.fillStyle='#1d1b18';g.lineWidth=6;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();
    g.font='bold 80px Georgia';g.textAlign='center';const px=mm=>(.05+mm*SS)/SW*w;for(let k=0;k<=11;k++){const mm=k/2,x=px(mm);g.beginPath();if(k%2===0){g.moveTo(x,h/2);g.lineTo(x,h*.18);g.stroke();g.fillText(String(mm),x,h*.15+20)}else{g.moveTo(x,h/2);g.lineTo(x,h*.8);g.stroke()}}},2048,256);
  sl.position.set(SX-.05+SW/2,0,.305);L.screw.add(sl);
  const tg=new THREE.CylinderGeometry(.46,.46,1.8,64,1,true);tg.rotateZ(-Math.PI/2);
  const thimble=new THREE.Mesh(tg,new THREE.MeshBasicMaterial({map:canvasTex(4096,512,(g,w,h)=>{g.fillStyle='#ece7db';g.fillRect(0,0,w,h);g.strokeStyle='#1d1b18';g.fillStyle='#1d1b18';
    for(let k=0;k<50;k++){const x=k/50*w;g.lineWidth=k%5===0?9:6;g.beginPath();g.moveTo(x,h);g.lineTo(x,h-(k%5===0?h*.32:h*.2));g.stroke();
      if(k%5===0){g.save();g.translate(x,h-h*.45);g.rotate(-Math.PI/2);g.font='bold 70px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(String(k),0,0);g.restore()}}}),side:THREE.DoubleSide}));
  const thG=new THREE.Group();thG.add(thimble);L.screw.add(thG);
  const cap=ink(new THREE.CylinderGeometry(.5,.5,.5,32),{mat:dark});cap.rotation.z=Math.PI/2;thG.add(cap);
  const wire=ink(new THREE.CylinderGeometry(1,1,3.2,24),{mat:fill(0xb87333,.12)});wire.rotation.x=Math.PI/2;L.screw.add(wire);
  const sL=label('',{size:.6}),sR=label('',{size:.62,color:'#c8433a'});L.screw.add(sL,sR);
  // ───────── pendulum ─────────
  const TOP=3.2;const bar=ink(new THREE.BoxGeometry(2.4,.16,.4),{mat:dark});bar.position.set(0,TOP+.08,0);L.pendulum.add(bar);
  const str=line(COL.ink),bob=ink(new THREE.SphereGeometry(1,24,16),{mat:fill(COL.acc2,.15)});L.pendulum.add(str,bob);
  const lL=label('',{size:.6}),pL=label('',{size:.62,color:'#c8433a'});L.pendulum.add(lL,pL);
  let t=0;
  function place(){const m=P.mode;for(const k of M.MODES)L[k].visible=k===m;
    if(m==='vernier'){const v=M.vernier(P),D=P.D*S;slider.position.x=D;vz.position.x=P.zero*S;
      cyl.scale.set(D/2,Math.min(1.6,Math.max(.5,P.h*.25)),D/2);cyl.position.set(D/2,-.45-.25-D/2,0);
      vL.setText(`cylinder, h = ${P.h.toFixed(1)} cm`);vL.position.set(D/2,-.45-.4-D-.55,0);vR.setText(`${v.obs.toFixed(1)} mm`);vR.position.set(D+.8,.95,0)}
    if(m==='screw'){const s=M.screw(P),x=s.obs*SS;spindle.scale.set(1,SX,1);spindle.position.set(x+SX/2,0,0);thG.position.set(SX+.9+x,0,0);thimble.rotation.x=-2*Math.PI*s.turns;
      cap.position.set(1.15,0,0);wire.scale.set(Math.max(.02,x/2),1,Math.max(.02,x/2));wire.position.set(x/2,0,0);sL.setText(`d = ${s.obs.toFixed(2)} mm`);sL.position.set(x/2,-1.5,0);sR.setText(`${s.lin.toFixed(1)} mm + ${s.n} div`);sR.position.set(SX+1.5+x,1.05,0)}
    if(m==='pendulum'){const r=.13+.12*Math.cbrt(P.m/.2);bob.scale.setScalar(r);lL.setText(`l = ${P.l} m, m = ${P.m} kg`);pL.setText(`T = ${M.T(P).toFixed(2)} s`);pL.position.set(1.8,TOP+.6,0);swing()}}
  function swing(){const Lv=P.l*SP,a=.21*Math.cos(2*Math.PI*t/M.T(P)),x=Lv*Math.sin(a),y=TOP-Lv*Math.cos(a);str.setPts([V(0,TOP),V(x,y)]);bob.position.set(x,y,0);lL.position.set(x+.9,y,0)}
  place();
  const sh=(pos,target,fov,pp)=>({pos,target,fov,drift:.015,portrait:{pos:pp,target,fov:62}});
  return{layers:L,
    shots:{caliper:sh([3.2,-1,10.5],[3.2,-1.2,0],46,[3.2,-1,17]),vscale:sh([2.9,0,3.4],[2.9,0,0],40,[2.9,0,5.2]),
      screw:sh([3,-.4,8.5],[3,-.4,0],44,[3,-.4,13]),sscale:sh([4.3,0,3.2],[4.3,0,0],40,[4.3,0,5]),pend:sh([0,.6,10],[0,.6,0],48,[0,.6,15])},
    onStep(){t=0;if(P.mode==='pendulum')lab.setPlaying(true);place()},
    onParam(){place()},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];place()}},
    update(dt){if(P.mode!=='pendulum'||!lab.playing)return;t+=dt;swing()}}}

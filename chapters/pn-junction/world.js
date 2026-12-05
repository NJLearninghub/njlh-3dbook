// World. Left: a silicon p–n junction as a bar, p side (holes, rings) on the left, n side (electrons, blue) on the right. In the middle
// the depletion layer of fixed ions (− on the p side, + on the n side) with its field E pointing from n to p; its width follows
// √(V0 − V). Below, the battery and the current. Carriers drift across in forward bias and stay away from the junction in reverse.
// Right: the I–V curve, forward in mA (0 to 0.8 V, above the axis) and reverse (−5 to 0 V, below the axis) on its own, far finer scale:
// the reverse current saturates at −Is = −10⁻¹⁴ A within about 0.1 V and stays flat. Play runs the carriers (thermal jiggle; drift in
// forward bias; in reverse a few minority carriers swept across the layer, the tiny reverse current).
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const X0=-7,X1=-1,XJ=-4,YC=4.6,H=1.6,W0=1;
  const box=line(0x2f2b26);box.setPts([V(X0,YC-H/2),V(X1,YC-H/2),V(X1,YC+H/2),V(X0,YC+H/2),V(X0,YC-H/2)]);root.add(box);
  const pT=label('p',{size:.3,color:'#7b4dff'}),nT=label('n',{size:.3,color:'#2b7de9'});pT.position.set(X0+.5,YC+H/2+.35,0);nT.position.set(X1-.5,YC+H/2+.35,0);root.add(pT,nT);
  const dep=new THREE.Mesh(new THREE.PlaneGeometry(1,H),new THREE.MeshBasicMaterial({color:0xe0662a,transparent:true,opacity:.14}));dep.position.set(XJ,YC,-.02);root.add(dep);
  const dL=label('depletion layer',{size:.16,color:'#9a4a1a'});dL.position.set(XJ,YC-H/2-.3,0);root.add(dL);
  const ions=[];for(let k=0;k<16;k++){const t=label(k<8?'−':'+',{size:.26,color:k<8?'#7b4dff':'#2b7de9',bg:'rgba(0,0,0,0)'});root.add(t);ions.push(t)}
  const Ef=arrow(COL.acc2,{radius:.025,head:.18}),EfL=label('E',{size:.2,color:'#e0662a'});root.add(Ef,EfL);
  const eg=new THREE.SphereGeometry(.08,12,8),me=fill(COL.blue,.6),hg=new THREE.TorusGeometry(.085,.025,6,18),mh=fill(0x1d1b18,.1);
  const holes=[],els=[];for(let k=0;k<14;k++){const h=new THREE.Mesh(hg,mh);root.add(h);holes.push({m:h,x:X0+Math.random()*2.4,y:(Math.random()-.5)*H*.8});const e=new THREE.Mesh(eg,me);root.add(e);els.push({m:e,x:X1-Math.random()*2.4,y:(Math.random()-.5)*H*.8})}
  // minority carriers for the reverse current: an electron on the p side and a hole on the n side, swept across the layer by its field
  const minE={m:new THREE.Mesh(eg,me),x:0,y:0,on:false,wait:.5},minH={m:new THREE.Mesh(hg,mh),x:0,y:0,on:false,wait:1.6};root.add(minE.m,minH.m);minE.m.visible=minH.m.visible=false;
  // battery and wires
  const BY=YC-2.4,wire=line(0x2f2b26);wire.setPts([V(X0,YC),V(X0-.4,YC),V(X0-.4,BY),V(XJ-.4,BY)]);const wire2=line(0x2f2b26);wire2.setPts([V(XJ+.4,BY),V(X1+.4,BY),V(X1+.4,YC),V(X1,YC)]);root.add(wire,wire2);
  const cellL=line(0x2f2b26),cellS=line(0x2f2b26);root.add(cellL,cellS);const sgnL=label('',{size:.2}),sgnR=label('',{size:.2}),batT=label('',{size:.18,color:'#1d1b18'});root.add(sgnL,sgnR,batT);batT.position.set(XJ,BY-.55,0);
  const cur=arrow(COL.ok,{radius:.03,head:.2}),curT=label('',{size:.2,color:'#2e9b5b'});root.add(cur,curT);
  // I–V graph
  const GX=1.2,GXz=4,GXf=8.8,GY=1.6,GH=5,RH=1.2,IM=20e-3,gxv=v=>v>=0?GXz+(GXf-GXz)*v/.8:GXz+(GXz-GX)*v/5,
    gyi=i=>i>=0?GY+GH*Math.min(1,i/IM):GY+RH*Math.max(-1,i/M.IS);// reverse: its own scale, −Is at RH below the axis
  const axx=line(0x2f2b26);axx.setPts([V(GX,GY),V(GXf,GY)]);const axy=line(0x2f2b26);axy.setPts([V(GXz,GY-RH-.25),V(GXz,GY+GH)]);root.add(axx,axy);
  for(const v of[-5,-2.5,.2,.4,.6,.8]){const l=label(String(v),{size:.13,color:'#8a8170'});l.position.set(gxv(v),GY-.25,0);root.add(l)}
  for(const i of[5,10,15,20]){const l=label(i+' mA',{size:.13,color:'#8a8170'});l.position.set(GXz-.45,gyi(i*1e-3),0);root.add(l)}
  const vT=label('V (volts): reverse ← | → forward',{size:.15,color:'#5b544a'});vT.position.set((GXz+GXf)/2+.3,GY-.6,0);root.add(vT);
  const rTick=line(0x8a8170);rTick.setPts([V(GXz-.08,GY-RH),V(GXz+.08,GY-RH)]);root.add(rTick);
  const rTl=label('−1 × 10⁻¹⁴ A',{size:.13,color:'#8a8170'});rTl.position.set(GXz+.75,GY-RH,0);root.add(rTl);
  const iT=label('current I',{size:.16,color:'#5b544a'});iT.position.set(GXz,GY+GH+.35,0);root.add(iT);
  const rT=label('reverse current, much finer scale: flat at −Is',{size:.14,color:'#8a8170'});rT.position.set((GX+GXz)/2,GY-RH-.35,0);root.add(rT);
  const kneeT=label('knee ≈ 0.7 V',{size:.14,color:'#8a8170'});kneeT.position.set(gxv(.7)-.9,gyi(10e-3),0);root.add(kneeT);
  const cv=line(COL.acc);const pts=[];for(let k=0;k<=400;k++){const v=k<200?-5+4.8*k/200:-.2+1*(k-200)/200;pts.push(V(gxv(v),gyi(M.I(v))))}cv.setPts(pts.filter(p=>p.y<GY+GH+.01));root.add(cv);
  const dot=ink(new THREE.SphereGeometry(.1,14,10),{mat:fill(COL.acc2,.6),shadow:false});root.add(dot);const dT=label('',{size:.17,color:'#e0662a'});root.add(dT);
  let w=W0;
  function place(){const Vv=P.V,b=M.bias(Vv);w=W0*M.width(Vv);dep.scale.set(w,1,1);
    ions.forEach((t,k)=>{const side=k<8?-1:1,j=k%8,col=j%2,row=Math.floor(j/2);t.position.set(XJ+side*(w/2)*(.3+.55*col),YC-H*.3+row*H*.2,0)});
    Ef.set(V(XJ+w/2*.9,YC+H/2+.05),V(-w*.9,0));EfL.position.set(XJ,YC+H/2+.35,0);
    const fwd=Vv>=0,c=XJ;cellL.setPts([V(c+(fwd?-.12:.12),BY-.35),V(c+(fwd?-.12:.12),BY+.35)]);cellS.setPts([V(c+(fwd?.12:-.12),BY-.18),V(c+(fwd?.12:-.12),BY+.18)]);
    cellL.visible=cellS.visible=b!=='none';sgnL.setText(b==='none'?'':fwd?'+':'−');sgnR.setText(b==='none'?'':fwd?'−':'+');sgnL.position.set(c-.45,BY+.4,0);sgnR.position.set(c+.45,BY+.4,0);
    batT.setText(b==='none'?'no battery':`${Math.abs(Vv).toFixed(2)} V, ${b} bias (p side to ${fwd?'+':'−'})`);
    const i=M.I(Vv),big=Math.abs(i)>1e-6;curT.visible=b!=='none';cur.set(V(X0-.4,BY+(fwd?.5:1.4)),V(0,fwd?.9:-.9));cur.visible=big&&b!=='none';
    curT.setText(`I = ${M.amps(i)}`);curT.position.set(X0-.4,BY+1.75,0);
    dot.position.set(gxv(Vv),gyi(i),0);dT.setText(`${Vv.toFixed(2)} V, ${M.amps(i)}`);dT.position.set(gxv(Vv)+(Vv>.5?-1.1:.9),gyi(i)+(Vv<0?-.3:.3),0);
    lab.state={}}
  const J=.5;// thermal jiggle, units per second
  function wander(c,lo,hi){c.x+=(Math.random()-.5)*2*J*dt0;c.y+=(Math.random()-.5)*2*J*dt0;c.y=Math.max(-H*.4,Math.min(H*.4,c.y));c.x=Math.max(lo,Math.min(hi,c.x))}
  let dt0=0;
  function move(dt){dt0=dt;const i=M.I(P.V),v=P.V>0?Math.min(1.4,.15+Math.sqrt(Math.max(0,i)/IM)*1.4):0;const L=XJ-w/2,R=XJ+w/2;
    for(const h of holes){if(P.V>0){h.x+=v*dt;if(h.x>R+1){h.x=X0+.1;h.y=(Math.random()-.5)*H*.8}wander(h,X0+.1,R+1.2)}
      else{if(P.V<0)h.x-=.3*dt*Math.max(0,h.x-(L-.9));wander(h,X0+.1,L-.15)}// no bias: stay out of the layer; reverse: pulled back from it
      h.m.position.set(h.x,YC+h.y,.1);h.m.visible=!(P.V>0&&h.x>R)||h.x<R+.6}
    for(const e of els){if(P.V>0){e.x-=v*dt;if(e.x<L-1){e.x=X1-.1;e.y=(Math.random()-.5)*H*.8}wander(e,L-1.2,X1-.1)}
      else{if(P.V<0)e.x+=.3*dt*Math.max(0,(R+.9)-e.x);wander(e,R+.15,X1-.1)}
      e.m.position.set(e.x,YC+e.y,.1)}
    // reverse bias: now and then a minority carrier reaches the layer and the field sweeps it across (electron p → n, hole n → p)
    for(const[c,dir,from]of[[minE,1,L-.4],[minH,-1,R+.4]]){
      if(P.V>=0){c.on=false;c.m.visible=false;continue}
      if(!c.on){c.wait-=dt;if(c.wait<=0){c.on=true;c.x=from;c.y=(Math.random()-.5)*H*.6}}
      else{c.x+=dir*.9*dt;if(dir>0?c.x>R+.6:c.x<L-.6){c.on=false;c.wait=1.5+Math.random()*1.5}}
      c.m.visible=c.on;c.m.position.set(c.x,YC+c.y,.12)}}
  place();lab.setPlaying(true);
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([.6,3.8,14],[.6,3.6,0],46,[.6,4,24]),junction:shot([-4,4,8],[-4,3.8,0],46,[-4,4.1,13]),graph:shot([5,3.5,8.5],[5,3.4,0],46,[5,3.7,14])},
    onStep(){place()},
    onParam(){place()},
    action(id){if(id==='fwd')P.V=.7;else if(id==='rev')P.V=-2.1;else if(id==='zero')P.V=0;place();lab.ui?.sync?.()},
    onTheme(){},
    update(dt){if(lab.playing)move(Math.min(dt,.05))}}}

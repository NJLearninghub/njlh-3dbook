// World. Left: the circuit. AC mains → transformer → diode(s) → load R (and the capacitor C when it is in). Full-wave uses a
// centre-tapped secondary and two diodes, D1 on the upper half and D2 on the lower half; half-wave uses the upper half and D1 only.
// A diode glows green while it conducts. Right: input voltage (top) and output across R (bottom) over two input cycles, on the
// same scale, with a moving time marker.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const W=(pts,c=0x2f2b26,o={})=>{const l=line(c,o);l.setPts(pts);root.add(l);return l};
  const XS=-6,YT=6,YB=3,YC=4.5,XA=-1.6;
  // source and primary
  const src=[];for(let k=0;k<=48;k++){const a=k/48*2*Math.PI;src.push(V(-8.4+.42*Math.cos(a),YC+.42*Math.sin(a)))}W(src);
  const sw=[];for(let k=0;k<=24;k++){const x=-8.65+.5*k/24;sw.push(V(x,YC+.12*Math.sin(k/24*2*Math.PI)))}W(sw);
  const sL=label('AC mains',{size:.16,color:'#5b544a'});sL.position.set(-8.4,YC-.8,0);root.add(sL);
  const coil=(x,y0,y1,dir)=>{const n=Math.round((y1-y0)/.3),p=[];for(let k=0;k<=n*12;k++){const u=k/12,yy=y0+(y1-y0)*u/n,b=Math.abs(Math.sin(u*Math.PI));p.push(V(x+dir*.22*b,yy))}return p};
  W([V(-8.4,YC+.42),V(-8.4,5.7),V(-7,5.7)]);W([V(-8.4,YC-.42),V(-8.4,3.3),V(-7,3.3)]);W(coil(-7,3.3,5.7,1));
  W([V(-6.55,2.9),V(-6.55,6.1)],0x5b544a);W([V(-6.45,2.9),V(-6.45,6.1)],0x5b544a);
  const secU=W(coil(XS,YC,YT,-1)),secD=W(coil(XS,YB,YC,-1));
  const tL=label('transformer',{size:.15,color:'#8a8170'});tL.position.set(-6.5,2.45,0);root.add(tL);
  const ctL=label('centre tap',{size:.14,color:'#8a8170'});ctL.position.set(-5.2,YC-.28,0);root.add(ctL);
  // diodes
  const diode=(cx,cy)=>{const tri=W([V(cx-.25,cy+.25),V(cx-.25,cy-.25),V(cx+.2,cy),V(cx-.25,cy+.25)]),bar=W([V(cx+.2,cy-.27),V(cx+.2,cy+.27)]);
    const m=new THREE.Mesh(new THREE.CircleGeometry(.42,24),new THREE.MeshBasicMaterial({color:0x2e9b5b,transparent:true,opacity:.0}));m.position.set(cx,cy,-.02);root.add(m);return{tri,bar,glow:m}};
  const D1=diode(-3.8,YT),D2=diode(-3.8,YB);
  const d1L=label('D1',{size:.18}),d2L=label('D2',{size:.18});d1L.position.set(-3.8,YT+.5,0);d2L.position.set(-3.8,YB-.5,0);root.add(d1L,d2L);
  W([V(XS,YT),V(-4.05,YT)]);W([V(-3.6,YT),V(XA,YT),V(XA,YC)]);
  const w2a=W([V(XS,YB),V(-4.05,YB)]),w2b=W([V(-3.6,YB),V(XA,YB),V(XA,YC)]);
  // load resistor between node A (right) and the centre tap
  const zz=[V(XA,YC),V(-2.2,YC)];for(let k=0;k<=8;k++)zz.push(V(-2.2-k*.2,YC+(k%2?.18:-.18)*(k>0&&k<8?1:0)));zz.push(V(-4.0,YC),V(XS,YC));W(zz);
  const rL=label('R (load)',{size:.17,color:'#1d1b18'});rL.position.set(-3.0,YC+.45,0);root.add(rL);
  // capacitor branch
  const capW=W([V(-4.6,YC),V(-4.6,3.85),V(-3.12,3.85)]),capW2=W([V(-2.92,3.85),V(-2.2,3.85),V(-2.2,YC)]),cp1=W([V(-3.12,3.6),V(-3.12,4.1)]),cp2=W([V(-2.92,3.6),V(-2.92,4.1)]);
  const cL=label('',{size:.15,color:'#7b4dff'});cL.position.set(-3.0,3.4,0);root.add(cL);
  const iA=arrow(COL.ok,{radius:.03,head:.2});root.add(iA);const iL=label('current in R: always this way',{size:.14,color:'#2e9b5b'});iL.position.set(-3.1,5.2,0);root.add(iL);
  // graphs
  const GX=1,GW=8,TOP=5.9,BOT=1.5,A=1.1,OH=2.4;
  const gx=t=>GX+GW*t,base=[W([V(GX,TOP),V(GX+GW,TOP)],0x8a8170,{opacity:.5}),W([V(GX,BOT),V(GX+GW,BOT)],0x2f2b26)];
  W([V(GX,TOP-A-.1),V(GX,TOP+A+.1)]);W([V(GX,BOT),V(GX,BOT+OH+.1)]);
  const inL=label('input',{size:.17,color:'#5b544a'});inL.position.set(GX+.6,TOP+A+.35,0);root.add(inL);
  const outL=label('output across R',{size:.17,color:'#5b544a'});outL.position.set(GX+1.2,BOT+OH+.35,0);root.add(outL);
  const vmL=label('',{size:.13,color:'#8a8170'}),vmL2=label('',{size:.13,color:'#8a8170'});vmL.position.set(GX-.45,TOP+A,0);vmL2.position.set(GX-.45,BOT+OH*.92,0);root.add(vmL,vmL2);
  const tLb=label('time: two input cycles',{size:.14,color:'#8a8170'});tLb.position.set(GX+GW/2,BOT-.3,0);root.add(tLb);
  const inC=line(COL.blue);root.add(inC);const outC=line(COL.acc2);root.add(outC);const srcC=line(COL.acc2,{dashed:true,opacity:.35});root.add(srcC);
  const cur=W([V(0,0),V(0,0)],COL.acc,{opacity:.6});const hl=[label('',{size:.15,color:'#2e9b5b'}),label('',{size:.15,color:'#2e9b5b'}),label('',{size:.15,color:'#2e9b5b'}),label('',{size:.15,color:'#2e9b5b'})];hl.forEach(h=>root.add(h));
  let t=0,run=false;
  function place(){const full=P.type==='full',w=M.wave(P),n=w.ts.length,T=w.T;
    secD.material.opacity=full?1:.25;[D2.tri,D2.bar,w2a,w2b].forEach(o=>o.visible=full);d2L.visible=full;ctL.setText(full?'centre tap':'end used');
    const hasC=P.C>0;[capW,capW2,cp1,cp2,cL].forEach(o=>o.visible=hasC);cL.setText(`C = ${M.fmt(P.C)} µF`);
    vmL.setText(`${M.fmt(P.Vm)} V`);vmL2.setText(`${M.fmt(P.Vm)} V`);
    const pin=[],pout=[],ps=[];for(let k=0;k<n;k+=2){const u=w.ts[k]/(2*T);pin.push(V(gx(u),TOP+A*M.vin(P,w.ts[k])/P.Vm));pout.push(V(gx(u),BOT+OH*.92*w.out[k]/P.Vm));ps.push(V(gx(u),BOT+OH*.92*w.src[k]/P.Vm))}
    inC.setPts(pin);outC.setPts(pout);srcC.setPts(ps);srcC.visible=hasC;
    hl.forEach((h,k)=>{const c=(k%2===0)?1:2;h.visible=!hasC&&(full||c===1);h.setText(c===1?'D1':'D2');h.position.set(gx((k*.5+.25)/2),BOT+OH*.92+.3,0)});
    lab.state={};tick()}
  function tick(){const w=M.wave(P),T=w.T,tt=t*2*T,c=M.conducting(P,tt);
    D1.glow.material.opacity=c===1?.35:0;D2.glow.material.opacity=c===2?.35:0;
    const x=gx(t%1);cur.setPts([V(x,BOT),V(x,TOP+A)]);
    const flowing=c>0||P.C>0;iA.set(V(-2.25,YC+.75),V(-1.4,0));iA.visible=flowing;iL.visible=flowing}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([.3,4.2,14],[.3,4,0],46,[.3,4.4,24]),circuit:shot([-4.8,4.5,8],[-4.8,4.4,0],46,[-4.8,4.6,13]),graphs:shot([5,4,8.5],[5,3.9,0],46,[5,4.2,14])},
    onStep(){run=false;lab.setPlaying(false);t=.12;place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;lab.setPlaying(run)}else if(id==='type')P.type=P.type==='full'?'half':'full';else if(id==='cap')P.C=P.C>0?0:100;else if(id==='real')P.real=P.real?0:1;place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){if(run&&lab.playing){t=(t+Math.min(dt,.05)/6)%1;tick()}}}}

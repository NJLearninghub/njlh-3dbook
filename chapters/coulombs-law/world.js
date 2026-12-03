// World: up to three point charges on a table. Drag them (or use the sliders). Green arrows are forces, to scale (scale bar
// at the front-left corner). With three charges, q₃ shows the two pair forces (orange from q₁, purple from q₂), their
// parallelogram and the net force. Everything is driven by model.js; labels redraw only when their numbers change.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import {chargeBall,rod,drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.2,H=.75,XB=38,YB=21,MIN=3;          // scene units per cm, charge height, table half-size (cm), closest approach (cm)
const sub=['₁','₂','₃'],GREY='#7a705e';
const qs=q=>(q>0?'+':q<0?'−':'')+Math.abs(q).toFixed(1).replace(/\.0$/,'')+' μC';
const nice=x=>{const e=10**Math.floor(Math.log10(x)),m=x/e;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*e};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const b=ink(new THREE.BoxGeometry(2*XB*S+1.2,.08,2*YB*S+1.2),{mat:fill(0xefe8d8),shadow:false});b.position.y=.04;root.add(b)}  // top at y = .08, clear of the paper sheet
  // charges on little stands
  const balls=[],stands=[];
  for(let i=1;i<=3;i++){const b=chargeBall(P['q'+i],{text:`q${sub[i-1]} = ${qs(P['q'+i])}`,labelSize:.36});root.add(b);balls.push(b);
    const s=new THREE.Group();s.add(rod(V(0,.08,0),V(0,H-.3,0),.035,fill(0x9a917f)));const base=ink(new THREE.CylinderGeometry(.22,.22,.05,18),{mat:fill(0x8a8070)});base.position.y=.105;s.add(base);root.add(s);stands.push(s)}
  // force arrows
  const fA=[arrow(COL.ok,{radius:.055,head:.3,text:'F'}),arrow(COL.ok,{radius:.055,head:.3,text:'F'})];   // on q1, q2 (two-charge view)
  const f13=arrow(COL.acc2,{radius:.04,head:.26,text:'F₁₃'}),f23=arrow(COL.acc,{radius:.04,head:.26,text:'F₂₃'}),fn=arrow(COL.ok,{radius:.065,head:.34,text:'F net'});
  for(const a of[...fA,f13,f23,fn]){root.add(a,a.label)}
  const par=[line(COL.ink,{dashed:true,opacity:.6}),line(COL.ink,{dashed:true,opacity:.6})];root.add(...par);
  // distance lines
  const dl=[[1,2],[1,3],[2,3]].map(([i,j])=>{const l=line(0x7a705e,{dashed:true,opacity:.8}),t=label('',{size:.3,color:GREY});root.add(l,t);return{i,j,l,t}});
  // scale bar
  const sbar=arrow(COL.ok,{radius:.04,head:.22}),sT=label('',{size:.3,color:'#2e9b5b'});root.add(sbar,sT);
  const info=label('',{size:.36});info.position.set(0,3.4,-YB*S-.4);root.add(info);
  let sc=1,lastKey='';
  const wp=i=>V(P['x'+i]*S,H,-P['y'+i]*S);
  const toV=f=>V(f[0],0,-f[1]);
  function forcesShown(){if(P.n===3)return[M.pair(P,1,3),M.pair(P,2,3),M.net(P,3)].map(M.mag);const f=M.mag(M.pair(P,1,2));return[f]}
  function rescale(force){const fs=forcesShown(),mx=Math.max(...fs);if(!(mx>0))return;const len=mx*sc;if(force||len>6.5||len<.03){sc=2.6/mx;
      const fb=nice(1.4/sc);sbar.set(V(-XB*S+.2,.3,YB*S+.25),V(fb*sc,0,0));sT.setText(`scale: ${fb<1?fb:fb} N`);sT.position.set(-XB*S+.2+fb*sc/2,.75,YB*S+.25)}}
  function place(){const n=P.n;
    for(let i=1;i<=3;i++){const b=balls[i-1],on=i<=n;b.visible=stands[i-1].visible=on;if(!on){b.tag.visible=false;continue}
      b.position.copy(wp(i));stands[i-1].position.set(b.position.x,0,b.position.z);b.setQ(P['q'+i],`q${sub[i-1]} = ${qs(P['q'+i])}`)}
    // forces
    const two=n===2;for(const a of fA){a.visible=two;a.label.visible=two}
    if(two){const f=M.pair(P,1,2),F=M.mag(f),t=`F = ${M.fmt(F)} N`;fA[1].set(wp(2),toV(f).multiplyScalar(sc));fA[0].set(wp(1),toV(f).multiplyScalar(-sc));fA[0].label.setText(t);fA[1].label.setText(t)}
    for(const a of[f13,f23,fn]){a.visible=!two;a.label.visible=!two}par.forEach(p=>p.visible=!two&&P.parallel);
    if(!two){const a=M.pair(P,1,3),b=M.pair(P,2,3),c=M.net(P,3),o=wp(3);f13.set(o,toV(a).multiplyScalar(sc));f23.set(o,toV(b).multiplyScalar(sc));fn.set(o,toV(c).multiplyScalar(sc));
      fn.label.setText(`F net = ${M.fmt(M.mag(c))} N`);f13.label.setText(`F₁₃ = ${M.fmt(M.mag(a))} N`);f23.label.setText(`F₂₃ = ${M.fmt(M.mag(b))} N`);
      const A=o.clone().add(toV(a).multiplyScalar(sc)),B=o.clone().add(toV(b).multiplyScalar(sc)),Cn=o.clone().add(toV(c).multiplyScalar(sc));par[0].setPts([A,Cn]);par[1].setPts([B,Cn])}
    // distances
    for(const d of dl){const on=P.lines&&d.i<=n&&d.j<=n;d.l.visible=d.t.visible=on;if(!on)continue;const a=wp(d.i),b=wp(d.j);a.y=b.y=.12;d.l.setPts([a,b]);
      d.t.setText(`r${sub[d.i-1]}${sub[d.j-1]} = ${M.dist(P,d.i,d.j).toFixed(1)} cm`);d.t.position.copy(a).lerp(b,.5).add(V(0,.32,0))}
    info.setText(two?(P.q1*P.q2>0?'like charges: they repel':P.q1*P.q2<0?'unlike charges: they attract':'one charge is zero: no force'):(M.mag(M.net(P,3))<1e-3?'net force on q₃ ≈ 0':'forces on q₃ add as vectors'))}
  function syncR(){P.r12=Math.round(M.dist(P,1,2))}
  const clampXY=(x,y)=>[Math.max(-XB,Math.min(XB,x)),Math.max(-YB,Math.min(YB,y))];
  function setR(r){let ux=P.x2-P.x1,uy=P.y2-P.y1,d=Math.hypot(ux,uy);if(d<1e-6){ux=1;uy=0;d=1}ux/=d;uy/=d;
    let mx=(P.x1+P.x2)/2,my=(P.y1+P.y2)/2;const hx=Math.abs(ux)*r/2,hy=Math.abs(uy)*r/2;mx=Math.max(-XB+hx,Math.min(XB-hx,mx));my=Math.max(-YB+hy,Math.min(YB-hy,my));
    P.x1=mx-ux*r/2;P.y1=my-uy*r/2;P.x2=mx+ux*r/2;P.y2=my+uy*r/2}
  let stepSet={};
  function reset(){Object.assign(P,{x1:-10,y1:0,x2:10,y2:0,x3:0,y3:-14},Object.fromEntries(Object.entries(stepSet).filter(([k])=>/^[xy]\d$/.test(k))));syncR();rescale(true);place();lab.ui?.sync?.()}
  // dragging
  let syncT=0;
  drag(lab,balls.map((b,k)=>({obj:b,i:k+1})),{plane:new THREE.Plane(V(0,1,0),-H),
    onMove(it,pt){const i=it.i;let [x,y]=clampXY(Math.round(pt.x/S*2)/2,Math.round(-pt.z/S*2)/2);
      for(let j=1;j<=P.n;j++){if(j===i)continue;if(Math.hypot(x-P['x'+j],y-P['y'+j])<MIN)return}
      P['x'+i]=x;P['y'+i]=y;syncR();rescale(false);place();const now=performance.now();if(now-syncT>120){syncT=now;lab.ui?.sync?.()}},
    onEnd(){lab.ui?.sync?.()}});
  syncR();rescale(true);place();
  const shot=(pos,target,fov,pp,pf=58)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{top:shot([0,11.5,9.2],[0,.4,.5],42,[0,18.5,10.5]),side:shot([8,5.5,11],[0,.8,0],40,[11,8,17])},
    onStep(s){stepSet=s.set||{};syncR();rescale(true);place()},
    onParam(k){if(k==='r12')setR(P.r12);else if(k!=='K'&&k!=='lines'&&k!=='parallel'&&!/^q\d$/.test(k))return;
      rescale(false);place()},
    action(id){if(id==='n'){P.n=P.n===3?2:3;rescale(true);place()}else if(id==='flip'){P.q2=-P.q2;place()}else if(id==='reset')reset()},
    update(){}}}

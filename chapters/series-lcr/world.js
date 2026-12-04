// World. Left: the phasor diagram (rms values), current I along +x; VR along I, VL up, VC down, and the supply V as their sum
// at angle −φ to I (φ as NCERT defines it). Arrows are scaled so the longest is 2.6 units. When running, the whole diagram turns
// (slowed to 0.3 turns per second, labelled) and the graph shows v and i against real time. Right: Irms against f from 0 to the
// larger of 2.5 f0 and 1.3 f, with a dot at the present f and a dashed line at f0.
import * as THREE from 'three';
import {label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const O=V(-3.3,0),dia=new THREE.Group();dia.position.copy(O);root.add(dia);
  const aI=arrow(COL.acc,{radius:.035,head:.2,text:'I'}),aR=arrow(COL.ok,{radius:.045,head:.22,text:'VR'}),aL=arrow(COL.acc2,{radius:.045,head:.22,text:'VL'}),aC=arrow(COL.blue,{radius:.045,head:.22,text:'VC'}),aV=arrow(COL.red,{radius:.055,head:.26,text:'V'});
  for(const a of[aI,aR,aL,aC,aV])dia.add(a,a.label);
  const dash=line(0x5b544a,{dashed:true,opacity:.6});dia.add(dash);
  const phL=label('',{size:.24,color:'#5b544a'});phL.position.set(-3.3,-3,0);root.add(phL);
  const sL=label('',{size:.2,color:'#8a8170'});sL.position.set(-3.3,-3.45,0);root.add(sL);
  // resonance curve
  const X0=.6,XW=4.4,Y0=-1.8,YH=4;const cax=line(0x5b544a,{opacity:.6}),cay=line(0x5b544a,{opacity:.6});cax.setPts([V(X0,Y0),V(X0+XW+.2,Y0)]);cay.setPts([V(X0,Y0),V(X0,Y0+YH+.2)]);root.add(cax,cay);
  const curve=line(COL.acc),f0line=line(COL.acc,{dashed:true,opacity:.5});root.add(curve,f0line);
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8),new THREE.MeshBasicMaterial({color:COL.red}));root.add(dot);
  const xl=label('f',{size:.24,color:'#5b544a'});xl.position.set(X0+XW+.4,Y0,0);const yl=label('Irms',{size:.24,color:'#5b544a'});yl.position.set(X0,Y0+YH+.45,0);root.add(xl,yl);
  const f0L=label('',{size:.22,color:'#7b4dff'}),fmL=label('',{size:.2,color:'#5b544a'}),ImL=label('',{size:.22,color:'#c8433a'});root.add(f0L,fmL,ImL);
  function curveDraw(){const F0=M.f0(P),fmax=Math.max(F0?2.5*F0:0,1.3*P.f,10);let Imax=0;const pts=[];
    for(let k=1;k<=200;k++){const f=fmax*k/200;Imax=Math.max(Imax,M.Iat(P,f))}Imax=Math.max(Imax,M.I(P));
    for(let k=1;k<=200;k++){const f=fmax*k/200;pts.push(V(X0+XW*f/fmax,Y0+YH*M.Iat(P,f)/Imax))}curve.setPts(pts);
    if(F0){f0line.visible=f0L.visible=true;const x=X0+XW*F0/fmax;f0line.setPts([V(x,Y0),V(x,Y0+YH)]);f0L.setText(`f0 = ${M.fmt(F0)} Hz`);f0L.position.set(x,Y0-.35,0)}else{f0line.visible=f0L.visible=false}
    fmL.setText(`${M.fmt(fmax)} Hz`);fmL.position.set(X0+XW,Y0-.35,0);const y=Y0+YH*M.I(P)/Imax;dot.position.set(X0+XW*P.f/fmax,y,0);ImL.setText(`${M.fmt(M.I(P))} A`);ImL.position.set(dot.position.x+.5,y+.3,0)}
  function diagram(){const vr=M.VR(P),vl=M.VL(P),vc=M.VC(P),s=2.6/Math.max(vr,vl,vc,P.Vrms,1e-9),x=vr*s,yl=vl*s,yc=vc*s;
    aI.set(V(0,0),V(1.2,0));aR.set(V(0,0),V(x,0));aL.visible=aL.label.visible=P.L>0&&yl>.02;if(aL.visible)aL.set(V(0,0),V(0,yl));aC.set(V(0,0),V(0,-yc));
    aV.set(V(0,0),V(x,yl-yc));dash.setPts([V(x,0),V(x,yl-yc)]);
    phL.setText(`φ = ${M.fmt(M.phi(P)*180/Math.PI)}°   Z = ${M.fmt(M.Z(P))} Ω   P = ${M.fmt(M.P(P))} W`)}
  let t=0,run=false,gT=0;const slow=()=>P.f/.3;
  function setGraph(){const vm=Math.SQRT2*P.Vrms,im=Math.SQRT2*M.I(P);lab.graph.set([{key:'v',label:'v',unit:'V',color:'red',range:vm*1.15},{key:'i',label:'i',unit:'A',color:'acc',range:im*1.15}],{title:'Supply voltage and current',window:2/P.f,xlabel:'t (s)'})}
  function place(){dia.rotation.z=run||t>0?M.w(P)*t:0;sL.setText(run||t>0?`turning ${M.fmt(slow())}× slower than ${M.fmt(P.f)} Hz`:'');lab.state={t}}
  function all(){diagram();curveDraw();place()}
  function reset(){run=false;t=0;lab.setPlaying(false);setGraph();lab.graph.clear()}
  function go(){if(!run){run=true;if(t===0){setGraph();lab.graph.clear();lab.graph.show(true)}lab.setPlaying(true)}else{run=false;lab.setPlaying(false)}}
  reset();all();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,.2,10.5],[-.2,-.3,0],46,[-.2,.3,17])},
    onStep(){reset();lab.graph.show(false);all()},
    onParam(){reset();all()},
    action(id){if(id==='go')go();else if(id==='tune'&&P.L>0){P.f=+M.f0(P).toFixed(1);reset();all()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(run&&lab.playing){t+=Math.min(dt,.05)/slow();if(lab.graph.on)lab.graph.push(t,{v:M.v(P,t),i:M.i(P,t)})}
      place();gT+=dt;if(gT>.2&&run){gT=0;lab.ui?.sync?.()}}}}

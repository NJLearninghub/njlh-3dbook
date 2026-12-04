// World. Left: a phasor circle; the orange arrow (voltage, length Vm) and the purple arrow (current, drawn to its own scale) turn
// anticlockwise at ω. Right: the waves, made by carrying each arrow's height along a time axis (1.5 cycles shown). The turning is
// The wave's left edge is now and older values lie to the right (labelled). Slowed to 0.3 turns per second whatever the real frequency (labelled); the graph shows v, i and p = vi against real time.
import * as THREE from 'three';
import {label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const O=V(-3.2,0),RV=2,RI=1.4,X0=-.6,XW=5.4,CYC=1.5;
  const circ=line(0x9a917f,{opacity:.5});circ.setPts([...Array(65)].map((_,k)=>{const a=k/64*2*Math.PI;return V(O.x+RV*Math.cos(a),O.y+RV*Math.sin(a))}));root.add(circ);
  const ax=line(0x5b544a,{opacity:.6});ax.setPts([V(O.x-RV-.2,0),V(X0+XW+.2,0)]);root.add(ax);const ay=line(0x5b544a,{opacity:.6});ay.setPts([V(X0,-RV-.3),V(X0,RV+.3)]);root.add(ay);
  const tl=label('earlier →',{size:.24,color:'#5b544a'});tl.position.set(X0+XW-.6,-RV-.35,0);const nl=label('now',{size:.24,color:'#5b544a'});nl.position.set(X0,RV+.55,0);root.add(tl,nl);
  const aV=arrow(COL.acc2,{radius:.05,head:.26,text:'V'}),aI=arrow(COL.acc,{radius:.045,head:.24,text:'I'});root.add(aV,aV.label,aI,aI.label);
  const wV=line(COL.acc2),wI=line(COL.acc),pV=line(COL.acc2,{dashed:true,opacity:.6}),pI=line(COL.acc,{dashed:true,opacity:.6});root.add(wV,wI,pV,pI);
  const icon=new THREE.Group();icon.position.set(1.9,2.9,0);root.add(icon);let ikey='';
  function buildIcon(){if(ikey===P.el)return;ikey=P.el;icon.clear();const l=line(0x2f2b26),pts=[V(-1.2,0)];
    if(P.el==='R'){for(let k=0;k<=8;k++)pts.push(V(-.6+k*.15,k===0||k===8?0:(k%2?.18:-.18)));pts.push(V(1.2,0));l.setPts(pts);icon.add(l)}
    else if(P.el==='L'){for(let k=0;k<=160;k++){const u=k/160;pts.push(V(-.6+1.2*u+.12*Math.sin(u*10*Math.PI+Math.PI/2)*0,.2*Math.sin(u*8*Math.PI)))}pts.push(V(1.2,0));l.setPts(pts);icon.add(l)}
    else{l.setPts([V(-1.2,0),V(-.12,0)]);const l2=line(0x2f2b26);l2.setPts([V(.12,0),V(1.2,0)]);const a=line(0x2f2b26),b=line(0x2f2b26);a.setPts([V(-.12,-.35),V(-.12,.35)]);b.setPts([V(.12,-.35),V(.12,.35)]);icon.add(l,l2,a,b)}
    const n=label({R:'resistor',L:'inductor',C:'capacitor'}[P.el],{size:.24,color:'#5b544a'});n.position.set(0,-.5,0);icon.add(n)}
  const L1=label('',{size:.28,color:'#e0662a'}),L2=label('',{size:.28,color:'#7b4dff'}),L3=label('',{size:.22,color:'#8a8170'});L1.position.set(-3.2,-2.6,0);L2.position.set(-3.2,-3.05,0);L3.position.set(2.2,-2.6,0);root.add(L1,L2,L3);
  let t=0,run=false,gT=0,th=0;const SHOW=.3;const slow=()=>P.f/SHOW;
  function setGraph(){lab.graph.set([{key:'v',label:'v',unit:'V',color:'acc2',range:M.Vm(P)*1.15},{key:'i',label:'i',unit:'A',color:'acc',range:M.I0(P)*1.15},{key:'p',label:'p = vi',unit:'W',color:'ok',range:M.Vm(P)*M.I0(P)*1.15}],{title:'Voltage, current and power',window:2/P.f,xlabel:'t (s)'})}
  function place(){buildIcon();th=M.w(P)*t;const ph=M.phi(P);
    const tv=V(O.x+RV*Math.cos(th),O.y+RV*Math.sin(th)),ti=V(O.x+RI*Math.cos(th+ph),O.y+RI*Math.sin(th+ph));
    aV.set(O,tv.clone().sub(O));aI.set(O,ti.clone().sub(O));
    const ptsV=[],ptsI=[];for(let k=0;k<=120;k++){const u=k/120,a=th-u*CYC*2*Math.PI;ptsV.push(V(X0+u*XW,RV*Math.sin(a)));ptsI.push(V(X0+u*XW,RI*Math.sin(a+ph)))}
    wV.setPts(ptsV);wI.setPts(ptsI);pV.setPts([tv,V(X0,tv.y)]);pI.setPts([ti,V(X0,ti.y)]);
    L1.setText(`v = ${M.fmt(M.v(P,t))} V  (Vm = ${M.fmt(M.Vm(P))} V)`);L2.setText(`i = ${M.fmt(M.i(P,t))} A  (Im = ${M.fmt(M.I0(P))} A)`);L3.setText(`shown ${M.fmt(slow())}× slower than ${P.f} Hz`);lab.state={t}}
  function reset(){run=false;t=0;lab.setPlaying(false);setGraph();lab.graph.clear()}
  function go(){if(!run){run=true;if(t===0){setGraph();lab.graph.clear();lab.graph.show(true)}lab.setPlaying(true)}else{run=false;lab.setPlaying(false)}}
  reset();place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,.3,10.5],[-.3,0,0],46,[-.3,.6,17])},
    onStep(){reset();lab.graph.show(false);place()},
    onParam(){reset();place()},
    action(id){if(id==='go')go();else if(id==='el'){P.el=M.ELS[(M.ELS.indexOf(P.el)+1)%3];reset();lab.graph.show(false);place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(run&&lab.playing){t+=Math.min(dt,.05)/slow();if(lab.graph.on)lab.graph.push(t,{v:M.v(P,t),i:M.i(P,t),p:M.v(P,t)*M.i(P,t)})}
      place();gT+=dt;if(gT>.15&&run){gT=0;lab.ui?.sync?.()}}}}

// World. Two pole pieces (N left, S right) make a uniform field along +x. A square coil turns about the vertical (y) axis; θ = ωt is the
// angle between its normal and B, starting with the coil facing the field. Below it, two slip rings turn with the axle and two fixed
// brushes lead to a resistor and a centre-zero meter. The coil's side is drawn from √A (not to scale). Above 0.5 rev/s the turning is
// shown slowed (labelled); the graph uses real time. ε and NΦ come from model.js.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const red=fill(COL.red,.15),blue=fill(COL.blue,.15),cu=fill(0xb87333,.12),steel=fill(0x9a917f),brass=fill(0xc9a227,.12);
  const tube=(pts,r,mat,closed=false)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed,'catmullrom',0),Math.max(8,pts.length*4),r,6,closed),mat);
  // poles and field
  for(const [x,mat,t] of[[-3.6,red,'N'],[3.6,blue,'S']]){const b=ink(new THREE.BoxGeometry(1,2.8,2.4),{mat});b.position.set(x,.4,0);root.add(b);const l=label(t,{size:.42,color:'#ffffff',bg:'rgba(0,0,0,0)'});l.position.set(x,.4,1.25);root.add(l)}
  for(const y of[-.6,.4,1.4])for(const z of[-.8,.8]){const l=line(COL.blue,{opacity:.35});l.setPts([V(-3.1,y,z),V(3.1,y,z)]);root.add(l);const k=coneMarkers(COL.blue,3,{r:.05,h:.15});k.place([[[V(-3.1,y,z),V(3.1,y,z)],1]],2);root.add(k)}
  const bl=label('B',{size:.34,color:'#2b7de9'});bl.position.set(2.6,2.2,0);root.add(bl);
  // turning parts
  const spin=new THREE.Group();root.add(spin);const coilG=new THREE.Group();spin.add(coilG);let loop=[],ckey='';
  const cones=coneMarkers(COL.acc2,12,{r:.08,h:.24});spin.add(cones);
  const nA=arrow(0x7a705e,{radius:.03,head:.2,text:'n'});spin.add(nA,nA.label);
  const axle=ink(new THREE.CylinderGeometry(.05,.05,2.2,10),{mat:steel});axle.position.y=-1.6;spin.add(axle);
  const ringY=[-2.1,-2.55];for(const y of ringY){const r=ink(new THREE.TorusGeometry(.26,.06,8,24),{mat:brass});r.rotation.x=Math.PI/2;r.position.y=y;spin.add(r)}
  function buildCoil(){const s=Math.max(1.1,Math.min(3,Math.sqrt(P.A)*7)),k=s.toFixed(2)+'|'+P.N;if(k===ckey)return;ckey=k;coilG.clear();const h=s/2,y0=.4;
    loop=[V(0,y0-h,h),V(0,y0-h,-h),V(0,y0+h,-h),V(0,y0+h,h),V(0,y0-h,h)];const r=P.N>50?.07:P.N>5?.05:.035;
    for(let i=0;i<4;i++)coilG.add(tube([loop[i],loop[i+1]],r,cu));
    const lead=line(0x8d6e4a);lead.setPts([V(0,y0-h,h*.2),V(0,ringY[0],.26)]);const lead2=line(0x8d6e4a);lead2.setPts([V(0,y0-h,-h*.2),V(0,ringY[1],-.26)]);coilG.add(lead,lead2);
    const nl=label(`${P.N} turn${P.N>1?'s':''}`,{size:.22,color:'#5b544a'});nl.position.set(0,y0+h+.3,0);coilG.add(nl);nA.set(V(0,y0,0),V(1.4,0,0))}
  // brushes, resistor, meter (fixed)
  for(const y of ringY){const b=ink(new THREE.BoxGeometry(.3,.12,.16),{mat:steel});b.position.set(.45,y,0);root.add(b)}
  const wire=line(0x5b544a,{opacity:.7});wire.setPts([V(.6,ringY[0],0),V(2.4,ringY[0],0),V(2.4,-2.0,0)]);root.add(wire);
  const wire2=line(0x5b544a,{opacity:.7});wire2.setPts([V(.6,ringY[1],0),V(2.4,ringY[1],0),V(2.4,-3.1,0),V(3.2,-3.1,0)]);root.add(wire2);
  const res=ink(new THREE.BoxGeometry(.25,.5,.25),{mat:fill(0xe9e2d2)});res.position.set(2.4,-1.75,0);root.add(res);const rl=label('R',{size:.24,color:'#5b544a'});rl.position.set(2.05,-1.75,0);root.add(rl);
  const meter=new THREE.Group();meter.position.set(3.9,-3.3,0);meter.scale.setScalar(.6);root.add(meter);
  {const box=ink(new THREE.BoxGeometry(2.6,1.5,.3),{mat:fill(0xf3eee2)});box.position.y=.45;meter.add(box);
    const sc=[];for(let i=0;i<=40;i++){const a=(-60+3*i)*Math.PI/180;sc.push(V(1.05*Math.sin(a),1.05*Math.cos(a)-.2,.17))}const s=line(0x2f2b26);s.setPts(sc);meter.add(s);
    for(const [t,d] of[['0',0],['+',50],['−',-50]]){const a=d*Math.PI/180,l=label(t,{size:.22,color:'#5b544a'});l.position.set(1.25*Math.sin(a),1.2*Math.cos(a)-.2,.2);meter.add(l)}}
  const needle=line(COL.red);meter.add(needle);const mL=label('',{size:.26,color:'#5b544a'});mL.position.set(0,-.62,.2);meter.add(mL);
  const setNeedle=f=>{const a=Math.max(-1,Math.min(1,f))*60*Math.PI/180;needle.setPts([V(0,-.2,.18),V(Math.sin(a),Math.cos(a)-.2,.18)])};
  const tL=label('',{size:.28}),eL=label('',{size:.28,color:'#e0662a'}),sL=label('',{size:.22,color:'#8a8170'});tL.position.set(-3.2,-2.4,0);eL.position.set(-3.2,-2.85,0);sL.position.set(-3.2,-3.3,0);root.add(tL,eL,sL);
  // time
  let t=0,run=false,gT=0;const slow=()=>Math.max(1,P.f/.5);
  function setGraph(){const e0=M.peak(P),L0=P.N*P.B/1000*P.A,ue=e0<1?['mV',1e3]:['V',1];
    lab.graph.set([{key:'L',label:'NΦ',unit:'mWb',color:'blue',range:L0*1000*1.15||1},{key:'e',label:'ε',unit:ue[0],color:'acc2',range:e0*ue[1]*1.15||1}],{title:'Flux linkage and emf',window:2/P.f,xlabel:'t (s)'});return ue[1]}
  let ef=1;
  function place(){buildCoil();const th=M.w(P)*t;spin.rotation.y=th;const e=M.emf(P,t),e0=M.peak(P)||1e-12,f=e/e0,big=Math.abs(f)>.05;
    cones.visible=big;if(big)cones.place(loop.slice(0,4).map((p,i)=>[[p,loop[i+1]],Math.sign(e)]),.6);
    setNeedle(f*.9);mL.setText(`± ${M.fmt(M.Ipeak(P)*1000)} mA`);
    const deg=((th*180/Math.PI)%360+360)%360;tL.setText(`θ = ${Math.round(deg)}°,  NΦ = ${M.fmt(M.link(P,t)*1000)} mWb`);eL.setText(`ε = ${M.fmt(e)} V   (ε0 = ${M.fmt(e0)} V)`);
    const k=slow();sL.setText(k>1.01?`shown ${M.fmt(k)}× slower than real`:'');lab.state={t}}
  function go(){if(!run){run=true;if(t===0){ef=setGraph();lab.graph.clear();lab.graph.show(true);lab.graph.push(0,{L:M.link(P,0)*1000,e:0})}lab.setPlaying(true)}else{run=false;lab.setPlaying(false)}}
  function reset(){run=false;t=0;lab.setPlaying(false);ef=setGraph();lab.graph.clear()}
  reset();place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{coil:shot([3.5,3.2,10],[0,-.4,0],46,[5,5,16]),rings:shot([3,0,7],[1.6,-2.2,0],44,[4,0,11])},
    onStep(){reset();lab.graph.show(false);place()},
    onParam(){reset();place()},
    action(id){if(id==='go')go();
      else if(id==='quarter'){if(t===0){ef=setGraph();lab.graph.clear();lab.graph.show(true);lab.graph.push(0,{L:M.link(P,0)*1000,e:0})}
        const T=1/P.f,n=Math.floor(t/(T/4)+1e-6)+1,t1=n*T/4,steps=24;for(let i=1;i<=steps;i++){const s=t+(t1-t)*i/steps;lab.graph.push(s,{L:M.link(P,s)*1000,e:M.emf(P,s)*ef})}t=t1;place()}
      lab.ui?.sync?.()},
    play(){go()},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(run&&lab.playing){t+=Math.min(dt,.05)/slow();if(lab.graph.on)lab.graph.push(t,{L:M.link(P,t)*1000,e:M.emf(P,t)*ef})}
      place();gT+=dt;if(gT>.15&&run){gT=0;lab.ui?.sync?.()}}}}

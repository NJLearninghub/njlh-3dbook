// World: a uniform field B along +x (blue lines). The particle moves on the exact circle or helix from model.js, drawn to a scale
// chosen at the start of each step (the circle starts about 1.8 units across), and its turning speed is scaled the same way from T,
// so a faster particle at the same B draws a bigger circle in the same time. Red arrow: the force q v × B; green: the velocity.
import * as THREE from 'three';
import {fill,label,line,trail,arrow,COL} from '../../engine/sketch.js';
import {chargeBall,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const XL=6.3,RV=1.8,WV=2*Math.PI/2.6;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const fl=new THREE.Group();root.add(fl);const lines=[];
  for(const y of[-2.4,-.8,.8,2.4])for(const z of[-2.4,-.8,.8,2.4]){const l=line(COL.blue,{opacity:.28});l.setPts([V(-XL-.4,y,z),V(XL+.4,y,z)]);fl.add(l);lines.push([[V(-XL,y,z),V(XL,y,z)],1])}
  const cones=coneMarkers(COL.blue,80,{r:.06,h:.18});cones.place(lines,3.2);cones.material.transparent=true;cones.material.opacity=.5;fl.add(cones);
  const bA=arrow(COL.blue,{radius:.05,head:.32,text:'B'});bA.set(V(-XL,3.3,0),V(2,0,0));root.add(bA,bA.label);
  const ball=chargeBall(-1,{r:.17,labelSize:.3,lift:.38});root.add(ball);
  const tr=trail(0x7b4dff,1400);root.add(tr);
  const vA=arrow(COL.ok,{radius:.035,head:.24,text:'v'}),fA=arrow(COL.red,{radius:.035,head:.24,text:'F'});root.add(vA,vA.label,fA,fA.label);
  const rad=line(0x6b6459,{dashed:true,opacity:.7});root.add(rad);const axis=line(0x6b6459,{dashed:true,opacity:.35});root.add(axis);
  const info=label('',{size:.32});info.position.set(0,4.1,0);root.add(info);const info2=label('',{size:.26,color:'#a35f00'});info2.position.set(0,3.65,0);root.add(info2);
  let note='',k=1,w=WV,x=0,phi=0,dirty=true,tT=1;
  const pos=new THREE.Vector3(),vel=new THREE.Vector3(),fv=new THREE.Vector3();
  /** fix the drawing scale and turning speed from the current values */
  function mark(){const m=M.motion(P);const r=m.r>0?m.r:Math.abs(m.pitch)/6||1;k=RV/r;w=WV}
  const Tref={T:1};
  function restart(){note='';mark();Tref.T=M.motion(P).T;const m=M.motion(P),s=m.sign;phi=s*Math.PI/2;x=m.vpar>1e-9?-XL+.4:m.vpar<-1e-9?XL-.4:0;tr.clear();show(0);dirty=true}
  /** visual quantities now */
  function vis(){const m=M.motion(P),om=Math.min(9,Math.max(.15,WV*Tref.T/m.T)),R=Math.min(9,k*m.r),pv=k*m.pitch*om/(2*Math.PI);return{m,om,R,pv}}
  function show(dt){const {m,om,R,pv}=vis(),s=m.sign;phi+=-s*om*dt;x+=pv*dt;
    if(x>XL||x<-XL){x=x>XL?-XL+.05:XL-.05;tr.clear()}
    pos.set(x,R*Math.cos(phi),R*Math.sin(phi));ball.position.copy(pos);
    // velocity direction and force direction (q v × B with B along +x)
    vel.set(m.vpar,m.vperp*(-s)*(-Math.sin(phi)),m.vperp*(-s)*Math.cos(phi));if(vel.lengthSq()>0)vel.normalize();
    vA.set(pos,vel.clone().multiplyScalar(1.3));fv.set(vel.x,vel.y,vel.z).cross(V(1,0,0)).multiplyScalar(s);
    const sn=Math.sin(P.th*Math.PI/180);fA.set(pos,fv.lengthSq()>1e-9?fv.normalize().multiplyScalar(1.2*Math.abs(sn)):V(0,0,0));
    rad.visible=R>.05;if(rad.visible)rad.setPts([V(x,0,0),pos.clone()]);axis.setPts([V(-XL,0,0),V(XL,0,0)]);
    if(P.trail)tr.push(pos)}
  function texts(){const m=M.motion(P),o=M.readouts(P);ball.setQ(m.sign,P.part==='e'?'e⁻':'p⁺');
    info.setText(m.r>0?`r = ${o.r} · T = ${o.T} · f = ${o.f}${Math.abs(m.pitch)>1e-12?' · pitch = '+o.pitch:''}`:'v along B: no force, a straight line');info2.visible=!!note;if(note)info2.setText(note);dirty=false}
  restart();texts();tr.visible=P.trail;
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([6.5,4.6,10.5],[0,0,0],50,[9,6,16]),end:shot([11.5,1.2,1.4],[0,0,0],46,[17,1.5,2])},
    onStep(){restart();texts();lab.setPlaying(true)},
    onParam(key){if(key==='trail'){tr.visible=P.trail;tr.clear();return}tr.clear();note='';dirty=true},
    action(id){if(id==='part'){const r0=M.motion(P);P.part=P.part==='e'?'p':'e';const r1=M.motion(P);restart();note=`Redrawn: r and T are now ${M.fmt(r1.T/r0.T)} times the ${P.part==='p'?'electron’s':'proton’s'}`}else if(id==='restart')restart();dirty=true;lab.ui?.sync?.()},
    play(){lab.setPlaying(!lab.playing)},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}if(lab.playing)show(Math.min(dt,.05))}}}

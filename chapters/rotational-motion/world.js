// World: five scenes for systems of particles and rotation. A dumbbell tossed while spinning (its centre of mass traces a
// parabola), a wrench on a stuck nut (τ = rF sin θ), a see-saw (principle of moments), a flywheel spun up by a cord
// (τ = Iα, ½Iω²) and a person on a turning stool pulling dumbbells in (L = Iω conserved). Every position comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,trail,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const ball=(r,color)=>ink(new THREE.SphereGeometry(r,22,16),{mat:fill(color,.3),hull:.02});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
const E={K:COL.acc2,W:COL.acc,heat:COL.red};
const dashedBox=(w,h,d)=>{const s=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.08,gapSize:.06}));s.computeLineDistances();return s};

/** Vertical energy bars (work, K, heat) with an optional dashed "your guess" outline. */
function makeBars(cols){const g=new THREE.Group(),base=line(COL.ink),items=[];g.add(base);const ttl=label('',{size:.5,color:'#7a705e'});g.add(ttl);
  cols.forEach(c=>{const b=box(.6,1,.3,c.color,.3,{shadow:false,thr:60}),n=label(c.name,{size:.46,color:'#'+c.color.toString(16).padStart(6,'0')}),v=label('',{size:.42});g.add(b,n,v);items.push({b,n,v})});
  const gE=dashedBox(.74,1,.36),gL=label('your guess',{size:.36,color:'#7a705e'});g.add(gE,gL);let C={x:0,y:0,z:0,H:3},K=1,Gs=null;const cx=i=>C.x+i*1.05;
  const putG=()=>{gE.visible=gL.visible=!!Gs;if(!Gs)return;const h=Math.min(C.H,Math.max(Gs.v*K,0)),a=Math.max(h,.03);gE.scale.y=a;gE.position.set(cx(Gs.i),C.y+a/2,C.z);gE.computeLineDistances();gL.position.set(cx(Gs.i),C.y+a+.8,C.z+.25)};putG();
  return{group:g,ghost(i,v){Gs=i==null?null:{i,v};putG()},
    place(x,y,z,H,title){C={x,y,z,H};base.setPts([V(x-.55,y,z+.16),V(cx(cols.length-1)+.55,y,z+.16)]);items.forEach((o,i)=>o.n.position.set(cx(i),y-.42,z+.2));ttl.setText(title);ttl.position.set((x+cx(cols.length-1))/2,y+H+.75,z)},
    set(vals,k,fmt){if(k!==K){K=k;putG()}items.forEach((o,i)=>{const h=Math.min(C.H,Math.max(vals[i]*k,0)),a=Math.max(h,.02);o.b.scale.y=a;o.b.position.set(cx(i),C.y+a/2,C.z);o.v.setText(fmt(vals[i]));o.v.position.set(cx(i),C.y+a+.35,C.z+.2)})},
    show(i,on){items[i].b.visible=items[i].n.visible=items[i].v.visible=on}}}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['toss','wrench','seesaw','wheel','stool'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const floor=(g,w=22,y=0,d=4)=>{const f=box(w,.06,d,0xe2dccd,0,{shadow:false});f.position.y=y;g.add(f)};

  // =============== 1. dumbbell tossed (2 units per metre) ===============
  const TS=2,TX0=-3.4;floor(L.toss);
  const dumb=new THREE.Group();L.toss.add(dumb);
  const b1=ball(.2,COL.acc),b2=ball(.2,COL.acc2),rod=line(COL.ink);dumb.add(b1,b2,rod);
  const cmDot=ink(new THREE.SphereGeometry(.11,16,12),{mat:fill(0xffc24a,.6),shadow:false});const cmL=label('CM',{size:.42});L.toss.add(cmDot,cmL);
  const bL1=label('',{size:.42,color:'#7b4dff'}),bL2=label('',{size:.42,color:'#e0662a'});L.toss.add(bL1,bL2);
  const cmTrail=trail(0xb8860b,800),b2Trail=trail(COL.acc2,800);L.toss.add(cmTrail,b2Trail);
  const gV=arrow(COL.blue,{text:'v_cm',radius:.03});add(L.toss,gV);
  // the student's guesses: where the CM is (ring on the rod) and its path (dashed curve)
  const gRing=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,8,28),new THREE.MeshBasicMaterial({color:COL.ink}));gRing.visible=false;dumb.add(gRing);
  const gRingL=label('your guess',{size:.36,color:'#7a705e'});gRingL.visible=false;dumb.add(gRingL);
  const gPath=line(COL.ink,{dashed:true}),gPathL=label('your guess',{size:.38,color:'#7a705e'});gPath.visible=gPathL.visible=false;L.toss.add(gPath,gPathL);
  const tw=(x,y)=>V(TX0+x*TS,y*TS,0);

  // =============== 2. wrench on a stuck nut (8 units per metre) ===============
  const WS=8,NUT=V(-2,2.6,0);
  {const plate=box(9,6,.2,0xe9dcc0,0,{shadow:false});plate.position.set(0,2.8,-.4);L.wrench.add(plate);const bolt=ink(new THREE.CylinderGeometry(.18,.18,.6,16),{mat:fill(0x8a8070)});bolt.rotation.x=Math.PI/2;bolt.position.copy(NUT);L.wrench.add(bolt)}
  const nut=ink(new THREE.CylinderGeometry(.42,.42,.3,6),{mat:fill(0x8a8070,.1)});nut.rotation.x=Math.PI/2;nut.position.copy(NUT).setZ(.1);L.wrench.add(nut);
  const wr=new THREE.Group();wr.position.copy(NUT).setZ(.2);L.wrench.add(wr);
  const handle=box(1,.22,.12,0x6b7a8a,.15,{hull:.015});wr.add(handle);const jaw=ink(new THREE.TorusGeometry(.5,.1,8,24,Math.PI*1.4),{mat:fill(0x6b7a8a,.15)});jaw.rotation.z=Math.PI*.8;wr.add(jaw);
  const wF=arrow(COL.acc2,{text:' ',radius:.05}),wP=line(COL.acc2,{dashed:true}),wArm=line(COL.ok,{dashed:true}),wArmL=label('r⊥',{size:.42,color:'#2e9b5b'}),wLine=line(0x9a917f,{dashed:true});
  const wTau=arrow(COL.acc,{text:' ',radius:.05});add(L.wrench,wF,wTau);L.wrench.add(wP,wArm,wArmL,wLine);
  const wAng=line(COL.ink),wAngL=label('',{size:.4});L.wrench.add(wAng,wAngL);const wRL=label('',{size:.42});L.wrench.add(wRL);
  const wHold=label('',{size:.45,color:'#7a705e'});wHold.position.set(-2,.6,.3);L.wrench.add(wHold);
  const gTau=line(COL.ink,{dashed:true}),gTauL=label('your guess',{size:.36,color:'#7a705e'});gTau.visible=gTauL.visible=false;L.wrench.add(gTau,gTauL);

  // =============== 3. see-saw (2 units per metre, plank 4 m) ===============
  const SS=2,PIV=V(0,1.2,0);floor(L.seesaw);
  {const g=new THREE.ConeGeometry(.6,1.2,3);const piv=ink(g,{mat:fill(0x8a8070)});piv.position.set(0,.6,0);L.seesaw.add(piv)}
  const plank=new THREE.Group();plank.position.copy(PIV);L.seesaw.add(plank);
  {const pb=box(8.4,.16,1,0xd9c7a3,0,{hull:.01});plank.add(pb);for(let d=-2;d<=2;d+=.5){if(!d)continue;const tk=box(.03,.02,1.02,COL.ink,0,{shadow:false,edges:false});tk.position.set(d*SS,.09,0);plank.add(tk);
    if(Number.isInteger(d)){const l=label(`${Math.abs(d)} m`,{size:.36,color:'#7a705e'});l.position.set(d*SS,-.4,.6);plank.add(l)}}}
  const sB1=box(1,1,1,COL.acc,.25,{hull:.02}),sB2=box(1,1,1,COL.acc2,.25,{hull:.02});plank.add(sB1,sB2);
  const sL1=label('',{size:.44,color:'#7b4dff'}),sL2=label('',{size:.44,color:'#e0662a'});L.seesaw.add(sL1,sL2);
  const sW1=arrow(COL.blue,{text:' ',radius:.04}),sW2=arrow(COL.blue,{text:' ',radius:.04});add(L.seesaw,sW1,sW2);
  const sNet=label('',{size:.55,color:'#7b4dff'});sNet.position.set(0,5.3,0);L.seesaw.add(sNet);
  const gBox=dashedBox(1.05,1.05,1.05),gBoxL=label('your guess',{size:.36,color:'#7a705e'});gBox.visible=gBoxL.visible=false;plank.add(gBox,gBoxL);

  // =============== 4. flywheel and cord (5 units per metre) ===============
  const FS=5,WC=V(-6,2.4,0);floor(L.wheel,24);
  {const stand=box(.3,2.4,.3,0x8a8070);stand.position.set(WC.x,1.2,-.5);L.wheel.add(stand);const axle=ink(new THREE.CylinderGeometry(.08,.08,1.2,12),{mat:fill(COL.ink)});axle.rotation.x=Math.PI/2;axle.position.copy(WC);L.wheel.add(axle)}
  const fw=new THREE.Group();fw.position.copy(WC);L.wheel.add(fw);
  const disc=ink(new THREE.CylinderGeometry(1,1,.3,40),{mat:fill(0xb9a37f,.15)});disc.rotation.x=Math.PI/2;
  const ring=ink(new THREE.TorusGeometry(.9,.12,12,48),{mat:fill(0xb9a37f,.15)});fw.add(disc,ring);
  const spokes=new THREE.Group();for(let i=0;i<3;i++){const s=box(1.8,.06,.05,0x6b5a45,0,{shadow:false,edges:false});s.rotation.z=i*Math.PI/3;spokes.add(s)}spokes.position.z=.2;fw.add(spokes);
  const mark=ink(new THREE.SphereGeometry(.09,12,10),{mat:fill(COL.red,.4),shadow:false});mark.position.set(0,.82,.22);fw.add(mark);
  const cord=line(COL.ink),hand=ink(new THREE.SphereGeometry(.2,14,10),{mat:fill(0xe8c39e)});L.wheel.add(cord,hand);
  const cF=arrow(COL.acc2,{text:' ',radius:.04}),cV=arrow(COL.blue,{text:'v = ωR',radius:.03});add(L.wheel,cF,cV);
  const wOm=label('',{size:.5,color:'#7b4dff'});wOm.position.set(WC.x,4.4,0);L.wheel.add(wOm);
  const fBars=makeBars([{name:'W pull',color:E.W},{name:'K rot',color:E.K},{name:'heat',color:E.heat}]);L.wheel.add(fBars.group);fBars.place(6.2,.4,-1,3,'energy (J)');

  // =============== 5. turning stool (2.5 units per metre) ===============
  const RS=2.5;floor(L.stool,16,0,8);
  {const post=ink(new THREE.CylinderGeometry(.12,.12,1.4,12),{mat:fill(0x8a8070)});post.position.y=.7;const base=ink(new THREE.CylinderGeometry(.9,.9,.12,24),{mat:fill(0x8a8070)});base.position.y=.06;L.stool.add(post,base)}
  const spin=new THREE.Group();L.stool.add(spin);
  {const seat=ink(new THREE.CylinderGeometry(.8,.8,.15,28),{mat:fill(0xd9c7a3)});seat.position.y=1.45;const body=ink(new THREE.CylinderGeometry(.45,.38,1.8,16),{mat:fill(COL.acc,.2)});body.position.y=2.45;
   const head=ink(new THREE.SphereGeometry(.34,16,12),{mat:fill(0xf3efe4)});head.position.y=3.7;const nose=ink(new THREE.ConeGeometry(.08,.2,8),{mat:fill(0xf3efe4)});nose.rotation.x=Math.PI/2;nose.position.set(0,3.7,.38);spin.add(seat,body,head,nose)}
  const arms=line(COL.ink),dbL=ball(.25,COL.acc2),dbR=ball(.25,COL.acc2);spin.add(arms,dbL,dbR);
  const lArrow=arrow(COL.acc,{text:' ',radius:.05});add(L.stool,lArrow);
  const stW=label('',{size:.5,color:'#7b4dff'});stW.position.set(3.2,4.2,0);L.stool.add(stW);
  const stTrail=trail(COL.acc2,1200);L.stool.add(stTrail);

  // =============== runner ===============
  let t=0,running=false,tEnd=2,ssPath=null,stPath=null,lastTrail=-1;const sys=()=>P.sys;
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();cmTrail.clear();b2Trail.clear();stTrail.clear();lastTrail=-1;
    if(s==='toss'){tEnd=M.flightT(P);const r1=.14+.08*Math.cbrt(P.m1),r2=.14+.08*Math.cbrt(P.m2);b1.scale.setScalar(r1/.2);b2.scale.setScalar(r2/.2);bL1.setText(`${P.m1} kg`);bL2.setText(`${P.m2} kg`)}
    else if(s==='wrench'){tEnd=2.5;handle.scale.x=P.r*WS-.5;handle.position.x=.5+(P.r*WS-.5)/2;wHold.setText(`the nut holds until τ > ${P.TS} N m`)}
    else if(s==='seesaw'){ssPath=M.seesawPath(P);tEnd=ssPath.at(-1).t;for(const[b,m,d,sg,l]of[[sB1,P.s1,P.d1,-1,sL1],[sB2,P.s2,P.d2,1,sL2]]){const k=.55+.2*Math.cbrt(m);b.scale.setScalar(k);b.position.set(sg*d*SS,.08+k/2,0);l.setText(`${m} kg at ${d} m`)}}
    else if(s==='wheel'){const r=M.wheel(P,lab.mode);tEnd=Math.max(r.T,.5)+.6;disc.visible=P.shape!=='ring';ring.visible=P.shape==='ring';fBars.show(2,lab.mode==='real')}
    else{stPath=M.stoolPath(P,lab.mode);tEnd=M.STOOL_T}
    setGraph();place()}
  function place(){const s=sys();
    if(s==='toss'){const q=M.toss(P,Math.min(t,tEnd));dumb.position.copy(tw(q.x,q.y));dumb.rotation.z=q.th-Math.PI/2;const d1=M.cmFrom1(P),d2=P.L-d1;
      b1.position.set(0,-d1*TS,0);b2.position.set(0,d2*TS,0);rod.setPts([V(0,-d1*TS,0),V(0,d2*TS,0)]);cmDot.position.copy(dumb.position).setZ(.25);cmL.position.copy(dumb.position).add(V(.5,-.3,.3));
      bL1.position.copy(tw(q.x1,q.y1)).add(V(0,-.5,.3));bL2.position.copy(tw(q.x2,q.y2)).add(V(0,.5,.3));gV.set(dumb.position.clone().setZ(.3),V(q.vx*.22,q.vy*.22,0));
      if(running&&t-lastTrail>.012){lastTrail=t;cmTrail.push(cmDot.position);b2Trail.push(tw(q.x2,q.y2).setZ(.05))}lab.state={t,...q};return}
    if(s==='wrench'){const r=M.wrench(P),turn=r.turns&&running?Math.min(t,2)*.6:0,wob=!r.turns&&running&&t<1?Math.sin(t*40)*.01*(1-t):0;wr.rotation.z=turn+wob;nut.rotation.y=turn+wob;
      const a=wr.rotation.z,u=V(Math.cos(a),Math.sin(a),0),tip=NUT.clone().setZ(.3).addScaledVector(u,P.r*WS),th=P.th*Math.PI/180,fd=V(Math.cos(a+th),Math.sin(a+th),0),k=2.2/200;
      wF.set(tip,fd.clone().multiplyScalar(P.F*k*2.2));wF.label.setText(`F = ${P.F} N`);
      wLine.setPts([tip.clone().addScaledVector(fd,-4),tip.clone().addScaledVector(fd,4)]);
      const foot=NUT.clone().setZ(.3);{const w=tip.clone().sub(foot),pr=fd.clone().multiplyScalar(w.dot(fd));foot.add(w.sub(pr))}wArm.setPts([NUT.clone().setZ(.3),foot]);wArmL.position.copy(NUT).add(foot).multiplyScalar(.5).add(V(-.3,0,.4));
      const pd=V(-Math.sin(a),Math.cos(a),0).multiplyScalar(r.perp*k*2.2);wP.setPts([tip,tip.clone().add(pd)]);
      const arc=[];for(let i=0;i<=16;i++){const b=a+th*i/16;arc.push(tip.clone().add(V(Math.cos(b)*.6,Math.sin(b)*.6,0)))}wAng.setPts(arc);wAngL.setText(`θ = ${P.th}°`);wAngL.position.copy(tip).add(V(Math.cos(a+th/2)*1,Math.sin(a+th/2)*1,.3));
      wRL.setText(`r = ${P.r} m`);wRL.position.copy(NUT).addScaledVector(u,P.r*WS/2).add(V(0,-.45,.4));
      wTau.set(NUT.clone().setZ(.4),V(0,0,Math.max(r.tau,.01)*.08));wTau.label.setText(`τ = ${f1(r.tau)} N m`);lab.state={t,...r};return}
    if(s==='seesaw'){const q=M.at(ssPath,t);plank.rotation.z=-q.ph;const g=3/(Math.max(P.s1,P.s2)*M.G);
      for(const[b,m,l,a]of[[sB1,P.s1,sL1,sW1],[sB2,P.s2,sL2,sW2]]){const w=b.getWorldPosition(V(0,0,0));l.position.copy(w).add(V(0,1.1,.6));a.set(w.clone().setZ(.6),V(0,-m*M.G*g,0));a.label.setText(`${f1(m*M.G)} N`)}
      const r=M.seesaw(P);sNet.setText(r.balanced?'balanced: moments equal':`net moment ${f1(Math.abs(r.net))} N m`);lab.state={t,...q};return}
    if(s==='wheel'){const q=M.wheelAt(P,t,lab.mode),R=P.R*FS;fw.rotation.z=-q.th;fw.scale.setScalar(R);const top=WC.clone().add(V(0,R,.2)),hx=WC.x+1+q.s*FS;
      cord.setPts([top,V(hx,top.y,.2)]);hand.position.set(hx+.2,top.y,.2);cF.set(V(hx+.4,top.y,.2),V(P.Fp*.04,0,0));cF.label.setText(`F = ${P.Fp} N`);cV.set(top.clone().add(V(0,.25,0)),V(Math.min(q.v*.6,3),0,0));
      wOm.setText(`ω = ${f2(q.w)} rad/s`);fBars.set([q.W,q.K,q.heat],3/Math.max(P.Fp*P.SC,1),v=>f1(v));lab.state=q;return}
    const q=M.at(stPath,t),r=q.r*RS;spin.rotation.y=q.ang;arms.setPts([V(-r,2.9,0),V(r,2.9,0)]);dbL.position.set(-r,2.9,0);dbR.position.set(r,2.9,0);
    lArrow.set(V(0,4.1,0),V(0,Math.max(q.L,.01)*.12,0));lArrow.label.setText(`L = ${f2(q.L)} kg m²/s`);stW.setText(`ω = ${f2(q.w)} rad/s`);
    if(running&&t-lastTrail>.02){lastTrail=t;stTrail.push(V(r*Math.cos(-q.ang),2.9,r*Math.sin(-q.ang)))}lab.state=q}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||s==='wrench'||s==='seesaw'){g.show(false);return}const win=Math.max(4,Math.ceil(tEnd));
    if(s==='toss')g.set([{key:'yc',label:'y CM',unit:'m',color:'ink',range:()=>2.4},{key:'y2',label:`y ${P.m2} kg`,unit:'m',color:'acc2',range:()=>2.4}],{title:'Heights',window:win,positive:true});
    else if(s==='wheel'){const wm=M.wheel(P,'ideal').wEnd*1.1;g.set([{key:'w',label:'ω',unit:'rad/s',color:'acc',range:()=>wm}],{title:'Angular velocity',window:win,positive:true})}
    else{const r=()=>M.stoolI(P,P.ro)*P.ws/M.stoolI(P,P.ri)*1.1;g.set([{key:'w',label:'ω',unit:'rad/s',color:'acc',range:r},{key:'I',label:'I',unit:'kg m²',color:'acc2',range:r}],{title:'ω rises as I falls',window:win,positive:true})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys(),q=lab.state;if(s==='toss')lab.graph.push(t,{yc:q.y,y2:q.y2});else if(s==='wheel')lab.graph.push(t,{w:q.w});else if(s==='stool')lab.graph.push(t,{w:q.w,I:q.I})}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  // ---- the student's own answer drawn on the figure (content: predict.ghost)
  function clearGhosts(){gRing.visible=gRingL.visible=gPath.visible=gPathL.visible=gTau.visible=gTauL.visible=gBox.visible=gBoxL.visible=false;fBars.ghost(null)}
  function ghost(g,v){if(g.kind==='cm'){const d=(v-M.cmFrom1(P))*TS;gRing.position.set(0,d,.05);gRingL.position.set(-.9,d,.3);gRing.visible=gRingL.visible=true}
    else if(g.kind==='path'){const a=P.al*Math.PI/180,T=M.flightT(P),pts=[];for(let i=0;i<=60;i++){const tt=T*i/60,x=P.u*Math.cos(a)*tt,yp=M.Y0+P.u*Math.sin(a)*tt-.5*M.G*tt*tt;
        const y=v==='line'?M.Y0+P.u*Math.sin(a)*tt*.55:v==='wiggle'?yp+.25*Math.sin(P.w0*tt*2):yp;pts.push(tw(x,y).setZ(-.05))}gPath.setPts(pts);gPathL.position.copy(pts[40]).add(V(0,.55,.2));gPath.visible=gPathL.visible=true}
    else if(g.kind==='tau'){gTau.setPts([NUT.clone().setZ(.4).add(V(.15,0,0)),NUT.clone().add(V(.15,0,.4+v*.08))]);gTauL.position.copy(NUT).add(V(.9,.3,.4+v*.08));gTau.visible=gTauL.visible=true}
    else if(g.kind==='d2'){gBox.position.set(v*SS,.08+sB2.scale.x/2,0);gBox.scale.setScalar(sB2.scale.x);gBoxL.position.set(v*SS,1.5,.6);gBox.visible=gBoxL.visible=true}
    else if(g.kind==='K')fBars.ghost(1,v)}
  layout();
  const inspect=[
    {obj:b1,title:()=>`Ball ${P.m1} kg`,read:l=>{const q=l.state||M.toss(P,0),d=M.cmFrom1(P);return[['distance from CM',`${f2(d)} m`],['height',`${f2(q.y1)} m`]]},note:()=>'It loops around the CM while the CM itself follows a parabola.'},
    {obj:b2,title:()=>`Ball ${P.m2} kg`,read:l=>{const q=l.state||M.toss(P,0),d=P.L-M.cmFrom1(P);return[['distance from CM',`${f2(d)} m`],['height',`${f2(q.y2)} m`]]}},
    {obj:cmDot,title:'Centre of mass',read:l=>{const q=l.state||M.toss(P,0);return[['x',`${f2(q.x)} m`],['height',`${f2(q.y)} m`],['vertical velocity',`${f2(q.vy)} m/s`],['acceleration','9.8 m/s² down']]},note:()=>'Only gravity acts, so the CM moves like one particle.'},
    {obj:nut,title:'Nut',read:()=>{const r=M.wrench(P);return[['torque applied',`${f1(r.tau)} N m`],['holding torque',`${P.TS} N m`],['turns?',r.turns?'yes':'no']]}},
    {obj:wr,title:'Wrench',read:()=>{const r=M.wrench(P);return[['length r',`${P.r} m`],['force F',`${P.F} N`],['angle θ',`${P.th}°`],['F sin θ',`${f1(r.perp)} N`],['τ = rF sin θ',`${f1(r.tau)} N m`]]}},
    {obj:sB1,title:()=>`Left block, ${P.s1} kg`,read:()=>{const r=M.seesaw(P);return[['distance from pivot',`${P.d1} m`],['weight',`${f1(P.s1*M.G)} N`],['moment (anticlockwise)',`${f1(r.t1)} N m`]]}},
    {obj:sB2,title:()=>`Right block, ${P.s2} kg`,read:()=>{const r=M.seesaw(P);return[['distance from pivot',`${P.d2} m`],['weight',`${f1(P.s2*M.G)} N`],['moment (clockwise)',`${f1(r.t2)} N m`]]}},
    {obj:fw,title:()=>P.shape==='ring'?'Flywheel (ring)':'Flywheel (disc)',read:l=>{const r=M.wheel(P,l.mode),q=l.state?.w!==undefined?l.state:M.wheelAt(P,0,l.mode);
      return[['I',`${f2(r.I)} kg m²`],['torque FR',`${f2(r.tau)} N m`],['α',`${f2(r.al)} rad/s²`],['ω',`${f2(q.w)} rad/s`],['turned θ',`${f1(q.th)} rad`],['K = ½Iω²',`${f1(q.K)} J`]]},
      note:()=>P.shape==='ring'?'All the mass is at the rim, so I is twice a disc’s.':'Mass spread from the axle out, so I = ½MR².'},
    {obj:spin,title:'Person on the stool',read:l=>{const q=l.state?.I!==undefined?l.state:M.at(M.stoolPath(P,l.mode),0);return[['dumbbells at',`${f2(q.r)} m`],['I',`${f2(q.I)} kg m²`],['ω',`${f2(q.w)} rad/s`],['L = Iω',`${f2(q.L)} kg m²/s`],['K = ½Iω²',`${f1(q.K)} J`]]},
      note:l=>l.mode==='real'?'Bearing friction is an external torque: L falls.':'No external torque about the axis, so L stays fixed.'}];
  return{layers:L,inspect,
    shots:{toss:{pos:[0,3.2,12],target:[0,2,0],fov:44,drift:.05,portrait:{pos:[0,3.2,17],target:[0,2.4,0],fov:62}},wrench:{pos:[.5,3,11],target:[.5,2.6,0],fov:42,drift:.04},
      seesaw:{pos:[0,4,13],target:[0,2,0],fov:42,drift:.05,portrait:{pos:[0,4,18],target:[0,2.4,0],fov:62}},
      wheel:{pos:[0,4,17],target:[0,2.4,0],fov:44,drift:.04,portrait:{pos:[0,4,24],target:[0,2.6,0],fov:64}},stool:{pos:[0,6,10],target:[0,2.6,0],fov:44,drift:.05}},
    onStep(){reset()},
    onPredict(s,pick){clearGhosts();const g=s.predict?.ghost;if(!g||typeof pick!=='number'||pick<0||g.vals[pick]==null)return;ghost(g,g.vals[pick])},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();else if(id==='shape'){P.shape=P.shape==='ring'?'disc':'ring';reset()}else if(L[id]){P.sys=id;clearGhosts();reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;t+=dt*(P.slow?.25:1);if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}place();sample()}}}

// World: five scenes for work, energy and power. A block pulled by a rope at an angle (with an F–x board), a spring stretched
// by hand and released, a bead sliding on a curved wire, a lift raised by a motor, and two trolleys colliding.
// Energy is shown as bars: K orange, U blue, heat red, work purple, total grey. Every position comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
const E={K:COL.acc2,U:COL.blue,heat:COL.red,W:COL.acc,tot:0x9a917f};

function makePlot(){const g=new THREE.Group(),panel=box(1,1,.06,0xfffdf6,0,{shadow:false});g.add(panel);
  const ax=line(COL.ink),ay=line(COL.ink),lx=label('',{size:.5}),ly=label('',{size:.5}),lxm=label('',{size:.42}),lym=label('',{size:.42}),ttl=label('',{size:.55,color:'#7b4dff'});g.add(ax,ay,lx,ly,lxm,lym,ttl);
  let R={px0:0,pw:1,py0:0,ph:1,z:0,y1:1},D={xMax:1,yMax:1};const X=x=>R.px0+Math.min(Math.max(x,0),D.xMax)/D.xMax*R.pw,Y=y=>R.py0+Math.min(Math.max(y,0),D.yMax*1.04)/D.yMax*R.ph;
  return{group:g,X,Y,
    frame(x0,x1,y0,y1,z){R={px0:x0+1.1,pw:x1-x0-1.7,py0:y0+.75,ph:y1-y0-1.5,z,y1};panel.scale.set(x1-x0,y1-y0,1);panel.position.set((x0+x1)/2,(y0+y1)/2,z)},
    axes(xMax,yMax,xl,yl,fx=v=>String(+(+v).toPrecision(3))){D={xMax,yMax};const z=R.z+.05;ax.setPts([V(R.px0,R.py0,z),V(R.px0+R.pw+.2,R.py0,z)]);ay.setPts([V(R.px0,R.py0,z),V(R.px0,R.py0+R.ph+.2,z)]);
      lx.setText(xl);lx.position.set(R.px0+R.pw*.5,R.py0-.42,z);ly.setText(yl);ly.position.set(R.px0+.55,R.py0+R.ph+.4,z);lxm.setText(fx(xMax));lxm.position.set(X(xMax),R.py0-.42,z);lym.setText(fx(yMax));lym.position.set(R.px0-.6,Y(yMax),z)},
    title(t){ttl.setText(t);ttl.position.set(R.px0+R.pw*.6,R.y1-.3,R.z+.05)},
    curve(color,o){const l=line(color,o);g.add(l);l.data=pts=>l.setPts(pts.map(([x,y])=>V(X(x),Y(y),R.z+.06)));return l},
    area(color){const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));g.add(m);
      m.data=pts=>{const p=[],z=R.z+.04,y0=Y(0);for(let i=0;i<pts.length-1;i++){const xa=X(pts[i][0]),xb=X(pts[i+1][0]),ya=Y(pts[i][1]),yb=Y(pts[i+1][1]);p.push(xa,y0,z,xa,ya,z,xb,yb,z,xa,y0,z,xb,yb,z,xb,y0,z)}
        m.geometry.dispose();m.geometry=new THREE.BufferGeometry();m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3))};return m},
    dot(color){const d=ink(new THREE.SphereGeometry(.12,16,12),{mat:fill(color,.5),shadow:false});g.add(d);d.at=(x,y)=>d.position.set(X(x),Y(y),R.z+.1);return d}}}

/** Vertical energy bars on a small board: one column per quantity; negative values hang below the base line. */
function makeEBars(cols){const g=new THREE.Group(),base=line(COL.ink),items=[];g.add(base);
  const ttl=label('',{size:.5,color:'#7a705e'});g.add(ttl);
  cols.forEach(c=>{const b=box(.6,1,.3,c.color,.3,{shadow:false,thr:60}),n=label(c.name,{size:.46,color:'#'+c.color.toString(16).padStart(6,'0')}),v=label('',{size:.42});g.add(b,n,v);items.push({b,n,v})});
  let C={x:0,y:0,z:0,H:3},K=1;const cx=i=>C.x+i*1.05;
  // the student's guess, drawn as a dashed outline beside the real bar
  const gE=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.74,1,.36)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.07,gapSize:.06}));
  const gL=label('your guess',{size:.36,color:'#7a705e'});g.add(gE,gL);let G=null;
  const putG=()=>{gE.visible=gL.visible=!!G;if(!G)return;const h=Math.max(-C.H*.5,Math.min(C.H,G.v*K)),a=Math.max(Math.abs(h),.03);gE.scale.y=a;gE.position.set(cx(G.i),C.y+(h<0?-a/2:a/2),C.z);gE.computeLineDistances();
    gL.setText(G.text||'your guess');gL.position.set(cx(G.i),h<0?C.y-a-1.15:C.y+a+.8,C.z+.25)};putG();
  return{group:g,ghost(i,v,text){G=i==null?null:{i,v,text};putG()},
    place(x,y,z,H=3,title=''){C={x,y,z,H};base.setPts([V(x-.55,y,z+.16),V(cx(cols.length-1)+.55,y,z+.16)]);items.forEach((o,i)=>o.n.position.set(cx(i),y-.42,z+.2));ttl.setText(title);ttl.visible=!!title;ttl.position.set((x+cx(cols.length-1))/2,y+H+.75,z)},
    set(vals,k,fmt){if(k!==K){K=k;putG()}items.forEach((o,i)=>{const h=Math.max(-C.H*.5,Math.min(C.H,vals[i]*k)),a=Math.max(Math.abs(h),.02);o.b.scale.y=a;o.b.position.set(cx(i),C.y+(h<0?-a/2:a/2),C.z);
      o.v.setText(fmt(vals[i]));o.v.position.set(cx(i),h<0?C.y-a-.75:C.y+a+.35,C.z+.2)})},
    show(i,on){items[i].b.visible=items[i].n.visible=items[i].v.visible=on}}}
function makeTrolley(color,w=.5,h=.36,d=.62){const g=new THREE.Group();const body=box(w,h,d,color,.25,{hull:.02});body.position.y=.18+h/2;g.add(body);
  for(const x of[-w*.33,w*.33])for(const z of[-d*.42,d*.42]){const wh=ink(new THREE.CylinderGeometry(.13,.13,.08,16),{mat:fill(COL.ink),thr:40});wh.rotation.x=Math.PI/2;wh.position.set(x,.13,z);g.add(wh)}return g}
function zigzag(l,a,b,coils=14,r=.22){const p=[],n=coils*2;for(let i=0;i<=n;i++){const u=i/n,x=a+(b-a)*u,y=(i===0||i===n)?0:(i%2?r:-r);p.push(V(x,y,0))}l.setPts(p)}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['pull','spring','track','lift','collide'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const floor=(g,w=22,y=0)=>{const f=box(w,.06,3.2,0xe2dccd,0,{shadow:false});f.position.y=y;g.add(f)};

  // =============== 1. block pulled by a rope (1.5 units per metre) ===============
  const PS=1.5,PX0=-6;floor(L.pull);
  const blk=box(1,.6,.8,COL.acc,.25,{hull:.02});L.pull.add(blk);
  const rope=line(COL.ink);L.pull.add(rope);const hand=ink(new THREE.SphereGeometry(.16,14,10),{mat:fill(0xe8c39e)});L.pull.add(hand);
  const flagA=box(.05,1.1,.05,COL.ink),flagB=box(.05,1.1,.05,COL.ok);L.pull.add(flagA,flagB);const dLab=label('',{size:.5});L.pull.add(dLab);const dLine=line(COL.ink,{dashed:true});L.pull.add(dLine);
  const pF=arrow(E.W,{text:' ',radius:.04}),pW=arrow(COL.blue,{text:' ',radius:.035}),pN=arrow(COL.ok,{text:' ',radius:.035}),pf=arrow(COL.red,{text:' ',radius:.035});add(L.pull,pF,pW,pN,pf);
  const pPlot=makePlot();L.pull.add(pPlot.group);pPlot.frame(-.5,8.5,2.6,7.4,-2.6);const pLine=pPlot.curve(E.W),pArea=pPlot.area(E.W),pDot=pPlot.dot(E.W);
  const pBars=makeEBars([{name:'W_F',color:E.W},{name:'W_f',color:E.heat},{name:'K',color:E.K}]);L.pull.add(pBars.group);pBars.place(-8.2,3.6,-2.6,2.6,'energy (J)');

  // =============== 2. spring (5 units per metre) ===============
  const SS=5,WALLX=-4.6,SY=.45;floor(L.spring);
  {const w=box(.3,2,2,0xe9dcc0);w.position.set(WALLX-.15,1,0);L.spring.add(w)}
  const sp=line(COL.ink);sp.position.set(0,SY,0);L.spring.add(sp);
  const sBlk=box(.8,.7,.8,COL.acc,.25,{hull:.02});L.spring.add(sBlk);const sHand=ink(new THREE.SphereGeometry(.16,14,10),{mat:fill(0xe8c39e)});L.spring.add(sHand);
  const s0=line(COL.ink,{dashed:true});s0.setPts([V(0,0,.6),V(0,1.3,.6)]);L.spring.add(s0);const s0l=label('x = 0',{size:.42});s0l.position.set(0,1.55,.6);L.spring.add(s0l);
  const sF=arrow(COL.ok,{text:' ',radius:.035}),sH=arrow(E.W,{text:' ',radius:.035});add(L.spring,sF,sH);
  const sPlot=makePlot();L.spring.add(sPlot.group);sPlot.frame(-4.6,3.6,2.3,7.1,-2.4);const sLine=sPlot.curve(COL.ok),sArea=sPlot.area(E.W),sDot=sPlot.dot(COL.ok);
  const sBars=makeEBars([{name:'U',color:E.U},{name:'K',color:E.K},{name:'heat',color:E.heat},{name:'total',color:E.tot}]);L.spring.add(sBars.group);sBars.place(4.6,2.6,-2.4,2.6,'energy (J)');

  // =============== 3. bead on a curved wire (1 unit = 1 m) ===============
  floor(L.track,20,-.03);
  {const pts=[];for(let x=M.WIRE_X0;x<=M.WIRE_X1+1e-9;x+=.05)pts.push(V(x,M.wire(x),0));const c=new THREE.CatmullRomCurve3(pts);
   L.track.add(ink(new THREE.TubeGeometry(c,400,.05,8),{mat:fill(0x6b5a45),thr:80,shadow:false}));
   for(const x of[M.WIRE_X0,M.WIRE_X1,-2,2,6.5]){const y=M.wire(x),post=box(.08,Math.max(y,.05),.08,0xb9b0a0,0,{shadow:false});post.position.set(x,y/2,-.05);L.track.add(post)}}
  const bead=ink(new THREE.SphereGeometry(.2,20,14),{mat:fill(COL.acc,.35),hull:.02});L.track.add(bead);
  const hLine=line(COL.acc,{dashed:true}),hLab=label('',{size:.45,color:'#7b4dff'}),topLab=label('',{size:.42,color:'#7a705e'});L.track.add(hLine,hLab,topLab);
  const tV=arrow(COL.blue,{text:'v',radius:.03});add(L.track,tV);
  // the student's guess of how high the bead climbs on the far side
  const gH=line(COL.ink,{dashed:true}),gHL=label('your guess',{size:.4,color:'#7a705e'});L.track.add(gH,gHL);gH.visible=gHL.visible=false;
  const wireGhost=y=>{gH.visible=gHL.visible=y!=null;if(y==null)return;let x=M.WIRE_X1;while(x>M.hillTop().x&&M.wire(x)>y)x-=.01;gH.setPts([V(x-1.1,y,.3),V(Math.min(x+1.1,M.WIRE_X1),y,.3)]);gHL.position.set(x+.2,y+.4,.3)};
  const tBars=makeEBars([{name:'K',color:E.K},{name:'U',color:E.U},{name:'heat',color:E.heat},{name:'total',color:E.tot}]);L.track.add(tBars.group);tBars.place(-4.4,5.6,-1.5,2.4,'energy (J)');

  // =============== 4. lift raised by a motor ===============
  const shaft=new THREE.Group();L.lift.add(shaft);const marks=[];
  {const r=[];for(const x of[-2.2,2.2])r.push(V(x,-1,-1.3),V(x,11,-1.3));shaft.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(r),new THREE.LineBasicMaterial({color:COL.ink})));
   for(let i=0;i<9;i++){const m=box(4.6,.06,.1,0xb9b0a0,0,{shadow:false});m.position.z=-1.35;shaft.add(m);marks.push(m)}}
  const cab=new THREE.Group();{const fl=box(2.6,.15,2,0xe9dcc0),back=box(2.6,3.2,.1,0xf3efe4,0,{shadow:false}),roof=box(2.6,.15,2,0xe9dcc0);fl.position.y=1;back.position.set(0,2.6,-1);roof.position.y=4.2;cab.add(fl,back,roof);
   for(const x of[-.6,.1,.7]){const p=new THREE.Group(),b=ink(new THREE.CylinderGeometry(.18,.15,.9,10),{mat:fill(COL.acc,.2)}),h=ink(new THREE.SphereGeometry(.15,12,10),{mat:fill(0xf3efe4)});b.position.y=1.55;h.position.y=2.15;p.add(b,h);p.position.x=x;cab.add(p)}
   L.lift.add(cab)}const motor=box(1.4,.8,1.2,0x4a4f57,.1);motor.position.set(0,9.6,0);{const drum=ink(new THREE.CylinderGeometry(.35,.35,1.3,20),{mat:fill(0x8a8070)});drum.rotation.x=Math.PI/2;drum.position.set(0,8.9,0);drum.name='drum';L.lift.add(motor,drum)}
  const cable=line(COL.ink);cable.setPts([V(0,4.3,0),V(0,8.6,0)]);L.lift.add(cable);
  const lUp=arrow(E.W,{text:' ',radius:.04}),lDn=arrow(COL.blue,{text:' ',radius:.04}),lFr=arrow(COL.red,{text:' ',radius:.035});add(L.lift,lUp,lDn,lFr);
  const pLab=label('',{size:.7,color:'#7b4dff'});pLab.position.set(0,10.6,0);L.lift.add(pLab);
  const lBars=makeEBars([{name:'W motor',color:E.W},{name:'ΔU',color:E.U},{name:'heat',color:E.heat}]);L.lift.add(lBars.group);lBars.place(3.6,1.2,-.5,4,'energy (kJ)');

  // =============== 5. collisions on a track ===============
  {const r=[];for(const z of[-.32,.32])r.push(V(-9.6,.03,z),V(9.6,.03,z));L.collide.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(r),new THREE.LineBasicMaterial({color:COL.ink})));
   const bed=box(19.4,.04,1.1,0xe2dccd,0,{shadow:false});L.collide.add(bed);for(const x of[-9.7,9.7]){const s=box(.2,.5,1.1,COL.ink);s.position.set(x,.25,0);L.collide.add(s)}}
  const trA=makeTrolley(COL.acc),trB=makeTrolley(COL.acc2);L.collide.add(trA,trB);
  const cLabA=label('',{size:.48,color:'#7b4dff'}),cLabB=label('',{size:.48,color:'#e0662a'});L.collide.add(cLabA,cLabB);
  const cVA=arrow(COL.blue,{text:'v_A'}),cVB=arrow(COL.blue,{text:'v_B'});add(L.collide,cVA,cVB);
  const cFlash=ink(new THREE.SphereGeometry(.35,14,10),{mat:fill(0xffc24a,.9),shadow:false});L.collide.add(cFlash);
  const cBars=makeEBars([{name:'K_A',color:COL.acc},{name:'K_B',color:COL.acc2},{name:'heat',color:E.heat},{name:'total',color:E.tot}]);L.collide.add(cBars.group);cBars.place(-1.6,1.8,-1.8,2.6,'energy (J)');

  // =============== runner ===============
  let t=0,running=false,tEnd=2,path=null,cp=null,ek=1;const TS=2;const sys=()=>P.sys;
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();
    if(s==='pull'){const r=M.pull(P);tEnd=r.moves?Math.min(r.T,8):1.5;const F=r.Fx;pPlot.axes(Math.max(P.d,1),20,'x (m)','F cos φ (N)');pLine.data([[0,F],[P.d,F]]);pPlot.title('work = area');
      flagA.position.set(PX0+.5,.55,-.6);flagB.position.set(PX0+.5+P.d*PS,.55,-.6);dLine.setPts([V(PX0+.5,.05,.7),V(PX0+.5+P.d*PS,.05,.7)]);dLab.setText(`d = ${P.d} m`);dLab.position.set(PX0+.5+P.d*PS/2,.35,.9);
      ek=2.4/Math.max(20*P.d,1)}
    else if(s==='spring'){tEnd=TS+M.SPRING_T;const Fm=P.k*P.x0;sPlot.axes(P.x0,Fm,'stretch x (m)','F = kx (N)');sLine.data([[0,0],[P.x0,Fm]]);sPlot.title('work = area');ek=2.4/Math.max(M.springWork(P),1e-6)}
    else if(s==='track'){path=M.track(P,lab.mode);tEnd=path.at(-1).t;const top=M.hillTop();hLine.setPts([V(M.WIRE_X0,P.h,.3),V(M.WIRE_X1,P.h,.3)]);hLab.setText(`released from h = ${P.h} m`);hLab.position.set(M.startX(P.h)-.2,P.h+.5,.3);
      topLab.setText(`hill ${f2(top.y)} m`);topLab.position.set(top.x,top.y+.55,0);ek=2.4/(P.m*M.G*5.5)}
    else if(s==='lift'){tEnd=M.LIFT_T;ek=3.6/Math.max(M.power(P).Wmotor(M.LIFT_T)/1000,1e-6)}
    else{cp=M.collidePath(P);tEnd=cp.at(-1).t;ek=2.4/Math.max(M.keOf(P,P.u1,P.u2),.05);cLabA.setText(`A ${P.c1} kg`);cLabB.setText(`B ${P.c2} kg`)}
    setGraph();place()}
  function place(){const s=sys();
    if(s==='pull'){const r=M.pull(P),q=M.pullAt(P,t),x=PX0+q.s*PS,ph=P.phi*Math.PI/180,dir=V(Math.cos(ph),Math.sin(ph),0),c=V(x,.33,0);blk.position.copy(c);
      const att=V(x+.5,.45,0),hp=att.clone().addScaledVector(dir,2.6);rope.setPts([att,hp]);hand.position.copy(hp);
      const k=1.6/Math.max(P.F,P.m*M.G,1);pF.set(att.clone().setZ(.5),dir.clone().multiplyScalar(P.F*k));pF.label.setText(`F = ${P.F} N`);
      pW.set(V(x-.2,.33,.5),V(0,-P.m*M.G*k,0));pW.label.setText(`mg`);pN.set(V(x+.2,.33,.5),V(0,r.N*k,0));pN.label.setText(`N = ${f1(r.N)} N`);
      pf.set(V(x-.5,.1,.5),V(-r.f*k,0,0));pf.label.setText(`f = ${f1(r.f)} N`);
      const xs=q.s;pArea.data([[0,r.Fx],[Math.max(xs,1e-6),r.Fx]]);pDot.at(xs,r.Fx);
      pBars.set([q.WF,q.Wf,q.K],ek,v=>`${f1(v)}`);lab.state={t,s:q.s,WF:q.WF,Wf:q.Wf,K:q.K};return}
    if(s==='spring'){let x,st;if(t<=TS){x=P.x0*t/TS;st={x,v:0,U:.5*P.k*x*x,K:0,heat:0}}else{st=M.spring(P,t-TS,lab.mode);x=st.x}
      const bx=x*SS;sBlk.position.set(bx,.38,0);zigzag(sp,WALLX,bx-.4);sHand.visible=t<=TS&&running||(!running&&t===0);sHand.position.set(bx+.56,.45,0);
      const k=1.6/Math.max(P.k*P.x0,1e-6);sF.set(V(bx,.75,.5),V(-P.k*x*k,0,0));sF.label.setText(`spring −kx = ${f1(-P.k*x)} N`);
      sH.visible=sH.label.visible=t<=TS&&t>0;if(t<=TS&&t>0){sH.set(V(bx+.4,.45,.5),V(P.k*x*k,0,0));sH.label.setText(`hand kx`)}
      const xs=Math.min(Math.max(t<=TS?x:P.x0,1e-6),P.x0);sArea.data([[0,0],[xs,P.k*xs]]);sDot.at(Math.abs(x),P.k*Math.abs(x));
      sBars.set([st.U,st.K,st.heat,st.U+st.K+st.heat],ek,v=>f2(v));sBars.show(2,lab.mode==='real');lab.state={t,...st};return}
    if(s==='track'){const q=M.at(path,t);bead.position.set(q.x,q.y,0);const a=M.wire1(q.x),u=V(1,a,0).normalize();tV.set(V(q.x,q.y+.35,0),u.multiplyScalar(q.v*.25));
      tBars.set([q.K,q.U,q.heat,q.K+q.U+q.heat],ek,v=>f1(v));tBars.show(2,lab.mode==='real');lab.state=q;return}
    if(s==='lift'){const r=M.power(P),y=P.vl*t;marks.forEach((m,i)=>{m.position.y=((i*1.5-y)%13.5+13.5)%13.5-1});L.lift.getObjectByName('drum').rotation.y=-y/.35;
      const k=3/r.F;lUp.set(V(-.35,4.3,.6),V(0,r.F*k,0));lUp.label.setText(`T = ${f1(r.F/1000)} kN`);lDn.set(V(.35,2.6,.6),V(0,-P.M*M.G*k,0));lDn.label.setText(`Mg = ${f1(P.M*M.G/1000)} kN`);
      lFr.set(V(1,2.6,.6),V(0,-P.fr*k,0));lFr.label.setText(`f = ${f1(P.fr/1000)} kN`);pLab.setText(`P = Fv = ${f1(r.P/1000)} kW`);
      lBars.set([r.Wmotor(t)/1000,r.dU(t)/1000,r.heat(t)/1000],ek,v=>f1(v));lab.state={t};return}
    // collide
    const q=M.at(cp,t),hl=M.HL;trA.position.x=q.x1;trB.position.x=q.x2;cLabA.position.set(q.x1,1.05,0);cLabB.position.set(q.x2,1.05,0);
    cVA.set(V(q.x1,.85,.5),V(q.v1*.6,0,0));cVB.set(V(q.x2,.85,.5),V(q.v2*.6,0,0));
    const near=cp.hit&&Math.abs(t-cp.hit.t)<.12;cFlash.visible=!!near;if(near)cFlash.position.set((q.x1+q.x2)/2,.4,0);
    const KA=.5*P.c1*q.v1*q.v1,KB=.5*P.c2*q.v2*q.v2,K0=M.keOf(P,P.u1,P.u2);cBars.set([KA,KB,K0-KA-KB,K0],ek,v=>f2(v));lab.state=q}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||s==='lift'){g.show(false);return}
    const win=Math.max(6,Math.ceil(tEnd));
    if(s==='pull')g.set([{key:'WF',label:'W_F',unit:'J',color:'acc',range:()=>Math.max(P.F*P.d,1)},{key:'K',label:'K',unit:'J',color:'acc2',range:()=>Math.max(P.F*P.d,1)}],{title:'Work and kinetic energy',window:win,positive:true});
    else if(s==='spring'){const r=()=>Math.max(M.springWork(P),1e-3);g.set([{key:'U',label:'U',unit:'J',color:'blue',range:r},{key:'K',label:'K',unit:'J',color:'acc2',range:r}],{title:'Spring energy',window:win,positive:true})}
    else if(s==='track'){const r=()=>P.m*M.G*P.h*1.05;g.set([{key:'K',label:'K',unit:'J',color:'acc2',range:r},{key:'U',label:'U',unit:'J',color:'blue',range:r},{key:'E',label:'K + U',unit:'J',color:'ink',range:r}],{title:'Energy on the wire',window:win,positive:true})}
    else{const r=()=>Math.max(M.keOf(P,P.u1,P.u2),.05)*1.05;g.set([{key:'KA',label:'K_A',unit:'J',color:'acc',range:r},{key:'KB',label:'K_B',unit:'J',color:'acc2',range:r},{key:'Kt',label:'K total',unit:'J',color:'ink',range:r}],{title:'Kinetic energy',window:win,positive:true})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys(),q=lab.state;
    if(s==='pull')lab.graph.push(t,{WF:q.WF,K:q.K});else if(s==='spring')lab.graph.push(t,{U:q.U,K:q.K});else if(s==='track')lab.graph.push(t,{K:q.K,U:q.U,E:q.K+q.U});
    else if(s==='collide'){const KA=.5*P.c1*q.v1*q.v1,KB=.5*P.c2*q.v2*q.v2;lab.graph.push(t,{KA,KB,Kt:KA+KB})}}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  layout();
  return{layers:L,
    shots:{pull:{pos:[-.5,4.6,13.5],target:[-.5,2.6,0],fov:42,drift:.05},spring:{pos:[0,4.2,12.5],target:[0,2.6,0],fov:42,drift:.05},
      track:{pos:[.8,5.2,17.5],target:[.8,3.6,0],fov:44,drift:.04,portrait:{pos:[.8,5,24],target:[.8,3.8,0],fov:62}},
      lift:{pos:[1.4,5,15],target:[1.4,4.8,0],fov:44,drift:.05,portrait:{pos:[1.4,5,18],target:[1.4,5,0],fov:62}},
      collide:{pos:[0,4.4,13],target:[0,1.6,0],fov:44,drift:.05}},
    onStep(){reset()},
    // draw the student's answer on the figure (content: predict.ghost = {bar, vals[], text} or {height:true, vals[]})
    onPredict(s,pick){for(const b of[pBars,sBars,tBars,cBars,lBars])b.ghost(null);wireGhost(null);const g=s.predict?.ghost;
      if(!g||typeof pick!=='number'||pick<0||g.vals[pick]==null)return;if(g.height)wireGhost(g.vals[pick]);else({pull:pBars,spring:sBars,track:tBars,collide:cBars}[s.shot])?.ghost(g.bar,g.vals[pick],g.text)},
    inspect:[
      {obj:blk,title:'Block',read:l=>{const q=M.pullAt(P,l.state?.t??0),r=M.pull(P);return[['mass',`${P.m} kg`],['moved',`${f2(q.s)} m`],['speed',`${f2(q.v)} m/s`],['K = ½mv²',`${f1(q.K)} J`],['normal force N',`${f1(r.N)} N`],['friction',`${f1(r.f)} N`]]},
       note:()=>'Weight and N are at 90° to the motion, so they do no work.'},
      {obj:sBlk,title:'Block on the spring',read:l=>{const q=l.state||{x:0,v:0,U:0,K:0};return[['stretch x',`${f2(q.x)} m`],['spring force −kx',`${f1(-P.k*q.x)} N`],['speed',`${f2(Math.abs(q.v))} m/s`],['U = ½kx²',`${f2(q.U)} J`],['K = ½mv²',`${f2(q.K)} J`]]},
       note:()=>'The spring force always points back towards x = 0.'},
      {obj:bead,title:'Bead',read:l=>{const q=l.state||{y:P.h,v:0,K:0,U:0,heat:0},r=[['height y',`${f2(q.y)} m`],['speed',`${f2(q.v)} m/s`],['K',`${f1(q.K)} J`],['U = mgy',`${f1(q.U)} J`]];if(l.mode==='real')r.push(['heat so far',`${f1(q.heat)} J`]);return r},
       note:l=>l.mode==='real'?'Friction on the wire turns K + U into heat.':'The wire’s push is always at 90° to the motion, so it does no work.'},
      {obj:cab,title:'Lift',read:()=>{const r=M.power(P);return[['mass M',`${P.M} kg`],['speed',`${P.vl} m/s (steady)`],['cable force',`${f2(r.F/1000)} kN`],['weight Mg',`${f2(P.M*M.G/1000)} kN`],['friction',`${f2(P.fr/1000)} kN`]]},
       note:()=>'Steady speed: no net force, so the cable force balances weight + friction.'},
      {obj:motor,title:'Motor',read:l=>{const r=M.power(P),t=l.state?.t??0;return[['power P = Fv',`${f1(r.P/1000)} kW`],['in horsepower',`${f1(r.hp)} hp`],['work done so far',`${f1(r.Wmotor(t)/1000)} kJ`]]}},
      {obj:trA,title:'Trolley A',read:l=>{const v=l.state?.v1??P.u1;return[['mass',`${P.c1} kg`],['velocity',`${f2(v)} m/s`],['momentum',`${f2(P.c1*v)} kg m/s`],['K',`${f2(.5*P.c1*v*v)} J`]]}},
      {obj:trB,title:'Trolley B',read:l=>{const v=l.state?.v2??P.u2;return[['mass',`${P.c2} kg`],['velocity',`${f2(v)} m/s`],['momentum',`${f2(P.c2*v)} kg m/s`],['K',`${f2(.5*P.c2*v*v)} J`]]}}],
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}const was=running;if(was)go();else reset()},
    action(id){if(id==='go')go();else if(L[id]){P.sys=id;reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;t+=dt*(P.slow?.25:1);if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}place();sample()}}}

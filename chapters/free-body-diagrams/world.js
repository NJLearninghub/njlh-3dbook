// World: seven free-body diagram scenes. Force arrows are drawn from each body's centre, scaled to the largest force in
// the scene and labelled with their values. Colours: weight blue, normal green, friction red, push/tension orange, contact purple.
// While the step's "draw it first" question is open, the force arrows stay hidden.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const f1=v=>(+v).toFixed(1);
const C={W:COL.blue,N:COL.ok,f:COL.red,T:COL.acc2,C:COL.acc,part:0x8fb0e8,pair:0x9a917f};

/** A labelled force arrow: F.put(from, unitDir, magnitude, k, text). */
function force(color,grp){const a=arrow(color,{text:' ',radius:.045});grp.add(a,a.label);
  a.on=true;a.put=(from,dir,mag,k,text,lo=.3)=>{const L=Math.max(mag*k,0);a.set(from,dir.clone().normalize().multiplyScalar(L),lo==='tail'?-(L+.35):lo);a.label.setText(text);
    if(!a.on){a.visible=false;a.label.visible=false}};return a}
function makePlot(){const g=new THREE.Group(),panel=box(1,1,.06,0xfffdf6,0,{shadow:false});g.add(panel);
  const ax=line(COL.ink),ay=line(COL.ink),lx=label('',{size:.5}),ly=label('',{size:.5}),lxm=label('',{size:.42}),lym=label('',{size:.42}),ttl=label('',{size:.55,color:'#e0662a'});g.add(ax,ay,lx,ly,lxm,lym,ttl);
  let R,D;const X=x=>R.px0+x/D.xMax*R.pw,Y=y=>R.py0+Math.max(0,Math.min(y,D.yMax*1.04))/D.yMax*R.ph;
  return{group:g,X,Y,
    frame(x0,x1,y0,y1,z){R={px0:x0+1.1,pw:x1-x0-1.7,py0:y0+.75,ph:y1-y0-1.5,z,x0,x1,y0,y1};panel.scale.set(x1-x0,y1-y0,1);panel.position.set((x0+x1)/2,(y0+y1)/2,z)},
    axes(xMax,yMax,xl,yl,fx,fy){D={xMax,yMax};const z=R.z+.05;ax.setPts([V(R.px0,R.py0,z),V(R.px0+R.pw+.2,R.py0,z)]);ay.setPts([V(R.px0,R.py0,z),V(R.px0,R.py0+R.ph+.2,z)]);
      lx.setText(xl);lx.position.set(R.px0+R.pw*.5,R.py0-.42,z);ly.setText(yl);ly.position.set(R.px0+.5,R.py0+R.ph+.4,z);lxm.setText(fx(xMax));lxm.position.set(X(xMax),R.py0-.42,z);lym.setText(fy(yMax));lym.position.set(R.px0-.58,Y(yMax),z)},
    title(t){ttl.setText(t);ttl.position.set(R.px0+R.pw*.62,R.y1-.3,R.z+.05)},
    curve(color,o){const l=line(color,o);g.add(l);l.data=pts=>l.setPts(pts.map(([x,y])=>V(X(x),Y(y),R.z+.06)));return l},
    dot(color){const d=ink(new THREE.SphereGeometry(.13,16,12),{mat:fill(color,.5),shadow:false});g.add(d);d.at=(x,y)=>d.position.set(X(x),Y(y),R.z+.1);return d}}}
function makePerson(color){const g=new THREE.Group();
  const legs=ink(new THREE.CylinderGeometry(.16,.2,.85,12),{mat:fill(0xf3efe4)});legs.position.y=.43;
  const body=ink(new THREE.CylinderGeometry(.26,.21,.8,14),{mat:fill(color,.25),hull:.02});body.position.y=1.25;
  const head=ink(new THREE.SphereGeometry(.21,18,12),{mat:fill(0xf3efe4)});head.position.y=1.88;g.add(legs,body,head);return g}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['table','incline','wall','atwood','table2','lift','contact'];
  const L={},ENV={},FOR={};for(const n of names){L[n]=new THREE.Group();ENV[n]=new THREE.Group();FOR[n]=new THREE.Group();L[n].add(ENV[n],FOR[n]);root.add(L[n])}
  const tickFirst=label('tick the forces first →',{size:.6,color:'#7b4dff'});root.add(tickFirst);
  const floor=n=>{const f=box(18,.06,3,0xe2dccd,0,{shadow:false});f.position.y=.0;ENV[n].add(f)};

  // ============ book on a table ============
  floor('table');
  {const top=box(5,.2,2.4,0xd9c7a3);top.position.y=2;ENV.table.add(top);for(const x of[-2.2,2.2])for(const z of[-1,1]){const l=box(.18,1.9,.18,0xd9c7a3);l.position.set(x,.95,z);ENV.table.add(l)}}
  const book=box(1.4,.3,1,COL.acc,.25,{hull:.02});book.position.set(0,2.25,0);L.table.add(book);
  const hand=box(.7,.3,.55,0xe8c39e);ENV.table.add(hand);
  const tW=force(C.W,FOR.table),tN=force(C.N,FOR.table),tF=force(C.T,FOR.table);
  const pairG=new THREE.Group();L.table.add(pairG);const tNp=force(C.pair,pairG),tWp=force(C.pair,pairG);
  {const e=label('Earth',{size:.5,color:'#7a705e'});e.position.set(-3.6,.35,1.2);pairG.add(e)}

  // ============ incline ============
  const US=1.5,LS=9,X0=-7.5;
  const wedge=new THREE.Group();ENV.incline.add(wedge);floor('incline');
  const blockI=box(1.1,.7,.9,COL.acc,.25,{hull:.02});L.incline.add(blockI);
  const thLab=label('θ',{size:.55});ENV.incline.add(thLab);const arc=line(COL.ink);ENV.incline.add(arc);
  const iW=force(C.W,FOR.incline),iN=force(C.N,FOR.incline),iF=force(C.f,FOR.incline),iPar=force(C.part,FOR.incline),iPerp=force(C.part,FOR.incline);
  const fTh=makePlot();L.incline.add(fTh.group);fTh.frame(1.5,10.5,3.6,9.2,-2.6);
  const fStat=fTh.curve(C.f),fKin=fTh.curve(C.f,{dashed:true}),fDot=fTh.dot(COL.acc2),fRep=fTh.curve(0x9a917f,{dashed:true});
  let wedgeMesh=null;
  function buildWedge(){if(wedgeMesh){wedge.remove(wedgeMesh);wedgeMesh.traverse(o=>o.geometry?.dispose())}
    const t=P.th*Math.PI/180,b=LS*Math.cos(t),h=LS*Math.sin(t),s=new THREE.Shape();s.moveTo(X0,0);s.lineTo(X0+b,0);s.lineTo(X0,Math.max(h,.001));s.lineTo(X0,0);
    const g=new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:false});g.translate(0,0,-1);wedgeMesh=ink(g,{mat:fill(0xe9dcc0)});wedge.add(wedgeMesh);
    const cx=X0+b,pts=[];for(let i=0;i<=16;i++){const a=Math.PI-t*i/16;pts.push(V(cx+1.3*Math.cos(a),1.3*Math.sin(a)+.01,1.02))}arc.setPts(pts);thLab.setText(`θ = ${P.th}°`);thLab.position.set(cx-2.3,.45,1.1)}

  // ============ block pressed against a wall ============
  floor('wall');
  {const w=box(.5,7,3,0xe9dcc0);w.position.set(1.25,3.5,0);ENV.wall.add(w);const rod=ink(new THREE.CylinderGeometry(.08,.08,3,10),{mat:fill(0x8a8070)});rod.rotation.z=Math.PI/2;rod.position.set(-2.2,0,0);rod.name='rod';ENV.wall.add(rod);
   const pad=box(.15,.6,.6,0x8a8070);pad.name='pad';ENV.wall.add(pad)}
  const blockW=box(1.2,1.2,1.2,COL.acc,.25,{hull:.02});L.wall.add(blockW);
  const wW=force(C.W,FOR.wall),wN=force(C.N,FOR.wall),wF=force(C.T,FOR.wall),wf=force(C.f,FOR.wall);

  // ============ Atwood machine ============
  floor('atwood');
  const PY=8;
  {const bar=box(3,.15,.6,0x8a8070);bar.position.set(0,8.9,0);const rod=box(.1,.75,.1,0x8a8070);rod.position.set(0,8.45,0);
   const wheel=ink(new THREE.CylinderGeometry(.55,.55,.2,28),{mat:fill(0xd9c7a3)});wheel.rotation.x=Math.PI/2;wheel.position.set(0,PY,0);ENV.atwood.add(bar,rod,wheel);
   const top=line(COL.ink),p=[];for(let i=0;i<=16;i++){const a=Math.PI*i/16;p.push(V(.57*Math.cos(a),PY+.57*Math.sin(a),.12))}top.setPts(p);ENV.atwood.add(top)}
  const ropeA=line(COL.ink),ropeB=line(COL.ink);L.atwood.add(ropeA,ropeB);
  const bA=box(1,1,1,COL.acc,.25,{hull:.02}),bB=box(1,1,1,COL.acc2,.25,{hull:.02});L.atwood.add(bA,bB);
  const labA=label('',{size:.5,color:'#7b4dff'}),labB=label('',{size:.5,color:'#e0662a'});L.atwood.add(labA,labB);
  const aT1=force(C.T,FOR.atwood),aW1=force(C.W,FOR.atwood),aT2=force(C.T,FOR.atwood),aW2=force(C.W,FOR.atwood),aa1=arrow(COL.ok,{text:'a',radius:.03}),aa2=arrow(COL.ok,{text:'a',radius:.03});L.atwood.add(aa1,aa1.label,aa2,aa2.label);

  // ============ block on a table pulled by a hanging block ============
  floor('table2');
  const TY=3.1,EX=2,PX2=2.25,PY2=3.2;
  {const top=box(9,.2,2,0xd9c7a3);top.position.set(EX-4.5,TY-.1,0);ENV.table2.add(top);for(const x of[EX-8.6,EX-.4]){const l=box(.18,3,.18,0xd9c7a3);l.position.set(x,1.5,-.8);ENV.table2.add(l)}
   const wheel=ink(new THREE.CylinderGeometry(.25,.25,.15,20),{mat:fill(0x8a8070)});wheel.rotation.x=Math.PI/2;wheel.position.set(PX2,PY2,0);const arm=box(.4,.08,.1,0x8a8070);arm.position.set(EX+.1,PY2,0);ENV.table2.add(wheel,arm)}
  const b1=box(.9,.7,.8,COL.acc,.25,{hull:.02}),b2=box(.6,.6,.6,COL.acc2,.25,{hull:.02});L.table2.add(b1,b2);
  const rope2=line(COL.ink);L.table2.add(rope2);const lab1=label('',{size:.5,color:'#7b4dff'}),lab2=label('',{size:.5,color:'#e0662a'});L.table2.add(lab1,lab2);
  const t2W1=force(C.W,FOR.table2),t2N=force(C.N,FOR.table2),t2T1=force(C.T,FOR.table2),t2f=force(C.f,FOR.table2),t2T2=force(C.T,FOR.table2),t2W2=force(C.W,FOR.table2);

  // ============ person on a scale in a lift ============
  const shaft=new THREE.Group();ENV.lift.add(shaft);const marks=[];
  {const rails=[];for(const x of[-2.7,2.7])rails.push(V(x,-1,-1.3),V(x,11,-1.3));shaft.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rails),new THREE.LineBasicMaterial({color:COL.ink})));
   for(let i=0;i<9;i++){const m=box(5.6,.06,.1,0xb9b0a0,0,{shadow:false});m.position.z=-1.35;shaft.add(m);marks.push(m)}}
  const cabin=new THREE.Group();ENV.lift.add(cabin);
  {const fl=box(3.2,.15,2.4,0xe9dcc0);fl.position.y=.8;const back=box(3.2,4.3,.1,0xf3efe4,0,{shadow:false});back.position.set(0,3,-1.2);const roof=box(3.2,.15,2.4,0xe9dcc0);roof.position.y=5.2;cabin.add(fl,back,roof)}
  const cable=line(COL.ink);cable.setPts([V(0,5.3,0),V(0,11,0)]);ENV.lift.add(cable);
  const scale=box(1.1,.25,.8,0xffffff);scale.position.set(0,1,0);ENV.lift.add(scale);const reading=label('',{size:.6,color:'#e0662a'});reading.position.set(1.1,1.25,.9);L.lift.add(reading);
  const person=makePerson(COL.acc);person.position.set(0,1.125,0);L.lift.add(person);
  const lW=force(C.W,FOR.lift),lN=force(C.N,FOR.lift),la=arrow(COL.ok,{text:'a',radius:.035});L.lift.add(la,la.label);const cutLab=label('cable cut!',{size:.6,color:'#c8433a'});cutLab.position.set(0,6.2,0);L.lift.add(cutLab);

  // ============ two blocks in contact ============
  floor('contact');
  const k1=new THREE.Group(),k2=new THREE.Group();L.contact.add(k1,k2);let s1=1,s2=1;
  const kb1=box(1,1,1,COL.acc,.25,{hull:.02}),kb2=box(1,1,1,COL.acc2,.25,{hull:.02});k1.add(kb1);k2.add(kb2);
  const kl1=label('',{size:.5,color:'#7b4dff'}),kl2=label('',{size:.5,color:'#e0662a'});L.contact.add(kl1,kl2);
  const pusher=ink(new THREE.CylinderGeometry(.07,.07,2.4,10),{mat:fill(0x8a8070)});pusher.rotation.z=Math.PI/2;ENV.contact.add(pusher);
  const cF=force(C.T,FOR.contact),c21=force(C.C,FOR.contact),c12=force(C.C,FOR.contact),cW1=force(C.W,FOR.contact),cN1=force(C.N,FOR.contact),cW2=force(C.W,FOR.contact),cN2=force(C.N,FOR.contact);

  // ============ runner ============
  let t=0,running=false,tEnd=1.5;const sys=()=>P.sys;
  const RIGHT=V(1,0,0),LEFT=V(-1,0,0),UP=V(0,1,0),DOWN=V(0,-1,0);
  function vis(){for(const n of names)L[n].visible=n===sys();const s=sys();ENV[s].visible=!P.iso;FOR[s].visible=!lab.locked;tickFirst.visible=!!lab.locked;
    pairG.visible=s==='table'&&!!P.pairs&&!lab.locked;iPar.on=iPerp.on=!!P.parts;tickFirst.position.set(-3.5,s==='atwood'||s==='lift'?9.6:5.8,1)}
  function layout(){const s=sys();
    if(s==='incline'){buildWedge();const r=M.incline(P);tEnd=r.slides?Math.min(Math.sqrt(2*M.SLOPE/r.a),6):1.2;
      const W=P.m*M.G,st=[],kn=[],rep=M.repose(P);for(let d=0;d<=90;d+=1){(d<=rep?st:kn).push([d,M.frictionAt(P,d)])}if(kn.length)kn.unshift([rep,M.frictionAt(P,rep+1e-6)]);st.push([rep,W*Math.sin(rep*Math.PI/180)]);
      fTh.axes(90,W*1.05,'θ (°)','f (N)',v=>v.toFixed(0),v=>v.toFixed(0));fStat.data(st);fKin.data(kn);fRep.data([[rep,0],[rep,W*Math.sin(rep*Math.PI/180)]]);fTh.title(`slips at tan⁻¹ μs = ${f1(rep)}°`)}
    else if(s==='wall'){const r=M.wall(P);tEnd=r.slides?Math.min(Math.sqrt(2*M.DROP/r.a),4):1.2}
    else if(s==='atwood'){const r=M.atwood(P);tEnd=Math.abs(r.a)>1e-9?Math.min(Math.sqrt(2*M.ATW/Math.abs(r.a)),6):1.5;
      const ka=Math.cbrt(P.ma/2),kb=Math.cbrt(P.mb/2);bA.scale.setScalar(.7*ka);bB.scale.setScalar(.7*kb)}
    else if(s==='table2'){const r=M.table2(P);tEnd=r.slides?Math.min(Math.sqrt(2*M.TRAVEL/r.a),6):1.5}
    else if(s==='lift')tEnd=M.LIFT_T;
    else if(s==='contact'){const r=M.contact(P);tEnd=Math.min(M.PUSH_T,Math.sqrt(2*5/r.a));s1=Math.cbrt(P.c1/2);s2=Math.cbrt(P.c2/2);kb1.scale.setScalar(s1);kb2.scale.setScalar(s2)}
    else tEnd=1;
    vis();place()}
  function place(){const s=sys();
    if(s==='table'){const r=M.table(P),k=2.4/Math.max(r.N,1),c=book.position;hand.visible=P.Fh>0;hand.position.set(0,2.55,0);
      tW.put(V(-.3,c.y,.55),DOWN,r.W,k,`mg = ${f1(r.W)} N`);tN.put(V(.3,c.y,.55),UP,r.N,k,`N = ${f1(r.N)} N`);
      tF.visible=tF.label.visible=P.Fh>0;if(P.Fh>0)tF.put(V(0,c.y+.15+P.Fh*k,.55),DOWN,P.Fh,k,`F by hand = ${f1(P.Fh)} N`,'tail');
      tNp.put(V(1.2,2.1,1.25),DOWN,r.N,k,`on table: N`);tWp.put(V(-3.6,.06,1.2),UP,r.W,k,`on Earth: mg`);
      lab.state={};return}
    if(s==='incline'){const r=M.incline(P),th=P.th*Math.PI/180,d=V(Math.cos(th),-Math.sin(th),0),n=V(Math.sin(th),Math.cos(th),0),top=V(X0,LS*Math.sin(th),0);
      const sm=r.slides?Math.min(.5*r.a*t*t,M.SLOPE):0,along=.9+sm*US,c=top.clone().addScaledVector(d,along).addScaledVector(n,.36);
      blockI.position.copy(c);blockI.rotation.z=-th;const k=2.6/Math.max(r.W,1),z=.5;const cz=c.clone().setZ(z);
      iW.put(cz,DOWN,r.W,k,`mg = ${f1(r.W)} N`);iN.put(cz,n,r.N,k,`N = ${f1(r.N)} N`);iF.put(cz.clone().addScaledVector(n,.12),d.clone().negate(),r.f,k,`${r.slides?'f_k':'f_s'} = ${f1(r.f)} N`);
      iPar.put(cz.clone().addScaledVector(n,-.12).setZ(.75),d,r.par,k,`mg sinθ = ${f1(r.par)}`);iPerp.put(cz.clone().setZ(.75),n.clone().negate(),r.perp,k,`mg cosθ = ${f1(r.perp)}`);
      fDot.at(P.th,r.f);lab.state={s:sm};return}
    if(s==='wall'){const r=M.wall(P),sm=r.slides?Math.min(.5*r.a*t*t,M.DROP):0,y=3.8-sm,k=2.4/Math.max(r.N,r.W,1);blockW.position.set(.4,y,0);
      const rod=ENV.wall.getObjectByName('rod'),pad=ENV.wall.getObjectByName('pad');rod.position.set(-.2-1.5-.08,y,0);pad.position.set(-.27,y,0);
      wF.put(V(.4-P.Fw*k,y+.22,.7),RIGHT,P.Fw,k,`push F = ${f1(P.Fw)} N`,'tail');wN.put(V(.4,y-.22,.7),LEFT,r.N,k,`N = ${f1(r.N)} N`);
      wW.put(V(.2,y,.7),DOWN,r.W,k,`mg = ${f1(r.W)} N`);wf.put(V(.6,y,.7),UP,r.f,k,`${r.slides?'f_k':'f_s'} = ${f1(r.f)} N`);lab.state={s:sm};return}
    if(s==='atwood'){const r=M.atwood(P),sm=Math.min(.5*Math.abs(r.a)*t*t,M.ATW),dir=Math.sign(r.a),yA=4.2+dir*sm,yB=4.2-dir*sm,k=2.2/Math.max(r.Wa,r.Wb);
      bA.position.set(-.55,yA,0);bB.position.set(.55,yB,0);const hA=.35*Math.cbrt(P.ma/2),hB=.35*Math.cbrt(P.mb/2);
      ropeA.setPts([V(-.55,PY,0),V(-.55,yA+hA,0)]);ropeB.setPts([V(.55,PY,0),V(.55,yB+hB,0)]);
      labA.setText(`${f1(P.ma)} kg`);labA.position.set(-1.6,yA-.9,0);labB.setText(`${f1(P.mb)} kg`);labB.position.set(1.6,yB-.9,0);
      aT1.put(V(-.55,yA,.6),UP,r.T,k,`T = ${f1(r.T)} N`);aW1.put(V(-.55,yA,.6),DOWN,r.Wa,k,`m_A g = ${f1(r.Wa)} N`);
      aT2.put(V(.55,yB,.6),UP,r.T,k,`T = ${f1(r.T)} N`);aW2.put(V(.55,yB,.6),DOWN,r.Wb,k,`m_B g = ${f1(r.Wb)} N`);
      aa1.set(V(-1.4,yA,0),V(0,.25*r.a*1,0));aa2.set(V(1.4,yB,0),V(0,-.25*r.a,0));lab.state={s:sm};return}
    if(s==='table2'){const r=M.table2(P),sm=r.slides?Math.min(.5*r.a*t*t,M.TRAVEL):0,x1=-4+sm,y2=2.3-sm,k=2.2/Math.max(r.W1,r.W2,1);
      b1.position.set(x1,TY+.35,0);b2.position.set(PX2+.25,y2,0);rope2.setPts([V(x1+.45,TY+.35,0),V(PX2,PY2+.25,0),V(PX2+.25,PY2,0),V(PX2+.25,y2+.3,0)]);
      lab1.setText(`m₁ ${f1(P.m1)} kg`);lab1.position.set(x1-1.3,TY+1.1,0);lab2.setText(`m₂ ${f1(P.m2)} kg`);lab2.position.set(PX2+1.6,y2,0);
      const c=V(x1,TY+.35,.6);t2W1.put(c.clone().setX(x1-.2),DOWN,r.W1,k,`m₁g = ${f1(r.W1)} N`);t2N.put(c.clone().setX(x1+.2),UP,r.N,k,`N = ${f1(r.N)} N`);
      t2T1.put(c.clone().setY(TY+.45),RIGHT,r.T,k,`T = ${f1(r.T)} N`);t2f.put(c.clone().setY(TY+.25),LEFT,r.f,k,`${r.slides?'f_k':'f_s'} = ${f1(r.f)} N`);
      t2T2.put(V(PX2+.25,y2,.6),UP,r.T,k,`T = ${f1(r.T)} N`);t2W2.put(V(PX2+.25,y2,.6),DOWN,r.W2,k,`m₂g = ${f1(r.W2)} N`);lab.state={s:sm};return}
    if(s==='lift'){const r=M.lift(P),k=2.4/Math.max(r.W,r.N,1),yl=.5*P.al*t*t,free=P.al<=-M.G+1e-9;
      marks.forEach((m,i)=>{m.position.y=((i*1.5-yl)%13.5+13.5)%13.5-1});cable.visible=!free;cutLab.visible=free&&t>0;
      reading.setText(`${f1(r.reading)} kg`);lW.put(V(-.32,2.1,.6),DOWN,r.W,k,`mg = ${f1(r.W)} N`);lN.put(V(.32,2.1,.6),UP,r.N,k,`N = ${f1(r.N)} N`);
      la.set(V(2.1,3,1.2),V(0,.22*P.al,0));la.label.setText(`a = ${f1(Math.abs(P.al))} m/s² ${P.al>=0?'up':'down'}`);lab.state={y:yl};return}
    // contact
    const r=M.contact(P),dir=P.side==='left'?1:-1,sm=Math.min(.5*r.a*t*t,5)*dir,w1=s1,w2=s2,x1=-w1/2+sm-.0,x2=w2/2+sm,k=2.4/Math.max(P.Fc,r.W1,r.W2,1);
    k1.position.set(x1,w1/2+.03,0);k2.position.set(x2,w2/2+.03,0);
    kl1.setText(`m₁ ${f1(P.c1)} kg`);kl1.position.set(x1,w1+.5,0);kl2.setText(`m₂ ${f1(P.c2)} kg`);kl2.position.set(x2,w2+.5,0);
    const left=P.side==='left';pusher.position.set(left?x1-w1/2-1.2:x2+w2/2+1.2,left?w1/2:w2/2,0);
    const y1=w1/2+.03,y2=w2/2+.03;
    if(left)cF.put(V(x1,y1+.18,.7),RIGHT,P.Fc,k,`F = ${f1(P.Fc)} N`);else cF.put(V(x2,y2+.18,.7),LEFT,P.Fc,k,`F = ${f1(P.Fc)} N`);
    c21.put(V(x1,y1-.15,.7),LEFT,r.C,k,`by 2 on 1: ${f1(r.C)} N`);c12.put(V(x2,y2-.15,.7),RIGHT,r.C,k,`by 1 on 2: ${f1(r.C)} N`);
    cW1.put(V(x1-.15,y1,.75),DOWN,r.W1,k*.5,`m₁g`);cN1.put(V(x1+.15,y1,.75),UP,r.W1,k*.5,`N₁`);cW2.put(V(x2-.15,y2,.75),DOWN,r.W2,k*.5,`m₂g`);cN2.put(V(x2+.15,y2,.75),UP,r.W2,k*.5,`N₂`);
    lab.state={s:sm}}
  function reset(){t=0;running=false;lab.setPlaying(false);layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(220,.12,'triangle')}
  layout();
  // ---- tap a body to list the forces on it (kept hidden while the student is still predicting them)
  const N_=v=>`${f1(v)} N`,ask=l=>l.locked,ASK=[['forces','tick your answer first']];
  const inspect=[
    {obj:book,title:'Book',read:l=>{if(ask(l))return ASK;const r=M.table(P),o=[['weight mg ↓',N_(r.W)],['normal N ↑',N_(r.N)]];if(P.Fh>0)o.push(['hand push ↓',N_(r.F)]);o.push(['net force','0 N']);return o},
     note:()=>'N and mg act on the book; their reaction pairs act on the table and the Earth.'},
    {obj:blockI,title:'Block on the slope',read:l=>{if(ask(l))return ASK;const r=M.incline(P);return[['weight mg ↓',N_(r.W)],['  along the slope',N_(r.par)],['normal N',N_(r.N)],[r.slides?'kinetic friction':'static friction',N_(r.f)],['limit μₛN',N_(r.fmax)],['acceleration',`${(+r.a).toFixed(2)} m/s²`]]}},
    {obj:blockW,title:'Block pressed on the wall',read:l=>{if(ask(l))return ASK;const r=M.wall(P);return[['weight mg ↓',N_(r.W)],['push F →',N_(r.F)],['normal N ←',N_(r.N)],['friction ↑',N_(r.f)],['limit μₛN',N_(r.fmax)]]},
     note:()=>'Friction, not the push, holds the block up.'},
    {obj:bA,title:'Block A',read:l=>{if(ask(l))return ASK;const r=M.atwood(P);return[['weight ↓',N_(r.Wa)],['tension ↑',N_(r.T)],['acceleration',`${Math.abs(r.a).toFixed(2)} m/s² ${r.a>0?'up':r.a<0?'down':''}`]]}},
    {obj:bB,title:'Block B',read:l=>{if(ask(l))return ASK;const r=M.atwood(P);return[['weight ↓',N_(r.Wb)],['tension ↑',N_(r.T)],['acceleration',`${Math.abs(r.a).toFixed(2)} m/s² ${r.a>0?'down':r.a<0?'up':''}`]]}},
    {obj:b1,title:'Block on the table',read:l=>{if(ask(l))return ASK;const r=M.table2(P);return[['weight ↓',N_(r.W1)],['normal N ↑',N_(r.N)],['tension →',N_(r.T)],[r.slides?'kinetic friction ←':'static friction ←',N_(r.f)],['acceleration',`${(+r.a).toFixed(2)} m/s²`]]}},
    {obj:b2,title:'Hanging block',read:l=>{if(ask(l))return ASK;const r=M.table2(P);return[['weight ↓',N_(r.W2)],['tension ↑',N_(r.T)],['acceleration',`${(+r.a).toFixed(2)} m/s² down`]]}},
    {obj:person,title:'Person on the scale',read:l=>{if(ask(l))return ASK;const r=M.lift(P);return[['weight mg ↓',N_(r.W)],['scale push N ↑',N_(r.N)],['scale reads',`${f1(r.reading)} kg`],['lift acceleration',`${(+P.al).toFixed(1)} m/s²`]]},
     note:()=>'The scale shows N, not your weight.'},
    {obj:kb1,title:'Block 1',read:l=>{if(ask(l))return ASK;const r=M.contact(P),o=[['weight ↓',N_(r.W1)],['normal ↑',N_(r.W1)]];if(P.side==='left')o.push(['push F →',N_(P.Fc)],['contact from 2 ←',N_(r.C)]);else o.push(['contact from 2 ←',N_(r.C)]);o.push(['acceleration',`${(+r.a).toFixed(2)} m/s²`]);return o}},
    {obj:kb2,title:'Block 2',read:l=>{if(ask(l))return ASK;const r=M.contact(P),o=[['weight ↓',N_(r.W2)],['normal ↑',N_(r.W2)]];if(P.side==='left')o.push(['contact from 1 →',N_(r.C)]);else o.push(['push F ←',N_(P.Fc)],['contact from 1 →',N_(r.C)]);o.push(['acceleration',`${(+r.a).toFixed(2)} m/s²`]);return o}}];
  return{layers:L,inspect,
    shots:{table:{pos:[0,5.2,11.5],target:[0,2,0],fov:40,drift:.05},incline:{pos:[0,5.6,17.5],target:[0,4,-1],fov:40,drift:.05},
      wall:{pos:[-1.5,4.2,11],target:[-.6,3,0],fov:42,drift:.05},atwood:{pos:[0,5.2,13.5],target:[0,5,0],fov:44,drift:.05,portrait:{pos:[0,5.2,17],target:[0,5,0],fov:60}},
      table2:{pos:[-1,4.4,13],target:[-1,2.6,0],fov:42,drift:.05},lift:{pos:[0,4,12.5],target:[0,3.4,0],fov:42,drift:.05,portrait:{pos:[0,4,15],target:[0,3.6,0],fov:62}},
      contact:{pos:[0,3.4,10],target:[0,1,0],fov:42,drift:.05}},
    onStep(){reset()},
    onLock(){vis();place()},
    onParam(k){if(k==='slow')return;if(k==='iso'||k==='parts'||k==='pairs'){vis();place();return}const was=running;if(was)go();else reset()},
    action(id){if(id==='go')go();
      else if(L[id]){P.sys=id;reset();lab.rig.go(id)}
      else if(id==='side'){P.side=P.side==='left'?'right':'left';reset()}
      else if(id==='freefall'){P.al=-M.G;go()}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    update(dt){if(!running||!lab.playing)return;t+=dt*(P.slow?.25:1);if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}place()}}}

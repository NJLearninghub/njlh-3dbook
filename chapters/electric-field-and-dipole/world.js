// World, two parts. 'charges': point charges on the x axis floating above the page; field lines traced from model.field
// (in the page plane, or in 3D), arrowheads for direction, and a draggable probe with its E arrow (to scale, capped and
// marked when too long). 'uniform': a dipole between two charged plates; forces ±qE, torque, and a release that swings it.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import {chargeBall,traceLine,coneMarkers,rod,drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.2,H=3.4,GREY='#7a705e';             // scene units per cm, height of the charge axis
const qs=q=>(q>0?'+':'−')+Math.abs(q).toFixed(1).replace(/\.0$/,'')+' μC';
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={charges:new THREE.Group(),uniform:new THREE.Group()};root.add(L.charges,L.uniform);
  // a pale board behind the figure (well behind the lines, no z-fighting)
  {const b=ink(new THREE.BoxGeometry(19,7.4,.1),{mat:fill(0xf6f1e6),shadow:false});b.position.set(0,H,-1.2);root.add(b);
   const f=ink(new THREE.BoxGeometry(19.6,.3,2),{mat:fill(0x8a8070)});f.position.set(0,.15,-1.2);root.add(f)}
  // ================= charges part =================
  const C=L.charges,balls=[0,1].map(()=>{const b=chargeBall(1,{r:.34,text:' ',labelSize:.36});C.add(b);return b});
  const lineGrp=new THREE.Group();C.add(lineGrp);const cones=coneMarkers(COL.blue,700,{r:.075,h:.22});C.add(cones);
  const probe=ink(new THREE.SphereGeometry(.16,18,12),{mat:fill(0xffc24d,.5),hull:.08});C.add(probe);
  const eA=arrow(COL.ok,{radius:.05,head:.28,text:'E'});C.add(eA,eA.label);
  const axisL=line(0x7a705e,{dashed:true,opacity:.5});axisL.setPts([V(-9,H,0),V(9,H,0)]);C.add(axisL);
  const info=label('',{size:.36});info.position.set(0,H+4.1,-1);C.add(info);
  const lmat=new THREE.LineBasicMaterial({color:COL.blue,transparent:true,opacity:.85});
  const sceneToSI=v=>[v.x/S/100,(v.y-H)/S/100,v.z/S/100];
  let cs=[],scE=1;
  const Ef=v=>{const [x,y,z]=sceneToSI(v);const e=M.field(P,x,y,z,cs);return new THREE.Vector3(e[0],e[1],e[2])};
  function traceAll(){for(const o of[...lineGrp.children]){lineGrp.remove(o);o.geometry.dispose()}cs=M.charges(P);
    const pos=cs.filter(c=>c.q>0),src=pos.length?pos:cs,sg=pos.length?1:-1,set=[];
    const near=(p,sign)=>cs.some(c=>Math.sign(c.q)===sign&&p.distanceTo(V(c.x*100*S,H,0))<.3);
    for(const c of src){const o=V(c.x*100*S,H,0),n=Math.max(4,Math.round((P.view3d?9:4)*Math.abs(c.q)*1e6));
      for(let i=0;i<n;i++){let d;if(P.view3d){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),ph=i*2.39996;d=V(r*Math.cos(ph),y,r*Math.sin(ph))}
        else{const a=2*Math.PI*(i+.5)/n;d=V(Math.cos(a),Math.sin(a),0)}
        const st=o.clone().addScaledVector(d,.36);const pts=traceLine(Ef,st,{sign:sg,ds:.07,max:520,bx:9.2,by:H+3.6,bz:P.view3d?6:.01,stop:p=>near(p,-sg)||p.y<.35||p.y>H+3.6});
        pts.unshift(o.clone().addScaledVector(d,.3));const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lmat);lineGrp.add(l);set.push([pts,sg])}}
    cones.place(set,1.6)}
  function placeCharges(){cs.forEach((c,i)=>{const b=balls[i];b.visible=true;b.position.set(c.x*100*S,H,0);b.setQ(c.q,qs(c.q*1e6))});for(let i=cs.length;i<2;i++){balls[i].visible=false;balls[i].tag.visible=false}
    axisL.visible=cs.length>1}
  const probeV=()=>V(P.px*S,H+P.py*S,(P.pz||0)*S);
  function setScale(){const e=M.mag(M.field(P,P.px/100,P.py/100,(P.pz||0)/100));scE=e>0?2/e:1}
  function placeProbe(){probe.visible=P.probe;const on=P.probe;const e=M.field(P,P.px/100,P.py/100,(P.pz||0)/100),m=M.mag(e);
    let v=V(e[0],e[1],e[2]).multiplyScalar(scE);const cap=v.length()>4;if(cap)v.setLength(4);
    probe.position.copy(probeV());eA.set(probe.position,v);eA.visible=on&&m>0;eA.label.visible=on&&m>0;eA.label.setText(`E = ${M.fmt(m)} N/C${cap?' (arrow capped)':''}`);
    info.setText(m<1?'neutral point: E = 0 here':P.cfg==='dipole'&&P.pz?'on the bisector, out of the page':'')}
  function charges(){cs=M.charges(P);placeCharges();traceAll();placeProbe()}
  const dragger=drag(lab,[{obj:probe}],{plane:new THREE.Plane(V(0,0,1),0),
    onMove(_,pt){P.px=Math.max(-45,Math.min(45,Math.round(pt.x/S)));P.py=Math.max(-16,Math.min(17,Math.round((pt.y-H)/S)));P.pz=0;
      for(const c of cs){if(Math.hypot(P.px-c.x*100,P.py)<2.5){P.py=P.py>=0?3:-3}}placeProbe()}});
  // ================= uniform-field part =================
  const U=L.uniform,plates=[];
  for(const [x,col,t] of[[-8.4,COL.red,'+ + + +'],[8.4,COL.blue,'− − − −']]){const p=ink(new THREE.BoxGeometry(.3,6.2,3),{mat:fill(col,.2)});p.position.set(x,H,0);U.add(p);plates.push(p);
    const l=label(t,{size:.34,color:x<0?'#c8433a':'#2b7de9'});l.position.set(x,H+3.5,0);U.add(l)}
  const fieldL=new THREE.Group();U.add(fieldL);
  for(const y of[-2.4,-1.2,0,1.2,2.4])for(const z of[-1,1]){const l=line(COL.blue,{opacity:.55});l.setPts([V(-8.1,H+y,z),V(8.1,H+y,z)]);fieldL.add(l);
    for(const x of[-5.5,0,5.5]){const a=arrow(COL.blue,{radius:.02,head:.2});a.set(V(x-.3,H+y,z),V(.6,0,0));fieldL.add(a)}}
  const eLab=label('',{size:.34,color:'#2b7de9'});eLab.position.set(0,H+3.5,-.8);U.add(eLab);
  const dip=new THREE.Group();dip.position.set(0,H,0);U.add(dip);const ARM=1.6;
  dip.add(rod(V(-ARM,0,0),V(ARM,0,0),.06,fill(0x9aa3aa)));
  const qp=chargeBall(1,{r:.34}),qn=chargeBall(-1,{r:.34});qp.position.x=ARM;qn.position.x=-ARM;dip.add(qp,qn);
  const pA=arrow(COL.acc,{radius:.05,head:.28,text:'p'});U.add(pA,pA.label);
  const fP=arrow(COL.ok,{radius:.055,head:.3,text:'+qE'}),fN=arrow(COL.ok,{radius:.055,head:.3,text:'−qE'});U.add(fP,fP.label,fN,fN.label);
  const arc=line(COL.acc2),arcT=label('',{size:.34,color:'#e0662a'}),thT=label('',{size:.32,color:GREY});U.add(arc,arcT,thT);
  const ref=line(0x7a705e,{dashed:true,opacity:.6});ref.setPts([V(0,H,0),V(3,H,0)]);U.add(ref);
  let th=P.th,w=0,running=false,t=0,txT=1;const rad=d=>d*Math.PI/180;
  function placeDip(){const a=rad(th),c=Math.cos(a),s=Math.sin(a);dip.rotation.z=a;
    const tp=V(ARM*c,H+ARM*s,0),tn=V(-ARM*c,H-ARM*s,0),fl=.35*P.E0;fP.set(tp,V(fl,0,0));fN.set(tn,V(-fl,0,0));
    pA.set(V(-.9*c,H-.9*s,.45),V(1.8*c,1.8*s,0));
    const tau=M.torque(P,th),pts=[],r=2.3,n=28,a0=0,a1=a;for(let i=0;i<=n;i++){const q=a0+(a1-a0)*i/n;pts.push(V(r*Math.cos(q),H+r*Math.sin(q),0))}
    arc.setPts(pts);const qm=a/2;thT.position.set(2.9*Math.cos(qm),H+2.9*Math.sin(qm),0);
    const txt=!running||txT>=.12;if(txt){txT=0;const d=((th%360)+540)%360-180;thT.setText(`θ = ${Math.abs(d).toFixed(0)}°`);arcT.setText(`τ = pE sin θ = ${M.fmt(Math.abs(tau))} N·m`);
      eLab.setText(`uniform field E = ${P.E0} × 10⁴ N/C →`)}
    arcT.position.set(0,H-3.4,0);lab.state={part:'uniform',th}}
  function setGraph(){const g=lab.graph;if(P.part!=='uniform'||!P.graph){g.show(false);return}
    g.set([{key:'th',label:'θ',unit:'°',color:'acc',range:180},{key:'U',label:'U',unit:'J',color:'acc2',range:()=>M.pSI(P)*M.ESI(P)*1.1}],{title:'Angle and energy of the dipole',window:8,xlabel:'t (s)'});g.show(true)}
  function stopSwing(){running=false;lab.setPlaying(false);w=0;t=0;lab.graph.clear()}
  function go(){th=P.th;w=0;t=0;running=true;lab.setPlaying(true);lab.graph.clear();lab.beep(300,.1,'triangle')}
  function advance(h){const n=Math.ceil(h/.002),dh=h/n,k=M.pSI(P)*M.ESI(P)/M.I;for(let i=0;i<n;i++){const acc=-k*Math.sin(rad(th))-M.DAMP*w;w+=acc*dh;th+=w*dh*180/Math.PI;t+=dh}}
  // ================= common =================
  function refresh(){const u=P.part==='uniform';if(!u){lab.state={part:'charges'};charges()}else{if(!running)th=P.th;placeDip()}setGraph()}
  refresh();
  const shot=(pos,target,fov,pp,pf=60)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{board:shot([0,H+1.2,16.5],[0,H,0],44,[0,H+1,27]),angle:shot([9,H+4,13],[0,H,0],42,[13,H+6,22])},
    onStep(s){stopSwing();if(P.part==='charges'){setScale()}refresh()},
    onParam(k){if(k==='graph'){setGraph();return}
      if(P.part==='uniform'){if(k==='th'){stopSwing();th=P.th}placeDip();return}
      if(k==='probe'){placeProbe();return}
      if(k==='rp'){if(P.pz){P.pz=P.rp;P.px=0;P.py=0}else if(P.py===0&&P.px!==0){P.px=Math.sign(P.px)*P.rp}setScale();placeProbe();return}
      if(k==='q'||k==='d'||k==='view3d')charges()},
    action(id){if(id==='cfg'){const o=['single','neg','dipole','like','unequal'];P.cfg=o[(o.indexOf(P.cfg)+1)%o.length];setScale();charges()}
      else if(id==='flip'){const m={single:'neg',neg:'single'};if(m[P.cfg]){P.cfg=m[P.cfg];charges()}else{P.cfg=P.cfg==='like'?'dipole':P.cfg==='dipole'?'like':P.cfg;charges()}}
      else if(id==='axis'){P.px=P.rp;P.py=0;P.pz=0;setScale();placeProbe()}
      else if(id==='bisector'){P.px=0;P.py=0;P.pz=P.rp;placeProbe()}
      else if(id==='go'){if(P.part==='uniform')go()}},
    play(){if(P.part!=='uniform')return;if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(P.part!=='uniform'||!running||!lab.playing)return;txT+=dt;advance(Math.min(dt,.05));placeDip();
      if(lab.graph.on)lab.graph.push(t,{th:((th%360)+540)%360-180,U:M.energy(P,th)})}}}

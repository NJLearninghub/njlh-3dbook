// World: a dipole on a vertical pivot between two pole blocks (or two charged plates) that make a uniform field along +x.
// θ is the angle of the dipole axis from the field, turning anticlockwise seen from above. The forces on the two ends are drawn equal and
// opposite (fixed length: their size is qB or qE, the pole strength is not a separate quantity here). Behind it, U(θ) = −mB cos θ with a dot.
// "Let go" integrates I θ'' = −mB sin θ (model.js, Runge–Kutta, light damping) in real seconds; the picture is slowed so a swing takes
// about 1.2 s, and the label says by how much. The measured period is the time between upward crossings of the rest position.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {wire,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const red=fill(COL.red,.15),blue=fill(COL.blue,.15),grey=fill(0x9a917f),cu=fill(0xb87333,.12),GREEN=0x2f9e57;
  // ── field makers: pole blocks (B) or plates (E) ──
  const mag=new THREE.Group(),ele=new THREE.Group();root.add(mag,ele);
  {const n=ink(new THREE.BoxGeometry(1.2,2.2,6.4),{mat:red});n.position.set(-5.2,0,0);const s=ink(new THREE.BoxGeometry(1.2,2.2,6.4),{mat:blue});s.position.set(5.2,0,0);mag.add(n,s);
    for(const [t,x] of[['N',-5.2],['S',5.2]]){const l=label(t,{size:.55,color:'#ffffff',bg:'rgba(0,0,0,0)'});l.position.set(x,1.3,0);mag.add(l)}
    const pp=ink(new THREE.BoxGeometry(.16,2.2,6.4),{mat:fill(COL.red,.1)});pp.position.set(-4.7,0,0);const pm=ink(new THREE.BoxGeometry(.16,2.2,6.4),{mat:fill(COL.blue,.1)});pm.position.set(4.7,0,0);ele.add(pp,pm);
    for(const [t,x,c] of[['+ + +',-4.7,'#c8433a'],['− − −',4.7,'#2b7de9']]){const l=label(t,{size:.42,color:c});l.position.set(x,1.45,0);ele.add(l)}}
  const fieldSet=(g,c,x0)=>{const segs=[],cl=[];for(const y of[-.5,.55])for(const z of[-2.6,-1.3,0,1.3,2.6])segs.push([V(-x0,y,z),V(x0,y,z)]);
    for(const [a,b] of segs){const l=line(c,{opacity:.4});l.setPts([a,b]);g.add(l);cl.push([[a,b],1])}const k=coneMarkers(c,segs.length*4,{r:.06,h:.18});k.place(cl,2.3);g.add(k)};
  fieldSet(mag,COL.blue,4.5);fieldSet(ele,GREEN,4.5);
  const fLab=label('',{size:.3,color:'#2b7de9'});fLab.position.set(3.0,-1.05,3.3);root.add(fLab);
  // ── the dipole on its pivot ──
  const pin=ink(new THREE.CylinderGeometry(.05,.05,1.6,10),{mat:grey});pin.position.y=-.55;root.add(pin);
  const dip=new THREE.Group();root.add(dip);
  const bar=new THREE.Group(),sol=new THREE.Group(),ed=new THREE.Group();dip.add(bar,sol,ed);
  {const n=ink(new THREE.BoxGeometry(1.2,.36,.42),{mat:red});n.position.x=.6;const s=ink(new THREE.BoxGeometry(1.2,.36,.42),{mat:blue});s.position.x=-.6;bar.add(n,s);
    const pts=[];for(let i=0;i<=360;i++){const u=i/360,a=u*10*2*Math.PI;pts.push(V(-1.2+2.4*u,.3*Math.sin(a),.3*Math.cos(a)))}sol.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),pts.length,.035,6,false),cu));
    const core=ink(new THREE.CylinderGeometry(.22,.22,2.4,16),{mat:fill(0xd8d0bf)});core.rotation.z=Math.PI/2;sol.add(core);
    const rod=ink(new THREE.CylinderGeometry(.04,.04,2.4,8),{mat:grey});rod.rotation.z=Math.PI/2;ed.add(rod);
    const qp=ink(new THREE.SphereGeometry(.26,20,14),{mat:red});qp.position.x=1.2;const qn=ink(new THREE.SphereGeometry(.26,20,14),{mat:blue});qn.position.x=-1.2;ed.add(qp,qn)}
  const endN=label('N',{size:.3,color:'#c8433a'}),endS=label('S',{size:.3,color:'#2b7de9'});root.add(endN,endS);
  const mA=arrow(COL.acc,{radius:.05,head:.28,text:'m'});root.add(mA,mA.label);
  const f1=arrow(COL.red,{radius:.045,head:.26,text:'F'}),f2=arrow(COL.red,{radius:.045,head:.26,text:'F'});root.add(f1,f1.label,f2,f2.label);
  const ref=line(0x7a705e,{dashed:true,opacity:.6});ref.setPts([V(0,.02,0),V(2.2,.02,0)]);root.add(ref);
  const arc=line(COL.acc2,{dashed:true,opacity:.8});root.add(arc);
  const thL=label('',{size:.3,color:'#e0662a'}),tauL=label('',{size:.32,color:'#c8433a'}),slowL=label('',{size:.24,color:'#5b544a'});
  tauL.position.set(-1.6,-1.05,3.3);slowL.position.set(0,-1.6,3.3);root.add(thL,tauL,slowL);
  // ── energy curve U(θ) ──
  const plot=new THREE.Group();plot.position.set(0,0,-3.7);root.add(plot);const X=th=>-3+6*th/360,Y0=3.1,AMP=1;
  {const ax=line(0x2f2b26,{opacity:.7});ax.setPts([V(-3,Y0,0),V(3.2,Y0,0)]);const ay=line(0x2f2b26,{opacity:.7});ay.setPts([V(-3,Y0-1.25,0),V(-3,Y0+1.35,0)]);plot.add(ax,ay);
    const c=[];for(let d=0;d<=360;d+=3)c.push(V(X(d),Y0-AMP*Math.cos(d*Math.PI/180),0));const cv=line(COL.acc2);cv.setPts(c);plot.add(cv);
    for(const [t,x,y] of[['U',-3.25,Y0+1.35],['0°',-3,Y0-1.5],['180°',0,Y0-1.5],['360°',3,Y0-1.5],['unstable',0,Y0+1.35],['stable',-2.15,Y0-1.05],]){const l=label(t,{size:.24,color:'#5b544a'});l.position.set(x,y,0);plot.add(l)}}
  const uL=label('',{size:.24,color:'#5b544a'});uL.position.set(2.1,Y0+1.35,0);plot.add(uL);
  const dot=ink(new THREE.SphereGeometry(.12,16,12),{mat:fill(COL.acc,.2)});plot.add(dot);
  // ── state ──
  let s={th:0,w:0},running=false,tp=0,lastPhi=null,cross=[],slow=1,txT=1,syT=0;lab.state={Tm:null};
  const rad=d=>d*Math.PI/180,wrap=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI};
  const el=()=>P.mode==='electric',Jkg=()=>P.J*1e-6;
  function look(){bar.visible=P.mode==='magnet';sol.visible=P.mode==='solenoid';ed.visible=el();mag.visible=!el();ele.visible=el();
    const m=M.mom(P),B=M.fld(P);fLab.setText(el()?`E = ${M.fmt(B)} N/C →`:`B = ${M.fmt(B)} T →`);
    mA.label.setText?.(el()?'p':'m');uL.setText(el()?'U = −pE cos θ':'U = −mB cos θ');f1.label.setText?.(el()?'+qE':'F');f2.label.setText?.(el()?'−qE':'F');
    const T0=M.period(Jkg(),Math.abs(m),B);slow=isFinite(T0)&&T0>0?Math.max(1,1.2/T0):1}
  function pose(thDeg){const a=rad(thDeg),c=Math.cos(a),sn=Math.sin(a),u=V(c,0,-sn);dip.rotation.y=a;
    const m=M.mom(P),sg=m<0?-1:1,ends=[u.clone().multiplyScalar(1.25),u.clone().multiplyScalar(-1.25)];
    const pole=sg>0?ends:[ends[1],ends[0]];endN.position.copy(pole[0]).add(V(0,.45,0));endS.position.copy(pole[1]).add(V(0,.45,0));endN.visible=endS.visible=!el()&&m!==0;
    mA.set(V(0,.5,0).addScaledVector(u,-sg*.95),u.clone().multiplyScalar(sg*1.9));mA.visible=mA.label.visible=m!==0;
    const fl=m===0?0:1.3;f1.set(pole[0].clone().add(V(0,.05,0)),V(fl,0,0));f2.set(pole[1].clone().add(V(0,.05,0)),V(-fl,0,0));
    const d=((thDeg%360)+540)%360-180,pts=[];for(let i=0;i<=32;i++){const q=rad(d)*i/32;pts.push(V(1.7*Math.cos(q),.02,-1.7*Math.sin(q)))}arc.setPts(pts);
    thL.position.set(2.15*Math.cos(rad(d/2)),.3,-2.15*Math.sin(rad(d/2)));
    const t=((thDeg%360)+360)%360;dot.position.set(X(t),Y0-AMP*Math.cos(rad(t)),.02)}
  function texts(thDeg){const m=M.mom(P),B=M.fld(P),d=((thDeg%360)+540)%360-180;thL.setText(`θ = ${Math.abs(d).toFixed(0)}°`);
    tauL.setText(`τ = ${el()?'pE':'mB'} sin θ = ${M.fmt(Math.abs(M.torque(m,B,thDeg)))} N m`);
    slowL.setText(running&&slow>1.05?`shown ${slow<10?slow.toFixed(1):Math.round(slow)}× slower than real time`+(lab.state.Tm?` · measured T = ${M.fmt(lab.state.Tm)} s`:''):'')}
  function setGraph(on){const g=lab.graph;if(!on){g.show(false);return}const T0=M.period(Jkg(),Math.abs(M.mom(P)),M.fld(P));
    g.set([{key:'th',label:'θ',unit:'°',color:'acc',range:180}],{title:'Angle of the swinging dipole',window:isFinite(T0)?Math.max(4*T0,.2):4,xlabel:'t (s, real time)'});g.show(true)}
  function stop(){running=false;lab.setPlaying(false)}
  function go(){if(el()||M.mom(P)===0)return;s={th:rad(P.th),w:0};running=true;tp=0;lastPhi=null;cross=[];lab.state={Tm:null};look();setGraph(true);lab.graph.clear();lab.setPlaying(true);lab.beep?.(300,.1,'triangle')}
  function refresh(){look();pose(P.th);texts(P.th)}
  refresh();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([0,7.2,10.5],[0,.6,-.6],46,[0,11,17])},
    onStep(){stop();lab.state={Tm:null};setGraph(false);refresh()},
    onParam(k){if(k==='th'){stop();setGraph(false)}else lab.state={Tm:null};refresh()},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];stop();setGraph(false);lab.state={Tm:null};refresh()}
      else if(id==='release')go();lab.ui?.sync?.()},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const m=M.mom(P),B=M.fld(P),J=Jkg(),T0=M.period(J,Math.abs(m),B),h=Math.min(dt,.05)/slow;
      M.swing(s,J,m,B,h,.3/T0);tp+=h;const eq=m<0?Math.PI:0,phi=wrap(s.th-eq);
      if(lastPhi!=null&&lastPhi<0&&phi>=0&&Math.abs(phi)<1){const tc=tp-h*phi/(phi-lastPhi);cross.push(tc);if(cross.length>1)lab.state={Tm:cross.at(-1)-cross.at(-2)}}lastPhi=phi;
      let d=s.th*180/Math.PI;d=((d%360)+360)%360;P.th=Math.round(d*10)/10%360;pose(d);txT+=dt;if(txT>.1){txT=0;texts(d)}
      if(lab.graph.on)lab.graph.push(tp,{th:((d%360)+540)%360-180});
      syT+=dt;if(syT>.15){syT=0;lab.ui?.sync?.()}
      if(Math.abs(phi)<rad(.3)&&Math.abs(s.w)*T0<.01){P.th=eq?180:0;stop();pose(P.th);texts(P.th);lab.ui?.sync?.()}}}}

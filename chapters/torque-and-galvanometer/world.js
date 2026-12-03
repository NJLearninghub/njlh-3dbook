// World: three benches. Wire: a copper rod across a field (into the board) with the magnetic force and the weight drawn to scale with
// each other. Coil: a square coil on a vertical axle between N and S poles; the four side forces come from model.js (F = N I dl × B),
// and "Let go" swings it with τ = −mB sin θ (time scaled for viewing). Galvanometer: curved poles and an iron core make a radial
// field; the coil and pointer turn to φ = NAB I/k from model.js (pointer stops at ±60°).
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {wire,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const cu=fill(0xb87333,.12),red=fill(COL.red,.15),blue=fill(COL.blue,.15),grey=fill(0x9a917f);
  const fieldLines=(g,segs,every=2)=>{const cl=[];for(const [a,b] of segs){const l=line(COL.blue,{opacity:.4});l.setPts([a,b]);g.add(l);cl.push([[a,b],1])}
    const c=coneMarkers(COL.blue,segs.length*4,{r:.06,h:.18});c.place(cl,every);g.add(c)};
  const ghost=(c,op)=>{const m=fill(c,.1);m.transparent=true;m.opacity=op;m.depthWrite=false;return m};
  // ── wire bench ──
  const wb=new THREE.Group();root.add(wb);
  {const s=ink(new THREE.BoxGeometry(7.4,3.2,.5),{mat:blue});s.position.set(0,.4,-2.5);wb.add(s);const sl=label('S',{size:.5,color:'#ffffff',bg:'rgba(0,0,0,0)'});sl.position.set(-3.2,1.6,-2.2);wb.add(sl);
    const n=new THREE.Mesh(new THREE.BoxGeometry(7.4,3.2,.5),ghost(COL.red,.13));n.position.set(0,.4,2.5);wb.add(n);const nl=label('N (front)',{size:.3,color:'#c8433a'});nl.position.set(-2.9,2.2,2.5);wb.add(nl);
    const segs=[];for(const x of[-2.7,-1.35,0,1.35,2.7])for(const y of[-.7,1.3])segs.push([V(x,y,2.1),V(x,y,-2.1)]);fieldLines(wb,segs,2.2);
    for(const x of[-2.9,2.9]){const p=ink(new THREE.CylinderGeometry(.08,.08,2.1,10),{mat:grey});p.position.set(x,-1.05,0);wb.add(p);const st=ink(new THREE.BoxGeometry(.4,.12,.4),{mat:grey});st.position.set(x,.95,0);wb.add(st)}}
  const rodG=new THREE.Group();wb.add(rodG);{const r=ink(new THREE.CylinderGeometry(.08,.08,6.6,16),{mat:cu});r.rotation.z=Math.PI/2;rodG.add(r);const a=arrow(COL.acc2,{radius:.035,head:.24,text:'I'});a.set(V(-1.6,.32,0),V(1.4,0,0));rodG.add(a,a.label)}
  const fW=arrow(COL.red,{radius:.05,head:.3,text:'F = ILB'}),gW=arrow(0x5b544a,{radius:.05,head:.3,text:'mg'});wb.add(fW,fW.label,gW,gW.label);
  const bWl=label('B (into the board)',{size:.26,color:'#2b7de9'});bWl.position.set(2.4,2.35,0);wb.add(bWl);
  let ry=0;
  // ── coil bench ──
  const lb=new THREE.Group();root.add(lb);
  {const n=ink(new THREE.BoxGeometry(1.2,3.6,3.2),{mat:red});n.position.set(-4.3,0,0);const s=ink(new THREE.BoxGeometry(1.2,3.6,3.2),{mat:blue});s.position.set(4.3,0,0);lb.add(n,s);
    for(const [t,x] of[['N',-4.3],['S',4.3]]){const l=label(t,{size:.5,color:'#ffffff',bg:'rgba(0,0,0,0)'});l.position.set(x,0,1.7);lb.add(l)}
    const segs=[];for(const y of[-1.3,1.3])for(const z of[-1.3,1.3])segs.push([V(-3.6,y,z),V(3.6,y,z)]);segs.push([V(-3.6,0,1.3),V(3.6,0,1.3)],[V(-3.6,0,-1.3),V(3.6,0,-1.3)]);fieldLines(lb,segs,2.4);
    const ax=ink(new THREE.CylinderGeometry(.035,.035,5.4,8),{mat:grey});lb.add(ax);
    const bl=label('B',{size:.36,color:'#2b7de9'});bl.position.set(3.2,1.75,1.3);lb.add(bl)}
  const coilG=new THREE.Group();lb.add(coilG);let coilWire=null;
  const coilCones=coneMarkers(COL.acc2,8,{r:.08,h:.24});coilG.add(coilCones);
  const mA=arrow(COL.acc,{radius:.05,head:.3,text:'m'});coilG.add(mA,mA.label);
  const fA=[0,1,2,3].map(()=>{const a=arrow(COL.red,{radius:.04,head:.26});lb.add(a);return a});
  const thL=label('',{size:.3}),tauL=label('',{size:.3,color:'#c8433a'});thL.position.set(0,3.05,0);tauL.position.set(0,2.6,0);lb.add(thL,tauL);
  const arc=line(COL.acc,{dashed:true,opacity:.7});lb.add(arc);
  let geomKey='',fref=1,omega=0,swing=false,tSync=0;
  function coilGeom(){const k=P.a+','+P.b;if(k===geomKey)return;geomKey=k;if(coilWire){coilG.remove(coilWire);coilWire.traverse(o=>o.geometry?.dispose?.())}
    const h=P.a/10,w=P.b/10,c=[V(0,-h,w),V(0,-h,-w),V(0,h,-w),V(0,h,w)];coilWire=wire([...c,c[0]],.06,cu);coilG.add(coilWire);
    coilCones.place(c.map((p,i)=>{const q=c[(i+1)%4];return[[p.clone().lerp(q,.45),p.clone().lerp(q,.55)],1]}),.01)}
  function coilPose(){coilG.rotation.y=P.th*Math.PI/180;mA.set(V(0,0,0),V(1.9,0,0));
    const c=M.coil(P),S=c.S;S.forEach((s,i)=>{const F=V(...s.F),Lf=F.length();const r=V(...s.r).multiplyScalar(20);fA[i].set(r,Lf>1e-9?F.multiplyScalar(Math.min(2.6,1.5*Lf/fref)/Lf):V(0,0,0))});
    const pts=[];const t=P.th*Math.PI/180;for(let i=0;i<=40;i++){const u=t*i/40;pts.push(V(1.2*Math.cos(u),2.2,-1.2*Math.sin(u)))}arc.setPts(pts)}
  // ── galvanometer bench ──
  const gb=new THREE.Group();root.add(gb);
  {const sect=(c0)=>{const s=new THREE.Shape(),r1=1.35,r2=2.2,a0=c0-.95,a1=c0+.95;s.absarc(0,0,r2,a0,a1,false);s.absarc(0,0,r1,a1,a0,true);s.closePath();
      const g=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false,curveSegments:24});g.rotateX(-Math.PI/2);g.translate(0,-1.3,0);return g};
    const n=ink(sect(Math.PI),{mat:red}),s=ink(sect(0),{mat:blue});gb.add(n,s);
    const nb=ink(new THREE.BoxGeometry(.9,2.6,2.4),{mat:red});nb.position.set(-2.55,0,0);const sb=ink(new THREE.BoxGeometry(.9,2.6,2.4),{mat:blue});sb.position.set(2.55,0,0);gb.add(nb,sb);
    for(const [t,x] of[['N',-2.55],['S',2.55]]){const l=label(t,{size:.45,color:'#ffffff',bg:'rgba(0,0,0,0)'});l.position.set(x,0,1.3);gb.add(l)}
    const core=ink(new THREE.CylinderGeometry(.82,.82,2.6,32),{mat:fill(0x8f8a80)});gb.add(core);
    const segs=[];for(const y of[-.75,.75])for(const a of[-.6,0,.6]){segs.push([V(-1.33*Math.cos(a),y,1.33*Math.sin(a)),V(-.86*Math.cos(a),y,.86*Math.sin(a))]);segs.push([V(.86*Math.cos(a),y,.86*Math.sin(a)),V(1.33*Math.cos(a),y,1.33*Math.sin(a))])}
    fieldLines(gb,segs,.3);
    const sc=[];for(let i=0;i<=60;i++){const a=(-60+2*i)*Math.PI/180;sc.push(V(2.5*Math.sin(a),1.9,2.5*Math.cos(a)))}const scl=line(0x2f2b26);scl.setPts(sc);gb.add(scl);
    const tk=[];for(let d=-60;d<=60;d+=10){const a=d*Math.PI/180,r0=d%30?2.42:2.36;tk.push(V(r0*Math.sin(a),1.9,r0*Math.cos(a)),V(2.5*Math.sin(a),1.9,2.5*Math.cos(a)))}
    gb.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:0x2f2b26})));
    for(let d=-60;d<=60;d+=30){const a=d*Math.PI/180,l=label(String(d)+'°',{size:.2,color:'#5b544a'});l.position.set(2.8*Math.sin(a),1.95,2.8*Math.cos(a));gb.add(l)}
    const sp=[];for(let i=0;i<=120;i++){const u=i/120,a=u*5*2*Math.PI,r=.12+.33*u;sp.push(V(r*Math.cos(a),1.72,r*Math.sin(a)))}const spr=line(0x6b6459);spr.setPts(sp);gb.add(spr)}
  const gCoil=new THREE.Group();gb.add(gCoil);
  {gCoil.add(wire([V(-1.08,-1.5,0),V(1.08,-1.5,0),V(1.08,1.5,0),V(-1.08,1.5,0),V(-1.08,-1.5,0)],.07,cu));
    const pt=ink(new THREE.BoxGeometry(.05,.03,2.45),{mat:fill(COL.red,.3)});pt.position.set(0,1.9,1.22);gCoil.add(pt);
    const st=ink(new THREE.CylinderGeometry(.04,.04,.4,8),{mat:grey});st.position.set(0,1.7,0);gCoil.add(st)}
  const gL=label('',{size:.3}),gM=label('',{size:.26,color:'#5b544a'});gL.position.set(0,2.75,0);gM.position.set(0,-2.05,1.3);gb.add(gL,gM);
  let phi=0,phiV=0;
  // ── shared ──
  let dirty=true,tT=1;
  const f=M.fmt;
  function layout(){wb.visible=P.mode==='wire';lb.visible=P.mode==='loop';gb.visible=P.mode==='galvo';coilGeom();coilPose();dirty=true}
  function mark(){fref=Math.max(M.coil(P).Fside,1e-9)}
  function wirePose(){const w=M.wireF(P),Lf=1.6*w.F/w.W;fW.set(V(.9,ry,0),V(0,Math.min(3.2,Lf),0));gW.set(V(-.9,ry,0),V(0,-1.6,0))}
  const meter=()=>Object.entries(M.METERS).find(([,v])=>Object.keys(v).every(k=>P[k]===v[k]))?.[0];
  function texts(){if(P.mode==='loop'){const c=M.coil(P);thL.setText(`θ = ${f(Math.round(P.th))}°`);tauL.setText(`τ = NIAB sin θ = ${f(c.tauMag)} N m`)}
    else if(P.mode==='galvo'){const q=M.galvo(P);gL.setText(`I = ${f(P.gI)} mA → φ = ${f(q.phiDeg)}°${Math.abs(q.phiDeg)>60?' (off scale)':''}`);const mt=meter();gM.setText(`${mt?'Meter '+mt+': ':''}N = ${P.gN}, A = ${f(P.gA)} cm², B = ${f(P.gB)} T, R = ${f(P.Rg)} Ω`)}
    dirty=false}
  layout();mark();texts();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{wire:shot([3.2,3,10.5],[0,.3,0],48,[4.5,4,16]),loop:shot([5.5,4.2,9.5],[0,.3,0],50,[8,6,14.5]),galvo:shot([3.4,5.2,8.2],[0,.6,0],48,[5,7.5,12.5])},
    onStep(){swing=false;omega=0;layout();mark();texts()},
    onParam(k){if(k==='th'){swing=false;omega=0}if(k==='I'||k==='N'||k==='B')mark();layout()},
    action(id){if(id==='mode'){const o=M.MODES;P.mode=o[(o.indexOf(P.mode)+1)%o.length];swing=false;layout();mark()}
      else if(id==='release'&&P.mode==='loop'){swing=true;omega=0;lab.setPlaying(true)}
      else if(id==='M1'||id==='M2')Object.assign(P,M.METERS[id]);
      dirty=true;lab.ui?.sync?.()},
    play(){if(P.mode==='loop')this.action('release');else lab.setPlaying(!lab.playing)},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}const h=Math.min(dt,.05);
      if(P.mode==='wire'){const w=M.wireF(P),tg=Math.abs(w.net)<.01*w.W?.45:w.net>0?.9:0;ry+=(tg-ry)*Math.min(1,4*h);rodG.position.y=ry;wirePose()}
      else if(P.mode==='loop'&&swing&&lab.playing){const c=M.coil(P),K=c.m*P.B>0?6.3:0;let t=P.th*Math.PI/180;
        for(let i=0;i<4;i++){omega+=(-K*Math.sin(t)-1.1*omega)*h/4;t+=omega*h/4}
        let d=t*180/Math.PI;d=((d%360)+360)%360;if(d>359.95)d=0;P.th=d;coilPose();dirty=true;tSync+=h;if(tSync>.15){tSync=0;lab.ui?.sync?.()}
        if(Math.abs(omega)<.01&&(d<.3||d>359.7)){P.th=0;swing=false;lab.setPlaying(false);coilPose();lab.ui?.sync?.()}}
      else if(P.mode==='galvo'){const q=M.galvo(P),tg=Math.max(-60,Math.min(60,q.phiDeg))*Math.PI/180;phiV+=(40*(tg-phi)-8*phiV)*h;phi+=phiV*h;gCoil.rotation.y=-phi}}}}

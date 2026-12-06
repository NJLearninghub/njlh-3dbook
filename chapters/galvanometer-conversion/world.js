// World: a circuit lying on the drafting table. Ammeter mode: cell E — resistor R — the meter (galvanometer G with the shunt S in
// a side branch). Voltmeter mode: cell E — R₁ — R₂, and the voltmeter (G in series with R) in the side branch across R₂.
// Moving dots show the current: their speed is proportional to the current in that wire (with a small floor so a tiny current
// still creeps), so the share through the coil and through the shunt can be compared by eye.
import * as THREE from 'three';
import {ink,fill,label,line,canvasTex,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,z,y=.06)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={circuit:new THREE.Group(),flow:new THREE.Group()};root.add(L.circuit,L.flow);
  // ---- parts
  function resistor(color){const g=new THREE.Group();const b=ink(new THREE.CylinderGeometry(.16,.16,1.1,16),{mat:fill(0xe8dcc0),thr:40});b.rotation.x=Math.PI/2;b.position.y=.2;g.add(b);
    for(const z of [-.3,-.1,.12])  {const r=new THREE.Mesh(new THREE.CylinderGeometry(.165,.165,.07,16),new THREE.MeshBasicMaterial({color}));r.rotation.x=Math.PI/2;r.position.set(0,.2,z);g.add(r)}
    g.label=label('',{size:.7});return g}
  function cell(){const g=new THREE.Group();const a=ink(new THREE.BoxGeometry(.7,.36,.08),{mat:fill(0x2a2723),thr:40});a.position.set(0,.18,-.08);
    const b=ink(new THREE.BoxGeometry(.4,.36,.14),{mat:fill(0x2a2723),thr:40});b.position.set(0,.18,.1);g.add(a,b);g.label=label('',{size:.7});return g}
  // the meter: a box with a dial (scale drawn on a texture) and a needle
  const meter=new THREE.Group();const box=ink(new THREE.BoxGeometry(1.5,.5,1.2),{mat:fill(0xf4efe4),thr:30});box.position.y=.25;meter.add(box);
  let dialTex=null;const dial=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.9),new THREE.MeshBasicMaterial({transparent:true}));dial.rotation.x=-Math.PI/2;dial.position.set(0,.505,-.08);meter.add(dial);
  function drawDial(top,unit){dialTex?.dispose();dialTex=canvasTex(512,360,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.strokeStyle='#1d1b18';g.lineWidth=5;
      const cx=w/2,cy=h-40,r=260;g.beginPath();g.arc(cx,cy,r,Math.PI*1.25,Math.PI*1.75);g.stroke();g.font='bold 30px Georgia';g.fillStyle='#1d1b18';g.textAlign='center';
      for(let i=0;i<=5;i++){const a=Math.PI*1.25+i/5*Math.PI*.5,x=Math.cos(a),y=Math.sin(a);g.beginPath();g.moveTo(cx+x*r,cy+y*r);g.lineTo(cx+x*(r-28),cy+y*(r-28));g.stroke();
        const t=top*i/5;g.fillText(i===0?'0':(+t.toPrecision(3)).toString(),cx+x*(r-62),cy+y*(r-62)+10)}
      g.font='italic bold 40px Georgia';g.fillText(unit,cx,cy-60)});dial.material.map=dialTex;dial.material.needsUpdate=true}
  const needle=new THREE.Group();const nd=new THREE.Mesh(new THREE.BoxGeometry(.025,.02,.62),new THREE.MeshBasicMaterial({color:COL.red}));nd.position.z=-.31;needle.add(nd);
  needle.position.set(0,.52,.32);meter.add(needle);const mL=label('',{size:.7}),rdL=label('',{size:.75,color:'#c8433a'});
  const R1=resistor(0xc8433a),R2=resistor(0x2b7de9),SH=resistor(0x7b4dff),E=cell();
  L.circuit.add(meter,R1,R2,SH,E,mL,rdL,R1.label,R2.label,SH.label,E.label);
  // ---- wires: main loop and side branch
  const XL=-4,XR=3.6,XB=5.6,ZT=-2.2,ZB=2.2,ZA=-1.1,ZC=1.1;
  const main=line(COL.ink),branch=line(COL.ink);L.circuit.add(main,branch);
  main.setPts([V(XL,ZT),V(XR,ZT),V(XR,ZB),V(XL,ZB),V(XL,ZT)]);branch.setPts([V(XR,ZA),V(XB,ZA),V(XB,ZC),V(XR,ZC)]);
  const joints=[V(XR,ZA),V(XR,ZC)].map(p=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:COL.ink}));s.position.copy(p);L.circuit.add(s);return s});
  // ---- current dots on three paths: main loop (outside the branch region), the right-hand stretch between the joints, and the branch
  function path(pts){const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=pts[i].distanceTo(pts[i-1]);seg.push(d);tot+=d}
    return{pts,seg,tot,at(s){s=((s%tot)+tot)%tot;for(let i=0;i<seg.length;i++){if(s<=seg[i])return pts[i].clone().lerp(pts[i+1],s/seg[i]);s-=seg[i]}return pts[pts.length-1].clone()}}}
  const pMain=path([V(XR,ZC),V(XR,ZB),V(XL,ZB),V(XL,ZT),V(XR,ZT),V(XR,ZA)]),pMid=path([V(XR,ZA),V(XR,ZC)]),pBr=path([V(XR,ZA),V(XB,ZA),V(XB,ZC),V(XR,ZC)]);
  const dots=(n,p,color)=>{const arr=[];for(let i=0;i<n;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),fill(color,.8));d.position.copy(p.at(i/n*p.tot));L.flow.add(d);arr.push(d)}return{arr,p,s:0,n}};
  const dM=dots(22,pMain,COL.acc2),dMid=dots(4,pMid,COL.acc2),dB=dots(8,pBr,COL.acc2);
  let topShown=null;
  function place(){const A=P.mode==='A';
    // main loop: cell on the left, R (or R₁) on top; the right-hand stretch holds the meter (A) or R₂ (V); the branch holds S (A) or meter + R (V)
    E.position.set(XL,0,0);E.rotation.y=Math.PI/2;E.label.setText(`E = ${A?P.E:P.E2} V`);E.label.position.set(XL-.9,.6,0);
    R1.position.set(0,0,ZT);R1.rotation.y=Math.PI/2;R1.label.setText(A?`R = ${P.R} Ω`:`R₁ = ${M.fR(P.R1*1000)}`);R1.label.position.set(0,.75,ZT-.55);
    if(A){meter.position.set(XR,0,0);R2.visible=R2.label.visible=false;SH.visible=SH.label.visible=P.shunt;branch.visible=P.shunt;joints.forEach(j=>j.visible=P.shunt);
      SH.position.set(XB,0,0);SH.rotation.y=0;SH.label.setText(`S = ${M.fR(P.S)}`);SH.label.position.set(XB+.95,.6,0)}
    else{R2.visible=R2.label.visible=true;R2.position.set(XR,0,0);R2.rotation.y=0;R2.label.setText(`R₂ = ${M.fR(P.R2*1000)}`);R2.label.position.set(XR-1,.6,0);
      meter.position.set(XB,0,.25);SH.visible=SH.label.visible=true;branch.visible=true;joints.forEach(j=>j.visible=true);SH.position.set(XB,0,-.75);SH.rotation.y=0;SH.label.setText(`R = ${M.fR(P.Rs)}`);SH.label.position.set(XB+1,.6,-.75)}
    mL.setText(`G = ${P.G} Ω, full scale ${P.Ig} mA`);mL.position.copy(meter.position).add(new THREE.Vector3(0,.95,-.95));
    const top=A?M.rangeA(P):M.rangeV(P),unit=A?'A':'V',key=top.toPrecision(4)+unit;if(key!==topShown){topShown=key;drawDial(top,unit)}
    const r=A?M.ammeter(P):M.voltmeter(P),d=Math.min(1.06,r.defl);needle.rotation.y=Math.PI*.25-d*Math.PI*.5;
    const over=r.defl>1.0001;rdL.setText(over?'off the scale!':(A?M.fA(r.I):M.fV(r.V)));rdL.position.copy(meter.position).add(new THREE.Vector3(0,.95,.85))}
  const speed=I=>I<=0?0:Math.max(.08,Math.min(3,2.2*I));
  return{layers:L,
    shots:{overview:{pos:[.6,9.5,8.5],target:[.6,0,.2],fov:42,drift:.04},meter:{pos:[4.4,4.2,4.2],target:[4.4,.3,0],fov:40}},
    onStep(){topShown=null;lab.setPlaying(true);place()},
    onParam(){place()},
    action(id){if(id==='mode'){P.mode=P.mode==='A'?'V':'A';topShown=null;place()}},
    update(dt){if(!lab.playing)return;const A=P.mode==='A';let iM,iMid,iB,ref;
      if(A){const a=M.ammeter(P);ref=a.ideal;iM=a.I;iMid=P.shunt?a.ig:a.I;iB=P.shunt?a.is:0}else{const v=M.voltmeter(P);ref=v.I;iM=v.I;iMid=v.i2;iB=v.ig}
      for(const [D,I] of [[dM,iM],[dMid,iMid],[dB,iB]]){D.s+=speed(I/(ref||1))*dt;D.arr.forEach((d,i)=>{d.visible=I>1e-9&&(D!==dB||branch.visible);d.position.copy(D.p.at(D.s+i/D.n*D.p.tot))})}}}}

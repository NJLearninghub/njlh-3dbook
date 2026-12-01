// World: four scenes for gravitation. A planet on an ellipse round the Sun with equal-area slices (Kepler's laws), a body
// moved up and down a shaft through the Earth (g with height and depth), Newton's cannon fired sideways from the ground
// (orbit and escape speed) and a satellite with signed energy bars (E = −K, geostationary). Every position comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,trail,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const ball=(r,color,glow=.3)=>ink(new THREE.SphereGeometry(r,24,18),{mat:fill(color,glow),hull:.02});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),km=v=>Math.round(v/1e3).toLocaleString('en-IN');
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const dashedBox=(w,h,d)=>{const s=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.08,gapSize:.06}));s.computeLineDistances();return s};
const circlePts=(r,n=128,z=0,cx=0,cy=0)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;p.push(V(cx+r*Math.cos(a),cy+r*Math.sin(a),z))}return p};
const ring=(r,color,o={})=>{const l=line(color,o);l.setPts(circlePts(r));return l};

/** Signed vertical bars (K up, U and E down) on a common zero line, with an optional dashed "your guess" bar. */
function signedBars(cols){const g=new THREE.Group(),base=line(COL.ink),items=[];g.add(base);const ttl=label('',{size:.46,color:'#7a705e'});g.add(ttl);
  cols.forEach(c=>{const b=box(.6,1,.3,c.color,.3,{shadow:false,thr:60}),n=label(c.name,{size:.44,color:hex(c.color)}),v=label('',{size:.4});g.add(b,n,v);items.push({b,n,v})});
  const gE=dashedBox(.74,1,.36),gL=label('your guess',{size:.34,color:'#7a705e'});g.add(gE,gL);let C={x:0,y:0,z:0},K=1,Gs=null;const cx=i=>C.x+i*1.05;
  const putG=()=>{gE.visible=gL.visible=!!Gs;if(!Gs)return;const h=Gs.v*K,a=Math.max(Math.abs(h),.03);gE.scale.y=a;gE.position.set(cx(Gs.i),C.y+Math.sign(h||1)*a/2,C.z);gE.computeLineDistances();gL.position.set(cx(Gs.i)+.2,C.y+Math.sign(h||1)*(a+.4),C.z+.3)};putG();
  return{group:g,ghost(i,v){Gs=i==null?null:{i,v};putG()},
    place(x,y,z,title){C={x,y,z};base.setPts([V(x-.55,y,z+.16),V(cx(cols.length-1)+.55,y,z+.16)]);ttl.setText(title);ttl.position.set((x+cx(cols.length-1))/2,y+3.1,z)},
    set(vals,k,fmt){if(k!==K){K=k;putG()}items.forEach((o,i)=>{const h=vals[i]*k,a=Math.max(Math.abs(h),.02),s=Math.sign(h||1);o.b.scale.y=a;o.b.position.set(cx(i),C.y+s*a/2,C.z);
      o.n.position.set(cx(i),C.y-s*.4,C.z+.2);o.v.setText(fmt(vals[i]));o.v.position.set(cx(i),C.y+s*(a+.35),C.z+.2)})}}}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['kepler','g','cannon','sat'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const note=(g,y,x=0)=>{const l=label('',{size:.5,color:'#7b4dff'});l.position.set(x,y,0);g.add(l);return l};

  // =============== 1. Kepler: Sun at the origin, orbit in the screen plane; KS units per AU (set in layout) ===============
  const kG=new THREE.Group();L.kepler.add(kG);let KS=2;
  const sun=ink(new THREE.SphereGeometry(.36,28,20),{mat:fill(0xffb52e,.85),shadow:false});kG.add(sun);const sunL=label('Sun',{size:.42});sunL.position.set(0,-.62,.3);kG.add(sunL);
  const orbit=line(COL.ink),eOrbit=line(COL.blue,{dashed:true});kG.add(orbit,eOrbit);
  const planet=ball(.2,COL.acc2),eBall=ball(.13,COL.blue);kG.add(planet,eBall);
  const rLine=line(COL.acc),kV=arrow(COL.blue,{text:'v',radius:.03});kG.add(rLine);add(kG,kV);
  const periL=label('closest',{size:.36,color:'#7a705e'}),aphL=label('farthest',{size:.36,color:'#7a705e'});kG.add(periL,aphL);
  const eL=label('Earth',{size:.36,color:'#2b7de9'});kG.add(eL);
  const kNote=note(L.kepler,4.4);
  const SECT=8,SUB=48,sectors=[];
  for(let i=0;i<SECT;i++){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(SUB*9),3));
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:COL.acc,transparent:true,opacity:i%2?.16:.34,side:THREE.DoubleSide,depthWrite:false}));m.frustumCulled=false;kG.add(m);sectors.push(m)}
  const kGhost=new THREE.Mesh(new THREE.TorusGeometry(.32,.03,8,28),new THREE.MeshBasicMaterial({color:COL.ink}));kGhost.visible=false;kG.add(kGhost);
  const kGhostL=label('',{size:.34,color:'#7a705e'});kGhostL.visible=false;kG.add(kGhostL);
  const kGhostLine=line(COL.ink,{dashed:true});kGhostLine.visible=false;kG.add(kGhostLine);
  const kp=(x,y,z=0)=>V(x*KS,y*KS,z);
  function buildSectors(){const T=M.period(P.a);for(let i=0;i<SECT;i++){const a=sectors[i].geometry.attributes.position.array;let q=M.kep(P,i*T/SECT);
    for(let j=0;j<SUB;j++){const r=M.kep(P,(i+(j+1)/SUB)*T/SECT);a.set([0,0,-.02,q.x*KS,q.y*KS,-.02,r.x*KS,r.y*KS,-.02],j*9);q=r}
    sectors[i].geometry.attributes.position.needsUpdate=true;sectors[i].geometry.computeBoundingSphere()}}
  function fillSectors(t){const T=M.period(P.a),u=t/T*SECT;sectors.forEach((m,i)=>{const k=Math.max(0,Math.min(SUB,Math.round((u-i)*SUB)));m.geometry.setDrawRange(0,3*k);m.visible=k>0})}

  // =============== 2. g up and down: Earth cut open, GS units per Earth radius ===============
  const GS=1.6;
  {const crust=ink(new THREE.CylinderGeometry(GS,GS,.3,64),{mat:fill(0xc9a27a,.1)});crust.rotation.x=Math.PI/2;L.g.add(crust);
   const mantle=new THREE.Mesh(new THREE.CircleGeometry(GS*.9,64),new THREE.MeshBasicMaterial({color:0xe0b083}));mantle.position.z=.16;L.g.add(mantle);
   const core=new THREE.Mesh(new THREE.CircleGeometry(GS*.45,48),new THREE.MeshBasicMaterial({color:0xe8955a}));core.position.z=.17;L.g.add(core);
   const shaft=new THREE.Mesh(new THREE.PlaneGeometry(.34,GS),new THREE.MeshBasicMaterial({color:0x3d342a}));shaft.position.set(0,GS/2,.18);L.g.add(shaft);
   const ax=line(0x9a917f);ax.setPts([V(1.9,0,0),V(1.9,3*GS,0)]);L.g.add(ax);
   for(let k=0;k<=3;k++){const tk=line(0x9a917f);tk.setPts([V(1.8,k*GS,0),V(2,k*GS,0)]);const t=label(k?`${k===1?'':k}R`:'centre',{size:.36,color:'#7a705e'});t.position.set(2.5,k*GS,0);L.g.add(tk,t)}
   const sL=label('ground',{size:.36,color:'#7a705e'});sL.position.set(-1.1,GS+.3,.3);L.g.add(sL)}
  const gEarth=L.g.children[0];
  const body=box(.34,.34,.34,COL.acc2,.25,{hull:.02});L.g.add(body);
  const gW=arrow(COL.acc,{text:' ',radius:.04});add(L.g,gW);
  const gR=line(COL.ink,{dashed:true}),gRL=label('',{size:.38});L.g.add(gR,gRL);
  const gNote=note(L.g,5.7);
  const gGh=line(COL.ink,{dashed:true}),gGhL=label('',{size:.34,color:'#7a705e'});gGh.visible=gGhL.visible=false;L.g.add(gGh,gGhL);
  const wLen=w=>w/P.W*1.8;

  // =============== 3. Newton's cannon: ES units per Earth radius, launch from the top of the Earth going left ===============
  const ES=1.25,earth=new THREE.Group();L.cannon.add(earth);
  const globe=ink(new THREE.SphereGeometry(ES,48,32),{mat:fill(0x6fa8dc,.15)});earth.add(globe);
  for(const[a,s]of[[.6,.5],[2.1,.42],[3.5,.6],[4.6,.36],[5.6,.45]]){const c=ink(new THREE.SphereGeometry(s,16,12),{mat:fill(0x7fb069,.1),edges:false,shadow:false});c.scale.z=.25;c.position.set(Math.cos(a)*(ES-s*.35),Math.sin(a)*(ES-s*.35),ES*.62);earth.add(c)}
  const gun=ink(new THREE.CylinderGeometry(.05,.07,.36,12),{mat:fill(0x4a4036)});gun.rotation.z=Math.PI/2;gun.position.set(-.12,ES*M.R0/M.R+.06,0);earth.add(gun);
  const base2=box(.22,.12,.18,0x8a8070);base2.position.set(0,ES*M.R0/M.R+.02,0);earth.add(base2);
  const cBall=ball(.08,COL.acc2,.4);L.cannon.add(cBall);
  const cTrail=trail(COL.acc2,3000);L.cannon.add(cTrail);
  const cV=arrow(COL.blue,{text:'v',radius:.025});add(L.cannon,cV);
  const cNote=note(L.cannon,2.6),cClock=label('',{size:.42});cClock.position.set(0,2.05,0);L.cannon.add(cClock);
  const cGh=line(COL.ink,{dashed:true}),cGhL=label('your guess',{size:.34,color:'#7a705e'});cGh.visible=cGhL.visible=false;L.cannon.add(cGh,cGhL);
  const cp=(x,y,z=0)=>V(x/M.R*ES,y/M.R*ES,z);

  // =============== 4. satellite: SS units per Earth radius, orbit in the screen plane; energy bars on the right ===============
  const SS=.62,earth2=new THREE.Group();L.sat.add(earth2);
  {const gl=ink(new THREE.SphereGeometry(SS,40,28),{mat:fill(0x6fa8dc,.15)});earth2.add(gl);
   for(const[a,s]of[[.4,.22],[2.3,.2],[4,.26]]){const c=ink(new THREE.SphereGeometry(s,12,10),{mat:fill(0x7fb069,.1),edges:false,shadow:false});c.scale.z=.25;c.position.set(Math.cos(a)*(SS-s*.3),Math.sin(a)*(SS-s*.3),SS*.6);earth2.add(c)}}
  const pin=ink(new THREE.ConeGeometry(.07,.24,10),{mat:fill(COL.red,.4),shadow:false});pin.position.set(0,SS+.1,0);earth2.add(pin);
  const sOrbit=line(COL.acc),geoRing=ring((M.R+M.hGeo)/M.R*SS,0x9a917f,{dashed:true});L.sat.add(sOrbit,geoRing);
  const geoL=label('geostationary, 35 860 km',{size:.34,color:'#7a705e'});geoL.position.set(0,-(M.R+M.hGeo)/M.R*SS-.38,.2);L.sat.add(geoL);
  const satG=new THREE.Group();{const b=box(.22,.22,.22,0xd9c7a3,.15),p1=box(.42,.05,.16,COL.blue,.2,{shadow:false}),p2=p1.clone();p1.position.x=.34;p2.position.x=-.34;satG.add(b,p1,p2)}L.sat.add(satG);
  const sV=arrow(COL.blue,{text:'v',radius:.025});add(L.sat,sV);
  const sNote=note(L.sat,4.9,1.5);
  const sBars=signedBars([{name:'K',color:COL.acc2},{name:'U',color:COL.blue},{name:'E',color:COL.acc}]);L.sat.add(sBars.group);sBars.place(5.6,0,0,'energy (GJ)');

  // =============== runner ===============
  let t=0,running=false,tEnd=1,rate=1,cPath=null,cIdx=0,laps=0;const sys=()=>P.sys;
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();cTrail.clear();cIdx=0;
    if(s==='kepler'){const k=M.kepFacts(P);KS=3.6/Math.max(P.a,P.earth?1+P.a*P.e:0,.8);kG.position.x=P.a*P.e*KS;
      const pts=[];for(let i=0;i<=200;i++){const E=i/200*2*Math.PI;pts.push(kp(P.a*(Math.cos(E)-P.e),P.a*Math.sqrt(1-P.e**2)*Math.sin(E)))}orbit.setPts(pts);
      eOrbit.setPts(circlePts(KS,128,-.01));eOrbit.visible=eBall.visible=eL.visible=!!P.earth;buildSectors();
      periL.position.copy(kp(k.rp,0,.3)).add(V(.1,-.4,0));aphL.position.copy(kp(-k.ra,0,.3)).add(V(-.1,-.4,0));periL.visible=aphL.visible=P.e>.05;
      tEnd=k.T;rate=Math.max(k.T,P.earth?1:0)/8;kNote.setText(`one year of this planet = ${f2(k.T)} Earth years`)}
    else if(s==='g'){tEnd=M.SWEEP+.6;rate=1}
    else if(s==='cannon'){cPath=M.cannon(P,lab.mode);tEnd=cPath.tEnd;rate=Math.max(tEnd/8,20);earth.rotation.z=0}
    else{const q=M.sat(P);sOrbit.setPts(circlePts(q.r/M.R*SS));tEnd=2*q.T;rate=q.T/6;earth2.rotation.z=0}
    setGraph();place()}
  function place(){const s=sys();
    if(s==='kepler'){const q=M.kep(P,t),pp=kp(q.x,q.y,.05);planet.position.copy(pp);rLine.setPts([V(0,0,.02),pp]);const vl=Math.min(q.v*KS*.08,2.6)/q.v;kV.set(pp.clone().setZ(.2),V(q.vx*vl,q.vy*vl,0));
      fillSectors(running||t>0?t:0);if(P.earth){const ea=2*Math.PI*t;eBall.position.set(KS*Math.cos(ea),KS*Math.sin(ea),.05);eL.position.copy(eBall.position).add(V(0,.4,.3));laps=Math.floor(t+1e-9);
        eL.setText(laps?`Earth: ${laps} lap${laps>1?'s':''}`:'Earth')}
      lab.state={...q};return}
    if(s==='g'){const xd=lab.state?.xr!==undefined&&(running||t>0)?lab.state.xr:P.x,y=xd*GS,w=M.weightAt(P.W,xd);body.position.set(0,y,.4);
      gW.set(V(0,y,.6),V(0,-Math.max(wLen(w),.001),0));gW.label.setText(`${f1(w)} N`);gR.setPts([V(.3,0,.5),V(.3,y,.5)]);gRL.setText(`r = ${f2(xd)} R`);gRL.position.set(.95,y/2,.6);
      gNote.setText(`g = ${f2(M.gAt(xd))} m/s²`);return}
    if(s==='cannon'){const q=M.at(cPath.pts,t);cBall.position.copy(cp(q.x,q.y,.1));while(cIdx<cPath.pts.length&&cPath.pts[cIdx].t<=t){const r=cPath.pts[cIdx++];cTrail.push(cp(r.x,r.y,.05))}
      const vl=q.v/1e3*.16/q.v;cV.set(cBall.position.clone().setZ(.2),V(q.vx*vl,q.vy*vl,0));if(lab.mode==='real')earth.rotation.z=2*Math.PI*t/M.DAY;
      cClock.setText(`t = ${t<5400?f1(t/60)+' min':f2(t/3600)+' h'}`);
      const fate={crash:'lands',circle:'circles at 100 km',ellipse:'ellipse: comes back',escape:'escapes',away:'huge ellipse'}[cPath.fate];cNote.setText(`${f2(cPath.vs/1e3)} km/s: ${fate}`);
      lab.state={...q,fate:cPath.fate,vs:cPath.vs,eps:cPath.eps};return}
    const q=M.sat(P),th=Math.PI/2+2*Math.PI*t/q.T,rr=q.r/M.R*SS;satG.position.set(rr*Math.cos(th),rr*Math.sin(th),.1);satG.rotation.z=th;
    sV.set(satG.position.clone().setZ(.2),V(-Math.sin(th),Math.cos(th),0).multiplyScalar(q.v/1e3*.16));earth2.rotation.z=2*Math.PI*t/M.DAY;
    sBars.set([q.K/1e9,q.U/1e9,q.E/1e9],2.6/Math.abs(q.U/1e9),v=>f2(v));
    sNote.setText(`T = ${q.T<7200?f1(q.T/60)+' min':f2(q.T/3600)+' h'}`);lab.state={t,th}}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||s==='sat'){g.show(false);return}
    if(s==='kepler'){const k=M.kepFacts(P);g.set([{key:'r',label:'r',unit:'AU',color:'acc',range:()=>k.ra*1.1},{key:'v',label:'v',unit:'km/s',color:'blue',range:()=>k.vp*M.AUYR*1.1}],{title:'Distance and speed',window:Math.max(1,Math.ceil(k.T)),positive:true,xlabel:'t (yr)'})}
    else if(s==='g')g.set([{key:'W',label:'pull',unit:'N',color:'acc',range:()=>P.W*1.1}],{title:'Pull of the Earth against distance from the centre',window:M.SWEEP,positive:true,xlabel:'r/R'});
    else{const top=Math.min(cPath.fate==='crash'||cPath.fate==='circle'?Math.max(...cPath.pts.map(q=>q.r))-M.R:(Math.max(...cPath.pts.map(q=>q.r))-M.R),(M.FAR-1)*M.R)/1e3;
      g.set([{key:'h',label:'height',unit:'km',color:'acc2',range:()=>Math.max(top*1.1,100)},{key:'v',label:'v',unit:'km/s',color:'blue',range:()=>12}],{title:'Height and speed',window:Math.max(1,Math.ceil(tEnd/60)),positive:true,xlabel:'t (min)'})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys(),q=lab.state;if(s==='kepler')lab.graph.push(t,{r:q.r,v:q.v*M.AUYR});
    else if(s==='g'){if(t<=M.SWEEP)lab.graph.push(q.xr,{W:M.weightAt(P.W,q.xr)})}else if(s==='cannon')lab.graph.push(t/60,{h:(q.r-M.R)/1e3,v:q.v/1e3})}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();if(sys()==='g')lab.state={xr:P.x};layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle');if(sys()==='g')lab.state={xr:0}}
  // ---- the student's own answer drawn on the figure (content: predict.ghost)
  function clearGhosts(){kGhost.visible=kGhostL.visible=kGhostLine.visible=gGh.visible=gGhL.visible=cGh.visible=cGhL.visible=false;sBars.ghost(null)}
  function ghost(gk,v){if(gk.kind==='fast'){const k=M.kepFacts(P),p=v==='near'?kp(k.rp,0,.1):kp(-k.ra,0,.1);kGhost.position.copy(p);kGhostL.setText('your guess: fastest');kGhostL.position.copy(p).add(V(0,.6,.3));kGhost.visible=kGhostL.visible=true}
    else if(gk.kind==='T'){const a=2*Math.PI/v,r=P.a*KS,p=V(r*Math.cos(a),r*Math.sin(a),.05);kGhostLine.setPts([V(0,0,.05),p]);kGhost.position.copy(p);kGhostL.setText('your guess: here after 1 Earth year');kGhostL.position.copy(p).add(V(0,.6,.3));kGhostLine.visible=kGhost.visible=kGhostL.visible=true}
    else if(gk.kind==='W'){const y=P.x*GS,l=wLen(v),c=Math.min(l,4.4);gGh.setPts([V(-.35,y,.6),V(-.35,y-c,.6)]);gGhL.setText(`your guess ${v} N${l>c?' (off the scale)':''}`);gGhL.position.set(-1.6,y-c/2,.7);gGh.visible=gGhL.visible=true}
    else if(gk.kind==='v'){const c=M.cannon({...P,v},lab.mode,8),pts=c.pts.map(q=>cp(q.x,q.y,0));cGh.setPts(pts);cGhL.position.copy(pts[Math.floor(pts.length*.3)]).add(V(0,.4,.3));cGh.visible=cGhL.visible=true}
    else if(gk.kind==='E')sBars.ghost(2,v)}
  lab.state={xr:P.x};layout();
  const inspect=[
    {obj:sun,title:'Sun',read:()=>[['pull on the planet','points at the Sun'],['torque about the Sun','0']],note:()=>'A force through the Sun cannot change the planet’s angular momentum about it.'},
    {obj:planet,title:'Planet',read:l=>{const q=l.state?.areal!==undefined?l.state:M.kep(P,0),k=M.kepFacts(P);return[['distance r',`${f2(q.r)} AU`],['speed',`${f1(q.v*M.AUYR)} km/s`],['year',`${f2(k.T)} Earth years`],['area per year',`${(q.areal).toFixed(3)} AU²`]]},note:()=>'Faster when closer: r × v (sideways part) stays the same.'},
    {obj:eBall,title:'Earth',read:()=>[['orbit',`1 AU`],['year','1'],['speed','29.8 km/s']]},
    {obj:body,title:'Body',read:l=>{const x=l.state?.xr??P.x;return[['r',`${f2(x)} R`],[x>=1?'height':'depth',`${km(Math.abs(x-1)*M.R)} km`],['g',`${f2(M.gAt(x))} m/s²`],['pull',`${f1(M.weightAt(P.W,x))} N`],['on the ground',`${P.W} N`]]},
      note:l=>(l.state?.xr??P.x)>=1?'Outside: the pull falls as 1/r².':'Inside: the shell above cancels, so the pull falls as r.'},
    {obj:gEarth,title:'Earth (cut open)',read:()=>[['radius R','6400 km'],['g at the ground','9.8 m/s²'],['GM = gR²',`${(M.GM/1e14).toFixed(2)} × 10¹⁴ m³/s²`]]},
    {obj:cBall,title:'Cannon ball',read:l=>{const q=l.state?.fate?l.state:M.cannon(P,l.mode).pts[0];return[['height',`${km(q.r-M.R)} km`],['speed',`${f2(q.v/1e3)} km/s`],['½v² − GM/r',`${f2((q.v**2/2-M.GM/q.r)/1e6)} MJ/kg`]]},
      note:()=>'Total energy per kg stays the same all the way: negative means it comes back.'},
    {obj:globe,title:'Earth',read:l=>[['orbit speed, tower top',`${f2(M.vOrbit(M.R0)/1e3)} km/s`],['escape speed, tower top',`${f2(M.vEsc(M.R0)/1e3)} km/s`],['orbit speed, ground',`${f2(M.vOrbit()/1e3)} km/s`],['escape speed, ground',`${f2(M.vEsc()/1e3)} km/s`],['tower top moves',l.mode==='real'?`${f2(M.vSpin*M.R0/M.R/1e3)} km/s east`:'not turning (ideal)']]},
    {obj:satG,title:'Satellite',read:()=>{const q=M.sat(P);return[['height',`${km(q.r-M.R)} km`],['speed',`${f2(q.v/1e3)} km/s`],['period',q.T<7200?`${f1(q.T/60)} min`:`${f2(q.T/3600)} h`],['K',`${f2(q.K/1e9)} GJ`],['U',`${f2(q.U/1e9)} GJ`],['E = −K',`${f2(q.E/1e9)} GJ`]]},
      note:()=>'No fuel needed to keep going round: gravity only bends the path.'}];
  return{layers:L,inspect,
    shots:{kepler:{pos:[0,-3.2,12.5],target:[0,.2,0],fov:44,drift:.04,portrait:{pos:[0,-4,18],target:[0,.4,0],fov:62}},
      g:{pos:[0,2.6,12.5],target:[0,2.2,0],fov:44,drift:.04,portrait:{pos:[0,2.6,17],target:[0,2.4,0],fov:62}},
      cannon:{pos:[0,-1.2,11.5],target:[0,-1.2,0],fov:46,drift:.04,portrait:{pos:[0,-1.2,17],target:[0,-1,0],fov:64}},
      sat:{pos:[1.4,-1.6,13.5],target:[1.4,.2,0],fov:46,drift:.04,portrait:{pos:[1.4,-2,21],target:[1.4,.2,0],fov:64}}},
    onStep(){reset()},
    onPredict(s,pick){clearGhosts();const gk=s.predict?.ghost;if(!gk||typeof pick!=='number'||pick<0||gk.vals[pick]==null)return;ghost(gk,gk.vals[pick])},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}clearGhosts();if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();else if(id==='vo'){P.v=+(M.vOrbit(M.R0)/1e3).toFixed(2);go()}else if(id==='ve'){P.v=Math.ceil(M.vEsc(M.R0)/10)/100;go()}
      else if(id==='geo'){P.h=Math.round(M.hGeo/1e3);go()}else if(L[id]){P.sys=id;clearGhosts();reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const s=sys();t+=dt*rate*(P.slow?.25:1);if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}
      if(s==='g')lab.state={xr:t<=M.SWEEP?t:M.SWEEP+(P.x-M.SWEEP)*(1-Math.cos(Math.PI*Math.min((t-M.SWEEP)/.6,1)))/2};
      place();sample()}}}

// World: five scenes for elasticity. A wire hung from a beam with a pointer and magnified scale (stress, strain, Y,
// ½FΔL), a testing machine pulling a bar to fracture beside its stress–strain plot, a crane rope with a stress gauge,
// a lead slab leaning under a sideways push (G) and a block lowered into the sea (B). Every number comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const cyl=(r,h,color,glow=.1,o={})=>ink(new THREE.CylinderGeometry(r,r,h,16),{mat:fill(color,glow),...o});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
const GREY='#7a705e';
const dashedBox=(w,h,d)=>{const s=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,h,d)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.08,gapSize:.06}));s.computeLineDistances();return s};
const ORDER={mat:['steel','copper','alu'],smat:['lead','alu','copper','steel'],bmat:['water','glass','steel']};

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['wire','curve','crane','shear','bulk'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const floor=(g,w=16,y=0,d=4)=>{const f=box(w,.06,d,0xe2dccd,0,{shadow:false});f.position.y=y;g.add(f)};
  const note=(g,x,y,size=.5,color='#7b4dff')=>{const l=label('',{size,color});l.position.set(x,y,.3);g.add(l);return l};

  // =============== 1. wire from a beam: 2 units per metre of wire; stretch drawn MAG × 2 units per metre ===============
  const WS=2,MAG=400,TOP=7.6;floor(L.wire);
  {const beam=box(6,.4,1,0x8a8070);beam.position.set(0,TOP+.2,0);L.wire.add(beam)}
  const mkWire=(x,color)=>{const g=new THREE.Group();g.position.x=x;const w=cyl(.035,1,color,.15,{shadow:false}),blk=box(.8,.8,.8,0x6b5a45,.05),hook=line(COL.ink),pt=line(COL.red);g.add(w,blk,hook,pt);
    const nm=label('',{size:.4,color:GREY});g.add(nm);const lo=label('',{size:.42,color:'#e0662a'});g.add(lo);return{g,w,blk,hook,pt,nm,lo}};
  const WA=mkWire(-1.1,0x8d98a6),WB=mkWire(1.6,0x8d98a6);L.wire.add(WA.g,WB.g);
  // magnified scale next to wire A
  const scale=new THREE.Group();L.wire.add(scale);const sc=line(COL.ink);scale.add(sc);const ticks=[];for(let i=0;i<=10;i++){const t=line(COL.ink),tl=label('',{size:.3,color:GREY});scale.add(t,tl);ticks.push({t,tl})}
  const scL=label(`stretch drawn ${MAG}× larger`,{size:.34,color:GREY});scale.add(scL);
  const wF=arrow(COL.acc2,{text:' ',radius:.04});add(L.wire,wF);
  const wNote=note(L.wire,0,9);
  const wGh=line(COL.ink,{dashed:true}),wGhL=label('',{size:.34,color:GREY});wGh.visible=wGhL.visible=false;L.wire.add(wGh,wGhL);
  const visL=(dL)=>Math.min(dL*MAG*WS,2.6);  // drawn extension (units), capped

  // =============== 2. testing machine + stress–strain board ===============
  const TM=new THREE.Group();TM.position.x=-3.2;L.curve.add(TM);floor(L.curve,18);
  {const base=box(3.2,.5,1.4,0x5f6b73);base.position.y=.25;const c1=cyl(.12,6.4,0x8a8070),c2=c1.clone();c1.position.set(-1.2,3.4,0);c2.position.set(1.2,3.4,0);const top=box(3.2,.4,1.2,0x5f6b73);top.position.y=6.6;TM.add(base,c1,c2,top)}
  const gripLo=box(1.6,.5,.9,0x3d4448);gripLo.position.y=1;const gripHi=box(1.6,.5,.9,0x3d4448);TM.add(gripLo,gripHi);
  const BAR0=3,BY0=1.25,BR=.16;const bar=new THREE.Group();TM.add(bar);
  const barLo=ink(new THREE.CylinderGeometry(BR,BR,1,20),{mat:fill(0x8d98a6,.15)}),barHi=barLo.clone();bar.add(barLo,barHi);
  const tmL=label('',{size:.42,color:'#e0662a'});tmL.position.set(0,7.3,.3);TM.add(tmL);
  // board
  const BX=.6,BYb=1,BW=6.4,BH=5.2;const board=box(BW+.6,BH+.8,.1,0xf6f1e6,0,{shadow:false});board.position.set(BX+BW/2,BYb+BH/2,-.1);L.curve.add(board);
  const axes=line(COL.ink);axes.setPts([V(BX,BYb+BH,0),V(BX,BYb,0),V(BX+BW,BYb,0)]);L.curve.add(axes);
  const xL=label('',{size:.34,color:GREY}),yL=label('stress (MPa)',{size:.34,color:GREY});xL.position.set(BX+BW-1,BYb-.45,.1);yL.position.set(BX+.9,BYb+BH+.3,.1);L.curve.add(xL,yL);
  const yT=[];for(const s of[100,200,300,400]){const t=label(String(s),{size:.28,color:GREY});L.curve.add(t);yT.push([s,t])}
  const xT=[];for(let i=0;i<6;i++){const t=label('',{size:.28,color:GREY});L.curve.add(t);xT.push(t)}
  const curveLine=line(COL.acc),unloadLine=line(COL.acc,{dashed:true}),dot=ink(new THREE.SphereGeometry(.1,12,10),{mat:fill(COL.acc2,.5),shadow:false});L.curve.add(curveLine,unloadLine,dot);
  const ylim=line(0x9a917f,{dashed:true}),ylimL=label('',{size:.3,color:GREY});L.curve.add(ylim,ylimL);
  const SMAX=450e6;let XMAX=.3;const bp=(e,s)=>V(BX+Math.min(e/XMAX,1.02)*BW,BYb+Math.min(s/SMAX,1.04)*BH,.02);
  const cNote=note(L.curve,BX+BW/2,BYb+BH+1,.44);

  // =============== 3. crane rope ===============
  floor(L.crane,18);
  {const mast=box(.5,8,.5,0xd9a43a,.05);mast.position.set(-3,4,0);const jib=box(7,.35,.35,0xd9a43a,.05);jib.position.set(-.2,7.8,0);const cab=box(1,.9,.9,0x5f6b73);cab.position.set(-3,7.2,.4);L.crane.add(mast,jib,cab)}
  const rope=cyl(1,1,0x6b7a8a,.1,{shadow:false});L.crane.add(rope);const load=box(1.4,1.4,1.4,0x9c6b3e,.05);L.crane.add(load);const loadL=label('',{size:.42,color:'#e0662a'});L.crane.add(loadL);
  const ropeGh=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(1,1,1,16,1,true)),new THREE.LineDashedMaterial({color:COL.ink,dashSize:.08,gapSize:.06}));ropeGh.visible=false;L.crane.add(ropeGh);
  const ropeGhL=label('',{size:.34,color:GREY});ropeGhL.visible=false;L.crane.add(ropeGhL);
  // stress gauge: 0..600 MPa vertical bar at the right
  const GX=4.6,GY=1,GH=5.5,GMAX=6e8;const gBack=box(.5,GH,.2,0xf6f1e6,0,{shadow:false});gBack.position.set(GX,GY+GH/2,-.1);L.crane.add(gBack);
  const gBar=box(.4,1,.25,COL.acc,.25,{shadow:false,thr:60});L.crane.add(gBar);const gVal=label('',{size:.4});L.crane.add(gVal);
  const yLine=line(COL.red),sLine=line(COL.ok,{dashed:true}),yLineL=label('yield 300 MPa',{size:.32,color:'#c8433a'}),sLineL=label('',{size:.32,color:'#2e9b5b'});L.crane.add(yLine,sLine,yLineL,sLineL);
  const gTitle=label('stress in the rope',{size:.36,color:GREY});gTitle.position.set(GX,GY+GH+.45,0);L.crane.add(gTitle);
  const crNote=note(L.crane,0,9.2,.46);

  // =============== 4. shear: slab 0.5 m square, 0.1 m thick; 8 units per metre; sideways slide drawn SMAG× ===============
  const SH=8,SMAG=1000;floor(L.shear);
  const slabGeo=new THREE.BoxGeometry(SH*M.SLAB_A,SH*M.SLAB_A,SH*M.SLAB_D,1,1,1),slabBase=slabGeo.attributes.position.array.slice();
  const slab=new THREE.Mesh(slabGeo,fill(0x6f7480,.08));slab.position.y=SH*M.SLAB_A/2+.03;L.shear.add(slab);
  const slabEdges=new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo),new THREE.LineBasicMaterial({color:COL.ink}));slab.add(slabEdges);
  const rivets=box(SH*M.SLAB_A+.6,.18,1.2,0x3d4448);rivets.position.y=.09;L.shear.add(rivets);
  const shF=arrow(COL.acc2,{text:' ',radius:.05});add(L.shear,shF);const shOut=line(COL.ink,{dashed:true});L.shear.add(shOut);
  const shAng=line(COL.acc),shAngL=label('',{size:.38,color:'#7b4dff'});L.shear.add(shAng,shAngL);
  const shMag=label(`slide drawn ${SMAG}× larger`,{size:.34,color:GREY});shMag.position.set(0,-.5,.5);L.shear.add(shMag);
  const shGh=line(COL.ink,{dashed:true}),shGhL=label('',{size:.34,color:GREY});shGh.visible=shGhL.visible=false;L.shear.add(shGh,shGhL);
  const shNote=note(L.shear,0,6);
  function bendSlab(dxv){const a=slabGeo.attributes.position.array,h=SH*M.SLAB_A;for(let i=0;i<a.length;i+=3){a[i]=slabBase[i]+dxv*(slabBase[i+1]+h/2)/h;a[i+1]=slabBase[i+1];a[i+2]=slabBase[i+2]}
    slabGeo.attributes.position.needsUpdate=true;slabGeo.computeVertexNormals();slabEdges.geometry.dispose();slabEdges.geometry=new THREE.EdgesGeometry(slabGeo)}

  // =============== 5. deep sea: depth ruler 0..11 km over 7 units; block shrink drawn ×BMAG ===============
  const DT=7.2,DS=7/11000,BMAG=10;
  {const water=new THREE.Mesh(new THREE.BoxGeometry(7,7.4,2),new THREE.MeshBasicMaterial({color:0x5aa6e0,transparent:true,opacity:.18,depthWrite:false}));water.position.set(0,DT-3.7,-.5);L.bulk.add(water);
   const surf=line(0x2b7de9);surf.setPts([V(-3.5,DT,0),V(3.5,DT,0)]);L.bulk.add(surf);const sl=label('sea surface',{size:.34,color:'#2b7de9'});sl.position.set(-2.4,DT+.3,0);L.bulk.add(sl);
   const ru=line(COL.ink);ru.setPts([V(3,DT,0),V(3,DT-7,0)]);L.bulk.add(ru);for(let k=0;k<=11;k+=2){const t=line(COL.ink);t.setPts([V(2.9,DT-k*1e3*DS,0),V(3.1,DT-k*1e3*DS,0)]);const tl=label(`${k} km`,{size:.3,color:GREY});tl.position.set(3.6,DT-k*1e3*DS,0);L.bulk.add(t,tl)}}
  const BS=1.2,blk=box(BS,BS,BS,0x5aa6e0,.2,{hull:.02});L.bulk.add(blk);const blkGh=dashedBox(BS,BS,BS),blkGhL=label('',{size:.32,color:GREY});blkGh.visible=blkGhL.visible=false;L.bulk.add(blkGh,blkGhL);
  const pA=[0,1,2,3].map(()=>{const a=arrow(COL.blue,{radius:.03});L.bulk.add(a);return a});
  const bMag=label(`shrink drawn ${BMAG}× larger`,{size:.32,color:GREY});L.bulk.add(bMag);const bNote=note(L.bulk,0,DT+1.2);const bL=label('',{size:.4});L.bulk.add(bL);

  // =============== runner ===============
  let t=0,running=false,tEnd=2,phase='pull',em=0,sm=0,unloadT=0,setE=null,broke=false,dropY=0;const sys=()=>P.sys;
  const ramp=()=>Math.min(t/2.5,1);
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();
    if(s==='wire'){tEnd=3.6;WB.g.visible=!!P.cmp;WA.w.userData.mesh.material.color.setHex(M.MAT[P.mat].color);WA.nm.setText(M.MAT[P.mat].name);WB.nm.setText('steel')}
    else if(s==='curve'){XMAX=P.zoom?.005:.3;xL.setText(P.zoom?'strain (%), zoomed':'strain (%)');const nT=P.zoom?5:6;for(let i=0;i<6;i++){const e=XMAX*(i+1)/nT;xT[i].visible=i<nT;xT[i].setText(P.zoom?(e*100).toFixed(1):Math.round(e*100)+'');xT[i].position.copy(bp(e,0)).add(V(0,-.3,.1))}
      for(const[sv,tl]of yT)tl.position.copy(bp(0,sv*1e6)).add(V(-.4,0,.1));const k=M.MAT[P.mat];ylim.setPts([bp(0,k.sy),bp(XMAX,k.sy)]);ylimL.setText(lab.mode==='real'?`elastic limit ${Math.round(k.sy/1e6)} MPa`:'');ylimL.position.copy(bp(XMAX*.8,k.sy)).add(V(0,.25,.1));ylim.visible=lab.mode==='real';
      barLo.userData.mesh.material.color.setHex(k.color);tEnd=M.CURVE_T}
    else if(s==='crane')tEnd=2.5;else if(s==='shear')tEnd=2;else tEnd=3.5;
    setGraph();place()}
  function hang(W,mat,m,x){const w=M.wire(P,lab.mode,m,mat),Lu=P.L*WS,snap=w.snap&&lab.mode==='real',ext=snap?0:visL(w.dL),bot=TOP-Lu-ext;
    W.w.scale.set(1,Lu+ext,1);W.w.position.y=TOP-(Lu+ext)/2;const k=.55+.18*Math.cbrt(Math.max(m,.1));W.blk.scale.setScalar(k);const by=snap?Math.max(bot-.3-k*.4-dropY,k*.4+.03):bot-.3-k*.4;W.blk.position.y=by;
    W.hook.setPts([V(0,bot,0),V(0,by+k*.4,0)]);W.pt.setPts([V(0,bot,0),V(.9,bot,0)]);W.nm.position.set(0,TOP-.5,.3);W.lo.setText(`${m.toFixed(m<10?1:0)} kg`);W.lo.position.set(0,by,.8);
    if(snap){W.w.scale.y=Lu*.55;W.w.position.y=TOP-Lu*.55/2}return{w,bot,by}}
  function place(){const s=sys();
    if(s==='wire'){const m=running||t>0?P.m*ramp():P.m;const a=hang(WA,P.mat,m);if(P.cmp)hang(WB,'steel',m);
      const z=TOP-P.L*WS;sc.setPts([V(-.2,z+.1,0),V(-.2,z-2.7,0)]);scale.position.x=WA.g.position.x+1.15;
      const stepmm=.5;for(let i=0;i<=10;i++){const y=z-i*stepmm*1e-3*MAG*WS;ticks[i].t.setPts([V(-.35,y,0),V(-.2,y,0)]);ticks[i].t.visible=ticks[i].tl.visible=y>z-2.7;ticks[i].tl.setText(i%2?'':`${i*stepmm} mm`);ticks[i].tl.position.set(.35,y,.1)}
      scL.position.set(.4,z-3,.1);wF.set(V(WA.g.position.x-.75,a.by,.5),V(0,-Math.max(a.w.F,1)/98*.9,0));wF.label.setText(`${f1(a.w.F)} N`);
      wNote.setText(a.w.snap&&lab.mode==='real'?'snap!':a.w.plastic?'past the elastic limit':`ΔL = ${f3(a.w.dL*1e3)} mm`);lab.state={mNow:m};return}
    if(s==='curve'){const k=M.MAT[P.mat];let e,sg;
      if(phase==='unload'){const u=Math.min(unloadT/1.5,1);sg=sm*(1-u);e=em-(sm-sg)/k.Y;if(u>=1)setE=e}else{e=M.curveStrain(t);if(phase==='hold')e=Math.min(e,em);sg=M.sigma(P.mat,e,lab.mode)}
      if(lab.mode!=='real'&&sg>SMAX){sg=SMAX;e=SMAX/k.Y}
      broke=lab.mode==='real'&&e>=M.EFRAC-1e-9&&phase==='pull';
      const len=BAR0*(1+e),neck=lab.mode==='real'&&e>M.EU&&phase!=='unload'?1-.55*(e-M.EU)/(M.EFRAC-M.EU):1,gap=broke?.25:0;
      gripHi.position.y=BY0+len+.25+gap;barLo.scale.set(neck,len/2,neck);barLo.position.y=BY0+len/4;barHi.scale.set(neck,len/2,neck);barHi.position.y=BY0+len*3/4+gap;
      tmL.setText(broke?'broken':`${f1(sg/1e6)} MPa`);
      const pts=[];if(phase==='unload'||phase==='hold'){for(let i=0;i<=120;i++){const ee=em*i/120;pts.push(bp(ee,M.sigma(P.mat,ee,lab.mode)))}}else{const N=160;for(let i=0;i<=N;i++){const ee=e*i/N;const ss=M.sigma(P.mat,ee,lab.mode);if(ss>SMAX)break;pts.push(bp(ee,ss))}}
      curveLine.setPts(pts.length>1?pts:[bp(0,0),bp(0,0)]);unloadLine.visible=phase==='unload';if(phase==='unload')unloadLine.setPts([bp(em,sm),bp(e,sg)]);dot.position.copy(bp(e,broke?0:sg));
      cNote.setText(setE!=null?`permanent set ${f2(setE*100)}%`:broke?'fracture':lab.mode==='real'&&e>k.sy/k.Y?(e>M.EU?'necking':'yielding: plastic'):'Hooke’s law: straight line');
      lab.state={e,s:sg,set:setE};return}
    if(s==='crane'){const c=M.crane(P),rv=Math.min(.05+P.rc*.09,.42),top=7.6,ybot=2.3;rope.scale.set(rv,top-ybot,rv);rope.position.set(2.6,(top+ybot)/2,0);
      const brk=c.breaks&&lab.mode==='real'&&(running||t>0)&&t>1.2;const k=.7+.25*Math.cbrt(P.M);load.scale.setScalar(k/1.4*1.4/1.4);load.position.set(2.6,brk?k*.5+.03:ybot-k*.5,0);load.scale.setScalar(k/1.4);
      if(brk){rope.scale.y=(top-ybot)*.5;rope.position.y=top-(top-ybot)*.25}
      rope.userData.mesh.material.color.setHex(c.breaks?COL.red:c.safe?COL.ok:0xd9a43a);loadL.setText(`${P.M} t`);loadL.position.copy(load.position).add(V(0,0,1));
      const sv=running||t>0?c.s*Math.min(t/1.2,1):c.s,h=Math.max(Math.min(sv/GMAX,1)*GH,.02);gBar.scale.y=h;gBar.position.set(GX,GY+h/2,0);gVal.setText(`${Math.round(sv/1e6)} MPa`);gVal.position.set(GX+1.1,GY+h,.2);
      const yy=GY+M.CRANE_SY/GMAX*GH,ys=GY+M.CRANE_SY/P.SF/GMAX*GH;yLine.setPts([V(GX-.4,yy,.2),V(GX+.4,yy,.2)]);yLineL.position.set(GX-1.3,yy,.2);sLine.setPts([V(GX-.4,ys,.2),V(GX+.4,ys,.2)]);sLineL.setText(P.SF>1?`safe limit ${Math.round(300/P.SF)} MPa`:'');sLineL.position.set(GX-1.3,ys-.3,.2);sLine.visible=P.SF>1;
      crNote.setText(c.breaks?(brk?'the rope yields and fails':'stress above the yield strength'):c.safe?'safe':'holds, but no safety margin');lab.state={t};return}
    if(s==='shear'){const sh=M.shear(P),u=running||t>0?Math.min(t/1.5,1):1,dxv=sh.dx*u*SMAG*SH,h=SH*M.SLAB_A,yb=.03;bendSlab(dxv);
      shOut.setPts([V(-h/2,yb,.45),V(-h/2,yb+h,.45),V(h/2,yb+h,.45),V(h/2,yb,.45)]);
      shF.set(V(-h/2+dxv-2.2,yb+h+.25,.45),V(Math.max(P.F*u,1)/9e4*1.6,0,0));shF.label.setText(`F = ${(P.F/1e3).toFixed(0)} kN`);
      const th=Math.atan2(dxv,h),pts=[];for(let i=0;i<=12;i++){const a=th*i/12;pts.push(V(-h/2+Math.sin(a)*1.4,yb+Math.cos(a)*1.4,.46))}shAng.setPts(pts);shAngL.setText('θ');shAngL.position.set(-h/2+.35,yb+1.7,.5);
      shNote.setText(`${M.MAT[P.smat].name}: Δx = ${f3(sh.dx*u*1e3)} mm`);lab.state={t};return}
    const d=running||t>0?P.D*Math.min(t/3,1):P.D,b=M.bulk({...P,D:d}),y=DT-d*DS,sv=1-(1-b.side)*BMAG,w=BS*sv;blk.scale.setScalar(sv);blk.position.set(0,Math.min(y,DT-w/2-.05),0);
    const c=blk.position;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([ax,ay],i)=>{const L0=.25+.6*Math.min(b.P/1.1e8,1);pA[i].set(V(c.x+ax*(w/2+L0+.05),c.y+ay*(w/2+L0+.05),.2),V(-ax*L0,-ay*L0,0))});
    bMag.position.set(c.x-2.3,c.y-.9,.3);bL.setText(`${M.MAT[P.bmat].name}, ${Math.round(d)} m: ΔV/V = ${f3(b.f*100)}%`);bL.position.set(c.x-2.3,c.y+.2,.3);bNote.setText(`p = ${f1(b.P/1e6)} MPa`);lab.state={d}}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||!(s==='wire'||s==='bulk')){g.show(false);return}
    if(s==='wire'){const w=M.wire(P,lab.mode),top=w.dL==null||w.plastic?M.wire(P,'ideal').dL:w.dL;g.set([{key:'F',label:'F',unit:'N',color:'acc2',range:()=>P.m*M.g*1.1||1}],{title:'Load against stretch: the area is ½FΔL',window:Math.max(top*1e3*1.1,.05),positive:true,xlabel:'ΔL (mm)'})}
    else{const f=M.bulk(P).f*100;g.set([{key:'f',label:'ΔV/V',unit:'%',color:'blue',range:()=>Math.max(f*1.1,.001)}],{title:'Squeeze grows in step with depth',window:Math.max(P.D/1e3,.5),positive:true,xlabel:'depth (km)'})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys();if(s==='wire'&&t<=2.5){const m=P.m*ramp(),w=M.wire(P,lab.mode,m);if(w.dL!=null)lab.graph.push(w.dL*1e3,{F:w.F})}
    else if(s==='bulk'&&t<=3){const d=P.D*Math.min(t/3,1);lab.graph.push(d/1e3,{f:M.bulk({...P,D:d}).f*100})}}
  function reset(){t=0;running=false;phase='pull';setE=null;unloadT=0;dropY=0;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function release(){go();phase='hold';em=.08;tEnd=M.CURVE_T*em/M.EFRAC+1.6}
  // ---- the student's own answer drawn on the figure (content: predict.ghost)
  function clearGhosts(){wGh.visible=wGhL.visible=ropeGh.visible=ropeGhL.visible=shGh.visible=shGhL.visible=blkGh.visible=blkGhL.visible=false}
  function ghost(gk,v){if(gk.kind==='dL'){const z=TOP-P.L*WS,y=z-visL(v*1e-3),x=WA.g.position.x;wGh.setPts([V(x-.6,y,.4),V(x+1.1,y,.4)]);wGhL.setText(`your guess ${v} mm`);wGhL.position.set(x-1.6,y,.5);wGh.visible=wGhL.visible=true}
    else if(gk.kind==='rr'){const rv=Math.min(.05+v*.09,.42);ropeGh.scale.set(rv*1.02,5.3,rv*1.02);ropeGh.position.set(2.6,4.95,0);ropeGh.computeLineDistances?.();ropeGhL.setText(`your guess r = ${v} cm`);ropeGhL.position.set(4.1,6.6,.4);ropeGh.visible=ropeGhL.visible=true}
    else if(gk.kind==='dx'){const h=SH*M.SLAB_A,dv=Math.min(v*1e-3*SMAG*SH,5);shGh.setPts([V(-h/2,.03,.5),V(-h/2+dv,.03+h,.5),V(h/2+dv,.03+h,.5)]);shGhL.setText(`your guess ${v} mm${v*1e-3*SMAG*SH>5?' (off the scale)':''}`);shGhL.position.set(dv/2+.5,h+.8,.5);shGh.visible=shGhL.visible=true}
    else if(gk.kind==='f'){const sv=Math.max(1-(1-Math.cbrt(1-v/100))*BMAG,.05);blkGh.scale.setScalar(sv);blkGh.position.copy(blk.position).setZ(.75);blkGhL.setText(`your guess ${v}%`);blkGhL.position.copy(blk.position).add(V(1.7,.9,.4));blkGh.visible=blkGhL.visible=true}}
  lab.state={};layout();
  const inspect=[
    {obj:WA.w,title:()=>`Wire (${M.MAT[P.mat].name})`,read:l=>{const m=l.state?.mNow??P.m,w=M.wire(P,l.mode,m);return[['length',`${P.L} m`],['radius',`${P.r} mm`],['area',`${f3(w.A*1e6)} mm²`],['stress',`${f1(w.s/1e6)} MPa`],['strain',w.e==null?'–':`${f3(w.e*1e3)} × 10⁻³`],['ΔL',w.dL==null?'snapped':`${f3(w.dL*1e3)} mm`],['Y',`${M.MAT[P.mat].Y/1e9} GPa`]]},
      note:()=>'Every millimetre of the wire stretches by the same fraction: that fraction is the strain.'},
    {obj:WA.blk,title:'Load',read:l=>{const m=l.state?.mNow??P.m;return[['mass',`${m.toFixed(1)} kg`],['weight',`${f1(m*M.g)} N`]]}},
    {obj:WB.w,title:'Steel wire (for comparison)',read:l=>{const w=M.wire(P,l.mode,l.state?.mNow??P.m,'steel');return[['ΔL',w.dL==null?'snapped':`${f3(w.dL*1e3)} mm`],['Y','200 GPa']]}},
    {obj:bar,title:()=>`Test bar (${M.MAT[P.mat].name})`,read:l=>{const q=l.state?.e!==undefined?l.state:{e:0,s:0},k=M.MAT[P.mat];return[['strain',`${f2(q.e*100)}%`],['stress',`${f1(q.s/1e6)} MPa`],['elastic limit',`${k.sy/1e6} MPa`],['tensile strength',`${k.su/1e6} MPa`]]},
      note:()=>'Below the elastic limit it springs back fully; above it, some stretch stays.'},
    {obj:rope,title:'Steel rope',read:()=>{const c=M.crane(P);return[['radius',`${P.rc} cm`],['area',`${f2(c.A*1e4)} cm²`],['stress',`${Math.round(c.s/1e6)} MPa`],['yield strength','300 MPa'],['radius needed',`${f2(c.rmin*100)} cm`]]}},
    {obj:load,title:'Load',read:()=>[['mass',`${P.M} t`],['weight',`${f1(P.M*M.g)} kN`]]},
    {obj:slab,title:()=>`Slab (${M.MAT[P.smat].name})`,read:()=>{const s=M.shear(P);return[['face area',`${s.A} m²`],['shear stress',`${f2(s.st/1e6)} MPa`],['G',`${s.G/1e9} GPa`],['θ',`${f3(s.th*1e3)} × 10⁻³ rad`],['top slides',`${f3(s.dx*1e3)} mm`]]},note:()=>'The shape changes; the volume does not.'},
    {obj:blk,title:()=>`Block (${M.MAT[P.bmat].name})`,read:l=>{const b=M.bulk({...P,D:l.state?.d??P.D});return[['depth',`${Math.round(l.state?.d??P.D)} m`],['pressure',`${f1(b.P/1e6)} MPa`],['B',`${b.B/1e9} GPa`],['ΔV/V',`${f3(b.f*100)}%`]]}}];
  return{layers:L,inspect,
    shots:{wire:{pos:[.4,4.6,12],target:[.4,4.4,0],fov:46,drift:.04,portrait:{pos:[.4,4.6,16],target:[.4,4.8,0],fov:62}},
      curve:{pos:[.4,4,14],target:[.4,3.8,0],fov:46,drift:.03,portrait:{pos:[.4,4,21],target:[.4,4.4,0],fov:64}},
      crane:{pos:[.8,4.6,13.5],target:[.8,4.6,0],fov:46,drift:.04,portrait:{pos:[.8,4.6,19],target:[.8,5,0],fov:62}},
      shear:{pos:[1.5,3.6,11],target:[.5,2.4,0],fov:44,drift:.05,portrait:{pos:[1.5,3.6,15],target:[.5,2.8,0],fov:62}},
      bulk:{pos:[.3,4,12],target:[.3,4,0],fov:46,drift:.04,portrait:{pos:[.3,4,16],target:[.3,4.4,0],fov:62}}},
    onStep(){clearGhosts();reset()},
    onPredict(s,pick){clearGhosts();const gk=s.predict?.ghost;if(!gk||typeof pick!=='number'||pick<0||gk.vals[pick]==null)return;ghost(gk,gk.vals[pick])},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}clearGhosts();if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();else if(id==='release')release();else if(ORDER[id]){const o=ORDER[id];P[id]=o[(o.indexOf(P[id])+1)%o.length];clearGhosts();go()}
      else if(L[id]){P.sys=id;clearGhosts();reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const d=dt*(P.slow?.25:1);t+=d;const s=sys();
      if(s==='curve'&&phase==='hold'&&M.curveStrain(t)>=em){phase='unload';sm=M.sigma(P.mat,em,lab.mode);unloadT=0}
      if(s==='curve'&&phase==='unload')unloadT+=d;
      if(s==='wire'&&lab.mode==='real'&&M.wire(P,'real',P.m*ramp()).snap)dropY+=d*6;
      if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}place();sample()}}}

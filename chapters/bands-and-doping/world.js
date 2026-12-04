// World. Left: a flat picture of the crystal, 5 × 5 atoms each sharing 4 bonds (two dots per bond). In a doped crystal the centre
// atom is the dopant: arsenic frees a 5th electron, boron leaves a bond with a hole. Free electrons (blue) and holes (rings) wander;
// their numbers here are only a hint of which carrier is the majority, not the real counts. Right: the band picture to scale in eV:
// valence band, conduction band and the gap Eg, with donor or acceptor levels near the band edges, and electrons and holes in the bands.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const LX=-4.4,LY=4.2,SP=.95,NG=5,O=(NG-1)/2;
  const ag=new THREE.SphereGeometry(.2,18,12),mA=fill(0x9a9286,.25),mD=fill(COL.acc2,.4),mB=fill(COL.acc,.4),mM=fill(0xc9b27a,.3),atoms=[];
  const pos=(i,j)=>V(LX+(i-O)*SP,LY+(j-O)*SP);
  for(let i=0;i<NG;i++)for(let j=0;j<NG;j++){const m=new THREE.Mesh(ag,mA);m.position.copy(pos(i,j));root.add(m);atoms.push(m)}
  const bondDots=[],dg=new THREE.SphereGeometry(.045,8,6),dm=fill(0x1d1b18,.1);
  const bonds=[];for(let i=0;i<NG;i++)for(let j=0;j<NG;j++){if(i<NG-1)bonds.push([i,j,i+1,j]);if(j<NG-1)bonds.push([i,j,i,j+1])}
  // draw bonds as separate segments
  const segs=bonds.map(([a,b,c,d])=>{const l=line(0x8a8170,{opacity:.45});l.setPts([pos(a,b),pos(c,d)]);root.add(l);return l});
  bonds.forEach(([a,b,c,d],k)=>{const p1=pos(a,b),p2=pos(c,d),mid=p1.clone().add(p2).multiplyScalar(.5),dir=p2.clone().sub(p1).normalize(),nrm=V(-dir.y,dir.x);
    for(const s of[-1,1]){const m=new THREE.Mesh(dg,dm);m.position.copy(mid.clone().add(nrm.clone().multiplyScalar(.07*s)));root.add(m);bondDots.push({m,k,s})}});
  const cT=label('',{size:.18,color:'#1d1b18'});cT.position.set(LX,LY-2.75,0);root.add(cT);
  const dT=label('',{size:.17,color:'#e0662a'});dT.position.set(LX+.6,LY+.45,0);root.add(dT);
  const eg=new THREE.SphereGeometry(.08,12,8),me=fill(COL.blue,.6),ringG=new THREE.TorusGeometry(.085,.025,6,18),mh=fill(0x1d1b18,.1);
  const els=[],hos=[];for(let k=0;k<18;k++){const e=new THREE.Mesh(eg,me);root.add(e);els.push({m:e,x:0,y:0,a:Math.random()*6.28})}
  for(let k=0;k<8;k++){const h=new THREE.Mesh(ringG,mh);root.add(h);hos.push({m:h,x:0,y:0,a:Math.random()*6.28})}
  const key=label('● free electron   ○ hole',{size:.15,color:'#8a8170'});key.position.set(LX,LY+2.6,0);root.add(key);
  // band diagram
  const BX=1.6,BW=4.2,BY=1.2,BH=5.6,EM=7,by=E=>BY+BH*E/EM;
  const vb=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x7d9c3a,transparent:true,opacity:.35}));root.add(vb);
  const cb=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x5f8fd0,transparent:true,opacity:.35}));root.add(cb);
  const vbT=label('valence band',{size:.17,color:'#4c6a12'}),cbT=label('conduction band',{size:.17,color:'#2b5fa8'}),gT=label('',{size:.2,color:'#7b4dff'});root.add(vbT,cbT,gT);
  const gap=line(COL.acc),gh1=line(COL.acc),gh2=line(COL.acc);root.add(gap,gh1,gh2);
  const lev=[];for(let k=0;k<5;k++){const l=line(COL.acc2,{dashed:true});root.add(l);lev.push(l)}const levT=label('',{size:.15,color:'#e0662a'});root.add(levT);
  const be=[],bh=[];for(let k=0;k<10;k++){const e=new THREE.Mesh(eg,me);root.add(e);be.push(e);const h=new THREE.Mesh(ringG,mh);root.add(h);bh.push(h)}
  const tT=label('',{size:.17,color:'#5b544a'});tT.position.set(BX+BW/2,BY+BH+.45,0);root.add(tT);
  const axL=label('energy',{size:.15,color:'#8a8170'});axL.position.set(BX-.55,BY+BH/2,0);root.add(axL);
  let ne=2,nh=2,t=0;
  function counts(){if(P.mat==='metal')return[18,0];if(P.mat==='C')return[0,0];
    const c=M.carriers(P),r=Math.log10(c.ne/c.nh);let base=Math.min(4,Math.max(1,Math.round(1+Math.log10(c.ni/1e16)*.5)));
    if(Math.abs(r)<.5)return[base,base];return r>0?[Math.min(10,base+5),Math.max(0,r>4?0:1)]:[Math.max(0,r<-4?0:1),Math.min(8,base+5)]}
  function place(){const m=M.MAT[P.mat],c=M.carriers(P),dop=M.semi(P)?P.dop:'pure',ctr=Math.floor(NG*NG/2);
    atoms.forEach((a,k)=>{a.material=P.mat==='metal'?mM:k===ctr&&dop==='n'?mD:k===ctr&&dop==='p'?mB:mA});
    const sym={C:'C',Si:'Si',Ge:'Ge',metal:'metal'}[P.mat];
    cT.setText(P.mat==='metal'?'metal ions in a sea of free electrons':`${m.name} crystal: each atom shares 4 bonds`);
    dT.setText(dop==='n'?'As':dop==='p'?'B':'');
    // the hole bond of boron: remove one dot on the bond to its right
    const hb=bonds.findIndex(([a,b,c2,d])=>a===O&&b===O&&c2===O+1&&d===O);
    bondDots.forEach(d=>{d.m.visible=P.mat!=='metal'&&!(dop==='p'&&d.k===hb&&d.s===1)});segs.forEach(s=>s.visible=P.mat!=='metal');
    [ne,nh]=counts();
    els.forEach((e,k)=>{e.m.visible=k<ne});hos.forEach((h,k)=>{h.m.visible=k<nh});
    // bands
    const Eg=m.Eg,vt=2.2,ct=P.mat==='metal'?vt-.6:vt+Eg;vb.scale.set(BW,by(vt)-BY,1);vb.position.set(BX+BW/2,(BY+by(vt))/2,-.02);
    cb.scale.set(BW,BY+BH-by(ct),1);cb.position.set(BX+BW/2,(by(ct)+BY+BH)/2,-.03);
    vbT.position.set(BX+BW/2,BY+.4,0);cbT.position.set(BX+BW/2,BY+BH-.4,0);
    gap.visible=gh1.visible=gh2.visible=gT.visible=P.mat!=='metal';gap.setPts([V(BX+BW+.3,by(vt)),V(BX+BW+.3,by(ct))]);
    gh1.setPts([V(BX+BW+.2,by(vt)),V(BX+BW+.4,by(vt))]);gh2.setPts([V(BX+BW+.2,by(ct)),V(BX+BW+.4,by(ct))]);gT.setText(`Eg = ${m.Eg} eV`);gT.position.set(BX+BW+1.2,(by(vt)+by(ct))/2,0);
    tT.setText(P.mat==='metal'?'bands overlap: a conductor':`${m.name}: gap to scale`);
    lev.forEach((l,k)=>{l.visible=dop!=='pure';const x=BX+.4+k*.8,y=dop==='n'?by(ct)-.15:by(vt)+.15;l.setPts([V(x,y),V(x+.5,y)])});
    levT.visible=dop!=='pure';levT.setText(dop==='n'?'donor levels just below the conduction band (spacing enlarged)':'acceptor levels just above the valence band (spacing enlarged)');levT.position.set(BX+BW/2,dop==='n'?by(ct)-.45:by(vt)+.45,0);
    be.forEach((e,k)=>{e.visible=k<Math.min(ne,10);e.position.set(BX+.3+k*.4,by(ct)+.25+(k%2)*.18,0)});
    bh.forEach((h,k)=>{h.visible=k<Math.min(nh,10);h.position.set(BX+.3+k*.4,by(vt)-.25-(k%2)*.18,0)});
    els.forEach((e,k)=>{if(e.x===0&&e.y===0){e.x=(Math.random()-.5)*SP*NG*.9;e.y=(Math.random()-.5)*SP*NG*.9}});hos.forEach(h=>{if(h.x===0&&h.y===0){h.x=(Math.random()-.5)*SP*NG*.9;h.y=(Math.random()-.5)*SP*NG*.9}});
    lab.state={};move(0)}
  function move(dt){const L=SP*NG*.45;for(const c of[...els,...hos]){c.a+=(Math.random()-.5)*2*dt;const sp=.5;c.x+=Math.cos(c.a)*sp*dt;c.y+=Math.sin(c.a)*sp*dt;
      if(Math.abs(c.x)>L){c.x=Math.sign(c.x)*L;c.a=Math.PI-c.a}if(Math.abs(c.y)>L){c.y=Math.sign(c.y)*L;c.a=-c.a}c.m.position.set(LX+c.x,LY+c.y,.12)}}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([-.6,4,13],[-.6,3.8,0],46,[-.6,4.2,22]),crystal:shot([-4.4,4.2,7.5],[-4.4,4.1,0],46,[-4.4,4.3,12]),bands:shot([4,4,8.5],[4,3.9,0],46,[4,4.2,14])},
    onStep(){place()},
    onParam(){place()},
    action(id){if(id==='mat')P.mat=M.ORDER[(M.ORDER.indexOf(P.mat)+1)%M.ORDER.length];else if(id==='dop')P.dop=M.DOP[(M.DOP.indexOf(P.dop)+1)%M.DOP.length];place();lab.ui?.sync?.()},
    play(){},
    onTheme(){},
    update(dt){move(Math.min(dt,.05))}}}

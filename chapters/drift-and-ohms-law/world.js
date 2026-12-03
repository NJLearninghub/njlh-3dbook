// World: the inside of a metal wire. Blue dots are free electrons, grey dots the ions of the lattice, yellow one electron to
// follow. Each electron moves in a straight line at a fixed random speed, speeds up a little against E, and at random moments
// (on average every τ) collides and leaves in a random direction. Not to scale: time is slowed enormously and the drift is drawn
// in proportion to the true v_d (so twice the drift looks twice as fast) but far larger than it really is compared with the
// random speed. The V–I graph above the wire plots the current against the voltage. Every number shown comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,trail,COL} from '../../engine/sketch.js';
import {rod} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const LV=9,NE=110,U=1.5,TAU0=.22,KD=.45/1.1e-3,DMAX=2.4;   // visual length, electrons, random speed, visual τ for copper at 20 °C, drift scale, drift cap
const GO=V(1.2,1.95,-.4),GW=3,GH=1.6;                      // V–I graph origin, width (0 to 2 V), height
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const f=ink(new THREE.BoxGeometry(14,.12,8),{mat:fill(0xefe8d8),shadow:false});f.position.set(0,-3.3,-.5);root.add(f)}
  const glass=new THREE.MeshBasicMaterial({color:0x8fc9c0,transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false});
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(1,1,LV,40,1,true),glass);tube.rotation.z=Math.PI/2;root.add(tube);
  const rims=[-1,1].map(s=>{const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,8,40),fill(0x7a705e));r.rotation.y=Math.PI/2;r.position.x=s*LV/2;root.add(r);return r});
  // battery and leads (the + terminal on the left, so E points to the right inside the wire)
  const lmat=fill(0x3a3631),leads=new THREE.Group();root.add(leads);
  const batt=new THREE.Group();{const b=ink(new THREE.CylinderGeometry(.32,.32,1.4,24),{mat:fill(0x2f2b26)});const c=ink(new THREE.CylinderGeometry(.33,.33,.35,24),{mat:fill(0xd9a400,.1)});c.position.y=.5;
    const n=ink(new THREE.CylinderGeometry(.1,.1,.12,12),{mat:fill(0xb9b2a4)});n.position.y=.76;batt.add(b,c,n);batt.rotation.z=Math.PI/2;batt.position.set(0,-2.55,0)}root.add(batt);
  const bLab=label('',{size:.3});bLab.position.set(0,-2.0,.6);root.add(bLab);
  const plus=label('+',{size:.34,color:'#c8433a'}),minus=label('−',{size:.34,color:'#2b7de9'});plus.position.set(-1.05,-2.15,.4);minus.position.set(1.05,-2.15,.4);root.add(plus,minus);
  // ions and electrons
  const ionMat=fill(0x9a917f,.05),eMat=fill(COL.blue,.4);let ions=null,ionPos=[],ionPh=[];
  const elec=new THREE.InstancedMesh(new THREE.SphereGeometry(.055,10,8),eMat,NE);elec.frustumCulled=false;root.add(elec);
  const tag=ink(new THREE.SphereGeometry(.085,14,10),{mat:fill(0xffc24d,.6),hull:.03});root.add(tag);const tr=trail(0xd9a400,900);root.add(tr);
  const px=new Float32Array(NE),py=new Float32Array(NE),pz=new Float32Array(NE),vx=new Float32Array(NE),vy=new Float32Array(NE),vz=new Float32Array(NE);
  const eA=arrow(COL.ok,{radius:.035,head:.2,text:'E'}),iA=arrow(COL.acc2,{radius:.035,head:.2,text:'I'}),dA=arrow(COL.blue,{radius:.035,head:.2,text:'v_d (electrons)'});root.add(eA,eA.label,iA,iA.label,dA,dA.label);
  const note=label('not to scale',{size:.24,color:'#7a705e'});root.add(note);
  // V–I graph
  const gr=new THREE.Group();root.add(gr);
  {const ax=line(0x1d1b18);ax.setPts([V(GO.x,GO.y+GH+.25,GO.z),GO,V(GO.x+GW+.3,GO.y,GO.z)]);gr.add(ax);
    for(const v of[.5,1,1.5,2]){const t=line(0x1d1b18,{opacity:.5});const x=GO.x+GW*v/2;t.setPts([V(x,GO.y,GO.z),V(x,GO.y-.08,GO.z)]);gr.add(t)}
    const lv=label('V',{size:.26});lv.position.set(GO.x+GW+.5,GO.y,GO.z);const li=label('I',{size:.26});li.position.set(GO.x,GO.y+GH+.45,GO.z);
    const l2=label('2 V',{size:.2,color:'#7a705e'});l2.position.set(GO.x+GW,GO.y-.25,GO.z);gr.add(lv,li,l2)}
  const gLine=line(COL.acc),gGhost=line(0x7a705e,{dashed:true,opacity:.7}),gDot=ink(new THREE.SphereGeometry(.07,12,8),{mat:fill(COL.acc,.5)});gr.add(gLine,gGhost,gDot);
  const gLab=label('',{size:.24,color:'#7b4dff'}),imLab=label('',{size:.2,color:'#7a705e'});gr.add(gLab,imLab);
  let r=1,Imax=1,R0=1,drift=0,tv=TAU0,t=0,dirty=true,tT=1;
  const rand=()=>{const u=Math.random()*2-1,a=Math.random()*2*Math.PI,s=Math.sqrt(1-u*u);return[s*Math.cos(a),s*Math.sin(a),u]};
  function lattice(){if(ions){root.remove(ions);ions.geometry.dispose()}ionPos=[];ionPh=[];const ri=r-.14;
    for(let x=-LV/2+.3;x<LV/2;x+=.6)for(let y=-ri;y<=ri;y+=.42)for(let z=-ri;z<=ri;z+=.42)if(y*y+z*z<=ri*ri){ionPos.push(x,y,z);ionPh.push(Math.random()*6.3,Math.random()*6.3,Math.random()*6.3)}
    ions=new THREE.InstancedMesh(new THREE.SphereGeometry(.075,8,6),ionMat,ionPos.length/3);ions.frustumCulled=false;root.add(ions)}
  function geom(){r=.4+.45*Math.sqrt(P.A);tube.scale.set(r,1,r);rims.forEach(m=>m.scale.setScalar(r));lattice();
    for(let i=0;i<NE;i++){px[i]=(Math.random()-.5)*LV;let y,z;do{y=(Math.random()*2-1)*(r-.1);z=(Math.random()*2-1)*(r-.1)}while(y*y+z*z>(r-.1)**2);py[i]=y;pz[i]=z;const d=rand();vx[i]=U*d[0];vy[i]=U*d[1];vz[i]=U*d[2]}
    leads.children.forEach(c=>c.geometry?.dispose?.());leads.clear();
    for(const s of[-1,1]){leads.add(rod(V(s*LV/2,0,0),V(s*(LV/2+.5),0,0),.04,lmat),rod(V(s*(LV/2+.5),0,0),V(s*(LV/2+.5),-2.55,0),.04,lmat),rod(V(s*(LV/2+.5),-2.55,0),V(s*.76,-2.55,0),.04,lmat))}
    tr.clear()}
  function rates(){const vd=M.vd(P);drift=Math.max(-DMAX,Math.min(DMAX,KD*vd));tv=TAU0*M.tau(P)/M.tau({...P,mat:'cu',T:20});
    const y=r+.55;eA.set(V(-4,y,0),V(2.2,0,0));eA.visible=eA.label.visible=P.V>0;iA.set(V(-4,-r-.45,0),V(2.2,0,0));iA.visible=iA.label.visible=P.V>0;
    dA.set(V(-1,y+.05,0),V(-Math.max(.25,drift*1.2),0,0));dA.visible=dA.label.visible=P.V>0;note.position.set(3.6,-r-.4,r);
    // graph
    const Rn=M.R(P),end=(R)=>{const Ve=Math.min(2,Imax*R);return V(GO.x+GW*Ve/2,GO.y+GH*(Ve/R)/Imax,GO.z)};gLine.setPts([GO,end(Rn)]);gGhost.setPts([GO,end(R0)]);gGhost.visible=Math.abs(Rn/R0-1)>1e-3;
    const I=M.I(P);gDot.position.set(GO.x+GW*P.V/2,GO.y+Math.min(GH*1.08,GH*I/Imax),GO.z);dirty=true}
  function texts(){bLab.setText(`${M.fmt(P.V)} V`);gLab.setText(`slope = 1/R, R = ${M.fmt(M.R(P))} Ω`);gLab.position.set(GO.x+GW*.55,GO.y+GH+.35,GO.z);imLab.setText(`${M.fmt(Imax)} A`);imLab.position.set(GO.x-.45,GO.y+GH,GO.z);
    dA.label.setText(drift>=DMAX-1e-9?'v_d (electrons, capped)':'v_d (electrons)');dirty=false}
  function scale(){R0=M.R(P);Imax=2/R0*1.1}
  const tmp=new THREE.Matrix4();
  function step(dt){const a=-drift/tv,pc=dt/tv,rr=(r-.08)**2;
    for(let i=0;i<NE;i++){if(Math.random()<pc){const d=rand();vx[i]=U*d[0];vy[i]=U*d[1];vz[i]=U*d[2]}
      vx[i]+=a*dt;px[i]+=vx[i]*dt;py[i]+=vy[i]*dt;pz[i]+=vz[i]*dt;
      const q=py[i]*py[i]+pz[i]*pz[i];if(q>rr){const s=Math.sqrt(q),ny=py[i]/s,nz=pz[i]/s,vn=vy[i]*ny+vz[i]*nz;if(vn>0){vy[i]-=2*vn*ny;vz[i]-=2*vn*nz}py[i]=ny*(r-.08);pz[i]=nz*(r-.08)}
      if(px[i]<-LV/2){px[i]+=LV;if(i===0)tr.clear()}else if(px[i]>LV/2){px[i]-=LV;if(i===0)tr.clear()}}}
  function show(){for(let i=1;i<NE;i++){tmp.makeTranslation(px[i],py[i],pz[i]);elec.setMatrixAt(i,tmp)}tmp.makeTranslation(0,-99,0);elec.setMatrixAt(0,tmp);elec.instanceMatrix.needsUpdate=true;tag.position.set(px[0],py[0],pz[0]);
    const amp=.012+.05*Math.max(0,(P.T+273)/573),w=9;for(let j=0,k=0;j<ionPos.length;j+=3,k+=3){tmp.makeTranslation(ionPos[j]+amp*Math.sin(w*t+ionPh[k]),ionPos[j+1]+amp*Math.sin(w*1.13*t+ionPh[k+1]),ionPos[j+2]+amp*Math.sin(w*.87*t+ionPh[k+2]));ions.setMatrixAt(j/3,tmp)}ions.instanceMatrix.needsUpdate=true}
  geom();scale();rates();show();texts();lab.setPlaying?.(true);
  const shot=(pos,target,fov,pp,pf=62)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([2.2,2.4,10.5],[.4,0,0],50,[2.2,3,17.5])},
    onStep(){geom();scale();rates();texts();lab.setPlaying?.(true)},
    onParam(k){if(k==='trail'){tr.visible=P.trail;tr.clear();return}if(k==='A')geom();rates()},
    action(id){if(id==='mat'){const o=Object.keys(M.MAT);P.mat=o[(o.indexOf(P.mat)+1)%o.length];rates();lab.ui?.sync?.()}},
    play(){lab.setPlaying(!lab.playing)},
    update(dt){tT+=dt;if(dirty&&tT>.15){tT=0;texts()}if(!lab.playing)return;const h=Math.min(dt,.05);t+=h;const n=Math.ceil(h/.01);for(let k=0;k<n;k++)step(h/n);show();if(P.trail)tr.push(tag.position)}}}

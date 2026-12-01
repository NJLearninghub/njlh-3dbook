// World: a box of stand-in molecules. Pressure is measured from the momentum they actually give the walls, speeds go
// into a histogram beside Maxwell's curve, a nitrogen–helium mixture shares its energy through real elastic
// collisions, one molecule's zigzag shows the mean free path, and dumbbell molecules spin to show the extra degrees
// of freedom. Theory numbers come from model.js; the dots are simulated and only compared with it.
import * as THREE from 'three';
import {ink,fill,label,line,trail,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const f0=v=>Math.round(v),f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
const GREY='#7a705e';
const NMAX=200,BX0=-4.2,BY=.7,LY=M.LY,LZ=M.LZ;
// seeded random numbers so every run of a step starts the same way
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const gauss=()=>{let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const f=box(18,.06,4.5,0xe2dccd,0,{shadow:false});root.add(f)}
  const txt=(t,x,y,size=.3,color=GREY)=>{const l=label(t,{size,color});l.position.set(x,y,.3);root.add(l);return l};

  // ---------- the box: fixed left wall, sliding right wall ----------
  const back=new THREE.Mesh(new THREE.PlaneGeometry(1,LY),new THREE.MeshBasicMaterial({color:0xf6f1e6,transparent:true,opacity:.6}));back.position.z=-LZ/2;root.add(back);
  const edges=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.ink}));root.add(edges);
  const wallR=box(.12,LY+.3,LZ+.3,0x5f6b73);root.add(wallR);const handle=ink(new THREE.CylinderGeometry(.07,.07,1.2,10),{mat:fill(0x5f6b73)});handle.rotation.z=Math.PI/2;root.add(handle);
  const geo=new THREE.SphereGeometry(1,12,8),mol=new THREE.InstancedMesh(geo,new THREE.MeshToonMaterial({color:0xffffff}),NMAX*2);mol.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mol.frustumCulled=false;root.add(mol);
  {const c=new THREE.Color(1,1,1);for(let i=0;i<NMAX*2;i++)mol.setColorAt(i,c)}
  const bonds=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.ink}));root.add(bonds);
  const tr=trail(COL.acc,1500);tr.frustumCulled=false;root.add(tr);
  const boxL=label('',{size:.4,color:'#7b4dff'}),boxL2=label('',{size:.3,color:GREY});root.add(boxL,boxL2);
  const hits=[];for(let i=0;i<12;i++){const s=new THREE.Mesh(new THREE.RingGeometry(.08,.16,16),new THREE.MeshBasicMaterial({color:COL.acc2,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));s.userData.t=0;root.add(s);hits.push(s)}let hitI=0;

  // ---------- board on the right: speed histogram, energy bars ----------
  const GX0=2,GX1=7.6,GY0=1,GY1=4.6;
  const board=box(GX1-GX0+1.4,GY1-GY0+1.7,.1,0xf6f1e6,0,{shadow:false});board.position.set((GX0+GX1)/2-.1,(GY0+GY1)/2+.2,-.6);root.add(board);
  const bAxis=line(COL.ink),curve=line(COL.ink,{dashed:true});root.add(bAxis,curve);
  const NB=24,bars=[];for(let i=0;i<NB;i++){const b=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:COL.acc,transparent:true,opacity:.55}));root.add(b);bars.push(b)}
  const ticks=[];for(let i=0;i<6;i++){const t=line(COL.ink),l=label('',{size:.26,color:GREY});root.add(t,l);ticks.push({t,l})}
  const marks=['v_p','v̄','v_rms'].map((n,i)=>{const m=line([COL.ok,COL.blue,COL.red][i],{dashed:true}),l=label(n,{size:.28,color:['#2e9b5b','#2b7de9','#c8433a'][i]});root.add(m,l);return{m,l}});
  const bTitle=label('',{size:.36}),bNote=label('',{size:.3,color:GREY});bTitle.position.set((GX0+GX1)/2,GY1+.75,-.4);bNote.position.set((GX0+GX1)/2,GY0-.75,-.4);root.add(bTitle,bNote);
  const ebar=[];for(let i=0;i<5;i++){const b=box(.8,1,.3,0xffffff);root.add(b);const l=label('',{size:.28});root.add(l);ebar.push({b,l})}

  // ---------- molecules ----------
  const pos=new Float64Array(NMAX*3),vel=new Float64Array(NMAX*3),mass=new Float64Array(NMAX),spec=new Array(NMAX),ori=new Float64Array(NMAX*3),spin=new Float64Array(NMAX*3);
  let N=0,Lx=4,t=0,running=false,imp=0,impT=0,Pm=null,dist=0,ncoll=0,Tnow=300,hist=new Float64Array(NB),vmaxH=1500;const sys=()=>P.sys;
  const collide=()=>P.sys==='mix'||P.sys==='mfp';
  const vrad=i=>P.sys==='mfp'||P.sys==='mix'?P.d/2:spec[i]==='He'||spec[i]==='H2'?.08:.1;
  function place0(i,minD){for(let k=0;k<200;k++){const x=BX0+.25+rnd()*(Lx-.5),y=BY+.25+rnd()*(LY-.5),z=-LZ/2+.25+rnd()*(LZ-.5);let ok=true;
      if(minD)for(let j=0;j<i;j++){const dx=pos[j*3]-x,dy=pos[j*3+1]-y,dz=pos[j*3+2]-z;if(dx*dx+dy*dy+dz*dz<minD*minD){ok=false;break}}
      if(ok||k===199){pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;return}}}
  function thermalise(ids,T,Mref){// Maxwell velocities with σ for (T, Mref), rescaled so the group's <v²> is exactly 3σ²
    const s=M.sigma(T,Mref);let sum=0;for(const i of ids){for(let a=0;a<3;a++){vel[i*3+a]=gauss()*s;sum+=vel[i*3+a]**2}}
    const f=Math.sqrt(3*s*s*ids.length/sum);for(const i of ids)for(let a=0;a<3;a++)vel[i*3+a]*=f}
  function init(){seed=7;Lx=P.sys==='box'||P.sys==='mfp'?P.Lx:4;N=P.sys==='mix'?120:P.sys==='dof'?60:P.N;N=Math.min(N,NMAX);
    const ids=[...Array(N).keys()];
    for(const i of ids){spec[i]=P.sys==='mix'?(i%2?'He':'N2'):P.gas;mass[i]=M.mSim(M.GAS[spec[i]].M)}
    const minD=collide()?P.d*1.05:0;for(const i of ids)place0(i,minD);
    if(P.sys==='mix'){thermalise(ids.filter(i=>spec[i]==='N2'),P.T,28);thermalise(ids.filter(i=>spec[i]==='He'),P.T,28)}   // equal speed spreads
    else thermalise(ids,P.T,M.GAS[P.gas].M);
    for(const i of ids){const a=gauss(),b=gauss(),c=gauss(),n=Math.hypot(a,b,c)||1;ori[i*3]=a/n;ori[i*3+1]=b/n;ori[i*3+2]=c/n;const w=gauss(),x=gauss(),y=gauss();spin[i*3]=w;spin[i*3+1]=x;spin[i*3+2]=y}
    t=0;imp=0;impT=0;Pm=null;dist=0;ncoll=0;hist.fill(0);tr.clear();Tnow=P.T;lab.graph.clear()}
  const keSim=i=>.5*mass[i]*(vel[i*3]**2+vel[i*3+1]**2+vel[i*3+2]**2);
  const simToJ=300*M.kB/(M.S0*M.S0);                   // ½mv² in box units → joules
  function tempNow(){let k=0;for(let i=0;i<N;i++)k+=keSim(i);return k/N*simToJ/(1.5*M.kB)}
  function speciesKE(sp){let k=0,n=0;for(let i=0;i<N;i++)if(spec[i]===sp){k+=keSim(i);n++}return n?k/n*simToJ:0}
  function step(h){const x1=BX0+Lx,y0=BY,y1=BY+LY,z0=-LZ/2,z1=LZ/2;let di=0;
    for(let i=0;i<N;i++){const r=0;let k=i*3;
      for(let a=0;a<3;a++)pos[k+a]+=vel[k+a]*h;di+=Math.hypot(vel[k],vel[k+1],vel[k+2])*h;
      const lo=[BX0+r,y0+r,z0+r],hi=[x1-r,y1-r,z1-r];
      for(let a=0;a<3;a++){if(pos[k+a]<lo[a]&&vel[k+a]<0){vel[k+a]=-vel[k+a];pos[k+a]=2*lo[a]-pos[k+a];imp+=2*mass[i]*vel[k+a];flash(i,a,-1)}
        else if(pos[k+a]>hi[a]&&vel[k+a]>0){vel[k+a]=-vel[k+a];pos[k+a]=2*hi[a]-pos[k+a];imp+=2*mass[i]*-vel[k+a];flash(i,a,1)}}}
    dist+=di;
    if(collide()){const d2=P.d*P.d;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const dx=pos[j*3]-pos[i*3],dy=pos[j*3+1]-pos[i*3+1],dz=pos[j*3+2]-pos[i*3+2],r2=dx*dx+dy*dy+dz*dz;if(r2>=d2||r2===0)continue;
      const r=Math.sqrt(r2),nx=dx/r,ny=dy/r,nz=dz/r,vr=(vel[j*3]-vel[i*3])*nx+(vel[j*3+1]-vel[i*3+1])*ny+(vel[j*3+2]-vel[i*3+2])*nz;if(vr>=0)continue;   // already separating
      const mi=mass[i],mj=mass[j],J=2*vr/(mi+mj);vel[i*3]+=J*mj*nx;vel[i*3+1]+=J*mj*ny;vel[i*3+2]+=J*mj*nz;vel[j*3]-=J*mi*nx;vel[j*3+1]-=J*mi*ny;vel[j*3+2]-=J*mi*nz;ncoll++;
      if(i===0||j===0)trKink=true}}
    impT+=h;t+=h}
  let trKink=false;const i0Trail=()=>P.sys==='mfp';
  function flash(i,a,s){if(P.sys!=='box'||rnd()>.12)return;const h=hits[hitI++%hits.length];h.position.set(pos[i*3],pos[i*3+1],pos[i*3+2]);h.rotation.set(0,0,0);if(a===0)h.rotation.y=Math.PI/2;else if(a===1)h.rotation.x=Math.PI/2;h.userData.t=.35;void s}
  function draw(dt){const m=new THREE.Matrix4(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),p=new THREE.Vector3(),c=new THREE.Color(),bp=[];const di=P.sys==='dof'&&M.GAS[P.gas].f===5;
    for(let i=0;i<N;i++){const r=vrad(i);c.setHex(M.GAS[spec[i]].color);if(P.sys==='mfp'&&i===0)c.setHex(COL.acc);
      if(di){// spin the bond axis about a random axis, faster when hotter
        const w=Math.sqrt(Tnow/300)*2.2,ax=V(spin[i*3],spin[i*3+1],spin[i*3+2]).normalize(),o=V(ori[i*3],ori[i*3+1],ori[i*3+2]).applyAxisAngle(ax,w*dt).normalize();ori[i*3]=o.x;ori[i*3+1]=o.y;ori[i*3+2]=o.z;
        for(const s of[-1,1]){p.set(pos[i*3]+o.x*.11*s,pos[i*3+1]+o.y*.11*s,pos[i*3+2]+o.z*.11*s);sc.setScalar(.085);m.compose(p,q,sc);mol.setMatrixAt(2*i+(s>0?1:0),m);mol.setColorAt(2*i+(s>0?1:0),c);bp.push(p.clone())}}
      else{p.set(pos[i*3],pos[i*3+1],pos[i*3+2]);sc.setScalar(r);m.compose(p,q,sc);mol.setMatrixAt(2*i,m);mol.setColorAt(2*i,c);sc.setScalar(0);m.compose(p,q,sc);mol.setMatrixAt(2*i+1,m)}}
    for(let i=N;i<NMAX;i++){sc.setScalar(0);m.compose(p,q,sc);mol.setMatrixAt(2*i,m);mol.setMatrixAt(2*i+1,m)}
    mol.instanceMatrix.needsUpdate=true;if(mol.instanceColor)mol.instanceColor.needsUpdate=true;
    bonds.geometry.dispose();bonds.geometry=new THREE.BufferGeometry().setFromPoints(bp);
    for(const h of hits){h.userData.t=Math.max(h.userData.t-dt,0);h.material.opacity=h.userData.t*2}}
  function frame(){const x1=BX0+Lx,y0=BY,y1=BY+LY,z0=-LZ/2,z1=LZ/2,c=[[BX0,y0,z0],[x1,y0,z0],[x1,y1,z0],[BX0,y1,z0],[BX0,y0,z1],[x1,y0,z1],[x1,y1,z1],[BX0,y1,z1]],e=[0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7];
    edges.geometry.dispose();edges.geometry=new THREE.BufferGeometry().setFromPoints(e.map(i=>V(...c[i])));back.scale.x=Lx;back.position.set(BX0+Lx/2,BY+LY/2,-LZ/2-.01);
    wallR.position.set(x1+.06,BY+LY/2,0);handle.position.set(x1+.7,BY+LY/2,0);wallR.visible=handle.visible=P.sys==='box'||P.sys==='mfp';
    boxL.position.set(BX0+Lx/2,BY+LY+.6,.3);boxL2.position.set(BX0+Lx/2,BY-.35,1.7)}
  // ---------- board drawing ----------
  const bx=v=>GX0+v/vmaxH*(GX1-GX0);
  function boardMode(){const s=sys();const hist_=s==='speeds',en=s==='mix'||s==='dof';board.visible=hist_||en;bAxis.visible=curve.visible=hist_;bars.forEach(b=>b.visible=hist_);marks.forEach(k=>{k.m.visible=k.l.visible=hist_});ticks.forEach(k=>{k.t.visible=k.l.visible=hist_});
    ebar.forEach((e,i)=>{e.b.visible=e.l.visible=en&&(s==='mix'?i<2:i<(M.GAS[P.gas].f))});bTitle.visible=bNote.visible=hist_||en;
    if(hist_){const G=M.GAS[P.gas];vmaxH=Math.max(500,Math.ceil(M.vrms(Math.max(P.T,300),G.M)*2.4/500)*500);bAxis.setPts([V(GX0,GY1,-.5),V(GX0,GY0,-.5),V(GX1,GY0,-.5)]);
      const st=vmaxH/5;ticks.forEach((k,i)=>{const v=i*st,x=bx(v);k.t.setPts([V(x,GY0,-.5),V(x,GY0-.12,-.5)]);k.l.setText(i===5?`${f0(v)} m/s`:String(f0(v)));k.l.position.set(x,GY0-.38,-.45)});
      const pk=M.maxwell(M.vp(P.T,G.M),P.T,G.M),ys=(GY1-GY0)*.8/pk,pts=[];for(let i=0;i<=80;i++){const v=i/80*vmaxH;pts.push(V(bx(v),GY0+M.maxwell(v,P.T,G.M)*ys,-.45))}curve.setPts(pts);
      [M.vp,M.vmean,M.vrms].forEach((f,i)=>{const v=f(P.T,G.M),x=bx(v),y=GY0+M.maxwell(v,P.T,G.M)*ys;marks[i].m.setPts([V(x,GY0,-.44),V(x,y+.25,-.44)]);marks[i].l.position.set(x+(i-1)*.55,y+.55+(i===2?.0:0)+i*.0,-.4)});
      bTitle.setText(`${G.name[0].toUpperCase()+G.name.slice(1)} at ${P.T} K: v_rms = ${f0(M.vrms(P.T,G.M))} m/s`);bNote.setText('bars: the dots in the box · dashed: Maxwell’s curve')}}
  function boardDraw(){const s=sys();
    if(s==='speeds'){const G=M.GAS[P.gas],w=vmaxH/NB,cnt=new Float64Array(NB);let n=0;for(let i=0;i<N;i++){const v=Math.hypot(vel[i*3],vel[i*3+1],vel[i*3+2])*M.VSCALE,k=Math.floor(v/w);if(k<NB){cnt[k]++;}n++}
      const a=t<.05?1:.04;for(let k=0;k<NB;k++)hist[k]+=(cnt[k]-hist[k])*a;
      const pk=M.maxwell(M.vp(P.T,G.M),P.T,G.M),ys=(GY1-GY0)*.8/pk;
      for(let k=0;k<NB;k++){const h=Math.max(hist[k]/(n*w)*ys,.001),b=bars[k];b.scale.set((GX1-GX0)/NB*.9,h,1);b.position.set(bx((k+.5)*w),GY0+h/2,-.47)}}
    else if(s==='mix'){const k1=speciesKE('N2')*1e21,k2=speciesKE('He')*1e21,kt=M.keAvg(M.mixFinal(P.T,28,4))*1e21,sc=2.8/Math.max(M.keAvg(P.T)*1e21,1e-9);
      [[k1,'nitrogen',M.GAS.N2.color],[k2,'helium',M.GAS.He.color]].forEach(([k,n,c],i)=>{const e=ebar[i],h=Math.max(k*sc,.02);e.b.userData.mesh.material.color.setHex(c);e.b.scale.y=h;e.b.position.set(GX0+1.6+i*2.4,GY0+h/2,-.3);e.l.setText(`${n} ${f2(k)}`);e.l.position.set(GX0+1.6+i*2.4,GY0+h+.35,-.2)});
      bTitle.setText('Average kinetic energy per molecule (× 10⁻²¹ J)');bNote.setText(`both settle at (3/2)kT = ${f2(kt)} at ${f0(M.mixFinal(P.T,28,4))} K`)}
    else if(s==='dof'){const G=M.GAS[P.gas],hk=.5*M.kB*Tnow*1e21,sc=.9/2.07;const names=['moving x','moving y','moving z','spinning','spinning'];
      ebar.forEach((e,i)=>{if(i>=G.f)return;const h=hk*sc;e.b.userData.mesh.material.color.setHex(i<3?COL.blue:COL.acc2);e.b.scale.y=h;e.b.position.set(GX0+.7+i*1.05,GY0+h/2,-.3);e.l.setText(names[i]);e.l.position.set(GX0+.7+i*1.05,GY0-.35,-.2)});
      bTitle.setText(`Each way to hold energy gets ½kT = ${f2(hk)} × 10⁻²¹ J`);bNote.setText(`${G.name}: ${G.f} ways, so C_v = ${G.f}/2 R = ${f2(M.cv(G.f))} J/mol K`)}}
  function labels(){const s=sys();
    if(s==='box'){boxL.setText(Pm==null?'measuring pressure…':`P = ${f2(Pm)} P₀ (theory ${f2(M.pRatio(P))})`);boxL2.setText(`${N} molecules, ${f0(tempNow())} K, box length ${P.Lx}`)}
    else if(s==='speeds'){let v2=0;for(let i=0;i<N;i++)v2+=vel[i*3]**2+vel[i*3+1]**2+vel[i*3+2]**2;boxL.setText(`dots: v_rms = ${f0(Math.sqrt(v2/N)*M.VSCALE)} m/s`);boxL2.setText(`${N} ${M.GAS[P.gas].name} molecules (slowed down)`)}
    else if(s==='mix'){boxL.setText(`T nitrogen ${f0(speciesKE('N2')/(1.5*M.kB))} K · helium ${f0(speciesKE('He')/(1.5*M.kB))} K`);boxL2.setText(`${ncoll} collisions`)}
    else if(s==='mfp'){const lm=ncoll?dist/(2*ncoll):null;boxL.setText(lm?`λ measured ${f2(lm)} · theory ${f2(M.mfp(P.d,N/(Lx*LY*LZ)))}`:'counting collisions…');boxL2.setText(`${ncoll} collisions · the purple molecule leaves a trail`)}
    else{boxL.setText(`${M.GAS[P.gas].name}: T = ${f1(Tnow)} K`);boxL2.setText(M.GAS[P.gas].f===5?'dumbbells: they move and spin':'single atoms: they can only move')}}
  function measure(){if(P.sys!=='box')return;const A=2*(Lx*LY+Lx*LZ+LY*LZ),th=M.pSimTheory(N,P.T,Lx),P0=M.pSimTheory(100,300,4);
    if(impT>0){const inst=imp/(A*impT)/P0;if(Pm==null){if(t>=.6)Pm=inst}else Pm+=(inst-Pm)*Math.min(impT/1.5,1)}imp=0;impT=0;void th}
  function sample(){if(!lab.graph.on)return;if(P.sys==='box'&&Pm!=null)lab.graph.push(t,{m:Pm,th:M.pRatio(P)});else if(P.sys==='mix')lab.graph.push(t,{a:speciesKE('N2')*1e21,b:speciesKE('He')*1e21})}
  function setGraph(){const g=lab.graph;if(!P.graph||!(P.sys==='box'||P.sys==='mix')){g.show(false);return}
    if(P.sys==='box')g.set([{key:'m',label:'measured',unit:'P₀',color:'acc',range:Math.max(2.5,M.pRatio(P)*1.6)},{key:'th',label:'theory',unit:'P₀',color:'ink',range:Math.max(2.5,M.pRatio(P)*1.6)}],{title:'Pressure from wall hits',window:20,positive:true,xlabel:'t (s)'});
    else g.set([{key:'a',label:'nitrogen',unit:'× 10⁻²¹ J',color:'blue',range:M.keAvg(P.T)*1e21*1.3},{key:'b',label:'helium',unit:'× 10⁻²¹ J',color:'acc2',range:M.keAvg(P.T)*1e21*1.3}],{title:'Average KE: collisions share it out',window:25,positive:true,xlabel:'t (s)'});
    g.show(true)}
  function layout(){init();frame();boardMode();setGraph();draw(0);boardDraw();labels();state()}
  function reset(){running=false;lab.setPlaying(false);layout()}
  function state(){const s=P.sys;let v2=0;for(let i=0;i<N;i++)v2+=vel[i*3]**2+vel[i*3+1]**2+vel[i*3+2]**2;
    lab.state={t,Pm,Tm:s==='dof'?Tnow:tempNow(),vms:Math.sqrt(v2/Math.max(N,1))*M.VSCALE,k1:s==='mix'?speciesKE('N2')*1e21:null,k2:s==='mix'?speciesKE('He')*1e21:null,lm:ncoll?dist/(2*ncoll):null,nc:ncoll}}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function heat(){// 1000 J into 1 mol: scale speeds so the translational temperature follows ΔT = Q/(nC_v)
    const T2=Tnow+M.dT(M.HEAT_Q,M.GAS[P.gas].f),f=Math.sqrt(T2/Tnow);for(let i=0;i<N*3;i++)vel[i]*=f;Tnow=T2;running=true;lab.setPlaying(true);boardDraw();labels();state()}
  lab.state={};layout();
  const inspect=[
    {obj:back,title:'The molecules',read:l=>{const s=l.state||{};return[['dots',`${N}`],['gas',P.sys==='mix'?'nitrogen + helium':M.GAS[P.gas].name],['T from their energy',`${f0(s.Tm??P.T)} K`],['v_rms (scaled to real)',`${f0(s.vms??0)} m/s`]]},note:()=>'The dots move about 190 times slower than real molecules.'},
    {obj:wallR,title:'Sliding wall',read:()=>[['box length',`${Lx} units`],['volume',`${f2(Lx/4)} × the starting box`],['P theory',`${f2(M.pRatio(P))} P₀`]],note:()=>'Each molecule bouncing off it gives a push of 2mv.'},
    {obj:board,title:'The board',read:()=>{const G=M.GAS[P.gas];return P.sys==='speeds'?[['v_p',`${f0(M.vp(P.T,G.M))} m/s`],['v̄',`${f0(M.vmean(P.T,G.M))} m/s`],['v_rms',`${f0(M.vrms(P.T,G.M))} m/s`]]:P.sys==='mix'?[['(3/2)kT at the end',`${f2(M.keAvg(M.mixFinal(P.T,28,4))*1e21)} × 10⁻²¹ J`]]:[['f',`${G.f}`],['C_v',`${f2(M.cv(G.f))} J/mol K`],['C_p',`${f2(M.cp(G.f))} J/mol K`],['γ',f2(M.gamma(G.f))]]}}];
  const shot={pos:[1.4,3,13.5],target:[1.4,2.6,0],fov:46,drift:.03,portrait:{pos:[1.4,3,21],target:[1.4,3.2,0],fov:62}};
  return{layers:L,inspect,shots:{box:{...shot,pos:[-1.2,3,11],target:[-1.2,2.4,0],portrait:{pos:[-1.2,3,15],target:[-1.2,2.8,0],fov:62}},speeds:shot,mix:shot,mfp:{...shot,pos:[-1.2,3,11],target:[-1.2,2.4,0],portrait:{pos:[-1.2,3,15],target:[-1.2,2.8,0],fov:62}},dof:shot},
    onStep(){reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}const was=running;reset();if(was){running=true;lab.setPlaying(true)}},
    action(id){if(id==='go')go();
      else if(id==='gas'){const o=P.sys==='dof'?['He','N2']:M.ORDER;P.gas=o[(o.indexOf(P.gas)+1)%o.length];go()}
      else if(id==='heat')heat();
      else if(['box','speeds','mix','mfp','dof'].includes(id)){P.sys=id;if(id==='dof'&&!['He','N2'].includes(P.gas))P.gas='He';reset();lab.rig.go(id)}},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing){return}const d=Math.min(dt,1/20)*(P.slow?.25:1),n=Math.ceil(d/(1/240));for(let i=0;i<n;i++)step(d/n);if(i0Trail())tr.push(V(pos[0],pos[1],pos[2]));measure();draw(d);boardDraw();labels();state();sample()}}}

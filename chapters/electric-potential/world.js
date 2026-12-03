// World: the charges lie on a floor board; above it, a surface whose height is the potential V at each point (squeezed with
// h = H·tanh(asinh(V/V0)/3) so the peaks fit; the squeeze only changes heights, never which way things slope). Rings on the
// surface are equipotentials at equal steps of V (their shadows are on the floor); blue lines on the surface are field lines,
// drawn from model.E. A probe P reads V and E; a test charge q0 can be carried from A to B along two paths, adding −q0E·dl.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import {chargeBall,traceLine,coneMarkers,drag} from '../../engine/em.js';
import * as M from './model.js';
const V3=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.12,B=36,N=96,HM=2.4,FL=-2.9;                 // units per cm, board half-size (cm), grid cells, max height, floor height
const nice=x=>{const e=10**Math.floor(Math.log10(x)),m=x/e;return(m<1.5?1:m<3.5?2:m<7.5?5:10)*e};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  {const f=ink(new THREE.BoxGeometry(2*B*S+.6,.12,2*B*S+.6),{mat:fill(0xefe8d8),shadow:false});f.position.y=FL-.06;root.add(f)}
  // surface
  const geo=new THREE.PlaneGeometry(2*B*S,2*B*S,N,N);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,cols=new Float32Array(pos.count*3);geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  const surf=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:.92}));root.add(surf);
  const wire=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.PlaneGeometry(1,1,1,1)),new THREE.LineBasicMaterial({visible:false}));root.add(wire);
  const ringUp=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({vertexColors:true})),ringDn=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.7}));root.add(ringUp,ringDn);
  const fmat=new THREE.LineBasicMaterial({color:0x1f5fbf}),flines=new THREE.LineSegments(new THREE.BufferGeometry(),fmat),fcones=coneMarkers(0x1f5fbf,500,{r:.06,h:.18});root.add(flines,fcones);
  const balls=[],stems=[];for(let i=0;i<6;i++){const b=chargeBall(1,{r:.2,labelSize:.3,lift:.45});root.add(b);balls.push(b);const s=line(0x7a705e,{dashed:true,opacity:.6});root.add(s);stems.push(s)}
  // probe, A, B, test charge
  const probe=ink(new THREE.SphereGeometry(.14,18,12),{mat:fill(0xffc24d,.5),hull:.06});root.add(probe);
  const pStem=line(0x7a705e,{dashed:true,opacity:.7});root.add(pStem);const pDot=ink(new THREE.CylinderGeometry(.09,.09,.02,16),{mat:fill(0xffc24d,.3),shadow:false});root.add(pDot);
  const pLab=label('',{size:.3});root.add(pLab);const eA=arrow(COL.ok,{radius:.035,head:.2,text:'E'});root.add(eA,eA.label);
  const mk=t=>{const m=ink(new THREE.SphereGeometry(.1,14,10),{mat:fill(COL.acc,.4)});const l=label(t,{size:.34,color:'#7b4dff'});root.add(m,l);return{m,l}};const A=mk('A'),Bm=mk('B');
  const path1=line(COL.acc,{opacity:.9}),path2=line(COL.acc,{dashed:true,opacity:.9});root.add(path1,path2);
  const tq=ink(new THREE.SphereGeometry(.13,16,12),{mat:fill(0xffffff,.4),hull:.05});root.add(tq);const wLab=label('',{size:.32});root.add(wLab);
  const info=label('',{size:.34});info.position.set(0,HM+1.1,-B*S);root.add(info);
  let cs=[],V0=1,dV=1,eSc=1;
  const toS=(x,y,h=0)=>V3(x*S,h,-y*S);
  const hOf=v=>!isFinite(v)?Math.sign(v)*HM:HM*Math.tanh(Math.asinh(v/V0)/3);
  const Vm=(x,y)=>M.V(x/100,y/100,cs);            // cm in, volts out
  const vals=new Float32Array((N+1)*(N+1));
  const cP=new THREE.Color(COL.red),cN=new THREE.Color(COL.blue),cZ=new THREE.Color(0xf4efe4),tmp=new THREE.Color();
  function clearProbe(){for(const c of cs){const dx=P.px-c.x*100,dy=P.py-c.y*100;if(Math.hypot(dx,dy)<1.5){P.py=c.y*100+(dy>=0?2:-2)}}}
  function rebuild(){cs=M.charges(P).filter(c=>c.q!==0);clearProbe();const sq=cs.reduce((s,c)=>s+Math.abs(c.q),0);V0=sq>0?M.k*sq/.3:1;dV=nice(V0*.4);
    // heights and colours
    for(let i=0;i<pos.count;i++){const x=pos.getX(i)/S,y=-pos.getZ(i)/S;let v=Vm(x,y);if(!isFinite(v))v=Math.sign(v)*1e12;vals[i]=v;const h=hOf(v);pos.setY(i,h);
      const t=Math.min(1,Math.abs(h)/HM*1.3);tmp.copy(cZ).lerp(h>=0?cP:cN,t);cols.set([tmp.r,tmp.g,tmp.b],i*3)}
    pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals();
    contours();fieldLines();placeCharges();placeAB();probeAt()}
  // equipotentials: marching squares on the grid, at V = n·dV
  function contours(){const up=[],dn=[],cu=[],cd=[],lv=[0];for(let n=1;n<=14;n++)lv.push(n*dV,-n*dV);
    const n1=N+1,cell=2*B/N,X=i=>-B+i*cell,Y=j=>B-j*cell;   // PlaneGeometry rotated: row j runs from y=+B (back) to −B
    for(const L0 of lv){const h=hOf(L0),c=L0===0?new THREE.Color(COL.ok):L0>0?new THREE.Color(0xa83226):new THREE.Color(0x1d4f9a);
      for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=vals[j*n1+i]-L0,b=vals[j*n1+i+1]-L0,c2=vals[(j+1)*n1+i+1]-L0,d=vals[(j+1)*n1+i]-L0;
        const pts=[];const ed=(p,q,x1,y1,x2,y2)=>{if((p>0)!==(q>0)){const t=p/(p-q);pts.push([x1+(x2-x1)*t,y1+(y2-y1)*t])}};
        ed(a,b,X(i),Y(j),X(i+1),Y(j));ed(b,c2,X(i+1),Y(j),X(i+1),Y(j+1));ed(c2,d,X(i+1),Y(j+1),X(i),Y(j+1));ed(d,a,X(i),Y(j+1),X(i),Y(j));
        for(let k=0;k+1<pts.length;k+=2){for(const q of[pts[k],pts[k+1]]){up.push(q[0]*S,h+.025,-q[1]*S);dn.push(q[0]*S,FL+.03,-q[1]*S);cu.push(c.r,c.g,c.b);cd.push(c.r,c.g,c.b)}}}}
    for(const [o,p,c] of[[ringUp,up,cu],[ringDn,dn,cd]]){o.geometry.dispose();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));o.geometry=g}
    ringUp.visible=ringDn.visible=P.contours}
  function fieldLines(){const segs=[],set=[];flines.visible=fcones.visible=P.lines;if(!P.lines||!cs.length){flines.geometry.dispose();flines.geometry=new THREE.BufferGeometry();fcones.place([]);return}
    const Ef=p=>{const [ex,ey]=M.E(p.x/S/100,-p.z/S/100,cs);return V3(ex,0,-ey)};const pos=cs.filter(c=>c.q>0),src=pos.length?pos:cs,sg=pos.length?1:-1,mx=Math.max(...src.map(c=>Math.abs(c.q)));
    for(const c of src){const o=toS(c.x*100,c.y*100),n=Math.max(6,Math.round(12*Math.abs(c.q)/mx));
      for(let i=0;i<n;i++){const a=2*Math.PI*(i+.5)/n,st=o.clone().add(V3(Math.cos(a)*.16,0,Math.sin(a)*.16));
        const pts=traceLine(Ef,st,{sign:sg,ds:.06,max:600,bx:B*S,by:1,bz:B*S,stop:p=>cs.some(q=>Math.sign(q.q)===-sg&&Math.hypot(p.x-q.x*100*S,p.z+q.y*100*S)<.14)});
        for(const p of pts)p.y=hOf(Vm(p.x/S,-p.z/S))+.03;for(let k=1;k<pts.length;k++)segs.push(pts[k-1],pts[k]);set.push([pts,sg])}}
    flines.geometry.dispose();flines.geometry=new THREE.BufferGeometry().setFromPoints(segs);fcones.place(set,1.3)}
  function placeCharges(){balls.forEach((b,i)=>{const c=cs[i],on=!!c;b.visible=stems[i].visible=on;if(!on){b.tag.visible=false;return}
    const x=c.x*100,y=c.y*100,tip=hOf(Vm(x+1.2,y)),s=toS(x,y,tip+(c.q>0?.3:-.3));b.position.copy(s);b.setQ(c.q,cs.length<=2?`${c.q>0?'+':'−'}${M.fmt(Math.abs(c.q))} C`:'');
    stems[i].setPts([toS(x,y,FL+.04),s])})}
  // path
  let run=null,wSoFar=null,wMax=0,graphOn=false;const pts=w=>M.pathPts(P,w,240);
  function placeAB(){const lift=(x,y)=>toS(x,y,hOf(Vm(x,y))+.07);A.m.position.copy(lift(P.ax,P.ay));A.l.position.copy(A.m.position).add(V3(0,.4,0));Bm.m.position.copy(lift(P.bx,P.by));Bm.l.position.copy(Bm.m.position).add(V3(0,.4,0));
    path1.setPts(pts(1).map(([x,y])=>lift(x,y)));path2.setPts(pts(2).map(([x,y])=>lift(x,y)));path1.material.opacity=P.path===1?.95:.35;path2.material.opacity=P.path===2?.95:.35;
    if(!run){tq.position.copy(A.m.position);tq.visible=false;wLab.visible=false}}
  function setGraph(){lab.graph.set([{key:'W',label:'W by outside agent',unit:'J',color:'acc',range:()=>Math.max(Math.abs(M.workAB(P))*1.5,wMax*1.1,1e-12)}],{title:'Work done so far along the path',window:5,xlabel:'t (s)'});lab.graph.show(true);graphOn=true}
  function go(){const pp=pts(P.path);run={pp,i:0,t:0,dur:4};wSoFar=0;wMax=0;tq.visible=wLab.visible=true;lab.state={w:0};setGraph();lab.graph.clear();lab.setPlaying(true);lab.beep?.(300,.08,'triangle')}
  function stopRun(){run=null;wSoFar=null;lab.state=null;lab.setPlaying(false);tq.visible=wLab.visible=false;if(graphOn){lab.graph.show(false);graphOn=false}}
  // probe
  let pDirty=true,pT=1;
  function probeAt(){const v=Vm(P.px,P.py),h=hOf(v);probe.position.copy(toS(P.px,P.py,h+.12));pDot.position.copy(toS(P.px,P.py,FL+.02));pStem.setPts([pDot.position,probe.position]);
    const [ex,ey]=M.Ecm(P,P.px,P.py),em=Math.hypot(ex,ey);let vec=V3(ex,0,-ey).multiplyScalar(eSc);const cap=vec.length()>2.4;if(cap)vec.setLength(2.4);
    eA.set(probe.position.clone(),vec);eA.visible=eA.label.visible=em>0&&isFinite(em);pLab.position.copy(probe.position).add(V3(0,.45,0));plane.constant=-probe.position.y;pDirty=true;
    info.setText(M.Vcm(P,P.px,P.py)===0||Math.abs(v)<1e-6*V0?'V = 0 here':em<1e-6*V0?'E = 0 here: the surface is flat':'')}
  function probeText(){const v=Vm(P.px,P.py),[ex,ey]=M.Ecm(P,P.px,P.py),em=Math.hypot(ex,ey);pLab.setText(`P: V = ${M.fmt(Math.abs(v)<1e-6*V0?0:v)} V`);
    eA.label.setText(`|E| = ${M.fmt(em<1e-6*V0?0:em)} N/C${eA.cap?'':''}`);pDirty=false}
  function setScale(){const [ex,ey]=M.Ecm(P,P.px,P.py),em=Math.hypot(ex,ey);eSc=em>0&&isFinite(em)?1.3/em:1}
  const plane=new THREE.Plane(V3(0,1,0),0);let syncT=0;
  drag(lab,[{obj:probe}],{plane,onMove(_,pt){P.px=Math.max(-B,Math.min(B,Math.round(pt.x/S*2)/2));P.py=Math.max(-B,Math.min(B,Math.round(-pt.z/S*2)/2));
      for(const c of cs){if(Math.hypot(P.px-c.x*100,P.py-c.y*100)<1.5)P.py+=P.py>=c.y*100?1.5:-1.5}probeAt();const now=performance.now();if(now-syncT>150){syncT=now;lab.ui?.sync?.()}},onEnd(){lab.ui?.sync?.()}});
  setScale();rebuild();probeText();
  const shot=(pos,target,fov,pp,pf=60)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{main:shot([6.5,5.6,8.6],[0,-.2,0],46,[9.5,8.5,13.5]),top:shot([0,10.5,1.4],[0,0,0],46,[0,15.5,2])},
    onStep(){stopRun();setScale();rebuild();probeText()},
    onParam(k){if(k==='contours'){ringUp.visible=ringDn.visible=P.contours;return}if(k==='q0'){stopRun();return}stopRun();if(k!=='lines')setScale();rebuild()},
    action(id){if(id==='cfg'){const o=['single','dipole','pair','hex'];P.cfg=o[(o.indexOf(P.cfg)+1)%o.length];stopRun();setScale();rebuild()}
      else if(id==='zero'){const z=M.zeroPoints(P.q1,P.q2,P.d/100);if(z.length){const xs=z.map(v=>-P.d/2+v*100),cur=xs.findIndex(x=>Math.abs(x-P.px)<.5&&Math.abs(P.py)<.5);P.px=Math.round(xs[(cur+1)%xs.length]*10)/10;P.py=0;
          if(Math.abs(P.px)>B)P.px=Math.sign(P.px)*B;probeAt()}}
      else if(id==='go')go();
      else if(id==='swap'){P.path=P.path===1?2:1;stopRun();placeAB()}
      lab.ui?.sync?.()},
    play(){if(!run)go();else lab.setPlaying(!lab.playing)},
    onTheme(){if(graphOn){lab.graph.legend();lab.graph.dirty=true}},
    update(dt){pT+=dt;if(pDirty&&pT>.12){pT=0;probeText()}
      if(!run||!lab.playing)return;const r=run,n=r.pp.length-1;r.t=Math.min(r.dur,r.t+dt);const target=Math.round(r.t/r.dur*n);
      if(target>r.i){wSoFar+=M.workAlong(P,r.pp.slice(r.i,target+1));r.i=target;wMax=Math.max(wMax,Math.abs(wSoFar))}
      const [x,y]=r.pp[r.i];tq.position.copy(toS(x,y,hOf(Vm(x,y))+.16));wLab.position.copy(tq.position).add(V3(0,.42,0));
      lab.state={w:wSoFar};if(graphOn)lab.graph.push(r.t,{W:wSoFar});
      if(Math.floor(r.t*8)!==Math.floor((r.t-dt)*8)||r.t>=r.dur)wLab.setText(`q₀: W = ${M.fmt(wSoFar)} J`);
      if(r.t>=r.dur){run=null;lab.setPlaying(false);wLab.setText(`at B: W = ${M.fmt(wSoFar)} J`)}}}}

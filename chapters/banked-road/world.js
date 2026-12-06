// A banked circular road (a cone-shaped ring), a car going round it, and the forces on the car.
// The road is drawn at a fixed size whatever R is; the bank angle is drawn true.
import * as THREE from 'three';
import {ink,fill,arrow,line,label,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const RI=3.4,RO=5.6,RC=4.5,HALF=(RO-RI)/2-.45;   // inner, outer and centre-lane radius (scene units)
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={road:new THREE.Group(),car:new THREE.Group(),forces:new THREE.Group()};for(const g of Object.values(L))root.add(g);
  const rad=d=>d*Math.PI/180;
  // ---- road
  let road=null,rim=null;const roadMat=fill(0xd9d2c3),markMat=new THREE.LineDashedMaterial({color:0xffffff,dashSize:.35,gapSize:.3});
  const hAt=r=>(r-RI)*Math.tan(rad(P.th));
  function buildRoad(){if(road){L.road.remove(road);road.traverse(o=>o.geometry?.dispose())}if(rim){L.road.remove(rim);rim.geometry.dispose()}
    const H=hAt(RO),pts=[new THREE.Vector2(RI-.001,-.04),new THREE.Vector2(RI,0),new THREE.Vector2(RO,H),new THREE.Vector2(RO,-.04)];
    road=ink(new THREE.LatheGeometry(pts,120),{mat:roadMat,thr:30});L.road.add(road);
    const c=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2;c.push(new THREE.Vector3(Math.cos(a)*RC,hAt(RC)+.012,Math.sin(a)*RC))}
    rim=new THREE.Line(new THREE.BufferGeometry().setFromPoints(c),markMat);rim.computeLineDistances();L.road.add(rim)}
  buildRoad();
  const pole=ink(new THREE.CylinderGeometry(.06,.06,1.4,12),{thr:40});pole.position.y=.7;L.road.add(pole);
  const radius=line(COL.ink,{dashed:true}),rLab=label('R',{size:.8});L.road.add(radius,rLab);
  const bank=line(COL.acc,{}),thLab=label('θ',{color:'#7b4dff',size:.8});L.road.add(bank,thLab);
  // ---- car: body along local x (forward), y = road normal, z = across the road
  const car=new THREE.Group();L.car.add(car);
  const body=ink(new THREE.BoxGeometry(1.1,.32,.56),{mat:fill(COL.blue,.25),thr:30});body.position.y=.3;car.add(body);
  const cab=ink(new THREE.BoxGeometry(.55,.24,.5),{mat:fill(0xeaf2ff),thr:30});cab.position.set(-.08,.58,0);car.add(cab);
  const wg=new THREE.CylinderGeometry(.14,.14,.1,16);wg.rotateX(Math.PI/2);
  for(const [x,z] of [[.36,.3],[.36,-.3],[-.36,.3],[-.36,-.3]]){const w=ink(wg,{mat:fill(0x2a2723),thr:40});w.position.set(x,.14,z);car.add(w)}
  const skid=line(COL.red,{dashed:true});L.car.add(skid);
  // ---- forces (lengths in units of mg)
  const K=1.5,cap=3.2;
  const aW=arrow(COL.red,{text:'mg'}),aN=arrow(COL.blue,{text:'N'}),aF=arrow(COL.acc2,{text:'f'}),aC=arrow(COL.ok,{text:'mv²/R'});
  for(const a of [aW,aN,aF,aC])L.forces.add(a,a.label);
  // ---- motion
  let phi=Math.PI/2,slip=0,off=0,offT=0;const section=()=>lab.rig?.name==='section';
  const omegaScene=()=>{const w=P.R>0?P.v/P.R:0;return P.v<=0?0:Math.min(2.2,Math.max(.18,w))};
  const pos=new THREE.Vector3(),u=new THREE.Vector3(),t=new THREE.Vector3(),n=new THREE.Vector3(),s=new THREE.Vector3(),m4=new THREE.Matrix4(),tn=new THREE.Vector3();
  function place(){const r=RC+slip,th=rad(P.th);u.set(Math.cos(phi),0,Math.sin(phi));t.set(Math.sin(phi),0,-Math.cos(phi));
    n.set(0,Math.cos(th),0).addScaledVector(u,-Math.sin(th));s.copy(u).multiplyScalar(Math.cos(th)).setY(Math.sin(th));
    pos.copy(u).multiplyScalar(r).setY(hAt(r));car.position.copy(pos);tn.crossVectors(t,n);m4.makeBasis(t,n,tn);car.quaternion.setFromRotationMatrix(m4);
    radius.setPts([new THREE.Vector3(0,hAt(RC)*.0+.02,0),new THREE.Vector3(u.x*r,.02,u.z*r)]);rLab.position.set(u.x*r*.5,.3,u.z*r*.5);
    // bank-angle mark at the car: a horizontal line and the road's slope line
    const b0=pos.clone().addScaledVector(u,-.9).setY(hAt(RC+slip-.9)+.01);bank.setPts([b0,b0.clone().addScaledVector(u,1.6),b0.clone(),b0.clone().addScaledVector(s,1.6)]);
    thLab.position.copy(b0).addScaledVector(u,1.1).add(new THREE.Vector3(0,.12+.25*Math.tan(th),0));bank.visible=thLab.visible=P.th>0&&section();
    const F=M.forces(P),mg=F.W||1,c=pos.clone().addScaledVector(n,.34),Ls=x=>Math.max(-cap,Math.min(cap,K*x/mg));
    aW.set(c,new THREE.Vector3(0,-Ls(F.W),0));aN.set(c,n.clone().multiplyScalar(Ls(F.N)));
    const st=M.grip(P),fUsed=st==='holds'?F.f:Math.sign(F.f)*P.mu*F.N;     // when slipping, friction is at its limit μN
    aF.set(c,s.clone().multiplyScalar(-Ls(fUsed)));aC.set(c,u.clone().multiplyScalar(-Ls(F.F)));
    L.forces.visible=!!P.showF}
  function resetSlip(){slip=0;off=0;offT=0;skid.visible=false}
  return{layers:L,
    shots:{overview:{pos:[0,9.5,11.5],target:[0,.6,0],fov:40,drift:.05},section:{pos:[7.6,3.2,4.7],target:[0,1.05,4.5],fov:34},
      top:{pos:[0,15,1.5],target:[0,0,0],fov:38}},
    onStep(st){resetSlip();lab.setPlaying(st.shot!=='section');if(st.shot==='section')phi=Math.PI/2;buildRoad();place()},
    onParam(k){if(k==='th')buildRoad();if(k!=='showF')resetSlip();place()},
    play(){if(section())phi=Math.PI/2;lab.setPlaying(!lab.playing)},
    update(dt){const st=M.grip(P);
      if(lab.playing){phi-=omegaScene()*dt;if(phi<-Math.PI)phi+=2*Math.PI}
      // slipping: the car drifts across the road (outward when too fast, downward when too slow), then is put back
      if(st==='holds'){slip*=Math.max(0,1-4*dt);skid.visible=false}
      else{const dir=st==='out'?1:-1,F=M.forces(P),ex=Math.min(3,(Math.abs(F.f)-P.mu*F.N)/(F.W||1));
        if(off<1){slip=Math.max(-HALF-.3,Math.min(HALF+.3,slip+dir*(.25+.9*ex)*dt));if(Math.abs(slip)>=HALF+.3){off=1;offT=0}}
        else if((offT+=dt)>1.4){slip=0;off=0}
        skid.visible=true;skid.setPts([pos.clone().addScaledVector(u,-slip).setY(hAt(RC)+.03),pos.clone().setY(pos.y+.03)])}
      place()}}}

// World: two scenes. Rain: a person with an umbrella on the ground; rain streaks move with the rain's velocity in the chosen frame
// (the ground's or the person's). A velocity triangle floats beside the person. Boat: a river 6 units wide (whatever the real width),
// flowing along +x; the boat crosses along its ground velocity, leaving a trail. Arrows: blue = water, orange = boat relative to
// water, purple = boat over the ground.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const KR=.11,NR=260,BX=6.5,BH=8;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={rain:new THREE.Group(),boat:new THREE.Group()};root.add(L.rain,L.boat);
  // ───────── rain ─────────
  const ground=ink(new THREE.BoxGeometry(2*BX+2,.1,6),{mat:fill(0xd9d2c0)});ground.position.y=-.05;L.rain.add(ground);
  const man=new THREE.Group();L.rain.add(man);
  const body=ink(new THREE.CylinderGeometry(.22,.28,1.3,16),{mat:fill(0x2b7de9,.08)});body.position.y=.95;const head=ink(new THREE.SphereGeometry(.2,16,12),{mat:fill(0xf0d2b0)});head.position.y=1.82;man.add(body,head);
  const umb=new THREE.Group();umb.position.y=1.5;man.add(umb);
  const canopy=ink(new THREE.ConeGeometry(.95,.45,24,1,true),{mat:fill(0xc8433a,.1)});canopy.position.y=1.05;umb.add(canopy);
  const shaft=ink(new THREE.CylinderGeometry(.025,.025,1.1,8),{mat:fill(0x2a2723)});shaft.position.y=.55;umb.add(shaft);
  const pos=new Float32Array(NR*6),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const streaks=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0x2b7de9,transparent:true,opacity:.7}));streaks.frustumCulled=false;L.rain.add(streaks);
  const drops=[];for(let i=0;i<NR;i++)drops.push(V((Math.random()*2-1)*BX,Math.random()*BH,(Math.random()*2-1)*2.4));
  const tri=new THREE.Group();L.rain.add(tri);
  const aR=arrow(COL.blue,{radius:.04,head:.25,text:'v_rain'}),aM=arrow(COL.acc2,{radius:.04,head:.25,text:'−v_person'}),aRel=arrow(COL.acc,{radius:.05,head:.28,text:'v_rain,person'});tri.add(aR,aR.label,aM,aM.label,aRel,aRel.label);
  const fL=label('',{size:.6});L.rain.add(fL);
  let manX=0;
  // ───────── boat ─────────
  const HW=3,RL=12;
  const water=new THREE.Mesh(new THREE.PlaneGeometry(2*RL,2*HW),fill(0x9cc7e8,.1));water.rotation.x=-Math.PI/2;L.boat.add(water);
  for(const z of[-HW,HW]){const b=ink(new THREE.BoxGeometry(2*RL,.3,1.2),{mat:fill(0xb9a77e)});b.position.set(0,.1,z+Math.sign(z)*.6);L.boat.add(b)}
  const ripples=[];for(let i=0;i<40;i++){const r=line(0x2b7de9,{opacity:.6});r.userData.p=V((Math.random()*2-1)*RL,.02,(Math.random()*2-1)*(HW-.3));r.userData.p.y=.02;L.boat.add(r);ripples.push(r)}
  const boatG=new THREE.Group();L.boat.add(boatG);
  const hull=ink(new THREE.ConeGeometry(.25,1,4),{mat:fill(0xe0662a,.15)});hull.rotation.x=Math.PI/2;hull.scale.set(1,1,.45);hull.position.y=.12;boatG.add(hull);
  const path=line(COL.acc,{dashed:true}),track=line(COL.acc);L.boat.add(path,track);
  const bW=arrow(COL.blue,{radius:.045,head:.28,text:'v_water'}),bB=arrow(COL.acc2,{radius:.045,head:.28,text:'v_boat'}),bG=arrow(COL.acc,{radius:.055,head:.3,text:'v_ground'});L.boat.add(bW,bW.label,bB,bB.label,bG,bG.label);
  const wL=label('',{size:.6}),dL=label('',{size:.6,color:'#7b4dff'});L.boat.add(wL,dL);
  let u=0,hold=0;const trackPts=[];
  const AS=.45;   // arrow length per km/h
  function placeBoat(){const b=M.boat(P),s=Math.sin(P.phi*Math.PI/180),c=Math.cos(P.phi*Math.PI/180);
    // world: z from −HW (start bank) to +HW (far bank); +x downstream. Visual displacement = real displacement × 2HW/W.
    const dv=isFinite(b.t)?b.drift/P.W*2*HW:0;path.setPts(isFinite(b.t)?[V(0,.05,-HW),V(dv,.05,HW)]:[]);
    const o=V(-RL+2.2,.6,-HW-1.6);bW.set(o,V(P.vw*AS,0,0));bB.set(o,V(-P.vb*s*AS,0,P.vb*c*AS));bG.set(o,V(b.vx*AS,0,b.vy*AS));
    wL.setText(`W = ${P.W} m`);wL.position.set(RL-2.2,.6,0);dL.setText(isFinite(b.t)?`drift ${Math.round(Math.abs(b.drift))} m`:'never crosses');dL.position.set(Math.max(-RL+1,Math.min(RL-1,dv)),.7,HW+1.4);
    boatG.rotation.y=-P.phi*Math.PI/180;moveBoat()}
  function moveBoat(){const b=M.boat(P);if(!isFinite(b.t)){boatG.position.set(0,0,-HW+.3);return}
    const dv=b.drift/P.W*2*HW;boatG.position.set(dv*u,0,-HW+2*HW*u)}
  function place(){const m=P.mode;L.rain.visible=m==='rain';L.boat.visible=m==='boat';
    if(m==='rain'){const th=M.tilt(P),sg=M.tiltSign(P);umb.rotation.z=-sg*th*Math.PI/180;
      const vr=V(P.w,-P.vr).multiplyScalar(.075),vm=V(-P.vm,0).multiplyScalar(.075),o=V(BX-1.6,BH-.6);aR.set(o,vr);aM.set(o.clone().add(vr),vm);aRel.set(o,vr.clone().add(vm));
      fL.setText(P.frame==='man'?'seen by the person':'seen from the ground');fL.position.set(-BX+1.4,BH-.3,0)}
    else placeBoat()}
  function rainStep(dt){const f=P.frame==='man',vx=(f?P.w-P.vm:P.w)*KR,vy=-P.vr*KR;
    if(!f){manX+=P.vm*KR*dt;if(manX>BX-.5)manX=-BX+.5;if(manX<-BX+.5)manX=BX-.5}else manX=0;man.position.x=manX;
    const n=Math.hypot(vx,vy)||1,lx=vx/n*.38,ly=vy/n*.38;
    for(let i=0;i<NR;i++){const d=drops[i];d.x+=vx*dt;d.y+=vy*dt;if(d.y<0){d.y+=BH;d.x=(Math.random()*2-1)*BX}if(d.x>BX)d.x-=2*BX;if(d.x<-BX)d.x+=2*BX;
      const k=i*6;pos[k]=d.x;pos[k+1]=d.y;pos[k+2]=d.z;pos[k+3]=d.x-lx;pos[k+4]=d.y-ly;pos[k+5]=d.z}
    geo.attributes.position.needsUpdate=true}
  function boatStep(dt){for(const r of ripples){const p=r.userData.p;p.x+=P.vw*.25*dt;if(p.x>RL)p.x-=2*RL;r.setPts([p,V(p.x+.5,.02,p.z)])}
    const b=M.boat(P);if(!isFinite(b.t))return;if(hold>0){hold-=dt;if(hold<=0){u=0;trackPts.length=0}return}
    const Tv=5*b.t/M.tMin(P);u=Math.min(1,u+dt/Tv);moveBoat();trackPts.push(boatG.position.clone().setY(.04));if(trackPts.length>2)track.setPts(trackPts);if(u>=1)hold=1.5}
  place();rainStep(0);
  const sh=(pos,target,fov,pp,pf=62)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{street:sh([0,4.2,13],[0,3.4,0],46,[0,5,20]),river:sh([0,11,9],[0,0,0],46,[0,16,14])},
    onStep(){u=0;hold=0;trackPts.length=0;track.setPts([V(0,0,0),V(0,0,0)]);lab.setPlaying(true);place()},
    onParam(k){if(['vb','vw','phi','W'].includes(k)){u=0;hold=0;trackPts.length=0}place()},
    action(id){if(id==='mode'){P.mode=P.mode==='rain'?'boat':'rain';place()}if(id==='frame'){P.frame=P.frame==='man'?'ground':'man';place()}},
    update(dt){if(!lab.playing)return;dt=Math.min(dt,.05);if(P.mode==='rain')rainStep(dt);else boatStep(dt)}}}

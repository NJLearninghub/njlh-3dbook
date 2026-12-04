// World: top view of alpha particles passing a gold nucleus (fixed, at the centre). Scale 1 unit = 40 fm.
// Faint tracks: a beam of alphas spread evenly across ±200 fm. Bold orange: the one alpha aimed with impact parameter b,
// with its deflection angle θ and its closest approach. Right: counts at a detector placed at angle θ, ∝ 1/sin⁴(θ/2), log scale.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const S=1/40,YC=4.4,XC=0,NB=30,BMAX=200;
  const P2=(q)=>V(XC+q[0]*S,YC+q[1]*S);
  const nuc=ink(new THREE.SphereGeometry(.17,24,16),{mat:fill(0xd9a400,.5),shadow:false});nuc.position.set(XC,YC,0);root.add(nuc);
  const nL=label('',{size:.2,color:'#9a7400'});nL.position.set(XC+.2,YC-.5,0);root.add(nL);
  const tracks=[];for(let k=0;k<NB;k++){const l=line(0x8a8170,{opacity:.35});root.add(l);tracks.push(l)}
  const main=line(COL.acc2);root.add(main);const ring=line(COL.acc2,{dashed:true,opacity:.6});root.add(ring);
  const bLn=line(COL.acc,{dashed:true,opacity:.7}),bL=label('',{size:.2,color:'#7b5cff'}),thL=label('',{size:.22,color:'#e0662a'}),arcT=line(COL.acc2,{opacity:.7});root.add(bLn,bL,thL,arcT);
  const axis=line(0x5b544a,{dashed:true,opacity:.35});axis.setPts([V(XC-8.5,YC),V(XC+8.5,YC)]);root.add(axis);
  const dGeo=new THREE.SphereGeometry(.07,10,8),dMat=fill(COL.acc2,.5),dots=[];for(let k=0;k<=NB;k++){const m=new THREE.Mesh(dGeo,dMat);root.add(m);dots.push(m)}
  const scL=label('',{size:.18,color:'#8a8170'});scL.position.set(XC-6,YC-3.6,0);root.add(scL);
  // detector counts
  const GX=9.4,GY=1.6,GW=4,GH=5.2;const gax=line(0x2f2b26);gax.setPts([V(GX,GY+GH),V(GX,GY),V(GX+GW,GY)]);root.add(gax);
  const gT=label('alphas reaching a detector at angle θ (log scale)',{size:.17,color:'#5b544a'});gT.position.set(GX+GW/2,GY+GH+.35,0);root.add(gT);
  for(const a of[0,90,180]){const l=label(a+'°',{size:.15,color:'#8a8170'});l.position.set(GX+GW*a/180,GY-.22,0);root.add(l)}
  const bars=[];for(let k=0;k<18;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x8a8170,transparent:true,opacity:.6}));root.add(m);bars.push(m)}
  const mk=ink(new THREE.SphereGeometry(.07,14,10),{mat:fill(COL.red,.6),shadow:false});root.add(mk);
  for(let e=0;e<=6;e+=2){const l=label('10'+['⁰','¹','²','³','⁴','⁵','⁶'][e],{size:.14,color:'#8a8170'});l.position.set(GX-.35,GY+GH*e/7,0);root.add(l)}
  const lg=th=>Math.log10(M.ruth(th)),gy=th=>GY+GH*Math.min(1,lg(th)/7);
  let paths=[],mainPath=null,t=0,run=false;
  function place(){
    nL.setText(`nucleus, Z = ${P.Z}`);scL.setText('1 unit = 40 fm · dashed circle: closest approach');
    paths=[];for(let k=0;k<NB;k++){const b=-BMAX+(k+.5)*2*BMAX/NB;const q=M.path(P,b);paths.push(q.pts);tracks[k].setPts(q.pts.map(P2));tracks[k].visible=!!P.beam}
    mainPath=M.path(P,P.b).pts;main.setPts(mainPath.map(P2));
    const rm=M.rmin(P),c=[];for(let k=0;k<=64;k++){const a=k/64*2*Math.PI;c.push(V(XC+rm*S*Math.cos(a),YC+rm*S*Math.sin(a)))}ring.setPts(c);
    bLn.setPts([V(XC-8,YC+P.b*S),V(XC-3.2,YC+P.b*S)]);bL.setText(`b = ${M.fmt(P.b)} fm`);bL.position.set(XC-6.4,YC+P.b*S+.3,0);
    const th=M.theta(P),last=mainPath[mainPath.length-1],R=1.6,a1=Math.atan2(last[1],last[0]);const ap=[];
    // angle between the incoming direction (+x) and the outgoing one, drawn at the nucleus
    for(let k=0;k<=30;k++){const a=a1*k/30;ap.push(V(XC+R*Math.cos(a),YC+R*Math.sin(a)))}arcT.setPts(ap);
    thL.setText(`θ = ${M.fmt(th)}°`);thL.position.set(XC+2.1*Math.cos(a1/2),YC+2.1*Math.sin(a1/2)+.15,0);
    bars.forEach((m,k)=>{const c=5+10*k,h=Math.max(.02,gy(c)-GY);m.scale.set(GW/18*.85,h,1);m.position.set(GX+GW*c/180,GY+h/2,-.01)});
    mk.position.set(GX+GW*Math.max(5,th)/180,gy(Math.max(5,th)),0);lab.state={};move()}
  function at(pts,u){const i=Math.min(pts.length-1,Math.floor(u*(pts.length-1)));return P2(pts[i])}
  function move(){const u=(t%1);dots.forEach((d,k)=>{const pts=k<NB?paths[k]:mainPath;d.visible=(k===NB)||!!P.beam;if(pts&&pts.length)d.position.copy(at(pts,u))})}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([2.4,4.2,15.5],[2.4,4,0],46,[2.4,4.4,26]),near:shot([0,4.4,7],[0,4.4,0],46,[0,4.6,12]),graph:shot([11.4,4.2,7.5],[11.4,4,0],46,[11.4,4.4,12])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;lab.setPlaying(run)}else if(id==='beam')P.beam=P.beam?0:1;else if(id==='headon')P.b=0;place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){if(run&&lab.playing){t+=Math.min(dt,.05)*.25;move()}}}}

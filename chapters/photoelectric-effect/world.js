// World: an evacuated tube with an emitter plate C (metal under test) and a collector plate A. Light of frequency ν falls on C.
// Emitted electrons (blue dots) start with kinetic energies up to K_max and move in the field between the plates: with A at
// potential V, an electron's kinetic energy at fraction s of the gap is K + V·s (eV), so with V < 0 it slows and turns back
// unless K > e|V|. Right: the I–V curve (kept curves are faint), and the stopping potential against frequency for six metals.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const rgb=l=>{let r=0,g=0,b=0;if(l<380)return[.6,.45,1];if(l>750)return[.55,.1,.1];
  if(l<440){r=-(l-440)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=-(l-510)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=-(l-645)/65}else r=1;return[r,g,b]};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const XC=-4.6,XA=-.6,Y=3,L=XA-XC,PH=1.6;
  const glass=new THREE.MeshPhysicalMaterial({color:0xdfeff7,transparent:true,opacity:.18,roughness:.1,depthWrite:false});
  const tube=ink(new THREE.CylinderGeometry(1.35,1.35,L+1.6,40,1,true),{mat:glass,shadow:false,thr:60});tube.rotation.z=Math.PI/2;tube.position.set((XC+XA)/2,Y,0);root.add(tube);
  const plateC=ink(new THREE.BoxGeometry(.12,PH,1),{mat:fill(0x9b8f7a,0),shadow:false}),plateA=ink(new THREE.BoxGeometry(.12,PH,1),{mat:fill(0x7d8794,0),shadow:false});
  plateC.position.set(XC,Y,0);plateA.position.set(XA,Y,0);root.add(plateC,plateA);
  const cL=label('',{size:.22}),aL=label('A (collector)',{size:.2,color:'#5b544a'});cL.position.set(XC,Y-1.15,0);aL.position.set(XA,Y-1.15,0);root.add(cL,aL);
  // circuit: wires below the tube with a battery (V) and an ammeter
  const wire=line(0x2f2b26);wire.setPts([V(XC,Y-PH/2),V(XC,.7),V(XA,.7),V(XA,Y-PH/2)]);root.add(wire);
  const vL=label('',{size:.24,color:'#7b5cff'}),iL=label('',{size:.24,color:'#2e9b5b'});vL.position.set(XC+1.2,.7,0);iL.position.set(XA-1.1,.7,0);root.add(vL,iL);
  // light
  const lamp=ink(new THREE.SphereGeometry(.3,24,16),{mat:fill(0xffffff,1.2),shadow:false});lamp.position.set(XC-1.6,Y+3,0);root.add(lamp);
  const bm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide});
  const beamG=new THREE.CylinderGeometry(.12,.55,1,24,1,true);const beam=new THREE.Mesh(beamG,bm);root.add(beam);
  {const a=lamp.position,b=V(XC-.08,Y+.2),d=b.clone().sub(a);beam.scale.y=d.length();beam.position.copy(a).add(b).multiplyScalar(.5);beam.quaternion.setFromUnitVectors(V(0,-1,0),d.clone().normalize())}
  const lL=label('',{size:.2}),phL=label('',{size:.2,color:'#c8433a'});lL.position.set(XC-1.6,Y+3.6,0);phL.position.set((XC+XA)/2,Y+1.75,0);root.add(lL,phL);
  // electrons
  const eGeo=new THREE.SphereGeometry(.06,10,8),eMat=fill(COL.blue,.6),pool=[];for(let k=0;k<90;k++){const s=new THREE.Mesh(eGeo,eMat);s.visible=false;root.add(s);pool.push({m:s,on:false})}
  // graphs
  const G1={x:1.4,y:3.3,w:4.4,h:2.3},G2={x:1.4,y:.2,w:4.4,h:2.3},VMIN=-4,VMAX=4,NMAX=15,V0MAX=4;
  const axes=(g,t,xl,yl)=>{const a=line(0x2f2b26);a.setPts([V(g.x,g.y+g.h+.1),V(g.x,g.y),V(g.x+g.w,g.y)]);root.add(a);
    const T=label(t,{size:.18,color:'#5b544a'});T.position.set(g.x+g.w/2,g.y+g.h+.38,0);const X=label(xl,{size:.16,color:'#8a8170'});X.position.set(g.x+g.w-.3,g.y-.25,0);const Yl=label(yl,{size:.16,color:'#8a8170'});Yl.position.set(g.x-.25,g.y+g.h+.12,0);root.add(T,X,Yl)};
  const g1x=v=>G1.x+G1.w*(v-VMIN)/(VMAX-VMIN),g1y=i=>G1.y+G1.h*i;
  axes(G1,'photocurrent I against collector potential V','V','I');
  const zero=line(0x8a8170,{dashed:true,opacity:.5});zero.setPts([V(g1x(0),G1.y),V(g1x(0),G1.y+G1.h)]);root.add(zero);
  const z0=label('0',{size:.15,color:'#8a8170'});z0.position.set(g1x(0),G1.y-.22,0);root.add(z0);
  const cur=line(COL.ok);root.add(cur);const kept=[0,1,2].map(()=>{const l=line(0x8a8170,{opacity:.55});l.visible=false;root.add(l);return l});
  const d1=ink(new THREE.SphereGeometry(.07,14,10),{mat:fill(COL.red,.6),shadow:false});root.add(d1);const v0L=label('',{size:.16,color:'#c8433a'});root.add(v0L);
  const g2x=n=>G2.x+G2.w*n/NMAX,g2y=v=>G2.y+G2.h*Math.min(1,v/V0MAX);
  axes(G2,'stopping potential V₀ against frequency ν','ν (10¹⁴ Hz)','V₀');
  const mline=M.METALS.map(()=>{const l=line(0x8a8170,{opacity:.4});root.add(l);return l});const mlab=M.METALS.map(m=>{const l=label(m[0],{size:.14,color:'#8a8170'});root.add(l);return l});
  const d2=ink(new THREE.SphereGeometry(.07,14,10),{mat:fill(COL.red,.6),shadow:false});root.add(d2);
  const keep=[];let run=false,acc=0;
  function curvePts(q){const pts=[];for(let k=0;k<=160;k++){const v=VMIN+(VMAX-VMIN)*k/160;pts.push(V(g1x(v),g1y(M.I(q,v))))}return pts}
  function place(){const em=M.emits(P),l=M.lam(P),c=rgb(l);
    bm.color.setRGB(...c);bm.opacity=.06+.4*P.inten/100;lamp.children[0].material.color.setRGB(...c.map(v=>.5+.5*v));
    cL.setText(`C: ${M.METALS[P.m][1]} (φ₀ = ${M.fmt(M.phi(P))} eV)`);
    lL.setText(`ν = ${M.fmt(P.nu)} × 10¹⁴ Hz, λ = ${M.fmt(l)} nm`);phL.setText(em?`photon ${M.fmt(M.Eph(P))} eV > φ₀: electrons leave C`:`photon ${M.fmt(M.Eph(P))} eV < φ₀: no electrons`);
    vL.setText(`V = ${P.V>0?'+':''}${M.fmt(+P.V.toFixed(2))} V`);iL.setText(`I = ${M.fmt(100*M.I(P))} %`);
    cur.setPts(curvePts(P));d1.position.set(g1x(Math.max(VMIN,Math.min(VMAX,P.V))),g1y(M.I(P)),0);
    v0L.visible=em&&M.V0(P)<-VMIN;if(v0L.visible){v0L.setText(`−V₀ = −${M.fmt(M.V0(P))} V`);v0L.position.set(g1x(-M.V0(P)),G1.y+.3,0)}
    kept.forEach((k,i)=>{k.visible=!!keep[i];if(keep[i])k.setPts(curvePts(keep[i]))});
    M.METALS.forEach((m,i)=>{const n0=M.nu0({m:i});mline[i].setPts([V(g2x(n0),g2y(0)),V(g2x(NMAX),g2y(M.h*(NMAX-n0)*1e14/M.e))]);mline[i].material.color.setHex(i===P.m?COL.ok:0x8a8170);mline[i].material.opacity=i===P.m?1:.35;mlab[i].position.set(g2x(n0),G2.y-.22,0)});
    d2.position.set(g2x(P.nu),g2y(M.V0(P)),0);lab.state={}}
  function spawn(){const s=pool.find(e=>!e.on);if(!s)return;s.on=true;s.K=M.Kmax(P)*Math.random();s.s=0;s.dir=1;s.y=Y+(Math.random()-.5)*PH*.85;s.z=(Math.random()-.5)*.7;s.m.visible=true;s.m.position.set(XC+.08,s.y,s.z)}
  function step(dt){if(M.emits(P)){acc+=dt*28*M.Isat(P);while(acc>1){acc--;spawn()}}
    for(const e of pool){if(!e.on)continue;const KE=e.K+P.V*e.s;if(KE<=0&&e.dir>0)e.dir=-1;
      e.s+=e.dir*dt*(.9*Math.sqrt(Math.max(KE,.01))+.05)/L*2.2;if(e.s>=1||e.s<0){e.on=false;e.m.visible=false;continue}e.m.position.set(XC+.08+e.s*(L-.16),e.y,e.z)}}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.2,12],[0,3,0],46,[0,3.4,20]),tube:shot([-2.6,3.4,6.5],[-2.6,3,0],46,[-2.6,3.6,11]),graphs:shot([3.6,3,6.8],[3.6,2.9,0],46,[3.6,3.2,11.5])},
    onStep(){run=false;lab.setPlaying(false);for(const e of pool){e.on=false;e.m.visible=false}place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;if(run)P.V=Math.max(VMIN,-M.V0(P)-1);lab.setPlaying(run)}
      else if(id==='metal'){P.m=(P.m+1)%M.METALS.length}else if(id==='keep'){keep.unshift({...P});keep.length=Math.min(keep.length,3)}else if(id==='clear'){keep.length=0}
      place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){const s=Math.min(dt,.05);step(s);if(run&&lab.playing){P.V=Math.min(VMAX,P.V+s*.8);if(P.V>=VMAX-1e-9){run=false;lab.setPlaying(false)}place();lab.ui?.sync?.()}}}}

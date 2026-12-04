// World. Ideal: a square iron core; the primary (orange) on the left leg, the secondary (purple) on the right, turns drawn in
// proportion but far fewer than real. Blue cones run round the core in the direction of the flux, reversing as the AC does
// (slowed to 0.5 cycles per second, labelled); with DC they stand still after switch-on. A lamp on the secondary glows with power.
// Line: plant, step-up transformer, two wires and the town's step-down transformer; the wires redden with the share of power lost.
// Plant: a water column whose drawn height follows h, falling to a turbine.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const iron=fill(0x8a8578,.05),cuP=fill(0xe0662a,.12),cuS=fill(0x7b4dff,.12),wall=fill(0xe9e2d2),water=fill(0x2b7de9,.2);
  const tube=(pts,r,mat)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,pts.length),r,6,false),mat);
  const G={ideal:new THREE.Group(),line:new THREE.Group(),plant:new THREE.Group()};for(const g of Object.values(G))root.add(g);
  // ── ideal transformer ──
  const C0=V(0,.3),S=2,T=.6;
  for(const [x,y,w,h] of[[-S,0,T,2*S+T],[S,0,T,2*S+T],[0,S,2*S,T],[0,-S,2*S,T]]){const b=ink(new THREE.BoxGeometry(w,h,T),{mat:iron});b.position.set(C0.x+x,C0.y+y,0);G.ideal.add(b)}
  const coilG=new THREE.Group();G.ideal.add(coilG);let ckey='';
  const flux=coneMarkers(COL.blue,16,{r:.1,h:.28});G.ideal.add(flux);
  const loopPath=[V(C0.x-S,C0.y-S,T/2+.02),V(C0.x-S,C0.y+S,T/2+.02),V(C0.x+S,C0.y+S,T/2+.02),V(C0.x+S,C0.y-S,T/2+.02),V(C0.x-S,C0.y-S,T/2+.02)];
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.35,16,12),new THREE.MeshBasicMaterial({color:0xfff2b0}));lamp.position.set(4.4,C0.y,0);G.ideal.add(lamp);
  const lw=line(0x5b544a,{opacity:.7});lw.setPts([V(C0.x+S+.5,C0.y+.8),V(4.4,C0.y+.8),V(4.4,C0.y+.35)]);const lw2=line(0x5b544a,{opacity:.7});lw2.setPts([V(C0.x+S+.5,C0.y-.8),V(4.4,C0.y-.8),V(4.4,C0.y-.35)]);G.ideal.add(lw,lw2);
  const sw=line(0x5b544a,{opacity:.7});sw.setPts([V(C0.x-S-.5,C0.y+.8),V(-4.4,C0.y+.8),V(-4.4,C0.y-.8),V(C0.x-S-.5,C0.y-.8)]);G.ideal.add(sw);
  const srcL=label('',{size:.26,color:'#e0662a'});srcL.position.set(-4.4,C0.y+1.25,0);const outL=label('',{size:.26,color:'#7b4dff'});outL.position.set(4.4,C0.y+1.25,0);
  const pL=label('',{size:.22,color:'#5b544a'});pL.position.set(-1.8,-2.6,0);const sL=label('',{size:.22,color:'#5b544a'});sL.position.set(1.8,-2.6,0);const slowL=label('',{size:.2,color:'#8a8170'});slowL.position.set(0,-3.1,0);
  G.ideal.add(srcL,outL,pL,sL,slowL);
  function buildCoils(){const k=P.Np+'|'+P.Ns;if(k===ckey)return;ckey=k;coilG.clear();const big=Math.max(P.Np,P.Ns),nP=Math.max(2,Math.round(16*P.Np/big)),nS=Math.max(2,Math.round(16*P.Ns/big));
    const hel=(x,n,mat)=>{const pts=[],len=2.6,r=.55;for(let i=0;i<=n*24;i++){const u=i/(n*24),a=u*n*2*Math.PI;pts.push(V(x+r*Math.cos(a),C0.y-len/2+len*u,r*Math.sin(a)))}coilG.add(tube(pts,.04,mat))};
    hel(C0.x-S,nP,cuP);hel(C0.x+S,nS,cuS)}
  // ── line ──
  const box=(w,h,d,x,y,mat=wall)=>{const b=ink(new THREE.BoxGeometry(w,h,d),{mat});b.position.set(x,y,0);G.line.add(b);return b};
  box(1.4,1.2,1,-4.4,0);box(.6,.8,.6,-3.2,0,iron);box(1.6,1,1,4.4,0);box(.6,.8,.6,3.2,0,iron);
  const wA=line(0x2f2b26),wB=line(0x2f2b26);wA.setPts([V(-2.9,.25),V(2.9,.25)]);wB.setPts([V(-2.9,-.25),V(2.9,-.25)]);G.line.add(wA,wB);
  for(const [t,x,y] of[['plant',-4.4,-.95],['step-up',-3.2,-.75],['town',4.4,-.85],['step-down',3.2,-.75]]){const l=label(t,{size:.22,color:'#5b544a'});l.position.set(x,y,0);G.line.add(l)}
  const lnL=label('',{size:.26}),lsL=label('',{size:.28,color:'#c8433a'}),lpL=label('',{size:.24,color:'#5b544a'});lnL.position.set(0,.85,0);lsL.position.set(0,-1.3,0);lpL.position.set(0,-1.8,0);G.line.add(lnL,lsL,lpL);
  const dL=label('',{size:.22,color:'#5b544a'});dL.position.set(0,1.4,0);G.line.add(dL);
  // ── plant ──
  const col=ink(new THREE.BoxGeometry(1.2,1,1.2),{mat:water});G.plant.add(col);const dam=ink(new THREE.BoxGeometry(.4,1,1.6),{mat:wall});G.plant.add(dam);
  const turb=ink(new THREE.CylinderGeometry(.5,.5,.5,20),{mat:iron});turb.rotation.x=Math.PI/2;turb.position.set(1.4,-2,0);G.plant.add(turb);const pipe=line(COL.blue,{opacity:.8});G.plant.add(pipe);
  const phL=label('',{size:.3,color:'#c8433a'}),hL=label('',{size:.24,color:'#5b544a'});phL.position.set(2.6,1.2,0);G.plant.add(phL,hL);const tl=label('turbine and generator',{size:.22,color:'#5b544a'});tl.position.set(1.4,-2.7,0);G.plant.add(tl);
  // ── place ──
  let tt=0,dcAt=0;
  function place(){for(const k of Object.keys(G))G[k].visible=k===P.part;
    if(P.part==='ideal'){buildCoils();const s=P.ac?Math.sin(2*Math.PI*.5*tt):Math.max(0,1-dcAt*3),show=Math.abs(s)>.08;flux.visible=show;
      if(show)flux.place([[loopPath,Math.sign(P.ac?s:1)]],1.5);flux.scale.setScalar(1);
      const glow=P.ac?s*s:0;lamp.material.color.setRGB(.55+.45*glow,.53+.42*glow,.45+.15*glow);
      srcL.setText(`${P.ac?'AC':'DC'} ${M.fmt(P.Vp)} V`);outL.setText(`Vs = ${M.fmt(M.Vs(P))} V`);pL.setText(`Np = ${P.Np}, Ip = ${M.fmt(M.Ip(P))} A`);sL.setText(`Ns = ${P.Ns}, Is = ${M.fmt(M.Is(P))} A`);
      slowL.setText(P.ac?'flux shown reversing about 100× slower than 50 Hz':'steady DC: no change of flux, no output')}
    else if(P.part==='line'){const f=M.loss(P)/M.plantP(P),c=new THREE.Color(0x2f2b26).lerp(new THREE.Color(COL.red),Math.min(1,f*2));wA.material.color.copy(c);wB.material.color.copy(c);
      lnL.setText(`I = ${M.fmt(M.Iline(P))} A at ${M.fmt(P.Vt)} V`);lsL.setText(`lost as heat: ${M.fmt(M.loss(P)/1000)} kW (${M.fmt(100*f)}% of what the plant sends)`);
      lpL.setText(`plant sends ${M.fmt(M.plantP(P)/1000)} kW at ${M.fmt(M.Vsend(P))} V; town gets ${P.Pd} kW`);dL.setText(`${P.len} km, two wires, ${M.fmt(M.Rline(P))} Ω in all`)}
    else{const H=Math.min(4.2,.4+P.h/100);col.scale.y=H;col.position.set(-2.4,-2.2+H/2,0);dam.scale.y=H+.2;dam.position.set(-1.6,-2.2+(H+.2)/2,0);
      pipe.setPts([V(-1.6,-2.2+.3),V(1.4,-2)]);hL.setText(`h = ${P.h} m`);hL.position.set(-3.4,-2.2+H/2,0);phL.setText(`P = ${M.fmt(M.hydro(P)/1e6)} MW`)}
    lab.state={t:tt}}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{core:shot([2,2.4,10.5],[0,0,0],46,[2.5,3.5,16]),line:shot([0,2.2,10],[0,-.2,0],46,[0,3.5,16]),plant:shot([1,1.2,9.5],[0,-.4,0],46,[1,2,15])},
    onStep(){tt=0;dcAt=0;lab.graph.show(false);place()},
    onParam(){place()},
    action(id){if(id==='ac'){P.ac=!P.ac;dcAt=0;place()}else if(id==='part'){P.part=M.PARTS[(M.PARTS.indexOf(P.part)+1)%3];place()}lab.ui?.sync?.()},
    play(){lab.setPlaying(!lab.playing)},
    onTheme(){},
    update(dt){tt+=Math.min(dt,.05);dcAt+=Math.min(dt,.05);place()}}}

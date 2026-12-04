// World. Wave: E (orange, along y) and B (blue, along z) drawn as curves with stems along the x-axis, travelling along +x.
// The drawn wavelength is 3 units in vacuum (3/√εr in a medium) whatever the real one, B is drawn as tall as E, and the motion is
// slowed to one wavelength per 2 s (all labelled). Capacitor: two circular plates, current in the wires (orange cones), the field
// between the plates (green lines, growing while charging; the gap is drawn wider than true) and blue rings of B around the wire and around the gap.
// Spectrum: a log-scale bar of wavelength from 10⁻¹³ m to 10⁴ m, coloured by band, with a marker at the chosen wavelength.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const G={wave:new THREE.Group(),cap:new THREE.Group(),spectrum:new THREE.Group()};for(const g of Object.values(G))root.add(g);
  // ── wave ──
  const XA=-5,XB=5,A=1.6,NS=40;
  const axis=line(0x5b544a,{opacity:.6});axis.setPts([V(XA-.3,0),V(XB+.3,0)]);G.wave.add(axis);
  const eC=line(COL.acc2),bC=line(COL.blue);G.wave.add(eC,bC);
  const eS=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.acc2,transparent:true,opacity:.55})),bS=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.blue,transparent:true,opacity:.55}));G.wave.add(eS,bS);
  const kA=arrow(0x2f2b26,{radius:.04,head:.25,text:'travel (E × B)'});G.wave.add(kA,kA.label);kA.set(V(XB+.4,0),V(1,0));
  for(const [t,p,c] of[['E (y)',V(XB-.2,A+.35),'#e0662a'],['B (z)',V(XB-.2,-.2,A+.4),'#2b7de9'],['x',V(XB+.6,-.35),'#5b544a']]){const l=label(t,{size:.26,color:c});l.position.copy(p);G.wave.add(l)}
  const wL=label('',{size:.26}),wL2=label('',{size:.22,color:'#8a8170'});wL.position.set(0,-2.6,0);wL2.position.set(0,-3.05,0);G.wave.add(wL,wL2);
  const lamBar=line(0x5b544a),lamL=label('',{size:.22,color:'#5b544a'});G.wave.add(lamBar,lamL);
  let ph=0;
  function placeWave(){const ls=3/Math.sqrt(P.er),kk=2*Math.PI/ls,eP=[],bP=[],es=[],bs=[];
    for(let i=0;i<=200;i++){const x=XA+(XB-XA)*i/200,s=Math.sin(kk*x-ph);eP.push(V(x,A*s,0));bP.push(V(x,0,A*s))}
    for(let i=0;i<=NS;i++){const x=XA+(XB-XA)*i/NS,s=Math.sin(kk*x-ph);es.push(x,0,0,x,A*s,0);bs.push(x,0,0,x,0,A*s)}
    eC.setPts(eP);bC.setPts(bP);eS.geometry.setAttribute('position',new THREE.Float32BufferAttribute(es,3));bS.geometry.setAttribute('position',new THREE.Float32BufferAttribute(bs,3));
    const x0=XA+.2;lamBar.setPts([V(x0,-A-.35),V(x0+ls,-A-.35)]);lamL.setText(`λ = ${M.len(M.lam(P))}`);lamL.position.set(x0+ls/2,-A-.65,0);
    wL.setText(`E0 = ${M.fmt(P.E0)} V/m,  B0 = ${M.fmt(M.B0(P))} T,  v = ${M.fmt(M.v(P))} m/s`);wL2.setText('slowed, wavelength not to scale, B drawn far larger than E/c')}
  // ── capacitor ──
  const plateMat=fill(0x9a917f,.08);const pl1=ink(new THREE.CylinderGeometry(1,1,.08,40),{mat:plateMat}),pl2=ink(new THREE.CylinderGeometry(1,1,.08,40),{mat:plateMat});
  pl1.rotation.z=pl2.rotation.z=Math.PI/2;G.cap.add(pl1,pl2);
  const wire=line(0x2f2b26),wire2=line(0x2f2b26);G.cap.add(wire,wire2);const wc=coneMarkers(COL.acc2,8,{r:.08,h:.22});G.cap.add(wc);
  const eF=new THREE.Group();G.cap.add(eF);const eLines=[];for(let i=0;i<13;i++){const l=line(COL.ok,{opacity:.6});eF.add(l);eLines.push(l)}
  const rings=new THREE.Group();G.cap.add(rings);
  const cL=label('',{size:.26}),cL2=label('',{size:.26,color:'#2e9b5b'}),cL3=label('',{size:.22,color:'#5b544a'});cL.position.set(0,-2.5,0);cL2.position.set(0,-2.95,0);cL3.position.set(0,-3.4,0);G.cap.add(cL,cL2,cL3);
  const iL=label('i',{size:.26,color:'#e0662a'}),idL=label('id (gap)',{size:.24,color:'#2e9b5b'});G.cap.add(iL,idL);
  let charge=0,ckey='';
  function buildCap(){const k=[P.r,P.d].join();if(k===ckey)return;ckey=k;const R=.6+P.r*.09,g=.25+P.d*.12;pl1.scale.set(R,1,R);pl2.scale.set(R,1,R);pl1.position.x=-g/2;pl2.position.x=g/2;
    wire.setPts([V(-5,0),V(-g/2,0)]);wire2.setPts([V(g/2,0),V(5,0)]);wc.place([[[V(-5,0),V(-g/2-.2,0)],1],[[V(g/2+.2,0),V(5,0)],1]],1.2);
    rings.clear();const ring=(x,r)=>{const pts=[...Array(41)].map((_,i)=>{const a=i/40*2*Math.PI;return V(x,r*Math.cos(a),r*Math.sin(a))});const l=line(COL.blue,{opacity:.6});l.setPts(pts);rings.add(l);const c=coneMarkers(COL.blue,3,{r:.06,h:.17});c.place([[pts,1]],r*2.1);rings.add(c)};
    ring(-3,R*.9);ring(-3,R*1.5);ring(0,R*1.25);ring(0,R*1.7);ring(3,R*.9);ring(3,R*1.5);
    iL.position.set(-3.8,.4,0);idL.position.set(0,R+.35,0);
    eLines.forEach((l,i)=>{const a=i/12*2*Math.PI,rr=i===12?0:R*(i%2?.45:.85);l.setPts([V(-g/2+.05,rr*Math.cos(a),rr*Math.sin(a)),V(g/2-.05,rr*Math.cos(a),rr*Math.sin(a))])})}
  function placeCap(){buildCap();const n=Math.round(13*Math.min(1,charge));eLines.forEach((l,i)=>l.visible=i<n);
    cL.setText(`C = ${M.fmt(M.Cap(P)*1e12)} pF,  dV/dt = ${M.fmt(M.dVdt(P))} V/s`);cL2.setText(`id = ε0 dΦE/dt = ${M.fmt(M.Id(P))} A`);cL3.setText(`B at the rim of the plates = ${M.fmt(M.Bcap(P,P.r/100))} T, the same as around the wire at that distance`)}
  // ── spectrum ──
  const SX0=-5,SW=10,LO=-13,HI=4,xOf=lg=>SX0+SW*(lg-LO)/(HI-LO);
  for(const b of M.BANDS){const a=Math.max(LO,b.lo),z=Math.min(HI,b.hi);if(z<=a)continue;const w=xOf(z)-xOf(a),m=ink(new THREE.BoxGeometry(w,.6,.3),{mat:fill(b.col,.25)});m.position.set((xOf(a)+xOf(z))/2,0,0);G.spectrum.add(m);
    const l=label(b.name,{size:.2,color:'#5b544a'});l.position.set((xOf(a)+xOf(z))/2,b.name==='visible light'?.75:-.65,0);G.spectrum.add(l)}
  for(let e=LO;e<=HI;e+=2){const l=label(`10${e<0?'⁻':''}${[...String(Math.abs(e))].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} m`,{size:.18,color:'#8a8170'});l.position.set(xOf(e),-1.15,0);G.spectrum.add(l)}
  const mk=line(COL.red);G.spectrum.add(mk);const sw=line(COL.red);G.spectrum.add(sw);const sL=label('',{size:.3,color:'#c8433a'}),sL2=label('',{size:.22,color:'#5b544a'}),sL3=label('',{size:.22,color:'#5b544a'});
  sL.position.set(0,2.6,0);sL2.position.set(0,-2.1,0);sL3.position.set(0,-2.55,0);G.spectrum.add(sL,sL2,sL3);
  function placeSpec(){const x=xOf(P.lg);mk.setPts([V(x,-.5),V(x,1.1)]);const b=M.band(P.lg);
    const pts=[];for(let i=0;i<=120;i++){const u=i/120;pts.push(V(x-1.5+3*u,1.7+.35*Math.sin(u*2*Math.PI*(2+((P.lg-LO)/(HI-LO))*-1.5+1.5))))}sw.setPts(pts);
    sL.setText(`${b.name}: λ = ${M.len(10**P.lg)}, ν = ${M.hz(M.c/10**P.lg)}`);sL2.setText(`made by: ${b.made}`);sL3.setText(`detected by: ${b.det}`)}
  // ── run ──
  let run=false;
  function place(){for(const k of Object.keys(G))G[k].visible=k===P.part;if(P.part==='wave')placeWave();else if(P.part==='cap')placeCap();else placeSpec();lab.state={}}
  function go(){run=!run;if(P.part==='cap'&&run&&charge>=1)charge=0;lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{wave:shot([5,3.6,8.5],[0,0,0],46,[7,5.5,14]),cap:shot([2.5,2.4,9.5],[0,-.3,0],46,[3.5,3.5,15]),spectrum:shot([0,.4,10],[0,0,0],46,[0,.6,17])},
    onStep(){run=false;lab.setPlaying(false);charge=P.part==='cap'?0:1;ph=0;lab.graph.show(false);ckey='';place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='part'){P.part=M.PARTS[(M.PARTS.indexOf(P.part)+1)%3];run=false;lab.setPlaying(false);charge=0;place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){const h=Math.min(dt,.05);if(run&&lab.playing){if(P.part==='wave')ph+=h*Math.PI;else if(P.part==='cap'){charge=Math.min(1,charge+h/3);if(charge>=1){run=false;lab.setPlaying(false)}}}place()}}}

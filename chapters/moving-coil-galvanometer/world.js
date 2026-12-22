// World: a pointer-type moving coil galvanometer built to true scale in millimetres (the whole instrument is one group scaled by S).
// Parts: horseshoe magnet (N half red, S half blue), soft-iron pole pieces with concave faces coaxial with a fixed soft-iron core,
// brass core support, rectangular coil (aluminium former + copper winding) whose sides sit in the 3 mm annular gap with 1 mm of air
// each side, spindle with pivots in jewel bearings on brass bridges, two hairsprings wound in opposite senses (they are also the current
// leads), pointer with balance weights, a centre-zero scale with stop pins. Suspension type (beyond the rationalised NCERT): a twisted
// phosphor-bronze strip from a torsion head, a mirror, a lamp and a straight scale; the reflected beam turns by 2φ.
// Views: assembled ⇄ exploded (animated), cut across (horizontal section at mid-height, like the NCERT figure) and cut along the coil's
// plane (vertical section through the axis), with hatched section faces. Every angle comes from model.js: φ = (NAB/k) I (radial field) or
// k φ = NIAB cos φ (uniform field, for comparison).
import * as THREE from 'three';
import {ink,fill,label,line,arrow,canvasTex,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const S=.12,Y0=18,LIFT=20,YC=.5,G=M.GEO,D2R=Math.PI/180;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
// ---- 2D helpers (shape coordinates are (x, z) in mm; extruded up the y axis)
const arcPts=(r,a0,a1,n,cx=0,cz=0)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*D2R;o.push([cx+r*Math.cos(a),cz+r*Math.sin(a)])}return o};
const circ=(r,cx=0,cz=0,n=36)=>arcPts(r,0,360,n,cx,cz).slice(0,n);
const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
const mirX=pts=>pts.map(([x,z])=>[-x,z]).reverse();
const shapeOf=pts=>{const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s};
/** line through the origin along (ux, uz) cut by a polygon: the inside stretches as [t0, t1] pairs */
function cutLine(pts,ux,uz){const nx=-uz,nz=ux,ts=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],da=nx*a[0]+nz*a[1],db=nx*b[0]+nz*b[1];
    if((da>0)!==(db>0)){const s=da/(da-db),x=a[0]+s*(b[0]-a[0]),z=a[1]+s*(b[1]-a[1]);ts.push(ux*x+uz*z)}}
  ts.sort((p,q)=>p-q);const o=[];for(let i=0;i+1<ts.length;i+=2)if(ts[i+1]-ts[i]>1e-6)o.push([ts[i],ts[i+1]]);return o}
export function build(lab){
  const P=lab.params;lab.renderer.localClippingEnabled=true;
  const root=new THREE.Group();lab.scene.add(root);
  const inst=new THREE.Group();inst.scale.setScalar(S);root.add(inst);
  const labG=new THREE.Group();root.add(labG);
  const L={main:root};
  // ---- materials (instrument materials are registered so the section planes can clip them)
  const CLIP=new Set(),reg=m=>{CLIP.add(m);return m};
  const iron=reg(fill(0x737a83)),ironC=reg(fill(0xaab0b8)),magN=reg(fill(COL.red,.12)),magS=reg(fill(COL.blue,.12)),alu=reg(fill(0xc9ccd1)),brass=reg(fill(0xc9a43a,.05)),
    steel=reg(fill(0x5f646b)),jewel=reg(fill(0xc2185b,.25)),blackM=reg(fill(0x23201c)),bronze=reg(fill(0xb5893a,.08));bronze.side=THREE.DoubleSide;
  const stripes=vert=>{const t=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#c27a3e';g.fillRect(0,0,w,h);g.fillStyle='#7d4620';for(let i=0;i<8;i++)vert?g.fillRect(i*8,0,2.4,h):g.fillRect(0,i*8,w,2.4)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(vert?2:1,vert?1:2);return t};
  const cuV=reg(new THREE.MeshToonMaterial({map:stripes(true)})),cuH=reg(new THREE.MeshToonMaterial({map:stripes(false)}));
  const HATCH={};const hatch=col=>HATCH[col]||(HATCH[col]=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color(col)}},
    vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:'uniform vec3 c;varying vec3 w;void main(){float h=fract((w.x+w.y-w.z)*4.);vec3 k=h<.3?c*.62:c*1.04;gl_FragColor=vec4(k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
  // ---- parts, each its own group so it can be pulled out in the exploded view
  const part=(name,parent=inst)=>{const g=new THREE.Group();g.name=name;parent.add(g);g.userData.home=V(0,0,0);g.userData.out=V(0,0,0);return g};
  const gMag=part('magnet'),gPoleR=part('poles radial'),gPoleU=part('poles flat'),gSup=part('core support'),gCore=part('core'),
    gCoil=part('coil'),gPtr=part('pointer'),gSprT=part('top spring'),gSprB=part('bottom spring'),gBrT=part('top bridge'),gBrB=part('bottom bridge'),
    gDial=part('scale'),gSusp=part('suspension'),gField=part('field radial'),gFieldU=part('field uniform');
  gCore.userData.out.set(0,0,28);gCoil.userData.out.set(0,28,0);gPtr.userData.out.set(0,44,0);gSprT.userData.out.set(0,37,0);gBrT.userData.out.set(0,54,0);
  gSprB.userData.out.set(0,-12,0);gBrB.userData.out.set(0,-20,0);
  const SEC=[];   // section outlines for the cut faces: {pts, y0, y1, col, frame:'stator'|'coil', grp, tag}
  function prism(grp,pts,y0,y1,mat,col,{tag=null,only=null,frame='stator',thr=30,edges=true}={}){const g=new THREE.ExtrudeGeometry(shapeOf(pts),{depth:y1-y0,bevelEnabled:false,curveSegments:1});
    g.rotateX(Math.PI/2);g.translate(0,y1,0);const m=ink(g,{mat,thr,edges});grp.add(m);if(col!=null)SEC.push({pts,y0,y1,col,frame,grp,tag,only});return m}
  function cyl(grp,r,y0,y1,mat,col,{x=0,z=0,seg=28,tag=null,only=null,frame='stator'}={}){const g=new THREE.CylinderGeometry(r,r,y1-y0,seg);g.translate(x,(y0+y1)/2,z);const m=ink(g,{mat,thr:40});grp.add(m);
    if(col!=null)SEC.push({pts:circ(r,x,z,seg),y0,y1,col,frame,grp,tag,only});return m}
  function cone(grp,r,y0,y1,mat){const g=new THREE.ConeGeometry(r,Math.abs(y1-y0),16);if(y1<y0)g.rotateX(Math.PI);g.translate(0,(y0+y1)/2,0);const m=ink(g,{mat,thr:40});grp.add(m);return m}
  const C={iron:0x737a83,ironC:0xaab0b8,N:COL.red,S:COL.blue,alu:0xb9bcc2,cu:0xc27a3e,brass:0xc9a43a,steel:0x5f646b};
  // ── horseshoe magnet: a U lying flat, its bend at the back (−z); N half red, S half blue
  const uHalf=[[17,11],[25,11],...arcPts(25,0,-90,18,0,-22),...arcPts(17,-90,0,14,0,-22)];
  prism(gMag,uHalf,-9,9,magS,C.S);prism(gMag,mirX(uHalf),-9,9,magN,C.N);
  // ── pole pieces (soft iron): concave faces of radius 10.5, coaxial with the core, ±60° about each pole's axis
  const poleR=[...arcPts(G.poleR,-G.poleHalf,G.poleHalf,30),[6.2,11],[17,11],[17,-11],[6.2,-11]];
  prism(gPoleR,poleR,-10,10,iron,C.iron,{tag:'radial'});prism(gPoleR,mirX(poleR),-10,10,iron,C.iron,{tag:'radial'});
  const poleF=rect(10.5,17,-11,11);prism(gPoleU,poleF,-10,10,iron,C.iron,{tag:'uniform'});prism(gPoleU,mirX(poleF),-10,10,iron,C.iron,{tag:'uniform'});
  // ── soft-iron core (fixed) and its brass support, which reaches the core through the gap between the pole tips at the back
  cyl(gCore,G.coreR,-G.coreH/2,G.coreH/2,ironC,C.ironC,{seg:48,tag:'radial'});
  prism(gSup,rect(-1.5,1.5,-11,-7.2),-1.5,1.5,brass,C.brass,{tag:'radial'});prism(gSup,rect(-16,16,-13.5,-11),-2.5,2.5,brass,C.brass,{tag:'radial'});
  // ── the coil: aluminium former (inside) and copper winding (outside); sides in the gap, top and bottom bars clear the core by 1 mm
  const fIn=G.formerIn,fOut=8.85,wOut=G.coilOut;
  for(const s of[1,-1]){const fx=s>0?[fIn,fOut]:[-fOut,-fIn],wx=s>0?[fOut,wOut]:[-wOut,-fOut];
    prism(gCoil,rect(fx[0],fx[1],-2.4,2.4),-12,12,alu,C.alu,{frame:'coil'});prism(gCoil,rect(wx[0],wx[1],-2,2),-12,12,cuV,C.cu,{frame:'coil'})}
  for(const s of[1,-1]){const yf=s>0?[11,11.35]:[-11.35,-11],yw=s>0?[11.35,12]:[-12,-11.35];
    prism(gCoil,rect(-fOut,fOut,-2.4,2.4),yf[0],yf[1],alu,C.alu,{frame:'coil'});prism(gCoil,rect(-wOut,wOut,-2,2),yw[0],yw[1],cuH,C.cu,{frame:'coil'})}
  // spindle in two halves (fixed to the coil's bars), pivots, and the collets that hold the springs' inner ends
  const spinT=cyl(gCoil,.5,12,18,steel,C.steel,{seg:12,frame:'coil',only:'pivot'}),pivT=cone(gCoil,.5,18,18.6,steel),collT=cyl(gCoil,1,13.1,13.9,brass,C.brass,{seg:16,frame:'coil',only:'pivot'});
  cyl(gCoil,.5,-15,-12,steel,C.steel,{seg:12,frame:'coil'});const pivB=cone(gCoil,.5,-15,-15.6,steel);cyl(gCoil,1,-13.9,-13.1,brass,C.brass,{seg:16,frame:'coil'});
  // current direction on the coil (cones just outside the winding)
  const curC=coneMarkers(COL.acc2,16,{r:.8,h:2.2});gCoil.add(curC);
  const loop=[V(9.9,-12.4,0),V(9.9,12.4,0),V(-9.9,12.4,0),V(-9.9,-12.4,0),V(9.9,-12.4,0)];
  let curSign=0;const placeCur=sg=>{if(sg===curSign)return;curSign=sg;curC.visible=sg!==0;if(!sg)return;const segs=[];for(let i=0;i<4;i++)segs.push([[loop[i].clone().lerp(loop[i+1],.42),loop[i].clone().lerp(loop[i+1],.58)],sg]);curC.place(segs,.01)};
  // ── pointer with balance weights (turns with the spindle)
  prism(gPtr,[[-.15,-44],[.15,-44],[.7,-1.4],[-.7,-1.4]],16.33,16.68,blackM,null);cyl(gPtr,1.3,16,17,brass,null,{seg:18});
  prism(gPtr,rect(-.5,.5,1.2,10),16.33,16.68,brass,null);prism(gPtr,rect(-4.2,4.2,9.4,10.6),16.33,16.68,brass,null);
  for(const x of[-3.4,3.4])cyl(gPtr,1.3,15.6,17.4,brass,null,{x,z:10,seg:16});
  // ── hairsprings: flat spiral ribbons, inner end on the collet (turns with the coil), outer end on a fixed stud; wound in opposite senses
  function spring(grp,y,sense,studAng){const n=160,pos=new Float32Array(n*2*3),idx=[];for(let i=0;i<n-1;i++){const a=2*i,b=a+1,c=a+2,d=a+3;idx.push(a,c,b,b,c,d)}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setIndex(idx);const m=new THREE.Mesh(geo,bronze);m.castShadow=true;grp.add(m);
    let turns=5,last=null;const set=(psi,loose=false)=>{const key=psi.toFixed(5)+loose;if(key===last)return;last=key;turns=loose?2.5:5;const r0=1.05,r1=loose?6:5,h=.35;
      for(let i=0;i<n;i++){const u=i/(n-1),r=u<.94?r0+(r1-r0)*u/.94:r1+(5.6-r1)*(u-.94)/.06,th=studAng+sense*2*Math.PI*turns*(Math.min(u/.94,1)-1)+psi*(1-Math.min(u/.94,1));
        const x=r*Math.cos(th),z=-r*Math.sin(th);pos.set([x,y+h,z,x,y-h,z],i*6)}
      geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()};
    set(0);return {mesh:m,set}}
  const sprT=spring(gSprT,13.5,1,0),sprB=spring(gSprB,-13.5,-1,Math.PI);
  const studT=cyl(gSprT,.42,13.1,18.6,brass,null,{x:5.6,z:0,seg:10}),studB=cyl(gSprB,.42,-15.6,-13.1,brass,null,{x:-5.6,z:0,seg:10});
  // ── brass bridges on standoffs from the pole pieces, with jewel bearings for the pivots
  prism(gBrT,rect(-15.5,15.5,-2.6,2.6),18.6,19.8,brass,C.brass);for(const x of[-14,14])cyl(gBrT,1.1,10,18.6,brass,C.brass,{x,seg:14});
  const jewT=cyl(gBrT,1.3,18.4,19.95,jewel,null,{seg:16});
  prism(gBrB,rect(-15.5,15.5,-2.6,2.6),-16.8,-15.6,brass,C.brass);for(const x of[-14,14])cyl(gBrB,1.1,-15.6,-10,brass,C.brass,{x,seg:14});
  const jewB=cyl(gBrB,1.3,-16.95,-15.4,jewel,null,{seg:16});
  // ── centre-zero scale: 5° ticks to ±45°, numbers every 15°, stop pins at ±47.5°; held by brass rods from the pole pieces
  {const dialTex=canvasTex(1024,1024,(g,w,h)=>{const k=w/92,c=w/2,P2=(r,a)=>[c-r*Math.sin(a)*k,c-r*Math.cos(a)*k];g.clearRect(0,0,w,h);
      g.fillStyle='#fffdf6';g.beginPath();g.arc(c,c,46*k,0,Math.PI*2);g.fill();g.strokeStyle='#1d1b18';g.lineWidth=4;
      g.beginPath();for(let d=-45;d<=45;d++){const [x,y]=P2(45,d*D2R);d===-45?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
      for(let d=-45;d<=45;d+=5){const a=d*D2R,big=d%15===0,[x0,y0]=P2(45,a),[x1,y1]=P2(big?40.5:42.6,a);g.lineWidth=big?5:3;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
      g.fillStyle='#1d1b18';g.textAlign='center';g.textBaseline='middle';
      for(let d=-45;d<=45;d+=15){const a=d*D2R,[x,y]=P2(37.6,a);g.save();g.translate(x,y);g.rotate(-a);g.font='bold 38px Georgia';g.fillText(String(Math.abs(d)),0,0);g.restore()}
      g.save();const [x,y]=P2(35.3,0);g.translate(x,y);g.font='italic 26px Georgia';g.fillStyle='#5b544a';g.fillText('degrees',0,0);g.restore()});
    const ring=new THREE.RingGeometry(34,46,64,1,38*D2R,104*D2R);ring.rotateX(-Math.PI/2);ring.translate(0,15.82,0);
    const face=new THREE.Mesh(ring,reg(new THREE.MeshBasicMaterial({map:dialTex,toneMapped:false})));gDial.add(face);
    const plate=arcPts(46,-142,-38,40).concat(arcPts(34,-38,-142,30));prism(gDial,plate,15.2,15.8,reg(fill(0xefe8d8)),0xd8cfbd);
    for(const s of[-1,1]){const a=47.5*D2R;cyl(gDial,.45,15.8,17.6,steel,null,{x:s*41*Math.sin(a),z:-41*Math.cos(a),seg:10});cyl(gDial,.9,9,15.2,brass,null,{x:s*18,z:-31.2,seg:12})}}
  // ── suspension type: torsion head on a bracket, phosphor-bronze strip, mirror, lamp and straight scale
  const sBr=new THREE.Group();gSusp.add(sBr);cyl(sBr,1.1,19.8,53,brass,null,{x:14,seg:14});prism(sBr,rect(-1.6,15.2,-1.6,1.6),52,53.4,brass,null);
  const head=cyl(sBr,2.2,53.4,56.4,brass,null,{seg:24});
  const stripN=24,stripPos=new Float32Array((stripN+1)*2*3),stripGeo=new THREE.BufferGeometry(),sIdx=[];for(let i=0;i<stripN;i++){const a=2*i;sIdx.push(a,a+2,a+1,a+1,a+2,a+3)}
  stripGeo.setAttribute('position',new THREE.BufferAttribute(stripPos,3));stripGeo.setIndex(sIdx);const strip=new THREE.Mesh(stripGeo,bronze);gSusp.add(strip);
  let stripKey=null;function setStrip(psi){const k=psi.toFixed(5);if(k===stripKey)return;stripKey=k;const y0=12,y1=52;
    for(let i=0;i<=stripN;i++){const u=i/stripN,y=y0+(y1-y0)*u,a=psi*(1-u),cx=.6*Math.cos(a),cz=-.6*Math.sin(a);stripPos.set([-cx,y,-cz,cx,y,cz],i*6)}
    stripGeo.attributes.position.needsUpdate=true;stripGeo.computeVertexNormals();stripGeo.computeBoundingSphere()}
  const mirG=new THREE.Group();gSusp.add(mirG);{const g=new THREE.CylinderGeometry(3.5,3.5,.4,32);g.rotateX(Math.PI/2);g.translate(0,30,.35);mirG.add(ink(g,{mat:reg(fill(0xe3ebf2,.35)),thr:40}))}
  const lampG=new THREE.Group();gSusp.add(lampG);
  {const lm=new THREE.LineBasicMaterial({color:COL.ink}),box=(w,h,d,col,x,y,z)=>{const g=new THREE.BoxGeometry(w,h,d);const m=new THREE.Mesh(g,fill(col));m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),lm));m.position.set(x,y,z);lampG.add(m)};
    box(7,6,7,0x3a3530,0,24,G.D+2);box(84,5,1.2,0xfffdf6,0,34,G.D);
    const tk=[];for(let x=-40;x<=40;x+=5){const big=x%10===0;tk.push(V(x,31.6,G.D-.65),V(x,big?34.2:33,G.D-.65))}
    lampG.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:COL.ink})))}
  const beamMat=new THREE.MeshBasicMaterial({color:0xffc83d,transparent:true,opacity:.85,toneMapped:false});
  const beam=()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1,8),beamMat);gSusp.add(m);m.setAB=(a,b)=>{const d=b.clone().sub(a);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};return m};
  const beamIn=beam(),beamOut=beam();const spotM=new THREE.Mesh(new THREE.CircleGeometry(1.3,20),new THREE.MeshBasicMaterial({color:0xffb300,toneMapped:false,side:THREE.DoubleSide}));gSusp.add(spotM);
  // ── field lines in the gap: radial (pole piece → core on the N side, core → pole piece on the S side), at three heights
  const fMat=reg(new THREE.LineBasicMaterial({color:COL.blue,transparent:true,opacity:.75})),fSeg=[];
  for(const y of[-6,0,6])for(let a=-50;a<=50;a+=10){const c=Math.cos(a*D2R),s=Math.sin(a*D2R);
    fSeg.push([V(-10.35*c,y,s*10.35),V(-7.65*c,y,s*7.65)],[V(7.65*c,y,s*7.65),V(10.35*c,y,s*10.35)])}
  const rodGeo=new THREE.CylinderGeometry(.13,.13,1,5),rodMat=reg(fill(COL.blue,.3));
  const fLines=(grp,segs,coneEvery)=>{const im=new THREE.InstancedMesh(rodGeo,rodMat,segs.length),Mx=new THREE.Matrix4(),q=new THREE.Quaternion();
    segs.forEach(([a,b],i)=>{const d=b.clone().sub(a),L=d.length();q.setFromUnitVectors(V(0,1,0),d.normalize());Mx.compose(a.clone().add(b).multiplyScalar(.5),q,V(1,L,1));im.setMatrixAt(i,Mx)});grp.add(im);
    const cm=coneMarkers(COL.blue,segs.length+4,{r:.42,h:1.2});cm.material=reg(cm.material);cm.place(segs.map(s=>[s,1]),coneEvery);grp.add(cm)};
  fLines(gField,fSeg,1.2);
  {const inner=new THREE.Group();gField.add(inner);inner.name='core lines';const p=[];for(const z of[-5,-2.5,0,2.5,5]){const x=Math.sqrt(7.5*7.5-z*z);p.push(V(-x,YC+.35,z),V(x,YC+.35,z))}
    const ls=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineDashedMaterial({color:COL.blue,dashSize:.8,gapSize:.6}));ls.computeLineDistances();inner.add(ls);gField.userData.inner=inner}
  const uSeg=[];for(const y of[-6,0,6])for(const z of[-8,-4,0,4,8])uSeg.push([V(-10.35,y,z),V(10.35,y,z)]);fLines(gFieldU,uSeg,5);
  // ── force arrows on the two sides (stator frame; drawn just above the pole pieces, or just above the section face)
  const fArr=[arrow(COL.red,{radius:.38,head:2.4}),arrow(COL.red,{radius:.38,head:2.4})];fArr.forEach(a=>inst.add(a));
  // ── gap dimensions (turn with the coil so they always lie along the coil's own radius)
  const dimG=new THREE.Group();gCoil.add(dimG);{const om=new THREE.MeshBasicMaterial({color:COL.acc2,toneMapped:false}),bar=new THREE.CylinderGeometry(.07,.07,1,6),tip=new THREE.ConeGeometry(.2,.3,8),tick=new THREE.BoxGeometry(.08,.08,1.8);
    for(const [x0,x1] of[[-G.coreR,-G.formerIn],[-G.coilOut,-G.poleR]]){const m=(x0+x1)/2,L=Math.abs(x1-x0);const b=new THREE.Mesh(bar,om);b.rotation.z=Math.PI/2;b.scale.y=L-.5;b.position.x=m;dimG.add(b);
      for(const [x,right] of[[Math.max(x0,x1),true],[Math.min(x0,x1),false]]){const t=new THREE.Mesh(tip,om);t.rotation.z=right?-Math.PI/2:Math.PI/2;t.position.x=x+(right?-.15:.15);dimG.add(t);const k=new THREE.Mesh(tick,om);k.position.x=x;dimG.add(k)}}}
  // edge lines of the instrument are clipped too
  const within=(o,g)=>{for(;o;o=o.parent)if(o===g)return true;return false};const edgeMat=reg(new THREE.LineBasicMaterial({color:COL.ink}));
  inst.traverse(o=>{if(!o.isLineSegments||within(o,dimG)||within(o,lampG)||fArr.some(a=>within(o,a))||o.material===fMat||o.material.isLineDashedMaterial)return;o.material=edgeMat});
  // ---- section faces
  const capAcross=[];for(const s of SEC){if(!(s.y0<YC&&s.y1>YC))continue;const g=new THREE.ShapeGeometry(shapeOf(s.pts));g.rotateX(Math.PI/2);
    const m=new THREE.Mesh(g,hatch(s.col));m.position.y=YC+.02;m.renderOrder=1;s.grp.add(m);capAcross.push({m,s})}
  const unit=new THREE.PlaneGeometry(1,1);
  const capCoil=new THREE.Group();gCoil.add(capCoil);
  for(const s of SEC)if(s.frame==='coil')for(const [t0,t1] of cutLine(s.pts,1,0)){const m=new THREE.Mesh(unit,hatch(s.col));m.position.set((t0+t1)/2,(s.y0+s.y1)/2,.03);m.scale.set(t1-t0,s.y1-s.y0,1);m.userData.only=s.only;capCoil.add(m)}
  const capStat=new THREE.Group();inst.add(capStat);const pool=[];let capKey=null;
  function capsAlong(psi){const key=psi.toFixed(4)+P.field;if(key===capKey)return;capKey=key;const ux=Math.cos(psi),uz=-Math.sin(psi);capStat.rotation.y=psi;let n=0;
    for(const s of SEC){if(s.frame!=='stator'||(s.tag&&s.tag!==P.field)||!s.grp.visible)continue;for(const [t0,t1] of cutLine(s.pts,ux,uz)){
      let m=pool[n];if(!m){m=new THREE.Mesh(unit,hatch(s.col));pool.push(m);capStat.add(m)}m.material=hatch(s.col);m.visible=true;
      m.position.set((t0+t1)/2,(s.y0+s.y1)/2,.03);m.scale.set(t1-t0,s.y1-s.y0,1);n++}}
    for(let i=n;i<pool.length;i++)pool[i].visible=false}
  const planeA=new THREE.Plane(V(0,-1,0),0),planeB=new THREE.Plane(V(0,0,-1),0);let clipKey=null;
  function setClip(){const mode=P.view==='exploded'?'none':P.cut;if(mode===clipKey)return;clipKey=mode;const arr=mode==='across'?[planeA]:mode==='along'?[planeB]:null;
    for(const m of CLIP){m.clippingPlanes=arr;m.needsUpdate=true}}
  // ---- labels (world space, so the engine keeps them readable); each follows a point on a part
  const LBL=[];const lab_=(text,grp,p,when,{size=.3,color}={})=>{const s=label(text,{size,color});labG.add(s);LBL.push({s,grp,p:V(...p),when});return s};
  const asm=()=>P.view!=='exploded',ex=()=>P.view==='exploded',noCut=()=>asm()&&P.cut==='none',piv=()=>P.type==='pivot',sus=()=>P.type==='susp',rad=()=>P.field==='radial';
  lab_('N',gMag,[-21,9.2,-2],()=>true,{size:.42,color:'#c8433a'});lab_('S',gMag,[21,9.2,-2],()=>true,{size:.42,color:'#2b7de9'});
  lab_('Permanent magnet',gMag,[0,9.5,-46],()=>P.cut!=='along');
  lab_('Pole piece (concave face)',gPoleR,[-14,10.5,12],()=>rad()&&(ex()||P.cut!=='along'));lab_('Flat pole face',gPoleU,[-14,10.5,12],()=>!rad());
  lab_('Soft-iron core (fixed)',gCore,[0,-4,9],()=>rad()&&(ex()||P.cut==='none'));lab_('Core',gCore,[0,YC+1,0],()=>rad()&&asm()&&P.cut==='across');lab_('Soft-iron core',gCore,[0,-5,0],()=>rad()&&asm()&&P.cut==='along');
  lab_('Brass core support',gSup,[0,3,-14],()=>rad()&&(ex()||P.cut==='across'));
  lab_('Coil on aluminium former',gCoil,[-9.7,4,3],()=>ex()||P.cut==='none');lab_('Coil side',gCoil,[9.2,YC+1.2,-3.2],()=>asm()&&P.cut==='across');lab_('Coil side',gCoil,[9.2,-5,0],()=>asm()&&P.cut==='along');
  lab_('1 mm air gap',gCoil,[-8,YC+1.6,-3.8],()=>asm()&&P.cut==='across',{size:.26,color:'#e0662a'});lab_('1 mm air gap',gCoil,[-10,YC+1.6,3.8],()=>asm()&&P.cut==='across',{size:.26,color:'#e0662a'});
  lab_('1 mm air gaps',gCoil,[-9,2.5,0],()=>asm()&&P.cut==='along',{size:.26,color:'#e0662a'});
  lab_('Radial field B',gField,[-14.5,YC+1,-11],()=>rad()&&asm()&&P.cut==='across',{color:'#2b7de9'});lab_('Uniform field B',gFieldU,[0,7.5,10],()=>!rad()&&asm(),{color:'#2b7de9'});
  lab_('Hairspring (also a current lead)',gSprT,[-5,13.8,4],()=>piv()&&(ex()||P.cut==='none'));lab_('Hairspring, wound the other way',gSprB,[-4,-13.8,5],()=>piv()&&ex());
  lab_('Loose spring (lead only)',gSprB,[-5,-13.8,5],()=>sus()&&P.cut!=='across');
  lab_('Pointer',gPtr,[-6,17.5,-30],()=>piv()&&P.cut!=='along'&&(ex()||P.cut==='none'));lab_('Balance weights',gPtr,[0,18.5,11],()=>piv()&&ex());
  lab_('Jewel bearing + pivot',gBrT,[0,21.5,0],()=>piv()&&(ex()||P.cut==='none'));lab_('Brass bridge',gBrB,[12,-17.5,4],()=>ex());
  lab_('Scale',gDial,[24,16.8,-34],()=>piv()&&P.cut==='none');lab_('Stop pin',gDial,[-30,18.6,-28],()=>piv()&&ex());
  lab_('Torsion head',gSusp,[0,58.5,0],()=>sus()&&P.cut==='none');lab_('Phosphor-bronze strip',gSusp,[2,44,0],()=>sus()&&P.cut==='none');lab_('Mirror',gSusp,[5,33,2],()=>sus()&&P.cut==='none');
  lab_('Lamp',gSusp,[0,20,G.D+3],()=>sus());lab_('Scale',gSusp,[-30,38,G.D],()=>sus());
  const fLab=lab_('F = NIlB',inst,[0,0,0],()=>false,{size:.28,color:'#c8433a'});
  const infoL=label('',{size:.3});labG.add(infoL);
  const v3=new THREE.Vector3();
  function placeLabels(){inst.updateMatrixWorld(true);for(const o of LBL){let vis=o.when();if(vis)for(let q=o.grp;q&&q!==root;q=q.parent)if(!q.visible){vis=false;break}o.s.visible=vis;if(vis)o.s.position.copy(o.grp.localToWorld(v3.copy(o.p)))}}
  // ---- state
  let psi=M.phi(P),psiV=0,xT=0,dirty=true,tT=1,tS=0,syncT=0;
  const sm=t=>t*t*(3-2*t);
  function layout(){if(P.type==='susp'&&P.view==='exploded')P.view='assembled';if(P.view==='exploded'&&P.cut!=='none')P.cut='none';
    const R=P.field==='radial',pv=P.type==='pivot';gPoleR.visible=R;gPoleU.visible=!R;gCore.visible=R;gSup.visible=R;
    gField.visible=R&&P.view!=='exploded';gFieldU.visible=!R&&P.view!=='exploded';gField.userData.inner.visible=P.cut==='across';
    for(const o of[gPtr,gDial,gSprT])o.visible=pv;for(const o of[spinT,pivT,collT,jewT,jewB,pivB])o.visible=pv;gSusp.visible=!pv;
    capCoil.visible=capStat.visible=P.cut==='along'&&P.view!=='exploded';for(const m of capCoil.children)m.visible=!m.userData.only||m.userData.only===P.type;for(const c of capAcross)c.m.visible=P.cut==='across'&&P.view!=='exploded'&&(!c.s.tag||c.s.tag===P.field);
    dimG.visible=P.view!=='exploded'&&P.cut!=='none'&&R;dimG.position.y=P.cut==='across'?YC+.3:-3;dimG.position.z=P.cut==='along'?.2:0;
    setClip();capKey=null;dirty=true}
  function pose(dt){const tg=M.phi(P);psiV+=(40*(tg-psi)-11*psiV)*dt;psi+=psiV*dt;if(Math.abs(tg-psi)<1e-6&&Math.abs(psiV)<1e-5){psi=tg;psiV=0}
    gCoil.rotation.y=psi;gPtr.rotation.y=psi;sprT.set(psi);sprB.set(psi,P.type==='susp');
    if(P.type==='susp'){setStrip(psi);mirG.rotation.y=psi;const m=V(0,30,0),lp=V(0,26.8,G.D-1.6);beamIn.setAB(lp,m);const a=2*psi,lim=Math.atan(41/G.D),aa=Math.max(-lim,Math.min(lim,a));
      const hit=V(G.D*Math.tan(aa),34,G.D-.7);beamOut.setAB(m,hit);spotM.position.copy(hit);spotM.visible=Math.abs(a)<=lim}
    if(P.cut==='along'&&P.view!=='exploded'){capsAlong(psi);planeB.normal.set(-Math.sin(psi),0,-Math.cos(psi))}
    // force arrows: tangential in a radial field, along ∓z in a uniform field; length grows with |I|
    const sg=Math.sign(P.I),show=P.forces&&sg!==0&&P.view!=='exploded'&&P.cut!=='along';placeCur(P.view==='exploded'?0:sg);
    const y=P.cut==='across'?YC+.9:10.9,len=4+9*Math.min(1,Math.abs(P.I)/8),c=Math.cos(psi),s=Math.sin(psi);
    let tip=null;for(const [i,side] of[[0,1],[1,-1]]){const a=fArr[i];if(!show){a.visible=false;continue}const r=9.2*side,pos=V(r*c,y,-r*s),dir=P.field==='uniform'?V(0,0,-side*sg):V(-s*side*sg,0,-c*side*sg);
      a.set(pos,dir.clone().multiplyScalar(len));if(i===0)tip=pos.add(dir.multiplyScalar(len+3.5)).add(V(0,1.4,0))}
    fLab.visible=show;if(show){inst.updateMatrixWorld();fLab.position.copy(inst.localToWorld(tip))}
    // exploded view
    const goal=P.view==='exploded'?1:0;if(xT!==goal){xT+=Math.sign(goal-xT)*Math.min(Math.abs(goal-xT),dt/1.1);const e=sm(xT);
      for(const g of[gCore,gCoil,gPtr,gSprT,gSprB,gBrT,gBrB])g.position.copy(g.userData.out).multiplyScalar(e);root.userData.lift=e}
    inst.position.y=S*(Y0+LIFT*(root.userData.lift||0));planeA.constant=S*(Y0+YC)}
  function texts(){const f=M.fmt,ph=M.phi(P)*180/Math.PI;infoL.setText(P.type==='susp'?`I = ${f(P.I)} mA → mirror ${f(ph)}°, beam ${f(2*ph)}°`:`I = ${f(P.I)} mA → φ = ${f(ph)}°${M.offScale(P)?' (at the stop)':''}`);
    infoL.visible=P.view!=='exploded';if(P.type==='susp')infoL.position.set(0,8.4,11);else infoL.position.set(0,6.4,-3.4);dirty=false}
  root.userData.lift=0;layout();pose(.016);texts();
  function play(){const on=!lab.playing;if(on){tS=0;lab.graph.set([{key:'I',label:'I',unit:'mA',color:'acc2',range:8},{key:'phi',label:'φ',unit:'°',color:'blue',range:45}],{title:'The pointer follows the current',window:8});lab.graph.show(true)}lab.setPlaying(on)}
  const shot=(pos,target,fov,pp,pf=60)=>({pos,target,fov,drift:.015,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{overview:shot([6.5,8.6,10],[0,2.5,-1.6],40,[8.5,11.5,14.5]),exploded:shot([10.5,11.5,16],[0,6.4,-1.4],46,[20,22,33]),
      across:shot([.15,14,.6],[0,2.2,-1.8],40,[.12,11.5,.5]),gap:shot([.05,6.6,1.1],[0,2.25,0],34,[.06,8.2,1.4],44),
      along:shot([2,4.6,9.2],[0,2.4,0],36,[2.8,6,13.5]),lamp:shot([8.5,14,-12.5],[0,4.8,4.5],44,[13,24,-22])},
    onStep(){if(lab.playing)lab.setPlaying(false);lab.graph.show(false);psiV=0;layout();texts()},
    onParam(k){if(k==='view'&&P.view==='exploded')P.cut='none';if(k==='cut'&&P.cut!=='none')P.view='assembled';layout();texts()},
    action(id){if(id==='view'){P.view=P.view==='exploded'?'assembled':'exploded';if(P.view==='exploded')P.cut='none'}
      else if(id==='cut'){const o=M.CUTS;P.cut=o[(o.indexOf(P.cut)+1)%o.length];if(P.cut!=='none')P.view='assembled'}
      else if(id==='type'){P.type=P.type==='pivot'?'susp':'pivot';if(P.type==='susp')P.view='assembled'}
      else if(id==='field')P.field=P.field==='radial'?'uniform':'radial';
      else if(id==='sweep'){play();return}
      layout();texts();lab.ui?.sync?.()},
    play,
    inspect:[
      {obj:gCore,title:'Soft-iron core',read:()=>[['radius','7.5 mm'],['gap to the coil','1 mm'],['turns with the coil?','no, it is fixed']],note:()=>'Iron carries the field across the middle, so the gap is narrow and the field in it is radial.'},
      {obj:gCoil,title:'Coil',read:()=>[['turns N',String(P.N)],['area A = l b','3.6 cm²'],['force on a side',M.fmt(M.sideForce(P)*1e3)+' mN'],['torque',M.fmt(M.torqueAt(P,M.phi(P))*1e6)+' µN m']]},
      {obj:gPoleR,title:'Pole pieces',read:()=>[['face radius','10.5 mm'],['face spans','±60°'],['field in the gap',M.fmt(P.B)+' T']],note:()=>'The concave faces are coaxial with the core, so the gap is the same width all round.'},
      {obj:gSprT,title:'Hairsprings',read:()=>[['k (both springs)',M.fmt(P.k)+' × 10⁻⁵ N m/rad'],['restoring torque',M.fmt(P.k*1e-5*M.phi(P)*1e6)+' µN m']],note:()=>'Wound in opposite senses; they also carry the current into and out of the coil.'},
      {obj:gMag,title:'Permanent magnet',read:()=>[['field in the gap',M.fmt(P.B)+' T']]}],
    update(dt){const h=Math.min(dt,.05);
      if(lab.playing){tS+=h;P.I=Math.round(750*Math.sin(2*Math.PI*tS/8))/100;dirty=true;lab.graph.push(tS,{I:P.I,phi:psi*180/Math.PI});syncT+=h;if(syncT>.2){syncT=0;lab.ui?.sync?.()}}
      pose(h);tT+=dt;if(dirty&&tT>.1){tT=0;texts()}placeLabels()}}}

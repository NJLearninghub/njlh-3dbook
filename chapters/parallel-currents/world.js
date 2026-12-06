// World: two long vertical wires a (left) and b (right). Rings around a show its field; the ring through b is drawn darker, with the
// field Ba of a at b. Force arrows on both wires are equal and opposite. The spacing on screen grows with d but is not to scale.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const H=3.2;                                   // half-height of the drawn wires
export const sep=d=>.9+6.2*Math.sqrt(Math.max(0,d-1)/99);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={wires:new THREE.Group(),field:new THREE.Group(),forces:new THREE.Group()};root.add(L.wires,L.field,L.forces);
  const cu=fill(0xb87333,.12);
  const wire=()=>ink(new THREE.CylinderGeometry(.07,.07,2*H,16),{mat:cu});
  const wa=wire(),wb=wire();L.wires.add(wa,wb);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,1,16),fill(COL.acc,.35));L.wires.add(band);
  const Ia=arrow(COL.acc2,{radius:.04,head:.28,text:'I_a'}),Ib=arrow(COL.acc2,{radius:.04,head:.28,text:'I_b'});L.wires.add(Ia,Ia.label,Ib,Ib.label);
  const la=label('a',{size:.8}),lb=label('b',{size:.8}),lL=label('',{size:.6,color:'#7b4dff'}),lD=label('',{size:.6}),note=label('Spacing not to scale',{size:.45,color:'#5b544a'});
  L.wires.add(la,lb,lL,lD,note);const dLine=line(0x6b6459,{dashed:true});L.wires.add(dLine);
  const rings=new THREE.Group();L.field.add(rings);const cones=coneMarkers(COL.blue,120,{r:.06,h:.18});L.field.add(cones);
  const bA=arrow(COL.blue,{radius:.045,head:.28,text:'B_a'});L.field.add(bA,bA.label);
  const fA=arrow(COL.red,{radius:.06,head:.34,text:'F on a'}),fB=arrow(COL.red,{radius:.06,head:.34,text:'F on b'});L.forces.add(fA,fA.label,fB,fB.label);
  let fref=1;const mark=()=>{fref=Math.max(M.F(P),1e-15)};
  function place(){const s=sep(P.d),xa=-s/2,xb=s/2,sg=P.same?1:-1;
    wa.position.set(xa,0,0);wb.position.set(xb,0,0);
    Ia.set(V(xa-.45,1.4,0),V(0,1.4,0));Ib.set(V(xb+.45,sg>0?1.4:2.8,0),V(0,1.4*sg,0));
    la.setText(`a: ${P.Ia} A`);la.position.set(xa,H+.55,0);lb.setText(`b: ${P.Ib} A`);lb.position.set(xb,H+.55,0);
    const hL=Math.min(2*H,2*H*P.L/100);band.scale.set(1,hL,1);band.position.set(xb,0,0);band.visible=P.L<100;lL.setText(`L = ${P.L} cm`);lL.position.set(xb+.9,-hL/2-.2,0);
    dLine.setPts([V(xa,-H-.35),V(xb,-H-.35)]);lD.setText(`d = ${P.d} cm`);lD.position.set(0,-H-.75,0);note.position.set(0,-H-1.35,0);
    // rings of a's field at three heights; the one through b is darker
    rings.children.forEach(c=>c.geometry?.dispose?.());rings.clear();const cl=[];
    for(const y of[-2.2,0,2.2])for(const r of[s*.35,s*.65,s,s*1.45]){const pts=[];for(let i=0;i<=72;i++){const t=2*Math.PI*i/72;pts.push(V(xa+r*Math.cos(t),y,-r*Math.sin(t)))}
      const l=line(COL.blue,{opacity:r===s?.95:.4});l.setPts(pts);rings.add(l);cl.push([pts,1])}
    cones.place(cl,Math.max(1.2,s*1.1));
    // field of a at b: right-hand rule, Ia along +y gives −z at b
    bA.set(V(xb,0,0),V(0,0,-1.3));
    const f=M.forces(P),len=Math.max(.35,Math.min(3,1.6*M.F(P)/fref));
    fB.set(V(xb,.9,0),V(Math.sign(f.onB)*len,0,0));fA.set(V(xa,.9,0),V(Math.sign(f.onA)*len,0,0));
    L.field.visible=P.lines}
  mark();place();
  return{layers:L,
    shots:{overview:{pos:[1.5,3.2,11.5],target:[0,0,0],fov:46,drift:.02,portrait:{pos:[2,4,18],target:[0,0,0],fov:62}},
      top:{pos:[0,12.5,.6],target:[0,0,0],fov:46,portrait:{pos:[0,18,.8],target:[0,0,0],fov:62}}},
    onStep(){mark();place()},
    onParam(){place()},
    action(id){if(id==='flip'){P.same=!P.same;place()}}}}

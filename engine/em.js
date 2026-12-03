// Shared 3D helpers for the electricity and magnetism labs (Class XII Ch 1–4). Drawing only: the physics stays in each lab's model.js.
// chargeBall · traceLine · coneMarkers · rod · wire · flow (moving dots along a path) · drag (pick and slide objects on a plane)
import * as THREE from 'three';
import {ink,fill,label,COL} from './sketch.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export const QCOL={pos:COL.red,neg:COL.blue,zero:0x9a917f};
const qcol=q=>q>0?QCOL.pos:q<0?QCOL.neg:QCOL.zero;
const hex=c=>'#'+c.toString(16).padStart(6,'0');

/** A charged ball: red for +, blue for −, grey for zero, with a label that floats above it. b.setQ(q, text) */
export function chargeBall(q=1,{r=.32,text='',labelSize=.42,lift=.62}={}){
  const g=new THREE.Group(),mat=fill(qcol(q),.35),m=ink(new THREE.SphereGeometry(r,28,18),{mat,hull:.05});g.add(m);
  const sign=label(q>0?'+':q<0?'−':'0',{size:.42,color:'#ffffff',bg:'rgba(0,0,0,0)'});sign.renderOrder=11;g.add(sign);
  const tag=label(text||' ',{size:labelSize});tag.position.y=r+lift;g.add(tag);tag.visible=!!text;
  g.userData.mesh=m.userData.mesh;g.userData.q=null;g.tag=tag;
  g.setQ=(qq,t)=>{if(qq!==g.userData.q){g.userData.q=qq;const c=qcol(qq);mat.color.setHex(c);mat.emissive.setHex(c);sign.setText(qq>0?'+':qq<0?'−':'0')}
    if(t!=null){tag.visible=!!t;if(t)tag.setText(t)}};
  g.setQ(q,text);return g}

/** Follow a field from `start`: E(p) returns a THREE.Vector3 (any length). sign +1 follows E, −1 goes against it.
 *  Stops when it leaves the box |x|<bx, |y|<by, |z|<bz, when stop(p) is true, or after max points. Returns Vector3[]. */
export function traceLine(E,start,{sign=1,ds=.08,max=600,bx=12,by=8,bz=8,stop=null,minE=1e-9}={}){
  const pts=[start.clone()],p=start.clone(),k1=new THREE.Vector3(),k2=new THREE.Vector3(),mid=new THREE.Vector3();
  for(let i=0;i<max;i++){const e=E(p);const L=e.length();if(!(L>minE))break;k1.copy(e).multiplyScalar(sign*ds/L);
    mid.copy(p).addScaledVector(k1,.5);const e2=E(mid),L2=e2.length();if(!(L2>minE))break;k2.copy(e2).multiplyScalar(sign*ds/L2);
    p.add(k2);if(!isFinite(p.x+p.y+p.z))break;pts.push(p.clone());
    if(Math.abs(p.x)>bx||Math.abs(p.y)>by||Math.abs(p.z)>bz)break;if(stop&&stop(p))break}
  return pts}

/** Small cones placed along polylines to show direction. m.place([[pts,dirSign],…], every) */
export function coneMarkers(color=COL.blue,max=400,{r=.07,h=.2}={}){
  const geo=new THREE.ConeGeometry(r,h,10);const mat=fill(color,.3);const m=new THREE.InstancedMesh(geo,mat,max);m.count=0;m.frustumCulled=false;
  const up=V(0,1,0),q=new THREE.Quaternion(),s=V(1,1,1),M=new THREE.Matrix4(),d=new THREE.Vector3();
  m.place=(lines,every=1.4)=>{let n=0;for(const [pts,sg=1] of lines){let acc=every*.5;
      for(let i=1;i<pts.length&&n<max;i++){const seg=pts[i].distanceTo(pts[i-1]);acc+=seg;if(acc<every)continue;acc=0;
        d.subVectors(pts[i],pts[i-1]).multiplyScalar(sg);if(d.lengthSq()<1e-12)continue;q.setFromUnitVectors(up,d.normalize());M.compose(pts[i],q,s);m.setMatrixAt(n++,M)}}
    m.count=n;m.instanceMatrix.needsUpdate=true};
  return m}

/** Straight cylinder from a to b. */
export function rod(a,b,r,mat){const d=new THREE.Vector3().subVectors(b,a),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,Math.max(d.length(),1e-4),10),mat);
  m.position.copy(a).addScaledVector(d,.5);if(d.lengthSq()>1e-12)m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());m.castShadow=true;return m}
/** Wire through points (rods + round joints). */
export function wire(pts,r,mat){const g=new THREE.Group();for(let i=0;i<pts.length-1;i++)g.add(rod(pts[i],pts[i+1],r,mat));
  for(let i=1;i<pts.length-1;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),mat);s.position.copy(pts[i]);g.add(s)}return g}
export const disposeTree=o=>o.traverse(q=>{q.geometry?.dispose?.()});

/** Dots that move along a path (current, charges). f=flow(parent,n,{color,r}); f.path(pts); f.move(du) (du in scene units, sign = direction). */
export function flow(parent,n=12,{color=0xffc24d,r=.07,glow=.6}={}){const g=new THREE.Group();parent.add(g);const geo=new THREE.SphereGeometry(r,8,6),mat=fill(color,glow),ds=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(geo,mat);g.add(m);ds.push(m)}
  const F={g,ds,pts:[V(0,0,0),V(1,0,0)],cum:[0,1],tot:1,u:0,mat};
  F.path=pts=>{F.pts=pts;F.cum=[0];for(let i=1;i<pts.length;i++)F.cum.push(F.cum[i-1]+pts[i].distanceTo(pts[i-1]));F.tot=Math.max(F.cum[F.cum.length-1],1e-6);F.move(0)};
  const at=(u,o)=>{u=((u%F.tot)+F.tot)%F.tot;let i=1;while(i<F.cum.length-1&&F.cum[i]<u)i++;const a=F.cum[i-1],b=F.cum[i];return o.copy(F.pts[i-1]).lerp(F.pts[i],(u-a)/Math.max(b-a,1e-9))};
  F.move=du=>{F.u+=du;ds.forEach((m,i)=>at(F.u+i*F.tot/ds.length,m.position))};return F}

/** Drag objects across a plane with mouse or finger. Orbit stays off while dragging.
 *  drag(lab, items, {plane:THREE.Plane, onMove(item, point), onEnd?}) — items: [{obj, ...}] (any mesh inside obj picks it). */
export function drag(lab,items,{plane,onMove,onStart,onEnd}){
  const cv=lab.renderer.domElement,ray=new THREE.Raycaster(),nd=new THREE.Vector2(),hit=new THREE.Vector3(),off=new THREE.Vector3();let cur=null,pid=null;
  const ndc=e=>{const r=cv.getBoundingClientRect();nd.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(nd,lab.camera)};
  const pick=()=>{let best=null,bd=1e9;for(const it of items){if(!it.obj.visible||it.enabled===false)continue;let vis=true;it.obj.traverseAncestors(a=>{if(!a.visible)vis=false});if(!vis)continue;
    const hs=ray.intersectObject(it.obj,true).filter(h=>h.object.isMesh&&h.object.material.visible!==false);if(hs.length&&hs[0].distance<bd){bd=hs[0].distance;best=it}}return best};
  const down=e=>{if(e.target!==cv||(e.button!=null&&e.button!==0))return;ndc(e);const it=pick();if(!it)return;
    e.stopPropagation();e.preventDefault();cur=it;pid=e.pointerId;if(lab.rig?.controls)lab.rig.controls.enabled=false;
    if(ray.ray.intersectPlane(plane,hit))off.copy(it.obj.position).sub(hit);else off.set(0,0,0);onStart?.(it);try{cv.setPointerCapture(pid)}catch{}};
  const move=e=>{if(!cur||e.pointerId!==pid)return;e.stopPropagation();ndc(e);if(ray.ray.intersectPlane(plane,hit))onMove(cur,hit.clone().add(off))};
  const up=e=>{if(!cur||e.pointerId!==pid)return;e.stopPropagation();const it=cur;cur=null;if(lab.rig?.controls)lab.rig.controls.enabled=true;try{cv.releasePointerCapture(pid)}catch{};onEnd?.(it)};
  addEventListener('pointerdown',down,{capture:true});addEventListener('pointermove',move,{capture:true});addEventListener('pointerup',up,{capture:true});addEventListener('pointercancel',up,{capture:true});
  // hover cursor
  cv.addEventListener('pointermove',e=>{if(cur)return;ndc(e);cv.style.cursor=pick()?'grab':''});
  return{get dragging(){return!!cur}}}

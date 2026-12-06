// World: two boards lying flat. System: up to four charges at the corners of a shape (1 cm = 0.25 units). Pressing "Bring in the
// next charge" flies the next one in from far away; dashed lines join the charges already in place. Shield: a long hollow
// conducting cylinder (radius 2 units, seen end-on) in a uniform field along x. Field lines are traced from the exact field; small
// red and blue dots on the rim show the induced charge, σ ∝ cos θ.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {chargeBall,traceLine,coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,z,y=0)=>new THREE.Vector3(x,y,z);
const S=.25,RA=2,BX=7.2,BZ=4.4;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={system:new THREE.Group(),shield:new THREE.Group()};root.add(L.system,L.shield);
  // ───────── system of charges ─────────
  const board=ink(new THREE.BoxGeometry(14,.08,10),{mat:fill(0xf3eee2)});board.position.y=-.3;L.system.add(board);
  const balls=[0,1,2,3].map(i=>{const b=chargeBall(1,{r:.3,labelSize:.55,lift:.5});L.system.add(b);return b});
  const links=[];for(let i=0;i<6;i++){const l=line(0x7a705e,{dashed:true,opacity:.8});L.system.add(l);links.push(l)}
  const uL=label('',{size:.62}),inf=label('from far away →',{size:.55,color:'#5b544a'});inf.position.set(5.6,.9,3.6);L.system.add(uL,inf);
  let fly=-1,ft=1;const FROM=V(8,3.6,.4);
  const target=i=>{const c=M.corners(P)[i];return V(c[0]*S,-c[1]*S,0)};
  function placeSystem(){const q=M.qs(P),o=M.order(P),k=Math.min(P.k,P.n),inSet=new Set(o.slice(0,k));
    balls.forEach((b,i)=>{b.visible=i<P.n&&inSet.has(i);if(i<P.n)b.setQ(q[i],`q${'₁₂₃₄'[i]} = ${q[i]} μC`);if(b.visible&&i!==fly)b.position.copy(target(i))});
    let n=0;for(let a=0;a<P.n;a++)for(let b=a+1;b<P.n;b++){const l=links[n++];l.visible=inSet.has(a)&&inSet.has(b)&&a!==fly&&b!==fly;if(l.visible)l.setPts([target(a),target(b)])}
    for(;n<6;n++)links[n].visible=false;
    uL.setText(k?`U so far = ${M.fmt(M.works(P).slice(0,k).reduce((s,x)=>s+x,0))} J`:'empty space');uL.position.set(0,1.2,-3.6);inf.visible=k<P.n}
  let lastK=P.k;
  function bringAnim(){const o=M.order(P);if(P.k>lastK&&P.k<=P.n){fly=o[P.k-1];ft=0}lastK=P.k}
  // ───────── shielding ─────────
  const plane=ink(new THREE.BoxGeometry(2*BX+.6,.08,2*BZ+.6),{mat:fill(0xf3eee2)});plane.position.y=-.3;L.shield.add(plane);
  const ring=ink(new THREE.CylinderGeometry(RA,RA,.8,64,1,true),{mat:fill(0x9a917f,.05)});ring.position.y=.1;
  const inner=new THREE.Mesh(new THREE.CircleGeometry(RA-.02,64),new THREE.MeshBasicMaterial({color:0xfffaf0}));inner.rotation.x=-Math.PI/2;inner.position.y=-.24;
  const cond=new THREE.Group();cond.add(ring,inner);L.shield.add(cond);
  const lines=new THREE.Group();L.shield.add(lines);const cones=coneMarkers(COL.blue,260,{r:.06,h:.18});L.shield.add(cones);
  const dots=[];for(let i=0;i<24;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),fill(COL.red,.4));L.shield.add(d);dots.push(d)}
  const probe=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),fill(0xffc24d,.5));L.shield.add(probe);
  const eA=arrow(COL.red,{radius:.045,head:.26,text:'E'});L.shield.add(eA,eA.label);const pL=label('',{size:.55,color:'#c8433a'});L.shield.add(pL);
  const sL=label('',{size:.6});sL.position.set(0,1,-BZ-.2);L.shield.add(sL);
  let lastKey='';
  function fieldLines(){const key=P.cond?'c':'u';if(key===lastKey)return;lastKey=key;lines.children.forEach(c=>c.geometry?.dispose?.());lines.clear();
    const E=p=>{const [ex,ey]=M.Eshield(P,p.x/RA,-p.z/RA);return V(ex,-ey)},stop=p=>P.cond&&Math.hypot(p.x,p.z)<RA-.01,cl=[];
    for(let z=-BZ+.35;z<=BZ-.3;z+=.55)for(const [x0,sg] of[[-BX,1],[BX,-1]]){const pts=traceLine(E,V(x0,z),{sign:sg,ds:.06,max:600,bx:BX+.01,by:9,bz:BZ+.3,stop});
      if(pts.length<2)continue;if(sg<0&&!(P.cond&&Math.hypot(pts.at(-1).x,pts.at(-1).z)<RA+.1))continue;const pl=sg>0?pts:pts.reverse();const l=line(COL.blue,{opacity:.6});l.setPts(pl.map(q=>q.clone().setY(.02)));lines.add(l);cl.push([pl,1])}
    cones.place(cl,1.5)}
  function placeShield(){fieldLines();cond.visible=P.cond;
    dots.forEach((d,i)=>{const t=2*Math.PI*i/24,c=Math.cos(t);d.visible=P.cond&&Math.abs(c)>.2;d.position.set((RA+.12)*c,.1,-(RA+.12)*Math.sin(t));d.material.color.setHex(c>0?COL.red:COL.blue);d.material.emissive.setHex(c>0?COL.red:COL.blue);d.scale.setScalar(.6+.6*Math.abs(c))});
    const x=P.pr*RA,[ex,ey]=M.Eshield(P,P.pr,0),Em=Math.hypot(ex,ey);probe.position.set(x,.1,0);eA.set(V(x,0,.1),V(Math.min(2.4,1.1*Em/P.E0)*Math.sign(ex||1),0,0));eA.visible=Em>0;
    pL.setText(`E = ${M.fmt(Em)} N/C`);pL.position.set(x,.8,.9);sL.setText(P.cond?'Hollow conductor in a uniform field':'No conductor: uniform field')}
  function place(){L.system.visible=P.mode==='system';L.shield.visible=P.mode==='shield';if(P.mode==='system')placeSystem();else placeShield()}
  place();
  const sh=(pos,target,fov,pp)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:62}});
  return{layers:L,
    shots:{board:sh([0,8.5,7.5],[0,0,0],44,[0,13,11]),field:sh([0,12,5],[0,0,0],48,[0,18,7.5])},
    onStep(){fly=-1;lastK=P.k;place()},
    onParam(k){if(k==='n'){P.k=P.n;lastK=P.k;fly=-1}place()},
    action(id){if(id==='mode'){P.mode=P.mode==='system'?'shield':'system';place();return}
      if(id==='bring'){P.k=P.k>=P.n?0:P.k+1;bringAnim();place()}
      if(id==='rev'){P.rev=!P.rev;P.k=0;lastK=0;fly=-1;place()}},
    update(dt){if(fly<0)return;ft=Math.min(1,ft+dt/1.1);const b=balls[fly],e=1-(1-ft)**3;b.position.copy(FROM).lerp(target(fly),e);if(ft>=1){fly=-1;place()}}}}

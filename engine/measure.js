// The screen box a figure fills: every visible object of the world (not the stage) seen through `camera` (a full-screen
// view, W × H CSS px), clipped to the screen. Anything that runs off both sides (a bench, the floor, a long rod) is left out. Used each step so view.frame() can fit the figure beside the step card.
import * as THREE from 'three';
const V=new THREE.Vector3(),U=new THREE.Vector3(),R=new THREE.Vector3(),C=new THREE.Vector3(),BX=new THREE.Box3(),P=[...Array(8)].map(()=>new THREE.Vector3());
export function measureBox(scene,camera,W,H,skip=new Set()){camera.updateMatrixWorld();scene.updateMatrixWorld();
  U.setFromMatrixColumn(camera.matrixWorld,1);R.setFromMatrixColumn(camera.matrixWorld,0);
  let l=1e9,r=-1e9,t=1e9,b=-1e9;
  const add=(pts,n)=>{let L=1e9,Rr=-1e9,T=1e9,B=-1e9;for(let i=0;i<n;i++){V.copy(pts[i]).project(camera);if(V.z<-1||V.z>1)return;const x=(V.x+1)/2*W,y=(1-V.y)/2*H;L=Math.min(L,x);Rr=Math.max(Rr,x);T=Math.min(T,y);B=Math.max(B,y)}
    if((L<0&&Rr>W)||(T<0&&B>H))return; // runs off both edges: a bench, floor or long rod, part of the background
    L=Math.max(0,L);Rr=Math.min(W,Rr);T=Math.max(0,T);B=Math.min(H,B);if(Rr<=L||B<=T)return;l=Math.min(l,L);r=Math.max(r,Rr);t=Math.min(t,T);b=Math.max(b,B)};
  const vis=o=>{for(let p=o;p;p=p.parent)if(p.visible===false)return false;return true};
  scene.traverse(o=>{let top=o;while(top.parent&&top.parent!==scene)top=top.parent;if(skip.has(top)||!vis(o))return;
    if(o.isSprite){if(!o.material.visible)return;C.setFromMatrixPosition(o.matrixWorld);const sx=o.scale.x/2,sy=o.scale.y/2;
      P[0].copy(C).addScaledVector(R,-sx).addScaledVector(U,-sy);P[1].copy(C).addScaledVector(R,sx).addScaledVector(U,sy);add(P,2);return}
    if(!(o.isMesh||o.isLine||o.isPoints)||!o.geometry?.attributes?.position)return;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;if(!bb||bb.isEmpty())return;
    BX.copy(bb).applyMatrix4(o.matrixWorld);let i=0;for(const x of[BX.min.x,BX.max.x])for(const y of[BX.min.y,BX.max.y])for(const z of[BX.min.z,BX.max.z])P[i++].set(x,y,z);add(P,8)});
  return r>l&&b>t?{l,r,t,b}:null}

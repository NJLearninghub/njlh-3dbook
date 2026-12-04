// World. Left: a glass prism (apex up, drawn as a solid block) with the ray traced exactly by Snell's law at both faces;
// normals dashed; the incident direction continued as a faint dashed line so the deviation δ can be seen. With white light,
// seven colours are traced with their own refractive index. Right: the i–δ curve for this prism from the smallest i that still
// emerges up to 90°, a dot at the present i and a dashed line at the minimum deviation.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),D=Math.PI/180;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const CX=-3.3,YB=1.2,SIDE=4.2;
  const gm=fill(0xbfe3f2,.12);gm.transparent=true;gm.opacity=.45;gm.depthWrite=false;
  let prism=null,key='',apex,cl,cr;
  function buildPrism(){if(key===String(P.A))return;key=String(P.A);if(prism){root.remove(prism)}
    const h=SIDE*Math.cos(P.A/2*D),b=SIDE*Math.sin(P.A/2*D);apex=V(CX,YB+h);cl=V(CX-b,YB);cr=V(CX+b,YB);
    const s=new THREE.Shape([new THREE.Vector2(cl.x,cl.y),new THREE.Vector2(cr.x,cr.y),new THREE.Vector2(apex.x,apex.y)]);
    const g=new THREE.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false});g.translate(0,0,-.8);prism=ink(g,{mat:gm,shadow:false});root.add(prism)}
  const nL=line(0x5b544a,{dashed:true,opacity:.6}),nR=line(0x5b544a,{dashed:true,opacity:.6}),ext=line(0x8a8170,{dashed:true,opacity:.5});root.add(nL,nR,ext);
  const mono={a:line(COL.acc2),b:line(COL.acc2),c:line(COL.acc2)};for(const l of Object.values(mono))root.add(l);
  const cols=M.COLOURS.map(([lam,nm,c])=>({lam,a:line(c),b:line(c),c:line(c)}));for(const q of cols){root.add(q.b,q.c)}
  const wIn=line(0x2f2b26);root.add(wIn);
  const aL=label('',{size:.24,color:'#5b544a'}),dL=label('',{size:.26,color:'#c8433a'}),tL=label('',{size:.24,color:'#c8433a'});root.add(aL,dL,tL);
  // i–δ graph
  const X0=1,XW=4.2,Y0=1,YH=3.6;const gx=line(0x5b544a,{opacity:.6}),gy=line(0x5b544a,{opacity:.6});gx.setPts([V(X0,Y0),V(X0+XW+.2,Y0)]);gy.setPts([V(X0,Y0),V(X0,Y0+YH+.2)]);root.add(gx,gy);
  const curve=line(COL.acc),dmLine=line(COL.acc,{dashed:true,opacity:.5});root.add(curve,dmLine);
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8),new THREE.MeshBasicMaterial({color:COL.red}));root.add(dot);
  const xl=label('i (0° to 90°)',{size:.22,color:'#5b544a'}),yl=label('δ',{size:.26,color:'#5b544a'}),dmL=label('',{size:.22,color:'#7b4dff'}),ymL=label('',{size:.2,color:'#5b544a'});
  xl.position.set(X0+XW/2,Y0-.4,0);yl.position.set(X0-.3,Y0+YH+.3,0);root.add(xl,yl,dmL,ymL);
  const rot=(a)=>V(Math.cos(a*D),Math.sin(a*D));
  const segX=(p,d,a,b)=>{// intersect ray p + t d with segment a→b; returns {t,u}
    const e=b.clone().sub(a),den=d.x*e.y-d.y*e.x;if(Math.abs(den)<1e-12)return null;const w=a.clone().sub(p);const t=(w.x*e.y-w.y*e.x)/den,u=(w.x*d.y-w.y*d.x)/den;return{t,u}};
  function traceDraw(n,L){// returns segments for one wavelength
    const p1=apex.clone().lerp(cl,.55),i=P.i,t=M.trace(P.A,n,i);
    const dIn=rot(-P.A/2+i),start=p1.clone().addScaledVector(dIn,-3.2);
    if(t.noEntry)return{start,p1,p2:p1,out:null,t,onBase:true,dIn};const dInt=rot(-P.A/2+t.r1);let hit=segX(p1,dInt,apex,cr),onBase=false;
    if(!hit||hit.u<0||hit.u>1){hit=segX(p1,dInt,cl,cr);onBase=true}
    const p2=p1.clone().addScaledVector(dInt,hit?hit.t:1);
    let out=null;if(!onBase&&!t.tir){const dOut=rot(P.A/2-t.e);out=[p2,p2.clone().addScaledVector(dOut,3.4)]}
    else if(!onBase&&t.tir){const dd=dInt.clone(),nn=V(Math.cos((P.A/2)*D),Math.sin((P.A/2)*D));const refl=dd.sub(nn.multiplyScalar(2*dd.dot(nn)));out=[p2,p2.clone().addScaledVector(refl,1.2)]}
    return{start,p1,p2,out,t,onBase,dIn}}
  function place(){buildPrism();const white=P.white,nY=white?M.nCrown(589)/P.nm:M.nRel(P);
    const m=traceDraw(nY);nL.setPts([m.p1.clone().addScaledVector(rot(180-P.A/2),1.2),m.p1.clone().addScaledVector(rot(-P.A/2),1.2)]);
    nR.setPts([m.p2.clone().addScaledVector(rot(P.A/2),1.2),m.p2.clone().addScaledVector(rot(180+P.A/2),1.2)]);nR.visible=!m.onBase;
    for(const l of Object.values(mono))l.visible=!white;wIn.visible=white;for(const q of cols)q.b.visible=q.c.visible=white;
    if(!white){mono.a.setPts([m.start,m.p1]);mono.b.setPts([m.p1,m.p2]);mono.c.visible=!!m.out;if(m.out)mono.c.setPts(m.out)}
    else{wIn.setPts([m.start,m.p1]);for(const q of cols){const r=traceDraw(M.nCrown(q.lam)/P.nm);q.b.setPts([r.p1,r.p2]);q.c.visible=!!r.out;if(r.out)q.c.setPts(r.out)}}
    ext.setPts([m.p1,m.p1.clone().addScaledVector(m.dIn,4.6)]);
    aL.setText(`A = ${M.deg(P.A)}, n = ${M.fmt(nY)}${P.nm>1?` (relative to the liquid)`:''}`);aL.position.set(CX,YB-.5,0);
    tL.setText(m.onBase?'the ray reaches the base, not the second face':m.t.tir?'total internal reflection at the second face':'');tL.position.set(CX,apex.y+.5,0);
    dL.visible=!m.t.tir&&!m.onBase;if(dL.visible){dL.setText(`δ = ${M.deg(m.t.delta)}`);dL.position.copy(m.p2).add(V(1.6,-.2,0))}
    // graph
    const im=M.iMin(P.A,nY),dm=M.dmin(P.A,nY);const pts=[];let dmax=0;const samp=[];for(let k=0;k<=160;k++){const i=im+(90-im)*k/160,t=M.trace(P.A,nY,i);if(t.delta!=null){samp.push([i,t.delta]);dmax=Math.max(dmax,t.delta)}}
    const top=Math.max(10,Math.ceil((dmax+2)/10)*10);for(const[i,d]of samp)pts.push(V(X0+XW*i/90,Y0+YH*d/top));curve.setPts(pts.length?pts:[V(X0,Y0)]);
    ymL.setText(`${top}°`);ymL.position.set(X0-.45,Y0+YH,0);
    dmLine.visible=dmL.visible=dm!=null;if(dm!=null){const y=Y0+YH*dm/top;dmLine.setPts([V(X0,y),V(X0+XW,y)]);dmL.setText(`Dm = ${M.deg(dm)} at i = ${M.deg(M.iAtMin(P.A,nY))}`);dmL.position.set(X0+XW/2,y-.35,0)}
    dot.visible=!m.t.tir;if(!m.t.tir)dot.position.set(X0+XW*P.i/90,Y0+YH*m.t.delta/top,0);lab.state={}}
  let run=false,sy=0;
  function go(){run=!run;if(run){const im=M.iMin(P.A,P.white?M.nCrown(589)/P.nm:M.nRel(P));if(P.i>=89.5||P.i<im)P.i=Math.ceil(im+.5)}lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.6,11.5],[-.3,3,0],46,[-.5,3.8,19.5]),prism:shot([-1.8,4,8],[-3,3,0],46,[-2.5,4.2,13])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='min'){const n=P.white?M.nCrown(589)/P.nm:M.nRel(P),dm=M.dmin(P.A,n);if(dm!=null)P.i=+M.iAtMin(P.A,n).toFixed(2);place()}
      else if(id==='white'){P.white=!P.white;place()}else if(id==='water'){P.nm=P.nm>1?1:1.33;place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){if(run&&lab.playing){P.i=Math.min(89.9,P.i+Math.min(dt,.05)*6);if(P.i>=89.9){run=false;lab.setPlaying(false)}place();sy+=dt;if(sy>.15){sy=0;lab.ui?.sync?.()}}}}}

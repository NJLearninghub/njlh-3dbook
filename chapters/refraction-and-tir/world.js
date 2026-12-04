// World. Snell: a horizontal surface between two media (upper n1, lower n2) with the normal dashed; the incident ray (orange),
// refracted ray (green) and reflected ray (red: faint when partial, bold for total internal reflection); angles to scale.
// Depth: a tank of liquid drawn to fit its depth (scale shown); rays from a coin at the bottom bend at the surface and their dashed
// extensions meet at the apparent position. With the lamp on, a cone shows where light can leave: inside the critical angle it gets
// out, beyond it it is totally reflected. Fibre: a straight core (drawn wide) inside a cladding; the ray entering the end face zigzags
// by total internal reflection or leaks out. Angles are to scale in every part.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),D=Math.PI/180;
const glassMat=(op)=>{const m=fill(0x9fd3ea,.1);m.transparent=true;m.opacity=op;m.depthWrite=false;return m};
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const G={snell:new THREE.Group(),depth:new THREE.Group(),fibre:new THREE.Group()};for(const g of Object.values(G))root.add(g);
  // ── snell ──
  const Y0=3.4,W=10;
  const upM=glassMat(.2),loM=glassMat(.35);const up=ink(new THREE.BoxGeometry(W,3,2),{mat:upM,shadow:false}),lo=ink(new THREE.BoxGeometry(W,3,2),{mat:loM});up.position.set(0,Y0+1.5,0);lo.position.set(0,Y0-1.5,0);G.snell.add(up,lo);
  const nrm=line(0x5b544a,{dashed:true,opacity:.7});nrm.setPts([V(0,Y0-2.8),V(0,Y0+2.8)]);G.snell.add(nrm);
  const inc=line(COL.acc2),rf=line(COL.ok),rl=line(COL.red,{opacity:.35}),rlT=line(COL.red),crL=line(COL.blue,{dashed:true,opacity:.5});G.snell.add(inc,rf,rl,rlT,crL);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.12,.35,12),new THREE.MeshBasicMaterial({color:COL.acc2}));G.snell.add(tip);
  const laser=ink(new THREE.CylinderGeometry(.16,.16,.9,16),{mat:fill(0x2f2b26,.05)});G.snell.add(laser);
  const arcI=line(COL.acc2,{opacity:.8}),arcR=line(COL.ok,{opacity:.8});G.snell.add(arcI,arcR);
  const iL=label('',{size:.26,color:'#e0662a'}),rL=label('',{size:.26,color:'#2e9b5b'}),n1L=label('',{size:.24,color:'#5b544a'}),n2L=label('',{size:.24,color:'#5b544a'}),sT=label('',{size:.26,color:'#c8433a'});
  n1L.position.set(-4,Y0+2.6,0);n2L.position.set(-4,Y0-2.6,0);sT.position.set(2.6,Y0+3.4,0);G.snell.add(iL,rL,n1L,n2L,sT);
  const arc=(a0,a1,r,up)=>{const pts=[];for(let k=0;k<=24;k++){const a=(a0+(a1-a0)*k/24)*D;pts.push(V(r*Math.sin(a)*(up?-1:1),Y0+(up?1:-1)*r*Math.cos(a)))}return pts};
  function placeSnell(){const L=3.4,i=P.i*D,r=M.refr(P.n1,P.n2,P.i),T=M.tir(P),c=M.crit(P.n1,P.n2);
    upM.opacity=.06+.25*(P.n1-1);loM.opacity=.06+.25*(P.n2-1);
    const s=V(-L*Math.sin(i),Y0+L*Math.cos(i));inc.setPts([s,V(0,Y0)]);laser.position.copy(s).add(V(-.45*Math.sin(i),.45*Math.cos(i)));laser.rotation.z=i;
    tip.position.set(-L/2*Math.sin(i),Y0+L/2*Math.cos(i),0);tip.rotation.z=Math.PI+i;
    const re=V(L*Math.sin(i),Y0+L*Math.cos(i));rl.visible=!T;rlT.visible=T;rl.setPts([V(0,Y0),re]);rlT.setPts([V(0,Y0),re]);
    rf.visible=r!=null;if(r!=null)rf.setPts([V(0,Y0),V(L*Math.sin(r*D),Y0-L*Math.cos(r*D))]);
    crL.visible=c!=null;if(c!=null)crL.setPts([V(0,Y0),V(L*Math.sin(c*D),Y0-L*Math.cos(c*D))]);
    arcI.setPts(arc(0,P.i,.9,true));iL.setText(`i = ${M.deg(P.i)}`);iL.position.set(-1.3*Math.sin(i/2)-.5,Y0+1.4*Math.cos(i/2)+.25,0);
    arcR.visible=rL.visible=r!=null;if(r!=null){arcR.setPts(arc(0,r,.9,false).map(p=>V(-p.x,p.y)));rL.setText(`r = ${M.deg(r)}`);rL.position.set(1.3*Math.sin(r*D/2)+.5,Y0-1.4*Math.cos(r*D/2)-.25,0)}
    n1L.setText(`n₁ = ${M.fmt(P.n1)}`);n2L.setText(`n₂ = ${M.fmt(P.n2)}`);
    sT.setText(T?'total internal reflection':c!=null?`critical angle ${M.deg(c)} (blue dashed)`:'')}
  // ── depth ──
  const TH=3.2,yb=.3,tank=new THREE.Group();G.depth.add(tank);
  const liqM=glassMat(.28),liq=ink(new THREE.BoxGeometry(1,1,1),{mat:liqM,shadow:false});tank.add(liq);
  const wallsM=glassMat(.08),walls=ink(new THREE.BoxGeometry(1,1,1),{mat:wallsM,shadow:false});tank.add(walls);
  const coin=ink(new THREE.CylinderGeometry(.22,.22,.06,24),{mat:fill(0xc9a227,.2)});G.depth.add(coin);
  const ghost=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.06,24),new THREE.MeshBasicMaterial({color:0xc9a227,transparent:true,opacity:.45}));G.depth.add(ghost);
  const dR=[0,1].map(()=>({w:line(COL.acc2),a:line(COL.acc2),x:line(COL.acc2,{dashed:true,opacity:.6})}));for(const r of dR)G.depth.add(r.w,r.a,r.x);
  const eye=ink(new THREE.SphereGeometry(.22,16,12),{mat:fill(0xffffff,.05)});G.depth.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),new THREE.MeshBasicMaterial({color:0x2f2b26}));G.depth.add(pupil);
  const hL=label('',{size:.22,color:'#5b544a'}),aL=label('',{size:.22,color:'#c9a227'}),scL=label('',{size:.2,color:'#8a8170'});G.depth.add(hL,aL,scL);
  const dimH=line(0x5b544a),dimA=line(0xc9a227);G.depth.add(dimH,dimA);
  const coneM=fill(0xffd34d,.6);coneM.transparent=true;coneM.opacity=.18;coneM.depthWrite=false;coneM.side=THREE.DoubleSide;
  const cone=new THREE.Mesh(new THREE.ConeGeometry(1,1,48,1,true),coneM);G.depth.add(cone);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.5,side:THREE.DoubleSide}));disc.rotation.x=-Math.PI/2;G.depth.add(disc);
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.14,14,10),fill(0xffd34d,1));G.depth.add(lamp);
  const cR=[0,1,2].map(i=>({w:line([COL.ok,COL.blue,COL.red][i]),a:line([COL.ok,COL.blue,COL.red][i])}));for(const r of cR)G.depth.add(r.w,r.a);
  function placeDepth(){const k=TH/P.H,ys=yb+TH,cn=P.cone,icr=M.crit(P.n,1),Rc=cn?M.coneR(P.H,P.n)*k:0,TW=Math.max(6,2*Rc+1.4);
    liq.scale.set(TW,TH,2.2);liq.position.set(0,yb+TH/2,0);walls.scale.set(TW+.1,TH+.6,2.3);walls.position.set(0,yb+TH/2+.25,0);liqM.opacity=.08+.22*(P.n-1);
    coin.visible=dR[0].w.visible=!cn;for(const r of dR)r.w.visible=r.a.visible=r.x.visible=!cn;eye.visible=pupil.visible=ghost.visible=dimA.visible=aL.visible=!cn;
    cone.visible=disc.visible=lamp.visible=cn;for(const r of cR)r.w.visible=r.a.visible=cn;
    coin.position.set(0,yb+.03,0);dimH.setPts([V(-TW/2-.4,yb),V(-TW/2-.4,ys)]);hL.setText(`h = ${M.fmt(P.H)} cm`);hL.position.set(-TW/2-.4,ys+.35,0);
    scL.setText(`tank drawn to fit: 1 unit = ${M.fmt(1/k)} cm`);scL.position.set(0,-.2,0);
    if(!cn){const view=P.view;let pts;
      if(view<=0){// two rays near the normal, symmetric
        const r0=7,i0=Math.asin(Math.min(1,P.n*Math.sin(r0*D)))/D;const xs=P.H*Math.tan(r0*D)*k,da=M.appDepth(P.H,P.n)*k;
        [-1,1].forEach((sg,j)=>{const R=dR[j];R.w.setPts([V(0,yb),V(sg*xs,ys)]);const up=2.4;R.a.setPts([V(sg*xs,ys),V(sg*(xs+up*Math.tan(i0*D)),ys+up)]);R.x.setPts([V(sg*xs,ys),V(0,ys-da)])});
        ghost.position.set(0,ys-da,0);eye.position.set(0,ys+2.75,0);pupil.position.set(0,ys+2.55,0);dimA.setPts([V(.5,ys),V(.5,ys-da)]);aL.setText(`h′ = h/n = ${M.fmt(M.appDepth(P.H,P.n))} cm`);aL.position.set(2.1,ys-da/2,0)}
      else{const ia=[view-1.5,view+1.5].map(a=>Math.max(.5,a));const d=M.appDepthAt(P.H,P.n,view),rr=Math.asin(Math.sin(view*D)/P.n),xa=(P.H*Math.tan(rr)-d*Math.tan(view*D))*k;
        ia.forEach((a,j)=>{const R=dR[j],r=Math.asin(Math.sin(a*D)/P.n),xs=P.H*Math.tan(r)*k,up=2.4;R.w.setPts([V(0,yb),V(xs,ys)]);const e=V(xs+up*Math.tan(a*D),ys+up);R.a.setPts([V(xs,ys),e]);
          const dir=V(-Math.sin(a*D),-Math.cos(a*D)),L=(d*k)/Math.cos(a*D);R.x.setPts([V(xs,ys),V(xs,ys).addScaledVector(dir,L)])});
        ghost.position.set(xa,ys-d*k,0);const e=V(P.H*Math.tan(rr)*k+2.6*Math.tan(view*D),ys+2.6);eye.position.copy(e);pupil.position.copy(e).add(V(-.1*Math.sin(view*D),-.1*Math.cos(view*D)));
        dimA.setPts([V(xa+.5,ys),V(xa+.5,ys-d*k)]);aL.setText(`h′ = ${M.fmt(d)} cm`);aL.position.set(xa+2,ys-d*k/2,0)}}
    else{const ic=icr*D;cone.scale.set(Rc,TH,Rc);cone.rotation.x=Math.PI;cone.position.set(0,yb+TH/2,0);disc.scale.set(Rc,Rc,1);disc.position.set(0,ys+.01,0);lamp.position.set(0,yb+.14,0);
      // inside (green), at the critical angle (blue, grazing), beyond (red, reflected back)
      [[ic*.55,0],[ic,1],[Math.min(ic*1.35,1.3),2]].forEach(([a,j])=>{const R=cR[j],xs=TH*Math.tan(a);R.w.setPts([V(0,yb),V(xs,ys)]);
        if(j===0){const out=Math.asin(Math.min(1,P.n*Math.sin(a)));R.a.setPts([V(xs,ys),V(xs+2*Math.sin(out),ys+2*Math.cos(out))])}
        else if(j===1)R.a.setPts([V(xs,ys),V(xs+2.2,ys)]);else R.a.setPts([V(xs,ys),V(xs+TH*Math.tan(a)*.7,ys-TH*.7)])});
      aL.visible=true;aL.setText(`radius h tan ic = ${M.fmt(M.coneR(P.H,P.n))} cm`);aL.position.set(0,ys+.75,0)}}
  // ── fibre ──
  const FX=5.5,FA=.55,FY=3.2;const core=ink(new THREE.CylinderGeometry(FA,FA,2*FX,32,1,true),{mat:glassMat(.25),shadow:false}),clad=ink(new THREE.CylinderGeometry(FA*1.45,FA*1.45,2*FX,32,1,true),{mat:glassMat(.1),shadow:false});
  for(const c of[core,clad]){c.rotation.z=Math.PI/2;c.position.set(0,FY,0);G.fibre.add(c)}
  const fIn=line(COL.acc2),fZ=line(COL.acc2),fLeak=line(COL.red),fAx=line(0x5b544a,{dashed:true,opacity:.5});fAx.setPts([V(-FX-2,FY),V(FX+.5,FY)]);G.fibre.add(fIn,fZ,fLeak,fAx);
  const fT=label('',{size:.26,color:'#5b544a'}),fT2=label('',{size:.22,color:'#c8433a'}),thL=label('',{size:.24,color:'#e0662a'});fT.position.set(0,FY+2.1,0);fT2.position.set(0,FY-1.9,0);G.fibre.add(fT,fT2,thL);
  const fArc=line(COL.acc2,{opacity:.8});G.fibre.add(fArc);
  function placeFibre(){const th=P.th*D,r=M.fr(P)*D,x0=-FX;const L=2.2;fIn.setPts([V(x0-L*Math.cos(th),FY-L*Math.sin(th)),V(x0,FY)]);
    const pts=[V(x0,FY)];let x=x0,y=0,dy=1,leak=null;const ok=M.trapped(P);
    for(let k=0;k<60&&x<FX;k++){const tx=(FA*dy-y)/Math.tan(r)||1e9;const nx=x+Math.max(tx,1e-3);if(nx>=FX||r<1e-4){pts.push(V(FX,FY+y+(FX-x)*Math.tan(r)*dy));break}
      x=nx;y=FA*dy;pts.push(V(x,FY+y));if(!ok){const w=M.wallAngle(P)*D,s=P.nc*Math.sin(w);const w2=s<1?Math.asin(s):Math.PI/2;leak=[V(x,FY+y),V(x+1.4*Math.sin(w2),FY+y+dy*1.4*Math.cos(w2))];break}dy=-dy}
    fZ.setPts(pts);fLeak.visible=!!leak;if(leak)fLeak.setPts(leak);
    const pa=[];for(let k=0;k<=20;k++){const a=th*k/20;pa.push(V(x0-1*Math.cos(a),FY-1*Math.sin(a)))}fArc.setPts(pa);thL.setText(`θ = ${M.deg(P.th)}`);thL.position.set(x0-1.8,FY-.6,0);
    const c=M.fibreCrit(P);fT.setText(`core n = ${M.fmt(P.nc)}, cladding n = ${M.fmt(P.ncl)}, critical angle ${M.deg(c)}`);fT2.setText(c==null?'cladding not rarer: no trapping':ok?`trapped: wall angle ${M.deg(M.wallAngle(P))} > ${M.deg(c)}`:`leaks: wall angle ${M.deg(M.wallAngle(P))} < ${M.deg(c)}`)}
  let run=false;
  function place(){for(const k of Object.keys(G))G[k].visible=k===P.part;if(P.part==='snell')placeSnell();else if(P.part==='depth')placeDepth();else placeFibre();lab.state={}}
  function go(){if(P.part!=='snell')return;run=!run;if(run&&P.i>=89)P.i=0;lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  let sy=0;
  return{layers:Ly,
    shots:{snell:shot([0,Y0+.8,12],[0,Y0,0],46,[0,Y0+1,20]),depth:shot([2.5,3.4,12],[0,2.4,0],46,[3,4,20]),fibre:shot([1.5,FY+2.5,11],[0,FY,0],46,[2,FY+3,21])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='part'){P.part=M.PARTS[(M.PARTS.indexOf(P.part)+1)%3];run=false;lab.setPlaying(false);place();lab.rig?.go?.(P.part)}
      else if(id==='cone'){P.cone=!P.cone;place()}else if(id==='swap'){[P.n1,P.n2]=[P.n2,P.n1];place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){if(run&&lab.playing){P.i=Math.min(89.9,P.i+Math.min(dt,.05)*8);if(P.i>=89.9){run=false;lab.setPlaying(false)}place();sy+=dt;if(sy>.15){sy=0;lab.ui?.sync?.()}}}}}

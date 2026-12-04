// World: two benches. Left, a bar magnet (red N end, blue S end); right, a solenoid of the same size. Both fields are traced from
// the same set of 40 current loops (engine/loopfield.js), so the match is physics, not artwork. The square magnet is treated as a
// round one of the same width. Lines are drawn in a vertical and a horizontal plane through the axis. "Cut" splits the magnet and
// traces the field of the two halves together. The Gauss sphere counts the drawn lines that cross it outwards and inwards.
// In the probe step a short magnet replaces the long one; distances are to scale (1 unit = 8 cm).
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {traceLine,coneMarkers} from '../../engine/em.js';
import {loopB} from '../../engine/loopfield.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const MX=-4.2,SX=4.2,Y0=3.4,HL=2,RA=.45,U=8,NL=40;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const mag=new THREE.Group(),sol=new THREE.Group();root.add(mag,sol);const L={magnet:mag,solenoid:sol};
  lab.state={gauss:{out:0,inn:0}};
  const red=fill(COL.red,.15),blue=fill(COL.blue,.15),cu=fill(0xb87333,.12),grey=fill(0x9a917f);
  // ── sources: each {x0, len} is a uniformly wound sheet of NL loops of radius RA (direction only matters for the lines)
  const Bat=srcs=>{const zs=[];for(const s of srcs)for(let i=0;i<NL;i++)zs.push(s.x0-s.len/2+s.len*(i+.5)/NL);
    return p=>{const y=p.y-Y0,rho=Math.abs(y);let bx=0,br=0;for(const z0 of zs){const b=loopB(RA,1,rho,p.x-z0);br+=b[0];bx+=b[1]}return V(bx,Math.sign(y||1)*br,0)}};
  function through(E,start,cx){let n=0;const s0=start.clone(),stop=p=>(++n>40&&p.distanceTo(s0)<.05),box={bx:3.9,by:3.3,bz:1,ds:.05,max:1400};
    const shift=p=>V(p.x-cx,p.y-Y0,0);const E2=p=>E(V(p.x+cx,p.y+Y0,0)),st=shift(s0);
    const f=traceLine(E2,st,{sign:1,...box,stop:p=>(++n>40&&p.distanceTo(st)<.05)});const back=p=>V(p.x+cx,p.y+Y0,0);
    if(n>40&&f[f.length-1].distanceTo(st)<.05)return[...f,st.clone()].map(back);
    n=0;const b=traceLine(E2,st,{sign:-1,...box,stop:p=>(++n>40&&p.distanceTo(st)<.05)});return[...b.reverse(),...f.slice(1)].map(back)}
  function linesFor(srcs,cx){const E=Bat(srcs),base=[];
    for(const s of srcs)for(const f of[0,.2,.4,.6,.78])for(const sg of f?[1,-1]:[1])base.push(through(E,V(s.x0,Y0+sg*f*RA*.98,0),cx));
    const out=[];for(const ang of[0,Math.PI/2]){const q=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),ang);for(const pl of base)out.push(pl.map(p=>V(p.x,p.y-Y0,0).applyQuaternion(q).add(V(0,Y0,0))))}
    return out}
  const linesG={mag:new THREE.Group(),sol:new THREE.Group()};mag.add(linesG.mag);sol.add(linesG.sol);
  const cones={mag:coneMarkers(COL.blue,400,{r:.055,h:.17}),sol:coneMarkers(COL.blue,400,{r:.055,h:.17})};mag.add(cones.mag);sol.add(cones.sol);
  const cache={};let drawn={mag:[],sol:[]};
  function setLines(k,polys){const g=linesG[k];g.children.forEach(c=>c.geometry?.dispose?.());g.clear();const cl=[];
    for(const pts of polys){if(pts.length<2)continue;const l=line(COL.blue,{opacity:.5});l.setPts(pts);g.add(l);cl.push([pts,1])}cones[k].place(cl,2.2);drawn[k]=polys}
  // ── bar magnet (whole and cut) ──
  const magWhole=new THREE.Group(),magCut=new THREE.Group();mag.add(magWhole,magCut);
  const bar=(g,x0,len,w=.9)=>{const s=ink(new THREE.BoxGeometry(len/2,w,w),{mat:blue});s.position.set(x0-len/4,Y0,0);const n=ink(new THREE.BoxGeometry(len/2,w,w),{mat:red});n.position.set(x0+len/4,Y0,0);g.add(s,n);
    for(const [t,x] of[['S',x0-len/4],['N',x0+len/4]]){const l=label(t,{size:.42,color:'#ffffff',bg:'rgba(0,0,0,0)'});l.position.set(x,Y0,w/2+.05);g.add(l)}};
  bar(magWhole,MX,4);const magMini=new THREE.Group();mag.add(magMini);bar(magMini,MX,.8,.3);bar(magCut,MX-1.5,2);bar(magCut,MX+1.5,2);
  // ── solenoid ──
  {const pts=[],T=16,n=T*40;for(let i=0;i<=n;i++){const t=i/n,a=2*Math.PI*T*t;pts.push(V(SX-HL+2*HL*t,Y0+RA*Math.cos(a),RA*Math.sin(a)))}
    sol.add(ink(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,.04,6,false),{mat:cu,edges:false}));
    const cc=coneMarkers(COL.acc2,8,{r:.07,h:.2}),cl=[];for(const t0 of[.12,.3,.5,.7,.88]){const a=2*Math.PI*16*t0;const p=V(SX-HL+2*HL*t0,Y0+RA*1.12*Math.cos(a),RA*1.12*Math.sin(a)),q=V(p.x+.001,Y0+RA*1.12*Math.cos(a+.05),RA*1.12*Math.sin(a+.05));cl.push([[p,q],1])}cc.place(cl,.0001);sol.add(cc);
    for(const [t,x] of[['S',SX-HL-.45],['N',SX+HL+.45]]){const l=label(t,{size:.34,color:t==='N'?'#c8433a':'#2b7de9'});l.position.set(x,Y0+.8,0);sol.add(l)}
    for(const x of[SX-HL-.2,SX+HL+.2]){const lead=ink(new THREE.CylinderGeometry(.03,.03,Y0-.45,6),{mat:cu,edges:false});lead.position.set(x,(Y0-.45)/2,0);sol.add(lead)}}
  for(const [g,x] of[[mag,MX],[sol,SX]]){const st=ink(new THREE.BoxGeometry(.6,Y0-.45,.6),{mat:grey});st.position.set(x,(Y0-.45)/2,-.9);g.add(st)}
  const tagM=label('Bar magnet',{size:.3,color:'#5b544a'}),tagS=label('Solenoid',{size:.3,color:'#5b544a'});tagM.position.set(MX,.35,1.6);tagS.position.set(SX,.35,1.6);mag.add(tagM);sol.add(tagS);
  // ── Gauss sphere ──
  const gG=new THREE.Group();mag.add(gG);const gm=fill(0xffc24d,.2);gm.transparent=true;gm.opacity=.16;gm.depthWrite=false;
  const sph=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),gm);gG.add(sph);const ring=line(0xb8860b,{});gG.add(ring);
  const gL=label('',{size:.3});mag.add(gL);
  // ── probe ──
  const pG=new THREE.Group();mag.add(pG);const dot=c=>new THREE.Mesh(new THREE.SphereGeometry(.12,14,10),fill(c,.5));
  const dA=dot(0xffc24d),dE=dot(0xffc24d);pG.add(dA,dE);const aA=arrow(COL.red,{radius:.045,head:.26,text:'B axis'}),aE=arrow(COL.red,{radius:.045,head:.26,text:'B equator'});pG.add(aA,aA.label,aE,aE.label);
  const rA=line(0x6b6459,{dashed:true,opacity:.6}),rE=line(0x6b6459,{dashed:true,opacity:.6});pG.add(rA,rE);
  const pNote=label('A short magnet; distances to scale (1 unit = 8 cm)',{size:.2,color:'#5b544a'});pNote.position.set(MX,.8,4.6);pG.add(pNote);
  // ── moment arrow ──
  const mA=arrow(COL.acc,{radius:.06,head:.32,text:'m'});sol.add(mA,mA.label);const mL=label('',{size:.3});mL.position.set(SX,Y0+1.6,0);sol.add(mL);
  const f=M.fmt;let dirty=true,tT=1,shownCut=null;
  function fieldLines(){if(shownCut!==P.cut){shownCut=P.cut;const k=P.cut?'cut':'whole';cache[k]=cache[k]||linesFor(P.cut?[{x0:MX-1.5,len:2},{x0:MX+1.5,len:2}]:[{x0:MX,len:4}],MX);setLines('mag',cache[k])}
    if(!cache.sol){cache.sol=linesFor([{x0:SX,len:4}],SX);setLines('sol',cache.sol)}const pv=P.view==='probe';magWhole.visible=!P.cut&&!pv;magCut.visible=P.cut&&!pv;magMini.visible=pv}
  function gauss(){const c=V(MX+P.gx,Y0,0),R=P.gr;sph.position.copy(c);sph.scale.setScalar(R);const pts=[];for(let i=0;i<=64;i++){const t=2*Math.PI*i/64;pts.push(V(c.x+R*Math.cos(t),c.y+R*Math.sin(t),0))}ring.setPts(pts);
    let out=0,inn=0;for(const pl of drawn.mag)for(let i=1;i<pl.length;i++){const a=pl[i-1].distanceTo(c)-R,b=pl[i].distanceTo(c)-R;if(a<0&&b>=0)out++;else if(a>=0&&b<0)inn++}
    lab.state.gauss={out,inn};gL.position.set(c.x,c.y+R+.45,0)}
  function layout(){fieldLines();const v=P.view;gG.visible=gL.visible=v==='gauss';pG.visible=v==='probe';mA.visible=mL.visible=v==='moment';if(mA.label)mA.label.visible=v==='moment';
    linesG.mag.visible=cones.mag.visible=v!=='probe';if(v==='gauss')gauss();
    if(v==='probe'){const r=P.r/U,c=V(MX,Y0,0),Ba=M.Baxial(P.m,P.r),Be=M.Bequat(P.m,P.r),ref=M.Baxial(P.m,Math.max(P.r,10)),La=Math.max(.25,Math.min(2.6,1.6*Ba/ref));
      dA.position.set(MX+r,Y0,0);dE.position.set(MX,Y0,r);aA.set(dA.position,V(La,0,0));aE.set(dE.position,V(-La/2,0,0));rA.setPts([c,dA.position.clone()]);rE.setPts([c,dE.position.clone()])}
    if(v==='moment'){const m=M.moment(P.N,P.I,P.A);mA.set(V(SX-HL*.6,Y0,0),V(Math.max(.05,Math.min(4.2,2.2*m/.6)),0,0))}
    dirty=true}
  function texts(){if(P.view==='gauss'){const s=lab.state.gauss;gL.setText(`out ${s.out} · in ${s.inn} · net ${s.out-s.inn}`)}
    if(P.view==='moment')mL.setText(`m = NIA = ${f(M.moment(P.N,P.I,P.A))} A m²`);
    if(P.view==='probe'){aA.label?.setText?.(`B = ${f(M.Baxial(P.m,P.r)*1e4)} G`);aE.label?.setText?.(`B = ${f(M.Bequat(P.m,P.r)*1e4)} G`)}dirty=false}
  layout();texts();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{magnet:shot([MX+2.5,Y0+2.6,10.5],[MX,Y0-.4,0],50,[MX+3.5,Y0+4,16]),solenoid:shot([SX+2.5,Y0+2.6,10.5],[SX,Y0-.4,0],50,[SX+3.5,Y0+4,16]),
      both:shot([0,Y0+4,16.5],[0,Y0-.6,0],52,[0,Y0+6,27]),probe:shot([MX+3.5,Y0+5.5,11],[MX+1.6,Y0-1,1.6],52,[MX+4,Y0+8,17])},
    onStep(){layout();texts()},
    onParam(){layout()},
    action(id){if(id==='cut'){P.cut=!P.cut;layout()}lab.ui?.sync?.()},
    update(dt){tT+=dt;if(dirty&&tT>.12){tT=0;texts()}}}}

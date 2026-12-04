// World. Left: the hydrogen atom with the first six Bohr orbits, radii in true ratio (r ∝ n²); the electron goes round level n,
// faster on inner orbits (ω ∝ 1/n³). Optional: the de Broglie wave on the orbit, n wavelengths round. Right: the energy-level
// diagram (E = −13.6/n² eV, true scale), with the chosen jump n_i ↔ n_f as an arrow, and a log strip of wavelengths 90–2000 nm
// showing every line that ends on n_f, the chosen one bold.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const AX=-3.8,AY=3.9,SR=3.3/36,NMAX=6;
  const nuc=ink(new THREE.SphereGeometry(.09,16,12),{mat:fill(COL.red,.6),shadow:false});nuc.position.set(AX,AY,0);root.add(nuc);
  const circ=(R,n=96)=>{const p=[];for(let k=0;k<=n;k++){const a=k/n*2*Math.PI;p.push(V(AX+R*Math.cos(a),AY+R*Math.sin(a)))}return p};
  const orb=[];for(let n=1;n<=NMAX;n++){const l=line(0x8a8170,{opacity:.45});l.setPts(circ(SR*n*n));root.add(l);orb.push(l);if(n>=3){const t=label('n = '+n,{size:.15,color:'#8a8170'});t.position.set(AX+SR*n*n*.72,AY+SR*n*n*.72,0);root.add(t)}}
  const el=ink(new THREE.SphereGeometry(.1,16,12),{mat:fill(COL.blue,.6),shadow:false});root.add(el);
  const dw=line(COL.blue,{opacity:.85});root.add(dw);
  const aT=label('',{size:.2,color:'#2b7de9'});aT.position.set(AX,AY-3.75,0);root.add(aT);
  const ph=line(0xffffff);root.add(ph);const phL=label('',{size:.2});root.add(phL);
  // energy levels
  const EX=2.6,EW=4.4,ey=E=>1.1+(E+13.6)/13.6*5.6;
  const lv=[],lt=[];for(let n=1;n<=NMAX;n++){const l=line(0x2f2b26,{opacity:.7});l.setPts([V(EX,ey(M.E(n))),V(EX+EW,ey(M.E(n)))]);root.add(l);lv.push(l);
    const t=label(`n = ${n}   ${M.fmt(M.E(n))} eV`,{size:n<4?.16:.12,color:'#5b544a'});t.position.set(EX+EW+1.05,ey(M.E(n)),0);root.add(t);lt.push(t)}
  const inf=line(0x2f2b26,{dashed:true,opacity:.5});inf.setPts([V(EX,ey(0)),V(EX+EW,ey(0))]);root.add(inf);const iT=label('n = ∞   0 eV',{size:.13,color:'#8a8170'});iT.position.set(EX+EW+1,ey(0)+.12,0);root.add(iT);
  const eT=label('energy levels (to scale)',{size:.18,color:'#5b544a'});eT.position.set(EX+EW/2,ey(0)+.5,0);root.add(eT);
  const cur=line(COL.blue);root.add(cur);const jump=line(COL.ok);root.add(jump);const head=line(COL.ok);root.add(head);const jL=label('',{size:.18,color:'#2e9b5b'});root.add(jL);
  // spectrum strip
  const SX=EX-.2,SW=EW+2.2,SY=.25,L0=90,L1=2000,sx=l=>SX+SW*Math.log(l/L0)/Math.log(L1/L0);
  const sb=line(0x2f2b26);sb.setPts([V(SX,SY),V(SX+SW,SY)]);root.add(sb);
  for(let l=380;l<750;l+=10){const s=line(0x000000);const c=M.rgb(l+5);s.material.color.setRGB(...c);s.setPts([V(sx(l),SY+.03),V(sx(l+10),SY+.03)]);s.material.linewidth=3;root.add(s)}
  for(const l of[100,200,500,1000,2000]){const t=label(l+' nm',{size:.12,color:'#8a8170'});t.position.set(sx(l),SY-.25,0);root.add(t)}
  const sl=[];for(let k=0;k<NMAX;k++){const s=line(0x8a8170);root.add(s);sl.push(s)}const sel=line(COL.ok);root.add(sel);const sT=label('',{size:.15,color:'#5b544a'});sT.position.set(SX+SW/2,SY+.85,0);root.add(sT);
  let ang=0,anim=null;
  function radius(){if(!anim)return SR*P.n*P.n;const u=Math.min(1,anim.t/anim.T),s=u*u*(3-2*u);return SR*(anim.a*anim.a+(anim.b*anim.b-anim.a*anim.a)*s)}
  function place(){const a=Math.max(P.ni,P.nf),b=Math.min(P.ni,P.nf),same=a===b;
    orb.forEach((l,i)=>{l.material.color.setHex(i+1===P.n?COL.blue:0x8a8170);l.material.opacity=i+1===P.n?.9:.4});
    aT.setText(`n = ${P.n}: r = ${M.fmt(M.r(P.n))} Å, E = ${M.fmt(M.E(P.n))} eV`);
    cur.setPts([V(EX,ey(M.E(P.n))+.03),V(EX+EW,ey(M.E(P.n))+.03)]);
    jump.visible=head.visible=jL.visible=!same;
    if(!same){const x=EX+EW*.35,y1=ey(M.E(a)),y2=ey(M.E(b)),down=P.ni>P.nf;jump.setPts([V(x,y1),V(x,y2)]);
      const ty=down?y2:y1,dy=down?.18:-.18;head.setPts([V(x-.1,ty+dy),V(x,ty),V(x+.1,ty+dy)]);
      const l=M.lam(a,b),c=M.rgb(l);jump.material.color.setRGB(...c.map(v=>v*.85));head.material.color.copy(jump.material.color);
      jL.setText(`${down?'emits':'absorbs'} ${M.fmt(M.dE(a,b))} eV, ${M.fmt(l)} nm`);jL.position.set(x+1.35,(y1+y2)/2,0)}
    for(let k=0;k<NMAX;k++){const up=b+1+k;const s=sl[k];s.visible=up<=NMAX+b&&!same;if(s.visible){const l=M.lam(up,b),x=sx(Math.min(L1,Math.max(L0,l)));s.visible=l>=L0&&l<=L1;s.setPts([V(x,SY),V(x,SY+.4)]);s.material.color.setRGB(...M.rgb(l))}}
    sel.visible=!same;if(!same){const x=sx(Math.min(L1,Math.max(L0,M.lam(a,b))));sel.setPts([V(x,SY),V(x,SY+.65)])}
    sT.setText(same?'':`lines ending on n = ${b}${M.SERIES[b]?' ('+M.SERIES[b]+' series)':''}`);
    draw();lab.state={}}
  function draw(){const R=radius();el.position.set(AX+R*Math.cos(ang),AY+R*Math.sin(ang),0);
    dw.visible=!!P.deb&&!anim;if(dw.visible){const n=P.n,A=Math.min(.12,.05+.02*n),pts=[];for(let k=0;k<=240;k++){const a=k/240*2*Math.PI,rr=SR*n*n+A*Math.sin(n*a-ang*n);pts.push(V(AX+rr*Math.cos(a),AY+rr*Math.sin(a)))}dw.setPts(pts)}
    ph.visible=phL.visible=!!anim;if(anim){const u=Math.min(1,anim.t/anim.T),l=anim.l,c=M.rgb(l);ph.material.color.setRGB(...c);
      const dir=V(Math.cos(anim.dir),Math.sin(anim.dir)),s0=anim.emit?.3+u*3.4:3.7-u*3.4,len=1.1,pts=[];const nrm=V(-dir.y,dir.x);
      for(let k=0;k<=60;k++){const s=s0+len*k/60;const w=.12*Math.sin(2*Math.PI*k/60*Math.max(2,Math.min(12,6000/l)));pts.push(V(AX+dir.x*s+nrm.x*w,AY+dir.y*s+nrm.y*w))}ph.setPts(pts);
      phL.setText(`photon ${M.fmt(l)} nm`);phL.position.set(AX+dir.x*(s0+len+.6),AY+dir.y*(s0+len+.6)+.2,0)}}
  function start(emit){const a=Math.max(P.ni,P.nf),b=Math.min(P.ni,P.nf);if(a===b)return;P.ni=emit?a:b;P.nf=emit?b:a;
    anim={a:emit?a:b,b:emit?b:a,t:0,T:2.4,emit,l:M.lam(a,b),dir:Math.PI/4};P.n=anim.a;lab.setPlaying(true);place()}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3.8,12.5],[0,3.6,0],46,[0,4,21]),atom:shot([-3.8,3.9,7.5],[-3.8,3.9,0],46,[-3.8,4.1,12.5]),levels:shot([5,3.6,8],[5,3.4,0],46,[5,3.8,13])},
    onStep(){anim=null;lab.setPlaying(false);place()},
    onParam(){if(!anim)place()},
    action(id){if(id==='emit')start(true);else if(id==='absorb')start(false);else if(id==='deb'){P.deb=P.deb?0:1;place()}lab.ui?.sync?.()},
    play(){start(P.ni>P.nf)},
    onTheme(){},
    update(dt){const s=Math.min(dt,.05);ang+=s*6/Math.max(1,(anim?radius()/SR:P.n*P.n))**1.5;
      if(anim){anim.t+=s;if(anim.t>=anim.T){P.n=anim.b;anim=null;lab.setPlaying(false);place();lab.ui?.sync?.()}}draw()}}}

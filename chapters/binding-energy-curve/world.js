// World. Left: the chosen nucleus as a ball of protons (red) and neutrons (grey), its size ∝ A^(1/3); "Pull apart" flies the
// nucleons out to show that energy E_b must be supplied. Right: binding energy per nucleon against mass number A (true scale),
// every nucleus in the table a dot, the chosen one marked. Optional arrows: splitting A = 240 into two of 120 (fission) and
// joining two ²H into ⁴He (fusion), both moving up the curve.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const NX=-4.6,NY=4.2,S=.13,AMAX=238;
  const g=new THREE.SphereGeometry(S,14,10),mP=fill(COL.red,.35),mN=fill(0x9a9286,.2),balls=[],home=[];
  for(let i=0;i<AMAX;i++){const m=new THREE.Mesh(g,mN);root.add(m);balls.push(m);home.push(V())}
  const nT=label('',{size:.24,color:'#1d1b18'});nT.position.set(NX,NY-2.15,0);root.add(nT);
  const kT=label('● proton   ● neutron',{size:.15,color:'#8a8170'});kT.position.set(NX,NY-2.55,0);root.add(kT);
  const pT=label('',{size:.18,color:'#e0662a'});pT.position.set(NX,NY+2.35,0);root.add(pT);
  // graph
  const GX=-1.2,GY=1,GW=9.6,GH=6,AM=250,BM=9.5,gx=A=>GX+GW*A/AM,gy=b=>GY+GH*b/BM;
  const ax=line(0x2f2b26);ax.setPts([V(GX,GY+GH),V(GX,GY),V(GX+GW,GY)]);root.add(ax);
  for(let b=0;b<=9;b+=1){const t=line(0x8a8170,{opacity:b%2?0:.18});t.setPts([V(GX,gy(b)),V(GX+GW,gy(b))]);root.add(t);if(b%2===0||b===9){const l=label(String(b),{size:.14,color:'#8a8170'});l.position.set(GX-.25,gy(b),0);root.add(l)}}
  for(let A=0;A<=250;A+=50){const l=label(String(A),{size:.14,color:'#8a8170'});l.position.set(gx(A),GY-.25,0);root.add(l)}
  const xT=label('mass number A',{size:.16,color:'#5b544a'});xT.position.set(GX+GW/2,GY-.6,0);root.add(xT);
  const yT=label('binding energy per nucleon (MeV)',{size:.16,color:'#5b544a'});yT.position.set(GX+2.2,GY+GH+.35,0);root.add(yT);
  const srt=[...M.NUC].sort((a,b)=>a.A-b.A),curve=line(COL.acc,{opacity:.55});curve.setPts(srt.filter(n=>!['H-3','He-3','Li-6','N-14'].includes(n.id)).map(n=>V(gx(n.A),gy(n.b))));root.add(curve);
  const dg=new THREE.SphereGeometry(.06,10,8),dm=fill(COL.acc,.4);
  for(const n of M.NUC){const d=new THREE.Mesh(dg,dm);d.position.set(gx(n.A),gy(n.b),0);root.add(d);
    if(['H-2','He-4','C-12','O-16','Fe-56','U-238','Pb-208','Sn-120'].includes(n.id)){const l=label(n.s,{size:.14,color:'#5b544a'});l.position.set(gx(n.A)+(n.A<10?.28:0),gy(n.b)+(n.A<10?0:.27),0);root.add(l)}}
  const mk=ink(new THREE.SphereGeometry(.12,16,12),{mat:fill(COL.acc2,.6),shadow:false});root.add(mk);const mT=label('',{size:.18,color:'#e0662a'});root.add(mT);
  const vl=line(COL.acc2,{dashed:true,opacity:.6});root.add(vl);
  const fis=line(COL.ok,{dashed:true}),fisH=line(COL.ok),fisT=label('',{size:.16,color:'#2e9b5b'});root.add(fis,fisH,fisT);
  const fus=line(COL.blue,{dashed:true}),fusH=line(COL.blue),fusT=label('',{size:.16,color:'#2b7de9'});root.add(fus,fusH,fusT);
  const headAt=(l,a,b)=>{const d=b.clone().sub(a).normalize(),n=V(-d.y,d.x),h=.22;l.setPts([b.clone().add(d.clone().multiplyScalar(-h)).add(n.clone().multiplyScalar(h*.6)),b,b.clone().add(d.clone().multiplyScalar(-h)).add(n.clone().multiplyScalar(-h*.6))])};
  let t=0,run=false,ang=0;
  function layout(n){const Rc=1.12*S*Math.cbrt(n.A),ga=Math.PI*(3-Math.sqrt(5));
    for(let i=0;i<AMAX;i++){const b=balls[i];b.visible=i<n.A;if(!b.visible)continue;
      const r=n.A===1?0:Rc*Math.cbrt((i+.5)/n.A),y=1-2*(i+.5)/n.A,rr=Math.sqrt(1-y*y),a=i*ga;
      home[i].set(r*rr*Math.cos(a),r*y,r*rr*Math.sin(a));b.material=Math.floor((i+1)*n.Z/n.A)>Math.floor(i*n.Z/n.A)?mP:mN}}
  function place(){const n=M.nuc(P);layout(n);
    nT.setText(`${n.s}: ${n.Z} p + ${n.N} n, R = ${M.fmt(M.radius(n.A))} fm`);
    mk.position.set(gx(n.A),gy(n.b),0);mT.setText(`${n.s}  ${n.b.toFixed(2)} MeV`);mT.position.set(gx(n.A)+(n.A>200?-1:1),gy(n.b)+(n.A>200?.45:-.4),0);
    vl.setPts([V(gx(n.A),GY),V(gx(n.A),gy(n.b))]);
    fis.visible=fisH.visible=fisT.visible=!!P.split;const a=V(gx(240),gy(7.6)),b=V(gx(120),gy(8.5));fis.setPts([a,b]);headAt(fisH,a,b);
    fisT.setText(`split A = 240 → 2 × 120: +0.9 MeV per nucleon, ${M.fmt(M.splitGain())} MeV`);fisT.position.set(gx(180),gy(8.5)+.75,0);
    fus.visible=fusH.visible=fusT.visible=!!P.join;const c=V(gx(2),gy(1.112)),d=V(gx(4),gy(7.074));fus.setPts([c,d]);headAt(fusH,c,d);
    fusT.setText(`²H + ²H → ⁴He: ${M.fmt(M.joinGain())} MeV`);fusT.position.set(gx(40),gy(4),0);
    pT.setText(P.pull?`needs ${M.fmt(M.BE(n))} MeV to pull apart`:'');
    lab.state={};move()}
  function move(){const s=P.pull?Math.min(1,t):0,k=1+3.2*s*s,c=Math.cos(ang),sn=Math.sin(ang);
    balls.forEach((b,i)=>{if(!b.visible)return;const h=home[i];b.position.set(NX+(h.x*c+h.z*sn)*k,NY+h.y*k,(-h.x*sn+h.z*c)*k)})}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([1.2,4,14],[1.2,3.8,0],46,[1.2,4.2,24]),nucleus:shot([-4.6,4.2,6.5],[-4.6,4.1,0],46,[-4.6,4.3,10.5]),graph:shot([3.6,4,9.5],[3.6,3.9,0],46,[3.6,4.2,16])},
    onStep(){run=false;t=0;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='pull'){P.pull=P.pull?0:1;t=0;run=!!P.pull;lab.setPlaying(run)}else if(id==='split')P.split=P.split?0:1;else if(id==='join')P.join=P.join?0:1;place();lab.ui?.sync?.()},
    play(){P.pull=1;t=0;run=true;lab.setPlaying(true);place()},
    onTheme(){},
    update(dt){const s=Math.min(dt,.05);if(run&&lab.playing){t+=s*.6;if(t>=1){run=false;lab.setPlaying(false)}}
      ang+=s*.4;move()}}}

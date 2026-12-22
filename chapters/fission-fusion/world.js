// World. Fission mode, left: a neutron hits a ²³⁵U nucleus, which splits into ¹⁴⁴Ba and ⁸⁹Kr (sizes ∝ A^(1/3)) and frees 3 neutrons;
// right: fissions in each generation of a chain reaction, k^g, on a log scale (generations 0 to 20).
// Fusion mode, left: two nuclei meet head-on with the chosen energy; if it reaches the Coulomb barrier they touch and fuse, else they
// turn back at the closest-approach distance (scaled). Right: the repulsive energy U = 1.44 Z1Z2/r MeV against r, with the barrier at
// touching and the collision energy as a line.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const fis=new THREE.Group(),fus=new THREE.Group();root.add(fis,fus);const Ly={main:root};
  const EX=-4.2,EY=4.2,sz=A=>.16*Math.cbrt(A);
  const ball=(r,c,g=.3)=>{const m=ink(new THREE.SphereGeometry(r,22,16),{mat:fill(c,g),shadow:false});return m};
  // fission event
  const U=ball(sz(235),0x7d9c3a),Ba=ball(sz(144),0x5f8fd0),Kr=ball(sz(89),0xc98a3a),nIn=ball(.09,0x8a8170,.2),nOut=[0,1,2].map(()=>ball(.09,0x8a8170,.2));
  fis.add(U,Ba,Kr,nIn,...nOut);
  const uL=label('²³⁵U',{size:.2}),bL=label('¹⁴⁴Ba',{size:.18,color:'#2b5fa8'}),kL=label('⁸⁹Kr',{size:.18,color:'#9a5c12'}),nL=label('n',{size:.16,color:'#5b544a'}),fL=label('',{size:.22,color:'#e0662a'});fis.add(uL,bL,kL,nL,fL);
  const eqF=label('²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + 3n + about 200 MeV',{size:.19,color:'#1d1b18'});eqF.position.set(EX,EY-2.6,0);fis.add(eqF);
  // chain graph
  const GX=1.4,GY=1.2,GW=7.6,GH=5.8,G=20,L0=-3,L1=10,gx=g=>GX+GW*(g+.5)/(G+1),gy=v=>GY+GH*(Math.max(L0,Math.min(L1,Math.log10(v)))-L0)/(L1-L0);
  const ax=line(0x2f2b26);ax.setPts([V(GX,GY+GH),V(GX,GY),V(GX+GW,GY)]);fis.add(ax);
  const supE=e=>'10'+(e<0?'⁻':'')+[...String(Math.abs(e))].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  for(const e of[-3,0,3,6,9]){const l=label(supE(e),{size:.13,color:'#8a8170'});l.position.set(GX-.4,GY+GH*(e-L0)/(L1-L0),0);fis.add(l)}
  const one=line(0x2f2b26,{dashed:true,opacity:.4});one.setPts([V(GX,gy(1)),V(GX+GW,gy(1))]);fis.add(one);const oneL=label('1 fission',{size:.13,color:'#8a8170'});oneL.position.set(GX+GW+.55,gy(1),0);fis.add(oneL);
  for(const g of[0,5,10,15,20]){const l=label(String(g),{size:.13,color:'#8a8170'});l.position.set(gx(g),GY-.22,0);fis.add(l)}
  const gT=label('fissions in each generation (log scale)',{size:.16,color:'#5b544a'});gT.position.set(GX+GW/2,GY+GH+.35,0);fis.add(gT);
  const xT=label('generation',{size:.15,color:'#5b544a'});xT.position.set(GX+GW/2,GY-.55,0);fis.add(xT);
  const bars=[];for(let g=0;g<=G;g++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x7d9c3a,transparent:true,opacity:.55}));fis.add(m);bars.push(m)}
  const cT=label('',{size:.18,color:'#e0662a'});fis.add(cT);
  // fusion event
  const A1=ball(.2,COL.blue),A2=ball(.24,COL.red),He=ball(.26,0xd9a400),nF=ball(.09,0x8a8170,.2);fus.add(A1,A2,He,nF);
  const a1L=label('',{size:.18,color:'#2b5fa8'}),a2L=label('',{size:.18,color:'#a8322a'}),pL=label('',{size:.22,color:'#e0662a'});fus.add(a1L,a2L,pL);
  const eqU=label('',{size:.19,color:'#1d1b18'});eqU.position.set(EX,EY-2.6,0);fus.add(eqU);
  const sc=label('',{size:.14,color:'#8a8170'});sc.position.set(EX,EY+2.1,0);fus.add(sc);
  // barrier graph: r 0..12 fm, U 0..1 MeV
  const RM=12,UM=1,hx=r=>GX+GW*r/RM,hy=u=>GY+GH*Math.max(0,Math.min(1.05,u/UM));
  const bx=line(0x2f2b26);bx.setPts([V(GX,GY+GH),V(GX,GY),V(GX+GW,GY)]);fus.add(bx);
  for(const r of[0,3,6,9,12]){const l=label(r+' fm',{size:.13,color:'#8a8170'});l.position.set(hx(r),GY-.22,0);fus.add(l)}
  for(const u of[0,.25,.5,.75,1]){const l=label(String(u),{size:.13,color:'#8a8170'});l.position.set(GX-.3,hy(u),0);fus.add(l)}
  const hT=label('repulsive energy U (MeV) against separation r',{size:.16,color:'#5b544a'});hT.position.set(GX+GW/2,GY+GH+.35,0);fus.add(hT);
  const curve=line(COL.acc);fus.add(curve);const well=line(COL.acc,{dashed:true,opacity:.6});fus.add(well);const kin=line(COL.acc2);fus.add(kin);const kinL=label('',{size:.15,color:'#e0662a'});fus.add(kinL);
  const barL=label('',{size:.15,color:'#7b4dff'});fus.add(barL);
  let t=0,run=false;
  function place(){const f=P.mode==='fis';fis.visible=f;fus.visible=!f;
    if(f){bars.forEach((m,g)=>{const v=M.gen(P.k,g),top=gy(v),h=Math.max(.02,top-GY);m.scale.set(GW/(G+1)*.8,h,1);m.position.set(gx(g),GY+h/2,-.01);m.material.color.setHex(g===P.g?0xe0662a:0x7d9c3a);m.material.opacity=g<=P.g?.75:.2});
      cT.setText(`k = ${M.fmt(P.k)}: generation ${P.g} has ${M.fmtN(M.gen(P.k,P.g))} fissions`);cT.position.set(GX+GW/2,GY+GH-.3,0)}
    else{const r=M.rx(P),d=M.contact(r),ub=M.barrier(r),pts=[];for(let k=0;k<=160;k++){const x=d+(RM-d)*k/160;pts.push(V(hx(x),hy(M.KE2*r.Z[0]*r.Z[1]/x)))}curve.setPts(pts);
      well.setPts([V(hx(d),hy(ub)),V(hx(d),GY)]);barL.setText(`barrier ${M.fmt(ub*1000)} keV at ${M.fmt(d)} fm`);barL.position.set(hx(d)+1.5,hy(ub)+.25,0);
      const E=P.E/1000,rt=M.fuses(P)?d:M.turn(r,P.E);kin.setPts([V(hx(Math.min(RM,rt)),hy(E)),V(GX+GW,hy(E))]);kinL.setText(`collision energy ${M.fmt(P.E)} keV`);kinL.position.set(GX+GW-1.3,hy(E)+.22,0);
      eqU.setText(`${r.eq} + ${M.fmt(M.Q(r))} MeV`);sc.setText(r.id==='sun'?'the Sun, overall · shown: the first step, two protons meeting':'');
      const names={H1:'¹H',H2:'²H',H3:'³H'};a1L.setText(names[r.in[0]]);a2L.setText(names[r.in[1]]);
      A1.scale.setScalar(Math.cbrt(r.A[0])/Math.cbrt(2));A2.scale.setScalar(Math.cbrt(r.A[1])/Math.cbrt(3))}
    lab.state={};move()}
  function move(){const u=run?t%1:(P.mode==='fis'?.15:.15);
    if(P.mode==='fis'){const hit=.4;
      U.visible=uL.visible=u<hit;nIn.visible=nL.visible=u<hit;Ba.visible=Kr.visible=bL.visible=kL.visible=u>=hit;nOut.forEach(n=>n.visible=u>=hit);fL.visible=u>=hit&&u<.9;
      U.position.set(EX,EY,0);uL.position.set(EX,EY+.75,0);nIn.position.set(EX-3+2.5*u/hit,EY,0);nL.position.set(nIn.position.x,EY+.3,0);
      const s=Math.max(0,u-hit)/(1-hit)*2.2;Ba.position.set(EX-.3-s*.8,EY+.3+s*.6,0);Kr.position.set(EX+.3+s,EY-.3-s*.7,0);bL.position.set(Ba.position.x,Ba.position.y+.55,0);kL.position.set(Kr.position.x,Kr.position.y-.5,0);
      [[1,.2],[-.4,-1],[.2,1]].forEach(([a,b],i)=>nOut[i].position.set(EX+a*s*1.3,EY+b*s*1.3,0));fL.setText('≈ 200 MeV');fL.position.set(EX+1.4,EY+1,0)}
    else{const r=M.rx(P),d=M.contact(r),ok=M.fuses(P),rt=ok?d:M.turn(r,P.E),S=.22,gapMin=Math.max(.45,rt*S),start=3.2;
      let gap;if(u<.5)gap=start-(start-gapMin)*(u/.5);else gap=ok?gapMin:gapMin+(start-gapMin)*((u-.5)/.5);
      const done=ok&&u>=.5;A1.visible=A2.visible=a1L.visible=a2L.visible=!done;He.visible=nF.visible=pL.visible=done;
      A1.position.set(EX-gap/2,EY,0);A2.position.set(EX+gap/2,EY,0);a1L.position.set(A1.position.x,EY+.5,0);a2L.position.set(A2.position.x,EY+.55,0);
      const s=Math.max(0,u-.5)*4;He.position.set(EX-s*.4,EY,0);nF.position.set(EX+.3+s*1.2,EY+.1,0);pL.setText(`fused: ${M.fmt(M.Q(r))} MeV`);pL.position.set(EX,EY+1.2,0)}}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([1.2,4,14],[1.2,3.8,0],46,[1.2,4.2,24]),event:shot([-4.2,4.2,7.5],[-4.2,4.1,0],46,[-4.2,4.3,12]),graph:shot([5.2,4,9],[5.2,3.9,0],46,[5.2,4.2,15])},
    onStep(){run=false;t=0;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;t=0;lab.setPlaying(run)}else if(id==='mode')P.mode=P.mode==='fis'?'fus':'fis';else if(id==='rx')P.rx=(P.rx+1)%M.RX.length;else if(id==='crit')P.k=1;place();lab.ui?.sync?.()},
    play(){run=!run;t=0;lab.setPlaying(run)},
    onTheme(){},
    update(dt){if(run&&lab.playing){t+=Math.min(dt,.05)*.35;move()}}}}

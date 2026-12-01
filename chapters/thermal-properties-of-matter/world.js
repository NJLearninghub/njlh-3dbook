// World: six scenes for heat. A rod growing against a magnified scale, a brass–iron strip curling, a beaker taking
// ice to steam beside its heating curve, a hot block dropped into a calorimeter, two bars conducting heat from steam to
// ice (temperatures settle, the profile kinks at the junction), and a cup cooling by Newton's law. Numbers from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const cyl=(r,h,color,glow=.1,o={})=>ink(new THREE.CylinderGeometry(r,r,h,24),{mat:fill(color,glow),...o});
const see=(color,op=.3)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false});
const glassCyl=(r,h,open=true)=>ink(new THREE.CylinderGeometry(r,r,h,28,1,open),{mat:see(0xbcd6e6,.12),shadow:false});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
const GREY='#7a705e',cl=x=>x<0?0:x>1?1:x,ease=u=>{u=cl(u);return u*u*(3-2*u)};
const tcol=(T,lo=0,hi=100,c=new THREE.Color())=>c.setHSL(.62*(1-cl((T-lo)/(hi-lo))),.78,.52);
const ORDER={mat:['iron','copper','brass','alu','lead'],cm:['alu','copper','iron','lead'],b1:['iron','brass','copper','alu','lead'],b2:['brass','iron','copper','alu','lead']};

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['rod','bimetal','heat','calor','conduct','cool'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const floor=(g,w=16,y=0,d=4)=>{const f=box(w,.06,d,0xe2dccd,0,{shadow:false});f.position.y=y;g.add(f)};
  const note=(g,x,y,size=.46,color='#7b4dff')=>{const l=label('',{size,color});l.position.set(x,y,.3);g.add(l);return l};
  const txt=(g,t,x,y,size=.32,color=GREY)=>{const l=label(t,{size,color});l.position.set(x,y,.3);g.add(l);return l};
  // a thermometer: glass tube with a red column and a scale every `step` degrees
  function thermo(g,x,y0,h,lo,hi,step=20){const tube=glassCyl(.12,h+.3,false);tube.position.set(x,y0+h/2,0);const bulb=ink(new THREE.SphereGeometry(.2,16,12),{mat:fill(COL.red,.3)});bulb.position.set(x,y0-.15,0);
    const col=cyl(.07,1,COL.red,.3,{shadow:false,thr:60});g.add(tube,bulb,col);for(let T=lo;T<=hi;T+=step){const y=y0+(T-lo)/(hi-lo)*h,t=line(COL.ink);t.setPts([V(x+.13,y,.1),V(x+.3,y,.1)]);g.add(t);txt(g,`${T}°`,x+.68,y,.26)}
    const gh=line(COL.ink,{dashed:true}),ghL=label('',{size:.3,color:GREY});gh.visible=ghL.visible=false;g.add(gh,ghL);
    return{set(T){const hh=Math.max((cl((T-lo)/(hi-lo)))*h,.02);col.scale.y=hh+.15;col.position.set(x,y0-.15+(hh+.15)/2,0)},
      ghost(T){const y=y0+(T-lo)/(hi-lo)*h;gh.setPts([V(x-.45,y,.3),V(x+.45,y,.3)]);ghL.setText(`your guess ${T} °C`);ghL.position.set(x-1.6,y+.25,.4);gh.visible=ghL.visible=true},
      clear(){gh.visible=ghL.visible=false},obj:tube}}

  // =============== 1. rod: 2 units per metre; its growth drawn ×100 ===============
  const RS=2,RMAG=100,RX=-3.6,RY=1.6;floor(L.rod,16);
  {const wall=box(.4,2.6,1.4,0x8a8070);wall.position.set(RX-.2,1.3,0);L.rod.add(wall)}
  const rodM=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,1,20),new THREE.MeshToonMaterial({color:0x888888}));rodM.rotation.z=-Math.PI/2;const rodE=line(COL.ink);L.rod.add(rodM,rodE);
  const heater=box(1,.18,.7,0xc8433a,.2,{shadow:false});L.rod.add(heater);
  const rScale=new THREE.Group();L.rod.add(rScale);const rTicks=[];for(let i=0;i<=16;i++){const t=line(COL.ink),tl=label('',{size:.26,color:GREY});rScale.add(t,tl);rTicks.push({t,tl})}
  const rBase=line(COL.ink);rScale.add(rBase);const rPtr=line(COL.red);L.rod.add(rPtr);
  txt(L.rod,`growth drawn ${RMAG}× larger`,1,-.45,.3);const rodL=label('',{size:.38,color:'#7b4dff'});L.rod.add(rodL);const rodT=label('',{size:.4,color:'#c8433a'});L.rod.add(rodT);
  const rGh=line(COL.ink,{dashed:true}),rGhL=label('',{size:.3,color:GREY});rGh.visible=rGhL.visible=false;L.rod.add(rGh,rGhL);
  const rNote=note(L.rod,1,3.9);

  // =============== 2. bimetal strip: 10 cm drawn 60 units per metre; bend drawn ×5 ===============
  const SBU=60,BMAG=5,SX=-3,SY=3,HV=.13,SD=.7;floor(L.bimetal,14);
  {const cl_=box(.6,1.2,1.2,0x5f6b73);cl_.position.set(SX-.3,SY,0);L.bimetal.add(cl_)}
  const layer=(color)=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshToonMaterial({color})),o=line(COL.ink);L.bimetal.add(m,o);return{m,o}};
  const brassL=layer(M.MAT.brass.color),ironL=layer(M.MAT.iron.color);
  const straight=line(COL.ink,{dashed:true});straight.setPts([V(SX,SY,.4),V(SX+M.STRIP_L*SBU,SY,.4)]);L.bimetal.add(straight);
  const bHeat=box(5.6,.15,.8,0xc8433a,.2,{shadow:false});bHeat.position.set(SX+3.1,.9,0);L.bimetal.add(bHeat);
  const lb=label('brass',{size:.34,color:'#b07d1a'}),li=label('iron',{size:.34,color:'#5a6070'});L.bimetal.add(lb,li);
  const tipL=label('',{size:.36,color:'#7b4dff'});L.bimetal.add(tipL);txt(L.bimetal,`bend drawn ${BMAG}× larger`,0,.3,.3);const bNote=note(L.bimetal,0,5.3);
  function bandGeo(kv,o0,o1,Lv,N=48){const pt=(s,o)=>{if(Math.abs(kv)<1e-6)return[s,o];const ph=s*kv;return[Math.sin(ph)/kv+o*Math.sin(ph),-(1-Math.cos(ph))/kv+o*Math.cos(ph)]};
    const sh=new THREE.Shape(),out=[];for(let i=0;i<=N;i++){const[x,y]=pt(i/N*Lv,o1);i?sh.lineTo(x,y):sh.moveTo(x,y);out.push(V(x,y,SD/2+.01))}for(let i=N;i>=0;i--){const[x,y]=pt(i/N*Lv,o0);sh.lineTo(x,y);out.push(V(x,y,SD/2+.01))}out.push(out[0].clone());
    const g=new THREE.ExtrudeGeometry(sh,{depth:SD,bevelEnabled:false});g.translate(0,0,-SD/2);return{g,out,tip:pt(Lv,0)}}
  function bend(dTnow){const b=M.bimetal({...P,dT:dTnow}),kv=b.k*BMAG/SBU,Lv=M.STRIP_L*SBU;
    for(const[Ly,o0,o1]of[[brassL,0,HV],[ironL,-HV,0]]){const r=bandGeo(kv,o0,o1,Lv);Ly.m.geometry.dispose();Ly.m.geometry=r.g;Ly.m.position.set(SX,SY,0);Ly.o.setPts(r.out.map(v=>v.add(V(SX,SY,0))))}
    const tp=bandGeo(kv,0,0,Lv).tip;lb.position.set(SX+1,SY+.45,.5);li.position.set(SX+1,SY-.45,.5);
    tipL.setText(`tip moves ${f2(Math.abs(b.tip*1e3))} mm`);tipL.position.set(SX+tp[0]+.2,SY+tp[1]+(b.k>0?-.6:.6),.5);return b}

  // =============== 3. ice to steam: beaker, thermometer (−20 to 120 °C) ===============
  const HB=1.3,HBY=.55,HBH=3;floor(L.heat,12);
  {const plate=box(3.2,.5,2.4,0x3d4448);plate.position.y=.25;L.heat.add(plate)}const hot=box(2.8,.06,2,COL.red,.6,{shadow:false});hot.position.y=.53;L.heat.add(hot);
  const beaker=glassCyl(HB,HBH,false);beaker.position.y=HBY+HBH/2;L.heat.add(beaker);
  const hWater=new THREE.Mesh(new THREE.CylinderGeometry(HB-.06,HB-.06,1,32),see(0x5aa6e0,.45));L.heat.add(hWater);
  const ICE=[];for(let i=0;i<9;i++){const c=box(.55,.55,.55,0xd8eef8,.15,{shadow:false});c.userData.home=V(-.7+(i%3)*.7+(i>5?.15:0),HBY+.35+Math.floor(i/3)*.5,-.4+((i*7)%3)*.4);c.rotation.set(i*.3,i*.7,i*.2);L.heat.add(c);ICE.push(c)}
  const BUB=[],STEAM=[];for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),see(0xffffff,.7));b.userData.ph=i/14;L.heat.add(b);BUB.push(b)}
  for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),see(0xffffff,.35));s.userData.ph=i/8;L.heat.add(s);STEAM.push(s)}
  const thH=thermo(L.heat,2.3,.9,3.6,-20,120,20);const stageL=note(L.heat,0,5.4,.42);const speedL=txt(L.heat,'',0,-.45,.3);

  // =============== 4. calorimeter ===============
  floor(L.calor,12);
  const can=ink(new THREE.CylinderGeometry(1.2,1.2,2.4,32,1,true),{mat:new THREE.MeshToonMaterial({color:M.MAT.copper.color,side:THREE.DoubleSide,transparent:true,opacity:.55})});can.position.y=1.25;L.calor.add(can);
  {const jac=glassCyl(1.55,2.8,false);jac.position.y=1.45;L.calor.add(jac);const bot=cyl(1.2,.05,M.MAT.copper.color);bot.position.y=.07;L.calor.add(bot)}
  const cWater=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,1,32),see(0x5aa6e0,.45));L.calor.add(cWater);
  const lump=ink(new THREE.SphereGeometry(.42,24,16),{mat:new THREE.MeshToonMaterial({color:0xffffff})});L.calor.add(lump);const thread=line(COL.ink);L.calor.add(thread);
  const lumpL=label('',{size:.36,color:'#c8433a'});L.calor.add(lumpL);
  const thC=thermo(L.calor,2.3,.6,3.6,0,100,20);txt(L.calor,'water',2.3,4.75,.3);const cNote=note(L.calor,0,5.5,.42);txt(L.calor,'time sped up',0,-.45,.3);

  // =============== 5. conduction: two 0.1 m bars, 40 units per metre ===============
  const NB=40,BX0=-4,DX=8/NB;floor(L.conduct,16);
  const barGeo=new THREE.BoxGeometry(8,.8,.8,NB,1,1),barCol=new Float32Array(barGeo.attributes.position.count*3);barGeo.setAttribute('color',new THREE.BufferAttribute(barCol,3));
  const bar=new THREE.Mesh(barGeo,new THREE.MeshBasicMaterial({vertexColors:true}));bar.position.y=1.2;L.conduct.add(bar);
  for(const x of[-4,0,4]){const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4,.8,.8)),new THREE.LineBasicMaterial({color:COL.ink}));e.position.set(x===-4?-2:x===0?2:99,1.2,0);if(x<4)L.conduct.add(e)}
  const hotB=box(1.3,2,1.6,0xe07a5f,.2);hotB.position.set(-4.65,1,0);const coldB=box(1.3,2,1.6,0x9fd3e8,.2);coldB.position.set(4.65,1,0);L.conduct.add(hotB,coldB);
  const hotL=label('',{size:.34,color:'#c8433a'});hotL.position.set(-4.65,2.35,.9);const coldL=label('ice 0 °C',{size:.34,color:'#2b7de9'});coldL.position.set(4.65,2.35,.9);L.conduct.add(hotL,coldL);
  const n1=label('',{size:.34}),n2=label('',{size:.34});n1.position.set(-2,.45,.6);n2.position.set(2,.45,.6);L.conduct.add(n1,n2);
  const DOT=[];for(let i=0;i<24;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:COL.acc2}));d.userData.x=-4+i/24*8;d.userData.z=((i*5)%3-1)*.25;L.conduct.add(d);DOT.push(d)}
  const PB=2.4,PH=2.6;{const b=box(8.6,PH+.6,.1,0xf6f1e6,0,{shadow:false});b.position.set(0,PB+PH/2,-.6);L.conduct.add(b);const ax=line(COL.ink);ax.setPts([V(-4,PB+PH,-.5),V(-4,PB,-.5),V(4,PB,-.5)]);L.conduct.add(ax);const jl=line(0x9a917f,{dashed:true});jl.setPts([V(0,PB,-.5),V(0,PB+PH,-.5)]);L.conduct.add(jl)}
  const prof=line(COL.red),profJ=label('',{size:.34,color:'#c8433a'}),profT=label('',{size:.28,color:GREY});L.conduct.add(prof,profJ,profT);txt(L.conduct,'0 °C',-4.5,PB,.28);txt(L.conduct,'temperature along the bars',0,PB+PH+.15,.3);
  const pGh=line(COL.ink,{dashed:true}),pGhL=label('',{size:.3,color:GREY});pGh.visible=pGhL.visible=false;L.conduct.add(pGh,pGhL);
  const kNote=note(L.conduct,0,5.9,.42);
  let T=new Float64Array(NB+1);

  // =============== 6. cooling cup ===============
  floor(L.cool,12);
  const mug=ink(new THREE.CylinderGeometry(1,0.85,1.9,32,1,true),{mat:new THREE.MeshToonMaterial({color:0xf3eee2,side:THREE.DoubleSide})});mug.position.set(0,1,0);L.cool.add(mug);
  {const hnd=ink(new THREE.TorusGeometry(.45,.1,10,20,Math.PI),{mat:fill(0xf3eee2)});hnd.rotation.z=-Math.PI/2;hnd.position.set(1,1.05,0);L.cool.add(hnd)}
  const tea=new THREE.Mesh(new THREE.CylinderGeometry(.95,.88,1.5,32),new THREE.MeshToonMaterial({color:0x8a4b2a}));tea.position.set(0,.85,0);L.cool.add(tea);const teaTop=new THREE.Mesh(new THREE.CircleGeometry(.95,32),new THREE.MeshBasicMaterial({color:0x8a4b2a}));teaTop.rotation.x=-Math.PI/2;teaTop.position.y=1.6;L.cool.add(teaTop);
  const VAP=[];for(let i=0;i<10;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),see(0xffffff,.4));s.userData.ph=i/10;L.cool.add(s);VAP.push(s)}
  const thK=thermo(L.cool,2.2,.6,3.6,0,100,20);const clockL=label('',{size:.42}),roomL=txt(L.cool,'',-2.4,.4,.3);clockL.position.set(-2.4,3.2,.3);L.cool.add(clockL);
  const logL=[0,1,2].map(i=>{const l=label('',{size:.32,color:'#2e9b5b'});l.position.set(-2.6,2.5-i*.5,.3);L.cool.add(l);return l});
  const kcNote=note(L.cool,0,5.3,.42);txt(L.cool,'40 minutes in about 13 seconds',0,-.45,.3);

  // =============== runner ===============
  let t=0,running=false,tEnd=2.5,dropAt=.6,log=[];const sys=()=>P.sys;
  const HEAT_T=14,CAL_TAU=.7,COOL_SPEED=3;     // display seconds for the whole heating run; calorimeter time constant (display s); minutes per display second
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();
    if(s==='rod'){rodM.material.color.setHex(M.MAT[P.mat].color);tEnd=2.5}
    else if(s==='bimetal')tEnd=2.5;else if(s==='heat'){tEnd=HEAT_T;const st=M.stages(P);speedL.setText(`sped up ${Math.round(st.total/P.Pw/HEAT_T)}×`)}
    else if(s==='calor'){lump.userData.mesh.material.color.setHex(M.MAT[P.cm].color);tEnd=dropAt+CAL_TAU*9}
    else if(s==='conduct'){T.fill(0);T[0]=P.Th;hotL.setText(P.Th>=100?`steam bath ${P.Th} °C`:`hot bath ${P.Th} °C`);n1.setText(`${M.MAT[P.b1].name}, K = ${M.MAT[P.b1].K}`);n2.setText(`${M.MAT[P.b2].name}, K = ${M.MAT[P.b2].K}`);tEnd=14}
    else{tEnd=M.COOL_MIN/COOL_SPEED;log=[]}
    setGraph();place()}
  function place(){const s=sys(),u=running||t>0?ease(t/2.5):1;
    if(s==='rod'){const r=M.rod(P),dl=r.dL*u,Lv=P.L0*RS,end0=RX+Lv,end=end0+dl*RMAG*RS,Tn=20+P.dT*u;rodM.scale.set(1,end-RX,1);rodM.position.set((RX+end)/2,RY,0);rodM.material.color.copy(tcol(Tn,-80,220)).lerp(new THREE.Color(M.MAT[P.mat].color),.45);
      rodE.setPts([V(RX,RY+.16,.17),V(end,RY+.16,.17),V(end,RY-.16,.17),V(RX,RY-.16,.17)]);heater.scale.x=Math.max(Lv,.5);heater.position.set(RX+Lv/2,.7,0);heater.userData.mesh.material.emissiveIntensity=P.dT>0?.15+.6*u:0;heater.visible=P.dT>0;
      const mm=RMAG*RS*1e-3;rBase.setPts([V(end0-4*mm,RY+.75,0),V(end0+16*mm,RY+.75,0)]);for(let i=0;i<=16;i++){const x=end0+(i-4)*mm*1;rTicks[i].t.setPts([V(x,RY+.75,0),V(x,RY+(i%2?.55:.45),0)]);rTicks[i].tl.setText(i%2||i<4?'':`${i-4} mm`);rTicks[i].tl.position.set(x,RY+1.05,.1);rTicks[i].tl.visible=!(i%2||i<4)}
      rPtr.setPts([V(end,RY+.2,.2),V(end,RY+.8,.2)]);rodL.setText(`ΔL = ${f3(dl*1e3)} mm`);rodL.position.set(end+.3,RY-.7,.4);rodT.setText(`${Math.round(Tn)} °C`);rodT.position.set(RX+.8,RY+.7,.4);
      rNote.setText(`${M.MAT[P.mat].name}: α = ${r.a*1e6} × 10⁻⁶ per K`);lab.state={u};return}
    if(s==='bimetal'){const dTn=P.dT*u;bend(dTn);bHeat.userData.mesh.material.color.setHex(dTn>=0?COL.red:0x7fb8e0);bHeat.userData.mesh.material.emissiveIntensity=.1+.5*Math.min(Math.abs(dTn)/200,1);bHeat.visible=Math.abs(P.dT)>0;
      bNote.setText(dTn>0?`heated ${Math.round(dTn)} K: brass on the outside`:dTn<0?`cooled ${Math.round(-dTn)} K: brass on the inside`:'room temperature: straight');lab.state={u};return}
    if(s==='heat'){const st=M.stages(P),Q=running||t>0?st.total*cl(t/HEAT_T):0,h=M.heatState(P,Q),ice=1-h.melt,w=h.melt*(1-h.boil);
      const fillH=(ice*.75+w)*2.2*Math.cbrt(P.mi/100)*.9+.02;hWater.visible=w>.002;hWater.scale.y=Math.max(w*2.2*Math.cbrt(P.mi/100)*.9,.01);hWater.position.y=HBY+hWater.scale.y/2;
      const nIce=Math.ceil(ice*ICE.length-1e-9);ICE.forEach((c,i)=>{c.visible=i<nIce;const k=i===nIce-1?(ice*ICE.length-(nIce-1)):1;c.scale.setScalar(Math.max(k,.15)*Math.cbrt(P.mi/100));c.position.copy(c.userData.home);if(h.melt>0)c.position.y=Math.max(HBY+.3,Math.min(c.userData.home.y,HBY+hWater.scale.y*.9))});
      const boiling=h.stage===3;BUB.forEach(b=>{b.visible=boiling;if(!boiling)return;const ph=(b.userData.ph+t*.9)%1;b.position.set(Math.sin(b.userData.ph*40)*.9,HBY+.1+ph*hWater.scale.y,Math.cos(b.userData.ph*40)*.5)});
      STEAM.forEach(sm=>{sm.visible=boiling||h.stage===4&&false;if(!sm.visible)return;const ph=(sm.userData.ph+t*.35)%1;sm.position.set(Math.sin(sm.userData.ph*20)*.6,HBY+HBH+.2+ph*1.6,0);sm.scale.setScalar(.6+ph);sm.material.opacity=.45*(1-ph)});
      hot.userData.mesh.material.emissiveIntensity=running?.7:.2;thH.set(h.T);
      stageL.setText(['ice warming','melting at 0 °C','water warming','boiling at 100 °C','all boiled away'][h.stage]+`: ${f1(h.T)} °C`);lab.state={Q};void fillH;return}
    if(s==='calor'){const m=M.mix(P),tt=running||t>0?t:0,dropped=tt>=dropAt,e=dropped?Math.exp(-(tt-dropAt)/CAL_TAU):1;
      const Tm=dropped?m.Tf+(M.T_HOT-m.Tf)*e:M.T_HOT,Tw=dropped?m.Tf-(m.Tf-M.T_COLD)*e:M.T_COLD,wh=.6+.0028*P.mw;
      cWater.scale.y=wh;cWater.position.y=.1+wh/2;cWater.material.color.copy(tcol(Tw,0,100)).lerp(new THREE.Color(0x5aa6e0),.55);
      const r=.18+.3*Math.cbrt(P.m1/500);lump.scale.setScalar(r/.42);const y=dropped?.1+r+.05:3.9-ease(tt/dropAt)*0;lump.position.set(-.3,dropped?Math.min(.1+r+.05+(1-cl((tt-dropAt)/.25))*(3.8-.1-r),3.9):3.9,0);
      lump.userData.mesh.material.color.copy(new THREE.Color(M.MAT[P.cm].color)).lerp(tcol(Tm,0,100),.5);thread.setPts([V(-.3,lump.position.y+r,0),V(-.3,5,0)]);thread.visible=!dropped;
      lumpL.setText(`${M.MAT[P.cm].name} ${f1(Tm)} °C`);lumpL.position.set(-1.9,lump.position.y+.4,.6);thC.set(Tw);
      cNote.setText(dropped&&e<.02?`both at ${f2(m.Tf)} °C`:'heat flows from the metal to the water');lab.state={Tm,Tw};void y;return}
    if(s==='conduct'){const b=M.bars(P),Kmax=Math.max(b.K1,b.K2);
      const pos=barGeo.attributes.position.array,c=new THREE.Color();for(let i=0;i<pos.length/3;i++){const x=pos[i*3],f=(x+4)/DX,i0=Math.min(Math.floor(f),NB-1),tt=f-i0,Tv=T[i0]*(1-tt)+T[i0+1]*tt;tcol(Tv,0,200,c);barCol.set([c.r,c.g,c.b],i*3)}barGeo.attributes.color.needsUpdate=true;
      const pts=[];for(let i=0;i<=NB;i++)pts.push(V(BX0+i*DX,PB+T[i]/Math.max(P.Th,1)*PH,-.48));prof.setPts(pts);const Tj=T[NB/2];profJ.setText(`junction ${f1(Tj)} °C`);profJ.position.set(.2,PB+Tj/Math.max(P.Th,1)*PH+.35,-.4);profT.setText(`${P.Th} °C`);profT.position.set(-4.6,PB+PH,-.4);
      for(const d of DOT){const i=Math.min(Math.max(Math.floor((d.userData.x+4)/DX),0),NB-1);d.position.set(d.userData.x,1.2+d.userData.z,.42);d.visible=running||t>0}
      kNote.setText(t>=tEnd-.01||!(running||t>0)?`steady: ${f1(b.H)} W through both bars`:'settling…');lab.state={Tj};return}
    const tm=running||t>0?Math.min(t*COOL_SPEED,M.COOL_MIN):0,Tn=M.cool(P,tm);thK.set(Tn);tea.material.color.copy(new THREE.Color(0x8a4b2a)).lerp(tcol(Tn,0,100),.25);teaTop.material.color.copy(tea.material.color);
    const ex=cl((Tn-P.Ts)/70);VAP.forEach(v=>{const ph=(v.userData.ph+t*.4)%1;v.visible=ex>.08;v.position.set(Math.sin(v.userData.ph*30)*.4,1.8+ph*2,0);v.scale.setScalar(.5+ph);v.material.opacity=.5*ex*(1-ph)});
    clockL.setText(`t = ${f1(tm)} min, ${f1(Tn)} °C`);roomL.setText(`room ${P.Ts} °C`);for(let i=0;i<3;i++)logL[i].setText(log[i]||'');logL.forEach((l,i)=>l.visible=!!log[i]);
    kcNote.setText(`losing ${f2(M.coolRate(P,Tn))} °C per minute`);lab.state={tm}}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||!(s==='heat'||s==='calor'||s==='cool')){g.show(false);return}
    if(s==='heat'){const st=M.stages(P);g.set([{key:'T',label:'T',unit:'°C',color:'bad',range:110}],{title:'Heating curve: the flat parts are changes of state',window:st.total/P.Pw,positive:false,xlabel:'t (s)'})}
    else if(s==='calor')g.set([{key:'m',label:'metal',unit:'°C',color:'bad',range:100},{key:'w',label:'water',unit:'°C',color:'blue',range:100}],{title:'Temperatures meet at T_final',window:dropAt+CAL_TAU*9,positive:true,xlabel:'time (sped up)'});
    else g.set([{key:'T',label:'T',unit:'°C',color:'bad',range:100}],{title:'Cooling curve: steep at first, then flatter',window:M.COOL_MIN,positive:true,xlabel:'t (min)'});
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys();
    if(s==='heat'){const st=M.stages(P),Q=st.total*cl(t/HEAT_T);lab.graph.push(Q/P.Pw,{T:M.heatState(P,Q).T})}
    else if(s==='calor'){const st=lab.state;lab.graph.push(t,{m:st.Tm,w:st.Tw})}
    else if(s==='cool')lab.graph.push(lab.state.tm,{T:M.cool(P,lab.state.tm)})}
  function stepConduct(d){const b=M.bars(P),Kmin=b.Keq,D0=100,n=Math.ceil(d/.0008),h=d/n,Dl=[];for(let i=0;i<NB;i++)Dl.push(D0*(i<NB/2?b.K1:b.K2)/Kmin);
    for(let s=0;s<n;s++){const N=new Float64Array(T);for(let i=1;i<NB;i++)N[i]=T[i]+h*(Dl[i-1]*(T[i-1]-T[i])+Dl[i]*(T[i+1]-T[i]));N[0]=P.Th;N[NB]=0;T=N}
    for(const dt of DOT){const i=Math.min(Math.max(Math.floor((dt.userData.x+4)/DX),0),NB-1),flux=(i<NB/2?b.K1:b.K2)*(T[i]-T[i+1]),fs=b.K1*(P.Th-b.Tj)/(NB/2)||1;dt.userData.x+=d*2.2*Math.max(flux/fs,0);if(dt.userData.x>4)dt.userData.x-=8}}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function clearGhosts(){rGh.visible=rGhL.visible=pGh.visible=pGhL.visible=false;thC.clear()}
  function ghost(gk,v){if(gk.kind==='dL'){const end0=RX+P.L0*RS,x=end0+Math.min(v*1e-3*RMAG*RS,4.4);rGh.setPts([V(x,RY-.5,.4),V(x,RY+.9,.4)]);rGhL.setText(`your guess ${v} mm${v*1e-3*RMAG*RS>4.4?' (off the scale)':''}`);rGhL.position.set(x,RY-.85,.5);rGh.visible=rGhL.visible=true}
    else if(gk.kind==='T')thC.ghost(v);
    else if(gk.kind==='Tj'){const y=PB+v/Math.max(P.Th,1)*PH;pGh.setPts([V(-.6,y,-.45),V(.6,y,-.45)]);pGhL.setText(`your guess ${v} °C`);pGhL.position.set(-1.8,y,-.4);pGh.visible=pGhL.visible=true}}
  lab.state={};layout();
  const inspect=[
    {obj:rodM,title:()=>`${M.MAT[P.mat].name[0].toUpperCase()+M.MAT[P.mat].name.slice(1)} rod`,read:()=>{const r=M.rod(P);return[['L₀',`${P.L0} m`],['α',`${r.a*1e6} × 10⁻⁶ /K`],['ΔT',`${P.dT} K`],['ΔL',`${f3(r.dL*1e3)} mm`],['γ ≈ 3α',`${f1(r.gamma*1e6)} × 10⁻⁶ /K`]]}},
    {obj:brassL.m,title:'Bimetallic strip',read:()=>{const b=M.bimetal(P);return[['α brass',`${M.MAT.brass.alpha*1e6} × 10⁻⁶ /K`],['α iron',`${M.MAT.iron.alpha*1e6} × 10⁻⁶ /K`],['length',`${M.STRIP_L*100} cm`],['thickness',`${M.STRIP_H*1e3} mm`],['tip moves',`${f2(b.tip*1e3)} mm`]]},note:()=>'Bend from 1/R = 3ΔαΔT/2h for two layers of equal thickness and stiffness.'},
    {obj:beaker,title:'Beaker',read:l=>{const s=M.stages(P),h=M.heatState(P,l.state?.Q??0);return[['mass',`${P.mi} g`],['heater',`${P.Pw} W`],['T',`${f1(h.T)} °C`],['ice melted',`${Math.round(h.melt*100)}%`],['water boiled',`${Math.round(h.boil*100)}%`],['stage heats',s.q.map(x=>f1(x/1e3)).join(' / ')+' kJ']]}},
    {obj:lump,title:()=>`Hot ${M.MAT[P.cm].name}`,read:l=>{const m=M.mix(P);return[['mass',`${P.m1} g`],['c',`${M.MAT[P.cm].c} J/kg K`],['heat capacity',`${f1(m.C1)} J/K`],['T now',`${f1(l.state?.Tm??100)} °C`],['heat given out',`${f1(m.Q)} J`]]}},
    {obj:can,title:'Calorimeter and water',read:l=>{const m=M.mix(P);return[['water',`${P.mw} g`],['copper can',`${M.CAN_M*1e3} g`],['heat capacity',`${f1(m.C2)} J/K`],['T now',`${f1(l.state?.Tw??20)} °C`],['T final',`${f2(m.Tf)} °C`]]}},
    {obj:bar,title:'The two bars',read:l=>{const b=M.bars(P);return[['hot end',`${P.Th} °C`],['junction now',`${f1(l.state?.Tj??0)} °C`],['steady junction',`${f1(b.Tj)} °C`],['H',`${f1(b.H)} W`],['K_eq',`${f1(b.Keq)} W/m K`]]},note:()=>'Each bar is 10 cm long with a 200 cm² cross-section.'},
    {obj:mug,title:'Cup of tea',read:l=>{const tm=l.state?.tm??0,Tn=M.cool(P,tm);return[['t',`${f1(tm)} min`],['T',`${f1(Tn)} °C`],['room',`${P.Ts} °C`],['k',`${f3(P.kc)} per min`],['rate',`${f2(M.coolRate(P,Tn))} °C/min`]]}}];
  return{layers:L,inspect,
    shots:{rod:{pos:[1,2.4,11],target:[1,1.7,0],fov:46,drift:.04,portrait:{pos:[1,2.4,17],target:[1,2.2,0],fov:62}},
      bimetal:{pos:[.2,3,10],target:[.2,2.6,0],fov:46,drift:.05,portrait:{pos:[.2,3,14.5],target:[.2,3,0],fov:62}},
      heat:{pos:[.6,3.2,9.5],target:[.6,2.6,0],fov:46,drift:.05,portrait:{pos:[.6,3.2,12.5],target:[.6,3,0],fov:62}},
      calor:{pos:[.4,3.2,9.5],target:[.4,2.6,0],fov:46,drift:.05,portrait:{pos:[.4,3.2,12.5],target:[.4,3,0],fov:62}},
      conduct:{pos:[0,3.4,13],target:[0,3,0],fov:46,drift:.04,portrait:{pos:[0,3.4,19],target:[0,3.4,0],fov:62}},
      cool:{pos:[0,3,10],target:[0,2.5,0],fov:46,drift:.05,portrait:{pos:[0,3,13.5],target:[0,2.9,0],fov:62}}},
    onStep(){clearGhosts();reset()},
    onPredict(s,pick){clearGhosts();const gk=s.predict?.ghost;if(!gk||typeof pick!=='number'||pick<0||gk.vals[pick]==null)return;ghost(gk,gk.vals[pick])},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}clearGhosts();if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();else if(ORDER[id]){const o=ORDER[id];P[id]=o[(o.indexOf(P[id])+1)%o.length];clearGhosts();go()}
      else if(L[id]){P.sys=id;clearGhosts();reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const d=dt*(P.slow?.25:1),t0=t;t+=d;if(t>=tEnd)t=tEnd;const s=sys();
      if(s==='conduct')stepConduct(t-t0);
      if(s==='cool'){const a=Math.min(t0*COOL_SPEED,M.COOL_MIN),b=Math.min(t*COOL_SPEED,M.COOL_MIN);for(const th of[86,71,69]){if(P.T0<=th)continue;const tc=Math.log((P.T0-P.Ts)/(th-P.Ts))/P.kc;if(tc>a&&tc<=b)log.push(`${th} °C at ${f2(tc)} min`+(th===69&&log.length?` (71→69: ${Math.round((tc-Math.log((P.T0-P.Ts)/(71-P.Ts))/P.kc)*60)} s)`:''))}}
      if(t>=tEnd){running=false;lab.setPlaying(false)}place();sample()}}}

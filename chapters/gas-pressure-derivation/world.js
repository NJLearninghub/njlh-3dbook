// World: a cube with one model molecule (a ball) or many, and wall A on the right. Every hit on wall A is caught at its
// exact time, so the lab measures Δp per hit, the time between hits and the average force and pressure from the motion
// itself; model.js gives the formulas they are compared with. A "derivation ladder" beside the box writes the steps
// of the derivation with live numbers, one rung per guided step. Molecules do not collide with each other.
import * as THREE from 'three';
import {ink,fill,label,line,trail,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3),f1=v=>(+v).toFixed(1);
const GREY='#7a705e',PURP='#7b4dff';
const S=1.6,RB=.2,RM=.07,NMAX=200,KV=.5,KP=1.6;   // drawn units per metre; ball radii; arrow scales (per m/s, per kg·m/s)

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const sp=(t,size=.32,color=GREY,bg)=>{const l=label(t,bg?{size,color,bg}:{size,color});root.add(l);return l};
  // ---------- box ----------
  const back=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xf6f1e6,transparent:true,opacity:.7}));root.add(back);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xe2dccd,transparent:true,opacity:.6}));floor.rotation.x=-Math.PI/2;root.add(floor);
  const edges=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.ink}));root.add(edges);
  const wallA=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:COL.acc,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));wallA.rotation.y=Math.PI/2;root.add(wallA);
  const wallL=sp('wall A (area l²)',.34,PURP),info=sp('',.34,'#1d1b18'),dimL=line(COL.ink),dimT=sp('',.32);root.add(dimL);
  const rings=[];for(let i=0;i<10;i++){const s=new THREE.Mesh(new THREE.RingGeometry(.1,.2,20),new THREE.MeshBasicMaterial({color:COL.acc2,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));s.rotation.y=Math.PI/2;s.userData.t=0;root.add(s);rings.push(s)}let ringI=0;
  // ---------- one molecule ----------
  const ball=ink(new THREE.SphereGeometry(RB,24,16),{mat:fill(COL.acc,.25)});root.add(ball);
  const tr=trail(COL.acc,4000);root.add(tr);let trN=0;
  const aX=arrow(COL.red,{radius:.03,head:.2,text:'v_x'}),aY=arrow(COL.blue,{radius:.03,head:.2,text:'v_y'});
  const aB=arrow(COL.acc,{radius:.035,head:.22,text:'before: +mv_x'}),aF=arrow(COL.acc2,{radius:.035,head:.22,text:'after: −mv_x'}),aP=arrow(COL.ink,{radius:.05,head:.28,text:'Δp'});
  for(const a of[aX,aY,aB,aF,aP]){root.add(a);a.label.userData.base=.34;a.label.userData.fit();root.add(a.label)}
  // ---------- many molecules ----------
  const mol=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshToonMaterial({color:COL.acc}),NMAX);mol.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mol.frustumCulled=false;root.add(mol);
  // ---------- derivation ladder ----------
  const rungs=[];for(let i=0;i<7;i++){const n=sp('',.4,'#1d1b18'),h=sp('',.4,PURP,'rgba(236,228,255,.96)');rungs.push({n,h})}
  // ---------- state ----------
  let pos=new Float64Array(NMAX*3),vel=new Float64Array(NMAX*3),N=1,t=0,running=false,J=new Float64Array(6),hits=0,tHit=[],hp=null,portrait=null;
  let ox=0,oy=0,oz=0,D=1,r=RB;
  const one=()=>P.sys==='one';
  const W=(i,a)=>[ox,oy,oz][a]+r+pos[i*3+a]*S;
  function place(){portrait=!!lab.portrait;r=one()?RB:RM;D=P.l*S+2*r;
    if(portrait){ox=-D/2;oy=1.2}else{ox=-.6-D;oy=.8}oz=-D/2;
    const x1=ox+D,y1=oy+D,z1=oz+D,c=[[ox,oy,oz],[x1,oy,oz],[x1,y1,oz],[ox,y1,oz],[ox,oy,z1],[x1,oy,z1],[x1,y1,z1],[ox,y1,z1]],e=[0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7];
    edges.geometry.dispose();edges.geometry=new THREE.BufferGeometry().setFromPoints(e.map(i=>V(...c[i])));
    back.scale.set(D,D,1);back.position.set(ox+D/2,oy+D/2,oz-.01);floor.scale.set(D,D,1);floor.position.set(ox+D/2,oy-.01,0);
    wallA.scale.set(D,D,1);wallA.position.set(x1+.005,oy+D/2,0);wallL.position.set(x1,y1+.45,0);info.position.set(ox+D/2,y1+1.05,0);
    dimL.setPts([V(ox,oy-.3,z1),V(x1,oy-.3,z1)]);dimT.position.set(ox+D/2,oy-.62,z1);
    const lx=portrait?0:2.9,ly=portrait?oy-1.25:5.7,dy=portrait?.62:.62;rungs.forEach((g,i)=>{g.n.position.set(lx,ly-i*dy,0);g.h.position.set(lx,ly-i*dy,0)})}
  function init(){t=0;J.fill(0);hits=0;tHit=[];hp=null;tr.clear();trN=0;lab.graph.clear();
    if(one()){N=1;pos[0]=0;pos[1]=P.l*.3;pos[2]=P.l/2;vel[0]=P.vx;vel[1]=P.vy;vel[2]=0}
    else{N=Math.min(P.N,NMAX);const g=M.makeGas(N,P.vr,P.seed);let s=0;g.forEach((m,i)=>{for(let a=0;a<3;a++){vel[i*3+a]=m.v[a];s+=m.v[a]**2;pos[i*3+a]=(m.x[a]+.5)*P.l}});
      const f=Math.sqrt(P.vr*P.vr*N/s);for(let i=0;i<N*3;i++)vel[i]*=f}}   // v_rms exactly as set; the split between x, y, z stays random
  function step(h){const l=P.l;
    for(let i=0;i<N;i++)for(let a=0;a<3;a++){const k=i*3+a,x0=pos[k];pos[k]+=vel[k]*h;
      if(pos[k]>l&&vel[k]>0){const th=t+(l-x0)/vel[k];J[a*2+1]+=2*vel[k];pos[k]=2*l-pos[k];vel[k]=-vel[k];if(a===0)hitA(i,th)}
      else if(pos[k]<0&&vel[k]<0){J[a*2]+=-2*vel[k];pos[k]=-pos[k];vel[k]=-vel[k]}}
    t+=h}
  function hitA(i,th){hits++;tHit.push(th);if(tHit.length>3)tHit.shift();
    const y=W(i,1),z=W(i,2);if(one())hp=V(ox+D-r,y,z);
    if(one()||Math.random()<.25){const s=rings[ringI++%rings.length];s.position.set(ox+D+.01,y,z);s.userData.t=.4}
    if(one())lab.beep(520,.05,'triangle',.08)}
  // ---------- measured values ----------
  const sum=(a)=>{let s=0;for(let i=0;i<N;i++)s+=vel[i*3+a]**2;return s};
  function meas(){const l=P.l,V3=l**3,A=l*l,m=P.m;
    if(one()){const dtm=tHit.length>1?tHit[tHit.length-1]-tHit[tHit.length-2]:null,Fm=t>0&&hits?m*J[1]/t:null;
      return{t,hits,dtm,Fm,Pm:Fm==null?null:Fm/A}}
    const sx=sum(0),sy=sum(1),sz=sum(2),pw=k=>t>0?m*(J[k*2]+J[k*2+1])/(2*A*t):null;
    return{t,hits,vx2:sx/N,vy2:sy/N,vz2:sz/N,v2:(sx+sy+sz)/N,Pex:m*sx/V3,Pm:t>0?m*J[1]/(A*t):null,Px:pw(0),Py:pw(1),Pz:pw(2)}}
  // ---------- drawing ----------
  function draw(dt){const o1=one();ball.visible=tr.visible=o1;mol.visible=!o1;
    for(const a of[aX,aY,aB,aF,aP]){a.visible=o1;a.label.visible=o1}
    if(o1){const p=V(W(0,0),W(0,1),W(0,2));ball.position.copy(p);if(running){tr.push(p);if(++trN>3900){tr.clear();trN=0}}
      aX.set(p,V(vel[0]*KV,0,0));aY.set(p,V(0,vel[1]*KV,0));aY.label.visible=aY.visible;
      const show=!!hp;for(const a of[aB,aF,aP])a.visible=a.label.visible=show;
      if(show){const len=Math.abs(P.vx)*KV+.25;aB.set(hp.clone().add(V(-len,.32,0)),V(len,0,0),.9);aF.set(hp.clone().add(V(0,-.32,0)),V(-len,0,0),.9);
        aP.set(V(ox+D+.02,hp.y,hp.z),V(Math.min(M.dp(P.m,P.vx)*KP,3)+.3,0,0),.4);aP.label.setText(`Δp = 2mv_x = ${f2(M.dp(P.m,P.vx))}`)}}
    else{const m=new THREE.Matrix4(),q=new THREE.Quaternion(),sc=new THREE.Vector3(),p=new THREE.Vector3();
      for(let i=0;i<NMAX;i++){if(i<N){p.set(W(i,0),W(i,1),W(i,2));sc.setScalar(RM)}else sc.setScalar(0);m.compose(p,q,sc);mol.setMatrixAt(i,m)}mol.instanceMatrix.needsUpdate=true}
    for(const s of rings){s.userData.t=Math.max(s.userData.t-dt,0);s.material.opacity=s.userData.t*2}}
  function texts(){const st=lab.state||{},l=P.l,V3=l**3,R=P.rung,o1=one();
    dimT.setText(`l = ${f2(l)} m   (V = l³ = ${f2(V3)} m³)`);
    if(o1){const since=tHit.length?t-tHit[tHit.length-1]:null;info.setText(`one molecule, m = ${f2(P.m)} kg · hits on A: ${hits}`+(since!=null?` · last hit ${f1(since)} s ago`:''))}
    else info.setText(`${N} molecules, m = ${f2(P.m)} kg each, v_rms = ${f1(P.vr)} m/s`);
    const F=M.force1(P.m,P.vx,l),Pr=M.press1(P.m,P.vx,l);
    const lines=o1?[
      `1  One hit on A:  Δp = mv_x − (−mv_x) = 2mv_x = ${f2(M.dp(P.m,P.vx))} kg·m/s`,
      `2  Back to A after  Δt = 2l / v_x = ${f2(M.dtHits(l,P.vx))} s`+(st.dtm!=null?`   (seen: ${f2(st.dtm)} s)`:''),
      `3  Average force:  F = Δp/Δt = mv_x² / l = ${f3(F)} N`,
      `4  Pressure:  P = F / l² = mv_x² / l³ = mv_x² / V = ${f3(Pr)} Pa`,
      '5  N molecules:  P = (m/V)(v_x1² + v_x2² + … + v_xN²) = (mN/V)⟨v_x²⟩',
      '6  No direction is special:  ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = ⅓⟨v²⟩',
      '7  So  P = ⅓(mN/V)⟨v²⟩ = ⅓ρv_rms²,   and  PV = ⅔E']:[
      '1  One hit on A:  Δp = 2mv_x','2  Back to A after  Δt = 2l / v_x','3  Average force:  F = mv_x² / l','4  One molecule:  P = mv_x² / V',
      `5  N molecules:  P = (m/V)(v_x1² + … + v_xN²) = ${st.Pex!=null?f3(st.Pex):'…'} Pa`,
      st.vx2!=null?`6  ⟨v_x²⟩ = ${f2(st.vx2)},  ⟨v_y²⟩ = ${f2(st.vy2)},  ⟨v_z²⟩ = ${f2(st.vz2)},  ⅓⟨v²⟩ = ${f2(st.v2/3)} m²/s²`:'6  ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = ⅓⟨v²⟩',
      `7  P = ⅓ρv_rms² = ⅓ × ${f3(M.rho(P.m,N,V3))} × ${f2(P.vr*P.vr)} = ${f3(M.pressIdeal(P.m,N,V3,P.vr*P.vr))} Pa,   PV = ⅔E`];
    rungs.forEach((g,i)=>{const on=i<R,cur=i===R-1;g.n.setText(lines[i]);g.h.setText(lines[i]);g.n.visible=on&&!cur;g.h.visible=on&&cur})}
  function state(){lab.state=meas()}
  function sample(){if(!lab.graph.on)return;const s=lab.state;if(s.t<=0)return;
    if(one()){if(s.Fm!=null)lab.graph.push(t,{m:s.Fm,th:M.force1(P.m,P.vx,P.l)})}
    else if(P.rung===6){if(s.Px!=null)lab.graph.push(t,{px:s.Px,py:s.Py,pz:s.Pz,th:M.pressIdeal(P.m,N,P.l**3,P.vr*P.vr)})}
    else if(s.Pm!=null)lab.graph.push(t,{m:s.Pm,ex:s.Pex,th:M.pressIdeal(P.m,N,P.l**3,P.vr*P.vr)})}
  function setGraph(){const g=lab.graph;if(!P.graph){g.show(false);return}
    if(one()){const F=M.force1(P.m,P.vx,P.l),rg=F*2.4;g.set([{key:'m',label:'F̄ measured (Σ Δp ÷ t)',unit:'N',color:'acc',range:rg},{key:'th',label:'mv_x²/l',unit:'N',color:'ink',range:rg}],{title:'Average force on wall A',window:30,positive:true,xlabel:'t (s)'})}
    else{const th=M.pressIdeal(P.m,Math.min(P.N,NMAX),P.l**3,P.vr*P.vr),rg=th*2.2;
      if(P.rung===6)g.set([{key:'px',label:'x walls',unit:'Pa',color:'acc',range:rg},{key:'py',label:'y walls',unit:'Pa',color:'blue',range:rg},{key:'pz',label:'z walls',unit:'Pa',color:'acc2',range:rg},{key:'th',label:'⅓ρv_rms²',unit:'Pa',color:'ink',range:rg}],{title:'Pressure on each pair of walls',window:30,positive:true,xlabel:'t (s)'});
      else g.set([{key:'m',label:'measured on A',unit:'Pa',color:'acc',range:rg},{key:'ex',label:'(m/V)Σv_x²',unit:'Pa',color:'blue',range:rg},{key:'th',label:'⅓ρv_rms²',unit:'Pa',color:'ink',range:rg}],{title:'Pressure on wall A',window:30,positive:true,xlabel:'t (s)'})}
    g.show(true)}
  function layout(){place();init();setGraph();state();draw(0);texts()}
  function reset(){running=false;lab.setPlaying(false);layout()}
  function go(){reset();running=true;lab.setPlaying(true)}
  lab.state={};layout();
  const inspect=[
    {obj:ball,title:'The molecule',read:()=>[['mass m',`${f2(P.m)} kg`],['v_x',`${f2(vel[0])} m/s`],['v_y',`${f2(vel[1])} m/s`],['momentum along x',`${f2(P.m*vel[0])} kg·m/s`]],note:()=>'A ball big enough to see. A real molecule is far lighter and faster, but every step of the algebra is the same.'},
    {obj:wallA,title:'Wall A',read:()=>{const s=lab.state||{};return one()?[['area l²',`${f2(P.l**2)} m²`],['hits so far',`${hits}`],['Δp each hit',`${f2(M.dp(P.m,P.vx))} kg·m/s`],['F̄ measured',s.Fm!=null?`${f3(s.Fm)} N`:'…']]:[['area l²',`${f2(P.l**2)} m²`],['hits so far',`${hits}`],['P measured',s.Pm!=null?`${f3(s.Pm)} Pa`:'…'],['(m/V)Σv_x²',s.Pex!=null?`${f3(s.Pex)} Pa`:'…']]},note:()=>'Only the x-part of the velocity reverses here; v_y and v_z are untouched.'},
    {obj:back,title:'The box',read:()=>[['side l',`${f2(P.l)} m`],['volume V = l³',`${f2(P.l**3)} m³`],['molecules N',`${N}`],['density ρ = mN/V',`${f3(M.rho(P.m,N,P.l**3))} kg/m³`]],note:()=>'The molecules never hit each other here. In a real gas they do, but a collision only swaps momentum between molecules, so the total push on the walls is the same.'}];
  const shot={pos:[-.5,3.5,13],target:[-.5,3.2,0],fov:44,drift:.03,portrait:{pos:[0,1.8,15],target:[0,1.8,0],fov:62}};
  return{layers:L,inspect,shots:{main:shot},
    onStep(){reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();
      else if(id==='one'||id==='many'){P.sys=id;go()}
      else if(id==='shuffle'){P.seed=(P.seed%997)+1;go()}},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend?.();lab.graph.dirty=true},
    update(dt){if(!!lab.portrait!==portrait){place();draw(0);texts()}
      if(!running||!lab.playing)return;const d=Math.min(dt,1/20)*(P.slow?.25:1),n=Math.ceil(d/(1/480));for(let i=0;i<n;i++)step(d/n);
      state();draw(d);texts();sample()}}}

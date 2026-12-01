// World: spring–block on a track with its reference circle, and a simple pendulum. Pure model in model.js.
import * as THREE from 'three';
import {ink,fill,hatch,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const S=10;            // spring scene: 10 world units per metre (1 unit = 10 cm)
const SP=2;            // pendulum scene: 2 world units per metre
const WALL=-5.2,X0=0,BLOCK=.8,TRACK_Y=.12,PIV=new THREE.Vector3(0,5.7,0);
class Helix extends THREE.Curve{constructor(len,r,n){super();Object.assign(this,{len,r,n})}
  getPoint(t,o=new THREE.Vector3()){const e=.06,u=Math.min(Math.max((t-e)/(1-2*e),0),1),a=u*Math.PI*2*this.n,r=t<e||t>1-e?0:this.r;return o.set(t*this.len,r*Math.cos(a),r*Math.sin(a))}}
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={spring:new THREE.Group(),circle:new THREE.Group(),vectors:new THREE.Group(),force:new THREE.Group(),marks:new THREE.Group(),pendulum:new THREE.Group(),ghost:new THREE.Group()};
  for(const g of Object.values(L))root.add(g);
  // ---------- spring scene ----------
  const track=ink(new THREE.BoxGeometry(9.6,TRACK_Y,1.1),{mat:fill(0xf6f1e4)});track.position.set(-.6,TRACK_Y/2,0);L.spring.add(track);
  const wall=ink(new THREE.BoxGeometry(.4,2.2,1.4));wall.position.set(WALL-.2,1.1,0);L.spring.add(wall);const wh=hatch(.4,2.2,7);wh.position.z=.701;wall.add(wh);
  const NAT=(X0-BLOCK/2)-WALL;                                   // natural length (world units)
  const coil=new THREE.Mesh(new THREE.TubeGeometry(new Helix(NAT,.24,11),360,.035,6),fill(COL.ink));coil.castShadow=true;
  const spring=new THREE.Group();spring.add(coil);spring.position.set(WALL,TRACK_Y+BLOCK/2,0);L.spring.add(spring);
  const block=ink(new THREE.BoxGeometry(BLOCK,BLOCK,BLOCK),{mat:fill(COL.acc,.25),hull:.03});L.spring.add(block);
  const mLab=label('m',{size:.7});L.spring.add(mLab);
  // mean position and ±A marks on the track
  const oLine=line(COL.ink,{dashed:true});oLine.setPts([new THREE.Vector3(X0,TRACK_Y+.01,.8),new THREE.Vector3(X0,TRACK_Y+.01,-.8)]);
  const oLab=label('O',{size:.6}),pA=label('+A',{size:.6}),nA=label('−A',{size:.6}),aTicks=line(COL.acc2);L.marks.add(oLine,oLab,pA,nA,aTicks);
  // vectors on the block
  const aV=arrow(COL.blue,{text:'v'}),aA=arrow(COL.ok,{text:'a'}),aF=arrow(COL.red,{text:'F'});
  L.vectors.add(aV,aA,aV.label,aA.label);L.force.add(aF,aF.label);
  // reference circle (vertical, behind the track)
  const ZC=-1.4,circ=line(COL.ink),circDash=line(0x9a917f,{dashed:true,opacity:.8}),radius=line(COL.acc2),proj=line(COL.acc2,{dashed:true});
  const pt=ink(new THREE.SphereGeometry(.14,20,14),{mat:fill(COL.acc2,.6),hull:.08}),cen=ink(new THREE.SphereGeometry(.05,10,8),{mat:fill(COL.ink)});
  const pLab=label('P',{size:.6,color:'#e0662a'}),wLab=label('ωt + φ',{size:.7});L.circle.add(circ,circDash,radius,proj,pt,cen,pLab,wLab);
  const arc=line(COL.acc2);L.circle.add(arc);
  // ---------- pendulum scene ----------
  const beam=ink(new THREE.BoxGeometry(2.4,.2,.8));beam.position.copy(PIV).add(new THREE.Vector3(0,.1,0));L.pendulum.add(beam);const bh=hatch(2.4,.2,10);bh.position.z=.401;beam.add(bh);
  const str=line(COL.ink),bob=ink(new THREE.SphereGeometry(.26,24,16),{mat:fill(COL.acc,.4),hull:.06}),vert=line(COL.ink,{dashed:true}),swing=line(COL.acc2,{dashed:true});
  const lLab=label('L',{size:.65}),thLab=label('θ₀',{size:.6,color:'#e0662a'});L.pendulum.add(str,bob,vert,swing,lLab,thLab);
  const pv=arrow(COL.blue,{text:'v'}),pa=arrow(COL.ok,{text:'a'});L.pendulum.add(pv,pa,pv.label,pa.label);
  const gStr=line(0x9a917f,{opacity:.7}),gBob=ink(new THREE.SphereGeometry(.22,20,14),{mat:new THREE.MeshToonMaterial({color:0xbdb4a2,transparent:true,opacity:.6}),shadow:false}),gLab=label('2π√(L/g)',{size:.6,color:'#7a705e'});
  L.ghost.add(gStr,gBob,gLab);
  // ---------- state ----------
  let t=0,running=false,ps={th:0,w:0};const H=1/240;
  const isP=()=>P.sys==='pendulum';
  const rngs=()=>{const A=P.A/100,w=M.omega(P);return{x:P.A,v:A*w,a:A*w*w,E:.5*P.k*A*A}};
  const prng=()=>{const th0=P.th0*Math.PI/180,E=lab.mode==='real'?P.m*P.g*P.L*(1-Math.cos(th0)):.5*P.m*P.g*P.L*th0*th0;return{th:P.th0,v:lab.mode==='real'?Math.sqrt(2*P.g*P.L*(1-Math.cos(th0))):P.L*th0*M.omega0(P),a:P.g*(lab.mode==='real'?Math.sin(th0):th0),E}};
  function setGraph(){const g=lab.graph;if(P.graph==='off'){g.show(false);return}
    if(P.graph==='energy')g.set([{key:'K',label:'K',unit:'J',color:'acc2',range:()=>(isP()?prng():rngs()).E},{key:'U',label:'U',unit:'J',color:'blue',range:()=>(isP()?prng():rngs()).E},{key:'E',label:'E',unit:'J',color:'ink',range:()=>(isP()?prng():rngs()).E}],{title:'Energy',positive:true});
    else if(isP())g.set([{key:'x',label:'θ',unit:'°',color:'acc',range:()=>prng().th},{key:'v',label:'v',unit:'m/s',color:'blue',range:()=>prng().v},{key:'a',label:'a',unit:'m/s²',color:'ok',range:()=>prng().a}],{title:'Pendulum'});
    else g.set([{key:'x',label:'x',unit:'cm',color:'acc',range:()=>rngs().x},{key:'v',label:'v',unit:'m/s',color:'blue',range:()=>rngs().v},{key:'a',label:'a',unit:'m/s²',color:'ok',range:()=>rngs().a}],{title:'Spring–block'});
    g.show(true)}
  function layout(){const pend=isP();
    for(const k of['spring','marks','vectors','force','circle'])L[k].userData.scene=!pend;L.pendulum.userData.scene=pend;L.ghost.userData.scene=pend&&lab.mode==='real';
    applyVis();
    const A=P.A/100*S;oLab.position.set(X0,TRACK_Y+.35,.95);pA.position.set(X0+A,TRACK_Y+.35,.95);nA.position.set(X0-A,TRACK_Y+.35,.95);
    aTicks.setPts([new THREE.Vector3(X0-A,TRACK_Y+.01,.55),new THREE.Vector3(X0-A,TRACK_Y+.01,-.55),new THREE.Vector3(X0-A,TRACK_Y+.01,0),new THREE.Vector3(X0+A,TRACK_Y+.01,0),new THREE.Vector3(X0+A,TRACK_Y+.01,.55),new THREE.Vector3(X0+A,TRACK_Y+.01,-.55)]);
    const yc=yC(),pts=[];for(let i=0;i<=96;i++){const a=i/96*Math.PI*2;pts.push(new THREE.Vector3(X0+A*Math.cos(a),yc+A*Math.sin(a),ZC))}
    circ.setPts(pts);circDash.setPts(pts);cen.position.set(X0,yc,ZC);
    // pendulum
    const R=P.L*SP,th0=P.th0*Math.PI/180;vert.setPts([PIV.clone(),PIV.clone().add(new THREE.Vector3(0,-R-.4,0))]);
    const sw=[];for(let i=0;i<=48;i++){const a=-th0+2*th0*i/48;sw.push(PIV.clone().add(new THREE.Vector3(R*Math.sin(a),-R*Math.cos(a),0)))}swing.setPts(sw);
    thLab.position.copy(PIV).add(new THREE.Vector3(R*.32*Math.sin(th0/2)+.25,-R*.32*Math.cos(th0/2),0));
    if(!running){ps=pend&&lab.mode==='real'?{th:th0,w:0}:M.pendIdeal(P,t)}
    place()}
  const yC=()=>TRACK_Y+BLOCK+.55+P.A/100*S;
  function applyVis(){const on=lab.layersOn;for(const[k,g]of Object.entries(L))g.visible=g.userData.scene!==false&&(k==='circle'?!!P.circle:(!on||on.includes(k)))}
  function place(){
    if(!isP()){const s=M.spring(P,t,lab.mode),x=X0+s.x*S;block.position.set(x,TRACK_Y+BLOCK/2,0);mLab.position.set(x,TRACK_Y+BLOCK+.32,0);
      spring.scale.x=(x-BLOCK/2-WALL)/NAT;
      const A=P.A/100,w=M.omega(P),vm=A*w,am=A*w*w,top=TRACK_Y+BLOCK;
      aV.set(new THREE.Vector3(x,top+.45,0),new THREE.Vector3(1.8*s.v/vm,0,0));aA.set(new THREE.Vector3(x,top+.95,0),new THREE.Vector3(1.8*s.a/am,0,0));
      aF.set(new THREE.Vector3(x,TRACK_Y+BLOCK/2,.62),new THREE.Vector3(1.8*s.F/(P.k*A),0,0));
      const yc=yC(),R=s.R*S,px=X0+R*Math.cos(s.ang),py=yc+R*Math.sin(s.ang);pt.position.set(px,py,ZC);pLab.position.set(px+.3*Math.cos(s.ang),py+.3*Math.sin(s.ang)+.15,ZC);
      radius.setPts([new THREE.Vector3(X0,yc,ZC),pt.position.clone()]);proj.setPts([pt.position.clone(),new THREE.Vector3(px,top,0)]);
      circ.visible=lab.mode!=='real';circDash.visible=lab.mode==='real';
      const ang=((s.ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI),ap=[];for(let i=0;i<=24;i++){const a=ang*i/24;ap.push(new THREE.Vector3(X0+.45*Math.cos(a),yc+.45*Math.sin(a),ZC))}arc.setPts(ap);
      wLab.position.set(X0+.85*Math.cos(ang/2),yc+.85*Math.sin(ang/2),ZC);
      lab.state=s;return s}
    const R=P.L*SP,th=ps.th,b=PIV.clone().add(new THREE.Vector3(R*Math.sin(th),-R*Math.cos(th),0));bob.position.copy(b);str.setPts([PIV.clone(),b]);
    lLab.position.copy(PIV).add(new THREE.Vector3(R*.55*Math.sin(th)-.35,-R*.55*Math.cos(th),0));
    const info=M.pendInfo(P,ps,lab.mode),r=prng(),tan=new THREE.Vector3(Math.cos(th),Math.sin(th),0);
    pv.set(b.clone().add(new THREE.Vector3(0,0,.35)),tan.clone().multiplyScalar(1.6*info.v/(r.v||1)));pa.set(b.clone().add(new THREE.Vector3(0,0,-.35)),tan.clone().multiplyScalar(1.6*info.at/(r.a||1)));
    if(lab.mode==='real'){const gs=M.pendIdeal(P,t),gb=PIV.clone().add(new THREE.Vector3(R*Math.sin(gs.th),-R*Math.cos(gs.th),-.6));gBob.position.copy(gb);gStr.setPts([PIV.clone().add(new THREE.Vector3(0,0,-.6)),gb]);gLab.position.copy(gb).add(new THREE.Vector3(0,-.55,0))}
    lab.state={x:null,th:info.th,v:info.v,a:info.at,K:info.K,U:info.U,E:info.E};return info}
  function sample(s){if(!s)return;const o=isP()?{x:s.th*180/Math.PI,v:s.v,a:s.at,K:s.K,U:s.U,E:s.E}:{x:s.x*100,v:s.v,a:s.a,K:s.K,U:s.U,E:s.E};lab.graph.push(t,o)}
  function reset(){t=0;running=false;lab.setPlaying(false);ps=isP()&&lab.mode==='real'?{th:P.th0*Math.PI/180,w:0}:M.pendIdeal(P,0);lab.graph.clear();layout()}
  function release(){reset();running=true;lab.setPlaying(true);lab.beep(220,.15,'triangle')}
  layout();setGraph();
  const f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
  const sp=()=>lab.state&&lab.state.x!=null?lab.state:M.spring(P,t,lab.mode);
  const inspect=[
    {obj:block,title:()=>`Block, ${P.m} kg`,read:()=>{const q=sp();return[['displacement x',`${f2(q.x*100)} cm`],['velocity v',`${f3(q.v)} m/s`],['acceleration a',`${f2(q.a)} m/s²`],['spring force F = −kx',`${f2(q.F)} N`],['K',`${f3(q.K)} J`],['U = ½kx²',`${f3(q.U)} J`]]},
      note:()=>`a = −ω²x: always back towards O, largest at the ends. T = 2π√(m/k) = ${f2(M.period(P))} s.`},
    {obj:pt,title:'Point P on the reference circle',read:()=>{const q=sp(),d=((q.ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return[['angle ωt + φ',`${(d*180/Math.PI).toFixed(0)}°`],['ω',`${f2(M.omega(P))} rad/s`],['shadow on the track',`${f2(q.x*100)} cm`]]},
      note:()=>'P goes round at steady speed; its shadow on the track is the block.'},
    {obj:bob,title:()=>`Bob, ${P.m} kg`,read:l=>{const q=l.state&&l.state.th!=null?l.state:{th:P.th0*Math.PI/180,v:0,a:0,K:0,U:0,E:0};return[['angle θ',`${(q.th*180/Math.PI).toFixed(1)}°`],['speed',`${f3(Math.abs(q.v))} m/s`],['tangential a',`${f2(q.a)} m/s²`],['K',`${f3(q.K)} J`],['U',`${f3(q.U)} J`]]},
      note:l=>l.mode==='real'?`Big swings take longer than 2π√(L/g): here T = ${f2(M.periodExact(P))} s.`:`T = 2π√(L/g) = ${f2(M.periodSmall(P))} s, whatever the mass.`}];
  return{layers:L,inspect,
    shots:{overview:{pos:[-.6,4.2,13],target:[-.8,1.2,0],fov:38},side:{pos:[-.6,2.2,10.5],target:[-.8,1.1,0],fov:40,drift:.06},
      circle:{pos:[1.5,4,11.5],target:[-.4,2.1,-.7],fov:42},top:{pos:[-.6,10,6],target:[-.6,.5,-.4],fov:42},
      pend:{pos:[0,3.6,12.5],target:[0,3.3,0],fov:40,drift:.06},pendSide:{pos:[7,3.8,9],target:[0,3.2,-.3],fov:40}},
    onStep(s){lab.layersOn=s.layers;setGraph();reset();},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}if(k==='circle'){applyVis();return}
      const was=running;if(k==='mode'||k==='sys')setGraph();if(was)release();else reset();lab.graph.legend()},
    action(id){if(id==='release')release();
      else if(id==='spring'||id==='pendulum'){P.sys=id;lab.layersOn=null;setGraph();reset()}
      else if(id==='graphmode'){P.graph={off:'xva',xva:'energy',energy:'off'}[P.graph]||'xva';setGraph()}},
    play(){if(!running)release();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const h=dt*(P.slow?.25:1);
      if(isP()&&lab.mode==='real'){let rem=h;while(rem>1e-9){const s=Math.min(H,rem);ps=M.rk4(ps,P,s);rem-=s}}
      t+=h;if(isP()&&lab.mode!=='real')ps=M.pendIdeal(P,t);
      sample(place())}}}

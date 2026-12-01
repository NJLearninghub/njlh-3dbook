// World: a car on a 100 m road with a live x–t / v–t board, a ball thrown up from a building, and two trains for relative velocity.
import * as THREE from 'three';
import {ink,fill,hatch,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const S=.2,XL=-10,RX=xm=>XL+xm*S;          // car scene: 0.2 units per metre, x = 0 m at world −10
const SR=.05;                               // train scene: 0.05 units per metre

/** A drawing board that plots position or velocity against time as the motion runs. */
function makeBoard(){
  const g=new THREE.Group(),panel=ink(new THREE.BoxGeometry(1,1,.06),{mat:fill(0xfffdf6),shadow:false});g.add(panel);
  const axT=line(COL.ink),axV=line(COL.ink),zero=line(0x9a917f,{dashed:true}),curve=line(COL.acc),tan=line(COL.acc2),drop=line(COL.acc2,{dashed:true});
  const dot=ink(new THREE.SphereGeometry(.11,16,12),{mat:fill(COL.acc,.5),hull:.1,shadow:false});
  const area=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:COL.ok,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));
  const lName=label('x (m)',{size:.6}),lT=label('t (s)',{size:.6}),lMax=label('',{size:.5}),lMin=label('',{size:.5}),lTmax=label('',{size:.5}),live=label('',{size:.8,color:'#e0662a'});
  g.add(axT,axV,zero,area,curve,tan,drop,dot,lName,lT,lMax,lMin,lTmax,live);
  let R={x0:0,x1:1,y0:0,y1:1,z:0},D=null;
  const X=t=>R.px0+t/D.tMax*R.pw,Y=v=>R.py0+(v-D.lo)/(D.hi-D.lo)*R.ph;
  const nice=v=>{const a=Math.abs(v);return a>=100?v.toFixed(0):a>=10?v.toFixed(0):v.toFixed(1)};
  return{group:g,
    frame(x0,x1,y0,y1,z){R={x0,x1,y0,y1,z,px0:x0+1.1,pw:x1-x0-1.6,py0:y0+.7,ph:y1-y0-1.35};panel.scale.set(x1-x0,y1-y0,1);panel.position.set((x0+x1)/2,(y0+y1)/2,z)},
    /** fn(t) → {p, v}; kind 'xt' plots p, 'vt' plots v. */
    set(kind,tMax,fn,{p='x'}={}){const val=t=>kind==='xt'?fn(t).p:fn(t).v;let lo=0,hi=0;for(let i=0;i<=200;i++){const v=val(tMax*i/200);lo=Math.min(lo,v);hi=Math.max(hi,v)}
      if(hi-lo<1e-6)hi=lo+1;const pad=(hi-lo)*.06;D={kind,tMax:Math.max(tMax,.5),fn,val,lo:lo<0?lo-pad:0,hi:hi+pad,p,p0:fn(0).p};
      const z=R.z+.05;axT.setPts([V(R.px0,Y(0),z),V(R.px0+R.pw+.25,Y(0),z)]);axV.setPts([V(R.px0,R.py0,z),V(R.px0,R.py0+R.ph+.2,z)]);zero.visible=false;
      lName.setText(kind==='xt'?`${p} (m)`:'v (m/s)');lName.position.set(R.px0+.1,R.py0+R.ph+.5,z);lT.position.set(R.px0+R.pw+.55,Y(0)-.38,z);
      lMax.setText(nice(hi));lMax.position.set(R.px0-.55,Y(hi),z);lMin.visible=lo<0;lMin.setText(nice(lo));lMin.position.set(R.px0-.55,Y(lo),z);
      lTmax.setText(`${D.tMax.toFixed(1)} s`);lTmax.position.set(X(D.tMax),Y(0)-.38,z);
      tan.visible=kind==='xt';area.visible=kind==='vt';this.draw(0)},
    draw(t){if(!D)return;t=Math.min(Math.max(t,0),D.tMax);const z=R.z+.06,n=Math.max(2,Math.ceil(120*t/D.tMax)),pts=[];
      for(let i=0;i<=n;i++){const s=t*i/n;pts.push(V(X(s),Y(D.val(s)),z))}curve.setPts(pts);
      const f=D.fn(t),cur=D.val(t);dot.position.set(X(t),Y(cur),z+.02);drop.setPts([V(X(t),Y(cur),z),V(X(t),Y(0),z)]);
      if(D.kind==='xt'){// tangent through the current point, slope = v, clipped to the plot
        const v=f.v,span=D.tMax*.22;let a=t-span,b=t+span;a=Math.max(a,0);b=Math.min(b,D.tMax);
        if(Math.abs(v)>1e-9){const ta=t+(D.lo-cur)/v,tb=t+(D.hi-cur)/v;a=Math.max(a,Math.min(ta,tb));b=Math.min(b,Math.max(ta,tb))}
        tan.setPts([V(X(a),Y(cur+v*(a-t)),z+.01),V(X(b),Y(cur+v*(b-t)),z+.01)]);
        live.setText(`slope = v = ${v.toFixed(1)} m/s`)}
      else{const p=[];for(let i=0;i<n;i++){const s0=t*i/n,s1=t*(i+1)/n,a0=X(s0),a1=X(s1),b0=Y(D.val(s0)),b1=Y(D.val(s1)),y0=Y(0);p.push(a0,y0,z-.01,a0,b0,z-.01,a1,b1,z-.01,a0,y0,z-.01,a1,b1,z-.01,a1,y0,z-.01)}
        area.geometry.dispose();area.geometry=new THREE.BufferGeometry();area.geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
        live.setText(`area = Δ${D.p} = ${(f.p-D.p0).toFixed(1)} m`)}
      live.position.set(R.px0+R.pw*.62,R.py0+R.ph+.45,z)}}}

function makeCar(color){const g=new THREE.Group(),m=fill(color,.25);
  const body=ink(new THREE.BoxGeometry(1.3,.36,.72),{mat:m,hull:.02});body.position.y=.38;g.add(body);
  const cab=ink(new THREE.BoxGeometry(.66,.3,.62),{mat:fill(0xf3efe4)});cab.position.set(-.08,.71,0);g.add(cab);
  for(const x of[-.42,.42])for(const z of[-.36,.36]){const w=ink(new THREE.CylinderGeometry(.17,.17,.1,18),{mat:fill(COL.ink),thr:40});w.rotation.x=Math.PI/2;w.position.set(x,.17,z);g.add(w)}
  return g}
function makeTrain(color){const g=new THREE.Group();const body=ink(new THREE.BoxGeometry(1.7,.5,.56),{mat:fill(color,.25),hull:.02});body.position.y=.38;g.add(body);
  const nose=ink(new THREE.BoxGeometry(.3,.36,.5),{mat:fill(0xf3efe4)});nose.position.set(.9,.3,0);g.add(nose);
  const win=line(COL.ink);win.setPts([V(-.75,.5,.29),V(.7,.5,.29)]);g.add(win);return g}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={road:new THREE.Group(),car:new THREE.Group(),dots:new THREE.Group(),vectors:new THREE.Group(),board:new THREE.Group(),
    tower:new THREE.Group(),ball:new THREE.Group(),strobe:new THREE.Group(),ghost:new THREE.Group(),rails:new THREE.Group(),trains:new THREE.Group()};
  for(const g of Object.values(L))root.add(g);
  const OWN={car:['road','car','dots','vectors','board'],fall:['tower','ball','strobe','vectors','board','ghost'],rel:['rails','trains','vectors']};

  // ---------- car scene ----------
  const road=ink(new THREE.BoxGeometry(RX(108)-RX(-8),.06,1.8),{mat:fill(0xe2dccd)});road.position.set((RX(108)+RX(-8))/2,.03,0);L.road.add(road);
  {const mid=line(0x9a917f,{dashed:true,dash:.3,gap:.25});mid.setPts([V(RX(-8),.065,0),V(RX(108),.065,0)]);L.road.add(mid);
   const tk=[];for(let m=0;m<=100;m+=10){tk.push(V(RX(m),.065,.9),V(RX(m),.065,1.25));const l=label(m===0?'0':m===100?'100 m':String(m),{size:.48});l.position.set(RX(m),.3,1.55);L.road.add(l)}
   L.road.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:COL.ink})));
   const flag=ink(new THREE.CylinderGeometry(.04,.04,1.4,8),{thr:60});flag.position.set(RX(100),.7,-.95);L.road.add(flag);
   const cloth=ink(new THREE.BoxGeometry(.45,.3,.02),{mat:fill(COL.acc2,.3)});cloth.position.set(RX(100)+.24,1.25,-.95);L.road.add(cloth)}
  const car=makeCar(COL.acc);L.car.add(car);
  const dots=[];for(let i=0;i<24;i++){const d=ink(new THREE.CylinderGeometry(.1,.1,.03,14),{mat:fill(COL.acc2,.5),shadow:false,thr:60});d.position.y=.08;d.visible=false;L.dots.add(d);dots.push(d)}
  const aV=arrow(COL.blue,{text:'v'}),aA=arrow(COL.ok,{text:'a'});L.vectors.add(aV,aA,aV.label,aA.label);
  const board=makeBoard();L.board.add(board.group);

  // ---------- fall scene ----------
  const BX=-7.4,BW=2,BALLX=-6.1;
  const bld=ink(new THREE.BoxGeometry(BW,1,1.6),{mat:fill(0xf3efe4)});L.tower.add(bld);const bh=hatch(BW,1,9,.3);bh.position.z=.801;bld.add(bh);
  const gnd=line(COL.ink);gnd.setPts([V(-10.5,.01,0),V(-3.4,.01,0)]);L.tower.add(gnd);
  const ruler=line(COL.ink),rTicks=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:COL.ink}));L.tower.add(ruler,rTicks);
  const rLabs=[];for(let i=0;i<8;i++){const l=label('',{size:.45});L.tower.add(l);rLabs.push(l)}
  const topMark=line(COL.acc2,{dashed:true}),topLab=label('top',{size:.5,color:'#e0662a'});L.tower.add(topMark,topLab);
  const ball=ink(new THREE.SphereGeometry(.24,24,16),{mat:fill(COL.acc,.5),hull:.08});L.ball.add(ball);
  const gBall=ink(new THREE.SphereGeometry(.2,20,14),{mat:new THREE.MeshToonMaterial({color:0xbdb4a2,transparent:true,opacity:.6}),shadow:false}),gLab=label('no air',{size:.5,color:'#7a705e'});L.ghost.add(gBall,gLab);
  const strobes=[];for(let i=0;i<10;i++){const s=ink(new THREE.SphereGeometry(.18,16,12),{mat:new THREE.MeshToonMaterial({color:COL.acc2,transparent:true,opacity:.55}),shadow:false});const l=label('',{size:.42,color:'#e0662a'});s.visible=l.visible=false;L.strobe.add(s,l);strobes.push([s,l])}
  const fV=arrow(COL.blue,{text:'v'}),fA=arrow(COL.ok,{text:'a'});L.vectors.add(fV,fA,fV.label,fA.label);

  // ---------- train scene ----------
  const track=new THREE.Group();L.rails.add(track);
  {const rails=[],sl=[];for(const z0 of[.9,-.9])for(const dz of[-.2,.2])rails.push(V(-700*SR,.02,z0+dz),V(700*SR,.02,z0+dz));
   for(let m=-700;m<=700;m+=6)for(const z0 of[.9,-.9])sl.push(V(m*SR,.015,z0-.32),V(m*SR,.015,z0+.32));
   track.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rails),new THREE.LineBasicMaterial({color:COL.ink})));
   track.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sl),new THREE.LineBasicMaterial({color:0x9a917f})));
   for(let m=-600;m<=600;m+=100){const post=ink(new THREE.BoxGeometry(.08,.5,.08),{thr:60});post.position.set(m*SR,.25,1.75);track.add(post);const l=label(m===0?'0':`${m} m`,{size:.42});l.position.set(m*SR,.75,1.75);track.add(l)}
   const hut=ink(new THREE.BoxGeometry(1.2,.8,.7),{mat:fill(0xf3efe4)});hut.position.set(0,.4,-2.1);track.add(hut);const roof=ink(new THREE.BoxGeometry(1.4,.1,.9),{mat:fill(COL.acc2,.2)});roof.position.set(0,.85,-2.1);track.add(roof);
   const st=label('station',{size:.45});st.position.set(0,1.25,-2.1);track.add(st)}
  const trA=makeTrain(COL.acc),trB=makeTrain(COL.acc2);trB.rotation.y=Math.PI;L.trains.add(trA,trB);
  const lA=label('A',{size:.62,color:'#7b4dff'}),lB=label('B',{size:.62,color:'#e0662a'}),north=label('north →',{size:.55});north.position.set(9.5,.4,2.6);L.trains.add(lA,lB,north);
  const rvA=arrow(COL.acc),rvB=arrow(COL.acc2);L.vectors.add(rvA,rvB);

  // ---------- state ----------
  let t=0,running=false,fp=null,fpi=null,tEnd=0;
  const sys=()=>P.sys;
  function applyVis(){const on=lab.layersOn,own=OWN[sys()];
    for(const[k,g]of Object.entries(L)){let v=own.includes(k)&&(!on||on.includes(k));
      if(k==='board')v=v&&P.board!=='off';if(k==='dots'||k==='strobe')v=v&&!!P.dots;if(k==='ghost')v=v&&lab.mode==='real';g.visible=v}
    aV.visible=aA.visible=aV.label.visible=aA.label.visible=sys()==='car';fV.visible=fA.visible=fV.label.visible=fA.label.visible=sys()==='fall';rvA.visible=rvB.visible=sys()==='rel'}
  // sample fn for the board / graph strip
  const fn=t=>{if(sys()==='car'){const s=M.car(P,t,lab.mode);return{p:s.x,v:s.v,a:s.a}}const s=M.at(fp,t);return{p:s.y,v:s.v,a:s.a}};
  let SF=.2;const FY=y=>y*SF;
  function layout(){
    if(sys()==='car'){tEnd=M.carEnd(P,lab.mode);board.frame(-10,10,1.3,7.3,-2.4);if(P.board!=='off')board.set(P.board,tEnd,fn,{p:'x'})}
    else if(sys()==='fall'){fp=M.fallPath(P,lab.mode);fpi=lab.mode==='real'?M.fallPath(P,'ideal'):null;const top=Math.max(M.fallSummary(fp).Hmax,fpi?M.fallSummary(fpi).Hmax:0,P.h,4);
      SF=8.2/top;tEnd=Math.max(fp.at(-1).t,fpi?fpi.at(-1).t:0,.6);
      bld.visible=P.h>0;bld.scale.set(1,Math.max(FY(P.h),.01),1);bld.position.set(BX,FY(P.h)/2,0);
      const rx=-4.9,step=top>60?20:top>25?10:top>10?5:2,tk=[];ruler.setPts([V(rx,0,0),V(rx,FY(top)+.2,0)]);
      for(let i=0;i<rLabs.length;i++){const m=i*step,ok=m<=top+1e-9;rLabs[i].visible=ok;if(ok){tk.push(V(rx-.12,FY(m),0),V(rx+.12,FY(m),0));rLabs[i].setText(i===0?'0':`${m} m`);rLabs[i].position.set(rx+.62,FY(m),0)}}
      rTicks.geometry.dispose();rTicks.geometry=new THREE.BufferGeometry().setFromPoints(tk);
      const H=M.fallSummary(fp).Hmax,up=P.uy>0;topMark.visible=topLab.visible=up;if(up){topMark.setPts([V(BALLX-.5,FY(H),0),V(rx,FY(H),0)]);topLab.position.set(BALLX-1,FY(H)+.3,0)}
      for(let i=0;i<strobes.length;i++){const ts=i+1,ok=ts<fp.at(-1).t,[s,l]=strobes[i];s.visible=l.visible=ok;if(ok){const y=M.at(fp,ts).y;s.position.set(BALLX,FY(y)+.24,-.35);l.setText(`${ts} s`);l.position.set(BALLX-.75,FY(y)+.24,-.35)}}
      board.frame(-3.6,11.4,.5,8.5,-1.2);if(P.board!=='off')board.set(P.board,fp.at(-1).t,fn,{p:'y'})}
    applyVis();place()}
  function place(){const s=sys();
    if(s==='car'){const c=M.car(P,t,lab.mode),X=RX(c.x);car.position.set(X,.06,0);
      aV.set(V(X,1.35,0),V(.085*c.v,0,0));aA.set(V(X,1.95,0),V(.32*c.a,0,0));
      for(let i=0;i<dots.length;i++){const k=i+1,ok=k<=t+1e-9&&k<=tEnd+1e-9;dots[i].visible=ok;if(ok)dots[i].position.x=RX(M.car(P,k,lab.mode).x)}
      if(P.board!=='off')board.draw(t);lab.state={t,x:c.x,v:c.v,a:c.a};return}
    if(s==='fall'){const q=M.at(fp,t),y=FY(q.y)+.24;ball.position.set(BALLX,y,0);fV.set(V(BALLX+.55,y,0),V(0,.07*q.v,0));fA.set(V(BALLX+1.05,y,0),V(0,.12*q.a,0));
      if(fpi){const g=M.at(fpi,t);gBall.position.set(BALLX,FY(g.y)+.2,-.75);gLab.position.set(BALLX-.85,FY(g.y)+.2,-.75)}
      if(P.board!=='off')board.draw(t);lab.state={t,y:q.y,v:q.v,a:q.a};return}
    const tr=M.trains(P,t),off=P.frame==='A'?tr.xA:0,fv=P.frame==='A'?P.vA:0;track.position.x=-off*SR;
    trA.position.set((tr.xA-off)*SR,0,.9);trB.position.set((tr.xB-off)*SR,0,-.9);
    const va=P.vA-fv,vb=P.vB-fv;lA.position.set(trA.position.x,1.35,.9);lB.position.set(trB.position.x,1.35,-.9);
    lA.setText(`A ${va>0?'+':''}${va} m/s`);lB.setText(`B ${vb>0?'+':''}${vb} m/s`);
    rvA.set(V(trA.position.x,1.0,.9),V(.06*va,0,0));rvB.set(V(trB.position.x,1.0,-.9),V(.06*vb,0,0));lab.state={t,...tr}}
  function setGraph(){const g=lab.graph;if(!P.graph||sys()==='rel'){g.show(false);return}
    if(sys()==='car')g.set([{key:'x',label:'x',unit:'m',color:'acc',range:M.ROAD},{key:'v',label:'v',unit:'m/s',color:'blue',range:()=>Math.max(P.u,Math.abs(M.car(P,tEnd,lab.mode).v),1)},{key:'a',label:'a',unit:'m/s²',color:'ok',range:6}],{title:'Car',window:Math.max(6,Math.ceil(tEnd))});
    else g.set([{key:'x',label:'y',unit:'m',color:'acc',range:()=>Math.max(P.h,M.fallIdeal(P).Hmax,1)},{key:'v',label:'v',unit:'m/s',color:'blue',range:()=>Math.max(Math.abs(P.uy),M.fallIdeal(P).vImp,1)},{key:'a',label:'a',unit:'m/s²',color:'ok',range:()=>P.g*1.2}],{title:'Ball',window:Math.max(6,Math.ceil(tEnd))});
    g.show(true)}
  function sample(){if(!P.graph||sys()==='rel')return;const st=lab.state;lab.graph.push(t,{x:sys()==='car'?st.x:st.y,v:st.v,a:st.a})}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(sys()==='fall'?330:180,.15,'triangle')}
  const endT=()=>sys()==='rel'?M.TREL:tEnd;
  layout();setGraph();
  const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),sg=v=>(v>0?'+':'')+f1(v);
  const inspect=[
    {obj:car,title:'Car',read:l=>{const c=M.car(P,t,l.mode);return[['time',`${f2(t)} s`],['position x',`${f1(c.x)} m`],['velocity v',`${f1(c.v)} m/s`],['acceleration a',`${f1(c.a)} m/s²`]]},
      note:l=>{const d=M.stopDist(P,l.mode);return d!=null?`Stopping distance from ${P.u} m/s: ${f1(d)} m${l.mode==='real'?', reaction time included':''}.`:'Velocity is the slope of the x–t graph; distance is the area under v–t.'}},
    {obj:ball,title:'Ball',read:()=>{const q=fp?M.at(fp,t):{y:P.h,v:P.uy,a:-P.g};return[['time',`${f2(t)} s`],['height',`${f1(q.y)} m`],['velocity (up +)',`${sg(q.v)} m/s`],['acceleration',`${f2(q.a)} m/s²`]]},
      note:l=>l.mode==='real'?'Air drag makes the acceleration smaller than g on the way down.':'Acceleration is −9.8 m/s² the whole time, even at the top where v = 0.'},
    {obj:gBall,title:'Same ball, no air',read:()=>{const q=fpi?M.at(fpi,t):{y:P.h,v:P.uy};return[['height',`${f1(q.y)} m`],['velocity (up +)',`${sg(q.v)} m/s`]]}},
    {obj:trA,title:'Train A',read:()=>{const fv=P.frame==='A'?P.vA:0,tr=M.trains(P,t);return[['position (ground)',`${f1(tr.xA)} m`],['velocity, ground frame',`${sg(P.vA)} m/s`],['velocity seen from your frame',`${sg(P.vA-fv)} m/s`],['velocity of B relative to A',`${sg(P.vB-P.vA)} m/s`]]}},
    {obj:trB,title:'Train B',read:()=>{const fv=P.frame==='A'?P.vA:0,tr=M.trains(P,t);return[['position (ground)',`${f1(tr.xB)} m`],['velocity, ground frame',`${sg(P.vB)} m/s`],['velocity seen from your frame',`${sg(P.vB-fv)} m/s`],['velocity of A relative to B',`${sg(P.vA-P.vB)} m/s`]]}}];
  return{layers:L,inspect,
    shots:{road:{pos:[0,6.6,18],target:[0,2.8,-1],fov:40},board:{pos:[0,4.8,13.5],target:[0,4,-2.2],fov:42,drift:.05},low:{pos:[-13,2.2,7.5],target:[-3,1,0],fov:44},
      tower:{pos:[1.6,5,19.5],target:[1.6,4.3,-.5],fov:40,drift:.06},towerSide:{pos:[-14,4.5,9],target:[-6,3.6,0],fov:44},
      rails:{pos:[0,7.5,13],target:[0,.3,0],fov:40},cab:{pos:[-5,2.2,6],target:[3,.6,-.4],fov:46}},
    onStep(s){lab.layersOn=s.layers;reset();setGraph()},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}if(k==='dots'){applyVis();return}
      const was=running;if(k==='mode')setGraph();if(was)go();else reset();setGraph()},
    action(id){if(id==='go')go();
      else if(id==='car'||id==='fall'||id==='rel'){P.sys=id;lab.layersOn=null;reset();setGraph()}
      else if(id==='board'){P.board={xt:'vt',vt:'off',off:'xt'}[P.board]||'xt';const was=running;layout();if(was)running=true}
      else if(id==='frame'){P.frame=P.frame==='A'?'ground':'A';place()}
      else if(id==='obj'){P.obj=P.obj==='ball'?'tt':'ball';const was=running;if(was)go();else reset()}},
    play(){if(!running||t>=endT())go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;t+=dt*(P.slow?.25:1);const E=endT();
      if(t>=E){t=E;running=false;lab.setPlaying(false);lab.beep(sys()==='fall'?120:90,.18)}place();sample()}}}

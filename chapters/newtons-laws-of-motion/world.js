// World: six small scenes for Newton's laws. A puck on ice, a braking bus with a bag and a hanging strap, a trolley with an
// a–F board, a catch with an F–t board, two skaters (or a gun and bullet) pushing apart, and two trolleys colliding.
// Every position comes from model.js; arrows are scaled and labelled with their values.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);

/** A flat drawing board for a y-against-x plot. Data → board coordinates with X(), Y(). */
function makePlot(){
  const g=new THREE.Group(),panel=box(1,1,.06,0xfffdf6,0,{shadow:false});g.add(panel);
  const ax=line(COL.ink),ay=line(COL.ink),lx=label('',{size:.52}),ly=label('',{size:.52}),lxm=label('',{size:.44}),lym=label('',{size:.44}),ttl=label('',{size:.62,color:'#e0662a'});
  g.add(ax,ay,lx,ly,lxm,lym,ttl);
  let R={px0:0,pw:1,py0:0,ph:1,z:0,x0:0,x1:1,y0:0,y1:1},D={xMax:1,yMax:1};
  const X=x=>R.px0+Math.min(Math.max(x,0),D.xMax)/D.xMax*R.pw,Y=y=>R.py0+Math.min(Math.max(y,0),D.yMax*1.04)/D.yMax*R.ph;
  return{group:g,X,Y,
    frame(x0,x1,y0,y1,z){R={px0:x0+1.15,pw:x1-x0-1.8,py0:y0+.8,ph:y1-y0-1.55,z,x0,x1,y0,y1};panel.scale.set(x1-x0,y1-y0,1);panel.position.set((x0+x1)/2,(y0+y1)/2,z)},
    axes(xMax,yMax,xl,yl,fx=v=>String(+(+v).toPrecision(3)),fy=fx){D={xMax,yMax};const z=R.z+.05;
      ax.setPts([V(R.px0,R.py0,z),V(R.px0+R.pw+.25,R.py0,z)]);ay.setPts([V(R.px0,R.py0,z),V(R.px0,R.py0+R.ph+.25,z)]);
      lx.setText(xl);lx.position.set(R.px0+R.pw*.5,R.py0-.45,z);ly.setText(yl);ly.position.set(R.px0+.55,R.py0+R.ph+.42,z);
      lxm.setText(fx(xMax));lxm.position.set(X(xMax),R.py0-.45,z);lym.setText(fy(yMax));lym.position.set(R.px0-.62,Y(yMax),z)},
    title(t){ttl.setText(t);ttl.position.set(R.px0+R.pw*.62,R.y1-.32,R.z+.05)},
    curve(color,o={}){const l=line(color,o);g.add(l);l.data=pts=>l.setPts(pts.map(([x,y])=>V(X(x),Y(y),R.z+.06)));return l},
    area(color){const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false}));g.add(m);
      m.data=pts=>{const p=[],z=R.z+.04,y0=Y(0);for(let i=0;i<pts.length-1;i++){const xa=X(pts[i][0]),xb=X(pts[i+1][0]),ya=Y(pts[i][1]),yb=Y(pts[i+1][1]);p.push(xa,y0,z,xa,ya,z,xb,yb,z,xa,y0,z,xb,yb,z,xb,y0,z)}
        m.geometry.dispose();m.geometry=new THREE.BufferGeometry();m.geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3))};return m},
    dot(color,r=.12){const d=ink(new THREE.SphereGeometry(r,16,12),{mat:fill(color,.5),shadow:false});g.add(d);d.at=(x,y)=>d.position.set(X(x),Y(y),R.z+.1);return d}}}

/** Momentum bars: one row per body, bars point left or right like the motion. */
function makeBars(rows){
  const g=new THREE.Group(),axis=line(COL.ink),items=[];g.add(axis);
  rows.forEach(r=>{const b=box(1,.36,.3,r.color,.25,{shadow:false,thr:60}),n=label(r.name,{size:.5,color:r.text||'#1d1b18'}),v=label('',{size:.46});g.add(b,n,v);items.push({b,n,v})});
  let C={x:0,y:0,z:0,max:4};const ry=i=>C.y+(rows.length-1-i)*.68;
  return{group:g,
    place(x,y,z,max=4){C={x,y,z,max};axis.setPts([V(x,y-.35,z),V(x,ry(0)+.35,z)]);items.forEach((o,i)=>o.n.position.set(x-max-1.15,ry(i),z))},
    set(vals,k,fmt){items.forEach((o,i)=>{const L=Math.max(-C.max,Math.min(C.max,vals[i]*k)),w=Math.max(Math.abs(L),.03);
      o.b.scale.x=w;o.b.position.set(C.x+(L<0?-w/2:w/2),ry(i),C.z);o.v.setText(fmt(vals[i]));o.v.position.set(C.x+(L<0?-w-.8:w+.8),ry(i),C.z+.05)})}}}

function makeTrolley(color,w=1.2,h=.42,d=.8){const g=new THREE.Group();const body=box(w,h,d,color,.25,{hull:.02});body.position.y=.18+h/2;g.add(body);
  for(const x of[-w*.33,w*.33])for(const z of[-d*.42,d*.42]){const wh=ink(new THREE.CylinderGeometry(.13,.13,.08,16),{mat:fill(COL.ink),thr:40});wh.rotation.x=Math.PI/2;wh.position.set(x,.13,z);g.add(wh)}
  g.userData.top=.18+h;return g}
function makeSkater(color){const g=new THREE.Group(),m=fill(color,.25);
  const legs=ink(new THREE.CylinderGeometry(.16,.2,.8,12),{mat:fill(0xf3efe4)});legs.position.y=.5;
  const body=ink(new THREE.CylinderGeometry(.24,.2,.75,14),{mat:m,hull:.02});body.position.y=1.25;
  const head=ink(new THREE.SphereGeometry(.2,18,12),{mat:fill(0xf3efe4)});head.position.y=1.85;
  const blade=box(.6,.04,.1,COL.ink);blade.position.y=.06;g.add(legs,body,head,blade);return g}
function makeIce(w,d){const g=new THREE.Group(),ice=box(w,.05,d,0xdcecf7);ice.position.y=.025;g.add(ice);
  const sh=[];for(let i=0;i<14;i++){const x=-w/2+.6+i*(w-1.2)/13;sh.push(V(x,.055,-d/2+.3),V(x+.5,.055,-d/2+.6))}
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sh),new THREE.LineBasicMaterial({color:0x8fb4cc})));return g}

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const L={puck:new THREE.Group(),bus:new THREE.Group(),cart:new THREE.Group(),catch:new THREE.Group(),pair:new THREE.Group(),collide:new THREE.Group()};
  for(const g of Object.values(L))root.add(g);
  const add=(grp,...o)=>{for(const x of o){grp.add(x);if(x.label)grp.add(x.label)}};

  // =============== 1. puck on ice (1 unit = 1 m) ===============
  const PX=xm=>-9+xm;
  add(L.puck,makeIce(19.6,2.6));
  {const tk=[];for(let m=0;m<=18;m+=2){tk.push(V(PX(m),.06,1.3),V(PX(m),.06,1.6));const l=label(m===0?'0':m===18?'18 m':String(m),{size:.45});l.position.set(PX(m),.25,1.95);L.puck.add(l)}
   L.puck.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:COL.ink})))}
  const puck=ink(new THREE.CylinderGeometry(.32,.32,.16,28),{mat:fill(0x33373d),hull:.04});L.puck.add(puck);
  const pDots=[];for(let i=0;i<12;i++){const d=ink(new THREE.CylinderGeometry(.09,.09,.02,14),{mat:fill(COL.acc2,.5),shadow:false,thr:60});d.position.y=.07;L.puck.add(d);pDots.push(d)}
  const pV=arrow(COL.blue,{text:'v'}),pF=arrow(COL.red,{text:'f'}),pPush=arrow(COL.acc2,{text:'push'});add(L.puck,pV,pF,pPush);
  const pTag=label('',{size:.62,color:'#2e9b5b'});pTag.position.set(0,2.6,0);L.puck.add(pTag);

  // =============== 2. bus braking (bus fixed in view, 0.9 units per metre) ===============
  const BS=.9,BY=.75;
  const bus=new THREE.Group();L.bus.add(bus);
  {const floor=box(9*BS,.14,2.2,0xf3efe4);floor.position.set(0,BY,0);bus.add(floor);
   const back=box(.12,2.5,2.2,COL.acc,.2);back.position.set(-4.5*BS,BY+1.25,0);bus.add(back);
   const part=box(.1,1.1,2.2,0xd8cfbb);part.position.set((M.WALL+.27)*BS,BY+.62,0);bus.add(part);
   const roof=box(9*BS,.12,2.2,COL.acc,.2);roof.position.set(0,BY+2.5,0);bus.add(roof);
   const nose=box(.8,1.4,2.2,COL.acc,.2);nose.position.set(4.1*BS,BY+.7,0);bus.add(nose);
   const glass=line(COL.ink);glass.setPts([V(4.5*BS,BY+1.4,1.1),V(3.85*BS,BY+2.45,1.1)]);bus.add(glass);
   const rail=line(COL.ink);rail.setPts([V(-4.4*BS,BY+2.2,-.6),V(3.4*BS,BY+2.2,-.6)]);bus.add(rail);
   for(const x of[-3,2.9])for(const z of[-1,1]){const w=ink(new THREE.CylinderGeometry(.42,.42,.25,20),{mat:fill(COL.ink),thr:40});w.rotation.x=Math.PI/2;w.position.set(x*BS,.42,z);bus.add(w)}
   const tag=label('partition',{size:.42});tag.position.set((M.WALL+.27)*BS,BY+1.45,1.2);bus.add(tag)}
  const road=new THREE.Group();L.bus.add(road);
  const dashes=[],posts=[];for(let i=0;i<14;i++){const d=box(1.2,.02,.12,0xffffff,0,{shadow:false});d.position.set(0,.01,1.9);road.add(d);dashes.push(d)}
  for(let i=0;i<4;i++){const p=ink(new THREE.CylinderGeometry(.06,.06,2.4,8),{thr:60});p.position.set(0,1.2,-2.6);road.add(p);posts.push(p)}
  {const asphalt=box(26,.02,3.4,0xd8d2c4,0,{shadow:false});asphalt.position.set(0,.005,.9);road.add(asphalt)}
  const bag=box(.5*BS,.5*BS,.6,COL.acc2,.3,{hull:.03});L.bus.add(bag);
  const strapPivot=new THREE.Group();strapPivot.position.set(-1.2,BY+2.2,-.6);L.bus.add(strapPivot);
  {const s=line(COL.ink);s.setPts([V(0,0,0),V(0,-.75,0)]);const ring=ink(new THREE.TorusGeometry(.13,.035,8,20),{mat:fill(COL.ok,.3),thr:60});ring.position.y=-.88;strapPivot.add(s,ring)}
  const plumb=line(0x9a917f,{dashed:true});plumb.setPts([V(-1.2,BY+2.2,-.6),V(-1.2,BY+1.2,-.6)]);L.bus.add(plumb);
  const thLab=label('',{size:.5,color:'#2e9b5b'});L.bus.add(thLab);
  const bVb=arrow(COL.blue,{text:'bus'}),bVg=arrow(COL.acc2,{text:'bag'});add(L.bus,bVb,bVg);
  const frameLab=label('',{size:.55});frameLab.position.set(0,4.6,0);L.bus.add(frameLab);

  // =============== 3. trolley + a–F board (2 units per metre) ===============
  const CX=xm=>-8+2*xm;
  {const bench=box(18,.12,1.4,0xe2dccd);bench.position.set(.4,-.0,0);L.cart.add(bench);const tk=[];for(let m=0;m<=8;m+=2){tk.push(V(CX(m),.07,.72),V(CX(m),.07,1));const l=label(m===0?'0':m===8?'8 m':String(m),{size:.42});l.position.set(CX(m),.25,1.3);L.cart.add(l)}
   L.cart.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:COL.ink})))}
  const trolley=makeTrolley(COL.acc);L.cart.add(trolley);
  const kgBlocks=[];for(let i=0;i<10;i++){const b=box(.32,.16,.32,0xb9b0a0,0,{thr:60});b.visible=false;trolley.add(b);kgBlocks.push(b)}
  const mLab=label('',{size:.55});L.cart.add(mLab);
  const cF=arrow(COL.acc2,{text:'F'}),cFr=arrow(COL.red,{text:'f'}),cA=arrow(COL.ok,{text:'a'});add(L.cart,cF,cFr,cA);
  const aF=makePlot();L.cart.add(aF.group);aF.frame(-5,5,2.2,8.4,-3);
  const aFideal=aF.curve(COL.acc,{dashed:false}),aFreal=aF.curve(COL.acc2),aFnow=aF.dot(COL.acc2,.15),runDots=[];
  for(let i=0;i<14;i++){const d=aF.dot(COL.acc,.1);d.visible=false;runDots.push(d)}
  const runs=[];

  // =============== 4. catch + F–t board (1.5 units per metre) ===============
  const HX=1.5,H0=1.6;
  const hands=new THREE.Group();L.catch.add(hands);
  {for(const z of[-.22,.22]){const mitt=box(.5,.55,.35,0xe8c39e,0,{hull:.02});mitt.position.set(H0+.25,1.5,z);hands.add(mitt)}
   const arm=ink(new THREE.CylinderGeometry(.1,.1,1.6,10),{mat:fill(0xe8c39e)});arm.rotation.z=Math.PI/2;arm.position.set(H0+1.25,1.5,0);hands.add(arm)}
  const ball=ink(new THREE.SphereGeometry(.2,24,16),{mat:fill(COL.red,.3),hull:.06});L.catch.add(ball);
  const stiffMark=line(0x9a917f,{dashed:true}),stiffLab=label('stiff hands stop here',{size:.42,color:'#7a705e'});L.catch.add(stiffMark,stiffLab);
  const kF=arrow(COL.acc2,{text:'F'}),kV=arrow(COL.blue,{text:'v'});add(L.catch,kF,kV);
  const slowLab=label('',{size:.5,color:'#7b4dff'});slowLab.position.set(-6,3,0);L.catch.add(slowLab);
  const Ft=makePlot();L.catch.add(Ft.group);Ft.frame(-5.5,6.5,3.2,8.8,-2.2);
  const ftStiff=Ft.curve(0x9a917f,{dashed:true}),ftArea=Ft.area(COL.ok),ftNow=Ft.curve(COL.acc),ftDot=Ft.dot(COL.acc2,.13);
  {const floor=line(COL.ink);floor.setPts([V(-9,.01,0),V(9,.01,0)]);L.catch.add(floor)}

  // =============== 5. pair: skaters or gun and bullet (0.5 units per metre) ===============
  const QS=.5;
  add(L.pair,makeIce(19.6,2.6));
  const sk1=makeSkater(COL.acc),sk2=makeSkater(COL.acc2);L.pair.add(sk1,sk2);
  const s1Lab=label('',{size:.5,color:'#7b4dff'}),s2Lab=label('',{size:.5,color:'#e0662a'}),hands2=line(COL.ink);L.pair.add(s1Lab,s2Lab,hands2);
  const sF1=arrow(COL.red,{text:'F on 1'}),sF2=arrow(COL.red,{text:'F on 2'}),sV1=arrow(COL.blue,{text:'v₁'}),sV2=arrow(COL.blue,{text:'v₂'});add(L.pair,sF1,sF2,sV1,sV2);
  const gunG=new THREE.Group();L.pair.add(gunG);
  {const t=makeTrolley(0xb9b0a0,1.6,.3,.9);gunG.add(t);const stock=box(.9,.35,.3,0x6b5a45);stock.position.set(-.3,.66,0);const barrel=ink(new THREE.CylinderGeometry(.07,.07,1.4,12),{mat:fill(0x4a4f57),thr:40});barrel.rotation.z=Math.PI/2;barrel.position.set(.75,.76,0);gunG.add(stock,barrel)}
  const bullet=ink(new THREE.SphereGeometry(.08,12,8),{mat:fill(0xc9a227,.4),shadow:false}),bTrail=line(COL.acc2,{dashed:true}),flash=ink(new THREE.SphereGeometry(.28,14,10),{mat:fill(0xffc24a,1),shadow:false});
  L.pair.add(bullet,bTrail,flash);const gLab=label('',{size:.5}),bLab=label('',{size:.5,color:'#e0662a'});L.pair.add(gLab,bLab);
  const gV=arrow(COL.blue,{text:'V'});add(L.pair,gV);
  const pBars=makeBars([{name:'p₁',color:COL.acc},{name:'p₂',color:COL.acc2},{name:'total',color:0xb9b0a0}]);L.pair.add(pBars.group);pBars.place(1.2,4.2,-1.6,4.2);

  // =============== 6. collision (1 unit per metre) ===============
  {const rails=[];for(const z of[-.32,.32])rails.push(V(-9.6,.03,z),V(9.6,.03,z));L.collide.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rails),new THREE.LineBasicMaterial({color:COL.ink})));
   const bed=box(19.4,.04,1.1,0xe2dccd,0,{shadow:false});bed.position.y=.0;L.collide.add(bed);for(const x of[-9.7,9.7]){const s=box(.2,.5,1.1,COL.ink);s.position.set(x,.25,0);L.collide.add(s)}}
  const trA=makeTrolley(COL.acc,.5,.36,.62),trB=makeTrolley(COL.acc2,.5,.36,.62);L.collide.add(trA,trB);
  const bump=[];for(const[t,s]of[[trA,1],[trB,-1]]){const spring=line(COL.ink);const pts=[];for(let i=0;i<=10;i++)pts.push(V(s*(.25+i*.005),.36+(i%2?.08:-.08),0));spring.setPts(pts);const pad=box(.05,.3,.5,0x3a3a3a,0,{shadow:false,thr:60});pad.position.set(s*.275,.36,0);t.add(spring,pad);bump.push({spring,pad})}
  const cLabA=label('',{size:.5,color:'#7b4dff'}),cLabB=label('',{size:.5,color:'#e0662a'});L.collide.add(cLabA,cLabB);
  const cVA=arrow(COL.blue,{text:'v_A'}),cVB=arrow(COL.blue,{text:'v_B'});add(L.collide,cVA,cVB);
  const cFlash=ink(new THREE.SphereGeometry(.35,14,10),{mat:fill(0xffc24a,.9),shadow:false});L.collide.add(cFlash);
  const cBars=makeBars([{name:'p_A',color:COL.acc},{name:'p_B',color:COL.acc2},{name:'total',color:0xb9b0a0}]);L.collide.add(cBars.group);cBars.place(1.2,3.4,-1.4,4.2);

  // =============== runner ===============
  let t=0,running=false,tEnd=3,bp=null,cp=null,pk=1;
  const sys=()=>P.sys,real=()=>lab.mode==='real';
  const TA=1,TC=2.4,THOLD=1;            // catch: 1 s approach, 2.4 s slow-motion contact, then hold
  function applyVis(){for(const[k,g]of Object.entries(L))g.visible=k===sys();
    const gun=P.pair==='gun';for(const o of[sk1,sk2,s1Lab,s2Lab,hands2,sF1,sF2,sV1,sV2,sF1.label,sF2.label,sV1.label,sV2.label])o.visible=!gun;
    for(const o of[gunG,bullet,bTrail,flash,gLab,bLab,gV,gV.label])o.visible=gun}
  function layout(){const s=sys();
    if(s==='puck')tEnd=M.puckEnd(P,lab.mode);
    else if(s==='bus'){bp=M.busPath(P,lab.mode);tEnd=bp.at(-1).t}
    else if(s==='cart'){tEnd=M.cartEnd(P,lab.mode);
      const n=Math.round(P.m*2)/2;kgBlocks.forEach((b,i)=>{const whole=i<Math.floor(n),half=i===Math.floor(n)&&n%1;b.visible=whole||!!half;if(b.visible){b.scale.set(1,half?.5:1,1);b.position.set(-.38+(i%3)*.38,trolley.userData.top+.08+Math.floor(i/3)*.17,0)}});
      const yMax=Math.max(10/P.m,2)*1.05;aF.axes(10,yMax,'F (N)','a (m/s²)');aFideal.data([[0,0],[10,10/P.m]]);
      aFreal.visible=real();if(real()){const f0=M.MU.cart*P.m*M.G;aFreal.data([[0,0],[Math.min(f0,10),0],[10,Math.max(0,(10-f0)/P.m)]])}
      aF.title(real()?'a = (F − μmg)/m':`a = F/m, slope 1/m = ${f2(1/P.m)}`);drawRuns()}
    else if(s==='catch'){tEnd=TA+TC+THOLD;const I=M.impulse(P),I0=M.impulse(P,M.T_STIFF),Tm=Math.max(P.tc,M.T_STIFF)*1.08,Fm=Math.max(I.Fpk,I0.Fpk)*1.08;
      Ft.axes(Tm*1000,Fm,'t (ms)','F (N)',v=>(+v).toFixed(0),v=>(+v).toFixed(0));
      const pulse=T=>{const a=[];for(let i=0;i<=80;i++){const q=T*i/80;a.push([q*1000,M.catchState(P,q,T).F])}return a};
      ftStiff.data(pulse(M.T_STIFF));ftNow.data(pulse(P.tc));ftArea.data([[0,0]]);Ft.title(`area = m u = ${f2(I.dp)} N s for both`);
      const sx=H0+M.impulse(P,M.T_STIFF).s*HX;stiffMark.setPts([V(sx,.9,0),V(sx,2.3,0)]);stiffLab.position.set(sx,2.6,0);
      slowLab.setText(`contact slowed down ×${(TC/P.tc).toFixed(0)}`)}
    else if(s==='pair'){tEnd=M.PAIR_T;const gun=P.pair==='gun';
      if(gun){const pm=P.mbul*P.vbul;pk=3.6/Math.max(pm,.1)}else{const pm=P.Fp*M.TP;pk=3.6/pm}
      const k1=Math.cbrt(P.m1/60),k2=Math.cbrt(P.m2/60);sk1.scale.setScalar(k1);sk2.scale.setScalar(k2)}
    else{cp=M.collidePath(P,lab.mode);tEnd=cp.at(-1).t;const pm=Math.max(Math.abs(P.c1*P.u1),Math.abs(P.c2*P.u2),Math.abs(P.c1*P.u1+P.c2*P.u2),.2);pk=3.6/pm;
      const springy=P.e>=.5;bump.forEach(b=>{b.spring.visible=springy;b.pad.visible=!springy});
      cLabA.setText(`A ${f1(P.c1)} kg`);cLabB.setText(`B ${f1(P.c2)} kg`)}
    applyVis();place()}
  function drawRuns(){const same=runs.filter(r=>r.m===P.m&&r.mode===lab.mode).slice(-runDots.length);runDots.forEach((d,i)=>{const r=same[i];d.visible=!!r;if(r)d.at(r.F,r.a)})}
  function place(){const s=sys();
    if(s==='puck'){const q=M.puck(P,t,lab.mode),X=PX(q.x);puck.position.set(X,.13,0);pV.set(V(X,.9,0),V(.8*q.v,0,0));
      pF.set(V(X,.4,.5),V(real()&&q.v>0?-1.2:0,0,0));pPush.set(V(X-1.6,.3,0),V(t<.25?1.1:0,0,0));
      pDots.forEach((d,i)=>{const k=i+1,ok=k<=t+1e-9&&k<=tEnd+1e-9;d.visible=ok;if(ok)d.position.x=PX(M.puck(P,k,lab.mode).x)});
      pTag.setText(real()?(q.v>0?'friction: net force backwards':'at rest: no force needed'):'net force = 0 → v stays the same');
      lab.state={x:q.x,v:q.v,a:q.a};return}
    if(s==='bus'){const q=M.at(bp,t),ground=P.frame!=='bus';
      // road scrolls under the fixed bus
      const sc=-q.xb*BS;dashes.forEach((d,i)=>{d.position.x=((i*2.4+sc)%33.6+33.6)%33.6-16.8});posts.forEach((p,i)=>{p.position.x=((i*9+sc)%36+36)%36-18});
      bag.position.set(q.d*BS,BY+.07+.25*BS,0);
      // strap: settles at tan θ = a/g while braking (shown smoothed, no swinging)
      const tau=.25,tS=M.T0+P.U/P.A,th0=Math.atan(P.A/M.G);let th=0;if(t>M.T0)th=th0*(1-Math.exp(-(Math.min(t,tS)-M.T0)/tau));if(t>tS)th*=Math.exp(-(t-tS)/tau);
      strapPivot.rotation.z=th;thLab.setText(`θ = ${f1(th*180/Math.PI)}°`);thLab.position.set(-1.2+Math.sin(th)*1.3,BY+.95,-.6);
      const vb=ground?q.vb:0,vg=ground?q.vg:q.vg-q.vb,k=.22;bVb.set(V(-2,BY+3.2,0),V(k*vb,0,0));bVg.set(V(q.d*BS,BY+1.15,.5),V(k*vg,0,0));
      bVb.label.setText(`bus ${f1(vb)} m/s`);bVg.label.setText(`bag ${f1(vg)} m/s`);bVb.label.visible=true;bVb.label.position.set(-2+Math.max(k*vb,0)+1,BY+3.55,0);
      frameLab.setText(ground?'speeds seen from the road':'speeds seen from inside the bus');
      lab.state=q;return}
    if(s==='cart'){const q=M.cart(P,t,lab.mode),X=CX(q.x);trolley.position.set(X,.06,0);
      mLab.setText(`m = ${f1(P.m)} kg`);mLab.position.set(X,trolley.userData.top+1.15,0);
      cF.set(V(X-.6-.25*P.F,.48,0),V(.25*P.F,0,0));cF.label.setText(`F = ${f1(P.F)} N`);cF.label.position.set(X-.6-.125*P.F,1.05,0);
      const fr=real()?Math.min(P.F,M.MU.cart*P.m*M.G):0;cFr.set(V(X+.1,.2,.55),V(-.25*fr,0,0));cFr.label.setText(`f = ${f2(fr)} N`);
      cA.set(V(X,trolley.userData.top+.55,0),V(.3*q.a,0,0));cA.label.setText(`a = ${f2(q.a)} m/s²`);
      aFnow.at(P.F,M.accCart(P,lab.mode));lab.state={x:q.x,v:q.v};return}
    if(s==='catch'){const tc=t-TA,ph=tc<0?0:tc<TC?1:2,tp=ph===0?0:Math.min(tc/TC,1)*P.tc,q=M.catchState(P,tp);
      const hx=H0+q.x*HX;hands.position.x=hx-H0;
      const bx=ph===0?H0-.2-(TA-t)*7.5:hx-.2;ball.position.set(bx,1.5,0);
      kV.set(V(bx-.1,2.15,0),V(.12*(ph===0?P.ub:q.v),0,0));kV.label.setText(`v = ${f1(ph===0?P.ub:q.v)} m/s`);
      const Fl=Math.min(q.F*.03,6);kF.set(V(hx,1.5,.65),V(Fl,0,0));kF.label.setText(`F on hands ${q.F.toFixed(0)} N`);
      slowLab.visible=ph===1;
      const n=40,pts=[];for(let i=0;i<=n;i++){const a=tp*i/n;pts.push([a*1000,M.catchState(P,a).F])}ftArea.data(pts);ftDot.at(tp*1000,q.F);ftDot.visible=ph>0;
      lab.state={phase:ph,t:tp,F:q.F,v:ph===0?P.ub:q.v};return}
    if(s==='pair'){if(P.pair==='gun'){const q=M.gun(P,t),gx=q.xg*QS;gunG.position.set(gx,.06,0);
        const bx=1.5+q.xb*QS;bullet.visible=bx<11;bullet.position.set(bx,.82,0);bTrail.setPts([V(1.5+gx,.82,0),V(Math.min(bx,11),.82,0)]);bTrail.visible=t<.6;flash.visible=t<.08;flash.position.set(1.55+gx,.82,0);
        gLab.setText(`gun ${f1(P.M)} kg`);gLab.position.set(gx,1.9,0);bLab.setText(`bullet ${(P.mbul*1000).toFixed(0)} g at ${P.vbul} m/s`);bLab.position.set(4.5,1.65,0);
        gV.set(V(gx-.2,2.4,0),V(-.6*M.recoil(P),0,0));gV.label.setText(`V = ${f2(M.recoil(P))} m/s`);
        const pa=-P.M*M.recoil(P),pb=P.mbul*P.vbul;pBars.set(t>0?[pa,pb,pa+pb]:[0,0,0],pk,v=>`${f2(v)}`);lab.state={};return}
      const q=M.skaters(P,t,lab.mode),x1=-.45+q.x1*QS,x2=.45+q.x2*QS;sk1.position.set(x1,.05,0);sk2.position.set(x2,.05,0);
      const pushing=t<=M.TP;hands2.visible=pushing;if(pushing)hands2.setPts([V(x1+.2,1.35,0),V(x2-.2,1.35,0)]);
      const fl=.008*P.Fp;sF1.set(V(x1,1.0,.6),V(pushing?-fl:0,0,0));sF2.set(V(x2,1.0,.6),V(pushing?fl:0,0,0));sF1.label.setText(`F = ${P.Fp} N`);sF2.label.setText(`F = ${P.Fp} N`);
      sV1.set(V(x1,2.45,0),V(.4*q.v1,0,0));sV2.set(V(x2,2.45,0),V(.4*q.v2,0,0));sV1.label.setText(`${f2(q.v1)} m/s`);sV2.label.setText(`${f2(q.v2)} m/s`);
      s1Lab.setText(`${P.m1} kg`);s1Lab.position.set(x1,.35,1.2);s2Lab.setText(`${P.m2} kg`);s2Lab.position.set(x2,.35,1.2);
      const pa=P.m1*q.v1,pb=P.m2*q.v2;pBars.set([pa,pb,pa+pb],pk,v=>`${f1(v)}`);lab.state=q;return}
    // collide
    const q=M.at(cp,t);trA.position.set(q.x1,.04,0);trB.position.set(q.x2,.04,0);
    cLabA.position.set(q.x1,1.35,0);cLabB.position.set(q.x2,1.35,0);
    cVA.set(V(q.x1,.95,.55),V(.8*q.v1,0,0));cVB.set(V(q.x2,.95,-.55),V(.8*q.v2,0,0));cVA.label.setText(`${f2(q.v1)} m/s`);cVB.label.setText(`${f2(q.v2)} m/s`);
    const h=cp.hit;cFlash.visible=!!h&&t>=h.t&&t<h.t+.15;if(h)cFlash.position.set((q.x1+q.x2)/2,.4,0);
    const pa=P.c1*q.v1,pb=P.c2*q.v2;cBars.set([pa,pb,pa+pb],pk,v=>`${f2(v)}`);lab.state=q}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||s==='catch'||(s==='pair'&&P.pair==='gun')){g.show(false);return}
    if(s==='puck')g.set([{key:'x',label:'x',unit:'m',color:'acc',range:M.PUCK_L},{key:'v',label:'v',unit:'m/s',color:'blue',range:3.2}],{title:'Puck',window:Math.max(6,Math.ceil(tEnd)),positive:true});
    else if(s==='bus')g.set([{key:'vb',label:'v bus',unit:'m/s',color:'blue',range:()=>P.U*1.05},{key:'vg',label:'v bag',unit:'m/s',color:'acc2',range:()=>P.U*1.05}],{title:'Seen from the road',window:Math.max(6,Math.ceil(tEnd)),positive:true});
    else if(s==='cart')g.set([{key:'x',label:'x',unit:'m',color:'acc',range:M.CART_L},{key:'v',label:'v',unit:'m/s',color:'blue',range:()=>Math.max(M.accCart(P,lab.mode)*tEnd,.5)}],{title:'Trolley',window:6,positive:true});
    else{const r=()=>Math.max(...(s==='pair'?[P.Fp*M.TP]:[Math.abs(P.c1*P.u1),Math.abs(P.c2*P.u2),Math.abs(P.c1*P.u1+P.c2*P.u2),.2]))*1.1;
      g.set([{key:'pa',label:s==='pair'?'p₁':'p_A',unit:'kg m/s',color:'acc',range:r},{key:'pb',label:s==='pair'?'p₂':'p_B',unit:'kg m/s',color:'acc2',range:r},{key:'pt',label:'total',unit:'kg m/s',color:'ink',range:r}],{title:'Momentum',window:Math.max(6,Math.ceil(tEnd))})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;const s=sys(),q=lab.state;
    if(s==='puck'||s==='cart')lab.graph.push(t,{x:q.x,v:q.v});else if(s==='bus')lab.graph.push(t,{vb:q.vb,vg:q.vg});
    else if(s==='pair'){const pa=P.m1*q.v1,pb=P.m2*q.v2;lab.graph.push(t,{pa,pb,pt:pa+pb})}else if(s==='collide'){const pa=P.c1*q.v1,pb=P.c2*q.v2;lab.graph.push(t,{pa,pb,pt:pa+pb})}}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(220,.12,'triangle')}
  function finish(){if(sys()==='cart'){runs.push({F:P.F,a:M.accCart(P,lab.mode),m:P.m,mode:lab.mode});drawRuns()}}
  layout();setGraph();
  const g1=v=>(+v).toFixed(1),g2=v=>(+v).toFixed(2);
  const inspect=[
    {obj:puck,title:'Puck',read:l=>{const q=M.puck(P,t,l.mode);return[['position',`${g1(q.x)} m`],['velocity',`${g2(q.v)} m/s`],['acceleration',`${g2(q.a)} m/s²`]]},
      note:l=>l.mode==='real'?'Ice friction is the only horizontal force, so the puck slows.':'After the push, no horizontal force acts, so the velocity stays the same (first law).'},
    {obj:bag,title:'Bag on the bus floor',read:()=>{const q=bp?M.at(bp,t):{vb:P.U,vg:P.U,d:M.BAG0};return[['bus speed (road frame)',`${g1(q.vb)} m/s`],['bag speed (road frame)',`${g1(q.vg)} m/s`],['bag speed seen from the bus',`${g1(q.vg-q.vb)} m/s`]]},
      note:()=>'Nothing pushes the bag backwards; the bus slows under it. Seen from inside, the bag seems to lurch forward.'},
    {obj:trolley,title:()=>`Trolley, ${g1(P.m)} kg`,read:l=>{const a=M.accCart(P,l.mode),fr=l.mode==='real'?Math.min(P.F,M.MU.cart*P.m*M.G):0;return[['applied force F',`${g1(P.F)} N`],['friction',`${g2(fr)} N`],['net force',`${g2(P.F-fr)} N`],['a = F_net / m',`${g2(a)} m/s²`]]}},
    {obj:ball,title:()=>`Ball, ${P.mb} kg`,read:()=>{const I=M.impulse(P);return[['speed before',`${P.ub} m/s`],['change in momentum',`${g2(I.dp)} kg m/s`],['contact time',`${P.tc} s`],['average force',`${I.Favg.toFixed(0)} N`]]},
      note:()=>'Same impulse either way: pulling the hands back stretches the time, so the force is smaller.'},
    {obj:sk1,title:()=>`Skater, ${P.m1} kg`,read:l=>{const q=lab.state?.v1!=null&&P.sys==='pair'?lab.state:{v1:0,v2:0};return[['velocity',`${g2(q.v1)} m/s`],['momentum',`${g1(P.m1*q.v1)} kg m/s`],['push felt',`${P.Fp} N`]]},note:()=>'Equal and opposite forces for the same time: equal and opposite momenta.'},
    {obj:sk2,title:()=>`Skater, ${P.m2} kg`,read:l=>{const q=lab.state?.v2!=null&&P.sys==='pair'?lab.state:{v1:0,v2:0};return[['velocity',`${g2(q.v2)} m/s`],['momentum',`${g1(P.m2*q.v2)} kg m/s`],['push felt',`${P.Fp} N`]]}},
    {obj:gunG,title:()=>`Gun, ${g1(P.M)} kg`,read:()=>[['bullet momentum',`${g2(P.mbul*P.vbul)} kg m/s`],['recoil speed V',`${g2(M.recoil(P))} m/s`],['gun momentum',`${g2(-P.M*M.recoil(P))} kg m/s`]],note:()=>'Total momentum is zero before and after firing.'},
    {obj:trA,title:()=>`Trolley A, ${g1(P.c1)} kg`,read:()=>{const q=cp?M.at(cp,t):{v1:P.u1};return[['velocity',`${g2(q.v1)} m/s`],['momentum',`${g2(P.c1*q.v1)} kg m/s`]]}},
    {obj:trB,title:()=>`Trolley B, ${g1(P.c2)} kg`,read:()=>{const q=cp?M.at(cp,t):{v2:P.u2};return[['velocity',`${g2(q.v2)} m/s`],['momentum',`${g2(P.c2*q.v2)} kg m/s`]]},note:()=>'During the hit each trolley pushes the other equally hard: the total momentum does not change.'}];
  return{layers:L,inspect,
    shots:{puck:{pos:[0,6.2,15],target:[0,.6,0],fov:40,portrait:{pos:[0,11,19],target:[0,.6,0],fov:62}},
      bus:{pos:[0,4.4,12.5],target:[0,2,0],fov:40,drift:.05},busSide:{pos:[-9,3.4,7.5],target:[-.5,1.8,0],fov:44},
      cart:{pos:[0,6.4,17.5],target:[0,3.6,-1.2],fov:40,drift:.06},
      catch:{pos:[0,5.6,16],target:[0,3.6,-.8],fov:40,drift:.05},
      pair:{pos:[0,5.2,15],target:[0,2,0],fov:40},collide:{pos:[0,5.8,14.5],target:[0,2,-.4],fov:42}},
    onStep(s){lab.layersOn=s.layers;reset();setGraph()},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}const was=running;if(was)go();else reset();setGraph()},
    action(id){if(id==='go')go();
      else if(L[id]){P.sys=id;reset();setGraph();lab.rig.go(id)}
      else if(id==='frame'){P.frame=P.frame==='bus'?'ground':'bus';place()}
      else if(id==='pairKind'){P.pair=P.pair==='gun'?'skaters':'gun';reset();setGraph()}
      else if(id==='clear'){runs.length=0;drawRuns()}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;t+=dt*(P.slow?.25:1);
      if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false);lab.beep(110,.15);place();sample();finish();return}place();sample()}}}

// World: six scenes for fluids. A gauge lowered into a tank beside a stacked pressure bar (pₐ + hρg), four joined vases
// of different shapes, a hydraulic car lift, a ball falling through oil to terminal velocity, three capillary tubes in a
// beaker (water rises, mercury falls) and two soap bubbles joined by a valve. Every number comes from model.js.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const cyl=(r,h,color,glow=.1,o={})=>ink(new THREE.CylinderGeometry(r,r,h,24),{mat:fill(color,glow),...o});
const see=(color,op=.3)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false});
const glassMat=()=>see(0xbcd6e6,.12);
const glassCyl=(r,h,open=true)=>ink(new THREE.CylinderGeometry(r,r,h,28,1,open),{mat:glassMat(),shadow:false});
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
const GREY='#7a705e';
const ORDER={liq:['water','sea','mercury'],cliq:['water','mercury'],ball:['copper','steel','glass']};
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
const circle=(R,n=48)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;p.push(V(Math.cos(a)*R,Math.sin(a)*R,0))}return p};

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);
  const names=['depth','vessels','lift','stokes','capillary','bubble'],L={};for(const n of names){L[n]=new THREE.Group();root.add(L[n])}
  const add=(g,...o)=>{for(const x of o){g.add(x);if(x.label)g.add(x.label)}};
  const floor=(g,w=16,y=0,d=4)=>{const f=box(w,.06,d,0xe2dccd,0,{shadow:false});f.position.y=y;g.add(f)};
  const note=(g,x,y,size=.48,color='#7b4dff')=>{const l=label('',{size,color});l.position.set(x,y,.3);g.add(l);return l};
  const txt=(g,t,x,y,size=.32,color=GREY)=>{const l=label(t,{size,color});l.position.set(x,y,.3);g.add(l);return l};

  // =============== 1. depth: tank 30 m deep drawn 0.25 units per metre ===============
  const DS=.25,DT=8,TX=-1.1;floor(L.depth);
  const tankMat=see(M.LIQ.water.color,.28),tank=new THREE.Mesh(new THREE.BoxGeometry(5,30*DS,1.6),tankMat);tank.position.set(TX,DT-15*DS,0);L.depth.add(tank);
  {const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5,30*DS+.4,1.6)),new THREE.LineBasicMaterial({color:COL.ink}));e.position.set(TX,DT-15*DS+.2,0);L.depth.add(e);
   const s=line(COL.blue);s.setPts([V(TX-2.5,DT,.81),V(TX+2.5,DT,.81)]);L.depth.add(s);
   const ru=line(COL.ink);ru.setPts([V(-4.1,DT,0),V(-4.1,DT-30*DS,0)]);L.depth.add(ru);
   for(let k=0;k<=30;k+=5){const t=line(COL.ink);t.setPts([V(-4.2,DT-k*DS,0),V(-4,DT-k*DS,0)]);L.depth.add(t);txt(L.depth,`${k} m`,-4.75,DT-k*DS)}}
  const probe=ink(new THREE.SphereGeometry(.2,20,14),{mat:fill(0xf2c14e,.2)});L.depth.add(probe);const cord=line(COL.ink);L.depth.add(cord);
  const pArr=[0,1,2,3].map(()=>{const a=arrow(COL.blue,{radius:.03,head:.16});L.depth.add(a);return a});
  const probeL=label('',{size:.42,color:'#2b7de9'});L.depth.add(probeL);
  const GX=3.1,GY=.6,GH=6.8;{const b=box(.75,GH,.2,0xf6f1e6,0,{shadow:false});b.position.set(GX,GY+GH/2,-.12);L.depth.add(b)}
  const barAir=box(.6,1,.24,0xb8b0a0,.1,{shadow:false,thr:60}),barLiq=box(.6,1,.24,COL.blue,.25,{shadow:false,thr:60});L.depth.add(barAir,barLiq);
  const barAirL=txt(L.depth,'air pₐ',GX-1.05,1),barLiqL=label('hρg',{size:.34,color:'#2b7de9'});L.depth.add(barLiqL);
  txt(L.depth,'pressure (× 10⁵ Pa)',GX,GY+GH+.45,.34);
  const gTicks=[];for(let i=0;i<8;i++){const t=line(COL.ink),tl=label('',{size:.28,color:GREY});L.depth.add(t,tl);gTicks.push({t,tl})}
  const gGh=line(COL.ink,{dashed:true}),gGhL=label('',{size:.32,color:GREY});gGh.visible=gGhL.visible=false;L.depth.add(gGh,gGhL);
  const dNote=note(L.depth,0,DT+1.05);
  const pmax=()=>{const k=M.LIQ[P.liq];return M.PA+k.rho*M.g*30},gStep=()=>P.liq==='mercury'?1e6:1e5,gy=p=>GY+p/pmax()*GH;

  // =============== 2. vases joined at the base: 10 units per metre ===============
  const VB=1,VH=4.6,VX={A:-5,B:-2.4,C:0,D:2.4},SL=30*Math.PI/180;floor(L.vessels,16);
  const water=()=>see(M.LIQ.water.color,.42);
  {const pipe=ink(new THREE.BoxGeometry(8.6,.5,.7),{mat:glassMat(),shadow:false});pipe.position.set(-1.6,VB-.25,0);L.vessels.add(pipe);const pw=new THREE.Mesh(new THREE.BoxGeometry(8.5,.42,.6),water());pw.position.copy(pipe.position);L.vessels.add(pw)}
  const vase={};
  vase.A=(()=>{const g=new THREE.Group(),gl=glassCyl(.9,VH),w=new THREE.Mesh(new THREE.CylinderGeometry(.86,.86,1,28),water());gl.position.y=VH/2;g.add(gl,w);return{g,w,fillTo(h){w.scale.y=Math.max(h,1e-3);w.position.y=h/2;w.visible=h>1e-3}}})();
  vase.B=(()=>{const g=new THREE.Group(),gl=glassCyl(.18,VH),w=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1,16),water());gl.position.y=VH/2;g.add(gl,w);return{g,w,fillTo(h){w.scale.y=Math.max(h,1e-3);w.position.y=h/2;w.visible=h>1e-3}}})();
  vase.C=(()=>{const g=new THREE.Group(),rb=.25,rt=1.1,gl=ink(new THREE.CylinderGeometry(rt,rb,VH,28,1,true),{mat:glassMat(),shadow:false}),w=new THREE.Mesh(new THREE.BufferGeometry(),water());gl.position.y=VH/2;g.add(gl,w);
    return{g,w,fillTo(h){w.visible=h>1e-3;if(!w.visible)return;w.geometry.dispose();w.geometry=new THREE.CylinderGeometry(rb+(rt-rb)*h/VH-.04,rb-.04,h,28);w.position.y=h/2}}})();
  vase.D=(()=>{const g=new THREE.Group(),arm=new THREE.Group(),Ls=VH/Math.cos(SL),gl=glassCyl(.18,Ls),w=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1,16),water());gl.position.y=Ls/2;arm.rotation.z=-SL;arm.add(gl,w);g.add(arm);
    return{g,w,fillTo(h){const l=h/Math.cos(SL);w.scale.y=Math.max(l,1e-3);w.position.y=l/2;w.visible=h>1e-3}}})();
  const vLab={};for(const k of'ABCD'){vase[k].g.position.set(VX[k],VB,0);L.vessels.add(vase[k].g);vLab[k]=label('',{size:.36,color:'#2b7de9'});vLab[k].position.set(VX[k]+(k==='D'?1.4:0),VB+VH+.55,.3);L.vessels.add(vLab[k])}
  const vLevel=line(COL.blue,{dashed:true}),vLevelL=label('',{size:.36,color:'#2b7de9'});L.vessels.add(vLevel,vLevelL);
  const vNote=note(L.vessels,-1,VB+VH+1.4);

  // =============== 3. hydraulic lift: 5 units per metre (widths kept visible) ===============
  const LS=5,SX=-3,BX=1.8,OIL=2.4,LB=.8;floor(L.lift,16);
  const oilMat=see(0xd9a43a,.45);
  {const pipe=ink(new THREE.BoxGeometry(5.4,.5,.6),{mat:glassMat(),shadow:false});pipe.position.set((SX+BX)/2,LB-.25,0);L.lift.add(pipe);const o=new THREE.Mesh(new THREE.BoxGeometry(5.3,.42,.5),oilMat);o.position.copy(pipe.position);L.lift.add(o)}
  const smallGl=glassCyl(1,1),smallOil=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,24),oilMat),bigGl=glassCyl(1,1),bigOil=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,32),oilMat);L.lift.add(smallGl,smallOil,bigGl,bigOil);
  const pistS=cyl(1,.12,0x5f6b73),rod=cyl(.04,1.3,0x5f6b73),handle=box(.7,.12,.2,0x3d4448),pistB=cyl(1,.14,0x5f6b73);L.lift.add(pistS,rod,handle,pistB);
  const car=new THREE.Group();{const b=box(1.9,.45,1,0xc8433a,.08),c=box(1.1,.4,.9,0xc8433a,.08),w1=cyl(.17,.12,0x2a2a2a),w2=w1.clone();b.position.y=.38;c.position.set(-.1,.8,0);w1.rotation.x=w2.rotation.x=Math.PI/2;w1.position.set(-.6,.17,.5);w2.position.set(.6,.17,.5);car.add(b,c,w1,w2)}L.lift.add(car);
  const F1a=arrow(COL.acc2,{text:' ',radius:.04,head:.2}),Wa=arrow(COL.acc2,{text:' ',radius:.05,head:.25});add(L.lift,F1a,Wa);
  const pIn=[0,1,2,3,4].map(()=>{const a=arrow(COL.blue,{radius:.025,head:.14});L.lift.add(a);return a});
  const liftL=label('',{size:.4,color:'#2b7de9'});liftL.position.set((SX+BX)/2,.2,.6);L.lift.add(liftL);const riseL=label('',{size:.38,color:'#e0662a'});L.lift.add(riseL);
  txt(L.lift,'widths drawn roughly to scale',(SX+BX)/2,-.45,.3);const magL=txt(L.lift,'',(SX+BX)/2,-.85,.3),volL=txt(L.lift,'',(SX+BX)/2,-1.25,.3);
  // the big piston moves A₁/A₂ times as far as the small one; at 1:100 that is invisible, so its rise is magnified by a stated factor
  const liftMag=l=>{let m=1;for(const o of[1,2,5,10,20,50,100,200,500,1000,2000])if(o/l.ratio<=.5+1e-9)m=o;return m};const lNote=note(L.lift,-.6,5.4);
  const rS=()=>Math.max(P.d1*.025,.08),rB=()=>P.d2*.025;

  // =============== 4. falling ball: 0.5 m of oil drawn 16 units per metre ===============
  const SS=16,YB=.4,YT=YB+M.TUBE_H*SS;floor(L.stokes,10);
  {const gl=glassCyl(.7,M.TUBE_H*SS+.5,false);gl.position.y=YB+(M.TUBE_H*SS+.5)/2;L.stokes.add(gl);const o=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,M.TUBE_H*SS,32),see(0xd9a43a,.32));o.position.y=YB+M.TUBE_H*SS/2;L.stokes.add(o);
   for(let k=0;k<=50;k+=10){const y=YT-k/100*SS,t=line(COL.ink);t.setPts([V(-.72,y,.1),V(-.45,y,.1)]);L.stokes.add(t);txt(L.stokes,`${k} cm`,-1.4,y)}}
  const ball=ink(new THREE.SphereGeometry(1,24,16),{mat:fill(M.BALL.copper.color,.2)});L.stokes.add(ball);
  const netA=arrow(COL.acc2,{text:'weight − upthrust',radius:.035,head:.2}),dragA=arrow(COL.acc,{text:'drag 6πηrv',radius:.035,head:.2});add(L.stokes,netA,dragA);
  const tL=label('',{size:.4});L.stokes.add(tL);txt(L.stokes,'ball drawn larger',1.6,YB+.3,.3);
  const sGh=line(COL.ink,{dashed:true}),sGhL=label('',{size:.32,color:GREY});sGh.visible=sGhL.visible=false;L.stokes.add(sGh,sGhL);
  const s4=line(COL.ok),s4L=label('real ball at 4 s',{size:.32,color:'#2e9b5b'});s4.visible=s4L.visible=false;L.stokes.add(s4,s4L);
  const sNote=note(L.stokes,0,YT+1.1);
  const rBall=()=>.06+.05*P.sr;

  // =============== 5. capillary tubes: 1 unit per cm upward; tube widths drawn wider ===============
  const CS=2,CX=[-3,0,3.5],CY0=.6,CTOP=11;floor(L.capillary,14);
  const beakMat=see(M.LIQ.water.color,.35),beak=new THREE.Mesh(new THREE.BoxGeometry(10,CS,2),beakMat);beak.position.set(0,CS/2,0);L.capillary.add(beak);
  {const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10,CS+.6,2)),new THREE.LineBasicMaterial({color:COL.ink}));e.position.set(0,(CS+.6)/2,0);L.capillary.add(e)}
  const outLev=line(COL.blue,{dashed:true});outLev.setPts([V(-5,CS,1.02),V(5,CS,1.02)]);L.capillary.add(outLev);
  const tubes=CX.map((x,i)=>{const gl=glassCyl(1,1),col=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,20),see(M.LIQ.water.color,.7)),men=line(COL.ink),hl=label('',{size:.36,color:'#7b4dff'}),rl=label('',{size:.3,color:GREY});
    L.capillary.add(gl,col,men,hl,rl);return{x,k:[1,2,4][i],gl,col,men,hl,rl}});
  txt(L.capillary,'tube widths not to scale; heights true (1 square = 1 cm)',0,-.45,.3);
  const cGh=line(COL.ink,{dashed:true}),cGhL=label('',{size:.32,color:GREY});cGh.visible=cGhL.visible=false;L.capillary.add(cGh,cGhL);
  const cNote=note(L.capillary,0,CTOP+.8);
  const tubeR=rmm=>Math.min(.1+.17*rmm,1.5);

  // =============== 6. soap bubbles: 0.7 units per cm ===============
  const BU=.7,TY=3.6,TE=2;floor(L.bubble,18);
  {const tb=glassCyl(M.TUBE_A*BU,2*TE);tb.rotation.z=Math.PI/2;tb.position.y=TY;L.bubble.add(tb);const st=cyl(.12,TY-.3,0x8a8070);st.position.set(0,(TY-.3)/2,0);L.bubble.add(st)}
  const valve=box(.5,.6,.5,0x3d4448);valve.position.set(0,TY,0);const vh=box(.1,.8,.1,COL.red,.2);vh.position.set(0,TY+.6,0);L.bubble.add(valve,vh);
  const mkB=side=>{const g=new THREE.Group(),s=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),see(0xbfe3ff,.25)),rim=line(COL.acc),film=new THREE.Mesh(new THREE.CircleGeometry(M.TUBE_A*BU,24),see(0xbfe3ff,.5)),pl=label('',{size:.38,color:'#7b4dff'}),rl=label('',{size:.32,color:GREY});
    film.rotation.y=Math.PI/2;g.add(s,rim,film);L.bubble.add(g,pl,rl);return{side,g,s,rim,film,pl,rl}};
  const BL=mkB(-1),BR=mkB(1);
  const flowA=arrow(COL.blue,{text:'air',radius:.04,head:.2});add(L.bubble,flowA);
  const bNote=note(L.bubble,0,TY+4.4);

  // =============== runner ===============
  let t=0,running=false,tEnd=2.5,R1=P.r1,R2=P.r2,done=false,valveOpen=false;const sys=()=>P.sys;
  function layout(){for(const n of names)L[n].visible=n===sys();const s=sys();
    if(s==='depth'){tankMat.color.setHex(M.LIQ[P.liq].color);const st=gStep();for(let i=0;i<8;i++){const v=st*(i+1),on=v<=pmax();gTicks[i].t.visible=gTicks[i].tl.visible=on;if(!on)continue;const y=gy(v);gTicks[i].t.setPts([V(GX+.38,y,.1),V(GX+.55,y,.1)]);gTicks[i].tl.setText(String(v/1e5));gTicks[i].tl.position.set(GX+.85,y,.1)}tEnd=2.5}
    else if(s==='vessels')tEnd=2.5;
    else if(s==='lift'){const rs=rS(),rb=rB(),hs=3.8-LB,hb=3.4-LB;smallGl.scale.set(rs,hs,rs);smallGl.position.set(SX,LB+hs/2,0);bigGl.scale.set(rb,hb,rb);bigGl.position.set(BX,LB+hb/2,0);pistS.scale.set(rs*.97,1,rs*.97);pistB.scale.set(rb*.97,1,rb*.97);car.visible=P.mc>0;Wa.visible=P.mc>0;tEnd=2.5}
    else if(s==='stokes'){ball.userData.mesh.material.color.setHex(M.BALL[P.ball].color);ball.scale.setScalar(rBall());const st=M.stokes(P);tEnd=Math.min((M.TUBE_H-.002)/st.vt+st.tau,45)}
    else if(s==='capillary'){const k=M.LIQ[P.cliq];beakMat.color.setHex(k.color);for(const tb of tubes){const rv=tubeR(P.r*tb.k),h=CTOP-CY0;tb.gl.scale.set(rv,h,rv);tb.gl.position.set(tb.x,CY0+h/2,0);tb.col.material.color.setHex(k.color);tb.rl.setText(`r = ${f2(P.r*tb.k)} mm`);tb.rl.position.set(tb.x,-1,.3)}tEnd=2.2}
    else{R1=P.r1;R2=P.r2;tEnd=Math.abs(P.r1-P.r2)<1e-9?2:30}
    setGraph();place()}
  function place(){const s=sys(),u=running||t>0?ease(t/2.5):1;
    if(s==='depth'){const h=P.h*u,y=DT-h*DS,d=M.depth(P,h);probe.position.set(TX,y,0);cord.setPts([V(TX,DT+.6,0),V(TX,y+.2,0)]);
      const L0=.2+.45*d.pabs/pmax();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([ax,ay],i)=>pArr[i].set(V(TX+ax*(.24+L0),y+ay*(.24+L0),.2),V(-ax*L0,-ay*L0,0)));
      probeL.setText(`${f3(d.pabs/1e5)} × 10⁵ Pa`);probeL.position.set(TX+1.7,y+.45,.5);
      const ha=M.PA/pmax()*GH,hl=Math.max(d.pg/pmax()*GH,.005);barAir.scale.y=ha;barAir.position.set(GX,GY+ha/2,0);barLiq.scale.y=hl;barLiq.position.set(GX,GY+ha+hl/2,0);barLiq.visible=d.pg>0;
      barAirL.position.set(GX-1.05,GY+ha/2,.3);barLiqL.position.set(GX-1.05,GY+ha+Math.max(hl/2,.25),.3);barLiqL.visible=d.pg>0;
      dNote.setText(`${M.LIQ[P.liq].name}, ${f1(h)} m down: ${f2(d.atm)} atm`);lab.state={hNow:h};return}
    if(s==='vessels'){const h=P.Hv*.1*u;for(const k of'ABCD')vase[k].fillTo(h);const pv=M.LIQ.water.rho*M.g*P.Hv*u/100;
      for(const k of'ABCD')vLab[k].setText(`base: ${f2(pv/1e3)} kPa`);vLevel.setPts([V(-6,VB+h,.95),V(5.3,VB+h,.95)]);vLevelL.setText(`H = ${Math.round(P.Hv*u)} cm`);vLevelL.position.set(-6.9,VB+h,.6);vLevel.visible=vLevelL.visible=h>.01;
      vNote.setText('same height, same pressure at every base');lab.state={u};return}
    if(s==='lift'){const l=M.lift(P),mg=liftMag(l),ds=M.STROKE*u*LS,db=l.rise*u*LS*mg,ys=OIL-ds,yb=OIL+db,rs=rS(),rb=rB();
      smallOil.scale.set(rs*.95,ys-LB,rs*.95);smallOil.position.set(SX,(ys+LB)/2,0);bigOil.scale.set(rb*.96,yb-LB,rb*.96);bigOil.position.set(BX,(yb+LB)/2,0);
      pistS.position.set(SX,ys+.06,0);rod.position.set(SX,ys+.12+.65,0);handle.position.set(SX,ys+1.36,0);pistB.position.set(BX,yb+.07,0);car.position.set(BX,yb+.14,0);
      const fr=l.W>0?l.F1/l.W:0;F1a.set(V(SX,ys+1.42+.35+Math.max(1.3*fr,.35),0),V(0,-Math.max(1.3*fr,.35),0));F1a.label.setText(`F₁ = ${f1(l.F1)} N`);F1a.label.position.set(SX-1.1,ys+2.2,.3);
      Wa.set(V(BX+1.25,yb+1.5,0),V(0,-1.3,0));Wa.label.setText(`W = ${Math.round(l.W)} N`);
      const pts=[[SX,ys-.3,0,1],[BX,yb-.3,0,1],[SX+1.2,LB-.25,0,-1],[BX-1.6,LB-.25,0,-1],[(SX+BX)/2,LB-.25,1,0]];pts.forEach(([x,y,ax,ay],i)=>{pIn[i].visible=l.P>0;pIn[i].set(V(x,y,.35),V(ax*.32,ay*.32,0))});
      liftL.setText(l.P>0?`p = ${f2(l.P/1e3)} kPa everywhere in the oil`:'no load');riseL.setText(`car up ${f2(l.rise*1e3*u)} mm`);riseL.position.set(BX+1.9,yb+.9,.3);
      lNote.setText(`push ${f1(M.STROKE*100*u)} cm down, car up ${f2(l.rise*1e3*u)} mm`);magL.visible=mg>1;magL.setText(`the car’s rise is drawn ${mg}× larger so you can see it`);
      volL.setText(`oil pushed out = oil pushed in: ${f1(l.a1*1e4)} cm² × ${f1(M.STROKE*100*u)} cm = ${f1(l.a2*1e4)} cm² × ${f2(l.rise*100*u)} cm`);lab.state={u,carRise:db,mag:mg};return}
    if(s==='stokes'){const st=M.stokes(P),tt=running||t>0?t:0,x=Math.min(st.x(tt),M.TUBE_H-.002),v=st.v(tt),rv=rBall(),y=Math.max(YT-x*SS-rv,YB+rv);ball.position.set(0,y,0);
      netA.set(V(.55+rv,y,.2),V(0,-1,0));const dl=st.vt>0?v/st.vt:0;dragA.set(V(-.55-rv,y,.2),V(0,dl,0));netA.label.position.set(2.2,y-.6,.3);dragA.label.position.set(-2.2,y+(dl>.02?dl+.3:.3),.3);
      tL.setText(`t = ${f1(tt)} s, v = ${f2(v*100)} cm/s`);tL.position.set(2.4,y+.5,.3);
      if(tt>=4&&!s4.visible&&x<M.TUBE_H-.003){s4.setPts([V(-.9,y,.75),V(.9,y,.75)]);s4L.position.set(2.1,y-.05,.5);s4.visible=s4L.visible=true}
      sNote.setText(st.Re>1?`Re = ${f1(st.Re)}: too fast for Stokes’ law to be exact`:`${M.BALL[P.ball].name}, r = ${f1(P.sr)} mm: v_t = ${f2(st.vt*100)} cm/s`);lab.state={t:tt};return}
    if(s==='capillary'){const k=M.LIQ[P.cliq],uu=running||t>0?ease(t/2):1;
      for(const tb of tubes){const h=M.capillary(P,P.r*tb.k).h*100*uu,rv=tubeR(P.r*tb.k)*.92,top=CS+h,a=.45*rv*(k.th<90?1:-1);
        const ybot=CY0,ytop=k.th<90?top:top+a;tb.col.scale.set(rv,Math.max(ytop-ybot,.01),rv);tb.col.position.set(tb.x,(ytop+ybot)/2,0);
        const pts=[];for(let i=0;i<=16;i++){const xx=-1+i/8;pts.push(V(tb.x+xx*rv,top+a*xx*xx,.95))}tb.men.setPts(pts);
        tb.hl.setText(h>=0?`up ${f2(h)} cm`:`down ${f1(-h*10)} mm`);tb.hl.position.set(tb.x+(tb.k===4?0:0),h>=0?top+.75:CS+.65,.4)}
      cNote.setText(k.th<90?`water wets glass: it climbs (h ∝ 1/r)`:`mercury: θ = ${k.th}°, it is pushed down`);lab.state={};return}
    // bubbles
    const a=M.TUBE_A*BU;for(const B of[BL,BR]){const R=B===BL?R1:R2,cap=R==null,Rv=(cap?0:R)*BU,cx=B.side*(TE+(cap?0:Math.sqrt(Math.max(Rv*Rv-a*a,0))));
      B.s.visible=B.rim.visible=!cap;B.film.visible=cap;B.g.position.set(cx,TY,0);if(!cap){B.s.scale.setScalar(Rv);B.rim.setPts(circle(Rv));}else B.film.position.set(B.side*TE-cx,0,0);
      const Rnow=cap?(B===BL?R2:R1):R;B.pl.setText(`Δp = ${f1(M.soapExcess(Rnow))} Pa`);B.pl.position.set(cx+(cap?B.side*.6:0),TY+(cap?.9:0),.5+Rv);B.rl.setText(cap?'film left on the tube':`R = ${f2(R)} cm`);B.rl.position.set(cx+(cap?B.side*.6:0),TY-(cap?.9:Rv+.45),.5)}
    vh.rotation.z=valveOpen?Math.PI/2:0;vh.position.set(valveOpen?.4:0,TY+(valveOpen?.3:.6),0);
    const flowing=valveOpen&&!done&&R1!=null&&R2!=null&&Math.abs(R1-R2)>1e-6;flowA.visible=flowing;flowA.label.visible=flowing;if(flowing){const d=R1<R2?1:-1;flowA.set(V(-d*.9,TY+.7,.3),V(d*1.8,0,0))}
    bNote.setText(!valveOpen?'valve shut':done?'all the air ends up in one bubble':Math.abs(P.r1-P.r2)<1e-9?'equal bubbles: balanced, but the balance is unstable':'air flows from the small bubble to the big one');
    lab.state={R1:R1==null?(R2):R1,R2:R2==null?R1:R2}}
  function setGraph(){const g=lab.graph,s=sys();if(!P.graph||!(s==='depth'||s==='stokes')){g.show(false);return}
    if(s==='depth')g.set([{key:'p',label:'p',unit:'× 10⁵ Pa',color:'blue',range:()=>pmax()/1e5}],{title:'Pressure against depth: a straight line from pₐ',window:Math.max(P.h,1),positive:true,xlabel:'depth (m)'});
    else{const st=M.stokes(P);g.set([{key:'v',label:'v',unit:'cm/s',color:'acc',range:()=>st.vt*100*1.1}],{title:'Speed against time: it levels off at v_t',window:st.tau*6e3,positive:true,xlabel:'t (ms)'})}
    g.show(true)}
  function sample(){if(!lab.graph.on)return;if(sys()==='depth'&&t<=2.5){const h=P.h*ease(t/2.5);lab.graph.push(h,{p:M.depth(P,h).pabs/1e5})}}
  function fillStokesGraph(){if(!lab.graph.on||sys()!=='stokes')return;const st=M.stokes(P);for(let i=0;i<=90;i++){const tt=st.tau*6*i/90;lab.graph.push(tt*1e3,{v:st.v(tt)*100})}}
  function reset(){t=0;running=false;done=false;valveOpen=false;s4.visible=s4L.visible=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle');if(sys()==='bubble')valveOpen=true;fillStokesGraph()}
  function clearGhosts(){gGh.visible=gGhL.visible=sGh.visible=sGhL.visible=cGh.visible=cGhL.visible=false}
  function ghost(gk,v){if(gk.kind==='pg'){const y=gy(M.PA+v*1e5);gGh.setPts([V(GX-.5,Math.min(y,GY+GH+.3),.3),V(GX+.5,Math.min(y,GY+GH+.3),.3)]);gGhL.setText(`your guess ${v} × 10⁵ Pa${y>GY+GH?' (off the bar)':''}`);gGhL.position.set(GX-2.1,Math.min(y,GY+GH+.3)+.3,.5);gGh.visible=gGhL.visible=true}
    else if(gk.kind==='vt'){const y=YT-Math.min(v*4/100,M.TUBE_H)*SS;sGh.setPts([V(-.9,y,.75),V(.9,y,.75)]);sGhL.setText(`your guess: here at 4 s`);sGhL.position.set(-2.4,y-.05,.5);sGh.visible=sGhL.visible=true}
    else if(gk.kind==='h'){const tb=tubes[0],y=CS+v,rv=tubeR(P.r);cGh.setPts([V(tb.x-rv-.4,y,1),V(tb.x+rv+.4,y,1)]);cGhL.setText(`your guess ${Math.abs(v)<1?f1(v*10)+' mm':f2(v)+' cm'}`);cGhL.position.set(tb.x-1.9,y+.3,.5);cGh.visible=cGhL.visible=true}}
  lab.state={};layout();
  const inspect=[
    {obj:probe,title:'Pressure gauge',read:l=>{const h=l.state?.hNow??P.h,d=M.depth(P,h);return[['depth',`${f1(h)} m`],['liquid',`${M.LIQ[P.liq].name}, ${M.LIQ[P.liq].rho} kg/m³`],['hρg',`${f3(d.pg/1e5)} × 10⁵ Pa`],['pₐ + hρg',`${f3(d.pabs/1e5)} × 10⁵ Pa`]]},note:()=>'The arrows are equal: at a point, pressure pushes the same way in every direction.'},
    ...['A','B','C','D'].map(k=>({obj:vase[k].g,title:`Vase ${k}`,read:()=>[['water height',`${P.Hv} cm`],['pressure at the base',`${f2(M.vase(P)/1e3)} kPa`]],note:()=>'Same height of water, same pressure at the base, whatever the shape.'})),
    {obj:pistS,title:'Small piston',read:()=>{const l=M.lift(P);return[['diameter',`${P.d1} cm`],['area',`${f1(l.a1*1e4)} cm²`],['push needed',`${f1(l.F1)} N`],['moves',`${M.STROKE*100} cm`]]}},
    {obj:car,title:'Car on the big piston',read:()=>{const l=M.lift(P);return[['mass',`${P.mc} kg`],['weight',`${Math.round(l.W)} N`],['piston area',`${f1(l.a2*1e4)} cm²`],['rises',`${f2(l.rise*1e3)} mm`]]},note:()=>'Force × distance is the same on both pistons.'},
    {obj:ball,title:()=>`${M.BALL[P.ball].name[0].toUpperCase()+M.BALL[P.ball].name.slice(1)} ball`,read:l=>{const s=M.stokes(P),v=s.v(l.state?.t??0);return[['radius',`${P.sr} mm`],['density',`${s.rs} kg/m³`],['oil',`η = ${P.eta} Pa s, ${M.OIL_RHO} kg/m³`],['v now',`${f2(v*100)} cm/s`],['v_t',`${f2(s.vt*100)} cm/s`],['Re',f2(s.Re)]]}},
    {obj:tubes[0].gl,title:'First tube',read:()=>{const c=M.capillary(P);return[['radius',`${P.r} mm`],['liquid',M.LIQ[P.cliq].name],['S',`${c.S} N/m`],['θ',`${c.th}°`],['h',`${f2(c.h*100)} cm`]]}},
    {obj:BL.s,title:'Left bubble',read:l=>{const R=l.state?.R1??P.r1;return[['R',`${f2(R)} cm`],['Δp = 4S/R',`${f1(M.soapExcess(R))} Pa`]]}},
    {obj:BR.s,title:'Right bubble',read:l=>{const R=l.state?.R2??P.r2;return[['R',`${f2(R)} cm`],['Δp = 4S/R',`${f1(M.soapExcess(R))} Pa`]]}}];
  return{layers:L,inspect,
    shots:{depth:{pos:[-.2,4.6,13],target:[-.3,4.5,0],fov:46,drift:.04,portrait:{pos:[-.2,4.6,18],target:[-.3,4.9,0],fov:62}},
      vessels:{pos:[-.6,3.6,12],target:[-.6,3,0],fov:46,drift:.04,portrait:{pos:[-.6,3.6,20],target:[-.6,3.6,0],fov:62}},
      lift:{pos:[-.4,3,10.5],target:[-.4,2.4,0],fov:46,drift:.05,portrait:{pos:[-.4,3,15],target:[-.4,2.8,0],fov:62}},
      stokes:{pos:[.3,4.8,12],target:[.2,4.7,0],fov:46,drift:.04,portrait:{pos:[.3,4.8,15],target:[.2,5.1,0],fov:62}},
      capillary:{pos:[0,5.6,15.5],target:[0,5.2,0],fov:46,drift:.04,portrait:{pos:[0,5.6,21],target:[0,5.7,0],fov:62}},
      bubble:{pos:[0,3.8,15],target:[0,3.6,0],fov:46,drift:.04,portrait:{pos:[0,3.8,19],target:[0,4,0],fov:62}}},
    onStep(){clearGhosts();reset()},
    onPredict(s,pick){clearGhosts();const gk=s.predict?.ghost;if(!gk||typeof pick!=='number'||pick<0||gk.vals[pick]==null)return;ghost(gk,gk.vals[pick])},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();fillStokesGraph();return}clearGhosts();if(running||t>0)go();else reset()},
    action(id){if(id==='go')go();else if(ORDER[id]){const o=ORDER[id];P[id]=o[(o.indexOf(P[id])+1)%o.length];clearGhosts();go()}
      else if(L[id]){P.sys=id;clearGhosts();reset();lab.rig.go(id)}},
    play(){if(!running||t>=tEnd)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;const d=dt*(P.slow?.25:1);t+=d;
      if(sys()==='bubble'&&valveOpen&&!done){const a=M.TUBE_A;let v1=R1**3,v2=R2**3;const dp=M.soapExcess(R1)-M.soapExcess(R2);if(Math.abs(dp)<1e-9)done=true;else{const q=.05*dp*d;v1-=q;v2+=q;R1=Math.cbrt(Math.max(v1,0));R2=Math.cbrt(Math.max(v2,0))}
        if(R1<=a||R2<=a){const Rf=M.bubbleFinal(P);if(R1<=a){R1=null;R2=Rf}else{R2=null;R1=Rf}done=true;t=tEnd}}
      if(t>=tEnd){t=tEnd;running=false;lab.setPlaying(false)}place();sample()}}}

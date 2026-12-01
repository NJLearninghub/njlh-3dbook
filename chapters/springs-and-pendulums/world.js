// World: two set-ups side by side, A (blue, the reference) and B (orange, the one you change), so a period ratio can be
// seen as "A bounces twice while B bounces once". Springs hang (or slide on a table) as one spring, two in series or two
// side by side; pendulums can ride in a lift; a third scene shakes the top of a spring to show resonance against the
// theory curve. Every period on screen is also timed from the motion itself (upward zero crossings).
import * as THREE from 'three';
import {ink,fill,hatch,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const GREY='#7a705e',BLUE='#2b7de9',ORANGE='#e0662a';
const f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2),f3=v=>(+v).toFixed(3);
const CFG={vert:'one spring',hor:'on a table',series:'two in series',parallel:'two side by side'};
// springs: 10 world units per metre; big static stretches are drawn shortened (soft limit SM)
const S=10,SM=4.5,CEIL=9.6,NAT1=1.8,NATS=1.2,TY=1.0;
const sagDraw=m=>SM*Math.tanh(m*S/SM);
// pendulums: 2.8 units per metre
const SP=2.8,PY=8.4,PXA=-4.4,PXB=2.6;
// resonance: 12 units per metre
const SR=12,RX=-3.2,RT=8.6,RNAT=3.0;
class Helix extends THREE.Curve{constructor(r,n){super();this.r=r;this.n=n}
  getPoint(t,o=new THREE.Vector3()){const e=.06,u=Math.min(Math.max((t-e)/(1-2*e),0),1),a=u*Math.PI*2*this.n,r=t<e||t>1-e?0:this.r;return o.set(t,r*Math.cos(a),r*Math.sin(a))}}
const HGEO=new THREE.TubeGeometry(new Helix(.2,10),220,.03,6);
const coil=parent=>{const g=new THREE.Group(),m=new THREE.Mesh(HGEO,fill(COL.ink));m.castShadow=true;g.add(m);parent.add(g);return g};

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const SC={spring:new THREE.Group(),pend:new THREE.Group(),res:new THREE.Group()};for(const g of Object.values(SC))root.add(g);
  {const f=ink(new THREE.BoxGeometry(18,.06,4),{mat:fill(0xe2dccd),shadow:false});f.position.y=-.01;root.add(f)}  // top at y=.02, clear of the stage sheet at y=0

  // ---------- spring stations ----------
  function station(hex,col,xc,name){const g=new THREE.Group();SC.spring.add(g);
    const ceil=ink(new THREE.BoxGeometry(2.6,.25,1.2));ceil.position.set(xc,CEIL+.12,0);g.add(ceil);const ch=hatch(2.6,.25,10);ch.position.z=.601;ceil.add(ch);
    const c=[coil(g),coil(g)];
    const joint=ink(new THREE.CylinderGeometry(.17,.17,.1,16),{mat:fill(0x8a8070)});g.add(joint);
    const bar=ink(new THREE.BoxGeometry(1.1,.12,.45),{mat:fill(0x8a8070)});g.add(bar);
    const block=ink(new THREE.BoxGeometry(1,1,1),{mat:fill(hex,.25),hull:.03});g.add(block);
    const table=ink(new THREE.BoxGeometry(5.6,.16,1.3),{mat:fill(0xf6f1e4)});table.position.set(xc,TY-.08,0);g.add(table);
    const wall=ink(new THREE.BoxGeometry(.3,1.8,1.3));wall.position.set(xc-2.75,TY+.9,0);g.add(wall);const wh=hatch(.3,1.8,7);wh.position.z=.651;wall.add(wh);
    const rest=line(COL.ink,{dashed:true}),nat=line(0x9a917f,{dashed:true}),sagT=label('',{size:.3,color:GREY}),restT=label('rest',{size:.28,color:GREY});g.add(rest,nat,sagT,restT);
    const title=label('',{size:.4,color:col}),info=label('',{size:.34});g.add(title,info);title.position.set(xc,CEIL+.85,.3);info.position.set(xc,-.55,.6);
    return{g,ceil,c,joint,bar,block,table,wall,rest,nat,sagT,restT,title,info,xc,name}}
  const ST={A:station(COL.blue,BLUE,-3.4,'A'),B:station(COL.acc2,ORANGE,3.4,'B')};
  const cfgOf=n=>n==='A'?P.cfgA:P.cfgB,mOf=n=>n==='A'?P.mA:P.mB;
  function placeStation(n,y){const s=ST[n],cfg=cfgOf(n),m=mOf(n),k=M.keff(cfg,P.k),side=.55*Math.cbrt(m/.25),xc=s.xc,hor=cfg==='hor';
    s.block.scale.setScalar(side);s.ceil.visible=!hor;s.table.visible=s.wall.visible=hor;
    s.c[1].visible=cfg==='series'||cfg==='parallel';s.joint.visible=cfg==='series';s.bar.visible=cfg==='parallel';
    s.sagT.visible=s.nat.visible=!hor;
    if(hor){const x0=xc-2.6,len=2.2+y*S;const q=s.c[0];q.rotation.z=0;q.position.set(x0,TY+side/2,0);q.scale.x=len;
      s.block.position.set(x0+len+side/2,TY+side/2,0);
      const rx=x0+2.2+side/2;s.rest.setPts([V(rx,TY+.02,.8),V(rx,TY+side+.5,.8)]);s.restT.position.set(rx,TY+side+.75,.8);
      return}
    const NATc=cfg==='series'?2*NATS:NAT1,sg=M.sag(cfg,m,P.k),sd=sagDraw(sg),len=NATc+sd+y*S,top=CEIL;
    for(const q of s.c)q.rotation.z=-Math.PI/2;
    if(cfg==='series'){s.c[0].position.set(xc,top,0);s.c[1].position.set(xc,top-len/2,0);s.c[0].scale.x=s.c[1].scale.x=len/2;s.joint.position.set(xc,top-len/2,0)}
    else if(cfg==='parallel'){s.c[0].position.set(xc-.36,top,0);s.c[1].position.set(xc+.36,top,0);s.c[0].scale.x=s.c[1].scale.x=len;s.bar.position.set(xc,top-len-.06,0)}
    else{s.c[0].position.set(xc,top,0);s.c[0].scale.x=len}
    const bt=top-len-(cfg==='parallel'?.12:0);s.block.position.set(xc,bt-side/2,0);
    const ry=top-NATc-sd-(cfg==='parallel'?.12:0);s.rest.setPts([V(xc-1.2,ry,.8),V(xc+1.2,ry,.8)]);s.restT.position.set(xc+1.55,ry,.8);
    const ny=top-NATc;s.nat.setPts([V(xc-.9,ny,.8),V(xc+.9,ny,.8)]);s.sagT.setText(`sag mg/k = ${f1(sg*100)} cm`);s.sagT.position.set(xc-1.95,(ny+ry)/2,.8);
    void k}

  // ---------- pendulums ----------
  function pendulum(hex,col,px){const g=new THREE.Group();SC.pend.add(g);
    const beam=ink(new THREE.BoxGeometry(1.6,.2,.8));beam.position.set(px,PY+.1,0);g.add(beam);const bh=hatch(1.6,.2,8);bh.position.z=.401;beam.add(bh);
    const str=line(COL.ink),bob=ink(new THREE.SphereGeometry(.3,24,16),{mat:fill(hex,.35),hull:.06}),vert=line(COL.ink,{dashed:true}),arc=line(hex,{dashed:true});g.add(str,bob,vert,arc);
    const title=label('',{size:.4,color:col}),info=label('',{size:.34});g.add(title,info);return{g,str,bob,vert,arc,title,info,px}}
  const PD={A:pendulum(COL.blue,BLUE,PXA),B:pendulum(COL.acc2,ORANGE,PXB)};
  const cab=line(0x6b6355),cabFloor=ink(new THREE.BoxGeometry(1,.14,1.2),{mat:fill(0xd8d2c4)}),aArr=arrow(COL.ok,{radius:.07,head:.3,text:'a'}),geL=label('',{size:.34,color:'#2e9b5b'});
  SC.pend.add(cab,cabFloor,aArr,aArr.label,geL);
  const Lp=n=>n==='A'?P.LA:P.LB,th0=n=>n==='A'?P.thA:P.thB,gOf=n=>n==='B'&&P.lift?M.geff(P.a):M.g;
  function layoutPend(){for(const n of['A','B']){const d=PD[n],R=Lp(n)*SP,a=th0(n)*Math.PI/180;
      d.vert.setPts([V(d.px,PY),V(d.px,PY-R-.5)]);const pts=[];for(let i=0;i<=40;i++){const q=-a+2*a*i/40;pts.push(V(d.px+R*Math.sin(q),PY-R*Math.cos(q),-.05))}d.arc.setPts(pts);
      d.title.setText(`${n} · L = ${f2(Lp(n))} m · ${th0(n)}°`);d.title.position.set(d.px,PY+1.45,.3)}
    const lift=P.lift,R=P.LB*SP,w=2*R*Math.min(1,Math.sin(Math.min(P.thB,90)*Math.PI/180))+1.4,h=R+1.5,top=PY+.55,xl=PXB-w/2,xr=PXB+w/2;
    cab.visible=cabFloor.visible=aArr.visible=aArr.label.visible=geL.visible=lift;
    cab.setPts([V(xl,top-h,.6),V(xl,top,.6),V(xr,top,.6),V(xr,top-h,.6)]);cabFloor.scale.x=w;cabFloor.position.set(PXB,top-h-.07,0);
    aArr.set(V(xr+.55,top-h/2-.75*Math.sign(P.a||1)*Math.min(Math.abs(P.a)/9.8,1),.6),V(0,1.5*Math.max(-1,Math.min(1,P.a/9.8)),0));aArr.visible=lift&&Math.abs(P.a)>.05;
    geL.setText(M.geff(P.a)<=0?'free fall: g_eff = 0':`g_eff = g + a = ${f2(M.geff(P.a))} m/s²`);geL.position.set(PXB,top-h-.6,.6)}
  function placePend(n,th){const d=PD[n],R=Lp(n)*SP,b=V(d.px+R*Math.sin(th),PY-R*Math.cos(th),0);d.bob.position.copy(b);d.str.setPts([V(d.px,PY),b])}

  // ---------- resonance ----------
  const motor=ink(new THREE.BoxGeometry(1.6,.7,1),{mat:fill(0x5f6b73)});motor.position.set(RX,RT+.75,0);SC.res.add(motor);
  const plate=ink(new THREE.BoxGeometry(1.3,.14,.9),{mat:fill(0x8a8070)});SC.res.add(plate);
  const rcoil=coil(SC.res);rcoil.rotation.z=-Math.PI/2;
  const mass=ink(new THREE.BoxGeometry(.75,.75,.75),{mat:fill(COL.acc2,.25),hull:.03});SC.res.add(mass);
  const shakeL=label('shaken ±1 cm',{size:.3,color:GREY});shakeL.position.set(RX+1.8,RT+.75,.6);SC.res.add(shakeL);
  const rRest=line(COL.ink,{dashed:true}),rEnv=line(COL.acc2,{dashed:true});SC.res.add(rRest,rEnv);
  const RY0=RT-RNAT-.375;
  // response board: A against f_drive
  const BX0=.6,BX1=7.2,BY0=1.4,BY1=7.4,FMAX=4,BZ=-.5;
  const back=ink(new THREE.BoxGeometry(BX1-BX0+1.8,BY1-BY0+1.9,.1),{mat:fill(0xf6f1e6),shadow:false});back.position.set((BX0+BX1)/2-.15,(BY0+BY1)/2+.1,BZ-.1);SC.res.add(back);
  const axis=line(COL.ink),curve=line(COL.acc2),f0L=line(COL.ink,{dashed:true}),f0T=label('f₀',{size:.32}),boardT=label('steady swing against shaking frequency',{size:.32,color:GREY});SC.res.add(axis,curve,f0L,f0T,boardT);
  boardT.position.set((BX0+BX1)/2,BY1+.55,BZ);
  const TK=[];for(let i=0;i<12;i++){const t=line(COL.ink),tl=label('',{size:.26,color:GREY});SC.res.add(t,tl);TK.push({t,tl})}
  {const a=label('f_drive (Hz)',{size:.28,color:GREY});a.position.set(BX1-.3,BY0-.75,BZ);const b=label('A (cm)',{size:.28,color:GREY});b.position.set(BX0,BY1+.1,BZ);SC.res.add(a,b)}
  const dotT=ink(new THREE.SphereGeometry(.13,16,12),{mat:fill(COL.acc2,.4)}),dotM=ink(new THREE.SphereGeometry(.1,14,10),{mat:fill(COL.ink)});SC.res.add(dotT,dotM);
  const resL=label('',{size:.36}),resL2=label('',{size:.3,color:GREY});resL.position.set(RX,.6,.6);resL2.position.set(RX,.1,.6);SC.res.add(resL,resL2);
  let Abmax=.2;const bx=f=>BX0+f/FMAX*(BX1-BX0),by=A=>BY0+Math.min(A/Abmax,1.05)*(BY1-BY0);
  const nice=m=>{const e=Math.pow(10,Math.floor(Math.log10(m))),f=m/e;return(f<=1?1:f<=2?2:f<=5?5:10)*e};
  function layoutRes(){const f0=M.w0(P.k)/(2*Math.PI),Amx=M.ampDriven(P.k,f0)*100;Abmax=nice(Amx*1.1);
    axis.setPts([V(BX0,BY1,BZ),V(BX0,BY0,BZ),V(BX1,BY0,BZ)]);let k=0;
    for(let f=1;f<=FMAX;f++,k++){const x=bx(f);TK[k].t.setPts([V(x,BY0,BZ),V(x,BY0-.12,BZ)]);TK[k].tl.setText(String(f));TK[k].tl.position.set(x,BY0-.38,BZ);TK[k].t.visible=TK[k].tl.visible=true}
    const sa=nice(Abmax/4);for(let a=sa;a<=Abmax+1e-9&&k<12;a+=sa,k++){const y=by(a);TK[k].t.setPts([V(BX0,y,BZ),V(BX0-.12,y,BZ)]);TK[k].tl.setText(String(+a.toFixed(2)));TK[k].tl.position.set(BX0-.5,y,BZ);TK[k].t.visible=TK[k].tl.visible=true}
    for(;k<12;k++)TK[k].t.visible=TK[k].tl.visible=false;
    const pts=[];for(let i=0;i<=240;i++){const f=.05+(FMAX-.05)*i/240;pts.push(V(bx(f),by(M.ampDriven(P.k,f)*100),BZ))}curve.setPts(pts);
    f0L.setPts([V(bx(f0),BY0,BZ),V(bx(f0),BY1,BZ)]);f0T.position.set(bx(f0)+.3,BY1-.2,BZ);
    const At=M.ampDriven(P.k,P.fd)*100;dotT.position.set(bx(P.fd),by(At),BZ+.05);
    rRest.setPts([V(RX-1,RY0,.6),V(RX+1,RY0,.6)])}

  // ---------- state ----------
  let t=0,running=false,H=1/600;
  let pA={th:0,w:0},pB={th:0,w:0},rs={x:0,v:0},yA=0,yB=0;
  const tm=()=>({prev:null,pt:0,last:null,T:null});let TA=tm(),TB=tm();
  let Am=null,cmax=0,nextC=0;
  function cross(c,val,tt){if(c.prev!=null&&c.prev<0&&val>=0){const tc=c.pt+(tt-c.pt)*(-c.prev)/(val-c.prev);if(c.last!=null)c.T=tc-c.last;c.last=tc}c.prev=val;c.pt=tt}
  const pend=(s,ge,Lm,h)=>{const f=(th,w)=>[w,-ge/Lm*Math.sin(th)];const[a1,b1]=f(s.th,s.w),[a2,b2]=f(s.th+h/2*a1,s.w+h/2*b1),[a3,b3]=f(s.th+h/2*a2,s.w+h/2*b2),[a4,b4]=f(s.th+h*a3,s.w+h*b3);
    return{th:s.th+h/6*(a1+2*a2+2*a3+a4),w:s.w+h/6*(b1+2*b2+2*b3+b4)}};
  const resF=(x,v,tt)=>{const ys=M.RES.D*Math.cos(2*Math.PI*P.fd*tt);return[v,(-P.k*(x-ys)-M.RES.b*v)/M.RES.m]};
  function resStep(h){const{x,v}=rs,[a1,b1]=resF(x,v,t),[a2,b2]=resF(x+h/2*a1,v+h/2*b1,t+h/2),[a3,b3]=resF(x+h/2*a2,v+h/2*b2,t+h/2),[a4,b4]=resF(x+h*a3,v+h*b3,t+h);
    rs={x:x+h/6*(a1+2*a2+2*a3+a4),v:v+h/6*(b1+2*b2+2*b3+b4)}}
  function setGraph(){const g=lab.graph;if(!P.graph){g.show(false);return}
    if(P.sys==='spring')g.set([{key:'a',label:'A',unit:'cm',color:'blue',range:P.amp*1.25},{key:'b',label:'B',unit:'cm',color:'acc2',range:P.amp*1.25}],{title:'Stretch beyond rest',window:4,xlabel:'t (s)'});
    else if(P.sys==='pend')g.set([{key:'a',label:'A',unit:'°',color:'blue',range:()=>Math.max(P.thA,P.thB)*1.2},{key:'b',label:'B',unit:'°',color:'acc2',range:()=>Math.max(P.thA,P.thB)*1.2}],{title:'Angle',window:8,xlabel:'t (s)'});
    else g.set([{key:'x',label:'mass',unit:'cm',color:'acc2',range:()=>Math.max(M.ampDriven(P.k,P.fd)*130,1.5)},{key:'s',label:'shaker',unit:'cm',color:'ink',range:()=>Math.max(M.ampDriven(P.k,P.fd)*130,1.5)}],{title:'Driven spring',window:6,xlabel:'t (s)'});
    g.show(true)}
  function layout(){for(const[k,g]of Object.entries(SC))g.visible=k===P.sys;
    if(P.sys==='pend')layoutPend();if(P.sys==='res')layoutRes();place()}
  function place(){const sys=P.sys;
    if(sys==='spring'){placeStation('A',yA);placeStation('B',yB);
      for(const n of['A','B']){const cfg=cfgOf(n),m=mOf(n),T=M.Tspring(m,M.keff(cfg,P.k)),tmr=n==='A'?TA:TB;
        ST[n].title.setText(`${n} · ${CFG[cfg]} · ${f2(m)} kg`);ST[n].info.setText(`T = ${f3(T)} s${tmr.T?` · timed ${f3(tmr.T)} s`:''}`)}}
    else if(sys==='pend'){placePend('A',pA.th);placePend('B',pB.th);
      for(const n of['A','B']){const ge=gOf(n),T=M.Tpend(Lp(n),ge),tmr=n==='A'?TA:TB,d=PD[n];
        d.info.setText(ge<=0?'no swing: nothing pulls it back':`T = ${f3(T)} s${tmr.T?` · timed ${f3(tmr.T)} s`:''}`);d.info.position.set(d.px,PY+.95,.3)}}
    else{const ys=running||t>0?M.RES.D*Math.cos(2*Math.PI*P.fd*t):0,top=RT-ys*SR;plate.position.set(RX,top+.07,0);
      const len=RNAT+(rs.x-ys)*SR;rcoil.position.set(RX,top,0);rcoil.scale.x=len;mass.position.set(RX,top-len-.375,0);
      const At=M.ampDriven(P.k,P.fd);rEnv.setPts([V(RX-.7,RY0-At*SR,.6),V(RX+.7,RY0-At*SR,.6),V(RX+.7,RY0+At*SR,.6),V(RX-.7,RY0+At*SR,.6),V(RX-.7,RY0-At*SR,.6)]);
      dotM.visible=Am!=null;if(Am!=null)dotM.position.set(bx(P.fd),by(Am),BZ+.1);
      resL.setText(`f_drive ${f2(P.fd)} Hz · f₀ ${f2(M.w0(P.k)/(2*Math.PI))} Hz`);resL2.setText(Am!=null?`swing now ${f2(Am)} cm, steady value ${f2(At*100)} cm`:`steady swing will be ${f2(At*100)} cm`)}
    lab.state={TmA:TA.T,TmB:TB.T,Am}}
  function startState(){t=0;TA=tm();TB=tm();Am=null;cmax=0;nextC=1/P.fd;
    yA=P.amp/100;yB=P.amp/100;pA={th:P.thA*Math.PI/180,w:0};pB={th:P.thB*Math.PI/180,w:0};rs={x:0,v:0}}
  function reset(){running=false;lab.setPlaying(false);startState();lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function advance(h){const n=Math.max(1,Math.ceil(h/H)),dh=h/n;
    for(let i=0;i<n;i++){
      if(P.sys==='spring'){t+=dh;const a=P.amp/100;yA=a*Math.cos(2*Math.PI*t/M.Tspring(P.mA,M.keff(P.cfgA,P.k)));yB=a*Math.cos(2*Math.PI*t/M.Tspring(P.mB,M.keff(P.cfgB,P.k)));cross(TA,-yA,t);cross(TB,-yB,t)}
      else if(P.sys==='pend'){pA=pend(pA,M.g,P.LA,dh);pB=pend(pB,gOf('B'),P.LB,dh);t+=dh;cross(TA,pA.th,t);cross(TB,pB.th,t)}
      else{resStep(dh);t+=dh;cmax=Math.max(cmax,Math.abs(rs.x));if(t>=nextC){Am=cmax*100;cmax=0;nextC+=1/P.fd}}}}
  function sample(){if(!lab.graph.on)return;
    if(P.sys==='spring')lab.graph.push(t,{a:yA*100,b:yB*100});else if(P.sys==='pend')lab.graph.push(t,{a:pA.th*180/Math.PI,b:pB.th*180/Math.PI});
    else lab.graph.push(t,{x:rs.x*100,s:M.RES.D*100*Math.cos(2*Math.PI*P.fd*t)})}
  startState();layout();setGraph();

  const stInfo=n=>{const cfg=cfgOf(n),m=mOf(n),k=M.keff(cfg,P.k),tmr=n==='A'?TA:TB,y=n==='A'?yA:yB;
    return[['set-up',CFG[cfg]],['mass',`${f2(m)} kg`],['k_eff',`${f1(k)} N/m`],['static sag mg/k_eff',cfg==='hor'?'none (on a table)':`${f1(M.sag(cfg,m,P.k)*100)} cm`],['T = 2π√(m/k_eff)',`${f3(M.Tspring(m,k))} s`],['T timed',tmr.T?`${f3(tmr.T)} s`:'—'],['stretch beyond rest',`${f2(y*100)} cm`]]};
  const pdInfo=n=>{const ge=gOf(n),s=n==='A'?pA:pB,tmr=n==='A'?TA:TB;
    return[['length',`${f2(Lp(n))} m`],['g felt',`${f2(ge)} m/s²`],['angle now',`${f1(s.th*180/Math.PI)}°`],['T small swings',ge>0?`${f3(M.Tpend(Lp(n),ge))} s`:'no swing'],['T for this swing',ge>0?`${f3(M.Texact(Lp(n),ge,th0(n)))} s`:'no swing'],['T timed',tmr.T?`${f3(tmr.T)} s`:'—']]};
  const inspect=[
    {obj:ST.A.block,title:()=>`Block A, ${f2(P.mA)} kg`,read:()=>stInfo('A'),note:()=>'Big stretches are drawn shortened so both set-ups fit; the numbers are exact.'},
    {obj:ST.B.block,title:()=>`Block B, ${f2(P.mB)} kg`,read:()=>stInfo('B'),note:()=>P.cfgB==='series'?'In series each spring feels the full pull, so the pair stretches twice as far: k_eff = k/2.':P.cfgB==='parallel'?'Side by side each spring takes half the load: k_eff = 2k.':'T depends on m and k only, not on how far you pull it.'},
    {obj:PD.A.bob,title:'Pendulum A (reference)',read:()=>pdInfo('A'),note:()=>'The mass of the bob does not appear in T = 2π√(L/g).'},
    {obj:PD.B.bob,title:'Pendulum B',read:()=>pdInfo('B'),note:()=>P.lift?'In the lift the bob feels g + a: a stronger pull swings it faster.':'Big swings run slow: the real pull mg sin θ is weaker than mgθ.'},
    {obj:mass,title:'Driven mass, 0.25 kg',read:()=>{const f0=M.w0(P.k)/(2*Math.PI);return[['natural frequency f₀',`${f2(f0)} Hz`],['shaking at',`${f2(P.fd)} Hz`],['steady swing (theory)',`${f2(M.ampDriven(P.k,P.fd)*100)} cm`],['swing in the last cycle',Am!=null?`${f2(Am)} cm`:'—'],['quality factor Q',f1(M.Qf(P.k))]]},note:()=>'Friction takes energy out; at resonance the pushes put it in fastest.'},
    {obj:back,title:'Response curve',read:()=>{const f0=M.w0(P.k)/(2*Math.PI);return[['peak at',`${f2(f0)} Hz`],['peak swing',`${f2(M.ampDriven(P.k,f0)*100)} cm`],['at 0 Hz',`${f2(M.RES.D*100)} cm (it just follows)`]]},note:()=>'Orange dot: the formula. Black dot: the swing measured in the last cycle.'}];
  const shot=(tx,ty)=>({pos:[tx,ty+.2,17],target:[tx,ty,0],fov:44,drift:.03,portrait:{pos:[tx,ty,24],target:[tx,ty,0],fov:62}});
  return{layers:L,inspect,
    shots:{spring:shot(0,4.6),pend:shot(.8,5),res:shot(.3,4.4)},
    onStep(){setGraph();reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}
      if(P.sys==='res'&&k==='fd'&&running){Am=null;cmax=0;nextC=t+1/P.fd;layoutRes();setGraph();place();return}
      const was=running;setGraph();if(was)go();else reset()},
    action(id){if(id==='go')go();
      else if(id==='spring'||id==='pend'||id==='res'){P.sys=id;setGraph();reset();lab.rig.go(id)}
      else if(id==='cfgA'||id==='cfgB'){const order=['vert','hor','series','parallel'];P[id]=order[(order.indexOf(P[id])+1)%4];go()}
      else if(id==='lift'){P.lift=!P.lift;go()}},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;advance(Math.min(dt,.05)*(P.slow?.25:1));place();sample()}}}

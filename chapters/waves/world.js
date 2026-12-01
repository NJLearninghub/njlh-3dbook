// World: five benches for waves. A long string shaken at one end (beads that only bob, a tracked crest, λ marked),
// a pulse meeting a clamped or a free end (method of images), a string driven by a vibrator with a hanging weight
// (standing waves only at f_n = nv/2L), a pipe whose air layers slide back and forth (displacement and pressure curves,
// nodes marked), and two tuning forks whose sum throbs |f₁ − f₂| times a second. Real numbers come from model.js;
// fast motions are shown slowed down and the figure says by how much.
import * as THREE from 'three';
import {ink,fill,hatch,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const GREY='#7a705e';
const f0=v=>Math.round(v),f1=v=>(+v).toFixed(1),f2=v=>(+v).toFixed(2);
// travel: 2 m of string over 14 units; pulse and driven string: 1 m over 10 units; pipe: always 10 units long
const TX0=-7,TU=7,AMP=.6,SX0=-5,SU=10,PH=1.2,YS=.045;

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const SC={travel:new THREE.Group(),pulse:new THREE.Group(),string:new THREE.Group(),pipe:new THREE.Group(),beats:new THREE.Group()};for(const g of Object.values(SC))root.add(g);
  {const f=ink(new THREE.BoxGeometry(18,.06,4),{mat:fill(0xe2dccd),shadow:false});f.position.y=-1.6;root.add(f)}
  const txt=(g,t,x,y,size=.32,color=GREY,z=.3)=>{const l=label(t,{size,color});l.position.set(x,y,z);g.add(l);return l};

  // ---------- travelling wave ----------
  const tStr=line(COL.ink);SC.travel.add(tStr);
  const hand=ink(new THREE.BoxGeometry(.5,.9,.6),{mat:fill(0x8a8070)});SC.travel.add(hand);
  const BEADS=[];for(let i=0;i<=28;i++){const x=TX0+.5*i;if(Math.abs(x)<1e-9)continue;const b=ink(new THREE.SphereGeometry(.08,10,8),{mat:fill(COL.ink),shadow:false});b.userData.x=x;SC.travel.add(b);BEADS.push(b)}
  const red=ink(new THREE.SphereGeometry(.17,18,12),{mat:fill(COL.red,.4),hull:.05});SC.travel.add(red);
  const redTrack=line(COL.red,{dashed:true});redTrack.setPts([V(0,-AMP-.35,0),V(0,AMP+.35,0)]);SC.travel.add(redTrack);
  const crestA=arrow(COL.acc2,{radius:.05,head:.22,text:'v'}),crestL=label('crest',{size:.3,color:'#e0662a'});SC.travel.add(crestA,crestA.label,crestL);
  const lamLine=line(COL.blue),lamL=label('',{size:.32,color:'#2b7de9'});SC.travel.add(lamLine,lamL);
  const slowL=txt(SC.travel,'',0,-1.25,.3);

  // ---------- pulse ----------
  const pStr=line(COL.ink);SC.pulse.add(pStr);
  const pHand=ink(new THREE.BoxGeometry(.5,.9,.6),{mat:fill(0x8a8070)});pHand.position.set(SX0-.25,0,0);SC.pulse.add(pHand);
  const wall=ink(new THREE.BoxGeometry(.4,3.4,1.2));wall.position.set(SX0+SU+.45,0,0);SC.pulse.add(wall);{const h=hatch(.4,3.4,12);h.position.z=.601;wall.add(h)}
  const clamp=ink(new THREE.BoxGeometry(.3,.45,.7),{mat:fill(0x5f6b73)});clamp.position.set(SX0+SU+.1,0,0);SC.pulse.add(clamp);
  const rod=ink(new THREE.CylinderGeometry(.04,.04,3.2,8),{mat:fill(0x5f6b73)});rod.position.set(SX0+SU+.12,0,0);SC.pulse.add(rod);
  const ring=ink(new THREE.TorusGeometry(.15,.05,8,20),{mat:fill(COL.acc2,.3)});ring.rotation.x=Math.PI/2;SC.pulse.add(ring);
  const pEndL=txt(SC.pulse,'',SX0+SU-.4,-2.0,.32),pMsg=label('',{size:.4,color:'#7b4dff'});pMsg.position.set(0,2.4,.3);SC.pulse.add(pMsg);
  const pSlow=txt(SC.pulse,'',0,-1.25,.3);

  // ---------- driven string ----------
  const dStr=line(COL.ink),envU=line(COL.acc2,{dashed:true}),envD=line(COL.acc2,{dashed:true});SC.string.add(dStr,envU,envD);
  const vib=ink(new THREE.BoxGeometry(1,1.1,.9),{mat:fill(0x5f6b73)});vib.position.set(SX0-.75,-.2,0);SC.string.add(vib);
  const vibRod=ink(new THREE.BoxGeometry(.5,.08,.2),{mat:fill(0x8a8070)});SC.string.add(vibRod);
  const pulley=ink(new THREE.CylinderGeometry(.32,.32,.25,24),{mat:fill(0x8a8070)});pulley.rotation.x=Math.PI/2;pulley.position.set(SX0+SU+.32,-.32,0);SC.string.add(pulley);
  const drop=line(COL.ink);drop.setPts([V(SX0+SU+.64,-.32,0),V(SX0+SU+.64,-1.9+.55,0)]);SC.string.add(drop);
  const weight=ink(new THREE.BoxGeometry(.6,.6,.6),{mat:fill(0x3d4448)});weight.position.set(SX0+SU+.64,-1.9+.25,0);SC.string.add(weight);
  const wL=txt(SC.string,'',SX0+SU+.64,-1.95-.45+.6,.3);wL.position.x+=1.25;
  const NL=[];for(let i=0;i<14;i++){const l=label('',{size:.3});SC.string.add(l);NL.push(l)}
  const sHead=label('',{size:.42,color:'#7b4dff'});sHead.position.set(0,2.5,.3);SC.string.add(sHead);
  const sSlow=txt(SC.string,'shown slowed to one swing a second; heights exaggerated',0,-2.25,.28);

  // ---------- pipe ----------
  const PR=.9;
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(PR,PR,SU,32,1,true),new THREE.MeshBasicMaterial({color:0xbcd6e6,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}));tube.rotation.z=Math.PI/2;SC.pipe.add(tube);
  const rimL=new THREE.Mesh(new THREE.TorusGeometry(PR,.04,8,40),new THREE.MeshBasicMaterial({color:0x6b6355}));rimL.rotation.y=Math.PI/2;rimL.position.x=SX0;SC.pipe.add(rimL);
  const rimR=rimL.clone();rimR.position.x=SX0+SU;SC.pipe.add(rimR);
  const cap=ink(new THREE.CylinderGeometry(PR+.05,PR+.05,.18,32),{mat:fill(0x5f6b73)});cap.rotation.z=Math.PI/2;cap.position.x=SX0+SU+.09;SC.pipe.add(cap);
  const NC=48,NR=5,DOTS=[];const dGeo=new THREE.SphereGeometry(.06,8,6),dMat=new THREE.MeshBasicMaterial({color:0x1d1b18});
  for(let c=0;c<NC;c++)for(let r=0;r<NR;r++){const m=new THREE.Mesh(dGeo,dMat);m.userData.x=(c+.5)/NC;m.userData.y=-.6+1.2*r/(NR-1);SC.pipe.add(m);DOTS.push(m)}
  const DY=2.35,PY=-2.35;
  const sCur=line(COL.acc2),sEnvU=line(COL.acc2,{dashed:true}),sEnvD=line(COL.acc2,{dashed:true}),pCur=line(COL.blue),pEnvU=line(COL.blue,{dashed:true}),pEnvD=line(COL.blue,{dashed:true});SC.pipe.add(sCur,sEnvU,sEnvD,pCur,pEnvU,pEnvD);
  txt(SC.pipe,'displacement of the air',SX0-.2,DY+1.25,.3,'#e0662a');txt(SC.pipe,'pressure change',SX0-.6,PY-1.25,.3,'#2b7de9');
  const PL=[];for(let i=0;i<14;i++){const l=label('',{size:.28});SC.pipe.add(l);PL.push(l)}
  const pipeHead=label('',{size:.42,color:'#7b4dff'});pipeHead.position.set(0,4.4,.3);SC.pipe.add(pipeHead);
  const leftL=txt(SC.pipe,'open end',SX0-.9,0,.3),rightL=txt(SC.pipe,'',SX0+SU+1.25,0,.3),lenL=txt(SC.pipe,'',0,-1.2,.3);

  // ---------- beats ----------
  const BX0=-6,BX1=6,BY=2.6,BS=.75,ZB=-.3;
  const bBack=ink(new THREE.BoxGeometry(13.4,7.6,.1),{mat:fill(0xf6f1e6),shadow:false});bBack.position.set(0,3.2,ZB-.12);SC.beats.add(bBack);
  const w1=line(COL.blue),w2=line(COL.ok),sum=line(COL.ink),eU=line(COL.acc2,{dashed:true}),eD=line(COL.acc2,{dashed:true}),head=line(COL.red);SC.beats.add(w1,w2,sum,eU,eD,head);
  const w1L=txt(SC.beats,'',BX0+.2,6.55,.3,'#2b7de9',ZB),w2L=txt(SC.beats,'',BX0+.2,5.35,.3,'#2e9b5b',ZB);
  txt(SC.beats,'first 25 ms of each fork',BX1-2.3,6.55,.28,GREY,ZB);txt(SC.beats,'both together, 1 s',BX1-1.8,4.35,.28,GREY,ZB);
  const TB=[];for(let i=0;i<=4;i++){const t=line(COL.ink);t.setPts([V(BX0+i*3,BY-1.65,ZB),V(BX0+i*3,BY-1.8,ZB)]);const l=txt(SC.beats,`${i/4} s`,BX0+i*3,BY-2.05,.26,GREY,ZB);SC.beats.add(t);TB.push(l)}
  const spk=ink(new THREE.TorusGeometry(.5,.12,10,32),{mat:fill(COL.acc2,.5)});spk.position.set(0,-.55,.4);SC.beats.add(spk);
  const loudL=txt(SC.beats,'loudness now',1.4,-.55,.3),bHead=label('',{size:.42,color:'#7b4dff'});bHead.position.set(0,7.45,.3);SC.beats.add(bHead);

  // ---------- state ----------
  let t=0,running=false,hearCtx=null;
  const v=()=>M.vString(P.T,P.mu),pick=k=>Object.entries(SC).forEach(([n,g])=>g.visible=n===k);
  function setGraph(){const g=lab.graph;if(!P.graph||P.sys!=='travel'){g.show(false);return}
    g.set([{key:'y',label:'red bead',unit:'a',color:'bad',range:1.2}],{title:'Red bead: up and down',window:4000/P.f,xlabel:'t (ms, real time)'});g.show(true)}
  function layout(){pick(P.sys);
    if(P.sys==='pulse'){const fx=P.end==='fixed';clamp.visible=fx;rod.visible=ring.visible=!fx;pEndL.setText(fx?'clamped end':'ring free to slide');pSlow.setText(`v = ${f1(v())} m/s, shown ${M.SLOW} times slower`)}
    if(P.sys==='travel')slowL.setText(`v = ${f1(v())} m/s · shown ${M.SLOW} times slower`);
    if(P.sys==='string'){wL.setText(`weight: T = ${P.T} N`);const q=M.nearest(P.fd,v()),lam=M.lambda(v(),P.fd);
      NL.forEach(l=>l.visible=false);if(q.on){let k=0;for(let j=0;j<=q.n&&k<14;j++,k++){const x=M.LS-j*lam/2;NL[k].setText('N');NL[k].position.set(SX0+SU*x,-.55,.3);NL[k].visible=true}
        for(let j=0;j<q.n&&k<14;j++,k++){const x=M.LS-(j+.5)*lam/2;NL[k].setText('A');NL[k].position.set(SX0+SU*x,M.drivenMax(P.fd,v())*YS+.45,.3);NL[k].visible=true}}
      sHead.setText(q.on?`${f0(P.fd)} Hz = ${q.n} × ${f1(M.fString(1,v()))} Hz: ${q.n} loop${q.n>1?'s':''}`:`${f0(P.fd)} Hz: no standing wave fits`);
      const env=[],envd=[];for(let i=0;i<=200;i++){const x=i/200*M.LS,a=Math.hypot(...M.drivenZ(P.fd,v(),x))*YS;env.push(V(SX0+SU*x,a,-.05));envd.push(V(SX0+SU*x,-a,-.05))}envU.setPts(env);envD.setPts(envd)}
    if(P.sys==='pipe'){const L_=P.Lp,cl=P.pipe==='closed';cap.visible=cl;rimR.visible=!cl;rightL.setText(cl?'closed end':'open end');lenL.setText(`L = ${f2(L_)} m`);
      const vs=M.vSound(P.temp),f=M.fPipe(P.pipe,P.n,L_,vs),h=cl?2*P.n-1:P.n;pipeHead.setText(`${f0(f)} Hz: harmonic ${h} of ${f0(M.fPipe(P.pipe,1,L_,vs))} Hz`);
      const su=[],sd=[],pu=[],pd=[];for(let i=0;i<=200;i++){const x=i/200,s=Math.abs(M.pipeS(P.pipe,P.n,1,x)),pr=Math.abs(pres(x));su.push(V(SX0+SU*x,DY+s,0));sd.push(V(SX0+SU*x,DY-s,0));pu.push(V(SX0+SU*x,PY+pr*.85,0));pd.push(V(SX0+SU*x,PY-pr*.85,0))}
      sEnvU.setPts(su);sEnvD.setPts(sd);pEnvU.setPts(pu);pEnvD.setPts(pd);
      const nd=M.nodes(P.pipe,P.n,1);let k=0;PL.forEach(l=>l.visible=false);
      for(const x of nd){if(k>=14)break;PL[k].setText('N');PL[k].position.set(SX0+SU*x,DY-.45,.3);PL[k].visible=true;k++}
      const an=[];const kk=M.pipeK(P.pipe,P.n,1);for(let j=0;j<20;j++){const x=cl?1-(j+.5)*Math.PI/kk:j*Math.PI/kk;if(x>=-1e-9&&x<=1+1e-9)an.push(x)}
      for(const x of an){if(k>=14)break;PL[k].setText('A');PL[k].position.set(SX0+SU*x,DY+1.38,.3);PL[k].visible=true;k++}}
    if(P.sys==='beats'){const N=4000,a=[];for(let i=0;i<=N;i++){const tt=i/N;a.push(V(BX0+(BX1-BX0)*tt,BY+BS*(Math.sin(2*Math.PI*P.f1*tt)+Math.sin(2*Math.PI*P.f2*tt)),ZB))}sum.setPts(a);
      const e=[],ed=[];for(let i=0;i<=400;i++){const tt=i/400,m=2*Math.abs(Math.cos(Math.PI*(P.f1-P.f2)*tt));e.push(V(BX0+(BX1-BX0)*tt,BY+BS*m,ZB+.01));ed.push(V(BX0+(BX1-BX0)*tt,BY-BS*m,ZB+.01))}eU.setPts(e);eD.setPts(ed);
      const z=(f,y)=>{const o=[];for(let i=0;i<=600;i++){const tt=i/600*.025;o.push(V(BX0+(BX1-BX0)*i/600,y+.38*Math.sin(2*Math.PI*f*tt),ZB))}return o};w1.setPts(z(P.f1,6.05));w2.setPts(z(P.f2,4.85));
      w1L.setText(`fork 1: ${P.f1} Hz`);w2L.setText(`fork 2: ${P.f2} Hz`);const b=M.beat(P.f1,P.f2);bHead.setText(b?`${b} beat${b>1?'s':''} a second`:'equal frequencies: no beats');}
    place()}
  const pres=x=>P.pipe==='closed'?Math.cos(M.pipeK('closed',P.n,1)*(1-x)):Math.sin(M.pipeK('open',P.n,1)*x);
  function place(){const vv=v();
    if(P.sys==='travel'){const ts=t/M.SLOW,f=P.f,y=xm=>ts>xm/vv?AMP*Math.sin(2*Math.PI*f*(ts-xm/vv)):0,pts=[];
      for(let i=0;i<=500;i++){const x=TX0+14*i/500;pts.push(V(x,y((x-TX0)/TU),0))}tStr.setPts(pts);hand.position.set(TX0-.25,y(0),0);
      for(const b of BEADS)b.position.set(b.userData.x,y((b.userData.x-TX0)/TU),.05);const yr=y(-TX0/TU);red.position.set(0,yr,.1);
      // the most advanced crest still on the string (the first crest left the hand at t = 1/4f)
      let shown=false;const lam=vv/f;if(running||t>0){let xm=vv*(ts-.25/f);if(xm>=0){while(xm>2)xm-=lam;
        if(xm>=0&&xm<=2){shown=true;const x=TX0+TU*xm;crestL.position.set(x,AMP+.95,.2);crestA.set(V(x,AMP+.55,.2),V(1,0,0));
          const x2=x-TU*lam;lamLine.visible=lamL.visible=xm-lam>=0;if(xm-lam>=0){lamLine.setPts([V(x2,AMP+.2,.15),V(x2,AMP+.4,.15),V(x2,AMP+.3,.15),V(x,AMP+.3,.15),V(x,AMP+.2,.15),V(x,AMP+.4,.15)]);lamL.setText(`λ = ${f2(lam)} m`);lamL.position.set((x+x2)/2,AMP+.6,.15)}}}}
      crestA.visible=crestA.label.visible=crestL.visible=shown;if(!shown)lamLine.visible=lamL.visible=false;
      lab.state={y:yr/AMP}}
    else if(P.sys==='pulse'){const ts=t/M.SLOW,pts=[];for(let i=0;i<=500;i++){const xm=i/500*M.LS;pts.push(V(SX0+SU*xm,PH*M.pulseY(xm,ts,vv,P.end),0))}pStr.setPts(pts);
      const ye=PH*M.pulseY(M.LS,ts,vv,P.end);ring.position.set(SX0+SU+.12,ye,0);
      const back=ts*vv>M.LS-.15+.15;pMsg.setText(!(running||t>0)?'':back?(P.end==='fixed'?'it comes back upside down':'it comes back the right way up'):'pulse heading for the end');lab.state={ts}}
    else if(P.sys==='string'){const ph=2*Math.PI*t,pts=[];for(let i=0;i<=400;i++){const xm=i/400*M.LS;pts.push(V(SX0+SU*xm,YS*M.drivenY(P.fd,vv,xm,ph),0))}
      pts.push(V(SX0+SU+.32,0,0));dStr.setPts(pts);vibRod.position.set(SX0-.2,YS*M.A0*Math.cos(ph),0);lab.state={ph}}
    else if(P.sys==='pipe'){const ph=2*Math.PI*t,c=Math.cos(ph),SA=.32;
      for(const d of DOTS){const x=d.userData.x;d.position.set(SX0+SU*x+SA*M.pipeS(P.pipe,P.n,1,x)*c,d.userData.y,0)}
      const sp=[],pp=[];for(let i=0;i<=200;i++){const x=i/200;sp.push(V(SX0+SU*x,DY+M.pipeS(P.pipe,P.n,1,x)*c,.02));pp.push(V(SX0+SU*x,PY+.85*pres(x)*c,.02))}sCur.setPts(sp);pCur.setPts(pp);lab.state={ph}}
    else{const tt=t%1,m=Math.abs(Math.cos(Math.PI*(P.f1-P.f2)*t));head.setPts([V(BX0+(BX1-BX0)*tt,BY-1.65,ZB+.02),V(BX0+(BX1-BX0)*tt,BY+1.65,ZB+.02)]);spk.scale.setScalar(.55+.75*m);lab.state={loud:m}}}
  function reset(){t=0;running=false;lab.setPlaying(false);lab.graph.clear();layout()}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  function hear(){try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;hearCtx=hearCtx||new AC();const c=hearCtx,now=c.currentTime,g=c.createGain();
      g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.12,now+.05);g.gain.setValueAtTime(.12,now+2.8);g.gain.linearRampToValueAtTime(0,now+3);g.connect(c.destination);
      for(const f of[P.f1,P.f2]){const o=c.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);o.start(now);o.stop(now+3.05)}}catch{}}
  layout();setGraph();
  const inspect=[
    {obj:red,title:'Red bead on the string',read:l=>[['moves','up and down only'],['height now',`${f2(l.state?.y??0)} × a`],['period',`${f2(1000/P.f)} ms`],['wave speed',`${f1(v())} m/s`],['wavelength',`${f2(M.lambda(v(),P.f))} m`]],note:()=>'It never travels along the string: the wave is the pattern, not the beads.'},
    {obj:wall,title:'Far end',read:()=>[['end',P.end==='fixed'?'clamped':'ring on a smooth rod'],['reflected pulse',P.end==='fixed'?'inverted (phase change π)':'not inverted'],['there and back',`${f1(2*M.LS/v()*1000)} ms`]],note:()=>'A clamped end is a node; a free end is an antinode.'},
    {obj:vib,title:'Vibrator',read:()=>{const q=M.nearest(P.fd,v());return[['frequency',`${P.fd} Hz`],['its own swing',`${M.A0} mm`],['biggest swing on the string',`${f1(M.drivenMax(P.fd,v()))} mm`],['nearest natural frequency',`${f1(q.fn)} Hz (n = ${q.n})`]]},note:()=>'Only at f_n = nv/2L do the reflections add up; the peak is limited by friction.'},
    {obj:weight,title:'Hanging weight',read:()=>[['tension T',`${P.T} N`],['mass per metre μ',`${P.mu} g/m`],['v = √(T/μ)',`${f1(v())} m/s`],['f₁ = v/2L',`${f1(M.fString(1,v()))} Hz`]],note:()=>'A heavier weight raises every harmonic by √(weight).'},
    {obj:tube,title:'Air column',read:()=>{const vs=M.vSound(P.temp);return[['speed of sound',`${f1(vs)} m/s at ${P.temp} °C`],['this note',`${f0(M.fPipe(P.pipe,P.n,P.Lp,vs))} Hz`],['lowest note',`${f0(M.fPipe(P.pipe,1,P.Lp,vs))} Hz`],['wavelength',`${f2(vs/M.fPipe(P.pipe,P.n,P.Lp,vs))} m`],['closed end',P.pipe==='closed'?'displacement node, pressure antinode':'none'],['open end','displacement antinode, pressure node']]},note:()=>P.pipe==='closed'?'Closed pipe: (2n − 1)v/4L, odd harmonics only. Where the air cannot move, the pressure changes most.':'Open pipe: nv/2L, every harmonic. Where the air cannot move, the pressure changes most.'},
    {obj:bBack,title:'Combined sound',read:()=>[['fork 1',`${P.f1} Hz`],['fork 2',`${P.f2} Hz`],['pitch heard',`${f1((P.f1+P.f2)/2)} Hz`],['beats',`${M.beat(P.f1,P.f2)} per second`]],note:()=>'The dashed envelope is 2|cos π(f₁ − f₂)t|: loud when in step, silent when opposite.'}];
  const shot=(y,port=27)=>({pos:[0,y+.4,16],target:[0,y,0],fov:44,drift:.03,portrait:{pos:[0,y,port],target:[0,y,0],fov:62}});
  return{layers:L,inspect,
    shots:{travel:shot(.2),pulse:shot(.2),string:shot(.2),pipe:shot(.6),beats:shot(3.4,25)},
    onStep(){setGraph();reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;if(k==='graph'){setGraph();return}const was=running;setGraph();
      if(P.sys==='string'||P.sys==='pipe'||P.sys==='beats'){layout();return}if(was)go();else reset()},
    action(id){if(id==='go')go();
      else if(SC[id]){P.sys=id;setGraph();reset();lab.rig.go(id)}
      else if(id==='end'){P.end=P.end==='fixed'?'free':'fixed';go()}
      else if(id==='pipeKind'){P.pipe=P.pipe==='closed'?'open':'closed';layout()}
      else if(id==='hear')hear()},
    play(){if(!running)go();else lab.setPlaying(!lab.playing)},
    onTheme(){lab.graph.legend();lab.graph.dirty=true},
    update(dt){if(!running||!lab.playing)return;t+=Math.min(dt,.05)*(P.slow?.25:1);
      if(P.sys==='pulse'&&t/M.SLOW>1.85/v()){running=false;lab.setPlaying(false)}
      place();if(P.sys==='travel'&&lab.graph.on)lab.graph.push(t/M.SLOW*1000,{y:lab.state.y})}}}

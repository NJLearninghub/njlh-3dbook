// World: a gas cylinder with a piston beside its P–V diagram. The piston rises and falls with the volume, the gas and
// its molecules glow with temperature, heat arrows show Q going in or out, a striped jacket marks "no heat", and the
// diagram traces the path while it shades the work (the area under the curve; for a cycle, the enclosed area).
// All numbers come from model.js, so the drawing and the panel always agree.
import * as THREE from 'three';
import {ink,fill,arrow,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const box=(w,h,d,color=0xffffff,glow=0,o={})=>ink(new THREE.BoxGeometry(w,h,d),{mat:fill(color,glow),...o});
const see=(color,op=.3)=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide});
const f0=v=>Math.round(v),fs=v=>Math.round(v)<0?'−'+Math.abs(Math.round(v)):String(Math.round(v)),f1=v=>(+v).toFixed(1);
const GREY='#7a705e',cl=x=>x<0?0:x>1?1:x;
const tcol=(T,c=new THREE.Color())=>c.setHSL(.62*(1-cl((T-150)/450)),.78,.52);
const nice=m=>{const e=Math.pow(10,Math.floor(Math.log10(m))),f=m/e;return(f<=1?1:f<=2?2:f<=5?5:10)*e};
const KINDS=['isobaric','isochoric','isothermal','adiabatic'];

export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const txt=(t,x,y,size=.32,color=GREY)=>{const l=label(t,{size,color});l.position.set(x,y,.3);root.add(l);return l};
  {const f=box(16,.06,4,0xe2dccd,0,{shadow:false});root.add(f)}

  // ---------- cylinder at x = CX; the gas column is 0.3 + 4 × V/Vmax tall ----------
  const CX=-4.3,BASE=.9,CR=1,HMAX=4;
  const stand=box(2.8,.5,2.4,0x8a8070);stand.position.set(CX,BASE-.3,0);root.add(stand);
  const standL=label('',{size:.32,color:GREY});standL.position.set(CX,.25,1.4);root.add(standL);
  const wall=ink(new THREE.CylinderGeometry(CR,CR,HMAX+1.2,32,1,true),{mat:see(0xbcd6e6,.14),shadow:false});wall.position.set(CX,BASE+(HMAX+1.2)/2,0);root.add(wall);
  const floorD=ink(new THREE.CylinderGeometry(CR,CR,.08,32),{mat:fill(0x9aa4ab)});floorD.position.set(CX,BASE,0);root.add(floorD);
  const gas=new THREE.Mesh(new THREE.CylinderGeometry(CR-.04,CR-.04,1,32),see(0xffffff,.35));root.add(gas);
  const piston=ink(new THREE.CylinderGeometry(CR-.02,CR-.02,.22,32),{mat:fill(0x5f6b73)});root.add(piston);
  const rod=ink(new THREE.CylinderGeometry(.08,.08,1.4,10),{mat:fill(0x5f6b73)});root.add(rod);
  const load=box(.9,.45,.9,0x3d4448);root.add(load);
  const pins=[-1,1].map(s=>{const b=box(.35,.12,.35,0xc8433a);root.add(b);b.userData.s=s;return b});
  const jacket=new THREE.Group();root.add(jacket);
  {const shell=new THREE.Mesh(new THREE.CylinderGeometry(CR+.18,CR+.18,HMAX+1.2,32,1,true),see(0xd8d2c4,.55));jacket.add(shell);
   for(let i=0;i<10;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(CR+.19,.025,6,40),new THREE.MeshBasicMaterial({color:0x9a917f}));r.rotation.x=Math.PI/2;r.position.y=-(HMAX+1.2)/2+.3+i*.58;jacket.add(r)}
   jacket.position.set(CX,BASE+(HMAX+1.2)/2,0);}
  const jacketL=label('insulated: Q = 0',{size:.32,color:GREY});root.add(jacketL);
  const MOL=[];for(let i=0;i<34;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:0x1d1b18}));const a=i*2.4,r=.25+.55*((i*37)%10)/10;
    m.userData.p=V(Math.cos(a)*r,.2+((i*53)%17)/17,Math.sin(a)*r);const d=V(Math.sin(i*1.7),Math.cos(i*2.3),Math.sin(i*.9)).normalize();m.userData.v=d;root.add(m);MOL.push(m)}
  const qIn=arrow(COL.acc2,{radius:.08,head:.32,text:'heat in'}),qOut=arrow(COL.blue,{radius:.08,head:.32,text:'heat out'});root.add(qIn,qOut,qIn.label,qOut.label);
  const wArr=arrow(COL.acc,{radius:.07,head:.3}),wL=label('',{size:.32,color:'#7b4dff'});root.add(wArr,wL);
  const gasL=label('',{size:.36}),pL=label('',{size:.34});root.add(gasL,pL);

  // ---------- P–V diagram ----------
  const X0=-1.3,X1=6.1,Y0=.9,Y1=5.5;
  {const b=box(X1-X0+1.6,Y1-Y0+1.3,.1,0xf6f1e6,0,{shadow:false});b.position.set((X0+X1)/2-.2,(Y0+Y1)/2+.05,-.6);root.add(b)}
  const axis=line(COL.ink);root.add(axis);const TK=[];for(let i=0;i<14;i++){const t=line(COL.ink),tl=label('',{size:.26,color:GREY});root.add(t,tl);TK.push({t,tl})}
  txt('V (L)',X1+.1,Y0-.55,.3);txt('P (kPa)',X0-.2,Y1+.45,.3);
  let Vb=50,Pb=200;const bx=v=>X0+v/Vb*(X1-X0),by=p=>Y0+p/Pb*(Y1-Y0),Z=-.5;
  const full=line(0x9a917f,{dashed:true}),ref=line(COL.blue,{dashed:true}),refL=label('',{size:.28,color:'#2b7de9'});root.add(full,ref,refL);
  const traced=line(COL.red);root.add(traced);const dot=ink(new THREE.SphereGeometry(.13,16,12),{mat:fill(COL.red,.4)});root.add(dot);
  const NA=400,aPos=new Float32Array(NA*6*3),aGeo=new THREE.BufferGeometry();aGeo.setAttribute('position',new THREE.BufferAttribute(aPos,3));aGeo.setDrawRange(0,0);
  const area=new THREE.Mesh(aGeo,see(COL.acc,.28));area.frustumCulled=false;root.add(area);
  const encl=new THREE.Mesh(new THREE.BufferGeometry(),see(COL.acc,.32));root.add(encl);
  const stL=[0,1,2,3].map(()=>{const l=label('',{size:.34});root.add(l);return l});
  const isoL=['#c8433a','#2b7de9'].map(c=>{const l=label('',{size:.28,color:c});root.add(l);return l});
  const head=label('',{size:.46,color:'#7b4dff'});head.position.set((X0+X1)/2,Y1+1.15,.3);root.add(head);
  const ledger=label('',{size:.36}),ledger2=label('',{size:.32,color:GREY});ledger.position.set((X0+X1)/2,-.35,.4);ledger2.position.set((X0+X1)/2,-.85,.4);root.add(ledger,ledger2);

  // ---------- runner ----------
  let u=0,running=false,ph=null,pts=[],Vmax=50,DUR=3;const sys=()=>P.sys;
  const segDur=()=>P.sys==='proc'?3:2.2;
  function sample(){pts=[];const n=ph.segs.length,N=60;for(let i=0;i<n;i++)for(let k=0;k<=N;k++){if(i&&!k)continue;pts.push(ph.segs[i].pt(k/N))}}
  function layout(){ph=M.path(P);sample();DUR=segDur()*ph.segs.length;
    Vmax=Math.max(...pts.map(q=>q.V),P.sys==='proc'&&P.proc!=='isochoric'?Math.max(P.V1,P.V2):0);const Pm=Math.max(...pts.map(q=>q.P));Vb=nice(Vmax*1.15);Pb=nice(Pm*1.15);
    // ticks: 5 or fewer per axis
    const sv=nice(Vb/5),sp=nice(Pb/5);let k=0;axis.setPts([V(X0,Y1,Z),V(X0,Y0,Z),V(X1,Y0,Z)]);
    for(let v=sv;v<=Vb+1e-9&&k<7;v+=sv,k++){const x=bx(v);TK[k].t.setPts([V(x,Y0,Z),V(x,Y0-.12,Z)]);TK[k].tl.setText(String(+v.toFixed(3)));TK[k].tl.position.set(x,Y0-.35,Z);TK[k].t.visible=TK[k].tl.visible=true}
    for(let p=sp;p<=Pb+1e-9&&k<14;p+=sp,k++){const y=by(p);TK[k].t.setPts([V(X0,y,Z),V(X0-.12,y,Z)]);TK[k].tl.setText(String(+p.toFixed(3)));TK[k].tl.position.set(X0-.5,y,Z);TK[k].t.visible=TK[k].tl.visible=true}
    for(;k<14;k++)TK[k].t.visible=TK[k].tl.visible=false;
    const closed=P.sys!=='proc';full.setPts(closed?pts.map(q=>V(bx(q.V),by(q.P),Z)):[]);full.visible=closed;
    // reference isotherm beside an adiabat; the two Carnot isotherms are labelled
    ref.visible=refL.visible=false;isoL.forEach(l=>l.visible=false);
    if(P.sys==='proc'&&P.proc==='adiabatic'){const A=ph.segs[0].A,r=[];for(let i=0;i<=60;i++){const v=A.V+(P.V2-A.V)*i/60;r.push(V(bx(v),by(A.P*A.V/v),Z))}ref.setPts(r);ref.visible=refL.visible=true;refL.setText('isotherm');const e=r.at(-1);refL.position.set(e.x+.2,e.y+.35,Z)}
    if(P.sys==='carnot'){const s=ph.states;isoL[0].setText(`T₁ = ${P.Th} K`);isoL[0].position.set(bx((s.A.V+s.B.V)/2)+.6,by(M.CARNOT_N*M.R*P.Th/((s.A.V+s.B.V)/2))+.35,Z);
      isoL[1].setText(`T₂ = ${P.Tc} K`);isoL[1].position.set(bx((s.C.V+s.D.V)/2),by(M.CARNOT_N*M.R*P.Tc/((s.C.V+s.D.V)/2))-.35,Z);isoL.forEach(l=>l.visible=true)}
    // state letters
    const names=P.sys==='proc'?['A','B']:['A','B','C','D'],st=ph.states,cx=(X0+X1)/2,cy=(Y0+Y1)/2;
    stL.forEach((l,i)=>{const n=names[i];l.visible=!!n;if(!n)return;const s=st[n],x=bx(s.V),y=by(s.P),d=V(x-bx(Vmax/2),y-cy,0).normalize();l.setText(n);l.position.set(x+d.x*.4,y+d.y*.4+.05,Z)});void cx;
    encl.visible=false;if(closed){const sh=new THREE.Shape();pts.forEach((q,i)=>i?sh.lineTo(bx(q.V),by(q.P)):sh.moveTo(bx(q.V),by(q.P)));encl.geometry.dispose();encl.geometry=new THREE.ShapeGeometry(sh);encl.position.z=Z-.02}
    place()}
  function place(){const q=M.at(P,u,ph),s=q.seg,closed=P.sys!=='proc';
    // cylinder
    const H=.3+HMAX*q.V/Vmax*.92;gas.scale.y=H;gas.position.set(CX,BASE+H/2,0);gas.material.color.copy(tcol(q.T));gas.material.opacity=.3+.25*cl((q.T-150)/450);
    piston.position.set(CX,BASE+H+.11,0);rod.position.set(CX,BASE+H+.9,0);load.position.set(CX,BASE+H+.45,0);load.visible=s.kind==='isobaric';
    pins.forEach(b=>{b.position.set(CX+b.userData.s*(CR+.05),BASE+H+.3,0);b.visible=s.kind==='isochoric'});
    jacket.visible=jacketL.visible=s.kind==='adiabatic';jacketL.position.set(CX,BASE+HMAX+1.6,.4);
    gasL.setText(`${f0(q.T)} K`);gasL.position.set(CX,BASE+Math.min(H*.5,2)+.1,1.25);pL.setText(`P = ${f1(q.P)} kPa`);pL.position.set(CX-1.75,BASE+H+.15,.5);
    // what the cylinder stands on
    const hot=s.Q>1e-9,cold=s.Q<-1e-9,iso=s.kind==='isothermal';
    const hotRes=P.sys==='carnot'&&iso&&Math.abs(s.A.T-P.Th)<1e-6,coldRes=P.sys==='carnot'&&iso&&!hotRes;stand.userData.mesh.material.color.setHex(P.sys==='carnot'?(hotRes?0xd9573d:coldRes?0x5c9bd6:0x8a8070):hot?0xd9573d:cold?0x5c9bd6:0x8a8070);
    standL.setText(s.kind==='adiabatic'?'insulating stand':P.sys==='carnot'?(hotRes?`hot reservoir ${P.Th} K`:`cold reservoir ${P.Tc} K`):iso?(hot?`hot block at ${f0(s.A.T)} K`:`cold block at ${f0(s.A.T)} K`):hot?'heater on':'cooling block');
    const moving=running||u>0&&u<1;
    const qa=moving?1.1:0;qIn.set(V(CX-1.65,BASE-.55,.4),V(0,hot?qa:0,0));qOut.set(V(CX+1.65,BASE+.2,.4),V(0,cold?-qa:0,0));
    const dV=s.B.V-s.A.V,wl=Math.abs(dV)>1e-9&&moving?.9:0;wArr.set(V(CX+.45,BASE+H+1.7,0),V(0,Math.sign(dV)*wl,0));wL.visible=wl>0;wL.setText(dV>0?'gas does work':'work done on gas');wL.position.set(CX+1.9,BASE+H+2.1,.4);
    // diagram: traced path and shaded area
    const k=Math.min(Math.round(u*(pts.length-1)),pts.length-1),tr=pts.slice(0,k+1).map(p=>V(bx(p.V),by(p.P),Z));tr.push(V(bx(q.V),by(q.P),Z));traced.setPts(tr);dot.position.set(bx(q.V),by(q.P),Z+.05);
    // area under the current segment (proc: whole path)
    let n=0;const seg0=P.sys==='proc'?0:Math.round(q.i*60),from=seg0,to=k;
    if(!(closed&&u>=1))for(let i=from;i<to&&n<NA;i++){const a=pts[i],b=pts[i+1],xa=bx(a.V),xb=bx(b.V),ya=by(a.P),yb=by(b.P);if(Math.abs(xa-xb)<1e-6)continue;aPos.set([xa,Y0,Z,xb,Y0,Z,xb,yb,Z,xa,Y0,Z,xb,yb,Z,xa,ya,Z],n*18);n++}
    aGeo.setDrawRange(0,n*6);aGeo.attributes.position.needsUpdate=true;area.material.color.setHex(dV<0?COL.blue:COL.acc);
    encl.visible=closed&&u>=1;
    // headline and ledger
    if(P.sys==='proc'){head.setText(`${s.kind[0].toUpperCase()+s.kind.slice(1)}: W = ${fs(q.W)} J`);ledger.setText(`Q = ΔU + W:  ${fs(q.Q)} = ${fs(q.dU)} ${q.W<-.5?'−':'+'} ${Math.abs(f0(q.W))} J`);ledger2.setText(`n = ${M.moles(P).toFixed(2)} mol of ${M.GAS[P.gas].name}`)}
    else{const T=M.totals(P);
      if(P.sys==='cycle'){head.setText(u>=1?`Net work = enclosed area = ${f0(T.W)} J`:`Work so far ${f0(q.Wtot)} J`);ledger.setText(u>=1?(P.rev?`Anticlockwise: work put in, ${f0(-T.W)} J`:`Heat in ${f0(T.Qin)} J, out ${f0(T.Qout)} J: efficiency ${f1(T.eta*100)}%`):`${ph.names[q.i]} → ${ph.names[(q.i+1)%4]}: ${s.kind}, Q ${s.Q>=0?'in':'out'} ${f0(Math.abs(s.Q))} J`);ledger2.setText('back at A: ΔU = 0, so net Q = net W')}
      else{head.setText(P.rev?`Refrigerator: COP = ${T.cop.toFixed(2)}`:`Carnot engine: η = ${f1(T.carnot*100)}%`);
        ledger.setText(u>=1?(P.rev?`Takes ${f0(T.Qin)} J from cold, uses ${f0(-T.W)} J of work, gives ${f0(T.Qout)} J to hot`:`Q₁ = ${f0(T.Qin)} J in, Q₂ = ${f0(T.Qout)} J out, W = ${f0(T.W)} J`):`${ph.names[q.i]} → ${ph.names[(q.i+1)%4]}: ${s.kind}${s.kind==='adiabatic'?', Q = 0':`, Q ${s.Q>=0?'in':'out'} ${f0(Math.abs(s.Q))} J`}`);
        ledger2.setText(`1 mol of ${M.GAS[P.gas].name}`)}}
    lab.state={u}}
  function molecules(dt){const H=gas.scale.y,sp=1.4*Math.sqrt(M.at(P,u,ph).T/300);for(const m of MOL){const p=m.userData.p,v=m.userData.v;p.addScaledVector(v,sp*dt);
      const r=Math.hypot(p.x,p.z);if(r>CR-.15){const nx=p.x/r,nz=p.z/r,dot=v.x*nx+v.z*nz;if(dot>0){v.x-=2*dot*nx;v.z-=2*dot*nz}p.x=nx*(CR-.15);p.z=nz*(CR-.15)}
      if(p.y<.08){p.y=.08;v.y=Math.abs(v.y)}if(p.y>H-.08){p.y=Math.max(H-.08,.08);v.y=-Math.abs(v.y)}m.position.set(CX+p.x,BASE+p.y,p.z)}}
  function reset(){u=0;running=false;lab.setPlaying(false);layout();molecules(0)}
  function go(){reset();running=true;lab.setPlaying(true);lab.beep(240,.12,'triangle')}
  lab.state={};layout();molecules(0);
  const inspect=[
    {obj:gas,title:'The gas',read:l=>{const q=M.at(P,l.state?.u??0,ph);return[['amount',`${(ph.nr/M.R).toFixed(2)} mol`],['kind',M.GAS[P.gas].short],['P',`${f1(q.P)} kPa`],['V',`${f1(q.V)} L`],['T',`${f0(q.T)} K`],['γ',M.GAS[P.gas].gamma.toFixed(2)]]},note:()=>'Ideal gas: PV = nRT, and U depends on T only.'},
    {obj:piston,title:'Piston',read:l=>{const q=M.at(P,l.state?.u??0,ph);return[['process now',q.seg.kind],['work by gas so far',`${f0(P.sys==='proc'?q.W:q.Wtot)} J`]]},note:()=>'W > 0 when the gas pushes the piston out; W < 0 when the piston squeezes the gas.'},
    {obj:stand,title:'Under the cylinder',read:l=>{const q=M.at(P,l.state?.u??0,ph);return[['now',standL.userData.text||''],['heat this stage',`${f0(q.seg.Q)} J`]]}},
    {obj:dot,title:'Point on the P–V diagram',read:l=>{const q=M.at(P,l.state?.u??0,ph);return[['P',`${f1(q.P)} kPa`],['V',`${f1(q.V)} L`],['T = PV/nR',`${f0(q.T)} K`]]},note:()=>'Shaded area = work. 1 kPa × 1 L = 1 J.'}];
  return{layers:L,inspect,
    shots:{proc:{pos:[.6,3.3,13],target:[.6,3,0],fov:46,drift:.03,portrait:{pos:[.6,3.3,21],target:[.6,3.6,0],fov:62}},
      cycle:{pos:[.6,3.3,13],target:[.6,3,0],fov:46,drift:.03,portrait:{pos:[.6,3.3,21],target:[.6,3.6,0],fov:62}},
      carnot:{pos:[.6,3.3,13],target:[.6,3,0],fov:46,drift:.03,portrait:{pos:[.6,3.3,21],target:[.6,3.6,0],fov:62}}},
    onStep(){reset()},
    onPredict(){},
    onParam(k){if(k==='slow')return;const was=running;if(was)go();else reset()},
    action(id){if(id==='go')go();
      else if(id==='kind'){P.proc=KINDS[(KINDS.indexOf(P.proc)+1)%4];go()}
      else if(id==='gas'){P.gas=P.gas==='mono'?'di':'mono';go()}
      else if(id==='rev'){P.rev=!P.rev;go()}
      else if(id==='proc'||id==='cycle'||id==='carnot'){P.sys=id;if(id==='cycle'&&P.Pl>=P.P1)P.Pl=Math.max(20,P.P1-100);reset();lab.rig.go(id)}},
    play(){if(!running||u>=1)go();else lab.setPlaying(!lab.playing)},
    onTheme(){},
    update(dt){molecules(dt);if(!running||!lab.playing)return;u+=dt*(P.slow?.25:1)/DUR;if(u>=1){u=1;running=false;lab.setPlaying(false)}place()}}}

// World. Top: a particle gun accelerates an electron (or proton, alpha) through V; the particle flies right with its de Broglie
// wave drawn around its path, at a scale of 4 units per nanometre. Under it, a row of atoms 0.25 nm apart at the same scale,
// for comparison. Middle: a ball with its wave, which is far too short to draw. Bottom: a log ruler from 10⁻³⁵ m to 10⁻⁵ m.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const YG=5,XK=-6.4,XAn=-4.6,XE=5.8,SC=4;// SC: scene units per nm
  const fil=ink(new THREE.BoxGeometry(.15,1,.5),{mat:fill(0xffb35c,.8),shadow:false});fil.position.set(XK,YG,0);root.add(fil);
  const an=[0,1].map(k=>{const m=ink(new THREE.BoxGeometry(.12,.7,.6),{mat:fill(0x7d8794,0),shadow:false});m.position.set(XAn,YG+(k?.5:-.5),0);root.add(m);return m});
  const gL=label('',{size:.22,color:'#7b5cff'});gL.position.set((XK+XAn)/2,YG+1.05,0);root.add(gL);
  const pc=ink(new THREE.SphereGeometry(.12,18,12),{mat:fill(COL.blue,.6),shadow:false});root.add(pc);
  const wv=line(COL.blue);root.add(wv);const lL=label('',{size:.22,color:'#2b7de9'});lL.position.set(1,YG+1.15,0);root.add(lL);
  const lk=line(COL.blue);root.add(lk);
  // atoms
  const atoms=[];const aG=new THREE.SphereGeometry(.16,16,12),aM=fill(0xb9b2a5,0);for(let k=0;k<11;k++){const a=new THREE.Mesh(aG,aM);a.position.set(XAn+.6+k*.25*SC,YG-1.2,0);root.add(a);atoms.push(a)}
  const atL=label('atoms in a crystal, about 0.25 nm apart (same scale)',{size:.19,color:'#5b544a'});atL.position.set(.8,YG-1.75,0);root.add(atL);
  // ball
  const YB=2.4,ball=ink(new THREE.SphereGeometry(.35,28,20),{mat:fill(0xb3322a,0),shadow:false});root.add(ball);
  const bw=line(0xb3322a,{opacity:.8});root.add(bw);const bL=label('',{size:.2,color:'#b3322a'});bL.position.set(.6,YB+.75,0);root.add(bL);
  // log ruler
  const YR=.55,X0=-6.4,X1=6.4,E0=-35,E1=-5,lx=m=>X0+(X1-X0)*(Math.log10(m)-E0)/(E1-E0);
  const rl=line(0x2f2b26);rl.setPts([V(X0,YR),V(X1,YR)]);root.add(rl);
  for(let k=E0;k<=E1;k+=5){const t=line(0x2f2b26);t.setPts([V(lx(10**k),YR-.08),V(lx(10**k),YR+.08)]);root.add(t);const l=label(`10${k<0?'⁻':''}${[...String(Math.abs(k))].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} m`,{size:.15,color:'#8a8170'});l.position.set(lx(10**k),YR-.3,0);root.add(l)}
  const mark=(txt,col,up)=>{const t=line(col);root.add(t);const l=label(txt,{size:.16,color:col===COL.ink?'#2f2b26':'#'+new THREE.Color(col).getHexString()});root.add(l);
    const f=m=>{const x=lx(m);t.setPts([V(x,YR),V(x,YR+(up?.45:-.55))]);l.position.set(x,YR+(up?.65:-.78),0)};f.l=l;return f};
  const mBall=mark('ball λ',0xb3322a,true),mPart=mark('',COL.blue,true),mNuc=mark('nucleus',0x5b544a,false),mAtom=mark('atom',0x5b544a,false),mLight=mark('visible light',0xd9a400,false);
  mNuc(1e-14);mAtom(1e-10);mLight(5e-7);
  let t=0,run=true;
  function place(){const pt=M.PART[P.part],L=M.lam(P),Lnm=L*1e9;
    gL.setText(`${pt.name} accelerated through ${M.fmt(P.V)} V`);pc.children[0].material.color.setHex(P.part==='e'?COL.blue:P.part==='p'?COL.red:COL.acc2);
    lL.setText(`λ = ${M.fmt(Lnm)} nm`);bL.setText(`ball ${M.fmt(P.mb)} g at ${M.fmt(P.vb)} m/s: λ = ${M.fmt(M.lamBall(P))} m, far too small to draw`);
    mPart(L);mPart.l.setText(`${pt.name} λ`);mBall(M.lamBall(P));
    draw();lab.state={}}
  function draw(){const L=M.lam(P)*1e9*SC,x=XAn+.4+((t*1.4)%1)*(XE-XAn-.4),A=.32,pts=[],a=Math.max(.6,Math.min(3.2,4*L)),n=260;
    pc.position.set(x,YG,0);
    if(L<.05){wv.setPts([V(x-a,YG),V(x+a,YG)])}else{for(let k=0;k<=n;k++){const u=-a+2*a*k/n,env=Math.exp(-((u/(a*.6))**2));pts.push(V(x+u,YG+A*env*Math.sin(2*Math.PI*u/L)))}wv.setPts(pts)}
    const show=L>=.05&&L<4;lk.visible=show;if(show)lk.setPts([V(x,YG+.55),V(x,YG+.7),V(x+L,YG+.7),V(x+L,YG+.55)]);
    const xb=-5.5+((t*.35)%1)*11;ball.position.set(xb,YB,0);bw.setPts([V(xb-1,YB),V(xb+1,YB)])}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([0,3,12],[0,2.9,0],46,[0,3.2,20]),gun:shot([-.5,4.6,7],[-.5,4.4,0],46,[-.5,4.8,12]),ruler:shot([0,1.2,8.5],[0,1,0],46,[0,1.4,15])},
    onStep(){place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run}else if(id==='part'){P.part={e:'p',p:'a',a:'e'}[P.part]}place();lab.ui?.sync?.()},
    play(){run=!run},
    onTheme(){},
    update(dt){if(run){t+=Math.min(dt,.05)*.25;draw()}}}}

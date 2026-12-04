// World: a beam travels along +x from a lamp through polaroid P1 (pass axis vertical), an optional middle sheet P3 and P2.
// Each sheet is a grey disc with its pass axis drawn as a dark bar. The electric field is drawn as a wave: before P1 it keeps
// changing direction (unpolarised); after each sheet it vibrates along that sheet's axis, with amplitude √I. The beam fades
// with the intensity. On the right, I after P2 against the angle being turned, with a dot at the present angle.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),D=Math.PI/180;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const Y=2.6,X0=-6.2,X1=-2.6,X3=.4,X2=3.4,XE=6,R=1.15;
  const lamp=ink(new THREE.SphereGeometry(.35,24,16),{mat:fill(0xffe2a0,1.2),shadow:false});lamp.position.set(X0,Y,0);root.add(lamp);
  const lL=label('unpolarised light, I₀',{size:.22,color:'#5b544a'});lL.position.set(X0+.3,Y+.9,0);root.add(lL);
  const sheet=(x,name)=>{const g=new THREE.Group();g.position.set(x,Y,0);
    const disc=ink(new THREE.CylinderGeometry(R,R,.05,48),{mat:fill(0x6f6a62,0),shadow:false,thr:30});disc.rotation.z=Math.PI/2;disc.children[0].material=disc.children[0].material.clone();disc.children[0].material.transparent=true;disc.children[0].material.opacity=.35;g.add(disc);
    const bar=ink(new THREE.BoxGeometry(.06,2*R*.92,.12),{mat:fill(0x2f2b26,0),shadow:false});g.add(bar);
    const l=label(name,{size:.24});l.position.set(0,R+.35,0);g.add(l);root.add(g);g.userData.bar=bar;return g};
  const S1=sheet(X1,'P1'),S3=sheet(X3,'P3'),S2=sheet(X2,'P2');
  const beam=[0,1,2,3].map(()=>{const m=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.3,depthWrite:false});const b=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,1,24,1,true),m);b.rotation.z=Math.PI/2;root.add(b);return b});
  const seg=(b,a,c,I)=>{b.visible=c>a;b.scale.y=c-a;b.position.set((a+c)/2,Y,0);b.material.opacity=.06+.5*I};
  const waves=[0,1,2].map(()=>{const l=line(COL.acc2);root.add(l);return l}),w1=line(COL.acc),w3=line(COL.blue),w2=line(COL.ok);root.add(w1,w3,w2);
  const iL=[0,1,2].map(()=>{const l=label('',{size:.2,color:'#2f2b26'});root.add(l);return l});
  const aL=label('',{size:.22,color:'#2e9b5b'}),a3L=label('',{size:.22,color:'#2b7de9'});root.add(aL,a3L);
  // graph
  const GX=X2+.2,GY=Y+1.75,GW=3.4,GH=1.3;
  const gax=line(0x2f2b26);root.add(gax);const gc=line(COL.ok);root.add(gc);const dot=ink(new THREE.SphereGeometry(.07,16,12),{mat:fill(COL.red,.6),shadow:false});root.add(dot);
  const gT=label('',{size:.18,color:'#5b544a'}),gx0=label('0°',{size:.16,color:'#8a8170'}),gx1=label('180°',{size:.16,color:'#8a8170'}),gy=label('I₀/2',{size:.16,color:'#8a8170'});root.add(gT,gx0,gx1,gy);
  let t=0,run=false;
  const dir=a=>V(0,Math.cos(a*D),Math.sin(a*D));
  const wave=(l,a,b,ang,A,ph)=>{const pts=[],n=Math.max(8,Math.round((b-a)*24));const d=dir(ang);for(let k=0;k<=n;k++){const x=a+(b-a)*k/n,s=A*Math.sin(5*x-ph);pts.push(V(x,Y+s*d.y,s*d.z))}l.setPts(pts);l.visible=A>1e-3&&b>a};
  function draw(){const mid=!!P.mid,I3=M.I3(P),O=M.out(P),A0=.75,amp=I=>A0*Math.sqrt(I/.5)*.71;
    // unpolarised: three waves whose directions keep changing
    waves.forEach((l,k)=>wave(l,X0+.4,X1-.05,k*60+t*90*(1+k*.37),A0*.7,4*t+k*2));
    wave(w1,X1+.05,mid?X3-.05:X2-.05,0,amp(.5),4*t);
    w3.visible=mid;if(mid)wave(w3,X3+.05,X2-.05,P.th3,amp(I3),4*t);
    wave(w2,X2+.05,XE,P.th,amp(O),4*t)}
  function place(){const mid=!!P.mid;S3.visible=mid;
    S2.rotation.x=P.th*D;S3.rotation.x=P.th3*D;// rotation about the beam turns the pass axis from vertical
    const I3=M.I3(P),O=M.out(P);
    seg(beam[0],X0,X1,1);seg(beam[1],X1,mid?X3:X2,.5);seg(beam[2],X3,X2,mid?I3:0);beam[2].visible=mid;seg(beam[3],X2,XE,O);
    iL[0].setText(`I₁ = ${M.frac(.5)}`);iL[0].position.set((X1+(mid?X3:X2))/2,Y-1.2,0);
    iL[1].visible=mid;iL[1].setText(`I₃ = ${M.frac(I3)}`);iL[1].position.set((X3+X2)/2,Y-1.2,0);
    iL[2].setText(`I = ${M.frac(O)}`);iL[2].position.set((X2+XE)/2+.2,Y-1.2,0);
    aL.setText(`P2 at ${M.fmt(P.th)}°`);aL.position.set(X2,Y-R-.45,0);a3L.visible=mid;a3L.setText(`P3 at ${M.fmt(P.th3)}°`);a3L.position.set(X3,Y-R-.45,0);
    // graph: I after P2 against the angle being turned (P3's when the middle sheet is in, else P2's)
    const turn3=mid,pts=[];for(let k=0;k<=180;k++){const q=turn3?{...P,th3:k}:{...P,th:k};pts.push(V(GX+GW*k/180,GY+GH*M.out(q)/.5))}gc.setPts(pts);
    gax.setPts([V(GX,GY+GH+.1),V(GX,GY),V(GX+GW,GY)]);const a=turn3?P.th3:P.th,aa=((a%180)+180)%180;dot.position.set(GX+GW*aa/180,GY+GH*O/.5,0);
    gT.setText(turn3?'I after P2 as P3 turns':'I after P2 as P2 turns');gT.position.set(GX+GW/2,GY+GH+.35,0);gx0.position.set(GX,GY-.22,0);gx1.position.set(GX+GW,GY-.22,0);gy.position.set(GX-.35,GY+GH,0);
    draw();lab.state={}}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{main:shot([-3.5,5.2,10],[0,2.6,0],46,[-4,6,17]),side:shot([0,3,11.5],[0,2.9,0],46,[0,3.2,19])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go'){run=!run;lab.setPlaying(run)}else if(id==='mid'){P.mid=P.mid?0:1;if(P.mid)P.th=90}else if(id==='cross'){P.th=90}place();lab.ui?.sync?.()},
    play(){run=!run;lab.setPlaying(run)},
    onTheme(){},
    update(dt){const s=Math.min(dt,.05);t+=s;if(run&&lab.playing){if(P.mid)P.th3=(P.th3+s*30)%180;else P.th=(P.th+s*30)%360;place();lab.ui?.sync?.()}else draw()}}}

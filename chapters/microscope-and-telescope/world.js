// World. An optical bench in the x–y plane with the principal axis along x. Every ray is traced with the thin-lens rule
// (a ray meeting a lens of focal length f at height y leaves with slope s′ = s − y/f), which is exact for paraxial rays and
// puts every image where the lens formula says. Lengths along the axis are to scale for each instrument; heights are drawn
// larger than lengths (the ratio is written on the figure), which keeps straight rays straight and crossings where they belong.
//   simple: one lens; the object (a candle) inside F; the faint candle is the same object seen directly at D = 25 cm, for comparison.
//   compound: objective (left) makes a real, inverted, magnified image; the eyepiece magnifies it again.
//   telescope: a large long-focus objective and a small short-focus eyepiece; parallel rays from a far object at angle α; the objective's image sits at its focal plane; the eyepiece sends
//   the rays out at the larger angle β (true angles are written, since the stretched heights change how they look).
// Dashed lines are extensions back to a virtual image.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z),D=Math.PI/180;
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  let ox=0,sx=.3,sy=.5,y0=3.6;const W=(x,y)=>V(ox+x*sx,y0+y*sy);
  const ax=line(0x5b544a,{dashed:true,opacity:.6});root.add(ax);
  const glass=fill(0xbfe3f2,.12);glass.transparent=true;glass.opacity=.6;
  const mkLens=()=>{const m=ink(new THREE.SphereGeometry(1,28,18),{mat:glass,thr:40,shadow:false});root.add(m);const l=label('',{size:.22,color:'#5b544a'});root.add(l);return{m,l}};
  const lenses=[mkLens(),mkLens()];
  const mkDot=()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),new THREE.MeshBasicMaterial({color:0x2f2b26}));root.add(s);const l=label('',{size:.18,color:'#2f2b26'});root.add(l);return{s,l}};
  const dots=[mkDot(),mkDot(),mkDot(),mkDot()];
  // the object (and its images) drawn as a candle, as in the NCERT figures: rays start at the flame tip (height h). An image is
  // the same candle scaled by its magnification, flame down when inverted. The telescope's far object is off the figure, so its
  // image is an arrow.
  function candle(body,text,op=1){const g=new THREE.Group(),k=new THREE.Group();g.add(k);const mt=(c,gl)=>{const m=fill(c,gl);if(op<1){m.transparent=true;m.opacity=op}return m};
    const wax=ink(new THREE.BoxGeometry(1,.74,1),{mat:mt(body,.25),thr:30});wax.position.y=.37;
    const wick=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,6),new THREE.MeshBasicMaterial({color:0x2f2b26,transparent:op<1,opacity:op}));wick.position.y=.77;
    const fl=ink(new THREE.SphereGeometry(.5,16,12),{mat:mt(0xf2a93b,.6),thr:40,shadow:false});fl.scale.set(.6,.18,.6);fl.position.y=.88;
    const tip=ink(new THREE.ConeGeometry(.12,.1,12),{mat:mt(0xf2a93b,.6),thr:40,shadow:false});tip.position.y=.95;// flame tip at exactly 1
    k.add(wax,wick,fl,tip);g.label=label(text,{color:'#'+body.toString(16).padStart(6,'0'),size:.8});
    g.set=(base,H,depth=1)=>{const vis=Math.abs(H)>.02;g.visible=vis;g.label.visible=vis;if(!vis)return;
      g.position.copy(base);k.scale.set(.2,H,.36*depth);g.label.position.copy(base).add(V(0,H+(H>0?.3:-.3),0))};
    return g}
  const obj=candle(COL.acc,'object'),ghost=candle(COL.acc,'object seen directly at 25 cm',.35),
        mid=candle(COL.red,'first image (real)'),img=candle(COL.red,'final image (virtual)'),
        midT=arrow(COL.red,{radius:.04,head:.2,text:'image of the far object'});
  const farL=label('from a very far object: the rays arrive parallel',{size:.2,color:'#5b544a'});root.add(farL,midT,midT.label);
  for(const a of [obj,ghost,mid,img])root.add(a,a.label);
  const cols=[COL.acc2,COL.ok,COL.blue],rays=cols.map(c=>({path:line(c),ext:line(c,{dashed:true,opacity:.7})}));for(const r of rays)root.add(r.path,r.ext);
  const eye=ink(new THREE.SphereGeometry(.22,20,14),{mat:fill(0xffffff,.05)});const pupil=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),new THREE.MeshBasicMaterial({color:0x2f2b26}));root.add(eye,pupil);
  const titleL=label('',{size:.26,color:'#1d1b18'}),infoL=label('',{size:.24,color:'#c8433a'}),scaleL=label('',{size:.19,color:'#8a8170'});root.add(titleL,infoL,scaleL);
  const trace=(x,y,s,ls)=>{const pts=[[x,y]];for(const L of ls){y+=s*(L.x-x);x=L.x;pts.push([x,y]);s-=y/L.f}return{pts,x,y,s}};
  function drawRay(r,res,{outLen=2.2,back=null}){const pts=res.pts.map(([x,y])=>W(x,y));
    const dir=V(sx,res.s*sy).normalize(),end=pts[pts.length-1].clone().addScaledVector(dir,outLen);pts.push(end);r.path.setPts(pts);r.path.visible=true;
    r.ext.visible=back!=null;if(back!=null)r.ext.setPts([W(res.x,res.y),W(back,res.y+res.s*(back-res.x))])}
  function setLens(k,x,f,half,name,th){const q=lenses[k];q.m.visible=q.l.visible=true;q.m.position.copy(W(x,0));q.m.scale.set(th??Math.min(.16,.05+half*.04),half,half*.5);
    q.l.setText(`${name}, f = ${M.fmt(f)} cm`);q.l.position.copy(W(x,0)).add(V(0,half+.35,0))}
  function setDot(k,x,t){const q=dots[k];q.s.visible=q.l.visible=true;q.s.position.copy(W(x,0));q.l.setText(t);q.l.position.copy(W(x,0)).add(V(0,-.3,0))}
  function place(){const near=P.fin==='near';for(const q of [...lenses,...dots])q.s?(q.s.visible=q.l.visible=false):(q.m.visible=q.l.visible=false);
    for(const r of rays){r.path.visible=r.ext.visible=false}for(const a of [obj,ghost,mid,img,midT])a.visible=a.label.visible=false;farL.visible=false;
    let xa,xb,eyeX,info,title;
    if(P.part==='simple'){const f=P.f,u=M.simpleU(P),h=1,m=M.simpleM(P),hi=near?h*M.DD/-u:null;
      xa=-27;xb=6;sx=11/(xb-xa);ox=-sx*(xa+xb)/2;y0=3.9;sy=Math.min(.6,3.4/(near?hi:h*3));
      setLens(0,0,f,Math.max(1.2,(near?hi:3)*1.05)*sy,'convex lens');setDot(0,-f,'F');setDot(1,f,'F′');
      obj.visible=true;obj.set(W(u,0),h*sy);obj.label.setText('object');
      ghost.set(W(-M.DD,0),h*sy);
      const R=[trace(u,h,0,[{x:0,f}]),trace(u,h,h/u,[{x:0,f}])];R.forEach((res,i)=>drawRay(rays[i],res,{back:near?-M.DD:null}));
      if(near){img.set(W(-M.DD,0),hi*sy,Math.min(3,hi/h));img.label.setText('image (virtual, erect)')}
      eyeX=2.5;title='Simple microscope (magnifying glass)';
      info=near?`image at 25 cm, ${M.fmt(m)}× taller than the object seen at 25 cm`:`rays leave parallel: image at infinity, m = D/f = ${M.fmt(m)}`}
    else if(P.part==='compound'){const fo=P.fo,fe=P.fe,s=P.s,u=M.uo(P),v=M.vo(P),ue=M.ue(P),h=.25;
      xa=near?s-M.DD-1:-5;xb=s+5;sx=11/(xb-xa);ox=-sx*(xa+xb)/2;y0=4.5;
      setDot(0,-fo,'Fo');setDot(1,fo,'Fo′');setDot(2,s-fe,'Fe');setDot(3,s+fe,'Fe′');
      if(u==null){sy=.5;setLens(0,0,fo,1,'objective');setLens(1,s,fe,1,'eyepiece');eyeX=s+2.5;title='Compound microscope';info='no real first image here: move the lenses apart'}
      else{const hm=h*v/u,hf=near?hm*(-M.DD)/ue:null,R=[trace(u,h,0,[{x:0,f:fo},{x:s,f:fe}]),trace(u,h,h/u,[{x:0,f:fo},{x:s,f:fe}])];
        const ymax=Math.max(Math.abs(hm),near?Math.abs(hf):0,...R.flatMap(r=>r.pts.map(p=>Math.abs(p[1]))));sy=Math.min(.6,3.7/ymax);
        const hO=Math.max(.45,Math.max(h,...R.map(r=>Math.abs(r.pts[1][1])))*1.3*sy+.15);setLens(0,0,fo,hO,'objective');setLens(1,s,fe,Math.max(hO*1.8,Math.max(...R.map(r=>Math.abs(r.pts[2][1])))*1.15*sy+.2),'eyepiece');
        obj.visible=true;obj.set(W(u,0),h*sy);obj.label.setText('object');mid.set(W(v,0),hm*sy,Math.min(3,Math.abs(hm/h)));mid.label.setText('first image (real, inverted)');
        R.forEach((res,i)=>drawRay(rays[i],res,{back:near?s-M.DD:null}));
        if(near){img.set(W(s-M.DD,0),hf*sy,3);img.label.setText('final image (virtual, inverted)')}
        eyeX=s+2.5;title='Compound microscope';info=`object ${M.fmt(-u)} cm from the objective · m = ${M.fmt(M.mo(P))} × ${M.fmt(M.me(P))} = ${M.fmt(M.mc(P))}`+(near?'':' (image at infinity)')}}
    else{const Fo=P.Fo,Fe=P.Fe,L=M.lenT(P),t=Math.tan(P.al*D),a=M.APT,yi=-Fo*t;
      // a big objective (radius a) facing a far object: parallel rays come in from the left edge; a small eyepiece near Fo′
      xb=L+12;sx=9/xb;xa=-3/sx;ox=-sx*(xa+xb)/2;y0=4.2;sy=2.1/a;
      const R=[.85*a,0,-.85*a].map(y=>trace(xa,y-t*xa,-t,[{x:0,f:Fo},{x:L,f:Fe}]));
      const hO=a*1.1*sy;setLens(0,0,Fo,hO,'objective (large)',.07);setDot(0,Fo,near?'Fo′':'Fo′ and Fe');
      setLens(1,L,Fe,Math.min(hO*.5,Math.max(.3,Math.max(...R.map(r=>Math.abs(r.pts[2][1])))*1.25*sy+.08)),'eyepiece (small)',.13);if(near)setDot(1,L-Fe,'Fe');
      R.forEach((res,i)=>drawRay(rays[i],res,{outLen:2,back:null}));
      midT.visible=true;midT.set(W(Fo,0),V(0,yi*sy));midT.label.setText('image of the far object');
      farL.visible=true;farL.position.copy(W(xa,0)).add(V(1.3,hO+.45,0));
      eyeX=L+3;title='Astronomical telescope'+(near?' (final image at 25 cm)':' (normal adjustment)');
      info=`α = ${M.fmt(P.al)}° in, β = ${M.fmt(M.beta(P))}° out · m = ${M.fmt(M.mt(P))} · length ${M.fmt(L)} cm`}
    ax.setPts([W(xa,0),W(xb,0)]);
    eye.position.copy(W(eyeX,0));pupil.position.copy(W(eyeX,0)).add(V(-.17,0,0));
    titleL.setText(title);titleL.position.set(0,P.part==='simple'?y0+4:y0+3.3,0);
    infoL.setText(info);infoL.position.set(0,.6,0);
    scaleL.setText(`lengths along the axis to scale · heights drawn ${M.fmt(sy/sx)}× larger`);scaleL.position.set(0,infoL.position.y-.38,0);
    lab.state={}}
  let run=false,sync=0;
  const key=()=>P.part==='simple'?'f':P.part==='compound'?'s':'Fe';
  const range={f:[10,2.5],s:[9,20],Fe:[12,2]};
  function go(){run=!run;if(run){const k=key(),[a,b]=range[k];if(Math.abs(P[k]-b)<.05)P[k]=a}lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{bench:shot([0,4,14],[0,3.6,0],46,[0,4.2,24]),side:shot([5,5.5,12],[0,3.4,0],46,[7,6,21])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='fin'){P.fin=P.fin==='near'?'inf':'near';place()}
      else if(id==='part'){P.part=M.PARTS[(M.PARTS.indexOf(P.part)+1)%3];run=false;lab.setPlaying(false);place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){if(run&&lab.playing){const k=key(),[a,b]=range[k],step=Math.min(dt,.05)*(b-a)/5;P[k]=b>a?Math.min(b,P[k]+step):Math.max(b,P[k]+step);
      if(P[k]===b){run=false;lab.setPlaying(false)}place();sync+=dt;if(sync>.15){sync=0;lab.ui?.sync?.()}}}}}

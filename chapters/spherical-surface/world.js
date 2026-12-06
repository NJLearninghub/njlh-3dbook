// World: an optical bench in the x–y plane. The principal axis runs along x at height Y0; the surface's pole is at x = 0.
// Medium 1 (left) and medium 2 (right) are tinted blocks, darker for a higher index. Lengths along the axis are to scale
// (SX units per cm); heights are drawn larger (SY per cm, labelled). Paraxial rays bend at the plane of the pole, as in the
// textbook figures; the drawn curvature of the surface is only a sketch of its shape.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import {drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const SX=.045,SY=.3,Y0=3.4,XM=160,YM=10;
const X=x=>x*SX,Y=y=>Y0+y*SY,P2=(x,y)=>V(X(x),Y(y));
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const ax=line(0x5b544a,{dashed:true,opacity:.6});ax.setPts([P2(-XM,0),P2(XM,0)]);root.add(ax);
  const tk=[];for(let x=-150;x<=150;x+=10)if(x)tk.push(P2(x,-.25),P2(x,.25));root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:0x8a8170})));
  const scaleL=label('axis ticks every 10 cm · heights drawn about 7× larger than lengths',{size:.2,color:'#8a8170'});scaleL.position.set(0,Y(-YM)-.55,0);root.add(scaleL);
  // the two media
  const H=YM*SY,D=1.6;let blocks=[];
  const sag=y=>{const c=P.shape==='flat'?0:Math.min(1.1,22/P.R);return(P.shape==='concave'?-1:1)*c*(y/H)**2};   // drawn shape only
  const tint=n=>{const m=fill(0x9fd3ea,.08);m.transparent=true;m.opacity=Math.min(.55,.06+(n-1)*.7);m.depthWrite=false;return m};
  function buildMedia(){for(const b of blocks){root.remove(b);b.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()})}blocks=[];
    const curve=[];for(let i=0;i<=24;i++){const y=-H+2*H*i/24;curve.push([sag(y),y])}
    const mk=(pts,n)=>{const s=new THREE.Shape(pts.map(([x,y])=>new THREE.Vector2(x,y)));const g=new THREE.ExtrudeGeometry(s,{depth:D,bevelEnabled:false,curveSegments:1});g.translate(0,Y0,-D/2);
      const b=ink(g,{mat:tint(n),thr:30,shadow:false});root.add(b);blocks.push(b)};
    mk([[X(-XM),-H],...curve,[X(-XM),H]],P.n1);mk([...curve,[X(XM),H],[X(XM),-H]],P.n2)}
  const m1L=label('',{size:.26,color:'#2b6f8f'}),m2L=label('',{size:.26,color:'#2b6f8f'});m1L.position.set(X(-120),Y(YM)+.45,0);m2L.position.set(X(120),Y(YM)+.45,0);root.add(m1L,m2L);
  // marks: pole, centre of curvature, the two foci
  const mk=()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0x2f2b26}));root.add(s);const l=label('',{size:.2,color:'#2f2b26'});root.add(l);return{s,l}};
  const marks=[mk(),mk(),mk()];
  // candle (as in the lenses lab): flame tip at height h
  function candle(body,text){const g=new THREE.Group(),k=new THREE.Group();g.add(k);
    const wax=ink(new THREE.BoxGeometry(1,.74,1),{mat:fill(body,.25),thr:30});wax.position.y=.37;
    const fl=ink(new THREE.SphereGeometry(.5,16,12),{mat:fill(0xf2a93b,.6),thr:40,shadow:false});fl.scale.set(.6,.18,.6);fl.position.y=.88;
    const tip=ink(new THREE.ConeGeometry(.12,.1,12),{mat:fill(0xf2a93b,.6),thr:40,shadow:false});tip.position.y=.95;
    k.add(wax,fl,tip);g.label=label(text,{color:'#'+body.toString(16).padStart(6,'0'),size:.8});
    g.set=(base,Hh,depth=1)=>{const vis=Math.abs(Hh)>.02;g.visible=vis;g.label.visible=vis;if(!vis)return;g.position.copy(base);k.scale.set(.22,Hh,.4*depth);g.label.position.copy(base).add(V(0,Hh+(Hh>0?.32:-.32),0))};
    return g}
  const obj=candle(COL.acc,'object'),img=candle(COL.red,'image');root.add(obj,obj.label,img,img.label);
  const handle=ink(new THREE.SphereGeometry(.2,16,12),{mat:fill(COL.acc,.3)});root.add(handle);
  const cols=[COL.acc2,COL.ok,COL.blue],rays=cols.map(c=>({inc:line(c),out:line(c),ext:line(c,{dashed:true,opacity:.7})}));
  for(const r of rays)root.add(r.inc,r.out,r.ext);
  const vL=label('',{size:.24,color:'#c8433a'});root.add(vL);const off=label('',{size:.22,color:'#c8433a'});off.position.set(0,Y(YM)+1.05,0);root.add(off);
  function clip(x0,y0,dir,s){let t=dir>0?XM-x0:x0+XM;if(s!==0){const ty=((s*dir>0?YM:-YM)-y0)/(s*dir);if(ty>=0)t=Math.min(t,ty)}return[x0+dir*t,y0+s*dir*t]}
  let lastShape=null;
  function place(){const key=P.shape+P.R+'|'+P.n1+'|'+P.n2;if(key!==lastShape){lastShape=key;buildMedia()}
    m1L.setText(`medium 1: ${M.medium(P.n1)}, n₁ = ${P.n1.toFixed(2)}`);m2L.setText(`medium 2: ${M.medium(P.n2)}, n₂ = ${P.n2.toFixed(2)}`);
    const U=M.U(P),h=P.h,vv=M.v(P),mm=M.m(P),r=M.Rs(P),F2=M.f2(P),F1=M.f1(P),k=P.n1/P.n2;
    const mp=[[r,'C'],[F1,'F₁'],[F2,'F₂']];
    marks.forEach((q,i)=>{const [x,t]=mp[i];const vis=isFinite(x)&&Math.abs(x)<XM;q.s.visible=q.l.visible=vis;if(vis){q.s.position.copy(P2(x,0));q.l.setText(t);q.l.position.copy(P2(x,-1.6))}});
    obj.set(P2(U,0),h*SY);handle.position.copy(P2(U,0));
    // three rays from the flame tip: [height where it meets the surface plane, slope after refraction]
    const R=[[h,isFinite(F2)?-h/F2:0],[0,k*(-h/P.u)],isFinite(r)?[h*r/(r-U),-h/(r-U)]:[NaN,0]];
    R.forEach(([yh,s],i)=>{const q=rays[i];const ok=isFinite(yh)&&Math.abs(yh)<=YM;q.inc.visible=q.out.visible=ok;q.ext.visible=false;if(!ok)return;
      q.inc.setPts([P2(U,h),P2(0,yh)]);const[xe,ye]=clip(0,yh,1,s);q.out.setPts([P2(0,yh),P2(xe,ye)]);
      if(isFinite(vv)&&vv<0){const yi=mm*h;if(Math.abs(vv)<XM&&Math.abs(yi)<=YM*1.5){q.ext.visible=true;q.ext.setPts([P2(0,yh),P2(vv,yi)])}}});
    const inView=isFinite(vv)&&Math.abs(vv)<XM&&Math.abs(mm*h)<=YM*1.5;img.visible=img.label.visible=inView;
    if(inView){img.set(P2(vv,0),mm*h*SY,Math.min(3,Math.abs(mm)));img.label.setText(`image (${M.real(P)?'real':'virtual'})`)}
    off.setText(!isFinite(vv)?'image at infinity: the rays go on parallel':!inView?`image at v = ${M.sgn(vv)} cm: off the figure`:'');
    vL.visible=inView;if(inView){vL.setText(`v = ${M.sgn(vv)} cm`);vL.position.copy(P2(vv,mm*h<0?mm*h-1.7:mm*h+1.9))}}
  drag(lab,[{obj:handle},{obj}],{plane:new THREE.Plane(V(0,0,1),0),onMove(it,pt){P.u=Math.min(150,Math.max(5,Math.round(-pt.x/SX)));place();lab.ui?.sync?.()},onEnd(){lab.ui?.sync?.()}});
  let run=false,sy=0;
  function go(){run=!run;if(run&&P.u<=6)P.u=150;lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{bench:shot([0,Y0+.6,15],[0,Y0-.2,0],46,[0,Y0+.8,26]),side:shot([5,Y0+3,12.5],[0,Y0-.2,0],46,[7,Y0+4,23])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='shape')P.shape=M.SHAPES[(M.SHAPES.indexOf(P.shape)+1)%3];else if(id==='swap'){const t=P.n1;P.n1=P.n2;P.n2=t}else if(id==='go'){go();return}place();lab.ui?.sync?.()},
    play(){go()},
    update(dt){if(run&&lab.playing){P.u=Math.max(5,P.u-Math.min(dt,.05)*12);if(P.u<=5){run=false;lab.setPlaying(false)}place();sy+=dt;if(sy>.15){sy=0;lab.ui?.sync?.()}}}}}

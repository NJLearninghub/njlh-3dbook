// World. An optical bench in the x–y plane: the principal axis along x at height Y0, the mirror or lens at x = 0, the object
// on the left. Lengths along the axis are to scale (0.08 units per cm); heights are drawn 4× larger than lengths (labelled), which
// keeps every straight ray straight and every crossing point where it belongs. Paraxial rays bend at the plane of the pole or
// optical centre, as in the textbook figures. Three rays from the top of the object: orange parallel to the axis, green through the
// pole / optical centre, blue through (or towards) the focus. The object is a candle; the rays start at its flame tip. Dashed lines are extensions back to a virtual image.
// Drag the object along the axis, or press Play to walk it in towards the mirror or lens.
import * as THREE from 'three';
import {ink,fill,label,line,COL} from '../../engine/sketch.js';
import {drag} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const SX=.08,SY=.32,Y0=3.6,XM=112,YM=10;
const X=x=>x*SX,Y=y=>Y0+y*SY,P2=(x,y)=>V(X(x),Y(y));
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const Ly={main:root};
  const ax=line(0x5b544a,{dashed:true,opacity:.6});ax.setPts([P2(-XM,0),P2(XM,0)]);root.add(ax);
  // ticks every 10 cm
  const tk=[];for(let x=-110;x<=110;x+=10)if(x)tk.push(P2(x,-.25),P2(x,.25));root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),new THREE.LineBasicMaterial({color:0x8a8170})));
  const scaleL=label('axis ticks every 10 cm · heights drawn 4× larger than lengths',{size:.2,color:'#8a8170'});scaleL.position.set(0,Y0-3.75,0);root.add(scaleL);
  // the optical element
  const el=new THREE.Group(),el2=new THREE.Group();root.add(el,el2);el.position.set(0,Y0,0);el2.position.set(.32,Y0,0);
  const glass=fill(0xbfe3f2,.12),silver=fill(0xd9d4c8,.05);
  function lathe(prof,mat){const g=new THREE.LatheGeometry(prof.map(([r,a])=>new THREE.Vector2(r,a)),40);g.rotateZ(-Math.PI/2);return ink(g,{mat,thr:30})}
  const RA=YM*SY;
  function lensShape(conv){const pts=[],n=16;const a=r=>conv?.05+.2*(1-(r/RA)**2):.06+.22*(r/RA)**2;
    for(let i=0;i<=n;i++){const r=RA*i/n;pts.push([r,a(r)])}for(let i=n;i>=0;i--){const r=RA*i/n;pts.push([r,-a(r)])}return lathe(pts,glass)}
  function mirrorShape(concave){const k=(concave?-1:1)*.35/RA**2,pts=[],n=16;for(let i=0;i<=n;i++){const r=RA*i/n;pts.push([r,k*r*r])}for(let i=n;i>=0;i--){const r=RA*i/n;pts.push([r,k*r*r+.14])}return lathe(pts,silver)}
  const shapes={cm:mirrorShape(true),vm:mirrorShape(false),cl:lensShape(true),dl:lensShape(false)};for(const s of Object.values(shapes))el.add(s);
  const sh2={cl:lensShape(true),dl:lensShape(false)};for(const s of Object.values(sh2))el2.add(s);
  const elL=label('',{size:.24,color:'#5b544a'});elL.position.set(0,Y0+RA+.45,0);root.add(elL);
  // focal points
  const mk=()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0x2f2b26}));root.add(s);const l=label('',{size:.2,color:'#2f2b26'});root.add(l);return{s,l}};
  const marks=[mk(),mk(),mk(),mk()];
  // object and image drawn as a candle, as in the NCERT figures: a rectangular body with the flame on top. The rays start at
  // the flame tip (the top of the object, height h). The image is the same candle scaled by m: below the axis (flame down) when
  // inverted, taller or shorter as magnified or diminished. Its depth into the page also scales with |m|.
  function candle(body,flame,text){const g=new THREE.Group(),k=new THREE.Group();g.add(k);
    const wax=ink(new THREE.BoxGeometry(1,.74,1),{mat:fill(body,.25),thr:30});wax.position.y=.37;
    const wick=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,6),new THREE.MeshBasicMaterial({color:0x2f2b26}));wick.position.y=.77;
    const fl=ink(new THREE.SphereGeometry(.5,16,12),{mat:fill(flame,.6),thr:40,shadow:false});fl.scale.set(.6,.18,.6);fl.position.y=.88;
    const tip=ink(new THREE.ConeGeometry(.12,.1,12),{mat:fill(flame,.6),thr:40,shadow:false});tip.position.y=.95;// flame tip at exactly 1 (height h)
    k.add(wax,wick,fl,tip);g.label=label(text,{color:'#'+body.toString(16).padStart(6,'0'),size:.8});
    g.set=(base,H,depth=1)=>{const vis=Math.abs(H)>.02;g.visible=vis;if(g.label)g.label.visible=vis;if(!vis)return;
      g.position.copy(base);k.scale.set(.22,H,.4*depth);if(g.label)g.label.position.copy(base).add(V(0,H+(H>0?.32:-.32),0))};
    return g}
  const obj=candle(COL.acc,0xf2a93b,'object'),img=candle(COL.red,0xf2a93b,'image');root.add(obj,obj.label,img,img.label);
  const handle=ink(new THREE.SphereGeometry(.2,16,12),{mat:fill(COL.acc,.3)});root.add(handle);
  const imgFaint=fill(COL.red,.35);imgFaint.transparent=true;
  // rays
  const cols=[COL.acc2,COL.ok,COL.blue],rays=cols.map(c=>({inc:line(c),out:line(c),ext:line(c,{dashed:true,opacity:.7}),con:line(c,{dashed:true,opacity:.35})}));
  for(const r of rays)root.add(r.inc,r.out,r.ext,r.con);
  const vL=label('',{size:.24,color:'#c8433a'});root.add(vL);const off=label('',{size:.22,color:'#c8433a'});off.position.set(0,Y0+RA+.95,0);root.add(off);
  // clip a ray from (x0,y0) going in x-direction dir with slope s to the box |x| ≤ XM, |y| ≤ YM
  function clip(x0,y0,dir,s){let t=dir>0?XM-x0:x0+XM;if(s!==0){const ty=((s*dir>0?YM:-YM)-y0)/(s*dir);if(ty>=0)t=Math.min(t,ty)}return[x0+dir*t,y0+s*dir*t]}
  function place(){const k=P.kind,lens=M.isLens(P),Fs=M.F(P),U=M.U(P),h=P.h,vv=M.v(P),mm=M.m(P),dir=lens?1:-1;
    for(const[n,s]of Object.entries(shapes))s.visible=n===k;
    const two=M.pair(P);el2.visible=two;sh2.cl.visible=two&&P.f2>0;sh2.dl.visible=two&&P.f2<0;
    elL.setText(two?`two lenses in contact: F = ${M.sgn(Fs)} cm`:`${M.NAME[k]}, f = ${M.sgn(M.f1(P))} cm`);
    // marks: mirror F and C; lens F on both sides and 2F
    const mp=lens?[[Fs,"F"],[-Fs,"F′"],[2*Fs,"2F"],[-2*Fs,"2F′"]]:[[Fs,'F'],[2*Fs,'C'],[null],[null]];
    marks.forEach((q,i)=>{const e=mp[i];const vis=e&&e[0]!=null&&Math.abs(e[0])<XM;q.s.visible=q.l.visible=!!vis;if(vis){q.s.position.copy(P2(e[0],0));q.l.setText(e[1]);q.l.position.copy(P2(e[0],-1.4))}});
    obj.set(P2(U,0),h*SY);handle.position.copy(P2(U,0));
    // rays: [hit y at x = 0, outgoing slope (in cm per cm, along dir), construction point the incident line aims at]
    const Fi=lens?-Fs:Fs,y3=-h*Fi/(U-Fi);
    const R=[[h,dir>0?-h/Fs:h/Fs],[0,h/U],[y3,0]];
    R.forEach(([yh,s],i)=>{const r=rays[i];const ok=isFinite(yh)&&Math.abs(yh)<=YM;r.inc.visible=r.out.visible=ok;r.ext.visible=r.con.visible=false;if(!ok)return;
      r.inc.setPts([P2(U,h),P2(0,yh)]);const[xe,ye]=clip(0,yh,dir,s);r.out.setPts([P2(0,yh),P2(xe,ye)]);
      if(i===2){const between=(Fi-U)*(0-Fi)>=0;if(!between&&Math.abs(Fi)<XM){r.con.visible=true;r.con.setPts([P2(Fi,0),P2(U,h)])}}
      if(isFinite(vv)&&!M.real(P)){const yi=mm*h;if(Math.abs(vv)<XM&&Math.abs(yi)<=YM*1.5){r.ext.visible=true;r.ext.setPts([P2(0,yh),P2(vv,yi)])}}});
    // image
    const inView=isFinite(vv)&&Math.abs(vv)<XM&&Math.abs(mm*h)<=YM*1.5;img.visible=img.label.visible=inView;
    if(inView){img.set(P2(vv,0),mm*h*SY,Math.min(3,Math.abs(mm)));img.label.setText(`image (${M.real(P)?'real':'virtual'}, ${mm<0?'inverted':'erect'})`)}
    off.setText(!isFinite(vv)?'image at infinity: the rays leave parallel':!inView?`image at v = ${M.sgn(vv)} cm, m = ${M.sgn(mm)}: off the figure`:'');
    vL.visible=inView;if(inView){vL.setText(`v = ${M.sgn(vv)} cm, m = ${M.sgn(mm)}`);vL.position.copy(P2(vv,mm*h<0?mm*h-1.6:mm*h+1.8))}
    lab.state={}}
  drag(lab,[{obj:handle},{obj}],{plane:new THREE.Plane(V(0,0,1),0),onMove(it,pt){P.u=Math.min(100,Math.max(1,Math.round(-pt.x/SX*2)/2));place();lab.ui?.sync?.()},onEnd(){lab.ui?.sync?.()}});
  let run=false,sy=0;
  function go(){run=!run;if(run&&P.u<=1.5)P.u=100;lab.setPlaying(run)}
  place();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:Ly,
    shots:{bench:shot([0,Y0+.6,15.5],[0,Y0-.3,0],46,[0,Y0+.8,27]),side:shot([5,Y0+3,13],[0,Y0-.3,0],46,[7,Y0+4,24])},
    onStep(){run=false;lab.setPlaying(false);place()},
    onParam(){place()},
    action(id){if(id==='go')go();else if(id==='kind'){P.kind=M.KINDS[(M.KINDS.indexOf(P.kind)+1)%4];P.maker=false;P.f2=0;run=false;lab.setPlaying(false);place()}
      else if(id==='maker'){P.maker=!P.maker;place()}lab.ui?.sync?.()},
    play(){go()},
    onTheme(){},
    update(dt){if(run&&lab.playing){P.u=Math.max(1,P.u-Math.min(dt,.05)*8);if(P.u<=1){run=false;lab.setPlaying(false)}place();sy+=dt;if(sy>.15){sy=0;lab.ui?.sync?.()}}}}}


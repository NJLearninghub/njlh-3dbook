// World. Rails (1 unit = 10 cm): two rails and a resistor in a downward field; the rod moves at a speed shown in proportion to v
// (wrapping round); its emf, current and force come from model.js. Cones show the current, which v × B sends along −z in the rod.
// "Let go" slows the rod with v = v0 e^(−t/τ) in real seconds (energy section, beyond the rationalised text).
// Leave (1 unit = 2 cm): an open rectangular loop leaves a field region (x < 0) in real time. Rotor (1 unit = 40 cm): a rod spins
// about one end inside a ring, slowed right down; green arrows show each piece's speed ωr.
import * as THREE from 'three';
import {ink,fill,label,line,arrow,COL} from '../../engine/sketch.js';
import {coneMarkers} from '../../engine/em.js';
import * as M from './model.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
export function build(lab){
  const P=lab.params,root=new THREE.Group();lab.scene.add(root);const L={main:root};
  const cu=fill(0xb87333,.12),grey=fill(0x9a917f),steel=fill(0xb8b2a6);
  const tube=(pts,r,mat)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'catmullrom',0),Math.max(8,pts.length*4),r,6,false),mat);
  const fieldDown=(g,xs,zs,y0,y1,dir=-1)=>{const cl=[];for(const x of xs)for(const z of zs){const a=V(x,dir<0?y0:y1,z),b=V(x,dir<0?y1:y0,z),l=line(COL.blue,{opacity:.35});l.setPts([a,b]);g.add(l);cl.push([[a,b],1])}
    const k=coneMarkers(COL.blue,cl.length*2,{r:.06,h:.18});k.place(cl,1.4);g.add(k)};
  // ── rails ──
  const rg=new THREE.Group();root.add(rg);
  fieldDown(rg,[-2.8,-1.4,0,1.4,2.8,4.2],[-2.2,-.75,.75,2.2],2.2,-.4);
  const bL=label('B (downwards)',{size:.28,color:'#2b7de9'});bL.position.set(4.4,2.5,0);rg.add(bL);
  const railG=new THREE.Group();rg.add(railG);let railKey='';
  const rod=ink(new THREE.CylinderGeometry(.07,.07,1,14),{mat:cu});rod.rotation.x=Math.PI/2;rg.add(rod);
  const rc=coneMarkers(COL.acc2,16,{r:.08,h:.24});rg.add(rc);
  const fA=arrow(COL.red,{radius:.05,head:.26,text:'F = BIl'}),pA=arrow(COL.ok,{radius:.05,head:.26,text:'your push'});rg.add(fA,fA.label,pA,pA.label);
  const chG=new THREE.Group();rg.add(chG);const chs=[];for(let i=0;i<5;i++){const s=ink(new THREE.SphereGeometry(.09,12,8),{mat:fill(COL.red,.3)});const a=arrow(COL.acc,{radius:.02,head:.12});chG.add(s,a);chs.push([s,a])}
  const qL=label('qvB',{size:.24,color:'#7b4dff'});chG.add(qL);
  const rL1=label('',{size:.28,color:'#e0662a'}),rL2=label('',{size:.24,color:'#5b544a'});rL1.position.set(0,-1.2,3.1);rL2.position.set(0,-1.7,3.1);rg.add(rL1,rL2);
  const X0=-3.5,X1=4.6,XS=-1.8;let xr=XS,vnow=P.v,coast=false;
  function rails(){const h=P.l/20;if(railKey!==String(h)){railKey=String(h);railG.clear();
      for(const z of[-h,h]){const r=ink(new THREE.CylinderGeometry(.05,.05,X1-X0,10),{mat:steel});r.rotation.z=Math.PI/2;r.position.set((X0+X1)/2,0,z);railG.add(r)}
      const zz=[];for(let i=0;i<=12;i++)zz.push(V(X0+(i%2?.18:-.18)*(i>0&&i<12),0,-h+2*h*i/12));railG.add(tube(zz,.03,fill(0x5b544a)));
      const rl=label(`R = ${P.R} Ω`,{size:.24,color:'#5b544a'});rl.position.set(X0-.7,.2,0);railG.add(rl)}
    else railG.children.filter(c=>c.isSprite).forEach(s=>s.setText?.(`R = ${P.R} Ω`));rod.scale.y=2*h+.3}
  function placeRod(){const h=P.l/20;rod.position.set(xr,.04,0);const I=M.emfRod(P.B,P.l/100,vnow)/P.R,on=Math.abs(vnow)>1e-3;
    rc.visible=on;if(on)rc.place([[[V(xr,.05,h),V(xr,.05,-h)],1],[[V(xr,.02,-h),V(X0,.02,-h)],1],[[V(X0,.02,-h),V(X0,.02,h)],1],[[V(X0,.02,h),V(xr,.02,h)],1]],1.1);
    const F=P.B*I*P.l/100,Fl=Math.min(2.4,.3+F/(M.railsF({...P,v:5})||1)*2.4);fA.visible=fA.label.visible=on;if(on)fA.set(V(xr,.35,h*.4),V(-Fl,0,0));
    pA.visible=pA.label.visible=on&&!coast;if(pA.visible)pA.set(V(xr,.35,-h*.4),V(Fl,0,0));
    chG.visible=P.charges;chs.forEach(([s,a],i)=>{const z=-h+2*h*(i+.5)/5;s.position.set(xr,.22,z);a.set(V(xr,.22,z+.12),V(0,0,-.5))});qL.position.set(xr+.5,.5,h*.6);
    rL1.setText(`ε = Blv = ${M.fmt(M.emfRod(P.B,P.l/100,vnow))} V,  I = ${M.fmt(I)} A`);rL2.setText(coast?`let go: v = ${M.fmt(vnow)} m/s (τ = ${M.fmt(M.tau(P))} s)`:`v = ${M.fmt(vnow)} m/s (picture not to time scale)`);
    lab.state={v:vnow,coast}}
  // ── loop leaving a field ──
  const lg=new THREE.Group();root.add(lg);const UL=50;
  fieldDown(lg,[-5.4,-4.2,-3,-1.8,-.6],[-2.4,-.8,.8,2.4],2.2,-.4);
  {const e=line(COL.blue,{dashed:true,opacity:.7});e.setPts([V(0,0,-3),V(0,0,3)]);lg.add(e);const t=label('edge of the field',{size:.24,color:'#2b7de9'});t.position.set(0,.3,-3.3);lg.add(t)}
  const loopG=new THREE.Group();lg.add(loopG);let lk='';
  const lL1=label('',{size:.28,color:'#e0662a'}),lL2=label('',{size:.24,color:'#5b544a'});lL1.position.set(-1,-1.2,3.4);lL2.position.set(-1,-1.7,3.4);lg.add(lL1,lL2);
  let s=-.01,lrun=false,tcl=0;
  function loopShape(){const k=P.side;if(k===lk)return;lk=k;loopG.clear();const ax=M.alongSide(P)*UL,az=M.cutSide(P)*UL,g=.12;
    const pts=[V(-ax,0,az/2),V(-ax,0,-az/2),V(0,0,-az/2),V(0,0,-g),],p2=[V(0,0,g),V(0,0,az/2),V(-ax,0,az/2)];loopG.add(tube(pts,.04,cu),tube(p2,.04,cu));
    const c=label('cut',{size:.22,color:'#5b544a'});c.position.set(.35,.25,0);loopG.add(c);const v=arrow(0x5b544a,{radius:.03,head:.18,text:'v'});v.set(V(-ax/2,.2,0),V(1,0,0));loopG.add(v,v.label)}
  function placeLoop(){loopG.position.x=s*UL;const on=s>0&&s<M.alongSide(P),e=on?M.leaveEmf(P):0;
    lL1.setText(`ε across the cut = ${M.fmt(e)} V`);lL2.setText(`Φ = ${M.fmt(M.leaveFlux(P,s))} Wb · ${s<=0?'still all in the field':on?`crossing the edge: ${M.fmt(tcl)} s of ${M.fmt(M.leaveTime(P))} s`:'out of the field'}`);lab.state={s}}
  // ── spinning rod ──
  const og=new THREE.Group();root.add(og);
  fieldDown(og,[-2.6,-1.3,0,1.3,2.6],[-2.6,-1.3,0,1.3,2.6],2.4,-.6,1);
  const ringG=new THREE.Group();og.add(ringG);let ok='';
  const arm=new THREE.Group();og.add(arm);const armRod=ink(new THREE.CylinderGeometry(.06,.06,1,12),{mat:cu});armRod.rotation.z=Math.PI/2;arm.add(armRod);
  const vArr=[1,2,3,4,5].map(()=>{const a=arrow(COL.ok,{radius:.03,head:.16});arm.add(a);return a});
  const ax=ink(new THREE.CylinderGeometry(.05,.05,1.2,10),{mat:grey});ax.position.y=-.3;og.add(ax);
  const oL1=label('',{size:.3,color:'#e0662a'}),oL2=label('',{size:.24,color:'#5b544a'}),bU=label('B (upwards)',{size:.28,color:'#2b7de9'});oL1.position.set(0,-1.3,3.5);oL2.position.set(0,-1.8,3.5);bU.position.set(3.2,2.7,0);og.add(oL1,oL2,bU);
  let phi=0;
  function rotor(){const R=P.Lr*2.5;if(ok!==String(R)){ok=String(R);ringG.clear();ringG.add(new THREE.Mesh(new THREE.TorusGeometry(R,.05,8,80),steel));ringG.children[0].rotation.x=Math.PI/2}
    armRod.scale.y=R;armRod.position.x=R/2;vArr.forEach((a,i)=>{const r=R*(i+1)/5;a.set(V(r,.12,0),V(0,0,-.9*(i+1)/5*1.6))});
    oL1.setText(`ε = ½BωL² = ${M.fmt(M.rotorEmf(P))} V`);oL2.setText(`ω = ${M.fmt(P.w)} rad/s (shown slowed right down) · end speed ωL = ${M.fmt(P.w*P.Lr)} m/s`)}
  // ── common ──
  function layout(){rg.visible=P.part==='rails';lg.visible=P.part==='leave';og.visible=P.part==='rotor';
    if(P.part==='rails'){rails();placeRod()}else if(P.part==='leave'){loopShape();placeLoop()}else rotor()}
  let syT=0;layout();
  const shot=(pos,target,fov,pp,pf=64)=>({pos,target,fov,drift:.02,portrait:{pos:pp,target,fov:pf}});
  return{layers:L,
    shots:{rails:shot([1,6.5,9.5],[.4,0,.3],46,[1,10,16]),leave:shot([-1.5,7,8.5],[-1,0,.3],46,[-1.5,11,14]),rotor:shot([0,6.5,8],[0,0,.4],46,[0,10,13])},
    onStep(){coast=false;vnow=P.v;xr=XS;s=-.01;lrun=false;tcl=0;lab.setPlaying(P.part!=='leave');layout()},
    onParam(k){if(k==='v'&&!coast)vnow=P.v;if(P.part==='leave'&&k!=='vl'){lrun=false;s=-.01;tcl=0}layout()},
    action(id){if(id==='coast'){coast=true;lab.setPlaying(true)}else if(id==='push'){coast=false;vnow=P.v;lab.setPlaying(true)}
      else if(id==='side'){P.side=P.side==='long'?'short':'long';lrun=false;s=-.01;tcl=0}
      else if(id==='go'){s=-.01;tcl=0;lrun=true;lab.setPlaying(true)}
      else if(id==='part'){const o=M.PARTS;P.part=o[(o.indexOf(P.part)+1)%o.length];coast=false;vnow=P.v;lrun=false;s=-.01;tcl=0}
      layout();lab.ui?.sync?.()},
    play(){if(P.part==='leave'&&!lrun)this.action('go');else lab.setPlaying(!lab.playing)},
    update(dt){if(!lab.playing)return;const h=Math.min(dt,.05);
      if(P.part==='rails'){if(coast){vnow*=Math.exp(-h/M.tau(P));if(vnow<.005)vnow=0}xr+=.8*vnow*h;if(xr>X1-.4)xr=XS;placeRod();syT+=dt;if(coast&&syT>.2){syT=0;lab.ui?.sync?.()}}
      else if(P.part==='leave'&&lrun){const s0=s;s+=P.vl/100*h;const A=M.alongSide(P);if(s>0)tcl=Math.min(M.leaveTime(P),tcl+Math.max(0,Math.min(s,A)-Math.max(s0,0))/(P.vl/100));
        if(s>A+.01){lrun=false;lab.setPlaying(false)}placeLoop();syT+=dt;if(syT>.2){syT=0;lab.ui?.sync?.()}}
      else if(P.part==='rotor'){phi+=.9*h;arm.rotation.y=phi}}}}

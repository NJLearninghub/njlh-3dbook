// Engine entry: boot({content, model, world, consoleSpec}) — see docs/ADDING_A_CHAPTER.md
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {makeStage} from './stages.js';
import {CameraRig} from './camera.js';
import {UI} from './ui.js';
import {Inspect} from './inspect.js';
import {Graph} from './graph.js';
import * as view from './view.js';
import {measureBox} from './measure.js';
import {scaleLabels,fitLabels,LABELS} from './sketch.js';
import * as progress from './progress.js';
export {THREE};
export async function boot({content,model,world,consoleSpec,root='../../'}){
  document.body.classList.add('lab');if(new URLSearchParams(location.search).has('cover'))document.body.classList.add('cover');
  const prefs=progress.prefs;if(prefs.get('dark',false))document.body.classList.add('dark');
  const canvas=document.createElement('canvas');canvas.id='c';canvas.setAttribute('role','img');document.body.prepend(canvas);
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  let pr=Math.min(devicePixelRatio||1,1.75);renderer.setPixelRatio(pr);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,300);
  const stage=makeStage(content.stage||'paper',scene,renderer);
  if(stage.preset.dark)document.body.classList.add('dark');
  // ---- audio
  let actx;const beep=(f,d=.1,type='sine',vol=.14)=>{if(!lab.sound)return;try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+d)}catch{}};
  const lab={THREE,scene,camera,renderer,stage,content,model,root,params:{...model.defaults},mode:'ideal',t:0,playing:false,step:0,sound:false,state:null,beep,
    get portrait(){return innerHeight>innerWidth}};
  // ---- live graph strip (hidden until a world calls lab.graph.show(true))
  lab.graph=new Graph();
  // ---- floating panels the scene must stay clear of (the graph, a world's reference figure)
  const overlays=[lab.graph.el];let reframe=()=>{};
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>reframe()):null;
  lab.addOverlay=el=>{overlays.push(el);ro?.observe(el);reframe()};ro?.observe(lab.graph.el);lab.graph.onChange=()=>reframe();
  const stageObjs=new Set(scene.children);
  // ---- play/pause flag: defined before the world is built, because some worlds reset (and pause) while building
  lab.setPlaying=p=>{lab.playing=p;lab.ui?.setPlaying(p)};
  // ---- world
  const W=await world.build(lab);lab.world=W;
  const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=3;controls.maxDistance=60;controls.maxPolarAngle=1.5;
  const rig=new CameraRig(camera,controls,W.shots);lab.rig=rig;
  // ---- optional bloom (night stage or content.bloom)
  let composer=null,bloomPass=null;
  if(stage.bloom||content.bloom){try{const [{EffectComposer},{RenderPass},{UnrealBloomPass},{OutputPass}]=await Promise.all([import('three/addons/postprocessing/EffectComposer.js'),import('three/addons/postprocessing/RenderPass.js'),import('three/addons/postprocessing/UnrealBloomPass.js'),import('three/addons/postprocessing/OutputPass.js')]);
    composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));bloomPass=new UnrealBloomPass(new THREE.Vector2(256,256),.9,.5,.2);composer.addPass(bloomPass);composer.addPass(new OutputPass())}catch(e){console.warn('bloom off',e)}}
  // ---- step runner
  const steps=content.steps;
  function applyLayers(s){if(!W.layers)return;const on=s.layers;for(const[k,o]of Object.entries(W.layers))o.visible=!on||on.includes(k)}
  function go(i,{instant=false}={}){i=Math.max(0,Math.min(steps.length-1,i));const s=steps[i];lab.step=i;
    if(s.set)Object.assign(lab.params,s.set);if(s.mode)lab.mode=s.mode;applyLayers(s);rig.go(s.shot||Object.keys(W.shots)[0],instant);
    lab.inspect?.close();W.onStep?.(s,lab);progress.markStep(content.slug,i);ui.showStep(i);
    if(s.auto)action(s.auto);measure();reframe();history.replaceState(null,'','#step-'+(i+1))}
  const setPlaying=lab.setPlaying;
  function param(k,v){lab.params[k]=v;W.onParam?.(k,lab);ui.sync()}
  function action(id){W.action?.(id,lab);ui.sync()}
  // Reset: put the current step back to how it started (defaults, then each step's settings up to this one).
  // A lab whose world has its own 'reset' action (it lists a reset button) uses that instead.
  function reset(){if(consoleSpec?.buttons?.some(b=>b.id==='reset')){action('reset');return}
    const p={...model.defaults};let m='ideal';for(let j=0;j<=lab.step;j++){Object.assign(p,steps[j].set||{});if(steps[j].mode)m=steps[j].mode}
    const changed=Object.keys(p).filter(k=>lab.params[k]!==p[k]);Object.assign(lab.params,p);for(const k of changed)W.onParam?.(k,lab);
    if(lab.mode!==m){lab.mode=m;W.onParam?.('mode',lab)}if(lab.playing&&!steps[lab.step].auto)setPlaying(false);go(lab.step)}
  function mode(m){if(!model.supportsReal)return;lab.mode=m;W.onParam?.('mode',lab);ui.sync()}
  function play(){if(W.play)W.play(lab);else setPlaying(!lab.playing)}
  function theme(){const d=!document.body.classList.contains('dark');document.body.classList.toggle('dark',d);stage.setTheme(d);W.onTheme?.(d,lab);prefs.set('dark',d)}
  const ui=new UI(lab,consoleSpec,{go,param,action,mode,play,theme,reset});lab.ui=ui;
  if(document.body.classList.contains('dark'))stage.setTheme(true);
  // ---- tap-to-inspect (worlds that list inspectable bodies)
  if(W.inspect?.length){lab.inspect=new Inspect(lab,canvas,W.inspect);const h=document.getElementById('hint');if(h)h.textContent='drag to look · tap a body for its numbers'}
  // KaTeX may finish loading after boot
  window.__kx=()=>ui.showStep(lab.step);
  // ---- keyboard
  addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;if((e.key===' '||e.key==='Enter')&&e.target.closest?.('button,a,summary,[role=button],[role=menuitem]'))return;if(e.key==='ArrowRight'||e.key==='PageDown')ui.next();else if(e.key==='ArrowLeft'||e.key==='PageUp')go(lab.step-1);else if(e.key===' '){e.preventDefault();play()}else if(e.key==='q'&&content.quiz)ui.openQuiz();else if(e.key==='r'&&content.recap)ui.openRecap();else if(e.key==='p')ui.togglePresent();else if(e.key==='i')lab.inspect?.cycle();else if(e.key==='Escape'){ui.closeModal();lab.inspect?.close()}});
  // ---- resize
  // the figure is framed clear of the step card (bottom on phones, right on laptops) and of any floating panel;
  // when a panel opens or closes the figure glides to its new place
  const shown=el=>el.isConnected&&!el.classList.contains('min')&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';
  let vCur=null,vGoal=null;
  // the screen box the figure fills in the step's shot (full-screen view), so it can be fitted beside the card
  const mCam=new THREE.PerspectiveCamera(40,1,.1,300);let box=null;
  function measure(){const w=innerWidth,h=innerHeight,g=rig.resolve(rig.name||Object.keys(W.shots)[0]);
    mCam.position.copy(g.pos);mCam.up.set(0,1,0);mCam.lookAt(g.tgt);mCam.fov=g.fov;mCam.aspect=w/h;mCam.updateProjectionMatrix();box=measureBox(scene,mCam,w,h,stageObjs)}
  const uiEl=document.getElementById('ui');ro?.observe(uiEl);
  reframe=()=>{vGoal=view.frame(innerWidth,innerHeight,overlays.filter(shown).map(el=>el.getBoundingClientRect()),{ui:uiEl?.getBoundingClientRect(),box});if(!vCur||rig.still)vCur={...vGoal}};
  function viewStep(dt){if(!vGoal)return;const k=1-Math.exp(-dt*6);let moved=false;
    for(const q of['cx','cy','s']){const d=vGoal[q]-vCur[q];if(Math.abs(d)>(q==='s'?1e-4:.3)){vCur[q]+=d*k;moved=true}else vCur[q]=vGoal[q]}
    if(moved)view.apply(camera,innerWidth,innerHeight,vCur)}
  function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;
    vCur=null;measure();reframe();view.apply(camera,w,h,vCur);composer?.setSize(w,h);scaleLabels(h>w?1.4:1);rig.refresh()}
  addEventListener('resize',resize);
  // ---- initial step: #step-n or last visited
  const m=location.hash.match(/step-(\d+)/);const start=m?+m[1]-1:(progress.get(content.slug).last||0);
  resize();go(start,{instant:true});
  // ---- loop with dt cap, 8 Hz panel refresh, low-fps fallback
  const clock=new THREE.Clock();let acc=0,frames=0,fpsT=0,fps=60,checked=false,elapsed=0;
  renderer.setAnimationLoop(()=>{const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;frames++;fpsT+=dt;
    if(fpsT>=1){fps=frames/fpsT;frames=0;fpsT=0;lab.fps=fps;if(!checked&&elapsed>4){checked=true;if(fps<28)lowfps()}}
    W.update?.(dt,lab);rig.update(dt);viewStep(dt);
    acc+=dt;if(acc>.125){acc=0;ui.readouts();lab.inspect?.refresh()}
    lab.inspect?.frame();
    lab.graph.draw();
    camera.updateMatrixWorld();fitLabels(camera,innerHeight,{minPx:innerHeight>innerWidth?12:13});
    composer?composer.render():renderer.render(scene,camera)});
  function lowfps(){document.body.classList.add('lowfps');pr=1;renderer.setPixelRatio(1);renderer.shadowMap.enabled=false;if(bloomPass)bloomPass.enabled=false;resize()}
  // ---- test hook
  window.__lab={ready:true,lab,go,param,action,mode,play,get step(){return lab.step},steps:steps.length,get fps(){return fps},lowfps,
    labels:()=>[...LABELS].filter(s=>{if(!s.parent)return false;for(let o=s;o;o=o.parent)if(o.visible===false)return false;return true}).map(s=>s.userData.text),
    reset,snapshot:()=>({slug:content.slug,step:lab.step,mode:lab.mode,params:{...lab.params},readouts:model.readouts?.(lab.params,lab.mode,lab.state)})};
  return lab}

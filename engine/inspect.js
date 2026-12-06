// Tap-to-inspect: tap (or click) a body in the scene to open a small card with its live numbers.
// A world opts in by returning inspect:[{obj, title, read(lab)=>[[label,value],...], note?(lab)=>string}].
// A tap is a short press that barely moves, so dragging to look around never opens a card. Key "i" cycles through
// the bodies on screen for keyboard users; Escape closes the card.
import * as THREE from 'three';
import {subs,plain} from './text.js';
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
export class Inspect{
  constructor(lab,canvas,items){this.lab=lab;this.items=items;this.cur=null;this.ray=new THREE.Raycaster();this.v=new THREE.Vector3();
    document.body.insertAdjacentHTML('beforeend',`<div id="peekDot" aria-hidden="true"></div><div id="peek" class="glass" role="status" aria-live="polite"><div class="ph"><span class="pk">Inspect</span><b id="peekT"></b><button class="px" aria-label="Close">✕</button></div><div id="peekB"></div><p id="peekN"></p></div>`);
    this.el=document.getElementById('peek');this.dot=document.getElementById('peekDot');this.el.querySelector('.px').onclick=()=>this.close();
    let down=null;
    canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()}});
    canvas.addEventListener('pointerup',e=>{if(!down)return;const d=Math.hypot(e.clientX-down.x,e.clientY-down.y),dt=performance.now()-down.t;down=null;if(d<6&&dt<450)this.tap(e.clientX,e.clientY)});
    canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)return;canvas.style.cursor=this.hit(e.clientX,e.clientY)?'pointer':''})}
  visible(){return this.items.filter(it=>shown(it.obj))}
  hit(x,y){const r=this.lab.renderer.domElement.getBoundingClientRect(),nd=new THREE.Vector2((x-r.left)/r.width*2-1,-((y-r.top)/r.height)*2+1);
    this.ray.setFromCamera(nd,this.lab.camera);let best=null;
    for(const it of this.visible()){const h=this.ray.intersectObject(it.obj,true).find(q=>q.object.isMesh&&shown(q.object));if(h&&(!best||h.distance<best.d))best={it,d:h.distance}}
    return best?.it||null}
  tap(x,y){const it=this.hit(x,y);if(it){this.open(it);this.lab.beep(660,.06)}else this.close()}
  open(it){this.cur=it;this.el.classList.add('show');this.dot.classList.add('show');this.refresh();this.frame()}
  close(){this.cur=null;this.el.classList.remove('show');this.dot.classList.remove('show')}
  /** Keyboard: step through the bodies on screen. */
  cycle(){const v=this.visible();if(!v.length)return;const i=v.indexOf(this.cur);this.open(v[(i+1)%v.length])}
  /** Live numbers, called with the console readouts (8 times a second). */
  refresh(){const it=this.cur;if(!it)return;if(!shown(it.obj)){this.close();return}const lab=this.lab;
    document.getElementById('peekT').innerHTML=plain(typeof it.title==='function'?it.title(lab):it.title);
    document.getElementById('peekB').innerHTML=it.read(lab).map(([k,v])=>`<div><span>${subs(k)}</span><b>${subs(v)}</b></div>`).join('');
    const n=it.note?.(lab)||'';const ne=document.getElementById('peekN');ne.innerHTML=plain(n);ne.hidden=!n}
  /** Keep the card beside the body as it moves (every frame). */
  frame(){const it=this.cur;if(!it)return;const b=new THREE.Box3().setFromObject(it.obj),c=b.getCenter(this.v);c.y=b.max.y;c.project(this.lab.camera);
    const W=innerWidth,H=innerHeight,x=(c.x+1)/2*W,y=(1-c.y)/2*H,el=this.el,w=el.offsetWidth||220,h=el.offsetHeight||120;
    this.dot.style.transform=`translate(${x-5}px,${y-5}px)`;
    const R=W>=1000?W-428:W-8;let L=x+16,T=y-h-14;if(L+w>R)L=x-w-16;if(L<8)L=8;if(T<56)T=Math.min(y+18,H-h-8);
    el.style.transform=`translate(${Math.round(L)}px,${Math.round(T)}px)`}}

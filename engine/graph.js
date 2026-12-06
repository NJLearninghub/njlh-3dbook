// Live graph strip: a small 2D plot over the scene (x–t, v–t, energy–t …).
// world: lab.graph.set([{key,label,unit,color,range}], {window}) · lab.graph.push(t,{key:value}) · lab.graph.clear() · lab.graph.show(bool)
// `range` is the ± value that maps to the full height (a number or a function returning one); each series has its own scale,
// so phase relations are easy to see. The legend states each scale so nothing is misleading.
import {prefs} from './progress.js';
import {subs,plain} from './text.js';
/** Plain number for students: 120, 4500, 0.05, 3.2 × 10⁻⁴ (never 1.2e+2). */
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
export function fmtNum(r){const a=Math.abs(r);if(a>=.01&&a<1e5)return(+r.toPrecision(a>=100?Math.max(3,Math.floor(Math.log10(a))+1):3)).toString();
  const e=Math.floor(Math.log10(a)),m=+(r/10**e).toPrecision(2);return`${m} × 10${String(e).replace(/./g,c=>SUP[c])}`}
const CSS={acc:'--acc',acc2:'--acc2',ok:'--ok',blue:'--blue',bad:'--bad',ink:'--txt'};
export class Graph{
  constructor(){this.el=document.createElement('div');this.el.id='graph';this.el.className='glass';this.el.setAttribute('role','img');
    this.el.innerHTML='<div class="gh"><span class="gt"></span><span class="gl"></span><button class="gx" aria-expanded="true">Hide</button></div><canvas></canvas>';document.body.appendChild(this.el);
    // a student can fold the graph to a small tab and give the 3D figure the room; the choice is remembered
    this.onChange=null;this.bx=this.el.querySelector('.gx');this.bx.onclick=()=>this.fold(!this.el.classList.contains('min'));this.fold(prefs.get('graphMin',false),false);
    this.cv=this.el.querySelector('canvas');this.g=this.cv.getContext('2d');this.series=[];this.win=6;this.buf=[];this.dirty=true;this.on=false;this.title=''}
  set(series,{window=6,title='',positive=false,xlabel='t'}={}){this.series=series;this.win=window;this.title=title;this.pos=positive;this.xl=xlabel;this.clear();this.legend()}
  legend(){const col=s=>this.color(s.color);this.el.querySelector('.gt').innerHTML=plain(this.title);
    this.el.querySelector('.gl').innerHTML=this.series.map(s=>`<i style="--c:${col(s)}"></i>${subs(s.label)}<small>${this.rangeText(s)}</small>`).join('');
    this.el.setAttribute('aria-label',`${this.title} graph of ${this.series.map(s=>s.label).join(', ')} against ${this.xl&&this.xl!=='t'?this.xl:'time'}`)}
  rangeText(s){const r=typeof s.range==='function'?s.range():s.range;if(!(r>0))return'';const v=fmtNum(r);return` ${this.pos?'0–':'±'}${v} ${s.unit||''}`}
  color(c){if(!c)return'#7b4dff';if(c[0]==='#')return c;const v=getComputedStyle(document.body).getPropertyValue(CSS[c]||'--acc').trim();return v||'#7b4dff'}
  fold(min,save=true){this.el.classList.toggle('min',!!min);this.bx.textContent=min?'Show graph':'Hide';this.bx.setAttribute('aria-expanded',String(!min));
    this.bx.setAttribute('aria-label',min?'Show the graph':'Hide the graph');if(save)prefs.set('graphMin',!!min);this.dirty=true;this.onChange?.()}
  clear(){this.buf=[];this.dirty=true}
  push(t,vals){this.buf.push([t,vals]);const t0=t-this.win;while(this.buf.length>2&&this.buf[0][0]<t0)this.buf.shift();if(this.buf.length>2400)this.buf.shift();this.dirty=true}
  show(v){const was=this.on;this.on=!!v;this.el.classList.toggle('show',this.on);if(v){this.legend();this.dirty=true}if(was!==this.on)this.onChange?.()}
  draw(){if(!this.on||!this.dirty||this.el.classList.contains('min'))return;this.dirty=false;const cv=this.cv,dpr=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
    const g=this.g;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);const txt=this.color('ink');
    // axes: zero line + ticks every whole unit of the x quantity (seconds unless xlabel says otherwise)
    const y0=this.pos?h-3:h/2,span=this.pos?h-7:h/2-4;g.globalAlpha=.35;g.strokeStyle=txt;g.lineWidth=1;g.beginPath();g.moveTo(0,y0);g.lineTo(w,y0);g.stroke();
    const tEnd=this.buf.length?this.buf[this.buf.length-1][0]:0,tStart=Math.max(0,tEnd-this.win),X=t=>(t-tStart)/this.win*w;
    const stp=Math.max(1,10**Math.floor(Math.log10(this.win/2)));g.globalAlpha=.18;for(let s=Math.ceil(tStart/stp)*stp;s<=tEnd;s+=stp){g.beginPath();g.moveTo(X(s),0);g.lineTo(X(s),h);g.stroke()}
    g.globalAlpha=.6;g.fillStyle=txt;g.font='italic 11px Georgia,serif';{const xl=this.xl||'t';g.fillText(xl,w-6-xl.length*6,y0-4)};g.globalAlpha=1;
    for(const s of this.series){const r=typeof s.range==='function'?s.range():s.range;if(!(r>0))continue;g.strokeStyle=this.color(s.color);g.lineWidth=2;g.beginPath();let first=true;
      for(const[t,v]of this.buf){const y=v[s.key];if(y==null||!isFinite(y)){first=true;continue}const py=y0-(y/r)*span;if(first){g.moveTo(X(t),py);first=false}else g.lineTo(X(t),py)}g.stroke()}}}

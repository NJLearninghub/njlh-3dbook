// Liquid-glass UI: brand, chapter card (step text + data-defined console), toolbar, steps menu, quiz, recap, present mode.
import * as progress from './progress.js';
import {showLabels} from './sketch.js';
import {subs,plain} from './text.js';
import {cardsFor,openFeedback} from './feedback.js';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>subs(String(s??''));
// readouts and live notes: a hyphen in front of a number becomes a true minus sign (−)
const minus=t=>String(t).replace(/(^|[\s(=:,])-(?=\.?\d)/g,'$1−');
const ICON={menu:'M4 7h16M4 12h12M4 17h16',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',play:'M8 5l11 7-11 7z',pause:'M7 5h3v14H7zM14 5h3v14h-3z',
  snd:'M4 9h4l5-4v14l-5-4H4z',sndX:'M16 9l5 6M21 9l-5 6',theme:'M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z',quiz:'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5',home:'M3 11l9-7 9 7M5 10v10h14V10'};
const btn=(id,ic,lab)=>`<button id="${id}" aria-label="${lab}" title="${lab}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[ic]}"${ic==='play'?' fill="currentColor"':''}/>${id==='bSnd'?`<path id="sndX" d="${ICON.sndX}"/>`:''}</svg></button>`;
export function renderMath(el){if(window.renderMathInElement)window.renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})}
export class UI{
  constructor(lab,spec,handlers){this.lab=lab;this.spec=spec||{};this.h=handlers;const c=lab.content;
    document.body.insertAdjacentHTML('beforeend',`
<a class="brand glass" href="${lab.root}index.html">NJ Learning Hub · <b>Nihal Jani</b></a>
<div id="fig" aria-hidden="true"><span class="fn"></span><i></i></div>
<div id="hint">drag to look · it eases back</div>
<div id="menu" class="glass" role="menu"></div>
<div id="quiz" role="dialog" aria-modal="true"><div class="box glass"></div></div>
<div id="ui"><div id="card" class="glass"><div id="cardHead" role="button" tabindex="0" aria-controls="cardBody"><span class="n" id="stepN">1</span><span class="t" id="stepT"></span><span id="chev" aria-hidden="true">▲</span></div>
<div id="cardBody"><div id="cardTools"><span class="seg" id="tabs" role="tablist" aria-label="Card"><button role="tab" data-tab="step" class="on" aria-selected="true">Step</button><button role="tab" data-tab="ctl" aria-selected="false">Controls</button></span><span class="sp"></span><button class="pill" id="bReset" title="Put this step back to how it started">↺ Reset</button><button class="pill" id="bLabels" aria-pressed="true" title="Show or hide the text labels in the 3D scene">Labels</button></div><div id="stepBody" role="tabpanel"></div><hr class="soft"><div id="console" role="tabpanel"></div></div></div>
<div id="bar" class="glass">${btn('bMenu','menu','Steps')}${btn('bPrev','prev','Previous step')}${btn('bPlay','play','Play')}<div id="dots"></div>${btn('bNext','next','Next step')}${btn('bSnd','snd','Sound')}${btn('bTheme','theme','Theme')}${c.quiz?.length?btn('bQuiz','quiz','Quiz'):''}</div></div>`);
    this.buildConsole();this.buildMenu();
    // phones: Step | Controls tabs (both panes show side by side in height on laptops, with the controls pinned)
    this.setTab=t=>{$('#card').classList.toggle('ctl',t==='ctl');document.querySelectorAll('#tabs [data-tab]').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})};
    document.querySelectorAll('#tabs [data-tab]').forEach(b=>b.onclick=()=>this.setTab(b.dataset.tab));
    $('#bReset').onclick=()=>handlers.reset();
    const toggleCard=()=>{const o=$('#card').classList.toggle('open');$('#cardHead').setAttribute('aria-expanded',o)};
    $('#cardHead').onclick=toggleCard;$('#cardHead').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleCard()}};
    if(innerWidth>=1000||innerHeight>700)$('#card').classList.add('open');
    $('#bPrev').onclick=()=>handlers.go(lab.step-1);$('#bNext').onclick=()=>this.next();$('#bPlay').onclick=()=>handlers.play();
    $('#bSnd').onclick=()=>{lab.sound=!lab.sound;this.syncSound();lab.beep(660,.08)};this.syncSound();
    $('#bTheme').onclick=()=>handlers.theme();
    if($('#bQuiz'))$('#bQuiz').onclick=()=>this.openQuiz();
    $('#bMenu').onclick=e=>{e.stopPropagation();$('#menu').classList.toggle('show')};
    document.addEventListener('click',e=>{if(!e.target.closest('#menu'))$('#menu').classList.remove('show')});
    $('#quiz').onclick=e=>{if(e.target.id==='quiz')this.closeModal()};
  }
  /** Next step; after the last step, open the recap (or the quiz). */
  next(){const c=this.lab.content,last=c.steps.length-1;if(this.lab.step<last)return this.h.go(this.lab.step+1);if(c.recap)this.openRecap();else if(c.quiz?.length)this.openQuiz()}
  closeModal(){$('#quiz').classList.remove('show')}
  syncSound(){$('#sndX').style.display=this.lab.sound?'none':'';$('#bSnd').setAttribute('aria-pressed',this.lab.sound)}
  setPlaying(p){$('#bPlay path').setAttribute('d',p?ICON.pause:ICON.play);$('#bPlay').setAttribute('aria-label',p?'Pause':'Play')}
  buildMenu(){const c=this.lab.content;
    $('#menu').innerHTML=c.steps.map((s,i)=>`<div role="menuitem" tabindex="0" data-i="${i}">${i+1}. ${esc(s.title)}</div>`).join('')
      +(c.recap?`<div role="menuitem" tabindex="0" data-r="1">📋 Quick recap</div>`:'')
      +(c.quiz?.length?`<div role="menuitem" tabindex="0" data-q="1">★ Quick check (${c.quiz.length} Qs)</div>`:'')
      +`<div role="menuitem" tabindex="0" data-p="1">⛶ Present mode <small>(P)</small></div>`
      +`<a href="${this.lab.root}index.html">← All chapters</a>`;
    const pick=e=>{const d=e.target.closest('[data-i],[data-q],[data-r],[data-p]');if(!d)return;if(d.dataset.q)this.openQuiz();else if(d.dataset.r)this.openRecap();else if(d.dataset.p)this.togglePresent();else this.h.go(+d.dataset.i);$('#menu').classList.remove('show')};
    $('#menu').onclick=pick;$('#menu').onkeydown=e=>{if(e.key==='Enter')pick(e)};
    $('#dots').innerHTML=c.steps.map((_,i)=>`<i data-i="${i}" title="Step ${i+1}"></i>`).join('');$('#dots').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined)this.h.go(+i)}}
  /** Present mode for projectors: bigger type, card kept open, full screen where allowed. */
  togglePresent(){const on=document.body.classList.toggle('present');$('#card').classList.add('open');
    try{if(on&&document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch{}
    dispatchEvent(new Event('resize'))}
  showStep(i){if(this.shown!==i){this.shown=i;this.setTab?.('step')}if(this.labelsOn)showLabels(this.labelsOn(),this.lab.scene);const c=this.lab.content,s=c.steps[i],pr=progress.get(c.slug),seen=pr.seen;
    $('#stepN').textContent=i+1;$('#stepT').innerHTML=`${esc(s.title)}<small>${esc(c.title)} · step ${i+1} of ${c.steps.length}${c.scope?` · <span class="scope">${esc(c.scope)}</span>`:''}</small>`;
    const ref=s.ref||c.ncert?.ref,P=s.predict,picked=P?pr.pred?.[i]:undefined,locked=P&&picked===undefined,multi=P&&Array.isArray(P.answer);
    // multi-select predict (e.g. "tick every force on the block"): answer is an array of option indices
    const mSel=this.mSel?.i===i?this.mSel.set:new Set(),mDone=multi&&picked!==undefined,mArr=Array.isArray(picked)?picked:[],
      mRight=mDone&&picked!==-1&&mArr.length===P.answer.length&&P.answer.every(j=>mArr.includes(j));
    const multiHTML=()=>`<div class="opts multi">${P.options.map((o,j)=>{o=subs(o);const on=mDone?mArr.includes(j):mSel.has(j),ans=P.answer.includes(j);
        const cls=!mDone?(on?' on':''):picked===-1?(ans?' ok':''):on?(ans?' ok':' no'):(ans?' miss':'');
        return`<button class="pill${cls}" data-m="${j}" aria-pressed="${on}" ${mDone?'disabled':''}>${mDone&&picked!==-1&&on?(ans?'✓ ':'✗ '):''}${o}</button>`}).join('')}</div>
${mDone?`<p class="note">${picked===-1?'Prediction skipped. The green ones are the answer.':mRight?'✓ Exactly right. Now check it in the lab.':'Not quite. Green: right. Red: does not belong. Dashed: you missed it.'}${P.why?' '+esc(P.why):''}${cardsFor(P,picked).length?' <button class="whynot" data-why="1">Why?</button>':''}</p>`
      :`<div class="btns"><button class="pill on" data-check="1">Check</button><button class="skip" data-skip="1">show me anyway</button></div>`}`;
    $('#stepBody').innerHTML=`<div class="sec q"><div class="k">Question</div><p>${esc(s.question)}</p></div>
${P?`<div class="sec pred"><div class="k">${multi?'Draw it first':'Predict first'}</div>${P.q?`<p>${esc(P.q)}</p>`:''}${multi?multiHTML():`<div class="opts">${P.options.map(subs).map((o,j)=>`<button class="pill${picked===j?(j===P.answer?' ok':' no'):''}${picked!==undefined&&j===P.answer?' ok':''}" data-p="${j}" ${picked!==undefined?'disabled':''}>${o}</button>`).join('')}</div>
${picked!==undefined?`<p class="note">${picked===-1?'Prediction skipped.':picked===P.answer?'✓ Good prediction. Now check it in the lab.':'Not quite. Watch the lab closely and see why.'}${P.why?' '+esc(P.why):''}${cardsFor(P,picked).length?' <button class="whynot" data-why="1">Why not that one?</button>':''}</p>`:`<button class="skip" data-skip="1">show me anyway</button>`}`}</div>`:''}
<div class="sec"><div class="k">Do this</div>${esc(s.action)}</div>
<div class="reveal${locked?' locked':''}">
${s.expected?`<div class="sec"><div class="k">What to expect</div>${esc(s.expected)}</div>`:''}
${s.conclusion?`<details class="concl sec"><summary>Conclusion</summary><div>${esc(s.conclusion)}</div></details>`:''}
${s.math?`<div class="f">${s.math}</div>`:''}</div>${ref?`<span class="ref">📖 ${esc(ref)}</span>`:''}`;
    renderMath($('#stepBody'));
    $('#stepBody').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{progress.markPred(c.slug,i,+b.dataset.p);this.lab.beep(+b.dataset.p===P.answer?880:300,.1);this.showStep(i);openFeedback(cardsFor(P,+b.dataset.p))});
    const wy=$('#stepBody [data-why]');if(wy)wy.onclick=()=>openFeedback(cardsFor(P,progress.get(c.slug).pred?.[i]));
    const sk=$('#stepBody [data-skip]');if(sk)sk.onclick=()=>{progress.markPred(c.slug,i,-1);this.showStep(i)};
    $('#stepBody').querySelectorAll('[data-m]:not([disabled])').forEach(b=>b.onclick=()=>{const j=+b.dataset.m;if(!this.mSel||this.mSel.i!==i)this.mSel={i,set:new Set()};const S=this.mSel.set;S.has(j)?S.delete(j):S.add(j);b.classList.toggle('on',S.has(j));b.setAttribute('aria-pressed',S.has(j))});
    const ck=$('#stepBody [data-check]');if(ck)ck.onclick=()=>{const S=[...(this.mSel?.i===i?this.mSel.set:[])].sort((a,b)=>a-b);progress.markPred(c.slug,i,S);this.mSel=null;
      const ok=S.length===P.answer.length&&P.answer.every(j=>S.includes(j));this.lab.beep(ok?880:300,.1);this.showStep(i);if(!ok)openFeedback(cardsFor(P,S))};
    // let the world hide what the student is predicting (e.g. force arrows) until they commit
    this.lab.locked=!!locked;this.lab.world?.onLock?.(this.lab.locked,this.lab);
    // the student's own answer can be drawn on the figure beside the real result
    this.lab.world?.onPredict?.(s,picked,this.lab);
    // book-style figure caption: FIG. n / total · caption
    const fg=$('#fig');if(fg){fg.querySelector('.fn').textContent=`Fig. ${i+1} / ${c.steps.length}`;fg.querySelector('i').innerHTML=esc(s.caption||s.title)}
    document.querySelectorAll('#dots i').forEach((d,j)=>{d.classList.toggle('cur',j===i);d.classList.toggle('seen',seen.includes(j))});
    document.querySelectorAll('#menu [data-i]').forEach((d,j)=>d.classList.toggle('cur',j===i));
    const hl=s.focus||[];document.querySelectorAll('#console .row').forEach(r=>r.classList.toggle('hl',hl.includes(r.dataset.k)));
    const cv=document.getElementById('c');if(cv)cv.setAttribute('aria-label',`3D scene: ${c.title}, step ${i+1}: ${s.title}`);
    this.sync()}
  buildConsole(){const sp=this.spec,lab=this.lab,P=lab.params;let h='';
    if(sp.intro)h+=`<p class="note">${subs(sp.intro)}</p>`;
    if(lab.model.supportsReal)h+=`<div class="btns"><span class="seg" id="modeSeg" role="group" aria-label="Model"><button data-m="ideal">Ideal</button><button data-m="real">Real</button></span><span class="note" id="modeNote"></span></div>`;
    for(const s of sp.sliders||[])h+=`<div class="row" data-k="${s.key}"><span id="lb-${s.key}">${subs(s.label)}</span><input type="range" data-k="${s.key}" ${s.name?`aria-label="${s.name}"`:`aria-labelledby="lb-${s.key}"`} min="${s.min}" max="${s.max}" step="${s.step}" value="${P[s.key]}"><output data-o="${s.key}"></output></div>`;
    if(sp.readouts?.length)h+=`<div class="reads">${sp.readouts.map(r=>`<div${r.name?` title="${r.name}"`:''}>${subs(r.label)}<b data-r="${r.key}">–</b></div>`).join('')}</div>`;
    // every lab gets Reset and a Labels switch (in the pinned row above the step); a lab's own 'reset' button becomes that Reset
    const btns=(sp.buttons||[]).filter(b=>b.id!=='reset');if(btns.length)h+=`<div class="btns">${btns.map(b=>`<button class="pill" data-b="${b.id}" ${b.toggle?`data-t="${b.toggle}" aria-pressed="false"`:''}>${subs(typeof b.label==='function'?b.label(P,lab.mode):b.label)}</button>`).join('')}</div>`;
    h+=`<div class="note" id="liveNote"></div>`;
    if(sp.formula)h+=`<div class="f">${sp.formula}</div>`;
    const el=$('#console');el.innerHTML=h;renderMath(el);
    el.querySelectorAll('input[type=range]').forEach(inp=>inp.oninput=()=>this.h.param(inp.dataset.k,+inp.value));
    el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if(b.dataset.t)this.h.param(b.dataset.t,!P[b.dataset.t]);else this.h.action(b.dataset.b)});
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>this.h.mode(b.dataset.m));
    let on=true;try{on=localStorage.getItem('njlh-labels')!=='off'}catch(e){}
    const lb=$('#bLabels'),setL=v=>{on=v;showLabels(v,lab.scene);lb.classList.toggle('on',v);lb.setAttribute('aria-pressed',v);try{localStorage.setItem('njlh-labels',v?'on':'off')}catch(e){}};
    lb.onclick=()=>setL(!on);this.labelsOn=()=>on;setL(on)}
  sync(){const sp=this.spec,lab=this.lab,P=lab.params,el=$('#console');
    // optional show:(params,mode)=>bool on sliders, readouts and buttons (one console for several scenes)
    for(const s of sp.sliders||[])if(s.show)el.querySelector(`.row[data-k="${s.key}"]`).hidden=!s.show(P,lab.mode);
    for(const s of sp.readouts||[])if(s.show)el.querySelector(`[data-r="${s.key}"]`).parentElement.hidden=!s.show(P,lab.mode);
    for(const s of sp.buttons||[]){const b=el.querySelector(`[data-b="${s.id}"]`);if(!b)continue;if(s.show)b.hidden=!s.show(P,lab.mode);if(typeof s.label==='function'){const t=subs(s.label(P,lab.mode));if(b.innerHTML!==t)b.innerHTML=t}}
    for(const s of sp.sliders||[]){const i=el.querySelector(`input[data-k="${s.key}"]`);if(+i.value!==P[s.key])i.value=P[s.key];const txt=`${(+P[s.key]).toFixed(s.dp??(s.step<1?1:0))} ${s.unit||''}`;el.querySelector(`[data-o="${s.key}"]`).textContent=txt;i.setAttribute('aria-valuetext',txt)}
    el.querySelectorAll('[data-t]').forEach(b=>{b.classList.toggle('on',!!P[b.dataset.t]);b.setAttribute('aria-pressed',!!P[b.dataset.t])});
    el.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===lab.mode));
    const mn=$('#modeNote');if(mn)mn.textContent=lab.mode==='real'?(lab.model.realNote||'real-world effects on'):'textbook assumptions';
    this.readouts()}
  readouts(){const sp=this.spec,lab=this.lab;if(!lab.model.readouts)return;const r=lab.model.readouts(lab.params,lab.mode,lab.state);
    for(const o of sp.readouts||[]){const e=document.querySelector(`[data-r="${o.key}"]`);if(!e)continue;const v=r[o.key];e.textContent=v==null||(typeof v==='number'&&!isFinite(v))?'–':minus(typeof v==='number'?v.toFixed(o.dp??1):v)+(o.unit?' '+o.unit:'')}
    const ln=$('#liveNote');if(ln&&ln.dataset.raw!==(r.note||'')){ln.dataset.raw=r.note||'';ln.innerHTML=plain(minus(r.note||''))}}
  /** End-of-lab summary: key formulas, points to remember, common mistakes. */
  openRecap(){const c=this.lab.content,R=c.recap;if(!R)return;const box=$('#quiz .box');
    const list=(k,arr)=>arr?.length?`<div class="sec"><div class="k">${k}</div><ul>${arr.map(x=>`<li>${subs(x)}</li>`).join('')}</ul></div>`:'';
    box.innerHTML=`<div class="mh"><b>Quick recap · ${esc(c.title)}</b><button class="pill" data-x="1" aria-label="Close">✕</button></div>
${R.formulas?.length?`<div class="sec"><div class="k">Key formulas</div>${R.formulas.map(f=>`<div class="f">$$${f}$$</div>`).join('')}</div>`:''}
${list('Remember',R.points)}${list('Common mistakes',R.mistakes)}${list('Where it comes up',R.exam)}
${c.ncert?.ref?`<span class="ref">📖 ${esc(c.ncert.ref)}</span>`:''}
<div class="btns">${c.quiz?.length?`<button class="pill on" data-go="quiz">★ Quick check (${c.quiz.length} Qs)</button>`:''}<button class="pill" data-go="restart">↺ Start again</button></div>`;
    renderMath(box);$('#quiz').classList.add('show');progress.markRecap(c.slug);
    box.querySelector('[data-x]').onclick=()=>this.closeModal();
    box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{if(b.dataset.go==='quiz')this.openQuiz();else{this.closeModal();this.h.go(0)}})}
  openQuiz(){const c=this.lab.content,Q=c.quiz,ans={};const box=$('#quiz .box');
    box.innerHTML=`<div class="mh"><b>Quick check · ${esc(c.title)}</b><button class="pill" id="qClose" aria-label="Close">✕</button></div>`+
      Q.map((q,i)=>`<div class="qq" data-q="${i}"><b>${i+1}.</b> ${q.tag?`<span class="tag">${q.tag}</span> `:''}${subs(q.q)}<div class="opts">${q.options.map((o,j)=>`<button class="pill" data-o="${j}">${subs(o)}</button>`).join('')}</div>${q.why?`<div class="why">${subs(q.why)}</div>`:''}</div>`).join('')+`<div id="qScore" style="font-weight:600;margin-top:8px"></div>`;
    renderMath(box);$('#quiz').classList.add('show');$('#qClose').onclick=()=>this.closeModal();
    const fbc={};// wrong-answer pop-up cards per question, kept for “Why not that one?”
    box.querySelectorAll('.qq').forEach(d=>d.onclick=e=>{if(e.target.closest('[data-whynot]')){openFeedback(fbc[+d.dataset.q]);return}const b=e.target.closest('[data-o]');if(!b)return;const qi=+d.dataset.q;if(qi in ans)return;const ok=+b.dataset.o===Q[qi].answer;ans[qi]=ok;
      b.classList.add(ok?'ok':'no');if(!ok)d.querySelectorAll('[data-o]')[Q[qi].answer].classList.add('ok');d.classList.add('done');this.lab.beep(ok?880:200,.12);
      if(!ok){const cards=cardsFor(Q[qi],+b.dataset.o);if(cards.length){fbc[qi]=cards;d.querySelector('.opts').insertAdjacentHTML('afterend','<button class="whynot" data-whynot="1">Why not that one?</button>');openFeedback(cards)}}
      const n=Object.keys(ans).length;if(n===Q.length){const s=Object.values(ans).filter(Boolean).length;$('#qScore').innerHTML=`Score: ${s} / ${Q.length} <button class="pill" id="qAgain">↺ Try again</button>`;progress.markQuiz(c.slug,s,Q.length);$('#qAgain').onclick=()=>this.openQuiz()}})}}

// Wrong-answer pop-up: when a student picks a wrong option in a "Predict first" or in the quick check, a short card names the
// idea behind that option, says why it feels right, and gives the physics that rules it out, tied to what the lab shows.
//
// Data (in content.js, on any predict or quiz item): wrong:[…], one entry per option, in the same order; null on the right answer.
//   entry = {idea:'the misconception in plain words', tempting:'why it feels right', physics:'what rules it out, tied to the lab'}
//   Multi-select predicts ("tick every force"): a distractor's entry shows when it is ticked. An entry on a RIGHT option is optional;
//   it shows when the student leaves that option out ({idea, physics}; tempting optional).
// A lab adopts it by adding wrong:[…] to its items. checkFeedback(content) is what tools/check.mjs runs: once a lab has any
// wrong:[…], every predict and quiz item in it must have one, with an entry for every wrong option.
import {subs} from './text.js';

export const LIMITS={idea:110,tempting:170,physics:300};
const isMulti=it=>Array.isArray(it.answer);
const items=c=>[...(c.steps||[]).map((s,i)=>s.predict&&{where:`step ${i+1} (${s.id})`,it:s.predict}).filter(Boolean),
  ...(c.quiz||[]).map((q,i)=>({where:`quiz ${i+1}`,it:q}))];
const strip=s=>String(s??'').replace(/\$[^$]*\$/g,'x').replace(/<[^>]*>/g,'');

/** Does this lab use wrong-answer feedback? */
export const usesFeedback=c=>items(c).some(x=>Array.isArray(x.it.wrong));

/** Every problem with a lab's feedback data, as strings (empty = all good). Pure: no DOM, so node can run it. */
export function checkFeedback(c){const out=[];if(!usesFeedback(c))return out;
  for(const {where,it} of items(c)){const W=it.wrong,n=it.options?.length||0;
    if(!Array.isArray(W)){out.push(`${where}: no wrong:[…] list`);continue}
    if(W.length!==n){out.push(`${where}: wrong has ${W.length} entries for ${n} options`);continue}
    for(let j=0;j<n;j++){const right=isMulti(it)?it.answer.includes(j):j===it.answer,e=W[j],opt=strip(it.options[j]).slice(0,40);
      if(right&&!isMulti(it)){if(e!=null)out.push(`${where}: option ${j+1} (“${opt}”) is the right answer but has wrong-answer feedback`);continue}
      if(right&&e==null)continue;// multi: a "you left it out" note is optional
      if(!e||typeof e!=='object'){out.push(`${where}: option ${j+1} (“${opt}”) is wrong but has no feedback`);continue}
      for(const k of right?['idea','physics']:['idea','tempting','physics']){const v=strip(e[k]).trim();
        if(!v)out.push(`${where}: option ${j+1} (“${opt}”) feedback has no ${k}`);
        else if(v.length>LIMITS[k])out.push(`${where}: option ${j+1} (“${opt}”) ${k} is ${v.length} characters (phone limit ${LIMITS[k]})`)}}}
  return out}

/** How many wrong options a lab covers (for the check report). */
export function countFeedback(c){let n=0;for(const {it} of items(c))(it.wrong||[]).forEach((e,j)=>{if(e&&!(isMulti(it)?it.answer.includes(j):j===it.answer))n++});return n}

/** The cards to show for a pick. single: picked index. multi: array of ticked indices. Returns [{kind:'chose'|'missed', option, entry}]. */
export function cardsFor(it,picked){const W=it?.wrong;if(!Array.isArray(W)||picked==null||picked===-1)return[];
  if(!isMulti(it))return picked!==it.answer&&W[picked]?[{kind:'chose',option:it.options[picked],entry:W[picked]}]:[];
  const S=Array.isArray(picked)?picked:[],out=[];
  it.options.forEach((o,j)=>{const right=it.answer.includes(j),on=S.includes(j);
    if(!right&&on&&W[j])out.push({kind:'chose',option:o,entry:W[j]});else if(right&&!on&&W[j])out.push({kind:'missed',option:o,entry:W[j]})});
  return out}

// ---------------- the pop-up (browser only)
let el,back=null,keyH=null;
const math=node=>{if(window.renderMathInElement)window.renderMathInElement(node,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})};
export const isOpen=()=>!!el?.classList.contains('show');
export function closeFeedback(){if(!isOpen())return;el.classList.remove('show');if(keyH){document.removeEventListener('keydown',keyH,true);keyH=null}
  try{back?.focus?.({preventScroll:true})}catch{}back=null}
/** Open the pop-up for these cards (from cardsFor). Returns false if there is nothing to show. */
export function openFeedback(cards){if(!cards?.length)return false;
  if(!el){el=document.createElement('div');el.id='fb';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','fbT');
    el.innerHTML='<div class="box glass"></div>';document.body.appendChild(el);el.addEventListener('click',e=>{if(e.target===el||e.target.closest('[data-fbx]'))closeFeedback()})}
  const one=c=>`<div class="fbi"><div class="fbc">${c.kind==='missed'?'You left out':'You chose'}: <b>${subs(c.option)}</b></div>
<p class="fbidea">${subs(c.entry.idea)}</p>
${c.entry.tempting?`<p><span class="k">Why it feels right</span>${subs(c.entry.tempting)}</p>`:''}
<p><span class="k">${c.kind==='missed'?'Why it belongs':'What the physics says'}</span>${subs(c.entry.physics)}</p></div>`;
  el.querySelector('.box').innerHTML=`<div class="mh"><b id="fbT">${cards.every(c=>c.kind==='missed')?'One more to add':'Not quite: here’s the catch'}</b><button class="pill" data-fbx="1" aria-label="Close">✕</button></div>
${cards.map(one).join('')}<div class="btns"><button class="pill on" data-fbx="1" id="fbOk">Got it</button></div>`;
  math(el);back=document.activeElement;el.classList.add('show');el.querySelector('.box').scrollTop=0;
  // Escape closes this card first (not the quiz under it)
  if(!keyH){keyH=e=>{if(e.key==='Escape'&&isOpen()){e.stopImmediatePropagation();e.preventDefault();closeFeedback()}};document.addEventListener('keydown',keyH,true)}
  try{el.querySelector('#fbOk').focus({preventScroll:true})}catch{}
  return true}

// Turns the plain "v_rms", "T_{hot}", "m_A" that labs write into real subscripts.
// subs(html): for HTML text. Leaves $…$ / $$…$$ maths (KaTeX does those) and HTML tags alone.
// plain(text): escape a plain-text string for HTML, then subs().
// parts(text): [{t, sub}] runs for drawing on a canvas (3D labels).
const SUB=/([^\s_$])_(\{([^}]*)\}|[A-Za-z0-9αβγδεθλμρστφχψωΑ-Ω]+)/g;
const SPLIT=/(\$\$[\s\S]*?\$\$|\$[^$\n]*\$|<[^>]*>)/;
export function subs(html){const s=String(html??'');if(!s.includes('_'))return s;
  return s.split(SPLIT).map(seg=>!seg||seg[0]==='$'||seg[0]==='<'?seg:seg.replace(SUB,(m,a,b,c)=>`${a}<sub>${c??b}</sub>`)).join('')}
export const plain=t=>subs(String(t??'').replace(/&/g,'&amp;').replace(/</g,'&lt;'));
export function parts(text){const s=String(text??''),out=[];let last=0;SUB.lastIndex=0;let m;
  while((m=SUB.exec(s))){const i=m.index+m[1].length;if(i>last)out.push({t:s.slice(last,i)});out.push({t:m[3]??m[2],sub:true});last=SUB.lastIndex}
  if(last<s.length)out.push({t:s.slice(last)});return out}

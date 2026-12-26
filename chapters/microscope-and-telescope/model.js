// Model: optical instruments (NCERT XII Ch 9), thin lenses, lens formula 1/v − 1/u = 1/f with the Cartesian sign convention,
// least distance of distinct vision D = 25 cm. Magnifying power = angle the image makes at the eye / angle the object makes when
// seen directly (at D for a microscope, at its real distance for a telescope).
//   Simple microscope: image at D → m = 1 + D/f; image at infinity → m = D/f.
//   Compound microscope (objective fo, eyepiece fe, separation s): the eyepiece puts the final image at D or at infinity, the
//   objective must put its image at the eyepiece's object point. m = mo · me with mo = vo/|uo|, me = 1 + D/fe (at D) or D/fe (infinity).
//   At infinity mo = L/fo, where L = s − fo − fe is the distance between the two inner focal points (NCERT's tube length).
//   Astronomical telescope: normal adjustment m = fo/fe, length fo + fe; final image at D → m = (fo/fe)(1 + fe/D).
export const supportsReal=false;
export const DD=25;
export const APT=8; // radius of the telescope objective drawn, cm (for the figure only)
export const PARTS=['simple','compound','telescope'];
export const defaults={part:'simple',fin:'near',f:5,fo:2,fe:6.25,s:15,Fo:144,Fe:6,al:.5};
const inv=(x)=>1/x;
// simple microscope
export const simpleU=p=>p.fin==='near'?inv(inv(-DD)-inv(p.f)):-p.f; // 1/u = 1/v − 1/f with v = −D
export const simpleM=p=>p.fin==='near'?1+DD/p.f:DD/p.f;
// compound microscope
export const ue=p=>p.fin==='near'?inv(inv(-DD)-inv(p.fe)):-p.fe;
export const vo=p=>p.s+ue(p);
export const uo=p=>{const v=vo(p);return v>p.fo?inv(inv(v)-inv(p.fo)):null};
export const mo=p=>{const u=uo(p);return u==null?null:vo(p)/Math.abs(u)};
export const me=p=>p.fin==='near'?1+DD/p.fe:DD/p.fe;
export const mc=p=>{const a=mo(p);return a==null?null:a*me(p)};
export const tubeL=p=>p.s-p.fo-p.fe;
// telescope (lengths in cm)
export const ueT=p=>p.fin==='near'?inv(inv(-DD)-inv(p.Fe)):-p.Fe;
export const mt=p=>p.fin==='near'?(p.Fo/p.Fe)*(1+p.Fe/DD):p.Fo/p.Fe;
export const lenT=p=>p.Fo-ueT(p);
export const beta=p=>Math.atan(mt(p)*Math.tan(p.al*Math.PI/180))*180/Math.PI;
export const moonImage=(Fo,diam=3.48e6,dist=3.8e8)=>Fo*diam/dist;
const sup=d=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
export const fmt=x=>{if(x==null)return'–';const a=Math.abs(x);return!isFinite(x)?'∞':a<1e-9?'0':a>=1e5||a<.001?x.toExponential(2).replace(/e([+-])(\d+)/,(_,s,d)=>' × 10'+(s==='-'?'⁻':'')+sup(d)):(a>=1?+x.toFixed(a>=100?0:a>=10?1:2):+x.toPrecision(3)).toString()};
export const sgn=x=>x==null?'–':(x>0?'+':'')+fmt(x);
export function readouts(p){const near=p.fin==='near',where=near?'at D = 25 cm':'at infinity';
  if(p.part==='simple')return{u:sgn(simpleU(p))+' cm',m:fmt(simpleM(p))+'×',img:where,
    note:near?'With the image at the near point the eye strains a little but gets the most magnification, 1 + D/f.':'With the image at infinity the eye is relaxed; the magnification is D/f, one less.'};
  if(p.part==='compound'){const u=uo(p);return{uo:u==null?'–':sgn(u)+' cm',vo:fmt(vo(p))+' cm',ue:sgn(ue(p))+' cm',mo:u==null?'–':fmt(mo(p))+'×',me:fmt(me(p))+'×',m:u==null?'–':fmt(mc(p))+'×',L:fmt(tubeL(p))+' cm',img:where,
    note:u==null?'The eyepiece’s object point is closer than fo to the objective: no real intermediate image. Move the lenses apart.':'The objective makes a real, inverted, magnified image; the eyepiece magnifies that image again like a simple microscope.'}}
  return{m:fmt(mt(p))+'×',len:(+lenT(p).toFixed(1)).toString()+' cm',be:fmt(beta(p))+'°',img:where,moon:fmt(moonImage(p.Fo))+' cm',
    note:near?'Final image at the near point: a little more magnification, a slightly shorter tube.':'Normal adjustment: the two focal points meet, the rays leave parallel, and m = fo/fe.'}}

// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 10 Wave Optics); section numbers and pages not checked.
const C10='NCERT Physics XII · Ch 10 Wave Optics';
const HU=C10+' · Huygens principle',RR=C10+' · Refraction and reflection of plane waves using Huygens principle';
const B={part:'refr',n1:1,n2:1.33,lam:589};
export default {
  slug:'huygens-wavefronts', title:'Huygens Principle: Reflection and Refraction of Wavefronts', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:10,chapterTitle:'Wave Optics',ref:RR},
  question:'If light is a wave, why does it bend at a surface, and why by exactly the amount Snell’s law says?',
  steps:[
    {id:'wavelets',title:'Every point is a new source',shot:'main',set:{...B,i:35,tau:.5},focus:['tau'],caption:'Air into water, i = 35°, halfway across',
     predict:{q:'Halfway through, which wavelet is the biggest?',options:['the one from A','the one from the middle of AC','they are all the same size'],answer:0},
     question:'What does Huygens’ principle say?',action:'Drag τ/T from 0 to 1 and watch the wavelets grow.',
     expected:'Each point of a wavefront acts as a source of secondary wavelets. A was reached first, so its wavelet has grown longest. The new wavefront is the surface that touches all the wavelets at that moment.',
     conclusion:'New wavefront = common tangent to the secondary wavelets.',ref:HU},
    {id:'refr',title:'Refraction into a denser medium',shot:'main',set:{...B,i:35,tau:0},auto:'go',focus:['i'],
     predict:{q:'Light goes from air into water (slower). The refracted ray bends…',options:['towards the normal','away from the normal','not at all'],answer:0},
     question:'Why does the wave turn?',action:'Watch the green wavefront form as the wave runs from A to C.',
     expected:'While B covers BC = v₁τ in air, the wavelet from A grows only to AE = v₂τ in water, which is shorter. So the new wavefront tilts and the ray bends towards the normal: r = 25.6° for i = 35°.',
     conclusion:'$\\dfrac{\\sin i}{\\sin r}=\\dfrac{BC}{AE}=\\dfrac{v_1}{v_2}$',ref:RR},
    {id:'snell',title:'Snell’s law from wavelets',shot:'main',set:{...B,i:35,tau:1},focus:['i','n2'],
     predict:{q:'For air to water, sin i / sin r comes out as…',options:['1.33, the same at every i','1.33 only at 45°','it changes with i'],answer:0},
     question:'Is the ratio of sines really constant?',action:'Change i and watch sin i / sin r and v₁/v₂.',
     expected:'From the two right-angled triangles, sin i = BC/AC and sin r = AE/AC. So sin i/sin r = v₁/v₂ = c/v₂ ÷ c/v₁ = n₂/n₁ = 1.33 at every angle. This is Snell’s law.',
     conclusion:'$n_1\\sin i=n_2\\sin r$',ref:RR},
    {id:'lambda',title:'Wavelength and frequency',shot:'main',set:{...B,i:35,tau:1,lam:589},focus:['lam'],
     predict:{q:'Yellow light of 589 nm enters water (n = 1.33). Its wavelength in water is about…',options:['443 nm','589 nm','783 nm'],answer:0},
     question:'What changes in the new medium: wavelength, frequency or speed?',action:'Read λ₁, λ′, v and ν.',
     expected:'The speed falls to 3 × 10⁸/1.33 = 2.26 × 10⁸ m/s and the wavelength to 589/1.33 = 443 nm. The frequency stays 5.09 × 10¹⁴ Hz, because the wave crests arrive at the surface as often as they leave it.',
     conclusion:'$\\nu$ fixed, $\\lambda\\propto v$',ref:RR+' (NCERT exercise)'},
    {id:'rarer',title:'Into a rarer medium',shot:'main',set:{...B,n1:1.33,n2:1,i:35,tau:0},auto:'go',focus:['i'],
     predict:{q:'Now the light goes from water into air. The ray bends…',options:['away from the normal','towards the normal','straight on'],answer:0},
     question:'What happens when the second medium is faster?',action:'Watch the wavelet from A grow faster than the wave moves along the surface.',
     expected:'Now AE > BC, so the wavefront tilts the other way and the ray bends away from the normal: r = 49.7° for i = 35°.',
     conclusion:'Faster medium: bend away from the normal.',ref:RR},
    {id:'tir',title:'No tangent: total internal reflection',shot:'main',set:{...B,n1:1.33,n2:1,i:55,tau:0},auto:'go',focus:['i'],
     predict:{q:'Water to air at i = 55° (the critical angle is 48.8°). The construction gives…',options:['no refracted wavefront','a refracted ray at 90°','a ray bent towards the normal'],answer:0},
     question:'What does the construction show above the critical angle?',action:'Lower i below 48.8° and back.',
     expected:'In air the wavelet from A grows to more than AC before the wave reaches C, so no tangent can be drawn from C. There is no refracted wave and the light reflects. At i = ic exactly, AE = AC and the refracted wavefront would stand at 90°.',
     conclusion:'$\\sin i_c=\\dfrac{n_2}{n_1}$',ref:RR},
    {id:'refl',title:'Reflection',shot:'main',set:{...B,part:'refl',i:35,tau:0},auto:'go',focus:['i'],
     predict:{q:'Using wavelets for reflection, the angle of reflection comes out…',options:['equal to i','larger than i','smaller than i'],answer:0},
     question:'Why is the angle of reflection equal to the angle of incidence?',action:'Watch the blue reflected wavefront.',
     expected:'The reflected wavelets grow in the same medium at the same speed v₁, so in the time B reaches C the wavelet from A grows to AE = BC. The two triangles are congruent, so r = i.',
     conclusion:'$r=i$',ref:RR}],
  recap:{
    formulas:['\\dfrac{\\sin i}{\\sin r}=\\dfrac{v_1}{v_2}=\\dfrac{n_2}{n_1}','\\lambda_2=\\dfrac{\\lambda_1}{n_{21}}','\\nu_2=\\nu_1','r=i\\ \\text{(reflection)}'],
    points:['Every point of a wavefront is a source of secondary wavelets.','The new wavefront is the tangent to the wavelets.','In a slower medium the ray bends towards the normal.','Frequency stays the same; speed and wavelength change.','Above the critical angle no tangent exists: total internal reflection.'],
    mistakes:['Thinking the frequency changes on refraction.','Writing sin i/sin r = v₂/v₁.','Taking the wavefront along the ray (it is perpendicular to it).','Forgetting that wavelets in medium 2 grow at v₂, not v₁.','Using λ × n instead of λ / n inside a denser medium.'],
    exam:['Prove Snell’s law using Huygens’ principle.','Prove the law of reflection using Huygens’ principle.','Speed, wavelength and frequency in a medium.','Draw the refracted wavefront for a denser and a rarer medium.','Why frequency does not change.']},
  quiz:[
    {tag:'NCERT-type',q:'Light of 600 nm in air enters glass of n = 1.5. Its wavelength in glass is…',options:['400 nm','600 nm','900 nm','450 nm'],answer:0,why:'$600/1.5$.'},
    {tag:'Board-style',q:'On refraction, which quantity stays the same?',options:['frequency','wavelength','speed','direction'],answer:0,why:'The source sets the frequency.'},
    {tag:'JEE-style',q:'v₁/v₂ = 1.5 at a boundary. For i = 30°, sin r is…',options:['1/3','3/4','1/2','2/3'],answer:0,why:'$\\sin r=\\sin30°\\cdot v_2/v_1=0.5/1.5$.'},
    {tag:'NEET-style',q:'A wavefront is always…',options:['perpendicular to the rays','parallel to the rays','at 45° to the rays','along the surface'],answer:0,why:'Rays are normals to wavefronts.'},
    {tag:'GUJCET-style',q:'In Huygens’ construction for refraction into a denser medium, the wavelet from A is…',options:['smaller than BC','larger than BC','equal to BC','zero'],answer:0,why:'$v_2\\lt v_1$, so $AE\\lt BC$.'},
    {tag:'Board-style',q:'The speed of yellow light in water (n = 1.33) is about…',options:['2.26 × 10⁸ m/s','3.99 × 10⁸ m/s','3 × 10⁸ m/s','1.33 × 10⁸ m/s'],answer:0,why:'$c/n$.'}]
};

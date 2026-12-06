// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 10 Wave Optics); section numbers and pages not checked.
// Polarisation by scattering and by reflection (Brewster) are not in the rationalised book and are left out.
const C10='NCERT Physics XII · Ch 10 Wave Optics';
const PO=C10+' · Polarisation';
const B={th:0,mid:0,th3:45};
export default {
  slug:'polaroids', title:'Polaroids and Malus’s Law', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:10,chapterTitle:'Wave Optics',ref:PO},
  // Polarisation is still in the NCERT book (Ch 10) but was dropped from the CBSE board theory syllabus; JEE Main and NEET still list it.
  scope:'JEE · NEET only (not in CBSE board theory)',
  question:'Two pieces of grey plastic let light through. Turn one, and the light goes out. What is being blocked?',
  steps:[
    {id:'p1',title:'One polaroid',shot:'main',set:{...B},focus:['th'],caption:'Unpolarised light meets P1',
     predict:{q:'Unpolarised light of intensity I₀ meets one polaroid. What comes out?',options:['I₀/2, whichever way P1 points','I₀','it depends on how P1 is turned'],answer:0},
     question:'What does a polaroid do to ordinary light?',action:'Watch the orange field before P1 and the purple field after it.',
     expected:'Ordinary light vibrates in every direction across the beam, changing all the time. P1 passes only the part along its pass axis. On average that is half: I₁ = I₀/2, now plane polarised along P1’s axis.',
     conclusion:'$I_1=I_0/2$, polarised along the pass axis.',ref:PO},
    {id:'malus',title:'Malus’s law',shot:'main',set:{...B,th:60},focus:['th'],
     predict:{q:'P2 is turned 60° from P1. The light leaving P2 is…',options:['I₁/4','I₁/2','3I₁/4'],answer:0},
     question:'How much gets through a second polaroid at angle θ?',action:'Change θ and watch the green field and the graph.',
     expected:'Only the component E cosθ along P2’s axis gets through, and intensity goes as E², so I = I₁cos²θ. At 60°, cos²60° = ¼: I = I₁/4 = I₀/8.',
     conclusion:'$I=I_1\\cos^2\\theta$',ref:PO},
    {id:'crossed',title:'Crossed polaroids',shot:'side',set:{...B,th:90},focus:['th'],
     predict:{q:'P2 at 90° to P1. The light coming out is…',options:['zero','I₁/2','I₁'],answer:0},
     question:'Why does the light vanish?',action:'Move θ a few degrees either side of 90°.',
     expected:'The light leaving P1 vibrates exactly across P2’s pass axis, so cos 90° = 0 and nothing passes. This is how you test whether light is polarised.',
     conclusion:'Crossed: $I=0$.',ref:PO},
    {id:'turn',title:'One full turn',shot:'main',set:{...B,th:0},auto:'go',focus:['th'],
     predict:{q:'You turn P2 once all the way round. The light goes dark…',options:['twice','once','four times'],answer:0},
     question:'How often is it bright and dark?',action:'Let P2 turn and count.',
     expected:'cos²θ is 1 at 0° and 180°, and 0 at 90° and 270°. So in one turn it is bright twice and dark twice: a pass axis has no head or tail.',
     conclusion:'$\\cos^2\\theta$ repeats every 180°.',ref:PO},
    {id:'middle',title:'A third sheet brings light back',shot:'main',set:{...B,th:90,mid:1,th3:45},focus:['th3'],
     predict:{q:'NCERT exercise: P1 and P2 crossed, P3 at 45° between them. The light leaving P2 is…',options:['I₀/8','zero','I₀/4'],answer:0},
     question:'How can adding a filter let more light through?',action:'Press “Take P3 out” and put it back.',
     expected:'Without P3, crossed sheets pass nothing. With P3 at 45°: P1 passes I₀/2, P3 passes (I₀/2)cos²45° = I₀/4, and P2 passes (I₀/4)cos²45° = I₀/8. P3 turns the direction of vibration half way, so P2 now has something to pass.',
     conclusion:'$I_0\\to\\tfrac{I_0}{2}\\to\\tfrac{I_0}{4}\\to\\tfrac{I_0}{8}$',ref:PO+' (NCERT exercise)'},
    {id:'rotate3',title:'Turning the middle sheet',shot:'main',set:{...B,th:90,mid:1,th3:0},auto:'go',focus:['th3'],
     predict:{q:'Turning P3 between crossed P1 and P2, the light out is brightest when P3 is at…',options:['45°','0°','90°'],answer:0},
     question:'How does the output change as P3 turns?',action:'Let P3 turn and watch the graph.',
     expected:'I = I₁cos²θ₃ · cos²(90° − θ₃) = (I₁/4) sin²2θ₃, with I₁ the light leaving P1. It is zero when P3 lines up with P1 or P2, and largest, I₁/4, at 45°.',
     conclusion:'$I=\\dfrac{I_1}{4}\\sin^2 2\\theta_3$',ref:PO+' (NCERT example)'}],
  recap:{
    formulas:['I_1=\\dfrac{I_0}{2}','I=I_1\\cos^2\\theta','I=\\dfrac{I_1}{4}\\sin^2 2\\theta_3'],
    points:['Light is a transverse wave; polarisation proves it.','A polaroid passes only the field along its pass axis.','Any polaroid halves unpolarised light.','Malus: I = I₁cos²θ, dark at 90°.','A tilted middle sheet between crossed sheets lets light through.'],
    mistakes:['Applying Malus’s law to unpolarised light (use I₀/2 there).','Using cosθ instead of cos²θ for intensity.','Forgetting that θ is between the two pass axes.','Thinking more sheets can never pass more light.','Mixing up I₀ (before P1) and I₁ (after P1).'],
    exam:['State Malus’s law.','Intensity through two and three polaroids.','Why polarisation shows light is transverse.','Uses of polaroids: sunglasses, camera filters, 3D films.','Dark and bright positions when P2 turns once.']},
  quiz:[
    {tag:'NCERT-type',q:'Unpolarised light I₀ passes P1 and then P2 at 30° to P1. The final intensity is…',options:['3I₀/8','3I₀/4','I₀/8','I₀/4'],answer:0,why:'$\\tfrac{I_0}{2}\\cos^2 30°=\\tfrac{I_0}{2}\\cdot\\tfrac34$.'},
    {tag:'Board-style',q:'Light passes two polaroids and comes out with zero intensity. The angle between their axes is…',options:['90°','0°','45°','180°'],answer:0,why:'$\\cos 90°=0$.'},
    {tag:'JEE-style',q:'Between crossed polaroids a third is placed at 30° to the first. Unpolarised light I₀ gives an output of…',options:['3I₀/32','I₀/8','3I₀/8','I₀/32'],answer:0,why:'$\\tfrac{I_0}{2}\\cdot\\tfrac34\\cdot\\tfrac14$.'},
    {tag:'NEET-style',q:'Polarisation of light shows that light is…',options:['a transverse wave','a longitudinal wave','a stream of particles','a sound-like wave'],answer:0,why:'Only transverse waves can be polarised.'},
    {tag:'GUJCET-style',q:'P2 is turned through one full rotation. The number of times the light is completely cut off is…',options:['2','1','4','0'],answer:0,why:'At 90° and 270°.'},
    {tag:'Board-style',q:'One polaroid is turned in front of a lamp. The light through it…',options:['stays at half','goes bright and dark','goes dark once','doubles'],answer:0,why:'Unpolarised light has no preferred direction.'}]
};

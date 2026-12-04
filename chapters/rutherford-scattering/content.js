// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 12 Atoms); numbers and pages not checked.
// The impact-parameter formula tan(θ/2) = d/2b is the standard result behind NCERT's qualitative trajectory figure.
const C12='NCERT Physics XII · Ch 12 Atoms';
const RU=C12+' · Alpha-particle scattering and Rutherford’s nuclear model of atom',TR=RU+' · alpha-particle trajectory';
const B={K:7.7,Z:79,b:20,beam:1};
export default {
  slug:'rutherford-scattering', title:'Rutherford’s Alpha-Particle Scattering', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:12,chapterTitle:'Atoms',ref:RU},
  question:'Fire alpha particles at gold foil. Why do a few bounce straight back, “like a shell hitting tissue paper”?',
  steps:[
    {id:'beam',title:'Most pass straight through',shot:'main',set:{...B,b:60},auto:'go',focus:['b'],caption:'A beam of 7.7 MeV alphas on gold',
     predict:{q:'If an atom’s positive charge were spread through the whole atom, the alphas would…',options:['all pass with tiny deflections','often bounce back','stop inside the foil'],answer:0},
     question:'What did Geiger and Marsden see?',action:'Watch the beam and the counts on the right.',
     expected:'Most alphas pass almost undeflected, but a few are turned through large angles; in the experiment about 1 in 8000 came back by more than 90°. Only a tiny, heavy, positive centre can push that hard: the nucleus.',
     conclusion:'Positive charge and mass sit in a tiny nucleus.',ref:RU},
    {id:'headon',title:'Head on: closest approach',shot:'near',set:{...B,b:0},auto:'go',focus:['K'],
     predict:{q:'NCERT example: a 7.7 MeV alpha heads straight at a gold nucleus. It stops about this far from the centre…',options:['30 fm','30 nm','0.3 fm'],answer:0},
     question:'How close can an alpha get?',action:'Watch it stop and return; read d.',
     expected:'At closest approach all kinetic energy is electric potential energy: K = k(2e)(Ze)/d, so d = 2 × 79 × 1.44 MeV fm / 7.7 MeV = 29.5 fm, about 3 × 10⁻¹⁴ m. The nucleus must be smaller than that.',
     conclusion:'$d=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{K}$',ref:RU+' (NCERT example)'},
    {id:'impact',title:'Aim decides the angle',shot:'near',set:{...B,b:14.77},focus:['b'],
     predict:{q:'You aim further from the nucleus (larger b). The alpha is deflected…',options:['less','more','by the same angle'],answer:0},
     question:'How does the impact parameter set θ?',action:'Slide b from 0 to 100 fm.',
     expected:'A close aim feels a strong push for longer and turns a lot; a wide aim barely turns. tan(θ/2) = d/2b: b = 14.8 fm (half of d) gives 90°, b = 60 fm only 28°.',
     conclusion:'Small $b$, large $\\theta$.',ref:TR},
    {id:'energy',title:'Faster alphas get closer',shot:'near',set:{...B,b:0,K:5},focus:['K'],
     predict:{q:'You double the alpha’s energy. The head-on closest approach…',options:['halves','doubles','stays the same'],answer:0},
     question:'What does the energy change?',action:'Slide K from 5 to 10 MeV.',
     expected:'d ∝ 1/K. More energetic alphas get closer, so they probe smaller distances. That is why a size limit from scattering is an upper limit on the nucleus.',
     conclusion:'$d\\propto 1/K$',ref:RU},
    {id:'Z',title:'A lighter nucleus',shot:'main',set:{...B,Z:13,b:20},focus:['Z'],
     predict:{q:'Swap gold (Z = 79) for aluminium (Z = 13). Large-angle scattering becomes…',options:['much rarer','more common','unchanged'],answer:0},
     question:'Why use gold foil?',action:'Slide Z from 13 up to 79.',
     expected:'The push grows with Z, so d and the b for 90° grow with Z. Gold has a large Z, and it can be beaten into foil so thin that each alpha meets only one nucleus closely.',
     conclusion:'$d\\propto Z$',ref:RU},
    {id:'counts',title:'Counting at each angle',shot:'graph',set:{...B,b:40},focus:['b'],
     predict:{q:'Compared with 10°, the number reaching a detector at 180° is about…',options:['17 000 times smaller','10 times smaller','the same'],answer:0},
     question:'How do the counts fall with angle?',action:'Move b and watch the red dot run along the bars.',
     expected:'Counts fall as 1/sin⁴(θ/2): from 10° to 180° that is a factor of 1/sin⁴5° ≈ 1.7 × 10⁴ (about 17 000). Geiger and Marsden’s counts followed this curve, which confirmed a point-like nucleus.',
     conclusion:'$N(\\theta)\\propto\\dfrac{1}{\\sin^4(\\theta/2)}$',ref:RU}],
  recap:{
    formulas:['K=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{d}','\\tan\\dfrac{\\theta}{2}=\\dfrac{d}{2b}','N(\\theta)\\propto\\dfrac{1}{\\sin^4(\\theta/2)}'],
    points:['Most alphas go straight: the atom is mostly empty.','A few bounce back: a tiny, heavy, positive nucleus.','Head-on: kinetic energy all turns into potential energy.','Smaller impact parameter, larger deflection.','Nucleus size about 10⁻¹⁵–10⁻¹⁴ m, atom about 10⁻¹⁰ m.'],
    mistakes:['Using charge e instead of 2e for the alpha.','Forgetting to convert MeV to J.','Thinking a larger b gives a larger angle.','Treating the closest approach as the nuclear radius.','Thinking electrons deflect the alphas much.'],
    exam:['Observations and conclusions of the Geiger–Marsden experiment.','Distance of closest approach.','Impact parameter and scattering angle.','Draw alpha trajectories near a nucleus.','Limitations of Rutherford’s model.']},
  quiz:[
    {tag:'NCERT-type',q:'The closest approach of a 7.7 MeV alpha to a gold nucleus is about…',options:['3 × 10⁻¹⁴ m','3 × 10⁻¹⁰ m','3 × 10⁻¹⁸ m','3 × 10⁻¹² m'],answer:0,why:'About 29.5 fm.'},
    {tag:'Board-style',q:'An alpha with impact parameter zero is scattered through…',options:['180°','90°','0°','45°'],answer:0,why:'Head on, it comes straight back.'},
    {tag:'JEE-style',q:'The kinetic energy of the alphas is halved. The distance of closest approach…',options:['doubles','halves','becomes four times','is unchanged'],answer:0,why:'$d\\propto1/K$.'},
    {tag:'NEET-style',q:'Most alpha particles pass undeflected through gold foil because…',options:['the atom is mostly empty space','gold is very thin','alphas are neutral','electrons attract them'],answer:0,why:'The nucleus is tiny.'},
    {tag:'GUJCET-style',q:'For a fixed alpha energy, the distance of closest approach is proportional to…',options:['Z','1/Z','Z²','√Z'],answer:0,why:'$d=k\\,2Ze^2/K$.'},
    {tag:'Board-style',q:'In Rutherford’s model, the mass of the atom is mostly in the…',options:['nucleus','electrons','empty space','outer shell'],answer:0,why:'Large-angle bounces need a heavy target.'}]
};

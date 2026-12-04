// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 9); section numbers and pages not checked, so none are given.
// Rainbow and scattering (natural phenomena due to sunlight) are dropped from the rationalised book and are left out.
const C9='NCERT Physics XII · Ch 9 Ray Optics and Optical Instruments';
const PR=C9+' · Refraction through a prism';
const B={white:false,nm:1};
export default {
  slug:'prism', title:'Refraction Through a Prism: Deviation and Dispersion', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:9,chapterTitle:'Ray Optics and Optical Instruments',ref:PR},
  question:'How much does a prism turn a ray of light, and why does it split white light into colours?',
  steps:[
    {id:'trace',title:'Two bends, one deviation',shot:'main',set:{...B,A:60,n:1.5,i:30},focus:['i'],caption:'Equilateral prism, n = 1.5, i = 30°',
     predict:{q:'A ray meets a 60° prism (n = 1.5) at i = 30°. It comes out turned through about…',options:['47°','30°','15°'],answer:0},
     question:'How do the two refractions add up?',action:'Read r₁, r₂, e and δ. Check that r₁ + r₂ = A.',
     expected:'At the first face r₁ = 19.5°, so r₂ = 60° − 19.5° = 40.5°. At the second face sin e = 1.5 sin 40.5°, e = 77.1°. The deviation is δ = i + e − A = 30 + 77.1 − 60 = 47.1°. Both bends turn the ray towards the base.',
     conclusion:'$r_1+r_2=A,\\quad \\delta=i+e-A$',ref:PR},
    {id:'sweep',title:'The i–δ curve',shot:'main',set:{...B,A:60,n:1.5,i:28},auto:'go',focus:['i'],
     predict:{q:'As i grows from about 28° to 90°, the deviation δ…',options:['falls to a smallest value, then rises','keeps rising','keeps falling'],answer:0},
     question:'Is there an angle where the prism turns the ray least?',action:'Watch the red dot run along the curve on the right.',
     expected:'Below about 28° the ray is totally reflected at the second face and does not come out. From there δ falls, reaches a minimum Dm = 37.2° at i = 48.6°, then rises again. Each δ above Dm happens at two values of i, which swap roles as i and e.',
     conclusion:'δ has a minimum, Dm.',ref:PR},
    {id:'min',title:'Minimum deviation',shot:'prism',set:{...B,A:60,n:1.5,i:48.59},focus:['i'],
     predict:{q:'At minimum deviation, the ray inside the prism…',options:['runs parallel to the base, and i = e','touches the apex','runs along the normal'],answer:0},
     question:'What is special about the path at Dm?',action:'Nudge i either side of 48.6° and watch δ rise.',
     expected:'At Dm the path is symmetric: r₁ = r₂ = A/2 = 30° and i = e. Putting these into Snell’s law gives n = sin((A + Dm)/2)/sin(A/2).',
     conclusion:'$n_{21}=\\dfrac{\\sin\\frac{A+D_m}2}{\\sin\\frac A2}$',ref:PR},
    {id:'measure',title:'Measuring n',shot:'main',set:{...B,A:60,n:1.532,i:50},auto:'min',focus:['n'],
     predict:{q:'A 60° prism gives Dm = 40°. Its refractive index is…',options:['1.532','1.5','1.414'],answer:0},
     question:'How does a lab find the refractive index of glass?',action:'Read Dm and “n from Dm”.',
     expected:'n = sin(50°)/sin(30°) = 0.766/0.5 = 1.532. In the lab you turn the prism until the image stops and turns back: that is the minimum, and you measure Dm there.',
     conclusion:'Measure A and Dm, get n.',ref:PR+' (NCERT exercise)'},
    {id:'water',title:'The prism in water',shot:'main',set:{...B,A:60,n:1.532,i:40,nm:1.33},auto:'min',focus:['n'],
     predict:{q:'The same prism (n = 1.532) is put in water (n = 1.33). Its minimum deviation becomes about…',options:['10°','40°','53°'],answer:0},
     question:'What matters: n of the glass, or n of the glass relative to its surroundings?',action:'Press the water button to take it out and put it back.',
     expected:'In water only the relative index counts: 1.532/1.33 = 1.152. Then sin((60° + Dm)/2) = 1.152 × 0.5, so Dm = 10.3°, about 10°. The prism hardly bends light in water.',
     conclusion:'Use $n_{21}=n_{\\text{glass}}/n_{\\text{surroundings}}$.',ref:PR+' (NCERT exercise)'},
    {id:'thin',title:'A thin prism',shot:'main',set:{...B,A:5,n:1.5,i:5},focus:['A','i'],
     predict:{q:'A thin prism (A = 5°, n = 1.5) deviates a ray by about…',options:['2.5°','7.5°','5°'],answer:0},
     question:'Why is a thin prism simple?',action:'Change i between 0° and 20°: δ barely changes.',
     expected:'For small A, δ ≈ (n − 1)A = 0.5 × 5° = 2.5°, almost whatever i is (near normal incidence). The lab shows 2.50° at minimum and 2.68° at i = 20°.',
     conclusion:'$\\delta\\approx(n-1)A$ for a thin prism',ref:PR},
    {id:'white',title:'Dispersion of white light',shot:'prism',set:{...B,A:60,n:1.5,i:49.35,white:true},focus:['i'],
     predict:{q:'White light goes through a glass prism. Which colour is turned the most?',options:['violet','red','all equally'],answer:0},
     question:'Why does a prism make a spectrum?',action:'Read δ red, δ violet and the spread between them.',
     expected:'The refractive index of glass is larger for shorter wavelengths: here about 1.515 for red and 1.533 for violet (typical crown glass). So violet is deviated most (about 40.0°) and red least (about 38.4°), spreading the colours by 1.6°.',
     conclusion:'$n_{\\text{violet}}>n_{\\text{red}}$, so $\\delta_{\\text{violet}}>\\delta_{\\text{red}}$.',ref:PR+' · Dispersion'}],
  recap:{
    formulas:['r_1+r_2=A','\\delta=i+e-A','n_{21}=\\dfrac{\\sin\\frac{A+D_m}2}{\\sin\\frac A2}','\\delta\\approx(n-1)A\\ \\text{(thin prism)}'],
    points:['Both refractions bend the ray towards the base.','δ falls to a minimum Dm and rises again as i grows.','At Dm the ray inside is parallel to the base and i = e.','In a liquid use the relative refractive index.','Violet has a larger n than red, so it deviates more: dispersion.'],
    mistakes:['Writing r₁ − r₂ = A.','Using n of the glass alone when the prism is in water.','Forgetting to halve (A + Dm) and A in the formula.','Using δ = (n − 1)A for a 60° prism.','Saying red deviates most.'],
    exam:['Find n from A and Dm.','Find Dm or e for a given n and A.','i–δ graph and the minimum-deviation condition.','Thin-prism deviation.','Which colour deviates most, and why.']},
  quiz:[
    {tag:'NCERT-type',q:'A prism of angle 60° has Dm = 30°. Its refractive index is…',options:['√2','1.5','√3','1.33'],answer:0,why:'$\\sin45°/\\sin30°=\\sqrt2$.'},
    {tag:'Board-style',q:'At minimum deviation, the angle of refraction at the first face is…',options:['A/2','A','Dm/2','90°'],answer:0,why:'$r_1=r_2$, $r_1+r_2=A$.'},
    {tag:'JEE-style',q:'i = 40°, e = 60°, A = 50°. The deviation is…',options:['50°','10°','100°','150°'],answer:0,why:'$40+60-50$.'},
    {tag:'NEET-style',q:'A thin prism of 6° and n = 1.5 deviates light by…',options:['3°','6°','9°','1.5°'],answer:0,why:'$(1.5-1)\\times6°$.'},
    {tag:'GUJCET-style',q:'For a glass prism, the refractive index is greatest for…',options:['violet light','red light','yellow light','all colours equally'],answer:0,why:'Shorter wavelength, larger $n$.'},
    {tag:'Board-style',q:'A prism is put in a liquid of the same refractive index as the glass. The deviation becomes…',options:['zero','Dm','90°','doubled'],answer:0,why:'Relative index 1: no bending.'}]
};

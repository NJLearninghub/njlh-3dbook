// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 10 Wave Optics); section numbers and pages not checked.
// The fringe width β = λD/d is kept in full: it is needed for JEE and NEET even where the school syllabus treats it lightly.
const C10='NCERT Physics XII · Ch 10 Wave Optics';
const YE=C10+' · Coherent and incoherent addition of waves; interference of light waves and Young’s experiment',FW=YE+' · fringe width (also JEE/NEET)';
const B={lam:500,d:1,D:1,yp:0,med:'air',white:0,one:0,span:5};
export default {
  slug:'youngs-double-slit', title:'Young’s Double Slit Experiment', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:10,chapterTitle:'Wave Optics',ref:YE},
  question:'Two beams of light fall on the same screen. How can adding light to light give darkness?',
  steps:[
    {id:'pattern',title:'Two coherent sources',shot:'main',set:{...B},auto:'go',focus:['lam'],caption:'One source, two slits, a screen',
     predict:{q:'Both slits are lit by the same source. The point on the screen exactly opposite the middle of the slits is…',options:['bright','dark','half as bright as elsewhere'],answer:0},
     question:'Why do we see bands instead of an even glow?',action:'Watch the crests from S₁ and S₂ cross, then look at the screen.',
     expected:'The two slits copy the same wave, so they keep a fixed phase difference: they are coherent. Where crest meets crest the light adds up (bright); where crest meets trough it cancels (dark). The centre is the same distance from both slits, so it is bright.',
     conclusion:'Coherent sources give a steady pattern of bright and dark fringes.',ref:YE},
    {id:'path',title:'Path difference decides',shot:'main',set:{...B,yp:.5},focus:['yp'],
     predict:{q:'At y = 0.5 mm the path difference is d·y/D = 500 nm, which is one wavelength. P is…',options:['on a bright fringe','on a dark fringe','between the two'],answer:0},
     question:'When is a point bright and when is it dark?',action:'Read Δ/λ at y = 0.5 mm, then move P to 0.25 mm.',
     expected:'At y = 0.5 mm, Δ = λ: the waves arrive in step, I = 4I₀, bright. At y = 0.25 mm, Δ = λ/2: they arrive opposite, I = 0, dark.',
     conclusion:'Bright: $\\Delta=n\\lambda$. Dark: $\\Delta=(n+\\tfrac12)\\lambda$. Here $\\Delta=\\dfrac{d\\,y}{D}$.',ref:YE},
    {id:'beta',title:'Fringe width',shot:'screen',set:{...B},focus:['d'],
     predict:{q:'NCERT: slits 1 mm apart, screen 1 m away, λ = 500 nm. The fringe width is…',options:['0.5 mm','5 mm','0.05 mm'],answer:0},
     question:'How far apart are two bright fringes?',action:'Read β and check it against the green bracket on the screen.',
     expected:'Neighbouring bright fringes differ by one wavelength of path, so β = λD/d = 500 × 10⁻⁹ × 1 / 10⁻³ m = 0.5 mm. Dark fringes are spaced the same, halfway between.',
     conclusion:'$\\beta=\\dfrac{\\lambda D}{d}$',ref:FW+' (NCERT example)'},
    {id:'colour',title:'Red against blue',shot:'screen',set:{...B,lam:650},focus:['lam'],
     predict:{q:'Change from blue (450 nm) to red (650 nm). The fringes get…',options:['wider','narrower','no change'],answer:0},
     question:'How does the colour change the fringes?',action:'Slide λ from 450 nm to 650 nm.',
     expected:'β ∝ λ, so red fringes are 650/450 = 1.44 times wider: β goes from 0.45 mm to 0.65 mm.',
     conclusion:'$\\beta\\propto\\lambda$',ref:FW},
    {id:'dD',title:'Slit gap and screen distance',shot:'screen',set:{...B,d:.5},focus:['d','D'],
     predict:{q:'You bring the slits closer, from 1 mm to 0.5 mm apart. The fringe width…',options:['doubles','halves','stays the same'],answer:0},
     question:'What do d and D do?',action:'Change d, then change D.',
     expected:'β = λD/d: halving d doubles β to 1 mm; moving the screen to 2 m also doubles it. The pattern spreads out but the brightness pattern keeps its shape.',
     conclusion:'$\\beta\\propto D$, $\\beta\\propto 1/d$',ref:FW},
    {id:'exercise',title:'Finding λ from the fringes',shot:'main',set:{...B,lam:600,d:.28,D:1.4,yp:12,span:15},focus:['lam'],
     predict:{q:'NCERT exercise: d = 0.28 mm, D = 1.4 m, the 4th bright fringe is 1.2 cm from the centre. The wavelength is…',options:['600 nm','480 nm','750 nm'],answer:0},
     question:'Can you measure a wavelength with a ruler?',action:'Check that P at 12 mm sits on the 4th bright fringe.',
     expected:'y₄ = 4λD/d, so λ = y₄d/(4D) = 1.2 × 10⁻² × 0.28 × 10⁻³ / (4 × 1.4) = 6 × 10⁻⁷ m = 600 nm. Here β = 3 mm.',
     conclusion:'$\\lambda=\\dfrac{y_n d}{nD}$',ref:FW+' (NCERT exercise)'},
    {id:'water',title:'The whole set-up in water',shot:'screen',set:{...B,lam:600,d:.172,med:'water'},focus:['d'],
     predict:{q:'NCERT exercise: the angular width of a fringe is 0.2° with 600 nm light. In water (n = 4/3) it becomes…',options:['0.15°','0.27°','0.2°'],answer:0},
     question:'What happens to the fringes under water?',action:'Press “Take it out of water” and back, and read θ.',
     expected:'In water λ′ = λ/n = 450 nm, and θ = λ′/d, so θ = 0.2° × 3/4 = 0.15°. The fringes move closer together.',
     conclusion:'$\\theta=\\dfrac{\\lambda}{nd}$',ref:FW+' (NCERT exercise)'},
    {id:'white',title:'White light and one slit',shot:'screen',set:{...B,white:1},focus:['d'],
     predict:{q:'With white light, the central fringe is…',options:['white','red','dark'],answer:0},
     question:'What do you see with white light, and with one slit covered?',action:'Look at the coloured edges, then press “Cover one slit”.',
     expected:'Every colour is bright at the centre, so it is white. Blue has the narrowest fringes, so just off the centre blue goes dark first and the edge looks reddish. After a few fringes the colours overlap into white again. With one slit covered there is no second wave, so the fringes vanish.',
     conclusion:'Central fringe white, a few coloured fringes, then uniform.',ref:YE}],
  recap:{
    formulas:['\\Delta=\\dfrac{d\\,y}{D}','\\text{bright: } y_n=\\dfrac{n\\lambda D}{d}','\\text{dark: } y_n=\\left(n+\\tfrac12\\right)\\dfrac{\\lambda D}{d}','\\beta=\\dfrac{\\lambda D}{d},\\ \\theta=\\dfrac{\\lambda}{d}','I=4I_0\\cos^2\\!\\dfrac{\\phi}{2},\\ \\phi=\\dfrac{2\\pi}{\\lambda}\\Delta'],
    points:['The two slits must be coherent: a constant phase difference.','The centre is always bright (Δ = 0).','β grows with λ and D, and shrinks with d.','In a medium of index n, λ, β and θ all fall by n.','Energy is only redistributed: bright 4I₀, dark 0, average 2I₀.'],
    mistakes:['Mixing mm, m and nm in β = λD/d.','Using β for the distance from the centre to the nth dark fringe (that is (n + ½)β).','Thinking two separate bulbs give fringes.','Saying intensity at a bright fringe is 2I₀ (it is 4I₀).','Forgetting to divide λ by n under water.'],
    exam:['Derive the fringe width β = λD/d.','Conditions for bright and dark fringes.','Why two independent sources give no fringes.','Effect of λ, d, D and the medium on the pattern.','Numericals: find λ from the nth fringe.']},
  quiz:[
    {tag:'NCERT-type',q:'d = 1 mm, D = 1 m, λ = 600 nm. The fringe width is…',options:['0.6 mm','6 mm','0.06 mm','1.67 mm'],answer:0,why:'$\\lambda D/d=600\\times10^{-9}/10^{-3}$ m.'},
    {tag:'Board-style',q:'In YDSE, intensity is K where the path difference is λ. Where it is λ/3, the intensity is…',options:['K/4','K/2','3K/4','K/3'],answer:0,why:'$K\\cos^2(\\pi/3)=K/4$.'},
    {tag:'JEE-style',q:'650 nm and 520 nm light, D = 1.2 m, d = 2 mm. The least distance from the centre where bright fringes of both coincide is…',options:['1.56 mm','1.17 mm','0.39 mm','3.12 mm'],answer:0,why:'$4\\times650=5\\times520$, so $y=4\\times0.39$ mm.'},
    {tag:'NEET-style',q:'The whole apparatus is put in a liquid of n = 1.5. The fringe width…',options:['becomes 2/3 of its value','becomes 1.5 times','stays the same','becomes zero'],answer:0,why:'$\\lambda\\to\\lambda/n$.'},
    {tag:'GUJCET-style',q:'The distance between the slits is doubled and the screen distance is halved. The fringe width becomes…',options:['β/4','4β','β','β/2'],answer:0,why:'$\\beta\\propto D/d$.'},
    {tag:'Board-style',q:'With white light, the central fringe in YDSE is…',options:['white','violet','red','dark'],answer:0,why:'All colours have Δ = 0 there.'}]
};

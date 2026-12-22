// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 10 Wave Optics); section numbers and pages not checked.
// The rationalised book treats single-slit diffraction mostly qualitatively; the I(y) curve is the standard Fraunhofer result.
const C10='NCERT Physics XII · Ch 10 Wave Optics';
const DF=C10+' · Diffraction · the single slit';
const B={lam:500,a:.2,D:1,yp:0,two:0,d:1,span:5};
export default {
  slug:'single-slit-diffraction', title:'Diffraction at a Single Slit', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:10,chapterTitle:'Wave Optics',ref:DF},
  question:'Light goes through one narrow slit. Why does the screen show a wide bright centre with dark bands on each side, instead of a sharp image of the slit?',
  steps:[
    {id:'spread',title:'Light bends round the edges',shot:'main',set:{...B,a:.4},auto:'go',focus:['a'],caption:'One slit, a plane wave, a screen',
     predict:{q:'You make the slit narrower. The bright patch on the screen gets…',options:['wider','narrower','no change'],answer:0},
     question:'What does the slit width do to the spread?',action:'Slide a from 0.4 mm down to 0.1 mm.',
     expected:'The narrower the slit, the more the light spreads: the central maximum goes from 2.5 mm to 10 mm wide. A wide slit lets light through almost in a straight line, which is why ray optics works for big openings.',
     conclusion:'Spread $\\propto \\lambda/a$.',ref:DF},
    {id:'minimum',title:'The first dark point',shot:'main',set:{...B,yp:2.5},focus:['yp'],
     predict:{q:'At the first dark point, the path difference between the two edges of the slit is…',options:['λ','λ/2','2λ'],answer:0},
     question:'Why is it dark where the edges differ by a whole wavelength?',action:'Read a·y/(Dλ) at P, then move P slowly away.',
     expected:'Split the slit into two halves. Each point in the top half has a partner in the bottom half that is λ/2 further away, so the pairs cancel. With an edge difference of λ, everything cancels: I = 0. The same works for 2λ, 3λ, …',
     conclusion:'Minima: $a\\sin\\theta=n\\lambda$, $n=\\pm1,\\pm2,\\dots$',ref:DF},
    {id:'exercise',title:'Finding the slit width',shot:'screen',set:{...B,yp:2.5},focus:['a'],
     predict:{q:'NCERT exercise: λ = 500 nm, screen 1 m away, first minimum 2.5 mm from the centre. The slit width is…',options:['0.2 mm','2 mm','0.02 mm'],answer:0},
     question:'Can you work out a from the pattern?',action:'Check that the first minimum sits at 2.5 mm, then change a and watch it move.',
     expected:'y₁ = λD/a, so a = λD/y₁ = 500 × 10⁻⁹ × 1 / 2.5 × 10⁻³ = 2 × 10⁻⁴ m = 0.2 mm.',
     conclusion:'$a=\\dfrac{\\lambda D}{y_1}$',ref:DF+' (NCERT exercise)'},
    {id:'colour',title:'Red spreads more',shot:'screen',set:{...B,lam:650},focus:['lam'],
     predict:{q:'Going from blue (450 nm) to red (650 nm), the central maximum gets…',options:['wider','narrower','no change'],answer:0},
     question:'Which colour bends more?',action:'Slide λ.',
     expected:'The width 2λD/a grows with λ: 4.5 mm for blue, 6.5 mm for red. Longer waves diffract more, which is why sound (metres) bends round doors and light (under a micron) hardly does.',
     conclusion:'Central maximum $\\propto\\lambda$.',ref:DF},
    {id:'secondary',title:'The weak side bands',shot:'screen',set:{...B,yp:3.58},focus:['yp'],
     predict:{q:'Compared with the centre, the first side band is…',options:['much dimmer, under a tenth','about half as bright','just as bright'],answer:0},
     question:'How bright are the secondary maxima, and how wide?',action:'Move P to the middle of the first side band and read I/I₀.',
     expected:'Its peak is only 4.7% of the centre. NCERT puts the side maxima at about (n + ½)λD/a; the exact peak is a little closer, at 1.43λD/a = 3.58 mm. Each side band is λD/a wide, half the central one.',
     conclusion:'Central maximum: twice as wide and far brighter.',ref:DF},
    {id:'double',title:'Two slits: fringes inside the envelope',shot:'screen',set:{...B,two:1,d:1},focus:['a','d'],
     predict:{q:'NCERT: slits 1 mm apart. For 10 fringe widths of the double-slit pattern inside the single-slit central maximum, each slit must be…',options:['0.2 mm wide','0.1 mm wide','0.5 mm wide'],answer:0},
     question:'How are interference and diffraction related?',action:'Change a and watch the envelope; change d and watch the fringes.',
     expected:'The central maximum is 2λD/a wide and a fringe is λD/d, so it holds 2d/a fringe widths. 2d/a = 10 gives a = d/5 = 0.2 mm. d sets the fringe spacing; a sets the envelope.',
     conclusion:'Interference (d) inside a diffraction envelope (a).',ref:DF+' (NCERT example)'}],
  recap:{
    formulas:['a\\sin\\theta_n=n\\lambda\\ \\text{(minima)}','y_1=\\dfrac{\\lambda D}{a}','\\text{central maximum}=\\dfrac{2\\lambda D}{a}','\\text{secondary maxima}\\approx\\left(n+\\tfrac12\\right)\\dfrac{\\lambda D}{a}'],
    points:['A narrower slit spreads light more.','The central maximum is twice as wide as the others and far brighter.','Dark where the edge path difference is a whole number of wavelengths.','Longer wavelengths diffract more.','In two-slit patterns, the slit width sets the envelope.'],
    mistakes:['Using a sinθ = nλ for maxima (it gives minima).','Taking the central width as λD/a (it is 2λD/a).','Thinking a wider slit gives a wider pattern.','Expecting the side bands to be as bright as the centre.','Mixing up d (slit spacing) and a (slit width).'],
    exam:['Conditions for minima in single-slit diffraction.','Width of the central maximum.','Difference between interference and diffraction patterns.','Effect of slit width and wavelength.','Numerical: find a from the first minimum.']},
  quiz:[
    {tag:'NCERT-type',q:'λ = 600 nm, D = 2 m, slit width 0.3 mm. The central maximum is…',options:['8 mm wide','4 mm wide','2 mm wide','0.8 mm wide'],answer:0,why:'$2\\lambda D/a=2\\times600\\times10^{-9}\\times2/3\\times10^{-4}$.'},
    {tag:'Board-style',q:'In single-slit diffraction, a sinθ = λ gives…',options:['the first minimum','the first maximum','the centre','the second minimum'],answer:0,why:'Half-slit pairs cancel.'},
    {tag:'JEE-style',q:'Slit width is halved. The angular width of the central maximum…',options:['doubles','halves','stays the same','becomes four times'],answer:0,why:'$2\\lambda/a$.'},
    {tag:'NEET-style',q:'Compared with the central maximum, the first secondary maximum has intensity about…',options:['5 %','50 %','25 %','100 %'],answer:0,why:'About 4.7 %.'},
    {tag:'GUJCET-style',q:'For a fixed slit, which light gives the widest central maximum?',options:['red','green','blue','violet'],answer:0,why:'Width ∝ λ.'},
    {tag:'Board-style',q:'Slits 1 mm apart. To fit 10 double-slit fringe widths in the central maximum, each slit width must be…',options:['0.2 mm','0.1 mm','1 mm','2 mm'],answer:0,why:'$2d/a=10$.'}]
};

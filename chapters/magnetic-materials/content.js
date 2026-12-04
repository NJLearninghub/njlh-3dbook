// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
// Curie's law, the Curie temperature and hysteresis are not in the rationalised NCERT, so this lab leaves them out.
const C5='NCERT Physics XII · Ch 5 Magnetism and Matter';
const D={part:'core',n:1000,I:2,mu:400,core:true,mat:'fe'};
export default {
  slug:'magnetic-materials', title:'Dia, Para and Ferro: How Materials Treat a Magnetic Field', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:5,chapterTitle:'Magnetism and Matter',ref:C5+' · Magnetisation and magnetic intensity; Magnetic properties of materials'},
  question:'Why does an iron core make a solenoid’s field hundreds of times stronger, while copper or bismuth hardly change it at all?',
  steps:[
    {id:'core',title:'H, M and B in a core',shot:'core',set:{...D},focus:['mu','I'],
     predict:{q:'A solenoid with 1000 turns per metre carries 2.0 A. Its core has μr = 400. The field B in the core is about…',options:['2.5 × 10⁻³ T','0.4 T','1.0 T'],answer:2},
     question:'What does the core add to the field the current makes?',action:'Read H, M and B. Change μr and the current.',
     expected:'H = nI = 2 × 10³ A/m comes from the current alone. The core’s atomic dipoles line up and give a magnetisation M = (μr − 1)H = 7.98 × 10⁵ A/m. B = μ0(H + M) = μ0 μr H = 1.005 T, which NCERT rounds to 1.0 T. To get this B without the core you would need an extra “magnetising current” Im = (μr − 1)I = 798 A (NCERT works from B = 1.0 T and gets 794 A).',
     conclusion:'$H=nI,\;M=\\chi H,\;B=\\mu_0(H+M)=\\mu_0\\mu_r H,\;\\mu_r=1+\\chi$.',
     ref:C5+' · Magnetisation and magnetic intensity (NCERT example)'},
    {id:'nocore',title:'Take the core out',shot:'core',set:{...D},focus:['mu'],
     predict:{q:'The iron core (μr = 400) is pulled out of the solenoid. The field B becomes…',options:['the same','400 times smaller','400 times bigger'],answer:1},
     question:'How much of the field came from the iron?',action:'Press “Core out”, then put it back.',
     expected:'Without the core B = μ0 n I = 2.51 × 10⁻³ T, 400 times less. H = nI does not change: H depends only on the current. Only M and B change.',
     conclusion:'H is set by the free current; the material adds M. $\\chi=M/H$ is the material’s susceptibility.',
     ref:C5+' · Magnetisation and magnetic intensity'},
    {id:'super',title:'A perfect diamagnet',shot:'sphere',set:{...D,part:'sphere',mat:'sc'},focus:[],
     predict:{q:'A superconducting ball is placed in a uniform magnetic field. The field inside it is…',options:['the same as outside','zero','much bigger than outside'],answer:1},
     question:'What does a superconductor do to the field lines?',action:'Look at the lines near the ball. Press the material button to compare.',
     expected:'Every field line goes round the ball: B = 0 inside. A superconductor has χ = −1 (μr = 0). It is a perfect diamagnet, and pushing the field out is called the Meissner effect.',
     conclusion:'Superconductor: $\\chi=-1$, $B=0$ inside (Meissner effect).',
     ref:C5+' · Magnetic properties of materials: diamagnetism'},
    {id:'dia',title:'Diamagnets push the field out a little',shot:'sphere',set:{...D,part:'sphere',mat:'bi'},focus:[],
     predict:{q:'Bismuth has χ = −1.66 × 10⁻⁵. Placed in a field, its magnetisation points…',options:['along the field','against the field','at right angles'],answer:1},
     question:'Which way does a diamagnet bend the lines, and by how much?',action:'Read χ and the field inside. Try copper.',
     expected:'M points against the field, so a few lines are pushed out (the picture exaggerates this). The real change inside is only about 1 part in 100 000. In a field that is not uniform, a diamagnet is pushed from the stronger part towards the weaker part.',
     conclusion:'Diamagnet: $\\chi<0$ and tiny, $\\mu_r<1$; moves from strong field to weak.',
     ref:C5+' · Magnetic properties of materials: diamagnetism'},
    {id:'para',title:'Paramagnets pull it in a little',shot:'sphere',set:{...D,part:'sphere',mat:'al'},focus:[],
     predict:{q:'Aluminium has χ = 2.3 × 10⁻⁵. The field lines…',options:['are pushed out a little','are pulled in a little','are pulled in strongly'],answer:1},
     question:'How is a paramagnet different from a diamagnet?',action:'Compare the lines with bismuth (press the material button).',
     expected:'Its atoms have their own magnetic moments. A field lines them up a little, so M points along the field and the lines are drawn in slightly (exaggerated here). In a non-uniform field it moves towards the stronger part.',
     conclusion:'Paramagnet: $\\chi>0$ and small, $\\mu_r$ just above 1; moves from weak field to strong.',
     ref:C5+' · Magnetic properties of materials: paramagnetism'},
    {id:'ferro',title:'Ferromagnets gather the field',shot:'sphere',set:{...D,part:'sphere',mat:'fe'},focus:[],
     predict:{q:'Which of these has χ much bigger than 1?',options:['copper','aluminium','iron'],answer:2},
     question:'Why does iron gather field lines so strongly?',action:'Look at the lines crowding into the ball. Read the field inside.',
     expected:'In iron, neighbouring atomic dipoles line up together in domains, and a field turns whole domains. χ is in the hundreds or thousands, so the lines crowd in. (For a ball the field inside is at most 3B0, here 2.985B0; that shape result is beyond the NCERT text. In a long rod along the field it is about μr B0.)',
     conclusion:'Ferromagnet: $\\chi\\gg1$, $\\mu_r\\gg1$, field lines concentrated inside.',
     ref:C5+' · Magnetic properties of materials: ferromagnetism'}],
  recap:{
    formulas:['H=nI','M=\\chi H','B=\\mu_0(H+M)=\\mu_0\\mu_r H','\\mu_r=1+\\chi','I_m=(\\mu_r-1)I'],
    points:['H is set by the free current; M is what the material adds.','Diamagnets: χ small and negative; pushed towards weaker field.','Paramagnets: χ small and positive; pulled towards stronger field.','Ferromagnets: χ very large; the field lines crowd in.','A superconductor is a perfect diamagnet: χ = −1, B = 0 inside.','Curie’s law, the Curie temperature and hysteresis are not in the rationalised NCERT (still asked in some JEE/NEET papers).'],
    mistakes:['Thinking H changes when the core is inserted.','Mixing up μr and χ (μr = 1 + χ).','Saying diamagnets are attracted by magnets.','Writing M in tesla (it is in A/m, like H).','Forgetting μ0 in B = μ0(H + M).'],
    exam:['H, M, B for a solenoid with a core.','Classify a material from its χ or μr.','Behaviour in a non-uniform field.','Superconductors and the Meissner effect.','Magnetising current Im.']},
  quiz:[
    {tag:'NCERT-type',q:'A solenoid of 500 turns per metre carries 4 A with a core of μr = 1000. B is about…',options:['2.5 × 10⁻³ T','2.5 T','0.25 T','25 T'],answer:1,why:'$B=\\mu_0\\mu_r nI=4\\pi\\times10^{-7}\\times1000\\times2000$.'},
    {tag:'Board-style',q:'A material with χ = −2 × 10⁻⁵ is…',options:['ferromagnetic','paramagnetic','diamagnetic','superconducting'],answer:2,why:'Small and negative χ.'},
    {tag:'JEE-style',q:'For a material with μr = 0.9999, the susceptibility is…',options:['10⁻⁴','−10⁻⁴','0.9999','−0.9999'],answer:1,why:'$\\chi=\\mu_r-1$.'},
    {tag:'NEET-style',q:'A diamagnetic rod is hung between the poles of a strong magnet (strongest field at the centre). It…',options:['moves into the strongest field','sets along the field','is pushed out of the strongest field','does not move'],answer:2,why:'Diamagnets move towards weaker field.'},
    {tag:'GUJCET-style',q:'The susceptibility of a superconductor is…',options:['0','1','−1','∞'],answer:2,why:'Perfect diamagnet: B = 0 inside.'},
    {tag:'Board-style',q:'When a soft iron core is put into a solenoid, which quantity stays the same?',options:['B','M','H','μ'],answer:2,why:'H = nI depends only on the current.'}]
};

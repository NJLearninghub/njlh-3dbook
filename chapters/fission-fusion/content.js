// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 13 Nuclei, Nuclear energy); numbers and pages not checked.
// Chain-reaction control (k) and the barrier temperature estimate are extensions for JEE/NEET; check against your book.
const NE='NCERT Physics XII · Ch 13 Nuclei · Nuclear energy';
const FI=NE+' · Fission',FU=NE+' · Nuclear fusion: energy generation in stars';
const B={mode:'fis',k:2,g:10,rx:0,E:200};
export default {
  slug:'fission-fusion', title:'Nuclear Fission and Fusion', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:13,chapterTitle:'Nuclei',ref:NE},
  question:'Where does the energy of a nuclear reactor, and of the Sun, come from?',
  steps:[
    {id:'split',title:'A neutron splits uranium',shot:'event',set:{...B},auto:'go',focus:['k'],caption:'²³⁵U + n',
     predict:{q:'When ²³⁵U splits into ¹⁴⁴Ba and ⁸⁹Kr, how many neutrons come out?',options:['3','1','0'],answer:0},
     question:'What happens in one fission?',action:'Press “Play the reaction”.',
     expected:'²³⁵U + n → ¹⁴⁴Ba + ⁸⁹Kr + 3n. Nucleons balance (236 on each side) and so does charge (92 = 56 + 36). About 200 MeV comes out, mostly as the kinetic energy of the two pieces.',
     conclusion:'Fission: about 200 MeV per nucleus',ref:FI},
    {id:'kg',title:'Energy from a kilogram',shot:'main',set:{...B},focus:['k'],
     predict:{q:'1 kg of ²³⁵U has 2.56 × 10²⁴ nuclei. At 200 MeV each, splitting all of them gives about…',options:['8 × 10¹³ J','8 × 10⁷ J','5 × 10²⁶ J'],answer:0},
     question:'How much energy is in nuclear fuel?',action:'Read the energy per kg.',
     expected:'2.56 × 10²⁴ × 200 MeV × 1.6 × 10⁻¹³ J/MeV = 8.2 × 10¹³ J, millions of times more than burning a kilogram of a chemical fuel.',
     conclusion:'Per kg: $N\\times200$ MeV',ref:FI},
    {id:'chain',title:'Chain reaction',shot:'graph',set:{...B,k:2,g:10},focus:['k','g'],
     predict:{q:'If 2 neutrons from every fission cause another fission, generation 10 has…',options:['1024 fissions','20 fissions','100 fissions'],answer:0},
     question:'Why can fission run away?',action:'Move g; then try k = 3 and k = 0.5.',
     expected:'Generation g has k^g fissions: 2¹⁰ = 1024, and 3²⁰ is about 3.5 × 10⁹. With k below 1 the chain dies out.',
     conclusion:'$N_g=k^g$',ref:FI},
    {id:'control',title:'A controlled chain',shot:'graph',set:{...B,k:1,g:10},focus:['k'],
     predict:{q:'A reactor runs at a steady power. What must k be?',options:['exactly 1','more than 1','0'],answer:0},
     question:'How is a reactor kept steady?',action:'Press “Set k = 1” and move g.',
     expected:'With k = 1 every generation has one fission for each one before it, so the power stays steady. Rods that soak up neutrons hold k at 1. (Reactor detail is extra for JEE/NEET.)',
     conclusion:'Reactor: k = 1',ref:FI},
    {id:'fuse',title:'Joining light nuclei',shot:'event',set:{...B,mode:'fus',rx:0,E:600},auto:'go',focus:['E'],
     predict:{q:'NCERT: ²H + ³H → ⁴He + n gives out about…',options:['17.6 MeV','200 MeV','0.44 MeV'],answer:0},
     question:'What does fusion give out?',action:'Press “Play the reaction”, then “Next fusion reaction”.',
     expected:'From the masses: (2.014102 + 3.016049 − 4.002603 − 1.008665) u × 931.5 = 17.59 MeV. The other reactions: ²H + ²H gives 3.27 MeV (→ ³He + n) or 4.03 MeV (→ ³H + ¹H).',
     conclusion:'$Q=\\Delta m\\times931.5$ MeV',ref:FU},
    {id:'barrier',title:'The repulsion barrier',shot:'graph',set:{...B,mode:'fus',rx:0,E:200},auto:'go',focus:['E'],
     predict:{q:'At 200 keV, do a ²H and a ³H nucleus touch?',options:['no, they turn back','yes, they fuse','they pass through each other'],answer:0},
     question:'Why does fusion need extreme heat?',action:'Raise E until they fuse.',
     expected:'Both are positive. They touch at 3.24 fm, where the repulsion is 1.44/3.24 = 0.44 MeV. Below that they turn back (7.2 fm at 200 keV). Setting (3/2)kT = 0.44 MeV gives T ≈ 3.4 × 10⁹ K as a rough estimate; the fastest nuclei and quantum tunnelling let real fusion start far lower.',
     conclusion:'Thermonuclear fusion needs very high temperature.',ref:FU},
    {id:'sun',title:'Fusion in the Sun',shot:'main',set:{...B,mode:'fus',rx:3,E:700},focus:['E'],
     predict:{q:'NCERT: four hydrogen nuclei end up as one helium nucleus in the Sun. The energy given out is about…',options:['26.7 MeV','17.6 MeV','200 MeV'],answer:0},
     question:'How does the Sun shine?',action:'Read Q and the energy per kg.',
     expected:'The net result of the Sun’s reactions (NCERT) is 4 ¹H + 2e⁻ → ⁴He + 2ν + 6γ + 26.7 MeV, at a core temperature of about 1.5 × 10⁷ K. The two positrons made along the way meet two electrons and turn into γ-rays; that energy is part of the 26.7 MeV. Per kilogram, D–T fusion gives about 4 times as much as fission of ²³⁵U.',
     conclusion:'Stars run on fusion.',ref:FU}],
  recap:{
    formulas:['{}^{235}\\text{U}+n\\to{}^{144}\\text{Ba}+{}^{89}\\text{Kr}+3n','Q_{\\text{fission}}\\approx200\\ \\text{MeV}','{}^2\\text{H}+{}^3\\text{H}\\to{}^4\\text{He}+n+17.6\\ \\text{MeV}','N_g=k^g','4\\,{}^1\\text{H}+2e^-\\to{}^4\\text{He}+2\\nu+6\\gamma+26.7\\ \\text{MeV}'],
    points:['Fission splits a heavy nucleus; fusion joins light ones.','Both give energy because the products are more tightly bound.','Freed neutrons can cause a chain reaction.','Fusion needs the nuclei to beat their repulsion: very high temperature.','The Sun converts hydrogen into helium.'],
    mistakes:['Not balancing A and Z in a reaction.','Forgetting the incoming neutron when adding masses.','Thinking fusion gives more energy per reaction than fission (it gives more per kilogram).','Using 931.5 with masses in kg.','Saying the Sun burns hydrogen chemically.'],
    exam:['Write a fission equation and estimate its energy.','Calculate Q for a fusion reaction from masses.','Why does fusion need high temperature?','Compare fission and fusion.','Source of the Sun’s energy.']},
  quiz:[
    {tag:'NCERT-type',q:'In ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + x n, x is…',options:['3','2','1','4'],answer:0,why:'$236-141-92=3$.'},
    {tag:'Board-style',q:'Energy released in one fission of ²³⁵U is about…',options:['200 MeV','17.6 MeV','13.6 eV','931 MeV'],answer:0,why:'NCERT figure.'},
    {tag:'JEE-style',q:'In a chain reaction each fission causes 2 more. After 30 generations the number of fissions in that generation is about…',options:['10⁹','60','10³⁰','2³'],answer:0,why:'$2^{30}\\approx1.07\\times10^9$.'},
    {tag:'NEET-style',q:'Fusion needs very high temperature because…',options:['nuclei must overcome their electric repulsion','neutrons must be slowed','electrons must be removed','mass must be destroyed'],answer:0,why:'Coulomb barrier.'},
    {tag:'GUJCET-style',q:'The energy of the Sun comes from…',options:['fusion of hydrogen into helium','fission of uranium','burning of gases','radioactive decay'],answer:0,why:'4 ¹H → ⁴He.'},
    {tag:'Board-style',q:'For a steady nuclear reactor, the multiplication factor k is…',options:['1','2','3','0'],answer:0,why:'Each generation the same.'}]
};

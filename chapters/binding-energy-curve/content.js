// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 13 Nuclei); numbers and pages not checked.
const C13='NCERT Physics XII · Ch 13 Nuclei';
const MB=C13+' · Mass-energy and nuclear binding energy',SZ=C13+' · Size of the nucleus',NE=C13+' · Nuclear energy';
// nucleus table indices: 0 ²H, 3 ⁴He, 10 ¹⁶O, 16 ⁵⁶Fe, 25 ²³⁸U
const B={k:16,split:0,join:0,pull:0};
export default {
  slug:'binding-energy-curve', title:'Mass Defect and the Binding Energy Curve', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:13,chapterTitle:'Nuclei',ref:MB},
  question:'Why does splitting uranium and joining hydrogen both give out energy?',
  steps:[
    {id:'defect',title:'A nucleus weighs less than its parts',shot:'nucleus',set:{...B,k:10},focus:['k'],caption:'Oxygen-16: 8 protons, 8 neutrons',
     predict:{q:'NCERT example: 8 protons and 8 neutrons weigh 16.12744 u, the ¹⁶O nucleus 15.99053 u. The binding energy is about…',options:['127.5 MeV','0.137 MeV','15 GeV'],answer:0},
     question:'Where does the missing mass go?',action:'Read Δm and E_b for ¹⁶O.',
     expected:'Δm = 0.13691 u. With 1 u = 931.5 MeV, E_b = 127.5 MeV, about 7.97 MeV for each nucleon. That much energy left when the nucleus formed, and must be supplied to take it apart.',
     conclusion:'$E_b=\\Delta m\\,c^2$, 1 u = 931.5 MeV',ref:MB+' (NCERT example)'},
    {id:'pull',title:'Pulling a nucleus apart',shot:'nucleus',set:{...B,k:16},auto:'pull',focus:['k'],
     predict:{q:'To separate ⁵⁶Fe completely into protons and neutrons you must supply about…',options:['492 MeV','8.79 MeV','56 MeV'],answer:0},
     question:'How much energy holds a whole nucleus together?',action:'Press “Pull it apart”; try other nuclei.',
     expected:'⁵⁶Fe needs E_b = 56 × 8.79 = 492 MeV. The separated nucleons weigh 0.528 u more than the nucleus.',
     conclusion:'Total $E_b=A\\times(E_b/A)$',ref:MB},
    {id:'size',title:'Size and density',shot:'nucleus',set:{...B,k:25},focus:['k'],
     predict:{q:'NCERT example: an iron nucleus has density about…',options:['2.3 × 10¹⁷ kg/m³','7.9 × 10³ kg/m³','2.3 × 10⁸ kg/m³'],answer:0},
     question:'How big is a nucleus, and how dense?',action:'Move the slider from ²H to ²³⁸U and read R and ρ.',
     expected:'R = 1.2 A^(1/3) fm, so the volume goes as A: uranium is only 6.2 times wider than hydrogen. Every nucleus has the same density, about 2.3 × 10¹⁷ kg/m³, some 10¹⁴ times solid iron.',
     conclusion:'$R=R_0A^{1/3}$, $\\rho$ the same for all nuclei',ref:SZ+' (NCERT example)'},
    {id:'curve',title:'The binding energy curve',shot:'graph',set:{...B,k:16},focus:['k'],
     predict:{q:'Which nuclei hold each nucleon most tightly?',options:['middle ones, near iron','the lightest','the heaviest'],answer:0},
     question:'How does E_b/A change across the table?',action:'Move the slider and follow the orange dot.',
     expected:'It rises steeply for light nuclei, is nearly flat at 8 to 8.8 MeV for A from about 30 to 170, peaks near iron and nickel (⁵⁶Fe 8.79 MeV), and falls slowly to 7.6 MeV for uranium. ⁴He (7.07 MeV) sits well above its neighbours.',
     conclusion:'Peak ≈ 8.8 MeV near A = 56',ref:MB},
    {id:'fission',title:'Splitting a heavy nucleus',shot:'graph',set:{...B,k:25,split:1},focus:['k'],
     predict:{q:'NCERT: a nucleus of A = 240 (7.6 MeV per nucleon) splits into two of A = 120 (8.5 MeV per nucleon). Energy given out ≈…',options:['216 MeV','0.9 MeV','2040 MeV'],answer:0},
     question:'Why does splitting a heavy nucleus give out energy?',action:'Look at the green arrow.',
     expected:'The pieces are more tightly bound: each of the 240 nucleons gains 0.9 MeV, so about 216 MeV comes out. This is nuclear fission.',
     conclusion:'Fission: heavy → middle, moves up the curve',ref:NE},
    {id:'fusion',title:'Joining light nuclei',shot:'graph',set:{...B,k:3,join:1},focus:['k'],
     predict:{q:'Two ²H (1.11 MeV per nucleon) join into ⁴He (7.07 MeV per nucleon). Energy given out ≈…',options:['24 MeV','6 MeV','28 MeV'],answer:0},
     question:'Why does joining light nuclei give out energy?',action:'Look at the blue arrow.',
     expected:'Binding goes from 4 × 1.11 = 4.4 MeV to 4 × 7.07 = 28.3 MeV, so about 23.8 MeV comes out. This is nuclear fusion, which powers the Sun.',
     conclusion:'Fusion: light → heavier, up the steep side',ref:NE},
    {id:'iron',title:'Why iron is the end of the road',shot:'main',set:{...B,k:16,split:1,join:1},focus:['k'],
     predict:{q:'Can splitting or joining iron nuclei give out energy?',options:['neither','both','only splitting'],answer:0},
     question:'Where do both arrows point?',action:'Compare both arrows with the iron dot.',
     expected:'Both processes move nuclei towards the peak at iron. Iron is already at the top, so splitting or joining it would take energy in.',
     conclusion:'Energy comes out only by moving towards A ≈ 56.',ref:NE}],
  recap:{
    formulas:['\\Delta m=Zm_p+(A-Z)m_n-M','E_b=\\Delta m\\,c^2','1\\ \\text{u}=931.5\\ \\text{MeV}/c^2','R=R_0A^{1/3},\\ R_0=1.2\\ \\text{fm}','\\rho\\approx2.3\\times10^{17}\\ \\text{kg/m}^3'],
    points:['A nucleus weighs less than its free nucleons.','E_b/A peaks near iron at about 8.8 MeV.','Nearly flat for A ≈ 30 to 170: nuclear force is short-range and saturates.','Fission and fusion both move towards the peak.','Nuclear density is the same for all nuclei.'],
    mistakes:['Mixing atomic and nuclear masses: use ¹H atoms with atomic masses, or protons with nuclear masses.','Forgetting to multiply E_b/A by A.','Thinking heavier means more tightly bound.','Writing R ∝ A instead of A^(1/3).','Using 931 MeV for 1 kg instead of 1 u.'],
    exam:['Define mass defect and binding energy.','Sketch the E_b/A curve and explain fission and fusion from it.','Show nuclear density is independent of A.','Calculate E_b from given masses.','Why is the curve nearly flat in the middle?']},
  quiz:[
    {tag:'NCERT-type',q:'1 u of mass is equivalent to about…',options:['931.5 MeV','9 × 10¹³ J','1.6 × 10⁻¹⁹ J','13.6 eV'],answer:0,why:'$1\\ \\text{u}\\,c^2=931.5$ MeV.'},
    {tag:'Board-style',q:'The ratio of the radii of ²⁷Al and ¹²⁵Te nuclei is about…',options:['3 : 5','27 : 125','9 : 25','1 : 5'],answer:0,why:'$(27/125)^{1/3}=3/5$.'},
    {tag:'JEE-style',q:'A nucleus has mass defect 0.1 u. Its binding energy is…',options:['93.15 MeV','9.315 MeV','931.5 MeV','0.1 MeV'],answer:0,why:'$0.1\\times931.5$.'},
    {tag:'NEET-style',q:'Nuclear density compared from light to heavy nuclei…',options:['stays the same','increases with A','decreases with A','goes as A³'],answer:0,why:'$\\rho\\propto A/R^3=A/A$.'},
    {tag:'GUJCET-style',q:'The binding energy per nucleon is highest for nuclei near…',options:['A = 56','A = 4','A = 238','A = 2'],answer:0,why:'Peak of the curve.'},
    {tag:'Board-style',q:'Energy is given out in fission because…',options:['the products have higher E_b per nucleon','the products have more mass','neutrons are released','the nucleus is charged'],answer:0,why:'Moving up the curve.'}]
};

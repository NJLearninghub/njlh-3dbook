// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C6='NCERT Physics XII · Ch 6 Electromagnetic Induction';
const D={mode:'magnet',m:5,N:100,b:2.5,R:10,v:30,flip:false,shape:'square',a:10,NL:1,RL:.5,BmT:100,tilt:45,T:.7,change:'B'};
const SQ={...D,mode:'loop',shape:'square',a:10,NL:1,RL:.5,BmT:100,tilt:45,T:.7,change:'B'};
const CO={...D,mode:'loop',shape:'circle',a:10,NL:500,RL:2,BmT:.03,tilt:0,T:.25,change:'turn'};
export default {
  slug:'faradays-law', title:'Faraday’s and Lenz’s Laws: A Magnet and a Coil', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:6,chapterTitle:'Electromagnetic Induction',ref:C6+' · The experiments of Faraday and Henry; Faraday’s law of induction; Lenz’s law'},
  question:'Why does a magnet moving near a coil make a current flow, and which way does that current go?',
  steps:[
    {id:'move',title:'Move the magnet',shot:'magnet',set:{...D},auto:'push',focus:['v'],
     predict:{q:'A magnet is pushed into a coil and then held still inside it. While it is held still, the meter reads…',options:['its largest value','zero','a steady current'],answer:1},
     question:'When does the coil have a current?',action:'Press “Push through” and watch the meter and the graph. Then try “Push in” and wait.',
     expected:'The meter moves only while the magnet moves. The current depends on how fast the flux through the coil changes, not on how big it is. As the magnet comes in the flux grows; as it leaves the flux falls, so the current reverses.',
     conclusion:'$\\varepsilon=-\\dfrac{d(N\\Phi)}{dt}$: no change of flux, no emf.',
     ref:C6+' · The experiments of Faraday and Henry'},
    {id:'speed',title:'Faster',shot:'magnet',set:{...D,v:60},auto:'push',focus:['v','N'],
     predict:{q:'The magnet is pushed through twice as fast. The largest emf becomes…',options:['the same','twice as big','four times as big'],answer:1},
     question:'What does speed change, and what does it not change?',action:'Compare the peak emf with step 1 (30 cm/s). Read the charge that flowed in.',
     expected:'Twice the speed, twice the rate of change of flux, twice the emf (about 101 mV here, against 51 mV at 30 cm/s). But the pulse lasts half as long: the charge that flows while the magnet comes in, q = NΔΦ/R, is the same at any speed. More turns N give more emf too.',
     conclusion:'$\\varepsilon\\propto$ rate of change of flux; $q=N\\Delta\\Phi/R$ does not depend on speed.',
     ref:C6+' · Faraday’s law of induction'},
    {id:'lenz',title:'Which way? Lenz’s law',shot:'magnet',set:{...D},auto:'in',focus:[],
     predict:{q:'The N end of a magnet is pushed towards a coil. The face of the coil nearest the magnet becomes…',options:['an N pole','an S pole','neither'],answer:0},
     question:'Which way does the induced current go?',action:'Watch the orange current cones and the coil’s own purple arrow as the magnet comes in.',
     expected:'The near face becomes an N pole, so it pushes back on the approaching N end. You have to do work to push the magnet in, and that work becomes the electrical energy in the coil. If the current went the other way it would pull the magnet in for free, which would break energy conservation.',
     conclusion:'Lenz’s law: the induced current opposes the change in flux that produces it.',
     ref:C6+' · Lenz’s law and conservation of energy'},
    {id:'out',title:'Pull it away',shot:'magnet',set:{...D},auto:'out',focus:[],
     predict:{q:'Now the magnet is pulled away. The current in the coil…',options:['flows the same way','reverses','stops at once'],answer:1},
     question:'What does the coil do when the magnet leaves?',action:'Watch the current cones. Press “Flip the magnet” and try again.',
     expected:'The flux is now falling, so the current reverses. The near face becomes an S pole and pulls on the leaving N end, again opposing the change. Flipping the magnet reverses everything.',
     conclusion:'Approaching: the coil repels. Leaving: the coil attracts. Either way, it opposes the motion.',
     ref:C6+' · Lenz’s law and conservation of energy'},
    {id:'decay',title:'A field that dies away',shot:'loop',set:{...SQ},auto:'go',focus:['tilt','T'],
     predict:{q:'A 10 cm square loop (R = 0.5 Ω) has B = 0.10 T at 45° to its normal. B falls steadily to zero in 0.70 s. The emf is about…',options:['1.0 mV','1.4 mV','14 mV'],answer:0},
     question:'Does the coil have to move for an emf?',action:'Press “Change it” and read ε and I. Set the angle to 0° and to 90°.',
     expected:'Φ = BA cos 45° = 0.10 × 0.01 × 0.707 = 7.07 × 10⁻⁴ Wb falls to zero in 0.70 s, so ε = 1.01 × 10⁻³ V (NCERT: 1.0 mV) and I = ε/R = 2.0 mA. Nothing moves: a changing B is enough. With B along the plane (90°) there is no flux and no emf.',
     conclusion:'$\\varepsilon=\\dfrac{\\Delta\\Phi}{\\Delta t}$, $\\Phi=BA\\cos\\theta$.',
     ref:C6+' · Faraday’s law of induction (NCERT example)'},
    {id:'turn',title:'Turn the coil',shot:'loop',set:{...CO},auto:'go',focus:['T','NL'],
     predict:{q:'A coil of 500 turns, radius 10 cm, R = 2 Ω, faces a field of 3.0 × 10⁻⁵ T. It is turned through 180° in 0.25 s. The average emf is about…',options:['1.9 mV','3.8 mV','7.5 mV'],answer:1},
     question:'Why does turning a coil in a steady field give an emf?',action:'Press “Change it”. Watch the emf change while it turns.',
     expected:'Turning 180° changes NΦ from +NBA to −NBA, a change of 2NBA = 2 × 500 × 3.0 × 10⁻⁵ × 0.0314 = 9.4 × 10⁻⁴ Wb. Over 0.25 s the average ε = 3.8 mV and I = 1.9 mA. The emf is largest when the coil’s plane lies along B.',
     conclusion:'Average $\\varepsilon=\\dfrac{2NBA}{\\Delta t}$ for a half turn. This is the idea of the AC generator.',
     ref:C6+' · Faraday’s law of induction (NCERT exercise)'}],
  recap:{
    formulas:['\\Phi=BA\\cos\\theta','\\varepsilon=-\\dfrac{d(N\\Phi)}{dt}','I=\\varepsilon/R','q=N\\Delta\\Phi/R'],
    points:['An emf appears whenever the flux through a coil changes, by moving a magnet, changing B, or turning the coil.','A faster change gives a bigger emf.','The charge that flows depends only on the total change of flux.','Lenz’s law: the induced current opposes the change.','Lenz’s law is energy conservation: you do work against the induced current’s force.'],
    mistakes:['Thinking a large flux gives an emf even when it is not changing.','Forgetting N in the flux linkage.','Using sin θ instead of cos θ, with θ measured from the normal.','Getting the Lenz direction backwards (the coil opposes, never helps).','Using the final flux instead of the change in flux.'],
    exam:['Average emf from ΔΦ/Δt.','Charge through the circuit from NΔΦ/R.','Direction from Lenz’s law (magnet approaching or leaving).','Coil turned through 90° or 180°.','Energy and Lenz’s law (reasoning).']},
  quiz:[
    {tag:'NCERT-type',q:'The flux through a coil of 200 turns changes from 0.03 Wb to 0.01 Wb in 0.1 s. The emf is…',options:['0.04 V','40 V','4 V','0.2 V'],answer:1,why:'$N\\Delta\\Phi/\\Delta t=200\\times0.02/0.1$.'},
    {tag:'Board-style',q:'The S end of a magnet is moved towards a coil. The near face of the coil becomes…',options:['N','S','neither','N then S'],answer:1,why:'It opposes the approach: S faces S.'},
    {tag:'JEE-style',q:'A magnet is dropped through a long vertical copper tube. Compared with free fall it…',options:['falls faster','falls slower','falls at the same rate','stops'],answer:1,why:'Induced currents oppose its motion (Lenz).'},
    {tag:'NEET-style',q:'A coil of resistance 10 Ω has its flux linkage changed by 5 × 10⁻³ Wb. The charge that flows is…',options:['5 × 10⁻² C','5 × 10⁻⁴ C','2 × 10⁻³ C','5 × 10⁻³ C'],answer:1,why:'$q=\\Delta(N\\Phi)/R$.'},
    {tag:'GUJCET-style',q:'Lenz’s law is a consequence of conservation of…',options:['charge','momentum','energy','mass'],answer:2,why:'Work against the induced force becomes electrical energy.'},
    {tag:'Board-style',q:'A loop lies with its plane along a uniform field that is switched off. The emf is…',options:['largest','zero','BA/t','negative'],answer:1,why:'No flux passes through it, so none changes.'}]
};

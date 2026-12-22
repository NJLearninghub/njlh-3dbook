// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C6='NCERT Physics XII · Ch 6 Electromagnetic Induction';
const D={part:'self',n:10,r:2,l:50,I0:2,I1:4,dt:.1,n2:15,N1:1,A1:2,r1:1,r2:20,who:'outer'};
export default {
  slug:'inductance', title:'Self and Mutual Inductance: Coils That Push Back', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:6,chapterTitle:'Electromagnetic Induction',ref:C6+' · Inductance: mutual inductance, self-inductance'},
  question:'Why does a coil resist any change in its own current, and how does one coil make an emf in another?',
  steps:[
    {id:'self',title:'Self-inductance of a solenoid',shot:'self',set:{...D},focus:['n','r','l'],
     predict:{q:'A long solenoid is rewound with twice as many turns per metre (same size). Its self-inductance becomes…',options:['twice as big','four times as big','the same'],answer:1},
     question:'What decides a coil’s self-inductance?',action:'Change n, r and l and read L.',
     expected:'L = μ0 n² π r² l. Doubling n doubles the field B = μ0 n I and doubles the number of turns that field links: four times the flux linkage, four times L. Here 10 turns/cm, r = 2 cm, l = 50 cm give L = 7.9 × 10⁻⁴ H.',
     conclusion:'$L=\\mu_0 n^2 A l$, depends only on the coil’s shape and size (and the core).',ref:C6+' · Self-inductance'},
    {id:'back',title:'The back emf',shot:'self',set:{...D,I0:4,I1:0,dt:.1},auto:'ramp',focus:['dt'],
     predict:{q:'The current in a coil is switched off quickly. The self-induced emf…',options:['helps it fall faster','tries to keep the current flowing','is zero'],answer:1},
     question:'Which way does the self-induced emf act?',action:'Press “Change the current” and read ε. Try a slower change (bigger Δt).',
     expected:'ε = −L dI/dt. The current falls, so ε is positive: it pushes the current along, trying to keep it going (Lenz). A faster change gives a bigger emf. That is why switching off a big coil can give a spark. NCERT: 5.0 A to 0 in 0.1 s with 200 V means L = 200 × 0.1/5 = 4 H.',
     conclusion:'$\\varepsilon=-L\\dfrac{dI}{dt}$ opposes the change of current: inductance is “electrical inertia”.',ref:C6+' · Self-inductance (NCERT exercise)'},
    {id:'mutual',title:'One coil, then another',shot:'mutual',set:{...D,part:'mutual'},auto:'ramp',focus:['n2','A1'],
     predict:{q:'A solenoid with 15 turns/cm has a 2.0 cm² loop inside it. Its current rises steadily from 2.0 A to 4.0 A in 0.1 s. The emf in the loop is about…',options:['7.5 × 10⁻⁶ V','7.5 × 10⁻⁴ V','3.8 × 10⁻⁶ V'],answer:0},
     question:'How does a changing current in one coil make an emf in another?',action:'Press “Change the current”. Watch the induced current in the inner loop.',
     expected:'The solenoid’s field B = μ0 n2 I passes through the loop, so M = μ0 n2 N1 A1 = 3.77 × 10⁻⁷ H and ε = M dI/dt = 3.77 × 10⁻⁷ × 20 = 7.5 × 10⁻⁶ V. The induced current in the loop goes the opposite way to the solenoid’s, opposing the rise.',
     conclusion:'$\\varepsilon_2=-M\\dfrac{dI_1}{dt}$, $M=\\mu_0 n_2 N_1 A_1$.',ref:C6+' · Mutual inductance (NCERT exercise)'},
    {id:'recip',title:'Both ways the same',shot:'mutual',set:{...D,part:'mutual',N1:200,A1:3,who:'inner'},auto:'ramp',focus:['N1'],
     predict:{q:'Swap the coils: now the inner coil carries the changing current. The emf in the outer solenoid is…',options:['the same M dI/dt','bigger','smaller'],answer:0},
     question:'Does it matter which coil carries the current?',action:'Press “Swap the coils” and change the current again. Compare M.',
     expected:'M12 = M21. This is true for any two coils, whatever their shapes (reciprocity), not just for this pair. Here one way is easy to work out: the long outer solenoid’s uniform field threads every turn of the inner coil, so M = μ0 n2 N1 A1. The other way, the short inner coil’s field spreads out and is hard to follow, yet its flux through the outer turns comes to the same M. So the same rate of change gives the same emf either way.',
     conclusion:'$M_{12}=M_{21}=M$.',ref:C6+' · Mutual inductance'},
    {id:'loops',title:'Two loops in one plane',shot:'loops',set:{...D,part:'loops'},focus:['r1','r2'],
     predict:{q:'A small loop (radius r1) sits at the centre of a big loop (radius r2 ≫ r1). Their mutual inductance is about…',options:['μ0πr1²/2r2','μ0πr2²/2r1','μ0r1/2'],answer:0},
     question:'How good is the simple formula?',action:'Make r1 bigger and watch the error grow.',
     expected:'The big loop’s field at its centre is μ0I/2r2, nearly uniform over a small loop, so the flux is μ0Iπr1²/2r2. The exact value (from elliptic integrals) is within 0.1% when r1 = r2/20, but 10% off when r1 = r2/2.',
     conclusion:'$M\\approx\\dfrac{\\mu_0\\pi r_1^2}{2r_2}$ for $r_1\\ll r_2$.',ref:C6+' · Mutual inductance (NCERT example)'},
    {id:'energy',title:'Energy in a coil',shot:'self',set:{...D,I0:0,I1:4,dt:.1},auto:'ramp',focus:['I1'],
     predict:{q:'The current in a coil is doubled. The energy stored becomes…',options:['twice as much','four times as much','the same'],answer:1},
     question:'Where is the energy of a coil stored?',action:'Change the current and compare ½LI² with the field-energy readout.',
     expected:'Building up the current means working against the back emf: W = ∫LI dI = ½LI². For a solenoid this equals (B²/2μ0) × its volume, so the energy sits in the magnetic field, B²/2μ0 per cubic metre.',
     conclusion:'$U=\\tfrac12LI^2$, energy density $u_B=\\dfrac{B^2}{2\\mu_0}$.',ref:C6+' · Self-inductance'}],
  recap:{
    formulas:['\\varepsilon=-L\\dfrac{dI}{dt}','L=\\mu_0n^2Al','\\varepsilon_2=-M\\dfrac{dI_1}{dt}','M=\\mu_0n_1n_2\\pi r_1^2l','U=\\tfrac12LI^2'],
    points:['L and M depend on shape, size, turns and the core, not on the current.','A self-induced emf always opposes a change in current.','M is the same whichever coil carries the current.','The energy of a coil is stored in its magnetic field.','Fast changes of current give large emfs (sparks at switches).'],
    mistakes:['Using n (per metre) and N (total) interchangeably.','Thinking L depends on the current.','Forgetting the square in n² for L.','Getting the sign of the back emf wrong when the current falls.','Using r2 instead of the inner radius r1 in M for coaxial solenoids.'],
    exam:['L from emf and rate of change of current.','Mutual inductance of coaxial solenoids.','Flux linkage = MI.','Energy ½LI².','Concentric loops (r1 ≪ r2).']},
  quiz:[
    {tag:'NCERT-type',q:'The current in a circuit falls from 5.0 A to 0 in 0.1 s, giving an average emf of 200 V. L is…',options:['0.4 H','4 H','40 H','100 H'],answer:1,why:'$L=\\varepsilon\\Delta t/\\Delta I$.'},
    {tag:'Board-style',q:'Two coils have M = 1.5 H. The current in one goes from 0 to 20 A in 0.5 s. The change in flux linkage with the other is…',options:['15 Wb','30 Wb','60 Wb','0.75 Wb'],answer:1,why:'$\\Delta(N\\Phi)=M\\Delta I$.'},
    {tag:'JEE-style',q:'A solenoid has L = 0.2 H. The energy stored at 3 A is…',options:['0.3 J','0.6 J','0.9 J','1.8 J'],answer:2,why:'$\\tfrac12\\times0.2\\times9$.'},
    {tag:'NEET-style',q:'The SI unit of inductance, the henry, equals…',options:['V s A⁻¹','V A s⁻¹','Wb A','T m²'],answer:0,why:'$L=\\varepsilon/(dI/dt)$.'},
    {tag:'GUJCET-style',q:'If the number of turns of a solenoid is doubled (same length and area), L becomes…',options:['2L','4L','L/2','L'],answer:1,why:'$L\\propto N^2$.'},
    {tag:'Board-style',q:'A coil is wound on an iron core instead of air. Its self-inductance…',options:['falls','rises a lot','stays the same','becomes zero'],answer:1,why:'$L=\\mu_r\\mu_0n^2Al$.'}]
};

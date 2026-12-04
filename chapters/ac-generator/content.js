// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C6='NCERT Physics XII · Ch 6 Electromagnetic Induction';
const D={N:100,A:.1,f:.5,B:10,R:10,view:'coil'};
const EX={N:20,A:+(Math.PI*.08**2).toFixed(4),f:+(50/(2*Math.PI)).toFixed(3),B:30,R:10,view:'coil'};
export default {
  slug:'ac-generator', title:'AC Generator: A Coil Turning in a Magnetic Field', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:6,chapterTitle:'Electromagnetic Induction',ref:C6+' · AC generator'},
  question:'How does a coil turning in a magnetic field make an alternating emf?',
  steps:[
    {id:'flux',title:'Flux through a turning coil',shot:'coil',set:{...D},auto:'go',focus:['A','B'],
     predict:{q:'The coil turns steadily in the field. The flux through it is largest when…',options:['the coil faces the field (its normal along B)','the coil’s plane is along the field','the flux never changes'],answer:0},
     question:'How does the flux change as the coil turns?',action:'Watch the blue curve, NΦ, on the graph as the coil turns.',
     expected:'With θ = ωt the angle between the coil’s normal and B, the flux linkage is NΦ = NBA cos ωt. It is largest when the coil faces the field (θ = 0°, 180°) and zero when its plane lies along the field (θ = 90°, 270°).',
     conclusion:'$N\\Phi_B=NBA\\cos\\omega t$',ref:C6+' · AC generator'},
    {id:'emf',title:'The emf',shot:'coil',set:{...D},auto:'go',focus:['N','f'],
     predict:{q:'Kamla pedals a generator: 100 turns of area 0.10 m², 0.5 rev/s, in a 0.01 T field. The peak emf is about…',options:['0.314 V','0.05 V','3.14 V'],answer:0},
     question:'When is the emf largest?',action:'Watch the orange curve, ε, and the meter.',
     expected:'ε = −d(NΦ)/dt = NBAω sin ωt. It peaks when the flux is zero but changing fastest (coil’s plane along B) and is zero when the flux is largest. Kamla: ε0 = 100 × 0.01 × 0.10 × (2π × 0.5) = 0.314 V.',
     conclusion:'$\\varepsilon=NBA\\omega\\sin\\omega t,\\ \\varepsilon_0=NBA\\omega$',ref:C6+' · AC generator (NCERT example)'},
    {id:'speed',title:'Turn it faster',shot:'coil',set:{...D,f:1},auto:'go',focus:['f'],
     predict:{q:'Kamla pedals twice as fast. The emf…',options:['peaks twice as high, twice as often','peaks twice as high, as often as before','peaks as high, twice as often'],answer:0},
     question:'What does the speed change?',action:'Change f and compare the peaks and how often they come.',
     expected:'ω appears twice: in the peak NBAω and in sin ωt. Turning twice as fast doubles both the peak emf and its frequency. Power stations in India turn their generators so the mains emf repeats 50 times a second.',
     conclusion:'Faster turning: bigger and more frequent peaks.',ref:C6+' · AC generator'},
    {id:'rings',title:'Slip rings and brushes',shot:'rings',set:{...D},auto:'go',focus:['R'],
     predict:{q:'The coil’s ends are joined to two slip rings that touch fixed brushes. The current in the outside circuit…',options:['reverses every half turn','always flows one way','flows only for half the turn'],answer:0},
     question:'Why is the current alternating?',action:'Watch the meter and the orange cones on the coil.',
     expected:'Each slip ring stays joined to the same end of the coil. Every half turn the side of the coil that was moving up starts moving down, so the emf, and the current through the brushes, reverses. That is alternating current, i = (ε0/R) sin ωt.',
     conclusion:'The output is $i=I_0\\sin\\omega t$ with $I_0=\\varepsilon_0/R$.',ref:C6+' · AC generator'},
    {id:'power',title:'Peak, average and power',shot:'coil',set:{...EX},auto:'go',focus:['R'],
     predict:{q:'A circular coil (r = 8.0 cm, 20 turns) turns at 50 rad/s in 3.0 × 10⁻² T. The average emf over one full turn is…',options:['zero','0.603 V','0.38 V'],answer:0},
     question:'What are the peak emf, peak current and average power?',action:'Read ε0, I0 and the average power. Try another R.',
     expected:'ε0 = NBAω = 20 × 0.03 × π(0.08)² × 50 = 0.603 V. Over a full turn the emf is positive for half and negative for half, so its average is zero. With 10 Ω, I0 = 0.0603 A and the average power ε0²/2R = 0.018 W (0.0182 W unrounded).',
     conclusion:'Average emf over a cycle is zero, but the average power $\\varepsilon_0^2/2R$ is not.',ref:C6+' · AC generator (NCERT exercise)'}],
  recap:{
    formulas:['N\\Phi_B=NBA\\cos\\omega t','\\varepsilon=NBA\\omega\\sin\\omega t','\\varepsilon_0=NBA\\omega','\\omega=2\\pi f','i=\\dfrac{\\varepsilon_0}{R}\\sin\\omega t'],
    points:['The coil turns, so the flux through it changes all the time.','ε is largest when the flux is zero and smallest when the flux is largest.','The emf reverses every half turn: alternating.','Slip rings keep each end of the coil joined to the same brush.','Faster turning raises both the peak and the frequency.'],
    mistakes:['Using f in place of ω = 2πf.','Thinking ε is largest when the flux is largest.','Taking θ as the angle between B and the coil’s plane instead of its normal.','Saying the average power is zero because the average emf is zero.','Forgetting N in ε0 = NBAω.'],
    exam:['Peak emf from N, B, A and ω.','Instantaneous emf at a given angle.','Peak current and average power with a resistance.','Why the average emf over a cycle is zero.','Labelled diagram of an AC generator.']},
  quiz:[
    {tag:'NCERT-type',q:'A coil of 50 turns, area 0.02 m², turns at 100 rad/s in 0.5 T. The peak emf is…',options:['5 V','50 V','100 V','0.5 V'],answer:1,why:'$NBA\\omega=50\\times0.5\\times0.02\\times100$.'},
    {tag:'Board-style',q:'In an AC generator the emf is zero when the coil’s plane is…',options:['along B','perpendicular to B','at 45° to B','never zero'],answer:1,why:'The coil faces B: largest flux, not changing for a moment.'},
    {tag:'JEE-style',q:'ε = ε0 sin ωt. At ωt = 30° the emf is…',options:['ε0','ε0/2','√3ε0/2','0'],answer:1,why:'$\\sin30^\\circ=\\tfrac12$.'},
    {tag:'NEET-style',q:'If both the speed of turning and the number of turns are doubled, the peak emf becomes…',options:['2 times','4 times','the same','half'],answer:1,why:'$\\varepsilon_0\\propto N\\omega$.'},
    {tag:'GUJCET-style',q:'The parts that let the coil turn while staying joined to the outside circuit are…',options:['brushes and slip rings','armature only','field magnets','a commutator only'],answer:0,why:'Slip rings turn with the coil; brushes press on them.'},
    {tag:'Board-style',q:'The average emf over one full turn of the coil is…',options:['ε0','2ε0/π','zero','ε0/√2'],answer:2,why:'Equal positive and negative halves.'}]
};

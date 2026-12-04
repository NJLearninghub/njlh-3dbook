// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
// The energy section of this chapter (power balance, a rod slowing down) is dropped from the rationalised text; where the lab shows it, it says so.
const C6='NCERT Physics XII · Ch 6 Electromagnetic Induction';
const D={part:'rails',B:.5,l:20,v:2,R:2,mg:20,charges:false,Bl:.3,Lw:8,Ww:2,vl:1,side:'long',Br:1,Lr:1,w:100*Math.PI};
export default {
  slug:'motional-emf', title:'Motional EMF: A Rod on Rails, a Loop Leaving a Field, a Spinning Rod', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:6,chapterTitle:'Electromagnetic Induction',ref:C6+' · Motional electromotive force'},
  question:'Where does the emf come from when a conductor simply moves through a steady magnetic field?',
  steps:[
    {id:'slide',title:'A rod on rails',shot:'rails',set:{...D},focus:['v','B','l'],
     predict:{q:'A 20 cm rod slides at 2 m/s on rails across a 0.5 T field. The emf is…',options:['0.2 V','2 V','20 V'],answer:0},
     question:'How does the emf depend on B, l and v?',action:'Change v, B and l and read ε.',
     expected:'ε = Blv = 0.5 × 0.20 × 2 = 0.2 V. Double any one of them and the emf doubles. It is also −dΦ/dt: the circuit’s area grows by l v every second, so its flux grows by B l v.',
     conclusion:'$\\varepsilon=Blv$.',ref:C6+' · Motional electromotive force'},
    {id:'charges',title:'Why: the force on the charges',shot:'rails',set:{...D,charges:true},focus:['v'],
     predict:{q:'The rod moves through B. Each free charge q in it feels a magnetic force of size…',options:['qB','qvB','qvBl'],answer:1},
     question:'What pushes the charges round the circuit?',action:'Watch the charges in the rod and the force on them.',
     expected:'The charges move with the rod, so each feels F = qvB along the rod. Over the length l this force does work qvBl on each charge: the work per unit charge is vBl, which is exactly the emf.',
     conclusion:'Motional emf is the Lorentz force $q\\vec v\\times\\vec B$ doing work on the charges: $\\varepsilon=vBl$.',ref:C6+' · Motional electromotive force'},
    {id:'lenz',title:'The field pushes back',shot:'rails',set:{...D},focus:['R'],
     predict:{q:'Current flows through the moving rod in the field. The force on the rod is…',options:['along its motion','against its motion','zero'],answer:1},
     question:'What happens if you stop pushing?',action:'Read F. Press “Let go” and watch the speed.',
     expected:'The current in the rod feels F = BIl = 0.5 × 0.1 × 0.20 = 0.01 N backwards, so you must keep pushing to keep v steady (Lenz’s law). Let go and the rod slows down, its kinetic energy turning into heat in R. (The power balance Fv = I²R and the slowing curve come from the energy section, which is not in the rationalised NCERT.)',
     conclusion:'$F=BIl=\\dfrac{B^2l^2v}{R}$ opposes the motion.',ref:C6+' · Motional electromotive force; Lenz’s law'},
    {id:'leave',title:'A loop leaving a field',shot:'leave',set:{...D,part:'leave',side:'long'},auto:'go',focus:[],
     predict:{q:'An 8 cm × 2 cm loop moves out of a 0.3 T field at 1 cm/s, moving at right angles to its long side. The emf across the cut is…',options:['6 × 10⁻⁵ V','2.4 × 10⁻⁴ V','2.4 × 10⁻² V'],answer:1},
     question:'When is there an emf, and for how long?',action:'Press “Move it out” and watch the meter and the clock.',
     expected:'Only the long side still inside the field cuts field lines, so the emf is B × 8 cm × v = 2.4 × 10⁻⁴ V. It lasts while the loop is crossing the edge, 2 cm at 1 cm/s = 2 s. Before and after, the flux does not change and there is no emf.',
     conclusion:'$\\varepsilon=Bwv$ for a time $L/v$.',ref:C6+' · Motional electromotive force (NCERT exercise)'},
    {id:'leave2',title:'The other way round',shot:'leave',set:{...D,part:'leave',side:'short'},auto:'go',focus:[],
     predict:{q:'Same loop, now moving at right angles to its short side. Compared with before, the emf and its duration are…',options:['smaller, longer','bigger, shorter','the same'],answer:0},
     question:'Does the total change in flux depend on the direction?',action:'Press “Move it out” again.',
     expected:'Now the short side cuts lines: ε = 0.3 × 0.02 × 0.01 = 6 × 10⁻⁵ V, lasting 8 cm ÷ 1 cm/s = 8 s. The emf is four times smaller but lasts four times longer: ε × t = 4.8 × 10⁻⁴ Wb either way, which is the flux BA the loop started with.',
     conclusion:'ε × time = total change of flux, whichever way the loop leaves.',ref:C6+' · Motional electromotive force (NCERT exercise)'},
    {id:'rotor',title:'A spinning rod',shot:'rotor',set:{...D,part:'rotor'},focus:['w','Br'],
     predict:{q:'A 1 m rod spins at 50 rev/s about one end in a 1 T field along the axis. The emf between the centre and the end is about…',options:['50 V','157 V','314 V'],answer:1},
     question:'Different parts of the rod move at different speeds. What is the emf?',action:'Watch the speed arrows along the rod. Change ω.',
     expected:'A piece at radius r moves at ωr, so the speed grows from 0 at the centre to ωL at the end; the average is ωL/2. ε = B L (ωL/2) = ½BωL² = ½ × 1 × 314 × 1² = 157 V. (The picture is slowed down a lot.)',
     conclusion:'$\\varepsilon=\\tfrac12B\\omega L^2$.',ref:C6+' · Motional electromotive force (NCERT example)'}],
  recap:{
    formulas:['\\varepsilon=Blv','I=\\varepsilon/R','F=BIl=\\dfrac{B^2l^2v}{R}','\\varepsilon=\\tfrac12B\\omega L^2'],
    points:['A conductor moving across B has an emf Blv across it.','It is the magnetic force qvB doing work on its free charges.','It agrees with ε = −dΦ/dt for the circuit.','The current feels a force that opposes the motion (Lenz).','A loop wholly inside a uniform field has no emf as it moves.','Power balance and a rod slowing down are from the energy section, not in the rationalised NCERT.'],
    mistakes:['Using the rod’s full length when only part is in the field.','Forgetting that only the component of v across B counts.','Expecting an emf for a loop moving inside a uniform field.','Using BωL² without the ½ for a spinning rod.','Getting the direction of the opposing force wrong.'],
    exam:['ε = Blv with numbers.','Loop entering or leaving a field: emf and how long it lasts.','Spinning rod or wheel: ½BωL².','Direction of the induced current (Fleming’s right hand / Lenz).','Force needed to keep a rod moving (JEE).']},
  quiz:[
    {tag:'NCERT-type',q:'A 10 m wire running east–west falls at 5.0 m/s across a horizontal field of 0.30 × 10⁻⁴ T. The emf is…',options:['1.5 × 10⁻⁴ V','1.5 × 10⁻³ V','1.5 V','15 V'],answer:1,why:'$Blv=0.3\\times10^{-4}\\times10\\times5$.'},
    {tag:'Board-style',q:'A 1.0 m rod spins at 400 rad/s about one end in a 0.5 T field along the axis. The emf is…',options:['50 V','100 V','200 V','400 V'],answer:1,why:'$\\tfrac12\\times0.5\\times400\\times1$.'},
    {tag:'JEE-style',q:'A rod on rails (B, l, R) is pushed at constant speed v. The force needed is…',options:['Blv','B²l²v/R','Bl/R','zero'],answer:1,why:'It balances $BIl$ with $I=Blv/R$.'},
    {tag:'NEET-style',q:'A square loop moves at constant velocity entirely inside a uniform field. The emf is…',options:['Blv','2Blv','zero','B l²'],answer:2,why:'The flux does not change.'},
    {tag:'GUJCET-style',q:'The emf in a moving rod comes from the force on its charges, which is…',options:['qE','qvB','mg','BIl'],answer:1,why:'Lorentz force on the moving charges.'},
    {tag:'Board-style',q:'Doubling the speed of a rod on rails (same circuit) makes the current…',options:['the same','double','four times','half'],answer:1,why:'$I=Blv/R$.'}]
};

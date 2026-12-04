// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C7='NCERT Physics XII · Ch 7 Alternating Current';
const D={el:'R',Vrms:220,f:50,R:484,L:25,C:15,P:100};
export default {
  slug:'ac-phasors', title:'AC Through R, L and C: Phasors and RMS', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:7,chapterTitle:'Alternating Current',ref:C7+' · AC voltage applied to a resistor, inductor, capacitor; phasors'},
  question:'How does the current follow an alternating voltage through a resistor, an inductor and a capacitor?',
  steps:[
    {id:'rms',title:'Peak and rms',shot:'main',set:{...D},auto:'go',focus:['Vrms'],
     predict:{q:'Indian mains is 220 V rms. The voltage actually swings up to about…',options:['220 V','311 V','440 V'],answer:1},
     question:'What does “220 V” mean for a voltage that keeps changing?',action:'Watch the voltage curve and read Vm and Irms.',
     expected:'The rms value is the steady voltage that would heat a resistor equally. For a sine wave Vm = √2 Vrms = 311 V. A 100 W, 220 V bulb has R = V²/P = 484 Ω, so Irms = 220/484 = 0.454 A and the peak current is 0.643 A.',
     conclusion:'$V_m=\\sqrt2\\,V_{rms},\\ I_m=\\sqrt2\\,I_{rms}$',ref:C7+' · AC voltage applied to a resistor (NCERT example)'},
    {id:'phasor',title:'Phasors',shot:'main',set:{...D},auto:'go',focus:['f'],
     predict:{q:'For a resistor, the current is largest when…',options:['the voltage is largest','the voltage is zero','a quarter cycle later'],answer:0},
     question:'How can a rotating arrow stand for an alternating voltage?',action:'Watch the arrows turn and their shadows on the vertical axis trace the waves.',
     expected:'A phasor is an arrow of length Vm turning at ω. Its projection on the vertical axis is Vm sin ωt, the voltage now. For a resistor, the current phasor points the same way: v and i rise and fall together.',
     conclusion:'Resistor: $i=\\dfrac{V_m}{R}\\sin\\omega t$, in phase with $v$.',ref:C7+' · Representation of AC current and voltage by rotating vectors: phasors'},
    {id:'ind',title:'An inductor',shot:'main',set:{...D,el:'L'},auto:'go',focus:['L'],
     predict:{q:'A 25.0 mH inductor is joined to 220 V, 50 Hz. The rms current is about…',options:['28 A','8.8 A','0.28 A'],answer:0},
     question:'How does an inductor hold back the current?',action:'Watch where the current arrow points compared with the voltage arrow.',
     expected:'XL = ωL = 2π × 50 × 0.025 = 7.85 Ω, so Irms = 220/7.85 = 28 A. The back emf makes the current lag: it peaks a quarter cycle (90°) after the voltage.',
     conclusion:'$X_L=\\omega L$; current lags voltage by $\\pi/2$.',ref:C7+' · AC voltage applied to an inductor (NCERT example)'},
    {id:'freq',title:'Higher frequency',shot:'main',set:{...D,el:'L',f:100},auto:'go',focus:['f'],
     predict:{q:'The frequency is doubled. The current through the inductor…',options:['halves','doubles','stays the same'],answer:0},
     question:'Why does the frequency matter?',action:'Change f and compare Irms. Then switch to the capacitor and do the same.',
     expected:'XL = ωL grows with frequency, so the current halves. A capacitor does the opposite: XC = 1/ωC falls, and the current doubles. A resistor does not care about frequency.',
     conclusion:'$X_L\\propto f,\\quad X_C\\propto 1/f$',ref:C7+' · AC voltage applied to an inductor, a capacitor'},
    {id:'cap',title:'A capacitor',shot:'main',set:{...D,el:'C'},auto:'go',focus:['C'],
     predict:{q:'For a capacitor on AC, the current…',options:['leads the voltage by 90°','lags the voltage by 90°','is in phase'],answer:0},
     question:'How can current flow “through” a capacitor?',action:'Watch the two arrows and read XC and the currents.',
     expected:'Charge flows on and off the plates each half cycle, so current flows in the wires. i = C dv/dt is largest when v is changing fastest, so the current peaks a quarter cycle before the voltage. For 15.0 μF at 50 Hz, XC = 212 Ω, Irms = 1.04 A and the peak current is 1.47 A.',
     conclusion:'$X_C=\\dfrac{1}{\\omega C}$; current leads voltage by $\\pi/2$.',ref:C7+' · AC voltage applied to a capacitor (NCERT example)'},
    {id:'power',title:'Power over a cycle',shot:'main',set:{...D,el:'L'},auto:'go',focus:['f'],
     predict:{q:'Over a whole cycle, the average power taken by a pure inductor is…',options:['zero','Vrms Irms','Vm Im'],answer:0},
     question:'Where does the energy go in an inductor or capacitor?',action:'Watch the power curve p = vi on the graph. Switch back to the resistor to compare.',
     expected:'For L and C, p = vi is positive for a quarter cycle (energy goes in) and negative for the next (it comes back), so the average is zero. For a resistor p is never negative, and the average is Vrms Irms.',
     conclusion:'$\\bar P=V_{rms}I_{rms}\\cos\\phi$: $\\cos\\phi=1$ for R, 0 for pure L or C.',ref:C7+' · Power in AC circuit: the power factor'}],
  recap:{
    formulas:['V_m=\\sqrt2V_{rms}','X_L=\\omega L','X_C=\\dfrac{1}{\\omega C}','I_{rms}=\\dfrac{V_{rms}}{X}','\\bar P=V_{rms}I_{rms}\\cos\\phi'],
    points:['AC meters read rms values.','In a resistor, v and i are in phase.','In an inductor, i lags v by 90°.','In a capacitor, i leads v by 90°.','Pure L and C take no average power.'],
    mistakes:['Using f in place of ω = 2πf.','Putting L in mH or C in μF without converting.','Mixing up which one leads: remember “CIVIL” (C: I before V; L: V before I).','Adding rms and peak values together.','Thinking a capacitor blocks AC.'],
    exam:['Peak from rms and back.','XL and XC at a given frequency.','Phase between v and i for each element.','Average power and power factor.','Phasor diagram for each element.']},
  quiz:[
    {tag:'NCERT-type',q:'The peak of a 230 V rms supply is about…',options:['230 V','325 V','460 V','163 V'],answer:1,why:'$230\\sqrt2$.'},
    {tag:'Board-style',q:'An inductor of 0.1 H at 50 Hz has reactance…',options:['5 Ω','31.4 Ω','314 Ω','3.14 Ω'],answer:1,why:'$2\\pi\\times50\\times0.1$.'},
    {tag:'JEE-style',q:'The frequency of the supply to a capacitor is tripled. The current becomes…',options:['3 times','1/3','9 times','the same'],answer:0,why:'$X_C\\propto1/f$.'},
    {tag:'NEET-style',q:'In a pure inductor the current…',options:['leads v by 90°','lags v by 90°','is in phase','lags by 180°'],answer:1,why:'Back emf delays the current.'},
    {tag:'GUJCET-style',q:'The average power in a purely capacitive AC circuit is…',options:['zero','Vrms Irms','Vm Im/2','infinite'],answer:0,why:'$\\cos90^\\circ=0$.'},
    {tag:'Board-style',q:'A capacitor in a DC circuit, once charged, lets through…',options:['a large current','no current','an alternating current','half the current'],answer:1,why:'$X_C\\to\\infty$ as $f\\to0$.'}]
};

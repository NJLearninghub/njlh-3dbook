// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C7='NCERT Physics XII · Ch 7 Alternating Current';
const D={R:200,L:0,C:15,Vrms:220,f:50};
const E8={R:3,L:25.48,C:796,Vrms:+(283/Math.SQRT2).toFixed(2),f:50};
export default {
  slug:'series-lcr', title:'Series LCR Circuit: Phasors, Impedance and Resonance', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:7,chapterTitle:'Alternating Current',ref:C7+' · AC voltage applied to a series LCR circuit'},
  question:'How do a resistor, an inductor and a capacitor in series share an alternating voltage, and what happens at resonance?',
  steps:[
    {id:'rc',title:'Voltages add as arrows',shot:'main',set:{...D},focus:['R','C'],
     predict:{q:'200 Ω and 15.0 μF in series on 220 V, 50 Hz. The voltage across the resistor is 151 V. Across the capacitor it is about…',options:['160 V','69 V','220 V'],answer:0},
     question:'Why don’t VR and VC add up to 220 V?',action:'Look at the phasor diagram: VR along the current, VC at right angles.',
     expected:'XC = 212 Ω, Z = √(200² + 212²) = 292 Ω, I = 0.755 A, VR = 151 V, VC = 160 V (NCERT prints 160.3 V from the rounded current). 151 + 160 is more than 220, but they peak at different moments: as arrows at 90°, √(151² + 160²) = 220 V.',
     conclusion:'$V=\\sqrt{V_R^2+(V_L-V_C)^2}$',ref:C7+' · Series LCR: phasor-diagram solution (NCERT example)'},
    {id:'lcr',title:'Impedance and phase',shot:'main',set:{...E8},auto:'go',focus:['L','C'],
     predict:{q:'R = 3 Ω, XL = 8 Ω, XC = 4 Ω. The impedance Z is…',options:['5 Ω','15 Ω','7 Ω'],answer:0},
     question:'How big is the current, and how far out of step?',action:'Read Z and φ, and watch the current curve on the graph lag the voltage.',
     expected:'Z = √(3² + (8 − 4)²) = 5 Ω. tan φ = (XC − XL)/R = −4/3, so φ = −53.1°: the current lags. (With the exact XL = 8.005 Ω and XC = 3.999 Ω the lab shows −53.2°.) The power is Irms²R = 4800 W and the power factor cos φ = 0.6.',
     conclusion:'$Z=\\sqrt{R^2+(X_C-X_L)^2},\\ \\tan\\phi=\\dfrac{X_C-X_L}{R}$',ref:C7+' · Series LCR: analytical solution (NCERT example)'},
    {id:'res',title:'Resonance',shot:'main',set:{...E8,f:35.3},auto:'go',focus:['f'],
     predict:{q:'Same circuit. At the resonant frequency the current becomes about…',options:['66.7 A','40 A','infinite'],answer:0},
     question:'What happens when XL = XC?',action:'Slide f through the peak of the curve on the right.',
     expected:'At ω0 = 1/√(LC) the two reactances cancel, Z = R = 3 Ω and the current is largest: 200 V/3 Ω = 66.7 A, in phase with the voltage. The power rises to 13.3 kW. Here f0 = 35.3 Hz (NCERT rounds it to 35.4 Hz).',
     conclusion:'$\\omega_0=\\dfrac{1}{\\sqrt{LC}}$: $Z=R$, $\\phi=0$.',ref:C7+' · Resonance (NCERT example)'},
    {id:'radio',title:'Tuning a circuit',shot:'main',set:{R:23,L:120,C:.48,Vrms:230,f:663},auto:'go',focus:['C'],
     predict:{q:'0.12 H, 480 nF and 23 Ω in series on 230 V. The current amplitude at resonance is about…',options:['14.1 A','10 A','0.5 A'],answer:0},
     question:'How does changing C move the resonance?',action:'Change C and watch the peak move. A radio tunes to a station this way.',
     expected:'ω0 = 1/√(0.12 × 480 × 10⁻⁹) = 4167 rad/s (663 Hz). At resonance Irms = 230/23 = 10 A, amplitude 14.1 A, and the average power is 10² × 23 = 2300 W. A smaller C moves the peak to a higher frequency.',
     conclusion:'Changing $L$ or $C$ moves $\\omega_0$: tuning.',ref:C7+' · Resonance (NCERT exercise)'},
    {id:'pf',title:'Power factor',shot:'main',set:{...E8},auto:'go',focus:['R','f'],
     predict:{q:'Two machines take the same power from the mains. The one with the lower power factor draws…',options:['more current','less current','the same current'],answer:0},
     question:'Why does the power factor matter?',action:'Change f and watch P = Vrms Irms cos φ and the power factor.',
     expected:'Only the part of the current in phase with the voltage carries power. With a low cos φ the same power needs a bigger current, and the bigger current wastes more in the supply wires. That is why a capacitor is sometimes added to bring cos φ close to 1.',
     conclusion:'$P=V_{rms}I_{rms}\\cos\\phi$',ref:C7+' · Power in AC circuit: the power factor'}],
  recap:{
    formulas:['Z=\\sqrt{R^2+(X_C-X_L)^2}','\\tan\\phi=\\dfrac{X_C-X_L}{R}','I=\\dfrac{V}{Z}','\\omega_0=\\dfrac{1}{\\sqrt{LC}}','P=V_{rms}I_{rms}\\cos\\phi'],
    points:['The same current flows through R, L and C in series.','VR is in phase with I, VL leads by 90°, VC lags by 90°.','Voltages add as phasors, not as numbers.','At resonance Z = R, I is largest and φ = 0.','cos φ = R/Z.'],
    mistakes:['Adding VR, VL and VC as plain numbers.','Forgetting the minus sign between XL and XC.','Using f in place of ω in ω0 = 1/√(LC).','Thinking the current is infinite at resonance (R limits it).','Mixing rms and peak values in one calculation.'],
    exam:['Z, I and φ for given R, L, C, f.','Voltage across each part.','Resonant frequency and current at resonance.','Average power and power factor.','Phasor diagram of a series LCR circuit.']},
  quiz:[
    {tag:'NCERT-type',q:'R = 6 Ω, XL = 10 Ω, XC = 2 Ω in series. Z is…',options:['10 Ω','18 Ω','8 Ω','14 Ω'],answer:0,why:'$\\sqrt{36+64}$.'},
    {tag:'Board-style',q:'At resonance in a series LCR circuit, the power factor is…',options:['0','0.5','1','√2'],answer:2,why:'$Z=R$, $\\phi=0$.'},
    {tag:'JEE-style',q:'L = 1 mH and C = 1 nF. ω0 is…',options:['10⁶ rad/s','10³ rad/s','10⁹ rad/s','10⁻⁶ rad/s'],answer:0,why:'$1/\\sqrt{10^{-12}}$.'},
    {tag:'NEET-style',q:'In series, VR = 40 V and VC = 30 V (rms, no inductor). The supply is…',options:['70 V','50 V','10 V','35 V'],answer:1,why:'$\\sqrt{40^2+30^2}$.'},
    {tag:'GUJCET-style',q:'If C is made four times larger, the resonant frequency becomes…',options:['twice','half','four times','a quarter'],answer:1,why:'$\\omega_0\\propto1/\\sqrt C$.'},
    {tag:'Board-style',q:'A circuit has cos φ = 0.5, Vrms = 220 V, Irms = 2 A. The average power is…',options:['440 W','220 W','110 W','880 W'],answer:1,why:'$220\\times2\\times0.5$.'}]
};

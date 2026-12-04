// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 14); numbers and pages not checked.
// Average (dc) values Vm/π, 2Vm/π and the ripple estimate are JEE/NEET extensions; NCERT treats the filter qualitatively.
const RE='NCERT Physics XII · Ch 14 Semiconductor Electronics · Application of junction diode as a rectifier';
const B={type:'half',Vm:10,f:50,C:0,R:1,real:0};
export default {
  slug:'rectifiers', title:'Diode Rectifiers: Half-wave and Full-wave', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:14,chapterTitle:'Semiconductor Electronics: Materials, Devices and Simple Circuits',ref:RE},
  question:'How does a phone charger turn the AC from the wall into one-way current?',
  steps:[
    {id:'half',title:'Half-wave rectifier',shot:'main',set:{...B},auto:'go',focus:['Vm'],caption:'One diode',
     predict:{q:'With one diode in series with R, during the negative half cycle the voltage across R is…',options:['zero','negative','the same as the positive half'],answer:0},
     question:'What does one diode do to AC?',action:'Press “Play” and watch D1 and the output.',
     expected:'D1 is forward biased on the positive half cycles and conducts; on the negative halves it is reverse biased and blocks. The output is a row of positive humps with gaps, repeating at 50 Hz.',
     conclusion:'Half-wave: output at $f$',ref:RE},
    {id:'full',title:'Full-wave rectifier',shot:'main',set:{...B,type:'full'},auto:'go',focus:['Vm'],
     predict:{q:'NCERT exercise: the input is 50 Hz. The output ripple frequency of a full-wave rectifier is…',options:['100 Hz','50 Hz','25 Hz'],answer:0},
     question:'How can both halves be used?',action:'Press “Play” and watch D1 and D2 take turns.',
     expected:'A centre-tapped transformer feeds two diodes. On one half cycle D1 conducts, on the other D2, and both send current through R the same way. The gaps are filled: two humps per input cycle, so 100 Hz.',
     conclusion:'Full-wave: output at $2f$',ref:RE+' (NCERT exercise)'},
    {id:'drop',title:'Real diodes',shot:'graphs',set:{...B,type:'full',real:1},focus:['Vm'],
     predict:{q:'With silicon diodes (0.7 V drop) and a 10 V peak input, the output peak is…',options:['9.3 V','10 V','10.7 V'],answer:0},
     question:'What changes with real diodes?',action:'Toggle “Real diodes” and compare the humps.',
     expected:'A silicon diode conducts only after about 0.7 V, so each hump is 0.7 V lower (9.3 V) and a little narrower. NCERT’s diagrams use ideal diodes.',
     conclusion:'Peak out = $V_m-0.7$ V (Si)',ref:RE},
    {id:'filter',title:'Smoothing with a capacitor',shot:'graphs',set:{...B,type:'full',C:100},focus:['C'],
     predict:{q:'A capacitor across R makes the output…',options:['nearly steady, with a small ripple','zero','twice as high'],answer:0},
     question:'How do we get steady dc?',action:'Read the ripple; compare with no capacitor.',
     expected:'The capacitor charges to the peak (10 V) when the diode conducts, and between peaks it slowly discharges through R, keeping the voltage up. With 100 µF and 1 kΩ the output dips only about 0.8 V (the estimate Vp/(f R C) gives 1 V). The diode now conducts only briefly near each peak.',
     conclusion:'Filter: large $RC$ → small ripple',ref:RE},
    {id:'bigC',title:'Bigger capacitor, full-wave',shot:'graphs',set:{...B,type:'full',C:470},focus:['C','R'],
     predict:{q:'Same capacitor and load: compared with half-wave, the full-wave ripple is about…',options:['half','the same','double'],answer:0},
     question:'What makes the output smoothest?',action:'Raise C; switch between half and full wave.',
     expected:'A larger RC drains the capacitor more slowly, and full-wave tops it up twice as often, so its ripple is about half: with 470 µF, about 0.2 V against 0.4 V.',
     conclusion:'$V_{\\text{ripple}}\\propto\\dfrac{1}{f_{\\text{out}}RC}$',ref:RE},
    {id:'avg',title:'The average (dc) value',shot:'graphs',set:{...B,type:'half'},focus:['Vm'],
     predict:{q:'With no capacitor, the average output of a half-wave rectifier (10 V peak) is about…',options:['3.2 V','5 V','7.1 V'],answer:0},
     question:'How much dc does each circuit give?',action:'Read the average for half-wave, then full-wave.',
     expected:'Half-wave: Vm/π = 3.18 V. Full-wave: 2Vm/π = 6.37 V, twice as much. (These averages are for JEE/NEET; NCERT does not derive them.)',
     conclusion:'$V_{dc}=V_m/\\pi$ (half), $2V_m/\\pi$ (full)',ref:RE}],
  recap:{
    formulas:['f_{\\text{out}}=f\\ \\text{(half-wave)}','f_{\\text{out}}=2f\\ \\text{(full-wave)}','V_{dc}=\\dfrac{V_m}{\\pi},\\ \\dfrac{2V_m}{\\pi}','V_{\\text{ripple}}\\approx\\dfrac{V_p}{f_{\\text{out}}RC}'],
    points:['A diode conducts only when forward biased.','Half-wave uses one half of each cycle.','Full-wave (centre-tap) uses both halves with two diodes.','A capacitor filter smooths the output.','Current through the load always flows the same way.'],
    mistakes:['Saying full-wave output frequency equals the input frequency.','Drawing both diodes conducting at once.','Forgetting the 0.7 V drop when a question gives silicon diodes.','Connecting the filter capacitor in series with R.','Thinking the capacitor removes the ripple completely.'],
    exam:['Draw and explain the half-wave rectifier with waveforms.','Draw and explain the full-wave (centre-tap) rectifier.','Output frequency for a given input frequency.','Role of the capacitor filter.','Compare half-wave and full-wave.']},
  quiz:[
    {tag:'NCERT-type',q:'A half-wave rectifier works on 50 Hz mains. The output frequency is…',options:['50 Hz','100 Hz','25 Hz','0 Hz'],answer:0,why:'One hump per cycle.'},
    {tag:'Board-style',q:'In a full-wave rectifier, during one half cycle…',options:['one diode conducts','both diodes conduct','no diode conducts','the load current reverses'],answer:0,why:'D1 and D2 take turns.'},
    {tag:'JEE-style',q:'Peak input 20 V. The average output of an ideal full-wave rectifier is about…',options:['12.7 V','6.4 V','20 V','14.1 V'],answer:0,why:'$2\\times20/\\pi$.'},
    {tag:'NEET-style',q:'The capacitor in a rectifier filter is connected…',options:['in parallel with the load','in series with the load','in series with the diode','across the primary'],answer:0,why:'It holds up the load voltage.'},
    {tag:'GUJCET-style',q:'For 60 Hz input, a full-wave rectifier’s output ripple frequency is…',options:['120 Hz','60 Hz','30 Hz','240 Hz'],answer:0,why:'$2f$.'},
    {tag:'Board-style',q:'Doubling the load resistance with the same filter capacitor makes the ripple…',options:['about half','double','the same','zero'],answer:0,why:'Ripple ∝ 1/RC.'}]
};

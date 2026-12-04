// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 14); numbers and pages not checked.
// The diode equation and the √ law for depletion width are standard results beyond NCERT, used to draw true shapes.
const C14='NCERT Physics XII · Ch 14 Semiconductor Electronics';
const PN=C14+' · p-n junction',SD=C14+' · Semiconductor diode',FB=SD+' · p-n junction diode under forward bias',RB=SD+' · p-n junction diode under reverse bias';
export default {
  slug:'pn-junction', title:'The p–n Junction Diode', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:14,chapterTitle:'Semiconductor Electronics: Materials, Devices and Simple Circuits',ref:PN},
  question:'Why does a diode let current through one way and almost none the other way?',
  steps:[
    {id:'form',title:'The junction forms',shot:'junction',set:{V:0},focus:['V'],caption:'Silicon p–n junction',
     predict:{q:'Right after the junction is made, holes from the p side…',options:['diffuse into the n side','stay where they are','are pushed further left'],answer:0},
     question:'What happens where p meets n?',action:'Look at the middle of the bar.',
     expected:'Holes diffuse into the n side and electrons into the p side, and they recombine. Fixed ions are left behind: − on the p side, + on the n side. This depletion layer has no free carriers, and its field (n to p) stops further diffusion. The barrier is about 0.7 V for silicon.',
     conclusion:'Depletion layer + barrier $V_0\\approx0.7$ V (Si)',ref:PN},
    {id:'fwdsmall',title:'Forward bias, small voltage',shot:'main',set:{V:.3},focus:['V'],
     predict:{q:'With 0.3 V forward (p side to +), the barrier becomes…',options:['0.4 V','1.0 V','0.7 V'],answer:0},
     question:'What does a small forward voltage do?',action:'Move V from 0 to 0.5 V.',
     expected:'The battery opposes the junction field: barrier = 0.7 − 0.3 = 0.4 V, and the depletion layer narrows. Only a few carriers can climb the barrier, so the current is still tiny (about a nanoampere here).',
     conclusion:'Forward: barrier $V_0-V$, layer narrower',ref:FB},
    {id:'knee',title:'Past the knee',shot:'graph',set:{V:.7},focus:['V'],
     predict:{q:'Going from 0.70 V to 0.76 V forward, the current…',options:['rises about 10 times','rises about 9%','stays the same'],answer:0},
     question:'Why does the current suddenly shoot up?',action:'Move V between 0.6 and 0.75 V.',
     expected:'Near 0.7 V the barrier is small and carriers flood across: the current rises exponentially, about 10 times for every 60 mV. This knee (threshold) voltage is about 0.7 V for silicon (about 0.2 V for germanium).',
     conclusion:'Knee ≈ 0.7 V (Si)',ref:FB},
    {id:'reverse',title:'Reverse bias',shot:'main',set:{V:-2.1},focus:['V'],
     predict:{q:'With 2.1 V reverse, the depletion layer is…',options:['wider','narrower','gone'],answer:0},
     question:'What does a reverse voltage do?',action:'Move V from 0 down to −5 V.',
     expected:'The battery adds to the junction field: barrier = 0.7 + 2.1 = 2.8 V and the depletion layer widens (here to twice its width). Majority carriers cannot cross; only a tiny current of minority carriers flows, almost the same at any reverse voltage until breakdown at a much larger voltage.',
     conclusion:'Reverse: layer wider, current tiny',ref:RB},
    {id:'curve',title:'The I–V characteristic',shot:'graph',set:{V:.65},focus:['V'],
     predict:{q:'The shape of the forward part of the I–V curve is…',options:['flat, then rising very steeply','a straight line through the origin','a parabola'],answer:0},
     question:'How does the full curve look?',action:'Sweep V across the whole range.',
     expected:'Forward: almost nothing until about 0.6 V, then a steep rise. Reverse: a tiny, nearly constant current. Unlike a resistor, the diode does not obey Ohm’s law.',
     conclusion:'Non-ohmic, one-way',ref:SD},
    {id:'rdyn',title:'Dynamic resistance',shot:'graph',set:{V:.7},focus:['V'],
     predict:{q:'At 0.7 V forward the diode’s resistance ΔV/ΔI is about…',options:['a few ohms','a few kilohms','zero'],answer:0},
     question:'How much does the diode resist each way?',action:'Read r at 0.7 V, then at −2 V.',
     expected:'Forward at 0.7 V: r = ΔV/ΔI ≈ 4.5 Ω here. Reverse: billions of times more. A diode is a one-way valve for current, which is how it turns AC into DC.',
     conclusion:'$r=\\dfrac{\\Delta V}{\\Delta I}$: small forward, huge reverse',ref:SD}],
  recap:{
    formulas:['\\text{barrier}=V_0-V\\ \\text{(forward)}','\\text{barrier}=V_0+|V|\\ \\text{(reverse)}','V_0\\approx0.7\\ \\text{V (Si)},\\ 0.2\\ \\text{V (Ge)}','r=\\dfrac{\\Delta V}{\\Delta I}'],
    points:['Diffusion and recombination create the depletion layer.','The layer’s field sets up a barrier.','Forward bias lowers the barrier: large current after the knee.','Reverse bias raises it: tiny minority-carrier current.','A diode is non-ohmic.'],
    mistakes:['Connecting forward bias as n side to +.','Thinking reverse current is exactly zero.','Expecting current to start at 0 V forward.','Saying the depletion layer is charged as a whole (it holds equal + and − charge).','Using Ohm’s law with one fixed resistance for a diode.'],
    exam:['Explain formation of depletion layer and barrier potential.','Draw forward and reverse bias circuits.','Sketch the I–V characteristic and mark the knee voltage.','Find dynamic resistance from a graph.','Why does reverse current not depend on voltage?']},
  quiz:[
    {tag:'NCERT-type',q:'In forward bias the width of the depletion layer…',options:['decreases','increases','stays the same','becomes infinite'],answer:0,why:'Battery opposes junction field.'},
    {tag:'Board-style',q:'The knee voltage of a silicon diode is about…',options:['0.7 V','0.2 V','1.1 V','5 V'],answer:0,why:'Silicon barrier.'},
    {tag:'JEE-style',q:'From a diode graph, ΔV = 0.1 V gives ΔI = 10 mA. The dynamic resistance is…',options:['10 Ω','1 Ω','100 Ω','0.01 Ω'],answer:0,why:'$0.1/0.01$.'},
    {tag:'NEET-style',q:'The reverse current of a p–n junction is due to…',options:['minority carriers','majority carriers','fixed ions','the battery’s electrons only'],answer:0,why:'Only minority carriers can cross.'},
    {tag:'GUJCET-style',q:'In the depletion layer there are…',options:['only fixed ions','free electrons only','free holes only','both free carriers in plenty'],answer:0,why:'Carriers recombined.'},
    {tag:'Board-style',q:'For forward bias, the p side is connected to…',options:['the positive terminal','the negative terminal','earth','either'],answer:0,why:'p to +.'}]
};

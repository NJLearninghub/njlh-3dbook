// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C7='NCERT Physics XII · Ch 7 Alternating Current';
const D={part:'ideal',Vp:2300,Np:4000,Ns:400,Rl:10,ac:true,Pd:800,Vt:4000,Vtown:220,len:15,rpk:.5,Vg:440,h:300,Q:100,eta:60};
export default {
  slug:'transformer', title:'Transformers: Stepping Voltage Up and Down', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:7,chapterTitle:'Alternating Current',ref:C7+' · Transformers'},
  question:'How does a transformer change an AC voltage, and why is power sent at very high voltage?',
  steps:[
    {id:'down',title:'Step-down',shot:'core',set:{...D},focus:['Ns'],
     predict:{q:'A line gives 2300 V to a transformer with 4000 primary turns. For 230 V out, the secondary needs…',options:['400 turns','40 000 turns','40 turns'],answer:0},
     question:'What sets the output voltage?',action:'Change Ns and read Vs.',
     expected:'The same changing flux passes through every turn of both coils, so each turn gets the same emf: Vs/Vp = Ns/Np. For 230 V from 2300 V, Ns = 4000 × 230/2300 = 400 turns.',
     conclusion:'$\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}$',ref:C7+' · Transformers (NCERT exercise)'},
    {id:'up',title:'Step-up',shot:'core',set:{...D,Vp:220,Np:100,Ns:1000,Rl:500},focus:['Rl'],
     predict:{q:'A step-up transformer raises 220 V to 2200 V. Compared with the primary current, the secondary current is…',options:['ten times smaller','ten times bigger','the same'],answer:0},
     question:'Does a step-up transformer make energy?',action:'Compare the power in and the power out.',
     expected:'No. In an ideal transformer Vp Ip = Vs Is, so ten times the voltage comes with a tenth of the current. Real transformers lose a little to flux leakage, the resistance of the windings, eddy currents in the core and hysteresis.',
     conclusion:'$\\dfrac{I_s}{I_p}=\\dfrac{N_p}{N_s},\\ V_pI_p=V_sI_s$',ref:C7+' · Transformers'},
    {id:'dc',title:'Why it needs AC',shot:'core',set:{...D,ac:false},focus:['Vp'],
     predict:{q:'A steady DC voltage is put across the primary. The secondary gives…',options:['nothing (after the switch-on moment)','the same DC','an AC voltage'],answer:0},
     question:'Why won’t a transformer work on steady DC?',action:'Press “Switch to AC”, then back to DC, and watch the flux arrows in the core.',
     expected:'The secondary emf comes from a changing flux (Faraday’s law). Steady DC makes a steady flux, so after the moment of switching on, nothing is induced. With AC the flux reverses all the time.',
     conclusion:'A transformer needs a changing flux: AC.',ref:C7+' · Transformers'},
    {id:'line',title:'Sending power to a town',shot:'line',set:{...D,part:'line',Vt:4000},focus:['Vt'],
     predict:{q:'A town 15 km away takes 800 kW through a line of 15 Ω, with the line at 4000 V. The power lost as heat in the line is about…',options:['600 kW','60 kW','6 kW'],answer:0},
     question:'How much is lost on the way?',action:'Read the line current and the loss.',
     expected:'I = 800 kW/4000 V = 200 A, so the loss is I²R = 200² × 15 = 600 kW. The plant must send 1400 kW, and the line drops 200 × 15 = 3000 V, so the plant’s step-up transformer must be 440 V to 7000 V.',
     conclusion:'Line loss $=I^2R_{line}$ with $I=P/V$.',ref:C7+' · Transformers (NCERT exercise)'},
    {id:'high',title:'Use a higher voltage',shot:'line',set:{...D,part:'line',Vt:40000},focus:['Vt'],
     predict:{q:'Same town, but the line runs at 40 000 V. The loss becomes…',options:['6 kW','60 kW','600 kW'],answer:0},
     question:'Why are power lines at such high voltage?',action:'Slide Vt and watch the loss fall.',
     expected:'Ten times the voltage means a tenth of the current, and a hundredth of the I²R loss: 20 A, 6 kW. The plant now needs 806 kW through a 440 V to 40 300 V transformer. Transformers make this possible: step up at the plant, step down near homes.',
     conclusion:'Loss $\\propto 1/V^2$ for the same power.',ref:C7+' · Transformers (NCERT exercise)'},
    {id:'plant',title:'Where the power comes from',shot:'plant',set:{...D,part:'plant'},focus:['h','Q'],
     predict:{q:'A hydro plant has a 300 m head, 100 m³ of water per second and 60% efficiency. Its electric power is about…',options:['176 MW','294 MW','17.6 MW'],answer:0},
     question:'How much power can falling water give?',action:'Change the height and the flow.',
     expected:'Each second 100 000 kg of water falls 300 m: mgh = 10⁵ × 9.8 × 300 = 294 MW. At 60% efficiency the generators give 176 MW, which transformers then step up for the lines.',
     conclusion:'$P=\\eta\\,\\rho Q g h$',ref:C7+' · Transformers (NCERT exercise)'}],
  recap:{
    formulas:['\\dfrac{V_s}{V_p}=\\dfrac{N_s}{N_p}','\\dfrac{I_s}{I_p}=\\dfrac{N_p}{N_s}','V_pI_p=V_sI_s','P_{loss}=I^2R','I=\\dfrac{P}{V}'],
    points:['A transformer works by mutual induction: it needs AC.','Step-up: Ns > Np, higher voltage, smaller current.','An ideal transformer keeps the power the same.','Power is sent at high voltage to cut the I²R loss.','Losses: flux leakage, winding resistance, eddy currents, hysteresis.'],
    mistakes:['Thinking a step-up transformer raises the power.','Using the turns ratio the wrong way round for currents.','Using one wire’s length when the line has two wires.','Forgetting the voltage drop in the line when sizing the step-up transformer.','Saying a transformer works on DC.'],
    exam:['Turns needed for a given output voltage.','Currents in the two coils.','Line loss at two different voltages.','Why AC is used for transmission.','Energy losses in a real transformer.']},
  quiz:[
    {tag:'NCERT-type',q:'A transformer has 200 primary and 1000 secondary turns. 120 V in gives…',options:['600 V','24 V','120 V','1200 V'],answer:0,why:'$120\\times1000/200$.'},
    {tag:'Board-style',q:'In a step-down transformer the secondary current is…',options:['smaller than the primary','larger than the primary','equal','zero'],answer:1,why:'$I_s/I_p=N_p/N_s>1$.'},
    {tag:'JEE-style',q:'The line voltage is doubled for the same power. The line loss becomes…',options:['half','a quarter','double','four times'],answer:1,why:'Loss $\\propto1/V^2$.'},
    {tag:'NEET-style',q:'A transformer core is laminated to reduce…',options:['eddy current losses','copper losses','flux leakage','hysteresis'],answer:0,why:'Thin insulated sheets cut eddy currents.'},
    {tag:'GUJCET-style',q:'A transformer does not work on DC because…',options:['the flux does not change','the current is too big','DC has no voltage','the core melts'],answer:0,why:'Faraday’s law needs a changing flux.'},
    {tag:'Board-style',q:'An ideal transformer gives 11 kV at 2 A from a 220 V supply. The primary current is…',options:['100 A','2 A','0.04 A','50 A'],answer:0,why:'$11000\\times2/220$.'}]
};

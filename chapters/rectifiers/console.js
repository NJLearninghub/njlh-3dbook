// Data-only control panel for rectifiers.
const C=p=>p.C>0;
export default {
  intro:'A diode lets current through only one way. Here one or two diodes turn the AC from a transformer into one-way current through the load <b>R</b>. Press <b>Play</b> to watch which diode conducts.',
  sliders:[
    {key:'Vm',label:'Vm',name:'peak voltage from the transformer',min:2,max:20,step:1,unit:'V',dp:0},
    {key:'f',label:'f',name:'mains frequency',min:50,max:60,step:10,unit:'Hz',dp:0},
    {key:'C',label:'C',name:'filter capacitor',min:0,max:1000,step:10,unit:'µF',dp:0},
    {key:'R',label:'R',name:'load resistance',min:.1,max:10,step:.1,unit:'kΩ',dp:1,show:C}],
  readouts:[{key:'type',label:'circuit',name:'kind of rectifier'},{key:'fin',label:'f in',name:'input frequency'},{key:'fout',label:'f out',name:'frequency of the output humps'},
    {key:'vp',label:'peak out',name:'highest output voltage'},{key:'avg',label:'average',name:'average (dc) output voltage'},
    {key:'rip',label:'ripple',name:'dip of the output between peaks (simulated)',show:C},{key:'est',label:'estimate',name:'ripple estimate Vp/(f_out R C)',show:C}],
  buttons:[{id:'go',label:'Play'},{id:'type',label:p=>p.type==='full'?'Switch to half-wave':'Switch to full-wave'},{id:'cap',label:p=>p.C>0?'Remove capacitor':'Add 100 µF capacitor'},{id:'real',label:p=>p.real?'Ideal diodes':'Real diodes (0.7 V drop)'}],
  formula:'$$f_{\\text{out}}=f\\ \\text{(half)},\\ \\ 2f\\ \\text{(full)},\\qquad V_{\\text{ripple}}\\approx\\frac{V_p}{f_{\\text{out}}RC}$$'
};

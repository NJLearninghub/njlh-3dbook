// Data-only control panel for ac-phasors.
export default {
  intro:'<b>Orange</b>: voltage. <b>Purple</b>: current (its own scale). Each arrow turns at ω; its height is the value now, traced as the wave on the right. Shown much slower than 50 Hz.',
  sliders:[
    {key:'Vrms',label:'Vrms',name:'rms voltage of the source',min:10,max:250,step:1,unit:'V',dp:0},
    {key:'f',label:'f',name:'frequency',min:10,max:200,step:1,unit:'Hz',dp:0},
    {key:'R',label:'R',name:'resistance',min:1,max:1000,step:1,unit:'Ω',dp:0,show:p=>p.el==='R'},
    {key:'L',label:'L',name:'inductance',min:1,max:500,step:.5,unit:'mH',dp:1,show:p=>p.el==='L'},
    {key:'C',label:'C',name:'capacitance',min:1,max:500,step:.5,unit:'μF',dp:1,show:p=>p.el==='C'}],
  readouts:[
    {key:'X',label:'R or X',name:'resistance or reactance'},
    {key:'Vm',label:'Vm',name:'peak voltage'},{key:'Irms',label:'Irms',name:'rms current'},{key:'I0',label:'Im',name:'peak current'},
    {key:'ph',label:'phase',name:'phase of the current'},
    {key:'v',label:'v now',name:'voltage now'},{key:'i',label:'i now',name:'current now'},
    {key:'P',label:'average P',name:'average power'}],
  buttons:[
    {id:'go',label:'Run / pause'},
    {id:'el',label:p=>({R:'Show: inductor',L:'Show: capacitor',C:'Show: resistor'})[p.el]}],
  formula:'$$X_L=\\omega L,\\qquad X_C=\\frac{1}{\\omega C},\\qquad I_{rms}=\\frac{V_{rms}}{X}$$'
};

// Data-only control panel for series-lcr.
export default {
  intro:'Left: the phasor diagram, with the current along the x-axis. <b>Green</b> VR, <b>orange</b> VL, <b>blue</b> VC, <b>red</b> the supply V. Right: rms current against frequency; the dot is where you are.',
  sliders:[
    {key:'Vrms',label:'Vrms',name:'rms supply voltage',min:10,max:250,step:.1,unit:'V',dp:1},
    {key:'f',label:'f',name:'frequency',min:1,max:1000,step:.1,unit:'Hz',dp:1},
    {key:'R',label:'R',name:'resistance',min:1,max:500,step:1,unit:'Ω',dp:0},
    {key:'L',label:'L',name:'inductance (0 = none)',min:0,max:500,step:.01,unit:'mH',dp:2},
    {key:'C',label:'C',name:'capacitance',min:.1,max:1000,step:.01,unit:'μF',dp:2}],
  readouts:[
    {key:'XL',label:'XL',name:'inductive reactance'},{key:'XC',label:'XC',name:'capacitive reactance'},{key:'Z',label:'Z',name:'impedance'},
    {key:'I',label:'Irms',name:'rms current'},{key:'Ipk',label:'Im',name:'current amplitude'},{key:'ph',label:'φ',name:'phase of the current'},
    {key:'VR',label:'VR',name:'rms voltage across R'},{key:'VL',label:'VL',name:'rms voltage across L'},{key:'VC',label:'VC',name:'rms voltage across C'},
    {key:'P',label:'P',name:'average power'},{key:'pf',label:'cos φ',name:'power factor'},{key:'f0',label:'f0',name:'resonant frequency'}],
  buttons:[
    {id:'go',label:'Run / pause'},
    {id:'tune',label:'Go to resonance',show:p=>p.L>0}],
  formula:'$$Z=\\sqrt{R^2+(X_C-X_L)^2},\\qquad \\omega_0=\\frac{1}{\\sqrt{LC}}$$'
};

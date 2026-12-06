// Data-only control panel.
const A=p=>p.mode==='A',Vm=p=>p.mode==='V';
export default {
  intro:'A galvanometer of coil resistance G gives full-scale deflection at a small current I<sub>g</sub>. Orange dots show the current: faster dots, bigger current.',
  sliders:[
    {key:'G',label:'G',name:'coil resistance',min:10,max:200,step:1,unit:'Ω',dp:0},
    {key:'Ig',label:'I_g',name:'full-scale current of the galvanometer',min:.1,max:10,step:.1,unit:'mA',dp:1},
    {key:'S',label:'S',name:'shunt resistance',min:.005,max:2,step:.005,unit:'Ω',dp:3,show:p=>A(p)&&p.shunt},
    {key:'E',label:'E',name:'cell voltage',min:.5,max:12,step:.5,unit:'V',dp:1,show:A},
    {key:'R',label:'R',name:'resistor in the circuit',min:.5,max:50,step:.5,unit:'Ω',dp:1,show:A},
    {key:'Rs',label:'R',name:'resistance in series with the coil',min:0,max:200000,step:10,unit:'Ω',dp:0,show:Vm},
    {key:'E2',label:'E',name:'cell voltage',min:1,max:12,step:.5,unit:'V',dp:1,show:Vm},
    {key:'R1',label:'R₁',min:.1,max:100,step:.1,unit:'kΩ',dp:1,show:Vm},
    {key:'R2',label:'R₂',min:.1,max:100,step:.1,unit:'kΩ',dp:1,show:Vm}],
  readouts:[
    {key:'read',label:'meter reads',show:A},{key:'I',label:'current in circuit',show:A},{key:'ideal',label:'with an ideal ammeter',show:A},
    {key:'ig',label:'through the coil',show:A},{key:'is',label:'through the shunt',show:A},{key:'Ra',label:'ammeter resistance',show:A},{key:'range',label:'full scale',show:A},
    {key:'readV',label:'meter reads',show:Vm},{key:'true2',label:'V across R₂ without the meter',show:Vm},{key:'err',label:'reads low by',show:Vm},
    {key:'igv',label:'current into the meter',show:Vm},{key:'Rv',label:'voltmeter resistance',show:Vm},{key:'rangeV',label:'full scale',show:Vm}],
  buttons:[
    {id:'mode',label:p=>A(p)?'Make a voltmeter instead':'Make an ammeter instead'},
    {id:'shunt',label:'Shunt S',toggle:'shunt',show:A}],
  formula:'$$\\text{ammeter: } S=\\frac{I_gG}{I-I_g}\\approx\\frac{I_gG}{I}\\qquad\\text{voltmeter: } R=\\frac{V}{I_g}-G$$<p class="note">An ammeter goes in series and must have a very small resistance; a voltmeter goes in parallel and must have a very large resistance.</p>'
};

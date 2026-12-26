// Data-only control panel for the parallel-plate capacitor.
export default {
  intro:'Two metal plates, a battery and a <b>dielectric slab</b>. <b>Drag the slab</b> in and out, or use the switch to disconnect the battery. The bars compare each quantity with its value at the start.',
  sliders:[
    {key:'A',label:'A',name:'area of each plate',min:20,max:200,step:5,unit:'cm²',dp:0},
    {key:'d',label:'d',name:'gap between the plates',min:1,max:10,step:.5,unit:'mm',dp:1},
    {key:'V0',label:'V',name:'battery voltage',min:10,max:200,step:10,unit:'V',dp:0,show:p=>p.batt},
    {key:'K',label:'K',name:'dielectric constant of the slab',min:1,max:10,step:.5,unit:'',dp:1},
    {key:'t',label:'t',name:'thickness of the slab (no more than the gap)',min:.5,max:10,step:.5,unit:'mm',dp:1},
    {key:'ins',label:'slab in',name:'fraction of the plate area covered by the slab',min:0,max:1,step:.01,unit:'',dp:2}],
  readouts:[
    {key:'C',label:'C',unit:'pF',name:'capacitance'},
    {key:'r',label:'C / C₀',name:'capacitance compared with no slab'},
    {key:'Q',label:'Q',unit:'C',name:'charge on the + plate'},
    {key:'V',label:'V',unit:'V',name:'voltage between the plates'},
    {key:'E',label:'E (air)',unit:'V/m',name:'field in the air gap away from the slab',show:p=>!(p.ins>=.995&&p.t>0&&p.K>1)},
    {key:'Ea',label:'E (air layer)',unit:'V/m',name:'field in the air between the slab and a plate',show:p=>p.ins>.001&&p.t>0&&p.K>1&&p.t<p.d},
    {key:'Ek',label:'E (slab)',unit:'V/m',name:'field inside the slab'},
    {key:'U',label:'U',unit:'J',name:'energy stored'}],
  buttons:[
    {id:'slide',label:p=>p.ins>.5?'◀ Slide out':'▶ Slide in'},
    {id:'batt',label:'Battery connected',toggle:'batt'},
    {id:'mark',label:'Bars = 1 now'},
    {id:'field',label:'Field lines',toggle:'field'}],
  formula:'$$C=\\frac{\\varepsilon_0A}{d-t+t/K},\\qquad Q=CV,\\qquad U=\\tfrac12CV^2$$'
};

// Data-only control panel for transformer.
const I=p=>p.part==='ideal',Ln=p=>p.part==='line',Pl=p=>p.part==='plant';
export default {
  intro:'<b>Blue cones</b>: the alternating flux in the iron core (shown slowed). Orange: the primary coil; purple: the secondary. The coils are drawn with fewer turns than the real ones.',
  sliders:[
    {key:'Vp',label:'Vp',name:'primary voltage (rms)',min:10,max:11000,step:10,unit:'V',dp:0,show:I},
    {key:'Np',label:'Np',name:'primary turns',min:10,max:5000,step:10,unit:'',dp:0,show:I},
    {key:'Ns',label:'Ns',name:'secondary turns',min:10,max:10000,step:10,unit:'',dp:0,show:I},
    {key:'Rl',label:'R',name:'load resistance',min:1,max:2000,step:1,unit:'Ω',dp:0,show:I},
    {key:'Pd',label:'P',name:'power the town takes',min:100,max:2000,step:10,unit:'kW',dp:0,show:Ln},
    {key:'Vt',label:'Vt',name:'line voltage at the town',min:1000,max:100000,step:1000,unit:'V',dp:0,show:Ln},
    {key:'len',label:'d',name:'distance to the town',min:1,max:50,step:1,unit:'km',dp:0,show:Ln},
    {key:'h',label:'h',name:'height of the water head',min:10,max:500,step:10,unit:'m',dp:0,show:Pl},
    {key:'Q',label:'Q',name:'water flow',min:10,max:500,step:10,unit:'m³/s',dp:0,show:Pl},
    {key:'eta',label:'η',name:'efficiency',min:10,max:100,step:1,unit:'%',dp:0,show:Pl}],
  readouts:[
    {key:'Vs',label:'Vs',name:'secondary voltage (rms)',show:I},{key:'ratio',label:'Ns/Np',name:'turns ratio',show:I},
    {key:'Ip',label:'Ip',name:'primary current',show:I},{key:'Is',label:'Is',name:'secondary current',show:I},
    {key:'Pin',label:'power in',name:'power in',show:I},{key:'Pout',label:'power out',name:'power out',show:I},
    {key:'Rline',label:'R line',name:'resistance of the two wires',show:Ln},{key:'I',label:'I line',name:'current in the line',show:Ln},
    {key:'loss',label:'I²R',name:'power lost in the line',show:Ln},{key:'plant',label:'plant sends',name:'power the plant sends',show:Ln},
    {key:'up',label:'step-up',name:'step-up transformer at the plant',show:Ln},{key:'down',label:'step-down',name:'step-down transformer in the town',show:Ln},
    {key:'Ph',label:'P',name:'electric power of the plant',show:Pl}],
  buttons:[
    {id:'ac',label:p=>p.ac?'Switch to DC':'Switch to AC',show:I},
    {id:'part',label:p=>({ideal:'Show: power line',line:'Show: hydro plant',plant:'Show: transformer'})[p.part]}],
  formula:'$$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}=\\frac{I_p}{I_s}$$'
};

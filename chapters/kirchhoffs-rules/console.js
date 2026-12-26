// Data-only control panel for cells and Kirchhoff's rules.
const two=p=>p.mode!=='cell';
export default {
  intro:'Each dashed box is a real cell: an emf ε (the battery) with its internal resistance r. <b>Yellow dots</b> show the current; they move faster for a larger current.',
  sliders:[
    {key:'E1',label:'ε₁',name:'emf of cell 1',min:0,max:120,step:.5,unit:'V',dp:1},
    {key:'r1',label:'r₁',name:'internal resistance of cell 1 (with any resistor in its branch)',min:0,max:5,step:.01,unit:'Ω',dp:2},
    {key:'E2',label:'ε₂',name:'emf of cell 2',min:0,max:20,step:.5,unit:'V',dp:1,show:two},
    {key:'r2',label:'r₂',name:'internal resistance of cell 2 (with any resistor in its branch)',min:.01,max:5,step:.01,unit:'Ω',dp:2,show:two},
    {key:'R',label:'R',name:'load resistor',min:0,max:30,step:.02,unit:'Ω',dp:2}],
  readouts:[
    {key:'I',label:'I',unit:'A',name:'current in the loop'},
    {key:'I1',label:'I₁',unit:'A',name:'current up through cell 1'},
    {key:'I2',label:'I₂',unit:'A',name:'current up through cell 2'},
    {key:'I3',label:'I₃',unit:'A',name:'current down through R'},
    {key:'V1',label:'V₁',unit:'V',name:'terminal voltage of cell 1'},
    {key:'V2',label:'V₂',unit:'V',name:'terminal voltage of cell 2'},
    {key:'Eeq',label:'ε_eq',unit:'V',name:'equivalent emf'},
    {key:'req',label:'r_eq',unit:'Ω',name:'equivalent internal resistance'},
    {key:'P',label:'P in R',unit:'W',name:'power used in the load'}],
  buttons:[
    {id:'mode',label:p=>'Circuit: '+({cell:'one cell',series:'cells in series',parallel:'three branches'}[p.mode])},
    {id:'rev',label:'Cell 2 turned round',toggle:'rev',show:p=>p.mode==='series'},
    {id:'flow',label:'Current dots',toggle:'flow'}],
  formula:'$$I=\\frac{\\varepsilon}{R+r},\\qquad V=\\varepsilon-Ir,\\qquad \\sum I=0,\\;\\; \\sum(\\varepsilon-IR)=0$$'
};

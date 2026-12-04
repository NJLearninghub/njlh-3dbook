// Data-only control panel for ac-generator.
export default {
  intro:'The coil turns about the vertical axis between the poles. <b>Orange cones</b>: the induced current. Grey arrow: the coil’s normal. Fast turning is shown slowed; the graph’s time is real.',
  sliders:[
    {key:'N',label:'N',name:'number of turns',min:1,max:500,step:1,unit:'',dp:0},
    {key:'A',label:'A',name:'area of the coil',min:.005,max:.2,step:.0001,unit:'m²',dp:4},
    {key:'f',label:'f',name:'turns per second',min:.1,max:10,step:.001,unit:'rev/s',dp:3},
    {key:'B',label:'B',name:'magnetic field',min:1,max:100,step:1,unit:'mT',dp:0},
    {key:'R',label:'R',name:'resistance of the circuit',min:1,max:100,step:1,unit:'Ω',dp:0}],
  readouts:[
    {key:'th',label:'θ',name:'angle between the normal and B'},
    {key:'link',label:'NΦ',name:'flux linkage now'},
    {key:'e',label:'ε',name:'emf now'},
    {key:'e0',label:'ε0 = NBAω',name:'peak emf'},
    {key:'w',label:'ω',name:'angular speed'},{key:'T',label:'T',name:'time for one turn'},
    {key:'I0',label:'I0',name:'peak current'},{key:'P',label:'ε0²/2R',name:'average power'}],
  buttons:[
    {id:'go',label:'Turn / stop'},
    {id:'quarter',label:'Turn 90°'}],
  formula:'$$\\varepsilon=NBA\\omega\\sin\\omega t$$'
};

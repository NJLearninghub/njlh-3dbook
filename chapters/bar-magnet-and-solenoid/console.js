// Data-only control panel for the bar magnet and the solenoid.
const G=p=>p.view==='gauss',Pr=p=>p.view==='probe',Mo=p=>p.view==='moment';
export default {
  intro:'Blue lines: the magnetic field B, with cones pointing along B. <b>Red</b> end: N. <b>Blue</b> end: S. Orange cones on the solenoid: the current.',
  sliders:[
    {key:'gx',label:'x',name:'position of the sphere’s centre along the magnet (scene units, magnet from −2 to 2)',min:-4,max:4,step:.1,unit:'',dp:1,show:G},
    {key:'gr',label:'R',name:'radius of the sphere (scene units)',min:.5,max:3,step:.1,unit:'',dp:1,show:G},
    {key:'m',label:'m',name:'magnetic moment',min:.1,max:2,step:.01,unit:'J/T',dp:2,show:Pr},
    {key:'r',label:'r',name:'distance from the magnet’s centre',min:5,max:40,step:1,unit:'cm',dp:0,show:Pr},
    {key:'N',label:'N',name:'number of turns',min:50,max:2000,step:50,unit:'',dp:0,show:Mo},
    {key:'I',label:'I',name:'current',min:0,max:6,step:.1,unit:'A',dp:1,show:Mo},
    {key:'A',label:'A',name:'area of cross-section (cm²)',min:.5,max:5,step:.1,unit:'cm²',dp:1,show:Mo}],
  readouts:[
    {key:'out',label:'lines out',name:'field lines leaving the sphere',show:G},
    {key:'inn',label:'lines in',name:'field lines entering the sphere',show:G},
    {key:'net',label:'net',name:'lines out minus lines in',show:G},
    {key:'Bax',label:'B on axis',name:'field on the axis at distance r',show:Pr},
    {key:'Beq',label:'B on equator',name:'field on the equator at distance r',show:Pr},
    {key:'ratio',label:'ratio',name:'axial field divided by equatorial field',show:Pr},
    {key:'mom',label:'m = NIA',name:'magnetic moment of the solenoid',show:Mo}],
  buttons:[
    {id:'cut',label:p=>p.cut?'Join the halves':'Cut the magnet',show:p=>p.view==='lines'}],
  formula:'$$\\oint\\vec B\\cdot d\\vec S=0,\\qquad B_{\\text{axis}}=\\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3},\\qquad m=NIA$$'
};

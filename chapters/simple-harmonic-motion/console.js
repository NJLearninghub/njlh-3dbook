// Data-only control panel. `show` hides controls that do not belong to the current scene.
const spring=p=>p.sys!=='pendulum',pend=p=>p.sys==='pendulum';
export default {
  sliders:[
    {key:'m',label:'m',name:'mass',min:.1,max:5,step:.1,unit:'kg'},
    {key:'k',label:'k',name:'spring constant',min:5,max:200,step:1,unit:'N/m',show:spring},
    {key:'A',label:'A',name:'amplitude',min:2,max:20,step:1,unit:'cm',show:spring},
    {key:'phi',label:'φ',name:'phase constant',min:0,max:360,step:5,unit:'°',show:spring},
    {key:'L',label:'L',name:'length',min:.2,max:2.5,step:.05,unit:'m',dp:2,show:pend},
    {key:'th0',label:'θ₀',name:'amplitude angle',min:2,max:80,step:1,unit:'°',show:pend},
    {key:'g',label:'g',name:'gravity',min:1.6,max:25,step:.1,unit:'m/s²',show:pend}],
  readouts:[
    {key:'w',label:'ω',unit:'rad/s',dp:2,name:'angular frequency',show:spring},
    {key:'T',label:'T',unit:'s',dp:3,name:'period'},
    {key:'f',label:'ν',unit:'Hz',dp:2,name:'frequency',show:spring},
    {key:'vmax',label:'v max',unit:'m/s',dp:2,name:'maximum speed'},
    {key:'amax',label:'a max',unit:'m/s²',dp:2,name:'maximum acceleration',show:spring},
    {key:'E',label:'E',unit:'J',dp:3,name:'total energy',show:spring},
    {key:'T0',label:'2π√(L/g)',unit:'s',dp:3,name:'small-angle period',show:pend},
    {key:'dT',label:'ΔT',unit:'%',dp:2,name:'extra period of the real swing',show:pend}],
  buttons:[{id:'release',label:'▶ Release'},{id:'spring',label:'Spring',show:pend},{id:'pendulum',label:'Pendulum',show:spring},
    {id:'circle',label:'Reference circle',toggle:'circle',show:spring},{id:'graphmode',label:p=>({off:'📈 Show graph',xva:'📈 Graph: x, v, a',energy:'📈 Graph: energy'})[p.graph]||'📈 Graph'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$x=A\\cos(\\omega t+\\phi),\\quad \\omega=\\sqrt{\\frac{k}{m}},\\quad T=2\\pi\\sqrt{\\frac{m}{k}}\\quad\\Big|\\quad T_{\\text{pendulum}}=2\\pi\\sqrt{\\frac{L}{g}}$$'
};

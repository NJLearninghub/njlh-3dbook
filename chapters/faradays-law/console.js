// Data-only control panel for Faraday's and Lenz's laws.
const Mg=p=>p.mode==='magnet',L=p=>p.mode==='loop';
export default {
  intro:'Blue lines: the magnetic field. <b>Orange cones</b> on the coil: the induced current. <b>Purple arrow</b>: the coil’s own magnetic moment from that current. The meter shows the current, centre zero.',
  sliders:[
    {key:'v',label:'v',name:'speed of the magnet',min:5,max:150,step:5,unit:'cm/s',dp:0,show:Mg},
    {key:'m',label:'m',name:'magnetic moment of the magnet',min:.5,max:20,step:.5,unit:'A m²',dp:1,show:Mg},
    {key:'N',label:'N',name:'turns on the coil',min:10,max:500,step:10,unit:'',dp:0,show:Mg},
    {key:'b',label:'r',name:'radius of the coil',min:1.6,max:5,step:.1,unit:'cm',dp:1,show:Mg},
    {key:'R',label:'R',name:'resistance of the circuit',min:1,max:100,step:1,unit:'Ω',dp:0,show:Mg},
    {key:'BmT',label:'B',name:'magnetic field at the start',min:.01,max:200,step:.01,unit:'mT',dp:2,show:L},
    {key:'tilt',label:'θ',name:'angle between B and the coil’s normal at the start',min:0,max:90,step:1,unit:'°',dp:0,show:L},
    {key:'T',label:'Δt',name:'time the change takes',min:.05,max:3,step:.05,unit:'s',dp:2,show:L},
    {key:'NL',label:'N',name:'turns on the coil',min:1,max:1000,step:1,unit:'',dp:0,show:L},
    {key:'RL',label:'R',name:'resistance of the coil',min:.1,max:20,step:.1,unit:'Ω',dp:1,show:L}],
  readouts:[
    {key:'link',label:'NΦ',name:'flux linkage through the coil'},
    {key:'emf',label:'ε',name:'induced emf now'},
    {key:'I',label:'I',name:'induced current now'},
    {key:'q',label:'q',name:'charge that has flowed since the start',show:Mg},
    {key:'avg',label:'ε average',name:'average emf over the whole change, |Δ(NΦ)|/Δt',show:L},
    {key:'Iavg',label:'I average',name:'average current over the whole change',show:L}],
  buttons:[
    {id:'push',label:'Push through',show:Mg},{id:'in',label:'Push in',show:Mg},{id:'out',label:'Pull out',show:Mg},
    {id:'flip',label:'Flip the magnet',show:Mg},
    {id:'change',label:p=>p.change==='B'?'Change: B falls to zero':'Change: turn the coil 180°',show:L},
    {id:'go',label:'Change it',show:L},
    {id:'mode',label:p=>p.mode==='magnet'?'Show: a coil in a uniform field':'Show: a magnet and a coil'}],
  formula:'$$\\varepsilon=-\\frac{d(N\\Phi)}{dt},\\qquad \\Phi=BA\\cos\\theta$$'
};

// Data-only control panel for motional emf.
const Ra=p=>p.part==='rails',Le=p=>p.part==='leave',Ro=p=>p.part==='rotor';
export default {
  intro:'Blue lines: the magnetic field. <b>Orange cones</b>: the current. <b>Red arrow</b>: the force of the field on the current.',
  sliders:[
    {key:'v',label:'v',name:'speed of the rod',min:.2,max:5,step:.1,unit:'m/s',dp:1,show:Ra},
    {key:'B',label:'B',name:'magnetic field',min:.05,max:1.5,step:.05,unit:'T',dp:2,show:Ra},
    {key:'l',label:'l',name:'length of the rod between the rails',min:5,max:40,step:1,unit:'cm',dp:0,show:Ra},
    {key:'R',label:'R',name:'resistance of the circuit',min:.5,max:10,step:.5,unit:'Ω',dp:1,show:Ra},
    {key:'Bl',label:'B',name:'magnetic field',min:.05,max:1,step:.05,unit:'T',dp:2,show:Le},
    {key:'vl',label:'v',name:'speed of the loop',min:.5,max:4,step:.5,unit:'cm/s',dp:1,show:Le},
    {key:'Br',label:'B',name:'magnetic field along the axis',min:.1,max:2,step:.1,unit:'T',dp:1,show:Ro},
    {key:'Lr',label:'L',name:'length of the rod',min:.2,max:1.5,step:.1,unit:'m',dp:1,show:Ro},
    {key:'w',label:'ω',name:'angular speed',min:10,max:500,step:1,unit:'rad/s',dp:0,show:Ro}],
  readouts:[
    {key:'emf',label:'ε',name:'induced emf'},
    {key:'I',label:'I',name:'current',show:Ra},{key:'F',label:'F',name:'force of the field on the rod (backwards)',show:Ra},
    {key:'vnow',label:'v now',name:'speed of the rod now',show:Ra},
    {key:'P',label:'Fv = I²R',name:'power you put in and heat in R (energy section, not in the rationalised NCERT)',show:Ra},
    {key:'flux',label:'Φ',name:'flux through the loop',show:Le},{key:'emfMove',label:'ε while crossing',name:'B × (side along the edge) × v',show:Le},
    {key:'T',label:'lasts',name:'how long the emf lasts',show:Le},
    {key:'wv',label:'ω',name:'angular speed',show:Ro},{key:'vend',label:'v at the end',name:'speed of the rod’s outer end, ωL',show:Ro}],
  buttons:[
    {id:'coast',label:p=>'Let go',show:Ra},{id:'push',label:'Push again',show:Ra},
    {id:'side',label:p=>p.side==='long'?'Moving across: the long side':'Moving across: the short side',show:Le},
    {id:'go',label:'Move it out',show:Le},
    {id:'part',label:p=>({rails:'Show: a loop leaving a field',leave:'Show: a spinning rod',rotor:'Show: a rod on rails'})[p.part]}],
  formula:'$$\\varepsilon=Blv,\\qquad \\varepsilon=\\tfrac12B\\omega L^2$$'
};

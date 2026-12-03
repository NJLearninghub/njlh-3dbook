// Data-only control panel for a charge in a magnetic field.
export default {
  intro:'Blue lines are the magnetic field B (pointing right). <b>Green</b>: velocity v. <b>Red</b>: the magnetic force F = q v × B.',
  sliders:[
    {key:'v',label:'v',name:'speed (× 10⁶ m/s)',min:1,max:60,step:.5,unit:'× 10⁶ m/s',dp:1},
    {key:'B',label:'B',name:'magnetic field (mT)',min:.1,max:200,step:.05,unit:'mT',dp:2},
    {key:'th',label:'θ',name:'angle between v and B',min:0,max:180,step:1,unit:'°',dp:0}],
  readouts:[
    {key:'F',label:'F',name:'size of the magnetic force'},
    {key:'r',label:'r',name:'radius of the circle'},
    {key:'T',label:'T',name:'time for one round'},
    {key:'f',label:'f',name:'frequency of revolution'},
    {key:'pitch',label:'pitch',name:'distance moved along B in one round'},
    {key:'KE',label:'KE',name:'kinetic energy (it never changes)'}],
  buttons:[
    {id:'part',label:p=>'Particle: '+(p.part==='e'?'electron':'proton')},
    {id:'restart',label:'Start again'},
    {id:'trail',label:'Path',toggle:'trail'}],
  formula:'$$\\vec F=q\\,\\vec v\\times\\vec B,\\qquad r=\\frac{mv\\sin\\theta}{qB},\\qquad T=\\frac{2\\pi m}{qB}$$'
};

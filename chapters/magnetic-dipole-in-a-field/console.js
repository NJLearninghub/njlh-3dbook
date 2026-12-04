// Data-only control panel for a magnetic dipole in a uniform field.
const Mg=p=>p.mode==='magnet',S=p=>p.mode==='solenoid',E=p=>p.mode==='electric',ME=p=>p.mode!=='electric';
export default {
  intro:'Blue lines: the uniform field. <b>Purple arrow</b>: the dipole moment. <b>Red arrows</b>: the equal and opposite forces on its two ends. The curve above is the energy U against θ.',
  sliders:[
    {key:'th',label:'θ',name:'angle between the dipole moment and the field',min:0,max:360,step:1,unit:'°',dp:0},
    {key:'m',label:'m',name:'magnetic moment of the magnet',min:.01,max:2,step:.001,unit:'A m²',dp:3,show:Mg},
    {key:'B',label:'B',name:'magnetic field',min:.005,max:.3,step:.005,unit:'T',dp:3,show:ME},
    {key:'J',label:'I',name:'moment of inertia (× 10⁻⁶ kg m²)',min:1,max:30,step:.5,unit:'× 10⁻⁶',dp:1,show:Mg},
    {key:'N',label:'N',name:'number of turns',min:100,max:3000,step:100,unit:'',dp:0,show:S},
    {key:'I',label:'I',name:'current in the solenoid',min:-6,max:6,step:.1,unit:'A',dp:1,show:S},
    {key:'A',label:'A',name:'area of cross-section (cm²)',min:.5,max:4,step:.1,unit:'cm²',dp:1,show:S},
    {key:'pE',label:'p',name:'electric dipole moment (× 10⁻⁹ C m)',min:.5,max:10,step:.5,unit:'× 10⁻⁹',dp:1,show:E},
    {key:'E',label:'E',name:'electric field (× 10⁴ N/C)',min:.5,max:10,step:.5,unit:'× 10⁴',dp:1,show:E}],
  readouts:[
    {key:'mom',label:'moment',name:'dipole moment'},
    {key:'tau',label:'τ',name:'torque'},
    {key:'U',label:'U',name:'potential energy'},
    {key:'W',label:'W from 0°',name:'work to turn it slowly from θ = 0 to θ'},
    {key:'F',label:'net F',name:'net force'},
    {key:'T',label:'T theory',name:'period of small swings, 2π√(I/mB)',show:Mg},
    {key:'Tm',label:'T measured',name:'period measured from the swinging needle',show:Mg}],
  buttons:[
    {id:'mode',label:p=>'Show: '+({magnet:'a bar magnet',solenoid:'a solenoid',electric:'an electric dipole'}[p.mode])},
    {id:'release',label:'Let go',show:ME}],
  formula:'$$\\tau=mB\\sin\\theta,\\qquad U=-mB\\cos\\theta,\\qquad T=2\\pi\\sqrt{\\frac{I}{mB}}$$'
};

// Data-only control panel for field lines and the dipole.
export default {
  intro:'The charges float above the page. Blue lines are field lines; arrowheads show the field’s direction. <b>Drag the small probe</b> to read E anywhere.',
  sliders:[
    {key:'q',label:'q',name:'size of the charge q',min:1,max:5,step:.5,unit:'μC',dp:1,show:p=>p.part!=='uniform'},
    {key:'d',label:'2a',name:'distance between the two charges',min:6,max:40,step:1,unit:'cm',dp:0,show:p=>p.part!=='uniform'},
    {key:'rp',label:'r',name:'distance of the probe from the centre',min:10,max:40,step:1,unit:'cm',dp:0,show:p=>p.part!=='uniform'},
    {key:'th',label:'θ',name:'angle between p and E in the uniform field',min:0,max:180,step:1,unit:'°',dp:0,show:p=>p.part==='uniform'},
    {key:'E0',label:'E',name:'strength of the uniform field (× 10⁴ N/C)',min:1,max:10,step:.5,unit:'× 10⁴ N/C',dp:1,show:p=>p.part==='uniform'},
    {key:'P0',label:'p',name:'dipole moment (× 10⁻⁹ C m)',min:1,max:10,step:.5,unit:'× 10⁻⁹ C m',dp:1,show:p=>p.part==='uniform'}],
  readouts:[
    {key:'E',label:'E at probe',unit:'N/C',dp:0,name:'size of the field at the probe',show:p=>p.part!=='uniform'},
    {key:'dir',label:'direction',unit:'° from +x',dp:0,name:'direction of the field at the probe',show:p=>p.part!=='uniform'},
    {key:'pm',label:'p',unit:'C·m',dp:9,name:'dipole moment'},
    {key:'tau',label:'τ',unit:'N·m',dp:6,name:'torque on the dipole in the uniform field',show:p=>p.part==='uniform'},
    {key:'U',label:'U',unit:'J',dp:6,name:'potential energy −pE cos θ',show:p=>p.part==='uniform'},
    {key:'ang',label:'θ now',unit:'°',dp:0,name:'angle between p and E now',show:p=>p.part==='uniform'},
    {key:'Fnet',label:'net force',unit:'N',dp:0,name:'net force on the dipole in a uniform field',show:p=>p.part==='uniform'}],
  buttons:[
    {id:'cfg',show:p=>p.part!=='uniform',label:p=>'Charges: '+({single:'+q',neg:'−q',dipole:'dipole',like:'+q, +q',unequal:'+2q, −q'}[p.cfg]||p.cfg)},
    {id:'flip',label:'± Flip sign',show:p=>p.part!=='uniform'},
    {id:'axis',label:'Probe on axis',show:p=>p.part!=='uniform'&&p.cfg==='dipole'},
    {id:'bisector',label:'Probe on bisector',show:p=>p.part!=='uniform'&&p.cfg==='dipole'},
    {id:'go',label:'▶ Release',show:p=>p.part==='uniform'},
    {id:'view3d',label:'3D lines',toggle:'view3d',show:p=>p.part!=='uniform'},
    {id:'probe',label:'Probe',toggle:'probe',show:p=>p.part!=='uniform'},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:p=>p.part==='uniform'}],
  formula:'$$\\vec E=\\sum\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_i}{r_i^2}\\hat r_i,\\qquad \\vec\\tau=\\vec p\\times\\vec E,\\quad U=-\\vec p\\cdot\\vec E$$'
};

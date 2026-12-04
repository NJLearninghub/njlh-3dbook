// Data-only control panel for rutherford-scattering.
export default {
  intro:'Alpha particles (charge +2e) fly past a gold nucleus (+79e) and are pushed away by the Coulomb force. The <b>orange</b> one is aimed with impact parameter <b>b</b>; the grey ones are a whole beam. Right: how many arrive at each angle.',
  sliders:[
    {key:'b',label:'b',name:'impact parameter: how far off-centre the alpha is aimed',min:0,max:150,step:.5,unit:'fm',dp:1},
    {key:'K',label:'K',name:'kinetic energy of the alpha particle',min:1,max:10,step:.1,unit:'MeV',dp:1},
    {key:'Z',label:'Z',name:'atomic number of the target nucleus',min:2,max:92,step:1,unit:'',dp:0}],
  readouts:[
    {key:'d',label:'d',name:'distance of closest approach, head on'},{key:'th',label:'θ',name:'scattering angle of the orange alpha'},
    {key:'rm',label:'r_min',name:'closest the orange alpha gets'},{key:'b90',label:'b for 90°',name:'impact parameter that gives 90°'}],
  buttons:[{id:'go',label:'Fire / stop'},{id:'headon',label:'Aim head on (b = 0)'},{id:'beam',label:p=>p.beam?'Hide the beam':'Show the beam'}],
  formula:'$$d=\\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K},\\qquad \\tan\\frac{\\theta}{2}=\\frac{d}{2b}$$'
};

// Data-only control panel.
const R=p=>p.mode==='rain',B=p=>p.mode==='boat';
export default {
  intro:'Relative velocity: the velocity of A as seen by B is v<sub>A</sub> − v<sub>B</sub>. East is to the right.',
  sliders:[
    {key:'vr',label:'v_rain',name:'speed of the rain falling down',min:5,max:40,step:1,unit:'m/s',dp:0,show:R},
    {key:'vm',label:'v_person',name:'velocity of the person (+ = east)',min:-15,max:15,step:.5,unit:'m/s',dp:1,show:R},
    {key:'w',label:'wind',name:'wind velocity (+ = east)',min:-15,max:15,step:.5,unit:'m/s',dp:1,show:R},
    {key:'vb',label:'v_b',name:'speed of the boat relative to the water',min:.5,max:10,step:.5,unit:'km/h',dp:1,show:B},
    {key:'vw',label:'v_w',name:'speed of the river',min:0,max:8,step:.5,unit:'km/h',dp:1,show:B},
    {key:'phi',label:'φ',name:'heading upstream from straight across',min:-60,max:80,step:1,unit:'°',dp:0,show:B},
    {key:'W',label:'W',name:'width of the river',min:100,max:2000,step:50,unit:'m',dp:0,show:B}],
  readouts:[
    {key:'dir',label:'hold the umbrella',show:R},{key:'th',label:'angle θ',show:R},{key:'rel',label:'rain speed seen by the person',show:R},
    {key:'tc',label:'time to cross',show:B},{key:'drift',label:'lands',show:B},{key:'vg',label:'speed over the ground',show:B},
    {key:'tmin',label:'shortest time (head across)',show:B},{key:'pz',label:'heading for no drift',show:B}],
  buttons:[
    {id:'mode',label:p=>R(p)?'Next: boat in a river':'Back to the rain'},
    {id:'frame',label:p=>p.frame==='man'?'See it from the ground':'See it as the person does',show:R}],
  formula:'$$\\vec v_{AB}=\\vec v_A-\\vec v_B,\\qquad \\tan\\theta=\\frac{v_{person}}{v_{rain}},\\qquad t=\\frac{W}{v_b\\cos\\varphi},\\qquad \\sin\\varphi_0=\\frac{v_w}{v_b}$$'
};

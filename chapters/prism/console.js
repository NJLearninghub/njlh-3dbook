// Data-only control panel for prism.
export default {
  intro:'The <b>orange</b> ray is traced through the prism with Snell’s law at each face. The faint dashed line carries on where the ray would have gone; the angle between them is the deviation δ. Right: δ against i for this prism.',
  sliders:[
    {key:'i',label:'i',name:'angle of incidence',min:0,max:89.9,step:.1,unit:'°',dp:1},
    {key:'A',label:'A',name:'angle of the prism',min:5,max:80,step:.5,unit:'°',dp:1},
    {key:'n',label:'n',name:'refractive index of the glass',min:1.34,max:1.9,step:.001,unit:'',dp:3,show:p=>!p.white}],
  readouts:[
    {key:'r1',label:'r₁',name:'angle of refraction at the first face'},{key:'r2',label:'r₂',name:'angle at the second face, inside'},
    {key:'e',label:'e',name:'angle of emergence'},{key:'d',label:'δ',name:'angle of deviation'},
    {key:'dm',label:'Dm',name:'angle of minimum deviation'},{key:'im',label:'i at Dm',name:'angle of incidence at minimum deviation'},
    {key:'nb',label:'n from Dm',name:'refractive index found from A and Dm'},{key:'thin',label:'(n − 1)A',name:'thin-prism deviation'},
    {key:'dr',label:'δ red',name:'deviation of red light',show:p=>p.white},{key:'dv',label:'δ violet',name:'deviation of violet light',show:p=>p.white},{key:'disp',label:'spread',name:'angle between violet and red',show:p=>p.white}],
  buttons:[
    {id:'go',label:'Sweep i / pause'},{id:'min',label:'Go to minimum deviation'},
    {id:'white',label:p=>p.white?'Use one colour':'Use white light'},
    {id:'water',label:p=>p.nm>1?'Take the prism out of water':'Put the prism in water'}],
  formula:'$$\\delta=i+e-A,\\quad r_1+r_2=A,\\quad n=\\frac{\\sin\\frac{A+D_m}{2}}{\\sin\\frac A2}$$'
};

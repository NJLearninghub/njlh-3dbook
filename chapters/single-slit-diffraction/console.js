// Data-only control panel for single-slit-diffraction.
export default {
  intro:'Plane waves pass through one narrow slit of width <b>a</b> and spread out. The dashed <b>green</b> lines go to the first dark points. On the right: the screen face on, and the intensity I(y).',
  sliders:[
    {key:'a',label:'a',name:'width of the slit',min:.05,max:1,step:.01,unit:'mm',dp:2},
    {key:'lam',label:'λ',name:'wavelength',min:380,max:750,step:1,unit:'nm',dp:0},
    {key:'D',label:'D',name:'distance from the slit to the screen',min:.5,max:2,step:.05,unit:'m',dp:2},
    {key:'yp',label:'y',name:'height of the probe P on the screen',min:-15,max:15,step:.01,unit:'mm',dp:2},
    {key:'d',label:'d',name:'distance between the two slits',min:.2,max:2,step:.05,unit:'mm',dp:2,show:p=>!!p.two}],
  readouts:[
    {key:'y1',label:'y₁',name:'first minimum, λD/a'},{key:'w',label:'central max',name:'width of the central maximum, 2λD/a'},
    {key:'t1',label:'θ₁',name:'angle of the first minimum (sin θ₁ = λ/a)'},{key:'edge',label:'a·y/(Dλ)',name:'path difference between the slit’s edges, in wavelengths'},
    {key:'ip',label:'I/I₀',name:'intensity at P, as a fraction of the central peak'},{key:'ord',label:'at P',name:'what is at P'},
    {key:'nIn',label:'inside central max',name:'Young’s fringe widths inside the central maximum',show:p=>!!p.two}],
  buttons:[{id:'go',label:'Move the waves / stop'},{id:'zoom',label:p=>p.span===5?'Zoom out to ±15 mm':'Zoom in to ±5 mm'},{id:'two',label:p=>p.two?'Back to one slit':'Use two such slits'}],
  formula:'$$a\\sin\\theta_n=n\\lambda\\ (\\text{minima}),\\qquad \\text{central maximum}=\\frac{2\\lambda D}{a}$$'
};

// Data-only control panel for youngs-double-slit.
export default {
  intro:'Light from one source <b>S</b> reaches two narrow slits <b>S₁</b> and <b>S₂</b>, so they act as two <b>coherent</b> sources. On the right is the screen face on and the intensity graph. Move the red probe <b>P</b> to compare the two paths.',
  sliders:[
    {key:'lam',label:'λ',name:'wavelength in air',min:380,max:750,step:1,unit:'nm',dp:0},
    {key:'d',label:'d',name:'distance between the slits',min:.1,max:2,step:.01,unit:'mm',dp:2},
    {key:'D',label:'D',name:'distance from the slits to the screen',min:.5,max:2,step:.05,unit:'m',dp:2},
    {key:'yp',label:'y',name:'height of the probe P above the centre of the screen',min:-15,max:15,step:.01,unit:'mm',dp:2}],
  readouts:[
    {key:'beta',label:'β',name:'fringe width λ′D/d'},{key:'theta',label:'θ',name:'angular width of a fringe λ′/d'},
    {key:'lamE',label:'λ′',name:'wavelength in the medium',show:p=>p.med==='water'},
    {key:'dp',label:'Δ',name:'path difference S₂P − S₁P'},{key:'dpl',label:'Δ/λ′',name:'path difference in wavelengths'},
    {key:'ip',label:'I at P',name:'intensity at P (one slit alone gives I₀)'},{key:'ord',label:'at P',name:'what is at P'},
    {key:'n',label:'fringes',name:'bright fringes on the drawn screen'}],
  buttons:[{id:'go',label:'Move the waves / stop'},{id:'zoom',label:p=>p.span===5?'Zoom out to ±15 mm':'Zoom in to ±5 mm'},
    {id:'water',label:p=>p.med==='water'?'Take it out of water':'Put it all in water'},{id:'white',label:p=>p.white?'Back to one colour':'Use white light'},
    {id:'one',label:p=>p.one?'Uncover the slit':'Cover one slit'}],
  formula:'$$\\Delta=\\frac{d\\,y}{D},\\qquad \\beta=\\frac{\\lambda D}{d},\\qquad I=4I_0\\cos^2\\!\\left(\\frac{\\pi\\Delta}{\\lambda}\\right)$$'
};

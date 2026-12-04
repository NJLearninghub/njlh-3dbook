// Data-only control panel for huygens-wavefronts.
export default {
  intro:'An <b>orange</b> plane wavefront meets the surface. Each point it touches sends out a <b>purple</b> secondary wavelet. The <b>green</b> line touching all the wavelets is the refracted wavefront (<b>blue</b> for reflection). Drag τ/T or press Play to run time.',
  sliders:[
    {key:'tau',label:'τ/T',name:'time, as a fraction of the time the wave takes to cross AC',min:0,max:1,step:.01,unit:'',dp:2},
    {key:'i',label:'i',name:'angle of incidence',min:0,max:80,step:.5,unit:'°',dp:1},
    {key:'n1',label:'n₁',name:'refractive index of medium 1 (top)',min:1,max:2,step:.01,unit:'',dp:2},
    {key:'n2',label:'n₂',name:'refractive index of medium 2 (bottom)',min:1,max:2,step:.01,unit:'',dp:2},
    {key:'lam',label:'λ₁',name:'wavelength in medium 1',min:380,max:750,step:1,unit:'nm',dp:0}],
  readouts:[
    {key:'r',label:'r',name:'angle of the new ray from the normal'},{key:'ratio',label:'sin i / sin r',name:'ratio of the sines',show:p=>p.part==='refr'},
    {key:'vr',label:'v₁/v₂',name:'ratio of the speeds',show:p=>p.part==='refr'},
    {key:'v1',label:'v₁',name:'speed in medium 1'},{key:'v2',label:'v₂',name:'speed in medium 2',show:p=>p.part==='refr'},
    {key:'l1',label:'λ₁',name:'wavelength in medium 1'},{key:'l2',label:'λ′',name:'wavelength of the new wave'},
    {key:'f',label:'ν',name:'frequency (the same in both)'},{key:'ic',label:'ic',name:'critical angle',show:p=>p.n1>p.n2}],
  buttons:[{id:'go',label:'Run time / pause'},{id:'part',label:p=>p.part==='refl'?'Show refraction':'Show reflection'},{id:'swap',label:'Swap the two media'}],
  formula:'$$\\frac{\\sin i}{\\sin r}=\\frac{v_1}{v_2}=\\frac{n_2}{n_1},\\qquad \\lambda_2=\\lambda_1\\frac{v_2}{v_1},\\qquad \\nu \\text{ unchanged}$$'
};

// Data-only control panel for refraction-and-tir.
const S=p=>p.part==='snell',Dp=p=>p.part==='depth',F=p=>p.part==='fibre';
export default {
  intro:'<b>Orange</b>: the incoming ray. <b>Green</b>: refracted. <b>Red</b>: reflected (bold when all the light is reflected). Angles are measured from the normal and drawn to scale.',
  sliders:[
    {key:'i',label:'i',name:'angle of incidence',min:0,max:89.9,step:.1,unit:'°',dp:1,show:S},
    {key:'n1',label:'n₁',name:'refractive index of the upper medium',min:1,max:2.5,step:.01,unit:'',dp:2,show:S},
    {key:'n2',label:'n₂',name:'refractive index of the lower medium',min:1,max:2.5,step:.01,unit:'',dp:2,show:S},
    {key:'H',label:'h',name:'real depth of the liquid',min:5,max:100,step:.5,unit:'cm',dp:1,show:Dp},
    {key:'n',label:'n',name:'refractive index of the liquid',min:1,max:2.5,step:.01,unit:'',dp:2,show:Dp},
    {key:'view',label:'view',name:'viewing angle from the vertical (0 = straight down)',min:0,max:70,step:1,unit:'°',dp:0,show:p=>Dp(p)&&!p.cone},
    {key:'th',label:'θ',name:'angle of the ray entering the fibre',min:0,max:89,step:.5,unit:'°',dp:1,show:F},
    {key:'nc',label:'n core',name:'refractive index of the core',min:1.3,max:2,step:.01,unit:'',dp:2,show:F},
    {key:'ncl',label:'n clad',name:'refractive index of the cladding',min:1,max:2,step:.01,unit:'',dp:2,show:F}],
  readouts:[
    {key:'n21',label:'n₂₁',name:'refractive index of medium 2 with respect to medium 1',show:S},{key:'r',label:'r',name:'angle of refraction',show:p=>!Dp(p)},
    {key:'ic',label:'ic',name:'critical angle'},
    {key:'hp',label:'h′',name:'apparent depth, seen from straight above',show:Dp},{key:'rise',label:'raised by',name:'how far the bottom seems raised',show:Dp},
    {key:'hv',label:'h′ at angle',name:'apparent depth at the viewing angle',show:Dp},{key:'cr',label:'circle radius',name:'radius of the circle light escapes through',show:Dp},{key:'area',label:'area',name:'area light escapes through',show:Dp},
    {key:'wall',label:'wall angle',name:'angle at which the ray meets the core wall',show:F},{key:'acc',label:'accepted θ',name:'range of entry angles that stay trapped',show:F}],
  buttons:[
    {id:'go',label:'Sweep i / pause',show:S},{id:'swap',label:'Swap the two media',show:S},
    {id:'cone',label:p=>p.cone?'Show the coin':'Put a lamp at the bottom',show:Dp},
    {id:'part',label:p=>({snell:'Show: apparent depth',depth:'Show: optical fibre',fibre:'Show: Snell’s law'})[p.part]}],
  formula:'$$n_1\\sin i=n_2\\sin r,\\qquad \\sin i_c=\\frac{1}{n},\\qquad h\'=\\frac hn$$'
};

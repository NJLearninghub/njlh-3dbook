// Data-only control panel for mirrors-and-lenses.
const L=p=>p.kind==='cl'||p.kind==='dl';
export default {
  intro:'Drag the <b>purple candle</b> (the object) along the axis. Rays from its flame tip: <b>orange</b> parallel to the axis, <b>green</b> through the pole or optical centre, <b>blue</b> through or towards the focus. <b>Red candle</b>: the image, upside down when inverted. Dashed lines lead back to a virtual image.',
  sliders:[
    {key:'u',label:'|u|',name:'object distance',min:1,max:100,step:.5,unit:'cm',dp:1},
    {key:'f',label:'|f|',name:'focal length',min:2,max:60,step:.5,unit:'cm',dp:1,show:p=>!(L(p)&&p.maker)},
    {key:'h',label:'h',name:'object height',min:.5,max:5,step:.1,unit:'cm',dp:1},
    {key:'n',label:'n',name:'refractive index of the glass',min:1.3,max:2,step:.01,unit:'',dp:2,show:p=>L(p)&&p.maker},
    {key:'R',label:'R',name:'radius of each face',min:5,max:60,step:.5,unit:'cm',dp:1,show:p=>L(p)&&p.maker},
    {key:'f2',label:'f₂',name:'second lens in contact (0 = none)',min:-60,max:60,step:1,unit:'cm',dp:0,show:L}],
  readouts:[
    {key:'fs',label:'f',name:'focal length with its sign'},{key:'R',label:'R',name:'radius of curvature',show:p=>!L(p)},
    {key:'P',label:'P',name:'power',show:L},{key:'Fc',label:'F',name:'focal length of the pair',show:p=>L(p)&&p.f2!==0},
    {key:'u',label:'u',name:'object distance with its sign'},{key:'v',label:'v',name:'image distance with its sign'},
    {key:'m',label:'m',name:'magnification'},{key:'hi',label:'h′',name:'image height'},{key:'nat',label:'image',name:'nature of the image'}],
  buttons:[
    {id:'go',label:'Walk the object in / pause'},
    {id:'kind',label:p=>({cm:'Switch to: convex mirror',vm:'Switch to: convex lens',cl:'Switch to: concave lens',dl:'Switch to: concave mirror'})[p.kind]},
    {id:'maker',label:p=>p.maker?'Set f directly':'Set f from n and R',show:L}],
  formula:'$$\\text{mirror: }\\frac1v+\\frac1u=\\frac1f,\\ m=-\\frac vu\\qquad \\text{lens: }\\frac1v-\\frac1u=\\frac1f,\\ m=\\frac vu$$'
};

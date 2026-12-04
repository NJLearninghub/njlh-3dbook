// Data-only control panel for microscope-and-telescope.
const S=p=>p.part==='simple',C=p=>p.part==='compound',T=p=>p.part==='telescope';
export default {
  intro:'Rays from the flame tip of the <b>purple</b> candle (or, for the telescope, from a very far object, so they arrive parallel) are traced through each lens. <b>Red</b>: the images, upside down when inverted. Dashed lines lead back to a virtual image. Switch between the simple microscope, the compound microscope and the telescope.',
  sliders:[
    {key:'f',label:'f',name:'focal length of the lens',min:2.5,max:15,step:.25,unit:'cm',dp:2,show:S},
    {key:'fo',label:'fo',name:'focal length of the objective',min:1,max:4,step:.05,unit:'cm',dp:2,show:C},
    {key:'fe',label:'fe',name:'focal length of the eyepiece',min:2,max:10,step:.05,unit:'cm',dp:2,show:C},
    {key:'s',label:'s',name:'distance between objective and eyepiece',min:9,max:20,step:.25,unit:'cm',dp:2,show:C},
    {key:'Fo',label:'fo',name:'focal length of the objective',min:50,max:200,step:1,unit:'cm',dp:0,show:T},
    {key:'Fe',label:'fe',name:'focal length of the eyepiece',min:2,max:12,step:.5,unit:'cm',dp:1,show:T},
    {key:'al',label:'α',name:'angle the far object makes at the objective',min:.2,max:1,step:.05,unit:'°',dp:2,show:T}],
  readouts:[
    {key:'u',label:'u',name:'object distance from the lens',show:S},
    {key:'uo',label:'uo',name:'object distance from the objective',show:C},{key:'vo',label:'vo',name:'first image distance from the objective',show:C},
    {key:'ue',label:'ue',name:'first image distance from the eyepiece',show:C},{key:'L',label:'L',name:'tube length: distance between Fo′ and Fe',show:C},
    {key:'mo',label:'mo',name:'magnification by the objective',show:C},{key:'me',label:'me',name:'magnification by the eyepiece',show:C},
    {key:'m',label:'m',name:'magnifying power'},
    {key:'len',label:'length',name:'distance between the two lenses',show:T},{key:'be',label:'β',name:'angle of the final image at the eye',show:T},
    {key:'moon',label:'Moon image',name:'size of the Moon’s image made by this objective',show:T},
    {key:'img',label:'final image',name:'where the final image is'}],
  buttons:[
    {id:'go',label:p=>S(p)?'Shorten f / pause':C(p)?'Pull the lenses apart / pause':'Shorten fe / pause'},
    {id:'fin',label:p=>p.fin==='near'?'Final image at infinity':'Final image at 25 cm'},
    {id:'part',label:p=>({simple:'Switch to: compound microscope',compound:'Switch to: telescope',telescope:'Switch to: simple microscope'})[p.part]}],
  formula:'$$m_{\\text{simple}}=1+\\frac Df,\\quad m_{\\text{compound}}\\approx\\frac L{f_o}\\cdot\\frac D{f_e},\\quad m_{\\text{telescope}}=\\frac{f_o}{f_e}$$'
};

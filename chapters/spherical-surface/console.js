// Data-only control panel.
const curved=p=>p.shape!=='flat';
export default {
  intro:'Light goes left to right, from medium 1 (index n₁) into medium 2 (n₂). <b>Purple candle</b>: the object. Rays from its flame tip: <b>orange</b> parallel to the axis, <b>green</b> through the pole, <b>blue</b> along the radius through the centre of curvature C (it crosses the surface along the normal, so it does not bend). <b>Red candle</b>: the image.',
  sliders:[
    {key:'u',label:'|u|',name:'object distance',min:5,max:150,step:1,unit:'cm',dp:0},
    {key:'R',label:'|R|',name:'radius of curvature',min:5,max:80,step:1,unit:'cm',dp:0,show:curved},
    {key:'n1',label:'n₁',name:'refractive index on the object’s side',min:1,max:2,step:.01,unit:'',dp:2},
    {key:'n2',label:'n₂',name:'refractive index past the surface',min:1,max:2,step:.01,unit:'',dp:2},
    {key:'h',label:'h',name:'object height',min:.5,max:5,step:.1,unit:'cm',dp:1}],
  readouts:[
    {key:'md',label:'media'},{key:'R',label:'R',name:'radius of curvature with its sign'},{key:'u',label:'u'},{key:'v',label:'v'},{key:'nat',label:'image'},
    {key:'m',label:'m = n₁v/(n₂u)',name:'magnification (JEE extra)'},{key:'f1',label:'first focus',show:curved},{key:'f2',label:'second focus',show:curved}],
  buttons:[
    {id:'shape',label:p=>({convex:'Surface: convex → concave',concave:'Surface: concave → flat',flat:'Surface: flat → convex'})[p.shape]},
    {id:'swap',label:'Swap the two media'}],
  formula:'$$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$$<p class="note">NCERT Eq. (9.15). Distances from the pole, positive in the direction the light travels. Paraxial rays only.</p>'
};

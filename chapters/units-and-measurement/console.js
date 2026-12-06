// Data-only control panel.
const Vn=p=>p.mode==='vernier',Sc=p=>p.mode==='screw',Pd=p=>p.mode==='pendulum';
export default {
  intro:'Read the instruments the way you would in the lab. Zoom in on the scales: they are drawn to scale.',
  sliders:[
    {key:'D',label:'D',name:'true diameter of the cylinder',min:5,max:30,step:.1,unit:'mm',dp:1,show:Vn},
    {key:'zero',label:'zero error',name:'reading with the jaws closed',min:-.5,max:.5,step:.1,unit:'mm',dp:1,show:Vn},
    {key:'h',label:'h',name:'height of the cylinder',min:1,max:12,step:.1,unit:'cm',dp:1,show:Vn},
    {key:'d',label:'d',name:'true diameter of the wire',min:.05,max:4.9,step:.01,unit:'mm',dp:2,show:Sc},
    {key:'l',label:'l',name:'length of the pendulum',min:.25,max:2,step:.05,unit:'m',dp:2,show:Pd},
    {key:'m',label:'m',name:'mass of the bob',min:.05,max:1,step:.05,unit:'kg',dp:2,show:Pd},
    {key:'g',label:'g',name:'acceleration due to gravity',min:1.6,max:25,step:.1,unit:'m/s²',dp:1,show:Pd}],
  readouts:[
    {key:'lc',label:'least count',show:Vn},{key:'msr',label:'main scale reading',show:Vn},{key:'n',label:'vernier line that matches',show:Vn},
    {key:'obs',label:'observed reading',show:Vn},{key:'zr',label:'zero error',show:p=>Vn(p)&&p.zero!==0},{key:'corr',label:'corrected reading',show:Vn},
    {key:'sf',label:'significant figures',show:Vn},{key:'vol',label:'volume πD²h/4',show:Vn},
    {key:'lcs',label:'least count',show:Sc},{key:'lin',label:'sleeve reading',show:Sc},{key:'cn',label:'thimble division on the line',show:Sc},
    {key:'obsS',label:'reading',show:Sc},{key:'sfs',label:'significant figures',show:Sc},
    {key:'T',label:'period T',show:Pd},{key:'k',label:'T ÷ √(l/g)',show:Pd}],
  buttons:[{id:'mode',label:p=>({vernier:'Next: screw gauge',screw:'Next: pendulum',pendulum:'Next: vernier caliper'}[p.mode])}],
  formula:'$$\\text{LC}_{\\text{vernier}}=1\\,\\text{MSD}-1\\,\\text{VSD},\\qquad \\text{LC}_{\\text{screw}}=\\frac{\\text{pitch}}{\\text{number of divisions}},\\qquad [T]=[L]^a[M]^b[LT^{-2}]^c$$'
};

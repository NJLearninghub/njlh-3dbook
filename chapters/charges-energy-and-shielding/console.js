// Data-only control panel.
const S=p=>p.mode==='system',H=p=>p.mode==='shield';
export default {
  intro:'Red balls are positive charges, blue are negative. On the second board, a hollow metal tube sits in a uniform electric field.',
  sliders:[
    {key:'n',label:'n',name:'number of charges',min:2,max:4,step:1,unit:'',dp:0,show:S},
    {key:'a',label:'a',name:'side of the shape (distance between neighbours)',min:2,max:30,step:1,unit:'cm',dp:0,show:S},
    {key:'q1',label:'q_1',name:'charge 1',min:-10,max:10,step:1,unit:'μC',dp:0,show:S},
    {key:'q2',label:'q_2',name:'charge 2',min:-10,max:10,step:1,unit:'μC',dp:0,show:S},
    {key:'q3',label:'q_3',name:'charge 3',min:-10,max:10,step:1,unit:'μC',dp:0,show:p=>S(p)&&p.n>=3},
    {key:'q4',label:'q_4',name:'charge 4',min:-10,max:10,step:1,unit:'μC',dp:0,show:p=>S(p)&&p.n>=4},
    {key:'E0',label:'E_0',name:'outside field far from the tube',min:1000,max:50000,step:1000,unit:'N/C',dp:0,show:H},
    {key:'pr',label:'r/R',name:'probe distance from the centre, in tube radii',min:0,max:3,step:.05,unit:'',dp:2,show:H}],
  readouts:[
    {key:'W',label:'work for each charge',show:S},{key:'Us',label:'work done so far',show:S},{key:'U',label:'total U',show:S},
    {key:'Ep',label:'E at the probe',show:H},{key:'Es',label:'E just outside, facing the field',show:H},{key:'sg',label:'largest induced σ',show:H},
    {key:'note',label:'what it means'}],
  buttons:[
    {id:'mode',label:p=>S(p)?'Next: shielding':'Back to the charges'},
    {id:'bring',label:p=>p.k>=p.n?'Start again from empty space':'Bring in the next charge',show:S},
    {id:'rev',label:p=>p.rev?'Bring them in the first order':'Bring them in the reverse order',show:S},
    {id:'cond',label:'Metal tube',toggle:'cond',show:H}],
  formula:'$$U=\\frac{1}{4\\pi\\varepsilon_0}\\sum_{\\text{pairs}}\\frac{q_iq_j}{r_{ij}},\\qquad E_{\\text{inside conductor}}=0,\\qquad E_{\\text{just outside}}=\\frac{\\sigma}{\\varepsilon_0}\\hat n$$'
};

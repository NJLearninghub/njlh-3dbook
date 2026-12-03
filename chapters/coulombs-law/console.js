// Data-only control panel for Coulomb's law and superposition.
export default {
  intro:'Charges sit on a table. <b>Drag the balls</b> or use the sliders. Green arrows are forces, drawn to scale (see the scale bar).',
  sliders:[
    {key:'q1',label:'q₁',name:'charge q1',min:-5,max:5,step:.5,unit:'μC',dp:1},
    {key:'q2',label:'q₂',name:'charge q2',min:-5,max:5,step:.5,unit:'μC',dp:1},
    {key:'q3',label:'q₃',name:'charge q3 (the third charge)',min:-5,max:5,step:.5,unit:'μC',dp:1,show:p=>p.n===3},
    {key:'r12',label:'r',name:'distance between q1 and q2',min:4,max:40,step:1,unit:'cm',dp:0},
    {key:'K',label:'K',name:'dielectric constant of the medium (1 = vacuum)',min:1,max:80,step:1,unit:'',dp:0}],
  readouts:[
    {key:'F12',label:'F (q₁, q₂)',unit:'N',dp:3,name:'size of the force between q1 and q2'},
    {key:'r12',label:'r₁₂',unit:'cm',dp:1,name:'distance between q1 and q2'},
    {key:'kind',label:'q₁ and q₂',unit:'',name:'repel or attract'},
    {key:'F13',label:'F₁₃ on q₃',unit:'N',dp:3,name:'force on q3 due to q1',show:p=>p.n===3},
    {key:'F23',label:'F₂₃ on q₃',unit:'N',dp:3,name:'force on q3 due to q2',show:p=>p.n===3},
    {key:'Fn',label:'net on q₃',unit:'N',dp:3,name:'net force on q3, vector sum',show:p=>p.n===3},
    {key:'sum',label:'F₁₃ + F₂₃',unit:'N',dp:3,name:'plain sum of the two sizes, for comparison',show:p=>p.n===3}],
  buttons:[
    {id:'n',label:p=>p.n===3?'Charges: three':'Charges: two'},
    {id:'flip',label:'± Flip q₂'},
    {id:'reset',label:'↺ Reset places'},
    {id:'lines',label:'Distances',toggle:'lines'},
    {id:'parallel',label:'Parallelogram',toggle:'parallel'}],
  formula:'$$F=\\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q_1q_2}{r^2},\\qquad \\vec F_3=\\vec F_{13}+\\vec F_{23}$$'
};

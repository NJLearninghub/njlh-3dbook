// Data-only control panel for the potential hill.
export default {
  intro:'The height of the surface is the potential V (squeezed near the charges so the peaks fit). Rings are <b>equipotentials</b>; floor lines are field lines. <b>Drag the yellow probe P.</b>',
  sliders:[
    {key:'q1',label:'q₁',name:'charge q₁ (μC)',min:-5,max:5,step:.01,unit:'μC',dp:2},
    {key:'q2',label:'q₂',name:'charge q₂ (μC)',min:-.2,max:.2,step:.01,unit:'μC',dp:2,show:p=>p.cfg==='pair'},
    {key:'d',label:'d',name:'distance between the charges (or the hexagon’s side)',min:6,max:24,step:1,unit:'cm',dp:0,show:p=>p.cfg!=='single'},
    {key:'q0',label:'q₀',name:'test charge carried along the path (nC)',min:-5,max:5,step:.5,unit:'nC',dp:1}],
  readouts:[
    {key:'V',label:'V at P',unit:'V',name:'potential at the probe'},
    {key:'E',label:'|E| at P',unit:'N/C',name:'size of the field at the probe'},
    {key:'U',label:'q₀V',unit:'J',name:'work to bring q₀ from infinity to P'},
    {key:'Wab',label:'q₀(V_B − V_A)',unit:'J',name:'work to carry q₀ from A to B'},
    {key:'W',label:'W so far',unit:'J',name:'work done so far along the path'},
    {key:'Us',label:'U of charges',unit:'J',name:'potential energy of the system of fixed charges'}],
  buttons:[
    {id:'cfg',label:p=>'Charges: '+({single:'one',dipole:'+q, −q',pair:'q₁, q₂',hex:'hexagon'}[p.cfg]||p.cfg)},
    {id:'zero',label:'Zero points',show:p=>p.cfg==='pair'},
    {id:'go',label:p=>'▶ Path '+p.path},
    {id:'swap',label:'Other path'},
    {id:'lines',label:'Field lines',toggle:'lines'},
    {id:'contours',label:'Equipotentials',toggle:'contours'}],
  formula:'$$V=\\sum_i\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_i}{r_i},\\qquad E=-\\frac{dV}{dr},\\qquad W_{A\\to B}=q_0(V_B-V_A)$$'
};

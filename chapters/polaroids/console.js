// Data-only control panel for polaroids.
export default {
  intro:'Light from the lamp is <b>unpolarised</b>: its electric field (<b>orange</b>) keeps changing direction. Each polaroid passes only the part along its <b>pass axis</b> (dark bar). Turn P2, or put a third sheet P3 in the middle.',
  sliders:[
    {key:'th',label:'θ',name:'angle between the pass axes of P1 and P2',min:0,max:360,step:1,unit:'°',dp:0},
    {key:'th3',label:'θ₃',name:'angle of the middle sheet P3 from P1',min:0,max:180,step:1,unit:'°',dp:0,show:p=>!!p.mid}],
  readouts:[
    {key:'i1',label:'after P1',name:'intensity after the first polaroid'},{key:'i3',label:'after P3',name:'intensity after the middle sheet',show:p=>!!p.mid},
    {key:'out',label:'after P2',name:'intensity coming out of P2'},{key:'pc',label:'of I₀',name:'percentage of the lamp’s intensity'},{key:'rel',label:'I/I₁',name:'fraction of the light leaving P1'}],
  buttons:[{id:'go',label:p=>p.mid?'Turn P3 / stop':'Turn P2 / stop'},{id:'cross',label:'Cross P1 and P2'},{id:'mid',label:p=>p.mid?'Take P3 out':'Put P3 in the middle'}],
  formula:'$$I_1=\\frac{I_0}{2},\\qquad I=I_1\\cos^2\\theta,\\qquad I_{\\text{crossed, with }P_3}=\\frac{I_1}{4}\\sin^2 2\\theta_3$$'
};

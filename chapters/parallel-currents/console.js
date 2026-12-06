// Data-only control panel.
export default {
  intro:'Two long straight wires carry currents I<sub>a</sub> and I<sub>b</sub>. Blue rings are the field of wire a; red arrows are the forces on the wires.',
  sliders:[
    {key:'Ia',label:'I_a',name:'current in wire a',min:.5,max:50,step:.5,unit:'A',dp:1},
    {key:'Ib',label:'I_b',name:'current in wire b',min:.5,max:50,step:.5,unit:'A',dp:1},
    {key:'d',label:'d',name:'distance between the wires',min:1,max:100,step:.5,unit:'cm',dp:1},
    {key:'L',label:'L',name:'length of wire b you look at',min:1,max:100,step:1,unit:'cm',dp:0}],
  readouts:[
    {key:'kind',label:'the wires'},{key:'Ba',label:'B of a at b'},{key:'Bb',label:'B of b at a'},
    {key:'f',label:'force per metre'},{key:'F',label:'force on L'}],
  buttons:[
    {id:'flip',label:p=>p.same?'Reverse the current in b':'Make the currents the same way'},
    {id:'lines',label:'Field of a',toggle:'lines'}],
  formula:'$$B_a=\\frac{\\mu_0I_a}{2\\pi d},\\qquad \\frac{F}{L}=\\frac{\\mu_0I_aI_b}{2\\pi d}$$<p class="note">Like currents attract, unlike currents repel.</p>'
};

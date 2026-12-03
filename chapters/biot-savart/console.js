// Data-only control panel for the Biot–Savart lab.
const W=p=>p.mode==='wire',Lp=p=>p.mode==='loop',S=p=>p.mode==='solenoid';
export default {
  intro:'Blue lines are magnetic field lines; small cones show their direction. The <b>yellow probe</b> shows B at one point; the curve at the top is B along the line the probe moves on.',
  sliders:[
    {key:'I',label:'I',name:'current',min:.1,max:40,step:.1,unit:'A',dp:1},
    {key:'d',label:'d',name:'distance from the wire',min:2,max:40,step:.5,unit:'cm',dp:1,show:W},
    {key:'N',label:'N',name:'number of turns',min:1,max:200,step:1,unit:'',dp:0,show:Lp},
    {key:'R',label:'R',name:'radius of the coil',min:2,max:16,step:.5,unit:'cm',dp:1,show:Lp},
    {key:'x',label:'x',name:'distance along the axis from the centre',min:-40,max:40,step:.5,unit:'cm',dp:1,show:Lp},
    {key:'n',label:'n',name:'turns per metre',min:100,max:5000,step:50,unit:'/m',dp:0,show:S},
    {key:'xs',label:'x',name:'distance along the axis from the middle (the solenoid runs from −40 to 40 cm)',min:-80,max:80,step:.5,unit:'cm',dp:1,show:S}],
  readouts:[
    {key:'B',label:'B at probe',name:'field at the probe'},
    {key:'B0',label:'B at centre',name:'field at the centre of the coil',show:Lp},
    {key:'inside',label:'μ₀nI',name:'field inside a long solenoid',show:S},
    {key:'ratio',label:'ratio',name:'B at the probe divided by the centre (or inside) value',show:p=>!W(p)},
    {key:'m',label:'m = NIA',name:'magnetic moment of the coil',show:Lp},
    {key:'dip',label:'dipole formula',name:'μ₀m/2πx³, the far-away value',show:Lp}],
  buttons:[
    {id:'mode',label:p=>'Current in: '+({wire:'a straight wire',loop:'a circular coil',solenoid:'a solenoid'}[p.mode])},
    {id:'lines',label:'Field lines',toggle:'lines'}],
  formula:'$$d\\vec B=\\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec l\\times\\hat r}{r^2},\\qquad B_{centre}=\\frac{\\mu_0NI}{2R},\\qquad B_{solenoid}=\\mu_0 nI$$'
};

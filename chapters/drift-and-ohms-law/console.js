// Data-only control panel for electron drift.
export default {
  intro:'A piece of metal wire seen from inside. <b>Blue</b>: free electrons; <b>grey</b>: ions; <b>yellow</b>: one electron you can follow. Not to scale: time is slowed enormously and the drift is drawn larger.',
  sliders:[
    {key:'V',label:'V',name:'voltage across the wire',min:0,max:2,step:.005,unit:'V',dp:3},
    {key:'l',label:'l',name:'length of the wire',min:.5,max:20,step:.5,unit:'m',dp:1},
    {key:'A',label:'A',name:'cross-section area',min:.05,max:1,step:.05,unit:'mm²',dp:2},
    {key:'T',label:'T',name:'temperature',min:-50,max:300,step:5,unit:'°C',dp:0}],
  readouts:[
    {key:'R',label:'R',unit:'Ω',name:'resistance'},
    {key:'I',label:'I',unit:'A',name:'current'},
    {key:'E',label:'E',unit:'V/m',name:'field inside the wire'},
    {key:'vd',label:'v_d',unit:'m/s',name:'drift speed'},
    {key:'tau',label:'τ',unit:'s',name:'relaxation time (average time between collisions)'},
    {key:'rho',label:'ρ',unit:'Ω m',name:'resistivity'}],
  buttons:[
    {id:'mat',label:p=>'Metal: '+({cu:'copper',al:'aluminium',ag:'silver'}[p.mat]||p.mat)},
    {id:'trail',label:'Yellow path',toggle:'trail'}],
  formula:'$$v_d=\\frac{eE}{m}\\tau,\\qquad I=neAv_d,\\qquad R=\\rho\\frac{l}{A}$$'
};

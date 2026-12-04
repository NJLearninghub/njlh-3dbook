// Data-only control panel for pn-junction.
export default {
  intro:'A silicon p–n junction: the <b>p</b> side has holes (rings), the <b>n</b> side free electrons (blue). Connect a battery either way round and watch the depletion layer and the current.',
  sliders:[{key:'V',label:'V',name:'battery voltage (+ forward, − reverse)',min:-5,max:.75,step:.01,unit:'V',dp:2}],
  readouts:[{key:'bias',label:'bias',name:'how the battery is connected'},{key:'bar',label:'barrier',name:'potential barrier at the junction'},
    {key:'w',label:'depletion width',name:'width of the depletion layer'},{key:'I',label:'I',name:'current through the diode'},{key:'r',label:'r',name:'dynamic resistance ΔV/ΔI'}],
  buttons:[{id:'zero',label:'No battery'},{id:'fwd',label:'Forward 0.7 V'},{id:'rev',label:'Reverse 2.1 V'}],
  formula:'$$\\text{barrier}=V_0-V,\\qquad I=I_s\\left(e^{V/V_T}-1\\right),\\qquad r=\\frac{\\Delta V}{\\Delta I}$$'
};

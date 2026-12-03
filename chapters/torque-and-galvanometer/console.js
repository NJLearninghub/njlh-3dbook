// Data-only control panel for torque on a coil and the moving coil galvanometer.
const Wm=p=>p.mode==='wire',Lm=p=>p.mode==='loop',Gm=p=>p.mode==='galvo';
export default {
  intro:'Blue lines: the magnetic field B. <b>Red arrows</b>: forces on the wire or the coil’s sides. <b>Purple</b>: the coil’s magnetic moment m.',
  sliders:[
    {key:'Bw',label:'B',name:'magnetic field',min:0,max:1.5,step:.01,unit:'T',dp:2,show:Wm},
    {key:'Iw',label:'I',name:'current in the wire',min:0,max:6,step:.1,unit:'A',dp:1,show:Wm},
    {key:'m',label:'m',name:'mass of the wire',min:20,max:500,step:10,unit:'g',dp:0,show:Wm},
    {key:'L',label:'L',name:'length of wire in the field',min:.2,max:3,step:.1,unit:'m',dp:1,show:Wm},
    {key:'th',label:'θ',name:'angle between the coil’s normal (m) and B',min:0,max:360,step:1,unit:'°',dp:0,show:Lm},
    {key:'I',label:'I',name:'current in the coil',min:0,max:20,step:.5,unit:'A',dp:1,show:Lm},
    {key:'N',label:'N',name:'number of turns',min:1,max:100,step:1,unit:'',dp:0,show:Lm},
    {key:'B',label:'B',name:'magnetic field',min:0,max:2,step:.05,unit:'T',dp:2,show:Lm},
    {key:'gI',label:'I',name:'current through the galvanometer',min:-1,max:1,step:.01,unit:'mA',dp:2,show:Gm},
    {key:'gN',label:'N',name:'number of turns',min:1,max:100,step:1,unit:'',dp:0,show:Gm},
    {key:'gB',label:'B',name:'radial magnetic field',min:.05,max:1,step:.05,unit:'T',dp:2,show:Gm},
    {key:'k',label:'k',name:'spring constant (× 10⁻⁵ N m/rad)',min:.5,max:10,step:.1,unit:'× 10⁻⁵',dp:1,show:Gm}],
  readouts:[
    {key:'F',label:'F = ILB',name:'magnetic force on the wire',show:Wm},
    {key:'W',label:'mg',name:'weight of the wire',show:Wm},
    {key:'Bfloat',label:'B to float',name:'field that would just hold the wire up',show:Wm},
    {key:'Fside',label:'F on a side',name:'force on each side along the axis, NIaB',show:Lm},
    {key:'net',label:'net force',name:'total force on the coil',show:Lm},
    {key:'tau',label:'τ',name:'torque',show:p=>!Wm(p)},
    {key:'mom',label:'m = NIA',name:'magnetic moment',show:Lm},
    {key:'U',label:'U = −mB cos θ',name:'potential energy of the coil',show:Lm},
    {key:'phi',label:'φ',name:'deflection of the pointer',show:Gm},
    {key:'Is',label:'per mA',name:'current sensitivity NAB/k',show:Gm},
    {key:'Vs',label:'per mV',name:'voltage sensitivity NAB/(kR)',show:Gm}],
  buttons:[
    {id:'mode',label:p=>'Show: '+({wire:'a wire',loop:'a coil',galvo:'a galvanometer'}[p.mode])},
    {id:'release',label:'Let go',show:Lm},
    {id:'M1',label:'Meter M1',show:Gm},
    {id:'M2',label:'Meter M2',show:Gm}],
  formula:'$$\\vec F=I\\vec L\\times\\vec B,\\qquad \\tau=NIAB\\sin\\theta,\\qquad \\phi=\\frac{NAB}{k}\\,I$$'
};

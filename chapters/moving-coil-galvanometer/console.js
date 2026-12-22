// Data-only control panel for the inside of a moving coil galvanometer.
const Pv=p=>p.type==='pivot',Su=p=>p.type==='susp';
export default {
  intro:'Blue lines: the magnetic field B in the gap. <b>Red arrows</b>: the force N I l B on each coil side. Orange cones: the current in the coil. Everything is drawn to true scale (mm).',
  sliders:[
    {key:'I',label:'I',name:'current through the galvanometer',min:-8,max:8,step:.05,unit:'mA',dp:2},
    {key:'N',label:'N',name:'number of turns',min:5,max:100,step:1,unit:'',dp:0},
    {key:'B',label:'B',name:'field in the gap',min:.05,max:.6,step:.01,unit:'T',dp:2},
    {key:'k',label:'k',name:'restoring constant of the springs or strip, in units of 10⁻⁵ N m/rad',min:.5,max:10,step:.1,unit:'× 10⁻⁵ N m/rad',dp:1},
    {key:'Rg',label:'R',name:'resistance of the coil',min:1,max:100,step:1,unit:'Ω',dp:0}],
  readouts:[
    {key:'phi',label:'φ',name:'deflection of the coil'},
    {key:'tau',label:'τ = NIAB',name:'deflecting torque at this angle'},
    {key:'restore',label:'kφ',name:'restoring torque of the springs'},
    {key:'F',label:'F = NIlB',name:'force on each coil side'},
    {key:'spot',label:'spot',name:'where the light spot sits on the straight scale',show:Su},
    {key:'Is',label:'per mA',name:'current sensitivity NAB/k'},
    {key:'Vs',label:'per mV',name:'voltage sensitivity NAB/(kR)'},
    {key:'gap',label:'air gaps',name:'air between core and coil, and between coil and pole face'},
    {key:'area',label:'A = l b',name:'area of the coil'}],
  buttons:[
    {id:'view',label:p=>p.view==='exploded'?'Assemble':'Explode',show:Pv},
    {id:'cut',label:p=>'Cut: '+({none:'off',across:'across',along:'along the coil'}[p.cut])},
    {id:'field',label:p=>'Field: '+(p.field==='radial'?'radial':'uniform')},
    {id:'type',label:p=>'Type: '+(p.type==='pivot'?'pointer':'suspension')},
    {id:'sweep',label:'Sweep the current'}],
  formula:'$$\\tau=NIAB,\\qquad k\\phi=NIAB\\;\\Rightarrow\\;\\phi=\\frac{NAB}{k}\\,I$$'
};

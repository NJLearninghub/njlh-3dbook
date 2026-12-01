// Data-only control panel for the DC motor.
export default {
  intro:'A coil <b>ABCD</b> sits between the poles of a magnet. Brushes <b>X</b> (+) and <b>Y</b> (−) feed it current through the rings <b>P</b> and <b>Q</b>. Before you press ▶ the coil is held still; the arrows show the forces on it.',
  sliders:[
    {key:'N',label:'N',name:'number of turns in the coil',min:10,max:100,step:10,unit:'turns',dp:0},
    {key:'I',label:'I',name:'current from the battery',min:.5,max:4,step:.1,unit:'A',dp:1},
    {key:'B',label:'B',name:'magnetic field between the poles',min:.05,max:.4,step:.01,unit:'T',dp:2},
    {key:'A',label:'A',name:'area of the coil (AB stays 5 cm long, BC changes)',min:10,max:40,step:1,unit:'cm²',dp:0},
    {key:'phi0',label:'φ₀',name:'angle of the coil’s plane to the field where it starts (0°: flat)',min:-90,max:90,step:5,unit:'°',dp:0}],
  readouts:[
    {key:'F',label:'F per side',unit:'N',dp:2,name:'force on AB and on CD: NILB'},
    {key:'Tm',label:'τ max',unit:'mN·m',dp:1,name:'largest torque, coil flat: NIAB'},
    {key:'tau',label:'τ now',unit:'mN·m',dp:1,name:'torque at this angle: NIAB cos φ'},
    {key:'ang',label:'φ',unit:'°',dp:0,name:'angle between the coil’s plane and the field'},
    {key:'iab',label:'current in AB',unit:'',name:'which way the current runs in side AB'},
    {key:'xon',label:'X touches',unit:'',name:'which half of the split ring is on brush X'},
    {key:'turn',label:'turning',unit:'%',dp:0,name:'torque now as a share of the largest torque'},
    {key:'rpm',label:'speed',unit:'rpm',dp:1,name:'turns per minute'},
    {key:'rss',label:'steady speed',unit:'rpm',dp:1,name:'speed where friction balances the average torque',show:p=>p.ring==='split'}],
  buttons:[{id:'go',label:'▶ Release'},
    {id:'on',label:p=>p.on===false?'Key: off':'Key: on'},
    {id:'ring',label:p=>p.ring==='split'?'Rings: split (commutator)':'Rings: plain (no split)'},
    {id:'rev',label:p=>p.rev?'Battery: reversed':'Battery: X is +'},
    {id:'swap',label:p=>p.swap?'Poles: swapped':'Poles: N left'},
    {id:'coils',label:p=>p.coils===2?'Coils: two at 90°':'Coils: one'},
    {id:'nudge',label:'👉 Nudge'},
    {id:'view',label:p=>p.view==='main'?'View: 3D':p.view==='end'?'View: front':'View: torque vs angle'},
    {id:'field',label:'Field lines',toggle:'field'},{id:'forces',label:'Forces',toggle:'forces'},{id:'dots',label:'Current dots',toggle:'dots'},{id:'labels',label:'Labels',toggle:'labels'},
    {id:'graph',label:'📈 Graph',toggle:'graph'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$F=NILB,\\qquad \\tau=NIAB\\sin\\theta=NIAB\\cos\\phi,\\qquad \\vec\\tau=\\vec m\\times\\vec B,\\ m=NIA$$'
};

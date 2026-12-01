// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k;
const CFG={vert:'one spring',hor:'on a table',series:'two in series',parallel:'two side by side'};
export default {
  intro:'Two set-ups swing side by side: <b style="color:#2b7de9">A, the reference</b>, and <b style="color:#e0662a">B, the one you change</b>. The panel gives the formula’s period; the figure measures each period from the motion itself.',
  sliders:[
    {key:'mA',label:'m_A',name:'mass on A',min:.1,max:2,step:.05,unit:'kg',dp:2,show:is('spring')},
    {key:'mB',label:'m_B',name:'mass on B',min:.1,max:2,step:.05,unit:'kg',dp:2,show:is('spring')},
    {key:'k',label:'k',name:'stiffness of each spring',min:10,max:100,step:5,unit:'N/m',dp:0,show:p=>p.sys!=='pend'},
    {key:'amp',label:'A',name:'how far the masses are pulled before release',min:1,max:8,step:.5,unit:'cm',dp:1,show:is('spring')},
    {key:'LB',label:'L_B',name:'length of pendulum B (A is 1 m)',min:.25,max:2,step:.05,unit:'m',dp:2,show:is('pend')},
    {key:'thB',label:'θ_B',name:'starting angle of B',min:2,max:90,step:1,unit:'°',dp:0,show:is('pend')},
    {key:'a',label:'a',name:'upward acceleration of the lift (negative: accelerating down)',min:-9.8,max:9.8,step:.1,unit:'m/s²',dp:1,show:p=>p.sys==='pend'&&p.lift},
    {key:'fd',label:'f_drive',name:'how often the top of the spring is shaken',min:.5,max:4,step:.05,unit:'Hz',dp:2,show:is('res')}],
  readouts:[
    {key:'TA',label:'T_A',unit:'s',dp:3,name:'period of A from the formula',show:p=>p.sys!=='res'},
    {key:'TB',label:'T_B',unit:'s',dp:3,name:'period of B from the formula (small swings)',show:p=>p.sys!=='res'},
    {key:'TBx',label:'T_B exact',unit:'s',dp:3,name:'period of B allowing for the size of the swing',show:is('pend')},
    {key:'TmB',label:'T_B measured',unit:'s',dp:3,name:'period of B timed from the motion',show:p=>p.sys!=='res'},
    {key:'rat',label:'T_B/T_A',unit:'',dp:3,name:'ratio of the periods',show:is('spring')},
    {key:'kB',label:'k_eff B',unit:'N/m',dp:0,name:'effective stiffness of B',show:is('spring')},
    {key:'ge',label:'g_eff',unit:'m/s²',dp:2,name:'gravity as felt inside the lift',show:p=>p.sys==='pend'&&p.lift},
    {key:'f0',label:'f₀',unit:'Hz',dp:2,name:'natural frequency',show:is('res')},
    {key:'fdr',label:'f_drive',unit:'Hz',dp:2,name:'driving frequency',show:is('res')},
    {key:'At',label:'A theory',unit:'cm',dp:2,name:'steady swing from the formula',show:is('res')},
    {key:'Am',label:'A now',unit:'cm',dp:2,name:'size of the swing in the last cycle',show:is('res')}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'spring',label:'🌀 Springs',show:p=>p.sys!=='spring'},{id:'pend',label:'🕰️ Pendulums',show:p=>p.sys!=='pend'},{id:'res',label:'📳 Resonance',show:p=>p.sys!=='res'},
    {id:'cfgA',label:p=>`A: ${CFG[p.cfgA]}`,show:is('spring')},{id:'cfgB',label:p=>`B: ${CFG[p.cfgB]}`,show:is('spring')},
    {id:'lift',label:p=>p.lift?'B in a lift: on':'B in a lift: off',show:is('pend')},
    {id:'graph',label:'📈 Graph',toggle:'graph'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$T=2\\pi\\sqrt{\\frac{m}{k}},\\quad \\frac1{k_s}=\\frac1{k_1}+\\frac1{k_2},\\quad k_p=k_1+k_2,\\quad T=2\\pi\\sqrt{\\frac{L}{g_{\\rm eff}}}$$'
};

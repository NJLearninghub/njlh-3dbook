// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k;
const NAME={H2:'Hydrogen',He:'Helium',N2:'Nitrogen',O2:'Oxygen',CO2:'Carbon dioxide'};
export default {
  intro:'Each dot stands for a huge number of real molecules, and they move far more slowly than the real ones; the panel gives real speeds and energies. <b style="color:#7b4dff">Purple</b> is what the molecules actually do; dashed lines are the theory.',
  sliders:[
    {key:'N',label:'N',name:'number of molecules in the box',min:20,max:200,step:10,unit:'',dp:0,show:p=>p.sys==='box'||p.sys==='speeds'||p.sys==='mfp'},
    {key:'T',label:'T',name:'temperature',min:100,max:900,step:10,unit:'K',dp:0,show:p=>p.sys!=='dof'},
    {key:'Lx',label:'V',name:'box length (volume ∝ length)',min:1.5,max:5,step:.5,unit:'units',dp:1,show:p=>p.sys==='box'||p.sys==='mfp'},
    {key:'d',label:'d',name:'molecule diameter',min:.12,max:.3,step:.01,unit:'units',dp:2,show:is('mfp')}],
  readouts:[
    {key:'Pm',label:'P measured',unit:'P₀',dp:2,name:'pressure from the wall hits',show:is('box')},
    {key:'Pt',label:'P theory',unit:'P₀',dp:2,name:'pressure from P ∝ NT/V',show:is('box')},
    {key:'Tr',label:'T',unit:'K',dp:0,name:'temperature from the molecules’ energy',show:p=>p.sys==='box'||p.sys==='dof'},
    {key:'vr',label:'v_rms',unit:'m/s',dp:0,name:'root-mean-square speed of the real gas',show:is('speeds')},
    {key:'vm',label:'v̄',unit:'m/s',dp:0,name:'mean speed of the real gas',show:is('speeds')},
    {key:'vpk',label:'v_p',unit:'m/s',dp:0,name:'most probable speed of the real gas',show:is('speeds')},
    {key:'vms',label:'v_rms (dots)',unit:'m/s',dp:0,name:'rms speed of the dots in the box, scaled to real',show:is('speeds')},
    {key:'k1',label:'KE nitrogen',unit:'× 10⁻²¹ J',dp:2,name:'average kinetic energy of a nitrogen molecule',show:is('mix')},
    {key:'k2',label:'KE helium',unit:'× 10⁻²¹ J',dp:2,name:'average kinetic energy of a helium atom',show:is('mix')},
    {key:'kt',label:'(3/2)kT final',unit:'× 10⁻²¹ J',dp:2,name:'what both settle to',show:is('mix')},
    {key:'lm',label:'λ measured',unit:'units',dp:2,name:'distance travelled ÷ collisions',show:is('mfp')},
    {key:'lt',label:'λ theory',unit:'units',dp:2,name:'1/(√2 π d² n)',show:is('mfp')},
    {key:'nc',label:'collisions',unit:'',dp:0,name:'molecule–molecule collisions so far',show:is('mfp')},
    {key:'ff',label:'f',unit:'',dp:0,name:'degrees of freedom',show:is('dof')},
    {key:'Cv',label:'C_v',unit:'J/mol K',dp:2,name:'molar heat capacity at constant volume',show:is('dof')},
    {key:'gm',label:'γ',unit:'',dp:2,name:'C_p/C_v',show:is('dof')},
    {key:'dTq',label:'ΔT for 1000 J',unit:'K',dp:1,name:'temperature rise when 1000 J goes into 1 mol',show:is('dof')}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'box',label:'📦 Pressure',show:p=>p.sys!=='box'},{id:'speeds',label:'📊 Speeds',show:p=>p.sys!=='speeds'},{id:'mix',label:'🔀 Mixture',show:p=>p.sys!=='mix'},
    {id:'mfp',label:'🎱 Free path',show:p=>p.sys!=='mfp'},{id:'dof',label:'🔄 Degrees of freedom',show:p=>p.sys!=='dof'},
    {id:'gas',label:p=>`Gas: ${NAME[p.gas]}`,show:p=>p.sys==='speeds'||p.sys==='dof'},
    {id:'heat',label:'🔥 Add 1000 J',show:is('dof')},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:p=>p.sys==='box'||p.sys==='mix'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$P=\\tfrac13 nm\\overline{v^2},\\quad \\tfrac12 m\\overline{v^2}=\\tfrac32 kT,\\quad v_{rms}=\\sqrt{\\frac{3RT}{M}},\\quad \\lambda=\\frac{1}{\\sqrt2\\,\\pi d^2 n}$$'
};

// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k,proc=k=>p=>p.sys==='proc'&&p.proc===k;
const NAME={isobaric:'Isobaric',isochoric:'Isochoric',isothermal:'Isothermal',adiabatic:'Adiabatic'};
export default {
  intro:'Colours: <b style="color:#c8433a">hot gas and heat in</b>, <b style="color:#2b7de9">cold gas and heat out</b>, <b style="color:#7b4dff">work: the shaded area on the P–V diagram</b>. A striped jacket means no heat can get in or out. 1 kPa × 1 L = 1 J.',
  sliders:[
    {key:'P1',label:'P₁',name:'starting pressure (cycle: the upper pressure)',min:50,max:300,step:10,unit:'kPa',dp:0,show:p=>p.sys!=='carnot'},
    {key:'V1',label:'V₁',name:'starting volume',min:5,max:40,step:1,unit:'L',dp:0,show:p=>p.sys!=='carnot'},
    {key:'V2',label:'V₂',name:'final volume (smaller than V₁ means compression)',min:5,max:60,step:1,unit:'L',dp:0,show:p=>p.sys==='cycle'||p.sys==='proc'&&p.proc!=='isochoric'},
    {key:'T2',label:'T₂',name:'final temperature',min:150,max:600,step:10,unit:'K',dp:0,show:proc('isochoric')},
    {key:'Pl',label:'P_low',name:'lower pressure of the cycle',min:20,max:290,step:10,unit:'kPa',dp:0,show:is('cycle')},
    {key:'Th',label:'T₁',name:'hot reservoir',min:350,max:800,step:10,unit:'K',dp:0,show:is('carnot')},
    {key:'Tc',label:'T₂',name:'cold reservoir',min:200,max:340,step:10,unit:'K',dp:0,show:is('carnot')}],
  readouts:[
    {key:'Pr',label:'P',unit:'kPa',dp:1,name:'pressure now',show:p=>p.sys!=='carnot'},
    {key:'Vr',label:'V',unit:'L',dp:1,name:'volume now',show:p=>p.sys!=='carnot'},
    {key:'Tr',label:'T',unit:'K',dp:0,name:'temperature now',show:p=>p.sys!=='cycle'},
    {key:'Wr',label:'W',unit:'J',dp:0,name:'work done by the gas so far',show:is('proc')},
    {key:'Qr',label:'Q',unit:'J',dp:0,name:'heat taken in so far',show:is('proc')},
    {key:'Ur',label:'ΔU',unit:'J',dp:0,name:'change of internal energy so far',show:is('proc')},
    {key:'Wn',label:'W so far',unit:'J',dp:0,name:'net work done by the gas so far',show:is('cycle')},
    {key:'Wc',label:'W per cycle',unit:'J',dp:0,name:'net work in one full cycle',show:p=>p.sys!=='proc'},
    {key:'Qi',label:'Q in',unit:'J',dp:0,name:'heat taken in per cycle',show:is('cycle')},
    {key:'Q1',label:'Q₁',unit:'J',dp:0,name:'heat exchanged with the hot reservoir',show:is('carnot')},
    {key:'Q2',label:'Q₂',unit:'J',dp:0,name:'heat exchanged with the cold reservoir',show:is('carnot')},
    {key:'eta',label:'η',unit:'%',dp:1,name:'efficiency',show:p=>p.sys==='cycle'&&!p.rev||p.sys==='carnot'&&!p.rev},
    {key:'cop',label:'COP',unit:'',dp:2,name:'coefficient of performance as a refrigerator',show:p=>p.sys==='carnot'&&p.rev}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'proc',label:'🧪 One process',show:p=>p.sys!=='proc'},{id:'cycle',label:'🔁 Cycle',show:p=>p.sys!=='cycle'},{id:'carnot',label:'⚙️ Carnot engine',show:p=>p.sys!=='carnot'},
    {id:'kind',label:p=>`Process: ${NAME[p.proc]}`,show:is('proc')},
    {id:'gas',label:p=>p.gas==='mono'?'Gas: monatomic':'Gas: diatomic'},
    {id:'rev',label:p=>p.rev?'Direction: backwards':'Direction: forwards',show:p=>p.sys!=='proc'},
    {id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$\\Delta U=Q-W,\\quad W=\\int P\\,dV,\\quad PV^{\\gamma}=\\text{const},\\quad \\eta=1-\\frac{T_2}{T_1}$$'
};

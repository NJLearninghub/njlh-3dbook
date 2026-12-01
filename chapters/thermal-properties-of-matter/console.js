// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k;
const NAME={alu:'Aluminium',brass:'Brass',copper:'Copper',iron:'Iron',lead:'Lead'};
export default {
  intro:'Colours: <b style="color:#c8433a">hot</b> to <b style="color:#2b7de9">cold</b> on every bar and liquid, <b style="color:#e0662a">heat flowing</b>, <b style="color:#7b4dff">readings and changes of length</b>. Tiny growths are drawn larger, and long waits are sped up; the figure says by how much.',
  sliders:[
    {key:'L0',label:'L₀',name:'length of the rod',min:.5,max:3,step:.1,unit:'m',dp:1,show:is('rod')},
    {key:'dT',label:'ΔT',name:'change of temperature',min:-100,max:200,step:5,unit:'K',dp:0,show:p=>p.sys==='rod'||p.sys==='bimetal'},
    {key:'mi',label:'m',name:'mass of ice (starts at −20 °C)',min:50,max:500,step:10,unit:'g',dp:0,show:is('heat')},
    {key:'Pw',label:'P',name:'power of the heater',min:200,max:2000,step:50,unit:'W',dp:0,show:is('heat')},
    {key:'m1',label:'m',name:'mass of the hot metal (at 100 °C)',min:10,max:500,step:1,unit:'g',dp:0,show:is('calor')},
    {key:'mw',label:'water',name:'mass of water at 20 °C (in a 140 g copper can)',min:100,max:500,step:10,unit:'g',dp:0,show:is('calor')},
    {key:'Th',label:'T_hot',name:'temperature of the hot end (the cold end is in ice, 0 °C)',min:20,max:200,step:5,unit:'°C',dp:0,show:is('conduct')},
    {key:'T0',label:'T₀',name:'starting temperature',min:40,max:100,step:1,unit:'°C',dp:0,show:is('cool')},
    {key:'Ts',label:'T_s',name:'room temperature',min:0,max:40,step:1,unit:'°C',dp:0,show:is('cool')},
    {key:'kc',label:'k',name:'cooling constant (bigger for a wide, open pan)',min:.01,max:.15,step:.001,unit:'per min',dp:3,show:is('cool')}],
  readouts:[
    {key:'dl',label:'ΔL',unit:'mm',dp:3,name:'change of length',show:is('rod')},
    {key:'al',label:'α',unit:'× 10⁻⁶ /K',dp:0,name:'coefficient of linear expansion',show:is('rod')},
    {key:'tip',label:'tip moves',unit:'mm',dp:2,name:'sideways movement of the strip’s free end',show:is('bimetal')},
    {key:'Rb',label:'R',unit:'m',dp:2,name:'radius of the curl',show:is('bimetal')},
    {key:'Th2',label:'T',unit:'°C',dp:1,name:'temperature',show:is('heat')},
    {key:'Qk',label:'Q',unit:'kJ',dp:1,name:'heat supplied so far',show:is('heat')},
    {key:'tsec',label:'t',unit:'s',dp:0,name:'heating time so far',show:is('heat')},
    {key:'Tm',label:'T_metal',unit:'°C',dp:1,name:'temperature of the metal',show:is('calor')},
    {key:'Tw',label:'T_water',unit:'°C',dp:1,name:'temperature of the water',show:is('calor')},
    {key:'Tf',label:'T_final',unit:'°C',dp:2,name:'common final temperature',show:is('calor')},
    {key:'Tj',label:'T_junction',unit:'°C',dp:1,name:'steady temperature where the bars meet',show:is('conduct')},
    {key:'Hc',label:'H',unit:'W',dp:0,name:'heat current through both bars',show:is('conduct')},
    {key:'Ke',label:'K_eq',unit:'W/m K',dp:1,name:'conductivity of a single bar that would do the same',show:is('conduct')},
    {key:'Tc',label:'T',unit:'°C',dp:1,name:'temperature now',show:is('cool')},
    {key:'tmin',label:'t',unit:'min',dp:1,name:'time',show:is('cool')},
    {key:'rate',label:'cooling',unit:'°C/min',dp:2,name:'rate of cooling now',show:is('cool')}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'rod',label:'📏 Rod',show:p=>p.sys!=='rod'},{id:'bimetal',label:'〰️ Bimetal',show:p=>p.sys!=='bimetal'},{id:'heat',label:'🔥 Ice to steam',show:p=>p.sys!=='heat'},
    {id:'calor',label:'🧪 Calorimeter',show:p=>p.sys!=='calor'},{id:'conduct',label:'🧱 Conduction',show:p=>p.sys!=='conduct'},{id:'cool',label:'☕ Cooling',show:p=>p.sys!=='cool'},
    {id:'mat',label:p=>`Rod: ${NAME[p.mat]}`,show:is('rod')},{id:'cm',label:p=>`Metal: ${NAME[p.cm]}`,show:is('calor')},
    {id:'b1',label:p=>`Hot bar: ${NAME[p.b1]}`,show:is('conduct')},{id:'b2',label:p=>`Cold bar: ${NAME[p.b2]}`,show:is('conduct')},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:p=>p.sys==='heat'||p.sys==='calor'||p.sys==='cool'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$\\Delta L=\\alpha L_0\\Delta T,\\quad Q=mc\\Delta T,\\quad Q=mL,\\quad H=\\frac{KA(T_1-T_2)}{L},\\quad \\frac{dT}{dt}=-k(T-T_s)$$'
};

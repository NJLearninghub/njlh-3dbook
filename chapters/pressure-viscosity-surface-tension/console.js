// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k;
const NAME={water:'Water',sea:'Sea water',mercury:'Mercury',copper:'Copper',steel:'Steel',glass:'Glass'};
export default {
  intro:'Colours: <b style="color:#2b7de9">pressure</b>, <b style="color:#e0662a">weights and pushes</b>, <b style="color:#7b4dff">viscous drag and surface tension</b>. Tubes and balls that would be too thin to see are drawn wider, and the figure says so.',
  sliders:[
    {key:'h',label:'depth',name:'depth below the surface',min:0,max:30,step:.5,unit:'m',dp:1,show:is('depth')},
    {key:'Hv',label:'H',name:'height of water in the vases',min:5,max:40,step:1,unit:'cm',dp:0,show:is('vessels')},
    {key:'d1',label:'d₁',name:'diameter of the small piston',min:1,max:10,step:.5,unit:'cm',dp:1,show:is('lift')},
    {key:'d2',label:'d₂',name:'diameter of the big piston',min:10,max:60,step:1,unit:'cm',dp:0,show:is('lift')},
    {key:'mc',label:'m',name:'mass of the car',min:0,max:3000,step:50,unit:'kg',dp:0,show:is('lift')},
    {key:'sr',label:'r',name:'radius of the ball',min:.5,max:3,step:.1,unit:'mm',dp:1,show:is('stokes')},
    {key:'eta',label:'η',name:'viscosity of the oil',min:.5,max:3,step:.01,unit:'Pa s',dp:2,show:is('stokes')},
    {key:'r',label:'r',name:'radius of the first tube (the others are 2r and 4r)',min:.2,max:2,step:.05,unit:'mm',dp:2,show:is('capillary')},
    {key:'r1',label:'R₁',name:'radius of the left bubble',min:.6,max:3,step:.1,unit:'cm',dp:1,show:is('bubble')},
    {key:'r2',label:'R₂',name:'radius of the right bubble',min:.6,max:3,step:.1,unit:'cm',dp:1,show:is('bubble')}],
  readouts:[
    {key:'hd',label:'depth',unit:'m',dp:1,name:'depth of the gauge',show:is('depth')},
    {key:'pg',label:'hρg',unit:'× 10⁵ Pa',dp:3,name:'gauge pressure (above the air’s)',show:is('depth')},
    {key:'pab',label:'p',unit:'× 10⁵ Pa',dp:3,name:'absolute pressure pₐ + hρg',show:is('depth')},
    {key:'atm',label:'p',unit:'atm',dp:2,name:'absolute pressure in atmospheres',show:is('depth')},
    {key:'pv',label:'p at each base',unit:'kPa',dp:2,name:'gauge pressure at the base of every vase',show:is('vessels')},
    {key:'F1',label:'F₁',unit:'N',dp:1,name:'push needed on the small piston',show:is('lift')},
    {key:'PL',label:'p',unit:'kPa',dp:2,name:'pressure in the oil (above the air’s)',show:is('lift')},
    {key:'rat',label:'A₂/A₁',unit:'',dp:1,name:'ratio of the piston areas',show:is('lift')},
    {key:'rise',label:'car rises',unit:'mm',dp:2,name:'how far the car has risen',show:is('lift')},
    {key:'vt',label:'v_t',unit:'cm/s',dp:2,name:'terminal velocity',show:is('stokes')},
    {key:'vnow',label:'v',unit:'cm/s',dp:2,name:'speed now',show:is('stokes')},
    {key:'xf',label:'fallen',unit:'cm',dp:1,name:'distance fallen',show:is('stokes')},
    {key:'tau',label:'τ',unit:'ms',dp:1,name:'time constant 2ρr²/9η',show:is('stokes')},
    {key:'Re',label:'Re',unit:'',dp:2,name:'Reynolds number ρv(2r)/η: Stokes’ law needs it below about 1',show:is('stokes')},
    {key:'hc',label:'h',unit:'cm',dp:2,name:'rise in the first tube (negative: a fall)',show:is('capillary')},
    {key:'hr',label:'h × r',unit:'mm²',dp:2,name:'rise × radius: the same for every tube',show:is('capillary')},
    {key:'p1',label:'Δp₁',unit:'Pa',dp:1,name:'excess pressure in the left bubble',show:is('bubble')},
    {key:'p2',label:'Δp₂',unit:'Pa',dp:1,name:'excess pressure in the right bubble',show:is('bubble')},
    {key:'Rf',label:'final R',unit:'cm',dp:2,name:'radius when all the air is in one bubble',show:is('bubble')}],
  buttons:[{id:'go',label:p=>p.sys==='bubble'?'▶ Open the valve':p.sys==='lift'?'▶ Push':p.sys==='stokes'?'▶ Drop':p.sys==='vessels'?'▶ Pour':'▶ Go'},
    {id:'depth',label:'🌊 Depth',show:p=>p.sys!=='depth'},{id:'vessels',label:'🏺 Vases',show:p=>p.sys!=='vessels'},{id:'lift',label:'🚗 Lift',show:p=>p.sys!=='lift'},
    {id:'stokes',label:'⚪ Falling ball',show:p=>p.sys!=='stokes'},{id:'capillary',label:'🧪 Capillary',show:p=>p.sys!=='capillary'},{id:'bubble',label:'🫧 Bubbles',show:p=>p.sys!=='bubble'},
    {id:'liq',label:p=>`Liquid: ${NAME[p.liq]}`,show:is('depth')},{id:'cliq',label:p=>`Liquid: ${NAME[p.cliq]}`,show:is('capillary')},{id:'ball',label:p=>`Ball: ${NAME[p.ball]}`,show:is('stokes')},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:p=>p.sys==='depth'||p.sys==='stokes'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$p=p_a+h\\rho g,\\quad \\frac{F_1}{A_1}=\\frac{F_2}{A_2},\\quad F=6\\pi\\eta r v,\\quad v_t=\\frac{2r^2(\\rho-\\sigma)g}{9\\eta},\\quad h=\\frac{2S\\cos\\theta}{\\rho g r},\\quad \\Delta p=\\frac{4S}{R}$$'
};

// Data-only control panel. `show` hides controls that do not belong to the current scene.
const one=p=>p.sys==='one',many=p=>p.sys==='many';
export default {
  intro:'The molecule here is a ball big enough to see, so the numbers are in kilograms and metres per second; the algebra is exactly the one for real molecules. <b style="color:#7b4dff">Purple</b> is what the lab measures from the motion; dashed lines are the formulas.',
  sliders:[
    {key:'m',label:'m',name:'mass of each molecule',min:.05,max:.5,step:.05,unit:'kg',dp:2},
    {key:'vx',label:'v_x',name:'speed towards wall A',min:.5,max:4,step:.25,unit:'m/s',dp:2,show:one},
    {key:'vy',label:'v_y',name:'sideways speed',min:0,max:3,step:.25,unit:'m/s',dp:2,show:one},
    {key:'l',label:'l',name:'side of the cube',min:1,max:3,step:.25,unit:'m',dp:2},
    {key:'N',label:'N',name:'number of molecules',min:1,max:200,step:1,unit:'',dp:0,show:many},
    {key:'vr',label:'v_rms',name:'root-mean-square speed',min:1,max:5,step:.25,unit:'m/s',dp:2,show:many}],
  readouts:[
    {key:'dp',label:'Δp per hit',unit:'kg·m/s',dp:3,name:'2mv_x',show:one},
    {key:'dt',label:'Δt',unit:'s',dp:3,name:'time between hits on A, 2l/v_x',show:one},
    {key:'dtm',label:'Δt seen',unit:'s',dp:3,name:'time between the last two hits on A',show:one},
    {key:'F',label:'F',unit:'N',dp:3,name:'average force, mv_x²/l',show:one},
    {key:'Fm',label:'F̄ measured',unit:'N',dp:3,name:'all the Δp given to A so far ÷ time',show:one},
    {key:'P',label:'P',unit:'Pa',dp:4,name:'pressure, mv_x²/V',show:one},
    {key:'Pm',label:'P measured',unit:'Pa',dp:4,name:'pressure on wall A from the hits',show:()=>true},
    {key:'vx2',label:'⟨v_x²⟩',unit:'m²/s²',dp:2,name:'mean of v_x² over the molecules',show:many},
    {key:'v23',label:'⅓⟨v²⟩',unit:'m²/s²',dp:2,name:'a third of the mean of v²',show:many},
    {key:'Pex',label:'(m/V)Σv_x²',unit:'Pa',dp:4,name:'pressure on A from each molecule’s v_x',show:many},
    {key:'P13',label:'⅓ρv_rms²',unit:'Pa',dp:4,name:'the final formula',show:many},
    {key:'rho',label:'ρ',unit:'kg/m³',dp:4,name:'density mN/V',show:many}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'one',label:'⚪ One molecule',show:many},{id:'many',label:'🫧 Many molecules',show:one},
    {id:'shuffle',label:'🎲 New molecules',show:many},
    {id:'graph',label:'📈 Graph',toggle:'graph'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$\\Delta p=2mv_x,\\quad \\Delta t=\\frac{2l}{v_x},\\quad F=\\frac{mv_x^2}{l},\\quad P=\\frac{m}{V}\\sum v_x^2=\\tfrac13\\rho v_{rms}^2$$'
};

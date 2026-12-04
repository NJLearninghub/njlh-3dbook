// Data-only control panel for inductance.
const S=p=>p.part==='self',Mu=p=>p.part==='mutual',Lo=p=>p.part==='loops';
export default {
  intro:'<b>Orange cones</b>: the current you change. <b>Purple cones</b>: the induced current. Blue lines: the magnetic field. The coils are drawn wider than their true shape.',
  sliders:[
    {key:'n',label:'n',name:'turns per centimetre',min:1,max:30,step:1,unit:'per cm',dp:0,show:S},
    {key:'r',label:'r',name:'radius of the solenoid',min:.5,max:5,step:.1,unit:'cm',dp:1,show:S},
    {key:'l',label:'l',name:'length of the solenoid',min:10,max:100,step:1,unit:'cm',dp:0,show:S},
    {key:'n2',label:'n₂',name:'turns per centimetre of the outer solenoid',min:1,max:30,step:1,unit:'per cm',dp:0,show:Mu},
    {key:'N1',label:'N₁',name:'turns of the inner coil',min:1,max:500,step:1,unit:'',dp:0,show:Mu},
    {key:'A1',label:'A₁',name:'area of the inner coil',min:.5,max:5,step:.1,unit:'cm²',dp:1,show:Mu},
    {key:'r1',label:'r₁',name:'radius of the small loop',min:.5,max:15,step:.5,unit:'cm',dp:1,show:Lo},
    {key:'r2',label:'r₂',name:'radius of the big loop',min:10,max:40,step:1,unit:'cm',dp:0,show:Lo},
    {key:'I0',label:'I from',name:'current before the change',min:0,max:10,step:.5,unit:'A',dp:1},
    {key:'I1',label:'I to',name:'current after the change',min:0,max:10,step:.5,unit:'A',dp:1},
    {key:'dt',label:'Δt',name:'time the change takes',min:.01,max:1,step:.01,unit:'s',dp:2}],
  readouts:[
    {key:'L',label:'L',name:'self-inductance',show:S},{key:'M',label:'M',name:'mutual inductance',show:p=>!S(p)},
    {key:'Ma',label:'M ≈ μ0πr₁²/2r₂',name:'simple formula',show:Lo},{key:'err',label:'error',name:'error of the simple formula',show:Lo},
    {key:'I',label:'I',name:'current now'},
    {key:'emf',label:'ε now',name:'induced emf now'},
    {key:'emfR',label:'ε while changing',name:'emf while the current changes',show:p=>!Lo(p)},
    {key:'link',label:'NΦ = MI',name:'flux linkage of the other coil',show:Mu},
    {key:'B',label:'B',name:'field inside the solenoid',show:S},{key:'U',label:'½LI²',name:'energy stored',show:S},{key:'UB',label:'B²/2μ0 × volume',name:'energy in the field',show:S}],
  buttons:[
    {id:'ramp',label:'Change the current'},
    {id:'who',label:'Swap the coils',show:Mu},
    {id:'part',label:p=>({self:'Show: two coils',mutual:'Show: two loops in a plane',loops:'Show: one solenoid'})[p.part]}],
  formula:'$$\\varepsilon=-L\\frac{dI}{dt},\\qquad \\varepsilon_2=-M\\frac{dI_1}{dt},\\qquad U=\\tfrac12LI^2$$'
};

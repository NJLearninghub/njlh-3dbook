// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=k=>p=>p.sys===k;
const NAME={steel:'Steel',copper:'Copper',alu:'Aluminium',lead:'Lead',water:'Water',glass:'Glass'};
export default {
  intro:'Colours: <b style="color:#e0662a">forces and loads</b>, <b style="color:#7b4dff">stress, strain and stored energy</b>, <b style="color:#2b7de9">pressure</b>. Small changes of shape are drawn larger, and the figure says by how much.',
  sliders:[
    {key:'m',label:'m',name:'mass hung on the wire',min:0,max:40,step:1,unit:'kg',dp:0,show:is('wire')},
    {key:'r',label:'r',name:'radius of the wire',min:.25,max:1.5,step:.05,unit:'mm',dp:2,show:is('wire')},
    {key:'L',label:'L',name:'length of the wire',min:1,max:3,step:.25,unit:'m',dp:2,show:is('wire')},
    {key:'M',label:'M',name:'load on the crane',min:1,max:20,step:1,unit:'t',dp:0,show:is('crane')},
    {key:'rc',label:'r',name:'radius of the steel rope',min:.5,max:4,step:.1,unit:'cm',dp:1,show:is('crane')},
    {key:'SF',label:'safety',name:'safety factor: the rope must hold this many times the load',min:1,max:10,step:1,unit:'×',dp:0,show:is('crane')},
    {key:'F',label:'F',name:'sideways force on the top face',min:0,max:2e5,step:5e3,unit:'N',dp:0,show:is('shear')},
    {key:'D',label:'depth',name:'depth below the sea surface',min:0,max:11000,step:250,unit:'m',dp:0,show:is('bulk')}],
  readouts:[
    {key:'sw',label:'stress',unit:'MPa',dp:1,name:'stress F/A in the wire',show:is('wire')},
    {key:'ew',label:'strain',unit:'× 10⁻³',dp:3,name:'strain ΔL/L',show:is('wire')},
    {key:'dl',label:'ΔL',unit:'mm',dp:3,name:'extension of the wire',show:is('wire')},
    {key:'Yw',label:'Y',unit:'GPa',dp:0,name:'Young’s modulus of the wire',show:is('wire')},
    {key:'Uw',label:'U = ½FΔL',unit:'mJ',dp:1,name:'elastic energy stored in the wire',show:is('wire')},
    {key:'ec',label:'strain',unit:'%',dp:2,name:'strain of the test bar',show:is('curve')},
    {key:'sc',label:'stress',unit:'MPa',dp:0,name:'stress in the test bar',show:is('curve')},
    {key:'pset',label:'permanent set',unit:'%',dp:2,name:'strain left after the load is taken off',show:is('curve')},
    {key:'sc2',label:'stress',unit:'MPa',dp:0,name:'stress in the rope',show:is('crane')},
    {key:'rmin',label:'r needed',unit:'cm',dp:2,name:'smallest safe rope radius for this load and safety factor',show:is('crane')},
    {key:'ss',label:'shear stress',unit:'MPa',dp:2,name:'shear stress F/A',show:is('shear')},
    {key:'th',label:'θ',unit:'× 10⁻³ rad',dp:3,name:'shear strain (angle of tilt)',show:is('shear')},
    {key:'dx',label:'Δx',unit:'mm',dp:3,name:'how far the top edge slides',show:is('shear')},
    {key:'Gs',label:'G',unit:'GPa',dp:1,name:'shear modulus',show:is('shear')},
    {key:'pb',label:'p',unit:'MPa',dp:1,name:'water pressure at that depth (above the air’s)',show:is('bulk')},
    {key:'fv',label:'ΔV/V',unit:'%',dp:3,name:'fractional loss of volume',show:is('bulk')},
    {key:'Bb',label:'B',unit:'GPa',dp:1,name:'bulk modulus',show:is('bulk')}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'wire',label:'🧵 Wire',show:p=>p.sys!=='wire'},{id:'curve',label:'📈 Pull test',show:p=>p.sys!=='curve'},{id:'crane',label:'🏗️ Crane',show:p=>p.sys!=='crane'},{id:'shear',label:'🧱 Shear',show:p=>p.sys!=='shear'},{id:'bulk',label:'🌊 Deep sea',show:p=>p.sys!=='bulk'},
    {id:'mat',label:p=>`Metal: ${NAME[p.mat]}`,show:p=>p.sys==='wire'||p.sys==='curve'},{id:'cmp',label:'Steel beside it',toggle:'cmp',show:is('wire')},
    {id:'release',label:'Pull to 8% and let go',show:is('curve')},{id:'zoom',label:'🔍 Zoom on the start',toggle:'zoom',show:is('curve')},
    {id:'smat',label:p=>`Slab: ${NAME[p.smat]}`,show:is('shear')},{id:'bmat',label:p=>`Block: ${NAME[p.bmat]}`,show:is('bulk')},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:p=>p.sys==='wire'||p.sys==='bulk'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$\\text{stress}=\\frac{F}{A},\\quad \\text{strain}=\\frac{\\Delta L}{L},\\quad Y=\\frac{F/A}{\\Delta L/L},\\quad G=\\frac{F/A}{\\theta},\\quad B=-\\frac{p}{\\Delta V/V},\\quad U=\\tfrac12F\\Delta L$$'
};

// Data-only control panel for Gauss's law.
const is=(...a)=>p=>a.includes(p.part);
export default {
  intro:'Blue lines are the field. The glassy shape is a closed (Gaussian) surface; each part shows its flux, <b>+ for out, − for in</b>. In the point-charge steps you can <b>drag the charge</b>.',
  sliders:[
    {key:'E0',label:'E',name:'strength of the uniform field (× 10³ N/C)',min:1,max:10,step:.5,unit:'× 10³ N/C',dp:1,show:is('uniform')},
    {key:'L',label:'L',name:'side of the square or cube',min:5,max:20,step:1,unit:'cm',dp:0,show:is('uniform')},
    {key:'th',label:'θ',name:'angle between the normal and the field',min:0,max:90,step:1,unit:'°',dp:0,show:is('uniform')},
    {key:'q',label:'q',name:'point charge',min:-10,max:10,step:.5,unit:'μC',dp:1,show:is('point')},
    {key:'R',label:'R',name:'radius of the Gaussian sphere',min:5,max:20,step:.5,unit:'cm',dp:1,show:p=>p.part==='point'&&p.shape==='sphere'},
    {key:'a',label:'a',name:'side of the Gaussian cube',min:6,max:20,step:.5,unit:'cm',dp:1,show:p=>p.part==='point'&&p.shape!=='sphere'},
    {key:'lam',label:'λ',name:'charge per metre of the wire',min:-5,max:5,step:.25,unit:'μC/m',dp:2,show:is('line')},
    {key:'rc',label:'r',name:'radius of the Gaussian cylinder',min:2,max:12,step:.5,unit:'cm',dp:1,show:is('line')},
    {key:'lc',label:'l',name:'length of the Gaussian cylinder',min:5,max:30,step:1,unit:'cm',dp:0,show:is('line')},
    {key:'sig',label:'σ',name:'charge per square metre of the sheet',min:-5,max:5,step:.25,unit:'μC/m²',dp:2,show:is('sheet')},
    {key:'ps',label:'side',name:'side of the pillbox’s square ends',min:4,max:16,step:1,unit:'cm',dp:0,show:is('sheet')},
    {key:'Q',label:'Q',name:'charge on the shell',min:-10,max:10,step:.5,unit:'μC',dp:1,show:is('shell')},
    {key:'Rs',label:'R',name:'radius of the charged shell',min:6,max:20,step:.5,unit:'cm',dp:1,show:is('shell')},
    {key:'rg',label:'r',name:'radius of the Gaussian sphere',min:2,max:30,step:.5,unit:'cm',dp:1,show:is('shell')}],
  readouts:[
    {key:'flux',label:'Φ',unit:'N m²/C',dp:0,name:'net outward flux through the surface'},
    {key:'qe0',label:'q_enc/ε0',unit:'N m²/C',dp:0,name:'enclosed charge divided by ε0',show:p=>p.part!=='uniform'},
    {key:'qenc',label:'q enclosed',unit:'μC',dp:3,name:'charge inside the closed surface',show:p=>p.part!=='uniform'&&p.shape!=='face'},
    {key:'E',label:'E',unit:'N/C',dp:0,name:'field on the surface',show:is('uniform','line','sheet','shell')}],
  buttons:[
    {id:'shape',label:p=>p.part==='uniform'?(p.shape==='cube'?'Shape: cube':'Shape: square'):({sphere:'Shape: sphere',cube:'Shape: cube',face:'Shape: one face'}[p.shape]||'Shape'),show:is('uniform','point')},
    {id:'centre',label:'Charge to centre',show:p=>p.part==='point'&&p.shape!=='face'},
    {id:'out',label:'Charge outside',show:p=>p.part==='point'&&p.shape!=='face'},
    {id:'pair',label:'Two sheets',toggle:'pair',show:is('sheet')},
    {id:'labels',label:'Flux labels',toggle:'labels'}],
  formula:'$$\\Phi=\\oint\\vec E\\cdot d\\vec S=\\frac{q_{\\text{enc}}}{\\varepsilon_0}$$'
};

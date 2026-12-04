// Data-only control panel for magnetic materials.
const C=p=>p.part==='core',S=p=>p.part==='sphere';
export default {
  intro:'Blue lines: the magnetic field. <b>Purple arrows</b>: the magnetisation M of the material.',
  sliders:[
    {key:'n',label:'n',name:'turns per metre',min:100,max:3000,step:100,unit:'per m',dp:0,show:C},
    {key:'I',label:'I',name:'current in the solenoid',min:0,max:5,step:.1,unit:'A',dp:1,show:C},
    {key:'mu',label:'μr',name:'relative permeability of the core',min:1,max:1000,step:1,unit:'',dp:0,show:C}],
  readouts:[
    {key:'H',label:'H',name:'magnetic intensity, n I',show:C},
    {key:'M',label:'M',name:'magnetisation of the core',show:C},
    {key:'B',label:'B',name:'magnetic field in the core',show:C},
    {key:'Bvac',label:'B, no core',name:'field the current alone makes',show:C},
    {key:'Im',label:'Im',name:'magnetising current, (μr − 1) I',show:C},
    {key:'chi',label:'χ',name:'susceptibility of the core',show:C},
    {key:'name',label:'material',name:'material of the ball',show:S},
    {key:'chi',label:'χ',name:'magnetic susceptibility',show:S},
    {key:'mur',label:'μr',name:'relative permeability, 1 + χ',show:S},
    {key:'type',label:'type',name:'kind of magnetic material',show:S},
    {key:'ratio',label:'B in / B0',name:'field inside the ball compared with the field far away',show:S}],
  buttons:[
    {id:'core',label:p=>p.core?'Core out':'Core in',show:C},
    {id:'mat',label:'Next material',show:S},
    {id:'part',label:p=>p.part==='core'?'Show: a ball in a uniform field':'Show: a solenoid with a core'}],
  formula:'$$B=\\mu_0(H+M)=\\mu_0\\mu_r H,\\qquad \\mu_r=1+\\chi$$'
};

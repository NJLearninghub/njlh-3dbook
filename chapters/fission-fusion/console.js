// Data-only control panel for fission-fusion.
const F=p=>p.mode==='fis',U=p=>p.mode!=='fis';
export default {
  intro:'Two ways to get energy from nuclei. <b>Fission</b>: a neutron splits uranium-235, and the freed neutrons can split more. <b>Fusion</b>: two light nuclei must be pushed together against their repulsion before they join.',
  sliders:[
    {key:'k',label:'k',name:'neutrons per fission that cause another fission',min:.5,max:3,step:.5,unit:'',dp:1,show:F},
    {key:'g',label:'g',name:'generation of the chain',min:0,max:20,step:1,unit:'',dp:0,show:F},
    {key:'E',label:'E',name:'collision energy of the two nuclei',min:20,max:1000,step:10,unit:'keV',dp:0,show:U}],
  readouts:[
    {key:'eq',label:'reaction',name:'the reaction'},{key:'Q',label:'Q',name:'energy given out per reaction'},
    {key:'kg',label:'per kg',name:'energy from 1 kg of fuel'},
    {key:'ng',label:'fissions in g',name:'fissions in this generation',show:F},{key:'tot',label:'total',name:'fissions so far',show:F},
    {key:'Et',label:'energy so far',name:'energy from all fissions so far',show:F},{key:'st',label:'chain',name:'what the chain does',show:F},
    {key:'bar',label:'barrier',name:'repulsive energy when the nuclei touch',show:U},{key:'T',label:'T (rough)',name:'temperature where the average energy (3/2)kT equals the barrier',show:U},
    {key:'ratio',label:'vs fission',name:'energy per kg compared with uranium-235',show:U},{key:'res',label:'result',name:'what happens in this collision',show:U}],
  buttons:[{id:'mode',label:p=>p.mode==='fis'?'Switch to fusion':'Switch to fission'},{id:'go',label:'Play the reaction'},
    {id:'rx',label:'Next fusion reaction',show:U},{id:'crit',label:'Set k = 1 (steady)',show:F}],
  formula:'$$Q=(\\text{mass before}-\\text{mass after})\\times931.5\\ \\text{MeV},\\qquad N_g=k^g,\\qquad U=\\frac{1.44\\,Z_1Z_2}{r\\,(\\text{fm})}\\ \\text{MeV}$$'
};

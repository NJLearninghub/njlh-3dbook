// Data-only control panel for em-waves.
const W=p=>p.part==='wave',Cp=p=>p.part==='cap',S=p=>p.part==='spectrum';
export default {
  intro:'<b>Orange</b>: the electric field E. <b>Blue</b>: the magnetic field B (drawn to its own, much larger scale). The wave is shown slowed and its wavelength not to scale.',
  sliders:[
    {key:'f',label:'ν',name:'frequency',min:1,max:500,step:1,unit:'MHz',dp:0,show:W},
    {key:'E0',label:'E0',name:'electric field amplitude',min:.1,max:200,step:.1,unit:'V/m',dp:1,show:W},
    {key:'er',label:'εr',name:'relative permittivity of the medium',min:1,max:9,step:.01,unit:'',dp:2,show:W},
    {key:'I',label:'I',name:'charging current',min:.01,max:1,step:.01,unit:'A',dp:2,show:Cp},
    {key:'r',label:'r',name:'radius of the plates',min:2,max:20,step:1,unit:'cm',dp:0,show:Cp},
    {key:'d',label:'d',name:'gap between the plates',min:1,max:10,step:.5,unit:'cm',dp:1,show:Cp},
    {key:'lg',label:'log λ',name:'wavelength, as a power of ten (metres)',min:-13,max:4,step:.01,unit:'',dp:2,show:S}],
  readouts:[
    {key:'v',label:'v',name:'speed',show:W},{key:'lam',label:'λ',name:'wavelength',show:p=>W(p)||S(p)},{key:'k',label:'k',name:'wave number',show:W},{key:'w',label:'ω',name:'angular frequency',show:W},
    {key:'B0',label:'B0',name:'magnetic field amplitude',show:W},{key:'ratio',label:'E0/B0',name:'ratio of the amplitudes',show:W},
    {key:'C',label:'C',name:'capacitance',show:Cp},{key:'dV',label:'dV/dt',name:'rate of change of voltage',show:Cp},{key:'id',label:'id',name:'displacement current',show:Cp},
    {key:'Bin',label:'B halfway out',name:'B between the plates, halfway out',show:Cp},{key:'Bedge',label:'B at the rim',name:'B at the edge of the plates',show:Cp},
    {key:'f',label:'ν',name:'frequency',show:S},{key:'band',label:'band',name:'part of the spectrum',show:S},{key:'made',label:'made by',name:'how it is produced',show:S},{key:'det',label:'detected by',name:'how it is detected',show:S}],
  buttons:[
    {id:'go',label:'Run / pause',show:p=>!S(p)},
    {id:'part',label:p=>({wave:'Show: charging capacitor',cap:'Show: the spectrum',spectrum:'Show: the wave'})[p.part]}],
  formula:'$$c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}},\\qquad \\frac{E_0}{B_0}=c,\\qquad c=\\nu\\lambda$$'
};

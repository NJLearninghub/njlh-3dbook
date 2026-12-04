// Data-only control panel for photoelectric-effect.
export default {
  intro:'Light falls on the metal plate <b>C</b>. If a photon has enough energy, it knocks out an electron (<b>blue</b>). The battery sets the collector <b>A</b> at potential V; negative V pushes electrons back. Watch the current and the two graphs.',
  sliders:[
    {key:'nu',label:'ν',name:'frequency of the light, in units of 10¹⁴ Hz',min:3,max:15,step:.01,unit:'× 10¹⁴ Hz',dp:2},
    {key:'inten',label:'intensity',name:'brightness of the light',min:0,max:100,step:1,unit:'%',dp:0},
    {key:'V',label:'V',name:'potential of the collector A relative to C',min:-4,max:4,step:.01,unit:'V',dp:2}],
  readouts:[
    {key:'E',label:'hν',name:'energy of one photon'},{key:'lam',label:'λ',name:'wavelength'},{key:'phi',label:'φ₀',name:'work function of the metal'},
    {key:'nu0',label:'ν₀',name:'threshold frequency φ₀/h'},{key:'K',label:'K_max',name:'largest kinetic energy of an emitted electron'},
    {key:'V0',label:'V₀',name:'stopping potential'},{key:'v',label:'v_max',name:'speed of the fastest electrons'},{key:'I',label:'I',name:'photocurrent (schematic scale)'}],
  buttons:[{id:'go',label:'Sweep V and trace the curve'},{id:'metal',label:p=>`Metal: ${['Cs','K','Na','Ca','Cu','Pt'][p.m]} → next`},{id:'keep',label:'Keep this curve'},{id:'clear',label:'Clear kept curves'}],
  formula:'$$K_{\\max}=h\\nu-\\phi_0=eV_0,\\qquad \\nu_0=\\frac{\\phi_0}{h},\\qquad V_0=\\frac{h}{e}\\,\\nu-\\frac{\\phi_0}{e}$$'
};

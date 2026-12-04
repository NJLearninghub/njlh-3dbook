// Data-only control panel for bohr-model.
export default {
  intro:'The electron (<b>blue</b>) can only move in certain orbits. On the right, each orbit’s energy. Choose two levels and press <b>Emit</b> or <b>Absorb</b> to see the photon, its energy and its wavelength.',
  sliders:[
    {key:'n',label:'n',name:'orbit the electron is in',min:1,max:6,step:1,unit:'',dp:0},
    {key:'ni',label:'n upper/start',name:'level the jump starts from',min:1,max:6,step:1,unit:'',dp:0},
    {key:'nf',label:'n end',name:'level the jump ends on',min:1,max:6,step:1,unit:'',dp:0}],
  readouts:[
    {key:'r',label:'rₙ',name:'radius of orbit n'},{key:'v',label:'vₙ',name:'speed in orbit n'},{key:'E',label:'Eₙ',name:'total energy in orbit n'},
    {key:'K',label:'K',name:'kinetic energy'},{key:'U',label:'U',name:'potential energy'},
    {key:'dE',label:'ΔE',name:'photon energy for the chosen jump'},{key:'lam',label:'λ',name:'photon wavelength'},{key:'nu',label:'ν',name:'photon frequency'},
    {key:'ser',label:'series',name:'family of lines ending on the lower level (for reference)'}],
  buttons:[{id:'emit',label:'Emit: jump down'},{id:'absorb',label:'Absorb: jump up'},{id:'deb',label:p=>p.deb?'Hide the electron wave':'Show the electron wave'}],
  formula:'$$r_n=n^2a_0,\\qquad E_n=-\\frac{13.6}{n^2}\\ \\text{eV},\\qquad h\\nu=E_i-E_f,\\qquad 2\\pi r_n=n\\lambda$$'
};

// Data-only control panel for de-broglie-wavelength.
export default {
  intro:'A particle accelerated through V flies off with its <b>de Broglie wave</b> (blue), drawn to scale against a row of atoms. The red ball has a wave too, but far too short to see. The ruler at the bottom compares sizes from 10⁻³⁵ m to 10⁻⁵ m.',
  sliders:[
    {key:'V',label:'V',name:'accelerating potential',min:1,max:1000,step:1,unit:'V',dp:0},
    {key:'mb',label:'m',name:'mass of the ball',min:1,max:500,step:1,unit:'g',dp:0},
    {key:'vb',label:'v',name:'speed of the ball',min:1,max:1000,step:1,unit:'m/s',dp:0}],
  readouts:[
    {key:'K',label:'K',name:'kinetic energy gained, qV'},{key:'v',label:'v',name:'speed of the particle'},{key:'p',label:'p',name:'momentum √(2mqV)'},
    {key:'lam',label:'λ',name:'de Broglie wavelength of the particle'},{key:'lb',label:'λ ball',name:'de Broglie wavelength of the ball'},{key:'ratio',label:'λ/λ ball',name:'how many times longer the particle’s wave is'}],
  buttons:[{id:'part',label:p=>({e:'Electron',p:'Proton',a:'Alpha particle'})[p.part]+' → next'},{id:'go',label:'Pause / run'}],
  formula:'$$\\lambda=\\frac{h}{p}=\\frac{h}{mv}=\\frac{h}{\\sqrt{2mqV}},\\qquad \\lambda_e=\\frac{1.227}{\\sqrt V}\\ \\text{nm}$$'
};

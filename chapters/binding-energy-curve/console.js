// Data-only control panel for binding-energy-curve.
export default {
  intro:'Left: a nucleus built from protons (<b>red</b>) and neutrons (<b>grey</b>). Right: how tightly each nucleon is held, for nuclei from hydrogen to uranium. Choose a nucleus and see where it sits on the curve.',
  sliders:[{key:'k',label:'nucleus',name:'choose a nucleus, light to heavy',min:0,max:25,step:1,unit:'',dp:0}],
  readouts:[
    {key:'nuc',label:'nucleus',name:'chosen nucleus'},{key:'b',label:'E_b/A',name:'binding energy per nucleon'},{key:'BE',label:'E_b',name:'total binding energy'},
    {key:'dm',label:'Δm',name:'mass defect'},{key:'R',label:'R',name:'radius, R = 1.2 A^(1/3) fm'},{key:'rho',label:'ρ',name:'density of the nucleus'},
    {key:'split',label:'fission gain',name:'energy from splitting A = 240 into two of 120'},{key:'join',label:'fusion gain',name:'energy from ²H + ²H → ⁴He'}],
  buttons:[{id:'pull',label:p=>p.pull?'Put it back together':'Pull it apart'},{id:'split',label:p=>p.split?'Hide splitting':'Show splitting (fission)'},{id:'join',label:p=>p.join?'Hide joining':'Show joining (fusion)'}],
  formula:'$$\\Delta m=Zm_p+Nm_n-M,\\qquad E_b=\\Delta m\\,c^2\\ (1\\ \\text{u}=931.5\\ \\text{MeV}),\\qquad R=R_0A^{1/3}$$'
};

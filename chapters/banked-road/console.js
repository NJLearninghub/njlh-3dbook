export default {
  intro:'A car of mass m goes round a circle of radius R at steady speed v. θ = bank angle, μ = coefficient of static friction between tyres and road. g = 9.8 m s⁻².',
  sliders:[{key:'v',label:'v',min:0,max:60,step:.25,unit:'m/s',dp:2},{key:'R',label:'R',min:2,max:400,step:1,unit:'m',dp:0},{key:'th',label:'θ',min:0,max:45,step:1,unit:'°',dp:0},
    {key:'mu',label:'μ',min:0,max:1,step:.05,unit:'',dp:2},{key:'m',label:'m',min:50,max:20000,step:50,unit:'kg',dp:0}],
  readouts:[{key:'kmh',label:'v',unit:'km/h',dp:0},{key:'state',label:'car'},{key:'F',label:'mv²/R needed'},{key:'N',label:'N'},{key:'f',label:'friction f'},{key:'fdir',label:'f points'},
    {key:'need',label:'μ needed = |f|/N',dp:2},{key:'v0',label:'v₀ (no friction)'},{key:'vmax',label:'v_max'},{key:'vmin',label:'v_min',name:'Lowest safe speed on a bank (JEE extra)'}],
  buttons:[{id:'showF',label:'Forces',toggle:'showF'}],
  formula:'$$N\\cos\\theta=mg+f\\sin\\theta,\\quad N\\sin\\theta+f\\cos\\theta=\\frac{mv^2}{R}$$$$v_0=\\sqrt{Rg\\tan\\theta},\\quad v_{max}=\\sqrt{Rg\\,\\frac{\\mu_s+\\tan\\theta}{1-\\mu_s\\tan\\theta}}$$<p class="note">Level road (θ = 0): $v_{max}=\\sqrt{\\mu_s Rg}$. The car’s mass cancels out of every speed.</p>'
};

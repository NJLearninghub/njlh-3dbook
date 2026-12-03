// Data-only control panel for capacitor combinations.
const S=p=>p.mode==='share',T=p=>p.mode!=='share';
export default {
  intro:'Each pair of plates is a capacitor; <b>each dot is the same amount of charge</b>. The bars on the right show Q (red) and V (blue) for each capacitor.',
  sliders:[
    {key:'c1',label:'C₁',name:'capacitor 1',min:1,max:20,step:1,unit:'pF',dp:0,show:T},
    {key:'c2',label:'C₂',name:'capacitor 2',min:1,max:20,step:1,unit:'pF',dp:0,show:T},
    {key:'c3',label:'C₃',name:'capacitor 3',min:1,max:20,step:1,unit:'pF',dp:0,show:p=>T(p)&&(p.n===3||p.mode==='mixed')},
    {key:'s1',label:'C₁',name:'the charged capacitor, in hundreds of pF',min:1,max:10,step:1,unit:'× 100 pF',dp:0,show:S},
    {key:'s2',label:'C₂',name:'the empty capacitor, in hundreds of pF',min:1,max:10,step:1,unit:'× 100 pF',dp:0,show:S},
    {key:'V',label:'V',name:'battery voltage (for sharing: the voltage C₁ was charged to)',min:10,max:240,step:10,unit:'V',dp:0}],
  readouts:[
    {key:'Ceq',label:'C (equivalent)',unit:'pF',name:'equivalent capacitance'},
    {key:'Qt',label:'Q (total)',name:'charge drawn from the battery (for sharing: the charge on C₁ at the start)'},
    {key:'q1',label:'Q₁'},{key:'v1',label:'V₁',unit:'V'},
    {key:'q2',label:'Q₂'},{key:'v2',label:'V₂',unit:'V'},
    {key:'q3',label:'Q₃',show:p=>T(p)&&(p.n===3||p.mode==='mixed')},{key:'v3',label:'V₃',unit:'V',show:p=>T(p)&&(p.n===3||p.mode==='mixed')},
    {key:'U',label:'U (total)',unit:'J',name:'energy stored in all the capacitors'},
    {key:'Ub',label:'U before',unit:'J',show:S,name:'energy before joining'},
    {key:'loss',label:'U lost',unit:'J',show:S,name:'energy turned into heat'}],
  buttons:[
    {id:'mode',label:p=>'Joined: '+({series:'in series',parallel:'in parallel',mixed:'mixed',share:'sharing'}[p.mode])},
    {id:'n',label:p=>p.n===3?'3 capacitors':'2 capacitors',show:p=>p.mode==='series'||p.mode==='parallel'},
    {id:'connect',label:p=>p.shared?'↺ Separate':'▶ Connect',show:S}],
  formula:'$$\\frac1{C_s}=\\sum\\frac1{C_i},\\qquad C_p=\\sum C_i,\\qquad U=\\tfrac12CV^2$$'
};

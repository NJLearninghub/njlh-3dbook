// Data-only control panel for the Wheatstone bridge and the metre bridge.
const W=p=>p.mode==='wheat',Mb=p=>p.mode==='metre';
export default {
  intro:'The needle shows the galvanometer current I_g. <b>Balance</b> means the needle sits at zero. In the metre bridge, <b>drag the jockey</b> along the wire.',
  sliders:[
    {key:'P',label:'P',name:'arm AB',min:1,max:200,step:1,unit:'Ω',dp:0,show:W},
    {key:'Q',label:'Q',name:'arm BC',min:1,max:200,step:1,unit:'Ω',dp:0,show:W},
    {key:'R',label:'R',name:'arm AD',min:1,max:200,step:1,unit:'Ω',dp:0,show:W},
    {key:'S',label:'S',name:'arm DC',min:1,max:200,step:1,unit:'Ω',dp:0,show:W},
    {key:'G',label:'G',name:'galvanometer resistance',min:1,max:500,step:1,unit:'Ω',dp:0,show:W},
    {key:'E',label:'E',name:'emf of the cell',min:1,max:20,step:.5,unit:'V',dp:1,show:W},
    {key:'X',label:'X',name:'resistor X (treat it as unknown)',min:1,max:30,step:.01,unit:'Ω',dp:2,show:Mb},
    {key:'Y',label:'Y',name:'known resistor Y',min:1,max:30,step:.1,unit:'Ω',dp:1,show:Mb},
    {key:'l',label:'l',name:'jockey distance from end A',min:1,max:99,step:.1,unit:'cm',dp:1,show:Mb}],
  readouts:[
    {key:'Ig',label:'I_g',name:'galvanometer current (+ means B to D, or B to the jockey)'},
    {key:'VB',label:'V_B',name:'potential of B (above C)',show:W},
    {key:'VD',label:'V_D',name:'potential of D (above C)',show:W},
    {key:'PQ',label:'P/Q',name:'ratio of arms P and Q',show:W},
    {key:'RS',label:'R/S',name:'ratio of arms R and S',show:W},
    {key:'XY',label:'left/right gap',name:'ratio of the resistances in the two gaps',show:Mb},
    {key:'LL',label:'l/(100 − l)',name:'ratio of the two parts of the wire',show:Mb},
    {key:'Sbal',label:'S for balance',name:'S that would balance the bridge, RQ/P',show:W},
    {key:'lbal',label:'null point',name:'where the needle would read zero',show:Mb},
    {key:'Xcalc',label:'X from l',name:'Y·l/(100 − l) at the jockey’s position',show:Mb},
    {key:'Yeff',label:'right gap',name:'resistance in the right gap (with the shunt, if on)',show:Mb}],
  buttons:[
    {id:'mode',label:p=>W(p)?'Show: metre bridge':'Show: Wheatstone bridge'},
    {id:'swap',label:'Swap cell and galvanometer',toggle:'swap',show:W},
    {id:'xy',label:'Swap X and Y',toggle:'xy',show:Mb},
    {id:'shunt',label:'12 Ω across the right gap',toggle:'shunt',show:Mb},
    {id:'find',label:'Find the null point',show:Mb}],
  formula:'$$\\frac{P}{Q}=\\frac{R}{S}\\quad(\\text{balance}),\\qquad X=Y\\,\\frac{l}{100-l}$$'
};

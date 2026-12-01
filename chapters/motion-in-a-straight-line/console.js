// Data-only control panel. `show` hides controls that do not belong to the current scene.
const car=p=>p.sys==='car',fall=p=>p.sys==='fall',rel=p=>p.sys==='rel';
export default {
  sliders:[
    {key:'u',label:'u',name:'initial velocity',min:0,max:30,step:1,unit:'m/s',show:car},
    {key:'a',label:'a',name:'acceleration',min:-6,max:4,step:.5,unit:'m/s²',show:car},
    {key:'h',label:'h',name:'height of the building',min:0,max:60,step:1,unit:'m',show:fall},
    {key:'uy',label:'u',name:'speed thrown upwards (negative: thrown down)',min:-20,max:30,step:1,unit:'m/s',show:fall},
    {key:'g',label:'g',name:'gravity',min:1.6,max:25,step:.1,unit:'m/s²',show:fall},
    {key:'vA',label:'vA',name:'velocity of train A (+ is north)',min:-30,max:30,step:1,unit:'m/s',show:rel},
    {key:'vB',label:'vB',name:'velocity of train B (+ is north)',min:-30,max:30,step:1,unit:'m/s',show:rel}],
  readouts:[
    {key:'x',label:'x',unit:'m',dp:1,name:'position',show:car},
    {key:'v',label:'v',unit:'m/s',dp:1,name:'velocity',show:car},
    {key:'acc',label:'a',unit:'m/s²',dp:1,name:'acceleration now',show:car},
    {key:'ds',label:'stopping dist.',unit:'m',dp:1,name:'stopping distance',show:p=>p.sys==='car'&&p.a<0},
    {key:'T',label:'time to land',unit:'s',dp:2,name:'time to reach the ground',show:fall},
    {key:'Hmax',label:'highest',unit:'m',dp:1,name:'highest point above the ground',show:fall},
    {key:'vImp',label:'impact speed',unit:'m/s',dp:1,name:'speed on hitting the ground',show:fall},
    {key:'vt',label:'terminal',unit:'m/s',dp:1,name:'terminal speed',show:(p,m)=>p.sys==='fall'&&m==='real'},
    {key:'dT',label:'extra time',unit:'%',dp:1,name:'extra time compared with no air',show:(p,m)=>p.sys==='fall'&&m==='real'},
    {key:'vBA',label:'vBA',unit:'m/s',dp:0,name:'velocity of B relative to A',show:rel},
    {key:'vAB',label:'vAB',unit:'m/s',dp:0,name:'velocity of A relative to B',show:rel},
    {key:'tm',label:'level at',unit:'s',dp:2,name:'time when the trains are level',show:rel}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'car',label:'🚗 Car',show:p=>p.sys!=='car'},{id:'fall',label:'⚾ Ball',show:p=>p.sys!=='fall'},{id:'rel',label:'🚆 Trains',show:p=>p.sys!=='rel'},
    {id:'board',label:p=>({xt:p.sys==='fall'?'Board: y–t':'Board: x–t',vt:'Board: v–t',off:'Board: off'})[p.board],show:p=>p.sys!=='rel'},
    {id:'dots',label:p=>p.sys==='fall'?'Strobe (1 s)':'Time dots (1 s)',toggle:'dots',show:p=>p.sys!=='rel'},
    {id:'frame',label:p=>p.frame==='A'?'Watching from: train A':'Watching from: ground',show:rel},
    {id:'obj',label:p=>p.obj==='ball'?'Object: cricket ball':'Object: ping-pong ball',show:(p,m)=>p.sys==='fall'&&m==='real'},
    {id:'graph',label:'📈 x, v, a graphs',toggle:'graph',show:p=>p.sys!=='rel'},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$v=u+at,\\quad x=ut+\\tfrac12at^2,\\quad v^2=u^2+2ax\\quad\\Big|\\quad v_{BA}=v_B-v_A$$'
};

// Data-only control panel. `show` hides controls that do not belong to the current scene.
const is=(...k)=>p=>k.includes(p.sys);
export default {
  intro:'Shake a string, send a pulse into a wall, find the notes a string and a pipe can hold, and hear two tuning forks beat. Fast motion is shown slowed down; the panel gives the real numbers.',
  sliders:[
    {key:'T',label:'T',name:'tension in the string',min:10,max:200,step:5,unit:'N',dp:0,show:is('travel','pulse','string')},
    {key:'mu',label:'μ',name:'mass of each metre of string',min:1,max:20,step:.5,unit:'g/m',dp:1,show:is('travel','pulse','string')},
    {key:'f',label:'f',name:'how often the end is shaken',min:25,max:400,step:5,unit:'Hz',dp:0,show:is('travel')},
    {key:'fd',label:'f_drive',name:'frequency of the vibrator',min:20,max:300,step:1,unit:'Hz',dp:0,show:is('string')},
    {key:'Lp',label:'L',name:'length of the pipe',min:.2,max:1,step:.01,unit:'m',dp:2,show:is('pipe')},
    {key:'n',label:'mode',name:'which standing wave (1 = lowest)',min:1,max:5,step:1,unit:'',dp:0,show:is('pipe')},
    {key:'temp',label:'θ',name:'air temperature',min:0,max:40,step:1,unit:'°C',dp:0,show:is('pipe')},
    {key:'f1',label:'f₁',name:'first tuning fork',min:200,max:300,step:1,unit:'Hz',dp:0,show:is('beats')},
    {key:'f2',label:'f₂',name:'second tuning fork',min:200,max:300,step:1,unit:'Hz',dp:0,show:is('beats')}],
  readouts:[
    {key:'v',label:'v',unit:'m/s',dp:1,name:'wave speed on the string, √(T/μ)',show:is('travel','pulse','string')},
    {key:'fq',label:'f',unit:'Hz',dp:0,name:'frequency',show:is('travel')},
    {key:'lam',label:'λ',unit:'m',dp:3,name:'wavelength, v/f',show:is('travel','string','pipe')},
    {key:'Tp',label:'period',unit:'ms',dp:2,name:'time for one up-and-down of a bead',show:is('travel')},
    {key:'tr',label:'there and back',unit:'ms',dp:1,name:'time for the pulse to reach the end and return',show:is('pulse')},
    {key:'fs1',label:'f₁ = v/2L',unit:'Hz',dp:1,name:'lowest natural frequency of the 1 m string',show:is('string')},
    {key:'fdr',label:'f_drive',unit:'Hz',dp:0,name:'driving frequency',show:is('string')},
    {key:'amp',label:'biggest swing',unit:'mm',dp:1,name:'largest swing on the string (the vibrator moves 1 mm)',show:is('string')},
    {key:'vs',label:'v sound',unit:'m/s',dp:1,name:'speed of sound at this temperature',show:is('pipe')},
    {key:'fp1',label:'lowest note',unit:'Hz',dp:0,name:'fundamental of this pipe',show:is('pipe')},
    {key:'fp',label:'this note',unit:'Hz',dp:0,name:'frequency of the standing wave shown',show:is('pipe')},
    {key:'fav',label:'you hear',unit:'Hz',dp:1,name:'pitch of the combined sound, the average',show:is('beats')},
    {key:'bf',label:'beats',unit:'per s',dp:0,name:'how many times a second it gets loud, |f₁ − f₂|',show:is('beats')}],
  buttons:[{id:'go',label:'▶ Go'},
    {id:'travel',label:'〰️ Wave',show:p=>p.sys!=='travel'},{id:'pulse',label:'↩️ Pulse',show:p=>p.sys!=='pulse'},{id:'string',label:'🎻 String',show:p=>p.sys!=='string'},{id:'pipe',label:'🎺 Pipe',show:p=>p.sys!=='pipe'},{id:'beats',label:'🔔 Beats',show:p=>p.sys!=='beats'},
    {id:'end',label:p=>p.end==='fixed'?'Far end: clamped':'Far end: free ring',show:is('pulse')},
    {id:'pipeKind',label:p=>p.pipe==='closed'?'Pipe: closed at one end':'Pipe: open at both ends',show:is('pipe')},
    {id:'hear',label:'🔊 Hear it',show:is('beats')},
    {id:'graph',label:'📈 Graph',toggle:'graph',show:is('travel')},{id:'slow',label:'Slow-mo',toggle:'slow'}],
  formula:'$$v=\\sqrt{\\frac{T}{\\mu}},\\quad v=f\\lambda,\\quad f_n=\\frac{nv}{2L},\\quad f_{\\rm closed}=\\frac{(2n-1)v}{4L},\\quad f_{\\rm beat}=|f_1-f_2|$$'
};

// Data-only control panel for bands-and-doping.
const S=p=>p.mat==='Si'||p.mat==='Ge',D=p=>S(p)&&p.dop!=='pure';
export default {
  intro:'Left: atoms in a crystal sharing electrons in bonds. Right: the same crystal as energy bands. Change the material, add impurity atoms, or heat it, and watch the free electrons (<b>blue</b>) and holes (<b>rings</b>).',
  sliders:[
    {key:'logN',label:'log₁₀ N',name:'impurity atoms per m³ (log scale)',min:18,max:25,step:.1,unit:'',dp:1,show:D},
    {key:'T',label:'T',name:'temperature',min:200,max:500,step:10,unit:'K',dp:0,show:S}],
  readouts:[
    {key:'mat',label:'material',name:'material'},{key:'Eg',label:'Eg',name:'band gap'},{key:'kind',label:'type',name:'what kind of solid'},
    {key:'dop',label:'impurity',name:'impurity atom added',show:S},{key:'Nd',label:'N',name:'impurity atoms per m³',show:D},
    {key:'ni',label:'nᵢ',name:'electrons (= holes) per m³ if pure',show:p=>p.mat!=='metal'},{key:'ne',label:'nₑ',name:'free electrons per m³'},{key:'nh',label:'nₕ',name:'holes per m³',show:p=>p.mat!=='metal'},
    {key:'pr',label:'nₑnₕ',name:'product of electrons and holes',show:S}],
  buttons:[{id:'mat',label:'Change material'},{id:'dop',label:p=>p.dop==='pure'?'Add arsenic (n-type)':p.dop==='n'?'Add boron instead (p-type)':'Make it pure',show:S}],
  formula:'$$n_e=n_h=n_i\\ \\text{(pure)},\\qquad n_en_h=n_i^2,\\qquad \\text{n-type: }n_e\\approx N_D,\\ \\ \\text{p-type: }n_h\\approx N_A$$'
};

// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 14 Semiconductor Electronics); numbers and pages not checked.
// Germanium's nᵢ (2.4 × 10¹⁹ m⁻³) and the temperature formula are standard values, not from NCERT.
const C14='NCERT Physics XII · Ch 14 Semiconductor Electronics';
const CL=C14+' · Classification of metals, conductors and semiconductors',IS=C14+' · Intrinsic semiconductor',XS=C14+' · Extrinsic semiconductor';
const B={mat:'Si',dop:'pure',logN:Math.log10(5e22),T:300};
export default {
  slug:'bands-and-doping', title:'Energy Bands and Doping', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:14,chapterTitle:'Semiconductor Electronics: Materials, Devices and Simple Circuits',ref:CL},
  question:'How can adding one atom in a million make silicon conduct a million times better?',
  steps:[
    {id:'bands',title:'Conductor, insulator, semiconductor',shot:'bands',set:{...B,mat:'C'},focus:[],caption:'Energy bands',
     predict:{q:'Which has the widest band gap?',options:['diamond (C)','silicon','germanium'],answer:0},
     question:'What decides whether a solid conducts?',action:'Press “Change material” to go through C, Si, Ge and a metal.',
     expected:'Diamond: Eg = 5.4 eV, an insulator. Silicon 1.1 eV and germanium 0.7 eV: small enough gaps for a few electrons to cross at room temperature, so semiconductors. A metal’s bands overlap, so it conducts freely.',
     conclusion:'Width of the gap Eg decides.',ref:CL},
    {id:'intrinsic',title:'Pure silicon',shot:'main',set:{...B},focus:['T'],
     predict:{q:'In pure silicon, compared with the number of holes, the number of free electrons is…',options:['equal','larger','smaller'],answer:0},
     question:'Where do the carriers in pure silicon come from?',action:'Watch the electrons and holes.',
     expected:'Heat breaks a few bonds. Each break frees one electron and leaves one hole, so nₑ = nₕ = nᵢ = 1.5 × 10¹⁶ m⁻³: only about 1 in 3 × 10¹² atoms.',
     conclusion:'$n_e=n_h=n_i$',ref:IS},
    {id:'heat',title:'Heating a semiconductor',shot:'main',set:{...B,T:400},focus:['T'],
     predict:{q:'Silicon is heated from 300 K to 400 K. nᵢ…',options:['rises hundreds of times','rises by a third','falls'],answer:0},
     question:'Why does a semiconductor conduct better when hot?',action:'Move T.',
     expected:'More electrons get enough energy to jump the gap: nᵢ rises about 300 times from 300 K to 400 K. (A metal does the opposite: its resistance rises with temperature.)',
     conclusion:'Semiconductor: resistance falls as T rises.',ref:IS},
    {id:'ntype',title:'n-type: adding arsenic',shot:'main',set:{...B,dop:'n'},focus:['logN'],
     predict:{q:'NCERT example: Si (nᵢ = 1.5 × 10¹⁶ m⁻³) is doped with 5 × 10²² arsenic atoms per m³. The holes left are about…',options:['4.5 × 10⁹ m⁻³','1.5 × 10¹⁶ m⁻³','5 × 10²² m⁻³'],answer:0},
     question:'What does a pentavalent atom do?',action:'Read nₑ and nₕ; change N.',
     expected:'Arsenic has 5 valence electrons: 4 bond, the 5th is free. nₑ ≈ 5 × 10²² m⁻³, and since nₑnₕ = nᵢ², nₕ = (1.5 × 10¹⁶)²/(5 × 10²²) = 4.5 × 10⁹ m⁻³. One atom per million raises the carriers more than a million times.',
     conclusion:'n-type: electrons majority, $n_e\\approx N_D$',ref:XS+' (NCERT example)'},
    {id:'ptype',title:'p-type: adding boron',shot:'main',set:{...B,dop:'p',logN:22},focus:['logN'],
     predict:{q:'Boron has 3 valence electrons. In boron-doped silicon the majority carriers are…',options:['holes','electrons','ions'],answer:0},
     question:'What does a trivalent atom do?',action:'Look at the bond next to boron.',
     expected:'Boron fills only 3 of the 4 bonds, leaving a hole that a neighbouring electron can jump into. nₕ ≈ N, and electrons become the minority. The crystal stays electrically neutral.',
     conclusion:'p-type: holes majority, $n_h\\approx N_A$',ref:XS},
    {id:'mass',title:'nₑnₕ = nᵢ²',shot:'bands',set:{...B,dop:'n',logN:20},focus:['logN'],
     predict:{q:'Doping raises nₑ 10 times. nₕ…',options:['falls 10 times','stays the same','rises 10 times'],answer:0},
     question:'How are majority and minority carriers linked?',action:'Move N and watch the product nₑnₕ.',
     expected:'The product stays at nᵢ² = 2.25 × 10³² m⁻⁶ whatever the doping: more electrons fill in more holes. In the band picture, donor levels sit just below the conduction band and acceptor levels just above the valence band.',
     conclusion:'$n_en_h=n_i^2$',ref:XS}],
  recap:{
    formulas:['n_e=n_h=n_i\\ \\text{(intrinsic)}','n_en_h=n_i^2','n_e\\approx N_D\\ \\text{(n-type)}','n_h\\approx N_A\\ \\text{(p-type)}','E_g:\\ \\text{C }5.4,\\ \\text{Si }1.1,\\ \\text{Ge }0.7\\ \\text{eV}'],
    points:['Bands: valence, conduction, and the gap between.','Insulator: wide gap; semiconductor: small gap; metal: bands overlap.','Pentavalent impurity → n-type; trivalent → p-type.','Doped crystals stay neutral.','A semiconductor conducts better when hot.'],
    mistakes:['Saying n-type is negatively charged.','Thinking holes are positive particles that move by themselves; electrons move into them.','Forgetting nₕ = nᵢ²/nₑ for the minority carrier.','Mixing up donor (5 electrons) and acceptor (3 electrons).','Saying semiconductor resistance rises with temperature.'],
    exam:['Distinguish conductors, insulators and semiconductors on band diagrams.','Explain n-type and p-type with diagrams.','Find minority carrier density from nᵢ and doping.','Why does a semiconductor’s resistance fall with temperature?','Draw donor and acceptor levels.']},
  quiz:[
    {tag:'NCERT-type',q:'Silicon doped with phosphorus is…',options:['n-type','p-type','intrinsic','an insulator'],answer:0,why:'Pentavalent donor.'},
    {tag:'Board-style',q:'In an n-type semiconductor nₑ = 10²² m⁻³ and nᵢ = 10¹⁶ m⁻³. nₕ is…',options:['10¹⁰ m⁻³','10¹⁶ m⁻³','10²² m⁻³','10⁶ m⁻³'],answer:0,why:'$n_i^2/n_e$.'},
    {tag:'JEE-style',q:'The band gap that makes a material an insulator at room temperature is closest to…',options:['5 eV','1 eV','0.7 eV','0 eV'],answer:0,why:'Diamond 5.4 eV.'},
    {tag:'NEET-style',q:'A p-type semiconductor as a whole is…',options:['neutral','positive','negative','positive at high T'],answer:0,why:'Neutral atoms added.'},
    {tag:'GUJCET-style',q:'When a semiconductor is heated, its resistance…',options:['decreases','increases','stays the same','becomes zero'],answer:0,why:'More carriers.'},
    {tag:'Board-style',q:'Which impurity gives a p-type semiconductor when added to germanium?',options:['indium','arsenic','antimony','phosphorus'],answer:0,why:'Trivalent.'}]
};

// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
const C8='NCERT Physics XII · Ch 8 Electromagnetic Waves';
const D={part:'wave',f:25,E0:6.3,er:1,r:12,d:5,I:.15,lg:-6.3};
export default {
  slug:'em-waves', title:'Electromagnetic Waves: E and B Travelling Together', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:8,chapterTitle:'Electromagnetic Waves',ref:C8+' · Displacement current; electromagnetic waves; electromagnetic spectrum'},
  question:'What is an electromagnetic wave, and how is light related to radio waves and X-rays?',
  steps:[
    {id:'wave',title:'E and B at right angles',shot:'wave',set:{...D},auto:'go',focus:['f'],
     predict:{q:'E points along y and B along z. The wave travels along…',options:['+x (the direction of E × B)','y','z'],answer:0},
     question:'How are E, B and the direction of travel arranged?',action:'Watch the orange E wave and the blue B wave move along x.',
     expected:'E and B are at right angles to each other and to the direction of travel, so the wave is transverse. They rise and fall together (in phase) and the wave moves along E × B. Here Ey = E0 sin(kx − ωt) and Bz = B0 sin(kx − ωt).',
     conclusion:'$E_y=E_0\\sin(kx-\\omega t),\\ B_z=B_0\\sin(kx-\\omega t)$',ref:C8+' · Electromagnetic waves'},
    {id:'ratio',title:'How big is B?',shot:'wave',set:{...D},auto:'go',focus:['E0'],
     predict:{q:'A 25 MHz wave has E = 6.3 V/m at some point. B there is…',options:['2.1 × 10⁻⁸ T','6.3 T','1.9 × 10⁹ T'],answer:0},
     question:'How are the sizes of E and B linked?',action:'Change E0 and read B0. The two waves are drawn to different scales.',
     expected:'B = E/c = 6.3/(3 × 10⁸) = 2.1 × 10⁻⁸ T, along z when E is along y and the wave goes along x. The magnetic field of a light wave is tiny in tesla, but it carries as much energy as the electric field.',
     conclusion:'$B_0=\\dfrac{E_0}{c}$',ref:C8+' · Electromagnetic waves (NCERT example)'},
    {id:'speed',title:'The speed of light',shot:'wave',set:{...D,er:2.25},auto:'go',focus:['er'],
     predict:{q:'Maxwell found the speed of the wave from μ0 and ε0 alone. It came out as…',options:['the speed of light','the speed of sound','infinite'],answer:0},
     question:'Why did Maxwell conclude that light is an electromagnetic wave?',action:'Read v. Change εr to see a wave in glass (εr ≈ 2.25 for light).',
     expected:'c = 1/√(μ0ε0) = 3.00 × 10⁸ m/s, the measured speed of light. In a material v = 1/√(με), so with εr = 2.25 (and μr = 1) v = 2 × 10⁸ m/s. The frequency stays the same, so the wavelength shrinks.',
     conclusion:'$c=\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}},\\ v=\\dfrac{1}{\\sqrt{\\mu\\varepsilon}}$',ref:C8+' · Electromagnetic waves'},
    {id:'numbers',title:'Wave numbers',shot:'wave',set:{...D,f:50,E0:120},auto:'go',focus:['f'],
     predict:{q:'E0 = 120 N/C, f = 50 MHz. The wavelength is…',options:['6 m','60 m','0.6 m'],answer:0},
     question:'How do you get B0, ω, k and λ?',action:'Read the values, then try another frequency.',
     expected:'B0 = E0/c = 400 nT, ω = 2πf = 3.14 × 10⁸ rad/s, λ = c/f = 6.0 m and k = 2π/λ = 1.05 rad/m.',
     conclusion:'$\\lambda=\\dfrac{c}{\\nu},\\ k=\\dfrac{2\\pi}{\\lambda},\\ \\omega=2\\pi\\nu$',ref:C8+' · Electromagnetic waves (NCERT exercise)'},
    {id:'cap',title:'Displacement current',shot:'cap',set:{...D,part:'cap'},auto:'go',focus:['I','r'],
     predict:{q:'A capacitor with plates of radius 12 cm, 5 cm apart, is charged at 0.15 A. The displacement current between the plates is…',options:['0.15 A','zero, no charge crosses','0.075 A'],answer:0},
     question:'How can there be a magnetic field around the gap, where no charge flows?',action:'Watch the electric field grow between the plates and the blue rings of B around the wire and the gap.',
     expected:'C = ε0A/d = 8.0 pF and dV/dt = I/C = 1.87 × 10¹⁰ V/s. The growing field gives id = ε0 dΦE/dt = 0.15 A, the same as in the wires, so Ampere’s law (with Maxwell’s addition) gives the same B around the gap as around the wire.',
     conclusion:'$i_d=\\varepsilon_0\\dfrac{d\\Phi_E}{dt}$',ref:C8+' · Displacement current (NCERT exercise)'},
    {id:'spectrum',title:'The spectrum',shot:'spectrum',set:{...D,part:'spectrum',lg:-6.3},focus:['lg'],
     predict:{q:'Which of these has the longest wavelength?',options:['microwaves','visible light','X-rays'],answer:0},
     question:'What makes light different from radio waves or X-rays?',action:'Slide the wavelength from gamma rays to radio waves and read how each is made and detected.',
     expected:'Only the wavelength (and so the frequency) differs; all travel at c in vacuum. From short to long: gamma rays, X-rays, ultraviolet, visible light (400–700 nm), infrared, microwaves, radio waves.',
     conclusion:'All are electromagnetic waves; $c=\\nu\\lambda$ for every band.',ref:C8+' · Electromagnetic spectrum'}],
  recap:{
    formulas:['c=\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}','B_0=\\dfrac{E_0}{c}','c=\\nu\\lambda','k=\\dfrac{2\\pi}{\\lambda}','i_d=\\varepsilon_0\\dfrac{d\\Phi_E}{dt}'],
    points:['E, B and the direction of travel are mutually perpendicular.','E and B oscillate in phase.','EM waves need no medium.','A changing electric field is a source of magnetic field (displacement current).','The spectrum is one family of waves, ordered by wavelength.'],
    mistakes:['Thinking B is weaker in energy because B0 is so small in tesla.','Putting E and B a quarter cycle apart.','Forgetting that the frequency, not the wavelength, stays the same in a medium.','Using c in a material.','Mixing up the order of the spectrum.'],
    exam:['B0 from E0 and the other way round.','λ, k, ω from a wave equation.','Displacement current in a charging capacitor.','Order of the spectrum, with uses.','How each band is produced and detected.']},
  quiz:[
    {tag:'NCERT-type',q:'E0 of a wave is 30 V/m. B0 is…',options:['10⁻⁷ T','9 × 10⁹ T','3 × 10⁻⁸ T','10⁷ T'],answer:0,why:'$30/(3\\times10^8)$.'},
    {tag:'Board-style',q:'Which is produced by the vibration of atoms and molecules?',options:['infrared','X-rays','gamma rays','radio waves'],answer:0,why:'NCERT’s table of the spectrum.'},
    {tag:'JEE-style',q:'A wave Ey = E0 sin(kx − ωt) has B along…',options:['+z','−z','+y','x'],answer:0,why:'E × B must point along +x.'},
    {tag:'NEET-style',q:'The frequency of a 3 cm microwave is…',options:['10 GHz','1 GHz','100 MHz','9 GHz'],answer:0,why:'$3\\times10^8/0.03$.'},
    {tag:'GUJCET-style',q:'The idea of displacement current is due to…',options:['Maxwell','Faraday','Ampere','Hertz'],answer:0,why:'Maxwell added it to Ampere’s law.'},
    {tag:'Board-style',q:'In vacuum, X-rays and radio waves differ in…',options:['wavelength','speed','being transverse','needing a medium'],answer:0,why:'Same speed c; different λ.'}]
};

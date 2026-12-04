// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 12 Atoms); numbers and pages not checked.
// Series names (Lyman, Balmer, Paschen …) are not in the rationalised book; they appear as a reference label only (JEE/NEET use them).
const C12='NCERT Physics XII · Ch 12 Atoms';
const BO=C12+' · Bohr model of the hydrogen atom',EL=BO+' · energy levels',LS=C12+' · The line spectra of the hydrogen atom',DB=C12+' · de Broglie’s explanation of Bohr’s second postulate of quantisation';
const B={n:1,ni:3,nf:2,deb:0};
export default {
  slug:'bohr-model', title:'Bohr Model of the Hydrogen Atom', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:12,chapterTitle:'Atoms',ref:BO},
  question:'Why does hydrogen glow only in a few sharp colours instead of a rainbow?',
  steps:[
    {id:'orbits',title:'Only some orbits are allowed',shot:'atom',set:{...B,n:1},focus:['n'],caption:'Hydrogen: one proton, one electron',
     predict:{q:'Bohr orbit n = 2 compared with n = 1 has a radius…',options:['4 times larger','2 times larger','the same'],answer:0},
     question:'Where can the electron be?',action:'Step n from 1 to 6.',
     expected:'Only orbits with angular momentum nh/2π are allowed, and their radii go as n²: 0.53 Å, 2.1 Å, 4.8 Å, … The electron also slows down further out, v = 2.18 × 10⁶/n m/s.',
     conclusion:'$r_n=n^2a_0$, $a_0=0.53$ Å',ref:BO+' (NCERT example)'},
    {id:'energy',title:'Energy levels',shot:'levels',set:{...B,n:1},focus:['n'],
     predict:{q:'NCERT exercise: the ground state energy is −13.6 eV. The electron’s kinetic energy there is…',options:['+13.6 eV','−13.6 eV','+27.2 eV'],answer:0},
     question:'Why is the energy negative, and how does it split up?',action:'Read E, K and U for each n.',
     expected:'E = −13.6/n² eV: negative because the electron is bound. K = +13.6 eV and U = −27.2 eV in the ground state (K = −E, U = 2E). The levels crowd together towards 0 eV, where the electron is free.',
     conclusion:'$E_n=-\\dfrac{13.6}{n^2}$ eV',ref:EL+' (NCERT exercise)'},
    {id:'emit',title:'A jump down gives out light',shot:'main',set:{...B,n:3,ni:3,nf:2},auto:'emit',focus:['ni','nf'],
     predict:{q:'The electron drops from n = 3 to n = 2. The light given out is…',options:['red, 656 nm','violet, 410 nm','ultraviolet, 122 nm'],answer:0},
     question:'Where do the colours come from?',action:'Press “Emit” and watch the photon; try other pairs.',
     expected:'The photon carries away the energy difference: E₃ − E₂ = 1.89 eV, so λ = 1240/1.89 = 656 nm, the red line of hydrogen. Each pair of levels gives one exact wavelength, so the spectrum is a set of sharp lines.',
     conclusion:'$h\\nu=E_i-E_f$',ref:LS},
    {id:'absorb',title:'Absorbing a photon',shot:'main',set:{...B,n:1,ni:4,nf:1},auto:'absorb',focus:['ni'],
     predict:{q:'NCERT exercise: a hydrogen atom in its ground state absorbs a photon and goes to n = 4. The photon’s wavelength was about…',options:['97 nm','122 nm','656 nm'],answer:0},
     question:'What light can a hydrogen atom absorb?',action:'Press “Absorb”.',
     expected:'It needs exactly E₄ − E₁ = 13.6(1 − 1/16) = 12.75 eV: λ = 1240/12.75 = 97 nm, ν = 3.1 × 10¹⁵ Hz. A photon of any other energy (below 13.6 eV) passes by.',
     conclusion:'Absorption lines match emission lines.',ref:LS+' (NCERT exercise)'},
    {id:'beam',title:'Excited by a 12.5 eV beam',shot:'levels',set:{...B,n:3,ni:3,nf:1},focus:['ni','nf'],
     predict:{q:'NCERT exercise: 12.5 eV electrons hit hydrogen gas. How many different lines can the gas then give out?',options:['3','1','6'],answer:0},
     question:'Which levels can be reached, and what comes back out?',action:'Check E₃ − E₁ and E₄ − E₁ against 12.5 eV, then try the jumps 3→1, 3→2 and 2→1.',
     expected:'E₃ − E₁ = 12.09 eV fits under 12.5 eV, but E₄ − E₁ = 12.75 eV does not, so atoms reach n = 3. Coming down they give 3→1 (102.6 nm), 2→1 (121.6 nm) and 3→2 (656 nm).',
     conclusion:'From level n: $\\dfrac{n(n-1)}{2}$ possible lines.',ref:LS+' (NCERT exercise)'},
    {id:'series',title:'Families of lines',shot:'levels',set:{...B,n:5,ni:5,nf:2},focus:['ni','nf'],
     predict:{q:'All jumps that end on n = 1 give light that is…',options:['ultraviolet','visible','infrared'],answer:0},
     question:'Why are some lines visible and others not?',action:'Keep n end fixed and change the upper level; then change n end.',
     expected:'Jumps to n = 1 are big (10.2 eV or more): ultraviolet. Jumps to n = 2 give the visible lines (656, 486, 434, 410 nm). Jumps to n = 3 are small: infrared. These families are called the Lyman, Balmer and Paschen series; the names are not in the rationalised NCERT, but JEE and NEET use them.',
     conclusion:'Ending level sets the region of the spectrum.',ref:LS},
    {id:'wave',title:'Why these orbits? Electron waves',shot:'atom',set:{...B,n:3,deb:1},focus:['n'],
     predict:{q:'On the n = 3 orbit, how many electron wavelengths fit round the circle?',options:['exactly 3','about 3.5','exactly 9'],answer:0},
     question:'What picks out the allowed orbits?',action:'Step n and count the waves.',
     expected:'With λ = h/(mv), the orbit length 2πrₙ holds exactly n wavelengths, so the wave closes on itself. That is the same as L = mvr = nh/2π, Bohr’s rule.',
     conclusion:'$2\\pi r_n=n\\lambda$ ⇔ $L=\\dfrac{nh}{2\\pi}$',ref:DB}],
  recap:{
    formulas:['L=\\dfrac{nh}{2\\pi}','r_n=n^2a_0','v_n=\\dfrac{v_1}{n}','E_n=-\\dfrac{13.6}{n^2}\\ \\text{eV}','h\\nu=E_i-E_f','\\lambda\\,(\\text{nm})=\\dfrac{1240}{\\Delta E\\,(\\text{eV})}'],
    points:['Only orbits with L = nh/2π are allowed.','r ∝ n², v ∝ 1/n, E ∝ −1/n².','K = −E, U = 2E.','A jump gives one photon of exact energy.','2πr = nλ: the electron wave fits the orbit.'],
    mistakes:['Writing E positive.','Using r ∝ n instead of n².','Forgetting hc = 1240 eV nm gives λ in nm.','Counting lines from level n as n − 1 (it is n(n−1)/2).','Thinking any photon above 10.2 eV is absorbed.'],
    exam:['Bohr’s postulates.','Derive rₙ and Eₙ.','Energy level diagram and transitions.','Wavelength of a given transition.','de Broglie’s explanation of quantised orbits.']},
  quiz:[
    {tag:'NCERT-type',q:'The energy of hydrogen in n = 2 is…',options:['−3.4 eV','−6.8 eV','−13.6 eV','+3.4 eV'],answer:0,why:'$-13.6/4$.'},
    {tag:'Board-style',q:'The radius of the third Bohr orbit is how many times the first?',options:['9','3','6','27'],answer:0,why:'$r\\propto n^2$.'},
    {tag:'JEE-style',q:'An electron jumps from n = 4 to n = 2 in hydrogen. The photon energy is…',options:['2.55 eV','3.4 eV','0.85 eV','10.2 eV'],answer:0,why:'$-0.85-(-3.4)$.'},
    {tag:'NEET-style',q:'Hydrogen atoms in n = 4 can give out how many different spectral lines?',options:['6','4','3','10'],answer:0,why:'$4\\times3/2$.'},
    {tag:'GUJCET-style',q:'In the ground state of hydrogen, the potential energy of the electron is…',options:['−27.2 eV','−13.6 eV','+13.6 eV','+27.2 eV'],answer:0,why:'$U=2E$.'},
    {tag:'Board-style',q:'The speed of the electron in the second Bohr orbit compared with the first is…',options:['half','double','the same','a quarter'],answer:0,why:'$v\\propto1/n$.'}]
};

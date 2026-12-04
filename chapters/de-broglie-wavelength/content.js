// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 11); numbers and pages not checked.
// The Davisson–Germer experiment is not in the rationalised book; it is mentioned only as "crystals can diffract electrons".
const C11='NCERT Physics XII · Ch 11 Dual Nature of Radiation and Matter';
const WM=C11+' · Wave nature of matter';
const B={part:'e',V:100,mb:150,vb:30};
export default {
  slug:'de-broglie-wavelength', title:'Matter Waves: the de Broglie Wavelength', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:11,chapterTitle:'Dual Nature of Radiation and Matter',ref:WM},
  question:'If light can behave like particles, can an electron, or a cricket ball, behave like a wave?',
  steps:[
    {id:'wave',title:'An electron has a wavelength',shot:'gun',set:{...B},focus:['V'],caption:'Electron accelerated through 100 V',
     predict:{q:'An electron accelerated through 100 V has a de Broglie wavelength of about…',options:['0.12 nm, the size of the gaps between atoms','500 nm, like visible light','10⁻³⁴ m, far too small to matter'],answer:0},
     question:'How long is an electron’s wave?',action:'Compare the blue wave with the row of atoms.',
     expected:'p = √(2meV) = 5.40 × 10⁻²⁴ kg m/s, so λ = h/p = 0.123 nm. That is about the spacing of atoms in a crystal, so a crystal can diffract electrons the way a grating diffracts light.',
     conclusion:'$\\lambda=\\dfrac{h}{p}$',ref:WM},
    {id:'voltage',title:'Faster means shorter',shot:'gun',set:{...B,V:100},focus:['V'],
     predict:{q:'You raise V from 100 V to 400 V. The wavelength…',options:['halves','quarters','doubles'],answer:0},
     question:'How does λ depend on the accelerating voltage?',action:'Slide V from 100 to 400.',
     expected:'K = eV, so p ∝ √V and λ ∝ 1/√V: four times the voltage halves λ, from 0.123 nm to 0.061 nm. For an electron λ = 1.227/√V nm.',
     conclusion:'$\\lambda_e=\\dfrac{1.227}{\\sqrt V}$ nm',ref:WM},
    {id:'example',title:'NCERT example: a fast electron',shot:'gun',set:{...B,V:83},focus:['V'],
     predict:{q:'NCERT: an electron moves at 5.4 × 10⁶ m/s. Its de Broglie wavelength is…',options:['0.135 nm','1.35 nm','0.0135 nm'],answer:0},
     question:'What is λ for an electron of known speed?',action:'Read v (83 V gives 5.4 × 10⁶ m/s) and λ.',
     expected:'λ = h/(mv) = 6.63 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 5.4 × 10⁶) = 1.35 × 10⁻¹⁰ m = 0.135 nm.',
     conclusion:'$\\lambda=\\dfrac{h}{mv}$',ref:WM+' (NCERT example)'},
    {id:'ball',title:'A cricket ball',shot:'ruler',set:{...B},focus:['mb','vb'],
     predict:{q:'NCERT: a 150 g ball at 30 m/s. Why do we never see it diffract?',options:['its λ is about 10⁻³⁴ m, far smaller than anything','it has no wavelength','its λ is too long'],answer:0},
     question:'Why don’t everyday objects show wave behaviour?',action:'Find the ball’s λ on the ruler, then change m and v.',
     expected:'λ = h/(mv) = 6.63 × 10⁻³⁴ / (0.15 × 30) = 1.47 × 10⁻³⁴ m, about 10²⁰ times smaller than a nucleus. No slit or crystal is anywhere near that small, so the wave never shows.',
     conclusion:'Big $mv$, tiny $\\lambda$.',ref:WM+' (NCERT example)'},
    {id:'heavier',title:'Protons and alpha particles',shot:'gun',set:{...B,part:'p'},focus:['V'],
     predict:{q:'An electron, a proton and an alpha particle have the same kinetic energy. The shortest de Broglie wavelength belongs to…',options:['the alpha particle','the electron','the proton'],answer:0},
     question:'How does the mass change λ?',action:'Press the particle button to cycle through electron, proton and alpha.',
     expected:'For the same kinetic energy, p = √(2mK), so λ ∝ 1/√m: the heaviest, the alpha, has the shortest wave. Through the same V, the alpha also gets twice the energy, so its λ is 1/√8 of a proton’s.',
     conclusion:'$\\lambda=\\dfrac{h}{\\sqrt{2mK}}$',ref:WM+' (NCERT exercise)'},
    {id:'photon',title:'Same wavelength, different energy',shot:'gun',set:{...B,V:1.51},focus:['V'],
     predict:{q:'NCERT exercise: an electron and a photon both have λ = 1 nm. They have the same…',options:['momentum','energy','speed'],answer:0},
     question:'Compare an electron and a photon of the same wavelength.',action:'Read p and K for the electron at 1.51 V.',
     expected:'Both have p = h/λ = 6.63 × 10⁻²⁵ kg m/s. But the photon’s energy is pc = 1.24 keV, while the electron’s is p²/2m = 1.51 eV.',
     conclusion:'Photon $E=pc$; electron $K=p^2/2m$.',ref:WM+' (NCERT exercise)'}],
  recap:{
    formulas:['\\lambda=\\dfrac{h}{p}=\\dfrac{h}{mv}','\\lambda=\\dfrac{h}{\\sqrt{2mK}}','\\lambda=\\dfrac{h}{\\sqrt{2mqV}}','\\lambda_e=\\dfrac{1.227}{\\sqrt V}\\ \\text{nm}'],
    points:['Every moving particle has a wavelength h/p.','Electrons at tens of volts have λ near atomic spacings.','Everyday objects have absurdly small λ.','For the same K, heavier particles have shorter λ.','Same λ means same momentum, not same energy.'],
    mistakes:['Using 1.227/√V for protons or alpha particles.','Forgetting K = qV with q = 2e for an alpha.','Using E = pc for an electron.','Mixing up nm and Å (1 Å = 0.1 nm).','Taking mass in g instead of kg.'],
    exam:['de Broglie relation and its meaning.','λ for an electron accelerated through V.','Why we do not see the wave nature of a ball.','Ratio of λ for particles with the same K or V.','Electron versus photon of the same λ.']},
  quiz:[
    {tag:'NCERT-type',q:'An electron is accelerated through 100 V. Its de Broglie wavelength is about…',options:['0.123 nm','1.23 nm','12.3 nm','0.0123 nm'],answer:0,why:'$1.227/\\sqrt{100}$ nm.'},
    {tag:'Board-style',q:'The de Broglie wavelength of a particle is inversely proportional to its…',options:['momentum','energy','charge','size'],answer:0,why:'$\\lambda=h/p$.'},
    {tag:'JEE-style',q:'A proton and an alpha particle are accelerated through the same V. λ_p : λ_α is…',options:['2√2 : 1','1 : 2√2','2 : 1','1 : 2'],answer:0,why:'$\\lambda\\propto 1/\\sqrt{mq}$: $\\sqrt8$.'},
    {tag:'NEET-style',q:'The kinetic energy of an electron is made four times larger. Its de Broglie wavelength becomes…',options:['half','one quarter','double','four times'],answer:0,why:'$\\lambda\\propto1/\\sqrt K$.'},
    {tag:'GUJCET-style',q:'A 60 g ball moves at 1 m/s. Its de Broglie wavelength is about…',options:['1.1 × 10⁻³² m','1.1 × 10⁻²⁹ m','6.6 × 10⁻³⁴ m','1.1 × 10⁻³⁵ m'],answer:0,why:'$6.63\\times10^{-34}/0.06$.'},
    {tag:'Board-style',q:'An electron and a photon have the same wavelength. They have the same…',options:['momentum','kinetic energy','speed','total energy'],answer:0,why:'$p=h/\\lambda$ for both.'}]
};

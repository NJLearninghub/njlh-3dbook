// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 11 Dual Nature of Radiation and Matter); numbers and pages not checked.
const C11='NCERT Physics XII · Ch 11 Dual Nature of Radiation and Matter';
const PE=C11+' · Photoelectric effect',EX=C11+' · Experimental study of the photoelectric effect',EI=C11+' · Einstein’s photoelectric equation: energy quantum of radiation',PH=C11+' · Particle nature of light: the photon';
const B={m:0,nu:7,inten:60,V:1};
export default {
  slug:'photoelectric-effect', title:'The Photoelectric Effect', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:11,chapterTitle:'Dual Nature of Radiation and Matter',ref:EX},
  question:'Why can dim blue light knock electrons out of a metal when bright red light cannot?',
  steps:[
    {id:'emit',title:'Light knocks out electrons',shot:'main',set:{...B},focus:['inten'],caption:'Caesium plate, violet light',
     predict:{q:'Violet light (7 × 10¹⁴ Hz) falls on caesium. Electrons come out…',options:['at once, as soon as the light is on','only after the plate warms up','not at all'],answer:0},
     question:'What happens when light falls on a metal?',action:'Watch the electrons cross to A and the current.',
     expected:'Electrons leave C straight away and the ammeter shows a current. There is no delay, even for dim light.',
     conclusion:'Light can free electrons from a metal surface.',ref:PE},
    {id:'threshold',title:'Too low a frequency',shot:'main',set:{...B,nu:4.8,inten:100,V:2},focus:['nu'],
     predict:{q:'Very bright red light (4.8 × 10¹⁴ Hz) on caesium, whose threshold is 5.16 × 10¹⁴ Hz. Electrons come out…',options:['none at all','a few','more than with violet'],answer:0},
     question:'Does making the light brighter help?',action:'Turn intensity to 100 %, then raise ν past 5.16.',
     expected:'Below ν₀ there is no emission at any brightness. Each photon carries only hν = 1.99 eV, less than the 2.14 eV needed, and an electron cannot save up energy from several photons.',
     conclusion:'Emission only if $\\nu>\\nu_0=\\phi_0/h$.',ref:EI},
    {id:'intensity',title:'Brighter light, more current',shot:'graphs',set:{...B,inten:30,V:2},focus:['inten'],
     predict:{q:'You triple the intensity. The saturation current…',options:['triples, and the stopping potential stays the same','triples, and the stopping potential rises','stays the same'],answer:0},
     question:'What does intensity change, and what not?',action:'Press “Keep this curve”, set intensity to 90 %, then press “Sweep V”.',
     expected:'More photons per second free more electrons, so the saturation current triples. Each electron still gets one photon’s worth, so the fastest are no faster: both curves end at the same −V₀.',
     conclusion:'$I_{\\text{sat}}\\propto$ intensity; $V_0$ independent of intensity.',ref:EX},
    {id:'stopping',title:'Stopping potential',shot:'tube',set:{...B,nu:6,V:-.2},focus:['V'],
     predict:{q:'NCERT exercise: caesium (φ₀ = 2.14 eV), light of 6.0 × 10¹⁴ Hz. The current stops at a collector potential of about…',options:['−0.35 V','−2.49 V','−2.14 V'],answer:0},
     question:'How hard must A push back to stop every electron?',action:'Lower V slowly until the current is zero.',
     expected:'hν = 2.49 eV, so K_max = 2.49 − 2.14 = 0.35 eV. A retarding potential of 0.35 V turns back even the fastest electrons (v_max ≈ 3.5 × 10⁵ m/s).',
     conclusion:'$eV_0=K_{\\max}=h\\nu-\\phi_0$',ref:EI+' (NCERT exercise)'},
    {id:'freq',title:'Higher frequency, faster electrons',shot:'graphs',set:{...B,nu:6,V:1},focus:['nu'],
     predict:{q:'As ν goes up, the stopping potential…',options:['rises in a straight line','stays the same','rises as ν²'],answer:0},
     question:'How does V₀ depend on ν?',action:'Raise ν from 6 to 12 and follow the dot on the lower graph.',
     expected:'V₀ = (h/e)ν − φ₀/e: a straight line of slope h/e = 4.14 × 10⁻¹⁵ V s that cuts the axis at ν₀. Millikan used this slope to measure h.',
     conclusion:'Slope $h/e$, intercept $\\nu_0$.',ref:EI},
    {id:'metals',title:'Different metals',shot:'graphs',set:{...B,m:4,nu:12,V:1},focus:['nu'],
     predict:{q:'Copper has φ₀ = 4.65 eV. Its line on the V₀–ν graph compared with caesium’s is…',options:['parallel, but starting at a higher ν₀','steeper','the same line'],answer:0},
     question:'What changes from one metal to another?',action:'Press “Metal → next” a few times.',
     expected:'Every line has the same slope h/e; only ν₀ = φ₀/h changes. Copper needs ν above 11.2 × 10¹⁴ Hz (ultraviolet), while caesium works with visible light.',
     conclusion:'Same slope, different threshold.',ref:EI+' (NCERT Table of work functions)'},
    {id:'photon',title:'One photon, one electron',shot:'main',set:{...B,nu:6,inten:20,V:1},focus:['inten'],
     predict:{q:'NCERT example: a 2.0 mW laser at 6.0 × 10¹⁴ Hz sends out photons at a rate of about…',options:['5 × 10¹⁵ per second','5 × 10⁶ per second','2 × 10⁻³ per second'],answer:0},
     question:'What is light made of in this experiment?',action:'Read hν, then lower the intensity and watch the electrons thin out.',
     expected:'One photon has hν = 6.63 × 10⁻³⁴ × 6 × 10¹⁴ = 3.98 × 10⁻¹⁹ J, so 2 × 10⁻³ W is 5.0 × 10¹⁵ photons each second. Dimmer light means fewer photons, not weaker ones: fewer electrons, same top speed.',
     conclusion:'$E=h\\nu$; intensity counts photons.',ref:PH+' (NCERT example)'}],
  recap:{
    formulas:['E=h\\nu','K_{\\max}=h\\nu-\\phi_0','eV_0=K_{\\max}','\\nu_0=\\dfrac{\\phi_0}{h}','V_0=\\dfrac{h}{e}\\nu-\\dfrac{\\phi_0}{e}'],
    points:['No emission below ν₀, however bright the light.','Emission is instant.','Saturation current ∝ intensity.','V₀ depends on ν and the metal, not on intensity.','V₀–ν lines are parallel with slope h/e.'],
    mistakes:['Thinking brighter light gives faster electrons.','Forgetting to convert eV to J (× 1.6 × 10⁻¹⁹).','Mixing up threshold frequency and threshold wavelength.','Taking stopping potential as positive collector potential.','Using λ in nm with c in m/s without converting.'],
    exam:['Einstein’s photoelectric equation and its three laws.','I–V curves for different intensities and frequencies.','V₀–ν graph: slope and intercept.','Why wave theory fails.','Numericals on K_max, V₀ and ν₀.']},
  quiz:[
    {tag:'NCERT-type',q:'Work function 2.0 eV, photon energy 3.0 eV. The stopping potential is…',options:['1.0 V','5.0 V','3.0 V','2.0 V'],answer:0,why:'$K_{\\max}=1$ eV.'},
    {tag:'Board-style',q:'Doubling the intensity of light above threshold…',options:['doubles the photocurrent','doubles the stopping potential','doubles K_max','changes nothing'],answer:0,why:'More photons, same energy each.'},
    {tag:'JEE-style',q:'Light of 4.0 eV photons gives V₀ = 1.5 V. For 6.0 eV photons, V₀ is…',options:['3.5 V','2.25 V','3.0 V','4.5 V'],answer:0,why:'$\\phi_0=2.5$ eV.'},
    {tag:'NEET-style',q:'The slope of the V₀ against ν graph is…',options:['h/e','e/h','h','φ₀/e'],answer:0,why:'$V_0=(h/e)\\nu-\\phi_0/e$.'},
    {tag:'GUJCET-style',q:'Threshold wavelength of a metal with φ₀ = 2.48 eV is about…',options:['500 nm','248 nm','620 nm','400 nm'],answer:0,why:'$1240/2.48$ nm.'},
    {tag:'Board-style',q:'Which is independent of intensity?',options:['stopping potential','photocurrent','number of electrons per second','photons per second'],answer:0,why:'It depends only on ν and φ₀.'}]
};

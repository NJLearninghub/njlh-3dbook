// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 9); section numbers and pages not checked, so none are given.
// Dropped from the rationalised book and left out here: advanced sunrise and delayed sunset, mirage, sparkling of diamond.
const C9='NCERT Physics XII · Ch 9 Ray Optics and Optical Instruments';
const RF=C9+' · Refraction',TI=C9+' · Total internal reflection';
const S={part:'snell',cone:false,view:0},Dp={part:'depth',cone:false,view:0};
export default {
  slug:'refraction-and-tir', title:'Refraction, Apparent Depth and Total Internal Reflection', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:9,chapterTitle:'Ray Optics and Optical Instruments',ref:RF},
  question:'Why does light bend at a surface, and how can a glass fibre trap light so that none escapes?',
  steps:[
    {id:'in',title:'Into a denser medium',shot:'snell',set:{...S,n1:1,n2:1.5,i:30},focus:['i','n2'],caption:'Air above, glass (n = 1.5) below',
     predict:{q:'A ray goes from air into glass (n = 1.5) at i = 30°. The angle of refraction is about…',options:['19.5°','30°','45°'],answer:0},
     question:'Which way does the ray bend?',action:'Read r. Change i, then change n₂.',
     expected:'sin r = sin 30°/1.5 = 0.333, so r = 19.5°: the ray bends towards the normal. The ratio sin i/sin r stays 1.5 for every i: that ratio is n₂₁, the refractive index of glass with respect to air.',
     conclusion:'$n_{21}=\\dfrac{\\sin i}{\\sin r}=\\dfrac{n_2}{n_1}$',ref:RF},
    {id:'out',title:'Out into a rarer medium',shot:'snell',set:{...S,n1:1.5,n2:1,i:10},auto:'go',focus:['i'],
     predict:{q:'Now the ray goes from glass into air and i keeps growing. The refracted ray…',options:['bends further from the normal until it skims the surface','bends towards the normal','always leaves at 30°'],answer:0},
     question:'What happens as i grows when light leaves the glass?',action:'Watch the sweep. Pause it when the green ray lies along the surface.',
     expected:'Leaving a denser medium the ray bends away from the normal, so r is always larger than i. At about 41.8° for n = 1.5, r reaches 90° and the green ray skims the surface. Past that there is no refracted ray at all.',
     conclusion:'Denser → rarer: $r>i$, and $r$ reaches 90° first.',ref:RF},
    {id:'crit',title:'The critical angle',shot:'snell',set:{...S,n1:1.33,n2:1,i:48.75},focus:['n1'],
     predict:{q:'For light going from water (n = 1.33) into air, the critical angle is about…',options:['48.75°','41.1°','24.4°'],answer:0},
     question:'Which angle of incidence makes r = 90°?',action:'Set n₁ to 1.52 (crown glass) and 2.42 (diamond) and read ic.',
     expected:'sin ic = 1/n = 1/1.33, so ic = 48.75°. Crown glass (1.52) gives 41.14° and diamond (2.42) 24.41°, as in the NCERT table. A denser medium has a smaller critical angle.',
     conclusion:'$\\sin i_c=\\dfrac1{n_{21}}$ (denser to rarer)',ref:TI+' (NCERT table of critical angles)'},
    {id:'tir',title:'Total internal reflection',shot:'snell',set:{...S,n1:1.33,n2:1,i:60},focus:['i'],
     predict:{q:'Light in water meets the surface at 60°. What happens?',options:['all of it reflects back into the water','it refracts out at a large angle','half goes out, half reflects'],answer:0},
     question:'Where does the light go when i > ic?',action:'Lower i through 48.75° and watch the red ray switch from faint to bold.',
     expected:'Above ic no light gets out: the surface acts as a perfect mirror. Below ic most light refracts out and only a little reflects (the faint red ray). Two conditions: light must go from denser to rarer, and i must exceed ic.',
     conclusion:'TIR needs denser → rarer and $i>i_c$.',ref:TI},
    {id:'depth',title:'Apparent depth',shot:'depth',set:{...Dp,H:12.5,n:1.33},focus:['n','H'],caption:'A coin at the bottom of 12.5 cm of water',
     predict:{q:'A needle lies under 12.5 cm of water (n = 1.33). Seen from straight above it seems to be at…',options:['9.4 cm','12.5 cm','16.6 cm'],answer:0},
     question:'Why does a tank look shallower than it is?',action:'Follow the two rays into the eye and their dashed extensions back. Change n to 1.63.',
     expected:'The rays bend away from the normal as they leave, so they seem to come from a point higher up: h′ = h/n = 12.5/1.33 = 9.4 cm. With a liquid of n = 1.63 the needle seems at 7.67 cm, so a microscope focused on it must move up by about 1.7 cm.',
     conclusion:'$h\'=\\dfrac hn$ (seen from straight above)',ref:RF+' (NCERT exercise)'},
    {id:'angle',title:'Seen at a slant',shot:'depth',set:{...Dp,H:12.5,n:1.33,view:45},focus:['view'],
     predict:{q:'You look at the needle at 45° from the vertical instead of straight down. It seems…',options:['even shallower','deeper than 9.4 cm','exactly 9.4 cm deep'],answer:0},
     question:'Does h/n hold at every angle?',action:'Slide the viewing angle from 0 to 70°.',
     expected:'h/n is the answer only when you look straight down (small angles). At a slant the bottom rises further: at 45° the needle seems only about 5.5 cm deep. This is why a pool looks shallowest far from your feet. (The slant formula is beyond NCERT.)',
     conclusion:'h′ = h/n is a near-normal (paraxial) result.',ref:RF+' (beyond NCERT: slant view)'},
    {id:'lamp',title:'A lamp at the bottom',shot:'depth',set:{...Dp,H:80,n:1.33,cone:true},focus:['H'],
     predict:{q:'A small lamp is 80 cm under water (n = 1.33). The light gets out through a circle of area about…',options:['2.6 m²','0.8 m²','20 m²'],answer:0},
     question:'Why does light leave only through a circle?',action:'Look at the three rays: green gets out, blue grazes the surface, red is totally reflected.',
     expected:'Rays that meet the surface beyond ic = 48.75° are totally reflected. The edge of the circle is where i = ic: radius = h tan ic = 80 × tan 48.75° = 91 cm, so the area is π(0.912)² = 2.6 m².',
     conclusion:'radius $=h\\tan i_c$',ref:TI+' (NCERT exercise)'},
    {id:'fibre',title:'Optical fibre',shot:'fibre',set:{part:'fibre',th:30,nc:1.68,ncl:1.44},focus:['th'],caption:'Core n = 1.68, cladding n = 1.44',
     predict:{q:'Core 1.68, cladding 1.44. A ray stays trapped if it enters the end of the fibre at…',options:['anything from 0° up to about 60°','only exactly 0°','more than 60°'],answer:0},
     question:'How does a fibre carry light round a corner?',action:'Raise θ until the ray starts leaking into the cladding.',
     expected:'The core–cladding critical angle is sin⁻¹(1.44/1.68) = 59°. A ray entering at θ refracts to r and meets the wall at 90° − r; it is trapped while that exceeds 59°, which holds for θ up to 60°. Each bounce is a total reflection, so almost no light is lost along the fibre.',
     conclusion:'Trapped while $\\sin\\theta<\\sqrt{n_1^2-n_2^2}$',ref:TI+' · Optical fibres (NCERT exercise)'}],
  recap:{
    formulas:['n_1\\sin i=n_2\\sin r','n_{21}=\\dfrac{n_2}{n_1}=\\dfrac1{n_{12}}','\\sin i_c=\\dfrac1{n_{21}}','h\'=\\dfrac hn','r_{\\text{circle}}=h\\tan i_c'],
    points:['Into a denser medium the ray bends towards the normal; into a rarer one, away.','The critical angle exists only from denser to rarer.','Beyond ic all the light reflects: total internal reflection.','A tank seen from above looks shallower: h′ = h/n.','Optical fibres trap light by repeated total internal reflection; the cladding must be rarer than the core.'],
    mistakes:['Measuring angles from the surface instead of the normal.','Using sin ic = 1/n when the second medium is not air (use n₂/n₁).','Expecting TIR when light goes from rarer to denser.','Using h′ = h/n for a slanted view.','Thinking the fibre’s cladding should be denser.'],
    exam:['Find r, n or ic from Snell’s law.','Apparent depth and the shift of a microscope.','Condition for total internal reflection.','Area through which light escapes from a submerged lamp.','Optical fibre: acceptance angle and uses.']},
  quiz:[
    {tag:'NCERT-type',q:'The critical angle for a glass (n = 1.5)–air surface is about…',options:['41.8°','48.8°','30°','60°'],answer:0,why:'$\\sin^{-1}(1/1.5)$.'},
    {tag:'Board-style',q:'A coin under 20 cm of water (n = 4/3) appears raised by…',options:['5 cm','15 cm','6.7 cm','26.7 cm'],answer:0,why:'$h\'=15$ cm, raised by 5 cm.'},
    {tag:'JEE-style',q:'Light goes from glass (1.5) into water (1.33). The critical angle is about…',options:['62.5°','41.8°','48.8°','no critical angle'],answer:0,why:'$\\sin i_c=1.33/1.5=0.887$.'},
    {tag:'NEET-style',q:'Total internal reflection is not possible when light goes from…',options:['air into water','water into air','glass into air','diamond into glass'],answer:0,why:'It needs denser → rarer.'},
    {tag:'GUJCET-style',q:'In an optical fibre, the refractive index of the cladding is…',options:['less than that of the core','more than that of the core','equal to that of the core','1 exactly'],answer:0,why:'Only then is there a critical angle at the wall.'},
    {tag:'Board-style',q:'sin i / sin r = 1.5 for air to glass. For glass to air, sin i / sin r is…',options:['0.67','1.5','2.25','1'],answer:0,why:'$n_{12}=1/n_{21}$.'}]
};

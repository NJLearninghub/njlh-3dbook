// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 9); section numbers and pages not checked, so none are given.
const C9='NCERT Physics XII · Ch 9 Ray Optics and Optical Instruments';
const RM=C9+' · Reflection of light by spherical mirrors',RL=C9+' · Refraction at spherical surfaces and by lenses';
const B={maker:false,f2:0,h:1.5};
export default {
  slug:'mirrors-and-lenses', title:'Mirrors and Lenses: Where the Image Forms', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:9,chapterTitle:'Ray Optics and Optical Instruments',ref:RM},
  question:'Where does a mirror or a lens put the image, and why is it sometimes real and upside down, sometimes virtual and upright?',
  steps:[
    {id:'cm1',title:'Concave mirror: a real image',shot:'bench',set:{...B,kind:'cm',f:7.5,u:10},focus:['u'],caption:'Concave mirror, R = 15 cm, object 10 cm in front',
     predict:{q:'A concave mirror has R = 15 cm. An object is 10 cm in front of it. The image forms…',options:['30 cm in front, inverted, 3 times as big','15 cm behind, erect','7.5 cm in front, same size'],answer:0},
     question:'Where do the three rays from the top of the object meet?',action:'Follow the orange, green and blue rays after they reflect. Read v and m.',
     expected:'f = R/2 = −7.5 cm, u = −10 cm. 1/v = 1/f − 1/u = −1/7.5 + 1/10, so v = −30 cm: 30 cm in front of the mirror. m = −v/u = −3: real, inverted and three times as tall. The rays really cross there, so a screen at 30 cm would show it.',
     conclusion:'$\\dfrac1v+\\dfrac1u=\\dfrac1f,\\quad m=-\\dfrac vu$',ref:RM+' (NCERT example)'},
    {id:'cm2',title:'Inside the focus: a virtual image',shot:'bench',set:{...B,kind:'cm',f:7.5,u:5},focus:['u'],
     predict:{q:'Same mirror, object now 5 cm away (inside F). The image is…',options:['15 cm behind the mirror, erect, 3 times as big','15 cm in front, inverted','there is no image'],answer:0},
     question:'What happens when the object is closer than F?',action:'The reflected rays now spread apart. Follow the dashed lines back behind the mirror.',
     expected:'1/v = −1/7.5 + 1/5 = +1/15, so v = +15 cm, behind the mirror. m = −(15)/(−5) = +3: virtual, erect, magnified. This is a shaving or make-up mirror.',
     conclusion:'A positive v for a mirror means the image is behind it: virtual.',ref:RM+' (NCERT example)'},
    {id:'walk',title:'Walk the object in',shot:'side',set:{...B,kind:'cm',f:15,u:60,h:1},auto:'go',focus:['u'],
     predict:{q:'An object walks in from 60 cm towards a concave mirror of f = 15 cm. Until it reaches F, the image…',options:['moves away from the mirror and grows','moves towards the mirror and shrinks','stays where it is'],answer:0},
     question:'How does the image move as the object comes closer?',action:'Watch the red image. Pause and drag the object to 30 cm (C) and to 15 cm (F).',
     expected:'At C (30 cm) the image is at C too, inverted and the same size. Closer than C the real image runs away and grows; at F it goes off to infinity. Inside F it jumps behind the mirror as a virtual, erect image.',
     conclusion:'Object at C → image at C, m = −1. Object at F → image at infinity.',ref:RM},
    {id:'vm',title:'Convex mirror: the rear-view mirror',shot:'bench',set:{...B,kind:'vm',f:15,u:30},focus:['u','f'],
     predict:{q:'Wherever you put the object in front of a convex mirror, the image is…',options:['virtual, erect and smaller','real and inverted','virtual and larger'],answer:0},
     question:'Why are convex mirrors used on cars?',action:'Drag the object from far to near. Watch the image stay small, erect and behind the mirror.',
     expected:'Here f = +15 cm, u = −30 cm: 1/v = 1/15 + 1/30, v = +10 cm, m = +1/3. The image is always behind the mirror, between the pole and F, erect and smaller, so a wide view fits into a small mirror.',
     conclusion:'Convex mirror: $f>0$; the image is always virtual, erect and diminished.',ref:RM},
    {id:'cl',title:'Convex lens',shot:'bench',set:{...B,kind:'cl',f:10,u:30},focus:['u'],
     predict:{q:'A convex lens of f = 10 cm, object 30 cm away. The image forms…',options:['15 cm behind the lens, inverted, half size','30 cm behind, same size','5 cm in front, erect'],answer:0},
     question:'Is the lens formula the same as the mirror formula?',action:'Read v and m, then drag the object to 20 cm (2F) and inside 10 cm.',
     expected:'For a lens 1/v − 1/u = 1/f: 1/v = 1/10 − 1/30, v = +15 cm, m = v/u = −0.5. Note the minus sign between 1/v and 1/u, and m = +v/u (not −v/u). At 2F the image is at 2F, same size; inside F the lens is a magnifying glass.',
     conclusion:'$\\dfrac1v-\\dfrac1u=\\dfrac1f,\\quad m=\\dfrac vu$',ref:RL},
    {id:'maker',title:'Lens maker’s formula',shot:'bench',set:{...B,kind:'cl',f:20,u:40,maker:true,n:1.55,R:22},focus:['n','R'],
     predict:{q:'You want an equi-convex lens of f = 20 cm from glass of n = 1.55. Each face needs a radius of…',options:['22 cm','11 cm','44 cm'],answer:0},
     question:'What decides a lens’s focal length?',action:'Change n and R. Watch f and the image move.',
     expected:'1/f = (n − 1)(1/R1 − 1/R2) with R1 = +R, R2 = −R: 1/20 = 0.55 × 2/R, so R = 22 cm. More curved faces (smaller R) or denser glass (larger n) give a shorter f and a stronger lens.',
     conclusion:'$\\dfrac1f=(n_{21}-1)\\left(\\dfrac1{R_1}-\\dfrac1{R_2}\\right),\\quad P=\\dfrac1f$',ref:RL+' (NCERT exercise)'},
    {id:'pair',title:'Lenses in contact',shot:'bench',set:{...B,kind:'cl',f:30,u:40,f2:-20},focus:['f2'],
     predict:{q:'A convex lens of 30 cm touches a concave lens of 20 cm. Together they act as…',options:['a diverging lens of 60 cm','a converging lens of 12 cm','a converging lens of 60 cm'],answer:0},
     question:'How do two thin lenses in contact combine?',action:'Read P and F, then set f₂ = 0 to take the second lens away, and try a positive f₂.',
     expected:'Powers add: P = 1/0.30 − 1/0.20 = 3.33 − 5 = −1.67 D, so F = −60 cm: the pair diverges, and the image is virtual and erect. Opticians add powers in dioptres in just this way.',
     conclusion:'$\\dfrac1F=\\dfrac1{f_1}+\\dfrac1{f_2},\\quad P=P_1+P_2$',ref:RL+' (NCERT exercise)'}],
  recap:{
    formulas:['\\dfrac1v+\\dfrac1u=\\dfrac1f\\ \\text{(mirror)},\\ m=-\\dfrac vu','\\dfrac1v-\\dfrac1u=\\dfrac1f\\ \\text{(lens)},\\ m=\\dfrac vu','f=\\dfrac R2','\\dfrac1f=(n_{21}-1)\\left(\\dfrac1{R_1}-\\dfrac1{R_2}\\right)','P=\\dfrac1{f\\,(\\text{m})},\\ P=P_1+P_2'],
    points:['Measure every distance from the pole or optical centre; along the incident light is positive.','Concave mirror and convex lens: f is negative and positive respectively, yet both converge.','Real images are inverted and can be caught on a screen; virtual images are erect.','Convex mirror and concave lens always give virtual, erect, smaller images.','Powers of thin lenses in contact add.'],
    mistakes:['Using the mirror formula for a lens (the sign between 1/v and 1/u differs).','Forgetting that u is negative for a real object.','Writing m = −v/u for a lens.','Using f in cm in P = 1/f (it must be in metres).','Taking R2 positive for a biconvex lens.'],
    exam:['Position, size and nature of the image.','Ray diagram for a given object position.','Lens maker’s formula: find f, n or R.','Power and focal length of lenses in contact.','Why convex mirrors are used as rear-view mirrors.']},
  quiz:[
    {tag:'NCERT-type',q:'A concave mirror has f = 20 cm. An object is 30 cm in front. The image is at…',options:['60 cm in front','12 cm behind','60 cm behind','12 cm in front'],answer:0,why:'$1/v=-1/20+1/30=-1/60$.'},
    {tag:'Board-style',q:'An object is at 2F of a convex lens. The image is…',options:['at 2F, real, inverted, same size','at F, real, point-sized','at infinity','virtual and magnified'],answer:0,why:'$u=-2f\\Rightarrow v=2f,\\ m=-1$.'},
    {tag:'JEE-style',q:'An equi-convex lens (n = 1.5) has f = 20 cm in air. The radius of each face is…',options:['20 cm','10 cm','40 cm','30 cm'],answer:0,why:'$1/20=0.5\\times2/R$.'},
    {tag:'NEET-style',q:'Lenses of +4 D and −2 D are in contact. The focal length of the pair is…',options:['+50 cm','−50 cm','+25 cm','+16.7 cm'],answer:0,why:'$P=+2$ D, $f=0.5$ m.'},
    {tag:'GUJCET-style',q:'A convex mirror of f = 20 cm, object at 20 cm. The magnification is…',options:['+0.5','−0.5','+2','−1'],answer:0,why:'$1/v=1/20+1/20$, $v=10$ cm, $m=-v/u=+0.5$.'},
    {tag:'Board-style',q:'Which of these can form a real image?',options:['a concave mirror','a convex mirror','a concave lens alone','a plane mirror'],answer:0,why:'Only converging elements form real images of real objects.'}]
};

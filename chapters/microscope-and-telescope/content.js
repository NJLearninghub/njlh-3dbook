// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 2 (Ch 9 Optical instruments); section numbers and pages not
// checked, so none are given. D = 25 cm throughout, as in NCERT.
const C9='NCERT Physics XII · Ch 9 Ray Optics and Optical Instruments';
const MI=C9+' · Optical instruments: the microscope',TE=C9+' · Optical instruments: telescope';
const SM={part:'simple',f:5},CM={part:'compound',fo:2,fe:6.25,s:15},TL={part:'telescope',Fo:144,Fe:6,al:.5};
export default {
  slug:'microscope-and-telescope', title:'Microscopes and Telescopes: Ray Paths and Magnifying Power', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:9,chapterTitle:'Ray Optics and Optical Instruments',ref:MI},
  question:'How do two lenses make tiny things and far things look big, and how much bigger?',
  steps:[
    {id:'mag',title:'A magnifying glass',shot:'bench',set:{...SM,fin:'near'},focus:['f'],caption:'Convex lens, f = 5 cm, image at 25 cm',
     predict:{q:'You read small print with a convex lens of f = 5 cm and see the image at 25 cm. The print looks how many times bigger than it does at 25 cm without the lens?',options:['6','5','25'],answer:0},
     question:'Why does a lens held close to the page help?',action:'Compare the red image with the faint arrow: the same print seen directly at 25 cm.',
     expected:'The page sits 4.17 cm from the lens, just inside F. The lens makes an upright virtual image at 25 cm, six times taller than the print looks at 25 cm. So m = 1 + D/f = 1 + 25/5 = 6.',
     conclusion:'$m=1+\\dfrac Df$ (image at the near point)',ref:MI+' (NCERT exercise)'},
    {id:'relax',title:'Relaxed eye',shot:'bench',set:{...SM,fin:'inf'},focus:['f'],
     predict:{q:'Now the page is moved to the focus (5 cm) so the image goes to infinity and the eye can relax. The magnifying power becomes…',options:['5','6','infinite'],answer:0},
     question:'What do you give up for comfort?',action:'Press the final-image button to switch between 25 cm and infinity.',
     expected:'With the object at F the rays leave parallel and the image is at infinity. The image now makes an angle h/f at the eye, against h/D for the print at 25 cm, so m = D/f = 5: one less than before.',
     conclusion:'$m=\\dfrac Df$ (image at infinity)',ref:MI+' (NCERT exercise)'},
    {id:'cm1',title:'Two lenses: the compound microscope',shot:'bench',set:{...CM,fin:'near'},focus:['s'],caption:'fo = 2 cm, fe = 6.25 cm, 15 cm apart',
     predict:{q:'Objective f = 2 cm, eyepiece f = 6.25 cm, 15 cm apart, final image at 25 cm. The object must be about how far from the objective?',options:['2.5 cm','2 cm','6.25 cm'],answer:0},
     question:'Where does the object go, and how big does it look?',action:'Read uo, mo, me and m.',
     expected:'For the image at 25 cm the eyepiece needs its object 5 cm in front of it, so the objective must form its image 10 cm behind itself. The lens formula then puts the object 2.5 cm in front of the objective. mo = 10/2.5 = 4 and me = 1 + 25/6.25 = 5, so m = 20.',
     conclusion:'$m=m_o\\,m_e$',ref:MI+' (NCERT exercise)'},
    {id:'cm2',title:'Compound microscope, relaxed eye',shot:'bench',set:{...CM,fin:'inf'},focus:['s'],
     predict:{q:'Same microscope, final image at infinity. The magnifying power is now…',options:['13.5','20','24'],answer:0},
     question:'How does the relaxed-eye setting change things?',action:'Switch the final image between 25 cm and infinity and watch uo and m.',
     expected:'The first image now has to sit at the eyepiece’s focus, 8.75 cm behind the objective, so the object moves out to 2.59 cm. mo = 8.75/2.59 = 3.375 and me = 25/6.25 = 4, so m = 13.5. Here L = 15 − 2 − 6.25 = 6.75 cm and (L/fo)(D/fe) = 3.375 × 4 gives the same 13.5.',
     conclusion:'$m=\\dfrac L{f_o}\\cdot\\dfrac D{f_e}$ (image at infinity)',ref:MI+' (NCERT exercise)'},
    {id:'tube',title:'A longer tube',shot:'bench',set:{...CM,fin:'near',s:9},auto:'go',focus:['s'],
     predict:{q:'As the lenses are pulled apart from 9 cm to 20 cm (object refocused each time), the magnifying power…',options:['rises','falls','stays at 20'],answer:0},
     question:'Why are microscope tubes long and their lenses short-focus?',action:'Watch m as the lenses separate.',
     expected:'A longer tube lets the objective throw its image further, so mo grows: m goes from 5 at 9 cm to 32.5 at 20 cm (image at 25 cm). Short focal lengths for both lenses help too, since m depends on L/fo and D/fe.',
     conclusion:'Long tube, short fo and fe: large m.',ref:MI},
    {id:'tel',title:'The astronomical telescope',shot:'bench',set:{...TL,fin:'inf'},focus:['Fe','al'],caption:'fo = 144 cm, fe = 6 cm, normal adjustment',
     predict:{q:'A telescope has fo = 144 cm and fe = 6 cm, in normal adjustment. Its magnifying power and length are…',options:['24 and 150 cm','24 and 138 cm','864 and 150 cm'],answer:0},
     question:'How does a telescope make a far object look bigger?',action:'Change α and read β. Then shorten fe.',
     expected:'The object is very far away, so its rays reach the large objective parallel. They meet at the objective’s focal plane, making a small real inverted image. The eyepiece has the same focal point, so the rays leave parallel again but at a larger angle: tan β = 24 tan α, so 0.5° in comes out as 11.8°. m = fo/fe = 24 and the tube is fo + fe = 150 cm long.',
     conclusion:'$m=\\dfrac{f_o}{f_e},\\quad \\text{length}=f_o+f_e$',ref:TE+' (NCERT exercise)'},
    {id:'tel2',title:'Final image at 25 cm',shot:'bench',set:{...TL,Fo:140,Fe:5,fin:'near'},focus:['Fe'],
     predict:{q:'fo = 140 cm, fe = 5 cm. Normal adjustment gives m = 28. With the final image at 25 cm instead, m is…',options:['33.6','28','23.3'],answer:0},
     question:'What changes when the eye looks at a near image?',action:'Switch between infinity and 25 cm and read m and the length.',
     expected:'The eyepiece now works like a magnifier with its image at 25 cm: m = (fo/fe)(1 + fe/D) = 28 × 1.2 = 33.6. The eyepiece moves in a little, so the tube is 144.2 cm instead of 145 cm.',
     conclusion:'$m=\\dfrac{f_o}{f_e}\\left(1+\\dfrac{f_e}D\\right)$ (image at 25 cm)',ref:TE+' (NCERT exercise)'}],
  recap:{
    formulas:['m=1+\\dfrac Df\\ \\text{or}\\ \\dfrac Df','m=m_om_e,\\ m\\approx\\dfrac L{f_o}\\dfrac D{f_e}','m=\\dfrac{f_o}{f_e},\\ \\text{length}=f_o+f_e','m=\\dfrac{f_o}{f_e}\\left(1+\\dfrac{f_e}D\\right)'],
    points:['A magnifier makes an upright virtual image; the object sits at or inside F.','In a microscope the objective makes a real, inverted, magnified image; the eyepiece magnifies it again.','The final image of a compound microscope or astronomical telescope is inverted.','A telescope magnifies angles: the image subtends a larger angle at the eye.','Image at 25 cm gives more magnification; image at infinity is easier on the eye.'],
    mistakes:['Using D/f when the image is at 25 cm (it is 1 + D/f).','Writing the telescope length as fo − fe.','Taking a long-focus objective for a microscope or a short-focus one for a telescope.','Forgetting the minus signs in the lens formula.','Saying the telescope makes the image larger than the object itself.'],
    exam:['Magnifier: object distance and m for both settings.','Compound microscope: object position and m.','Telescope: m and length in normal adjustment and with the image at 25 cm.','Ray diagrams for each instrument.','Choosing focal lengths for a microscope or a telescope.']},
  quiz:[
    {tag:'NCERT-type',q:'A magnifier of f = 2.5 cm, image at 25 cm. Its magnifying power is…',options:['11','10','9','25'],answer:0,why:'$1+25/2.5$.'},
    {tag:'Board-style',q:'In a compound microscope the image made by the objective is…',options:['real, inverted, magnified','virtual, upright, magnified','real, upright, diminished','virtual, inverted, diminished'],answer:0,why:'The object sits just beyond Fo.'},
    {tag:'JEE-style',q:'A telescope in normal adjustment has length 105 cm and m = 20. Its objective focal length is…',options:['100 cm','95 cm','80 cm','5 cm'],answer:0,why:'$f_o+f_e=105$, $f_o=20f_e$, so $f_e=5$.'},
    {tag:'NEET-style',q:'For a large magnifying power, a telescope needs…',options:['long fo, short fe','short fo, long fe','both short','both long'],answer:0,why:'$m=f_o/f_e$.'},
    {tag:'GUJCET-style',q:'A microscope has mo = 10 and an eyepiece of fe = 5 cm, final image at 25 cm. Its m is…',options:['60','50','15','250'],answer:0,why:'$10\\times(1+25/5)$.'},
    {tag:'NCERT-type',q:'The objective of a telescope (fo = 15 m) views the Moon (3.48 × 10⁶ m across, 3.8 × 10⁸ m away). Its image is about…',options:['13.7 cm','1.4 cm','137 cm','0.14 cm'],answer:0,why:'$15\\times3.48\\times10^6/3.8\\times10^8$ m.'}]
};

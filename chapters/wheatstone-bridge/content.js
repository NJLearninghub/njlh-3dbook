// Content: text, guided steps, NCERT mapping, recap, quiz. Data only.
// Section titles follow the rationalised NCERT Physics XII Part 1 (2023-24); section numbers and pages not checked, so none are given.
// The metre bridge is a Class XII practical; the worked values come from the older NCERT example and exercise.
const C3='NCERT Physics XII · Ch 3 Current Electricity';
const D={mode:'wheat',P:10,Q:20,R:15,S:30,G:15,E:10,swap:false,X:8.16,Y:12.5,l:50,xy:false,shunt:false};
export default {
  slug:'wheatstone-bridge', title:'Wheatstone Bridge and Metre Bridge', subject:'physics', class:12, stage:'paper',
  ncert:{chapter:3,chapterTitle:'Current Electricity',ref:C3+' · Wheatstone bridge; practical: metre bridge'},
  question:'How can a galvanometer that reads zero measure an unknown resistance precisely?',
  steps:[
    {id:'balance',title:'The balanced bridge',shot:'bridge',layers:['main'],set:{...D,S:24},focus:['S'],
     predict:{q:'P = 10 Ω, Q = 20 Ω, R = 15 Ω. For no current through the galvanometer, S must be…',options:['7.5 Ω','30 Ω','45 Ω'],answer:1},
     question:'When does no current flow through the middle of the bridge?',action:'Slide S until the needle sits at zero. Watch the potentials of B and D.',
     expected:'At S = 30 Ω the needle reads zero: P/Q = R/S = 0.5. B and D are then at the same potential, so nothing pushes charge through the galvanometer.',
     conclusion:'Balance condition: $\\dfrac{P}{Q}=\\dfrac{R}{S}$. Then $V_B=V_D$ and $I_g=0$.',
     ref:C3+' · Wheatstone bridge'},
    {id:'unbalanced',title:'An unbalanced bridge',shot:'bridge',layers:['main'],set:{...D,P:100,Q:10,S:5,R:60,G:15,E:10},focus:['G'],
     predict:{q:'Arms AB = 100 Ω, BC = 10 Ω, CD = 5 Ω, DA = 60 Ω, galvanometer 15 Ω, 10 V across AC. The galvanometer current is about…',options:['0','4.87 mA','48.7 mA'],answer:1},
     question:'How large is the galvanometer current when the bridge is far from balance?',action:'Read I_g. Then change G and see how the current depends on it.',
     expected:'100/10 is not 60/5, so the bridge is unbalanced. Kirchhoff’s rules give I_g = 4.87 mA from B to D. Unlike the balance point, this current depends on G and on the supply.',
     conclusion:'Off balance, every branch current follows from Kirchhoff’s rules; the galvanometer current depends on G and E.',
     ref:C3+' · Wheatstone bridge (NCERT example)'},
    {id:'swap',title:'Swap the cell and the galvanometer',shot:'bridge',layers:['main'],set:{...D},focus:['E','G'],
     predict:{q:'At balance, the cell and the galvanometer are interchanged. The galvanometer now reads…',options:['zero again','a large current','the same current reversed'],answer:0},
     question:'Does balance depend on where the cell and galvanometer go, or on E and G?',action:'Press “Swap cell and galvanometer”. Change E and G too.',
     expected:'The needle stays at zero. P/Q = R/S also means P/R = Q/S, which is the balance condition for the swapped bridge. E and G do not appear in it at all.',
     conclusion:'The balance condition contains only the four arms, so a null reading does not depend on the cell or the galvanometer.',
     ref:C3+' · Wheatstone bridge (NCERT exercise)'},
    {id:'metre',title:'The metre bridge',shot:'metre',layers:['main'],set:{...D,mode:'metre',l:50},focus:['l'],
     predict:{q:'A metre bridge balances at 39.5 cm from A when Y = 12.5 Ω. The unknown X is…',options:['8.16 Ω','19.1 Ω','4.94 Ω'],answer:0},
     question:'How does a metre bridge use a wire as two arms of a Wheatstone bridge?',action:'Drag the jockey along the wire (or use the l slider) until the needle reads zero.',
     expected:'The null point is at 39.5 cm. A uniform wire has resistance ∝ length, so X/Y = l/(100 − l), giving X = 12.5 × 39.5/60.5 = 8.16 Ω.',
     conclusion:'Metre bridge: $\\dfrac{X}{Y}=\\dfrac{l}{100-l}$, so $X=Y\\dfrac{l}{100-l}$.',
     ref:'Class XII practical · Metre bridge (NCERT exercise values)'},
    {id:'interchange',title:'Interchange X and Y',shot:'metre',layers:['main'],set:{...D,mode:'metre',l:39.5},focus:['l'],
     predict:{q:'X and Y are now interchanged. The new null point is at…',options:['39.5 cm','60.5 cm','50 cm'],answer:1},
     question:'Why does a careful student take a second reading with the resistors swapped?',action:'Press “Swap X and Y”, then find the new null point.',
     expected:'It moves to 60.5 cm, so l₁ + l₂ = 100 cm. In a real bridge the two readings do not quite add to 100 because of end resistance at the strips; averaging the two cancels that error.',
     conclusion:'Swapping the gaps gives $l_2=100-l_1$; taking both readings cancels end errors.',
     ref:'Class XII practical · Metre bridge (NCERT exercise values)'},
    {id:'shunt',title:'A resistor in parallel',shot:'metre',layers:['main'],set:{...D,mode:'metre',X:6.86,Y:13.5,l:33.7},focus:['l'],
     predict:{q:'The null point is at 33.7 cm. A 12 Ω resistor is joined in parallel with Y. The null point moves…',options:['towards A (smaller l)','towards C (larger l)','nowhere'],answer:1},
     question:'How does adding a parallel resistor shift the balance?',action:'Turn on “12 Ω across the right gap” and find the new null point.',
     expected:'Y in parallel with 12 Ω is only 6.35 Ω, so the right arm needs less wire: the null point moves to 51.9 cm. Two readings like these are enough to find both X and Y (NCERT gets 6.86 Ω and 13.5 Ω).',
     conclusion:'A null point near the middle of the wire gives the smallest percentage error in l and 100 − l.',
     ref:'Class XII practical · Metre bridge (NCERT example values)'}],
  recap:{
    formulas:['\\dfrac{P}{Q}=\\dfrac{R}{S}','X=Y\\,\\dfrac{l}{100-l}','R_{\\parallel}=\\dfrac{R_1R_2}{R_1+R_2}'],
    points:['At balance B and D are at the same potential.','Balance depends only on the four arms, not on E or G.','Interchanging the cell and galvanometer keeps a balanced bridge balanced.','A metre bridge uses a uniform wire as two arms, so resistance ∝ length.','A null point near the middle gives the most precise result.'],
    mistakes:['Measuring l from the wrong end (l is from the end beside X).','Thinking the balance point depends on the cell’s emf.','Forgetting that the thick copper strips have almost no resistance (that is their job).','Ignoring end errors: take a second reading with X and Y swapped.','Keeping the jockey pressed on the wire, which heats it and changes its resistance.'],
    exam:['Galvanometer current in an unbalanced bridge using Kirchhoff’s rules.','Unknown resistance from a metre bridge null point.','Shift of the null point when a resistor is added in series or parallel.','Why the null point should be near the middle.']},
  quiz:[
    {tag:'NCERT-type',q:'A metre bridge balances at 39.5 cm with Y = 12.5 Ω. X is…',options:['8.16 Ω','19.1 Ω','12.5 Ω','5.0 Ω'],answer:0,why:'$X=12.5\\times39.5/60.5=8.16$ Ω.'},
    {tag:'Board-style',q:'In a balanced Wheatstone bridge, increasing the cell’s emf…',options:['unbalances it','keeps it balanced','reverses the galvanometer current','doubles the galvanometer current'],answer:1,why:'$P/Q=R/S$ does not contain E.'},
    {tag:'JEE-style',q:'P = 2 Ω, Q = 2 Ω, R = 2 Ω, S = 3 Ω. To balance, the resistance joined in parallel with S must be…',options:['2 Ω','3 Ω','6 Ω','1 Ω'],answer:2,why:'Need $S_{eq}=2$ Ω: $3x/(3+x)=2\\Rightarrow x=6$ Ω.'},
    {tag:'NEET-style',q:'The metre bridge works on the principle of…',options:['the potentiometer','the Wheatstone bridge','Ohm’s law only','the moving coil galvanometer'],answer:1,why:'It is a Wheatstone bridge with two arms made of one uniform wire.'},
    {tag:'GUJCET-style',q:'In a metre bridge the null point is at 40 cm. If X and Y are interchanged, it is at…',options:['40 cm','60 cm','20 cm','80 cm'],answer:1,why:'$l_2=100-l_1=60$ cm.'},
    {tag:'Board-style',q:'Why are the connecting strips of a metre bridge thick copper?',options:['to carry a large current','so their resistance is negligible','to make the bridge heavy','to cool the wire'],answer:1,why:'Their resistance is not counted in the formula, so it must be tiny.'}]
};

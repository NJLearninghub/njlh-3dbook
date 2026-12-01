// Physics checks for the mechanical properties of solids lab. Run: node tools/check.mjs mechanical-properties-of-solids
import * as M from './model.js';
const P=o=>({...M.defaults,...o});
const S='NCERT Physics XI Ch 8 (from memory, check)';
export default [
  {name:'10 kg on a 0.5 mm steel wire: stress F/A = 124.8 MPa',got:()=>M.wire(P({})).s/1e6,want:98/(Math.PI*.25e-6)/1e6,tol:1e-12},
  {name:'…strain = stress/Y = 6.24 × 10⁻⁴',got:()=>M.wire(P({})).e,want:98/(Math.PI*.25e-6)/2e11,tol:1e-12},
  {name:'…ΔL on 2 m = 1.25 mm',got:()=>M.wire(P({})).dL*1e3,want:1.2478,tol:1e-4},
  {name:'double the load → double the stretch (Hooke’s law)',got:()=>M.wire(P({m:20})).dL/M.wire(P({m:10})).dL,want:2,tol:1e-12},
  {name:'double the radius → a quarter of the stretch',got:()=>M.wire(P({r:1})).dL/M.wire(P({r:.5})).dL,want:.25,tol:1e-12},
  {name:'double the length → double the stretch, same strain',got:()=>M.wire(P({L:4})).dL/M.wire(P({L:2})).dL,want:2,tol:1e-12},
  {name:'copper stretches Y_steel/Y_copper = 5/3 as much',got:()=>M.wire(P({mat:'copper'})).dL/M.wire(P({})).dL,want:5/3,tol:1e-12},
  {name:'stored energy ½FΔL = 0.061 J',got:()=>M.wire(P({})).U,want:.5*98*1.2478e-3,tol:1e-4},
  {name:'½ stress × strain × volume = ½FΔL',got:()=>{const w=M.wire(P({}));return M.energyDensity(w.s,w.e)*w.A*2/w.U},want:1,tol:1e-12},
  {name:'steel rod r = 10 mm, 100 kN, 1 m: stress 3.18 × 10⁸ Pa',got:()=>M.wire(P({m:1e5/M.g,r:10,L:1})).s,want:3.183e8,tol:1e-3,src:S},
  {name:'…elongation 1.59 mm',got:()=>M.wire(P({m:1e5/M.g,r:10,L:1})).dL*1e3,want:1.59,tol:2e-3,src:S},
  {name:'real: 30 kg (374 MPa) is past the steel elastic limit: plastic',got:()=>M.wire(P({m:30}),'real').plastic?1:0,want:1,tol:0},
  {name:'real: 35 kg (437 MPa) is above the tensile strength: snaps',got:()=>M.wire(P({m:35}),'real').snap?1:0,want:1,tol:0},
  {name:'ideal: 35 kg just stretches more (no limit)',got:()=>M.wire(P({m:35})).dL/M.wire(P({m:10})).dL,want:3.5,tol:1e-12},
  {name:'real curve is continuous at the elastic limit',got:()=>{const ey=2.5e8/2e11;return M.sigma('steel',ey+1e-12)/M.sigma('steel',ey)},want:1,tol:1e-4},
  {name:'real curve peaks at the tensile strength 400 MPa',got:()=>M.sigma('steel',M.EU)/1e6,want:400,tol:1e-9},
  {name:'load-controlled and strain-controlled curves agree (320 MPa)',got:()=>M.sigma('steel',M.strainUnder('steel',3.2e8))/1e6,want:320,tol:1e-9},
  {name:'unload from the elastic range: no permanent set',got:()=>M.permanentSet('steel',1e-3),want:0,tol:1e-15,abs:true},
  {name:'unload from 10% strain: stays about 9.8% longer',got:()=>M.permanentSet('steel',.1)*100,want:10-M.sigma('steel',.1)/2e11*100,tol:1e-12},
  {name:'crane: 10 t with yield strength 300 MPa needs r ≥ 1.0 cm',got:()=>M.crane(P({M:10,SF:1})).rmin*100,want:1.02,tol:2e-3,src:S},
  {name:'…safety factor 10 → r ≥ 3.2 cm (NCERT: about 3 cm)',got:()=>M.crane(P({M:10,SF:10})).rmin*100,want:3.22,tol:2e-3,src:S},
  {name:'rope radius × √SF (safety factor 10 → √10 thicker)',got:()=>M.crane(P({SF:10})).rmin/M.crane(P({SF:1})).rmin,want:Math.sqrt(10),tol:1e-12},
  {name:'lead slab 50 cm × 10 cm, 9 × 10⁴ N: top slides 0.16 mm',got:()=>M.shear(P({})).dx*1e3,want:.1607,tol:1e-3,src:S},
  {name:'shear strain θ = (F/A)/G',got:()=>{const s=M.shear(P({}));return s.th*s.G/s.st},want:1,tol:1e-12},
  {name:'steel slab slides 15× less than lead (84 vs 5.6 GPa)',got:()=>M.shear(P({smat:'lead'})).dx/M.shear(P({smat:'steel'})).dx,want:15,tol:1e-12},
  {name:'water at 3000 m: pressure hρg = 2.94 × 10⁷ Pa',got:()=>M.bulk(P({})).P,want:2.94e7,tol:1e-12},
  {name:'…ΔV/V = p/B = 1.34%',got:()=>M.bulk(P({})).f*100,want:1.336,tol:1e-3,src:S},
  {name:'glass at the same depth: 17× less squeeze than water',got:()=>M.bulk(P({})).f/M.bulk(P({bmat:'glass'})).f,want:37/2.2,tol:1e-12},
  {name:'side shrinks by the cube root: (1 − ΔV/V)^⅓',got:()=>M.bulk(P({})).side**3,want:1-.02940/2.2,tol:1e-3}
];

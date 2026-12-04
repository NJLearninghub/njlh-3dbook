import * as M from './model.js';
const si={...M.defaults,mat:'Si',dop:'pure',T:300};
export default [
  {name:'NCERT band gaps: C 5.4 eV, Si 1.1 eV, Ge 0.7 eV',got:()=>M.MAT.C.Eg+M.MAT.Si.Eg+M.MAT.Ge.Eg,want:7.2,tol:1e-12},
  {name:'pure Si at 300 K: nₑ = nₕ = nᵢ = 1.5 × 10¹⁶ m⁻³',got:()=>{const c=M.carriers(si);return c.ne/c.nh*c.ni/1e16},want:1.5,tol:1e-9},
  {name:'NCERT example: Si doped with 5 × 10²² As atoms/m³ has nₑ = 5 × 10²² m⁻³',got:()=>M.carriers({...si,dop:'n',logN:Math.log10(5e22)}).ne/1e22,want:5,tol:1e-6},
  {name:'… and nₕ = nᵢ²/nₑ = 4.5 × 10⁹ m⁻³',got:()=>M.carriers({...si,dop:'n',logN:Math.log10(5e22)}).nh/1e9,want:4.5,tol:1e-4},
  {name:'… that is 1 arsenic atom per 10⁶ silicon atoms (Si has 5 × 10²⁸ atoms/m³)',got:()=>M.NSI/5e22,want:1e6,tol:1e-9},
  {name:'p-type: holes are the majority, nₕ ≈ N',got:()=>M.carriers({...si,dop:'p',logN:22}).nh/1e22,want:1,tol:1e-6},
  {name:'nₑnₕ = nᵢ² for any doping',got:()=>{const c=M.carriers({...si,dop:'p',logN:20.3});return c.ne*c.nh/c.ni**2},want:1,tol:1e-9},
  {name:'heating pure Si from 300 K to 400 K raises nᵢ about 300 times (approximate formula)',got:()=>M.ni('Si',400)/M.ni('Si',300),want:314,tol:.01},
  {name:'diamond at 300 K: essentially no free carriers',got:()=>M.ni('C',300)<1?1:0,want:1,tol:0}];

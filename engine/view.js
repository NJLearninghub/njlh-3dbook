// Scene framing: where on screen the 3D figure is drawn, so the step card and floating panels (the graph, a reference
// figure) never cover it. The free area is the screen minus the step card (#ui: the 400 px side panel on laptops, the card
// at the bottom on phones) minus any visible overlay. `box` is the screen box the figure itself fills in the camera's
// full-screen view (measured from the visible objects each step). The figure is scaled down until that box fits the free
// area (laptops never enlarge; phones in portrait may enlarge up to ZOOM_P so a small figure is not lost), and moved as
// little as needed from its usual place. Pure functions: easy to test without a browser.
export const GAP=8,MIN_S=.45,ZOOM_P=1.35,PAD=.03;
/** Free area before overlays. ui: screen box of the step card (#ui), if known. */
export function base(W,H,ui=null){
  if(H>W){const y1=ui&&ui.bottom-ui.top>1?Math.min(.8*H,Math.max(.35*H,ui.top-GAP)):.6*H;return{x0:0,x1:W,y0:0,y1}}
  if(W>=1000){const x1=ui&&ui.right-ui.left>1?Math.max(.4*W,ui.left-GAP):W-416-GAP;return{x0:0,x1,y0:0,y1:H}}
  return{x0:0,x1:W,y0:0,y1:H}}
/** The figure's usual extent when nothing was measured: the 1.6:1 frame the shots are drawn for (portrait: its middle 60%). */
export function designBox(W,H){if(H>W)return{l:0,r:W,t:.2*H,b:.8*H};const hw=Math.min(W/2,.8*H);return{l:W/2-hw,r:W/2+hw,t:0,b:H}}
/** rects: screen boxes {left,top,right,bottom} of the overlays that are showing. Returns centre (cx,cy) and scale s. */
export function frame(W,H,rects=[],{ui=null,box=null}={}){const b=base(W,H,ui);let{x0,x1,y0,y1}=b;
  const rs=rects.filter(r=>r&&r.right-r.left>1&&r.bottom-r.top>1&&r.right>x0&&r.left<x1&&r.bottom>y0&&r.top<y1);
  if(rs.length){const R={right:Math.max(...rs.map(r=>r.right)),bottom:Math.max(...rs.map(r=>r.bottom))};
    const nt=Math.max(y0,R.bottom+GAP),st=(y1-nt)/(y1-y0),nl=Math.max(x0,R.right+GAP),sl=(x1-nl)/(x1-x0);
    if(st>=sl)y0=nt;else x0=nl}
  const port=H>W,cap=port?ZOOM_P:1,d=designBox(W,H),p=PAD*Math.min(W,H);
  let B=box&&box.r-box.l>1&&box.b-box.t>1?box:d;
  B={l:B.l-p,r:B.r+p,t:B.t-p,b:B.b+p};
  const s=Math.max(MIN_S,Math.min(cap,(x1-x0)/(B.r-B.l),(y1-y0)/(B.b-B.t)));
  // a point X of the full-screen view lands at cx + s(X − W/2): start from the usual centre, then slide just enough to fit
  const place=(c,lo,hi,a,z,half)=>{const mn=lo-s*(a-half),mx=hi-s*(z-half);return mn<=mx?Math.min(mx,Math.max(mn,c)):(mn+mx)/2};
  return{cx:place((x0+x1)/2,x0,x1,B.l,B.r,W/2),cy:place((y0+y1)/2,y0,y1,B.t,B.b,H/2),s}}
/** Apply a frame to a PerspectiveCamera whose aspect is W/H. */
export function apply(camera,W,H,{cx,cy,s}){camera.setViewOffset(W,H,W/2-cx/s,H/2-cy/s,W/s,H/s);camera.updateProjectionMatrix()}

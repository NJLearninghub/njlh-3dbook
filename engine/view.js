// Scene framing: where on screen the 3D figure is drawn, so floating panels (the graph, a reference figure) never cover it.
// The base frame matches the layout: phones in portrait keep the figure in the top 60% (the step card sits below),
// laptops keep it left of the 400 px side panel. Each visible overlay then pushes the figure down (or right, whichever
// keeps it larger) and the figure is scaled to fit what is left. Pure function: easy to test without a browser.
export const GAP=8,MIN_S=.45;
export function base(W,H){if(H>W)return{x0:0,x1:W,y0:0,y1:.6*H};if(W>=1000)return{x0:0,x1:W-400,y0:0,y1:H};return{x0:0,x1:W,y0:0,y1:H}}
/** rects: screen boxes {left,top,right,bottom} of the overlays that are showing. Returns centre (cx,cy) and scale s. */
export function frame(W,H,rects=[]){const b=base(W,H);let{x0,x1,y0,y1}=b;
  const rs=rects.filter(r=>r&&r.right-r.left>1&&r.bottom-r.top>1&&r.right>x0&&r.left<x1&&r.bottom>y0&&r.top<y1);
  if(rs.length){const R={right:Math.max(...rs.map(r=>r.right)),bottom:Math.max(...rs.map(r=>r.bottom))};
    const nt=Math.max(y0,R.bottom+GAP),st=(y1-nt)/(y1-y0),nl=Math.max(x0,R.right+GAP),sl=(x1-nl)/(x1-x0);
    if(st>=sl)y0=nt;else x0=nl}
  const s=Math.max(MIN_S,Math.min(1,(x1-x0)/(b.x1-b.x0),(y1-y0)/(b.y1-b.y0)));
  return{cx:(x0+x1)/2,cy:(y0+y1)/2,s}}
/** Apply a frame to a PerspectiveCamera whose aspect is W/H. */
export function apply(camera,W,H,{cx,cy,s}){camera.setViewOffset(W,H,W/2-cx/s,H/2-cy/s,W/s,H/s);camera.updateProjectionMatrix()}
